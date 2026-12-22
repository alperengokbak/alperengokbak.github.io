// Read-only security check: dependencies, secrets, workflows, source, live site, DNS, GitHub.
// Usage: npm run audit:security            (everything)
//        npm run audit:security -- --local (no live site, DNS or GitHub checks)
// Exits 1 if anything is a FAIL. WARN and SKIP do not change the exit code.
import { execFile } from "node:child_process";
import { resolveCaa, resolveTxt } from "node:dns/promises";
import { readFile, readdir } from "node:fs/promises";
import { promisify } from "node:util";

const run = promisify(execFile);
const LOCAL_ONLY = process.argv.includes("--local");
const HOST = process.env.SECURITY_AUDIT_HOST ?? "alperengokbak.com";
const TIMEOUT_MS = 20_000;

const sh = (cmd, args, timeout = 45_000) => run(cmd, args, { maxBuffer: 512 * 1024 * 1024, timeout });
const get = (url, options = {}) => fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), ...options });

const pass = (text) => ({ level: "PASS", text });
const warn = (text) => ({ level: "WARN", text });
const fail = (text) => ({ level: "FAIL", text });
const skip = (text) => ({ level: "SKIP", text });

const SECRET_PATTERNS = {
  "AWS access key": "AKIA[0-9A-Z]{16}",
  "GitHub token": "gh[pousr]_[A-Za-z0-9]{36,}|github_pat_[A-Za-z0-9_]{40,}",
  "Google API key": "AIza[0-9A-Za-z_-]{35}",
  "Slack token": "xox[abprs]-[0-9A-Za-z-]{10,}",
  "Azure storage key": "AccountKey=[A-Za-z0-9+/=]{40,}",
  "Private key": "-----BEGIN [A-Z ]*PRIVATE KEY-----",
  "LLM API key": "sk-(ant|proj)-[A-Za-z0-9_-]{20,}",
};

async function dependencies() {
  const audit = async (args) => {
    let stdout;
    try {
      ({ stdout } = await sh("npm", ["audit", "--json", ...args]));
    } catch (error) {
      stdout = error.stdout; // npm audit exits 1 when it finds something
    }
    const report = JSON.parse(stdout || "{}");
    if (!report.vulnerabilities) throw new Error(report.message ?? "npm audit returned no report");
    return Object.values(report.vulnerabilities).map((v) => `${v.name} (${v.severity})`);
  };

  const [production, all] = await Promise.all([audit(["--omit=dev"]), audit([])]);
  const devOnly = all.filter((entry) => !production.includes(entry));
  return [
    production.length ? fail(`Shipped to visitors: ${production.join(", ")}`) : pass("No advisories in shipped packages"),
    devOnly.length ? warn(`Build tools only: ${devOnly.join(", ")}`) : pass("No advisories in build tools"),
  ];
}

async function secrets() {
  const { stdout: history } = await sh("git", ["log", "--all", "-p", "--no-color", "--format=commit %h", "--", ".", ":!package-lock.json"]);
  const { stdout: tracked } = await sh("git", ["ls-files"]);
  const results = [];

  for (const [name, pattern] of Object.entries(SECRET_PATTERNS)) {
    const matcher = new RegExp(pattern);
    const commits = new Set();
    let commit = "";
    for (const line of history.split("\n")) {
      if (line.startsWith("commit ")) commit = line.slice(7);
      else if (matcher.test(line)) commits.add(commit);
    }
    // Only the commit is printed, never the value.
    if (commits.size) results.push(fail(`${name} pattern in git history: ${[...commits].slice(0, 5).join(", ")}`));
  }
  if (!results.length) results.push(pass("No known secret formats in git history"));

  const sensitive = tracked.split("\n").filter((f) => /(^|\/)\.env(\.|$)|\.(pem|key|p12|pfx)$/.test(f) && !f.endsWith(".env.example"));
  results.push(sensitive.length ? fail(`Sensitive files tracked: ${sensitive.join(", ")}`) : pass("No .env or key files tracked"));
  return results;
}

async function workflows() {
  const dir = ".github/workflows";
  const results = [];
  for (const file of await readdir(dir)) {
    const text = await readFile(`${dir}/${file}`, "utf8");
    const actions = [...text.matchAll(/uses:\s*([^\s#]+)/g)].map((m) => m[1]).filter((a) => !a.startsWith("./"));
    const unpinned = [...new Set(actions.filter((a) => !/@[0-9a-f]{40}$/.test(a)))];
    if (unpinned.length) results.push(warn(`${file}: not pinned to a commit: ${unpinned.join(", ")}`));

    const topLevel = /^permissions:\n((?:[ \t]+.*\n)+)/m.exec(text)?.[1];
    if (!topLevel && !/^permissions:/m.test(text)) results.push(warn(`${file}: no top-level permissions block`));
    const writes = [...(topLevel ?? "").matchAll(/([\w-]+):\s*write/g)].map((m) => m[1]);
    if (writes.length) results.push(warn(`${file}: every job inherits write access unless it overrides it: ${writes.join(", ")}`));
    if (/pull_request_target/.test(text)) results.push(fail(`${file}: uses pull_request_target`));
  }
  return results.length ? results : [pass("Actions pinned, no workflow-wide write access")];
}

async function source() {
  const { stdout } = await sh("git", ["ls-files", "src"]);
  const files = stdout.split("\n").filter((f) => /\.jsx?$/.test(f) && !f.includes(".test."));
  const hits = [];
  await Promise.all(
    files.map(async (file) => {
      const text = await readFile(file, "utf8");
      if (/dangerouslySetInnerHTML|\.innerHTML\s*=|\beval\(|new Function\(|document\.write\(/.test(text)) hits.push(file);
    })
  );
  const html = await readFile("index.html", "utf8");
  const csp = /Content-Security-Policy"\s+content="([^"]+)"/.exec(html)?.[1] ?? "";
  const scriptSrc = /script-src([^;]*)/.exec(csp)?.[1] ?? "";
  return [
    hits.length ? fail(`Raw HTML or code execution in: ${hits.join(", ")}`) : pass("No raw HTML or eval in the app source"),
    !scriptSrc || /unsafe-|\*|https?:/.test(scriptSrc)
      ? fail(`CSP script-src is missing or too open:${scriptSrc || " none"}`)
      : pass("CSP only allows the site's own scripts"),
  ];
}

async function liveSite() {
  const base = `https://${HOST}`;
  const [page, plain, ...probes] = await Promise.all([
    get(base),
    get(`http://${HOST}`, { redirect: "manual" }),
    ...["/.env", "/.git/config", "/src/main.jsx"].map(async (p) => [p, (await get(base + p)).status]),
  ]);
  const html = await page.text();
  const results = [
    page.ok ? pass("Site responds over HTTPS") : fail(`Site returned HTTP ${page.status}`),
    plain.headers.get("location")?.startsWith("https://") ? pass("HTTP redirects to HTTPS") : fail("HTTP does not redirect to HTTPS"),
    page.headers.get("strict-transport-security") ? pass("HSTS header set") : warn("No HSTS header"),
    /frame-ancestors/.test(page.headers.get("content-security-policy") ?? "") || page.headers.get("x-frame-options")
      ? pass("Framing blocked")
      : warn("Other sites can frame this one (needs a real header, a meta tag cannot do it)"),
    page.headers.get("x-content-type-options") ? pass("nosniff header set") : warn("No X-Content-Type-Options header"),
    html.includes("Content-Security-Policy") ? pass("CSP is in the deployed page") : fail("CSP missing from the deployed page"),
  ];
  const exposed = probes.filter(([, status]) => status === 200).map(([p]) => p);
  results.push(exposed.length ? fail(`Publicly served: ${exposed.join(", ")}`) : pass("No .env, .git or source files served"));

  const script = /src="(\/assets\/[^"]+\.js)"/.exec(html)?.[1];
  if (!script) return [...results, skip("Bundle not found in the page, contents not checked")];
  const [bundle, map] = await Promise.all([get(base + script).then((r) => r.text()), get(`${base}${script}.map`)]);
  results.push(map.ok ? warn("Source map is public") : pass("No public source map"));
  results.push(/["'`]TODO[:"'`]/.test(bundle) ? warn("Unpublished TODO drafts are readable in the live bundle") : pass("No TODO drafts in the live bundle"));
  const leaked = Object.entries(SECRET_PATTERNS).filter(([, p]) => new RegExp(p).test(bundle)).map(([n]) => n);
  results.push(leaked.length ? fail(`Secret format in the live bundle: ${leaked.join(", ")}`) : pass("No known secret formats in the live bundle"));
  return results;
}

async function dns() {
  // A missing record is an answer; a resolver failure is not, so it is rethrown.
  const lookup = (promise) =>
    promise.catch((error) => {
      if (["ENODATA", "ENOTFOUND"].includes(error.code)) return [];
      throw error;
    });
  const [txt, dmarc, caa] = await Promise.all([
    lookup(resolveTxt(HOST)),
    lookup(resolveTxt(`_dmarc.${HOST}`)),
    lookup(resolveCaa(HOST)),
  ]);
  const spf = txt.map((r) => r.join("")).find((r) => r.startsWith("v=spf1"));
  const policy = dmarc.map((r) => r.join("")).find((r) => r.startsWith("v=DMARC1"));
  return [
    spf?.endsWith("-all") ? pass("SPF rejects unlisted senders") : warn("SPF missing or not strict"),
    /\bp=(reject|quarantine)/.test(policy ?? "") ? pass("DMARC enforced") : warn("DMARC missing or not enforced"),
    caa.length ? pass("CAA record set") : warn("No CAA record: any certificate authority may issue for the domain"),
  ];
}

async function github() {
  try {
    await sh("gh", ["auth", "status"]);
  } catch {
    return [skip("gh is not installed or not logged in, repository settings not checked")];
  }
  const { stdout: name } = await sh("gh", ["repo", "view", "--json", "nameWithOwner", "-q", ".nameWithOwner"]);
  const repo = `repos/${name.trim()}`;
  const api = async (path) => JSON.parse((await sh("gh", ["api", path])).stdout || "null");
  const exists = (path) =>
    sh("gh", ["api", path]).then(
      () => true,
      (error) => {
        if (/HTTP 404/.test(error.stderr)) return false;
        throw error;
      }
    );

  const [info, pages, token, alerts, rules] = await Promise.all([
    api(repo),
    api(`${repo}/pages`),
    api(`${repo}/actions/permissions/workflow`),
    exists(`${repo}/vulnerability-alerts`),
    api(`${repo}/rules/branches/main`),
  ]);
  const scanning = info.security_and_analysis?.secret_scanning_push_protection?.status;
  const blocksForcePush = rules.some((r) => r.type === "non_fast_forward");
  const classic = blocksForcePush || (await exists(`${repo}/branches/main/protection`));
  return [
    scanning === "enabled" ? pass("Secret push protection on") : warn("Secret push protection off"),
    alerts ? pass("Dependabot alerts on") : warn("Dependabot alerts off"),
    classic ? pass("main is protected") : warn("main has no protection against force-push or deletion"),
    token.default_workflow_permissions === "read" ? pass("Default workflow token is read-only") : warn("Default workflow token has write access"),
    pages.https_enforced ? pass("Pages enforces HTTPS") : fail("Pages does not enforce HTTPS"),
    pages.protected_domain_state === "verified" ? pass("Custom domain verified") : warn("Custom domain not verified for GitHub Pages"),
  ];
}

const CHECKS = { Dependencies: dependencies, Secrets: secrets, Workflows: workflows, Source: source };
if (!LOCAL_ONLY) Object.assign(CHECKS, { "Live site": liveSite, DNS: dns, GitHub: github });

const reports = await Promise.all(
  Object.entries(CHECKS).map(async ([name, check]) => {
    try {
      return [name, await check()];
    } catch (error) {
      // A check that could not run must never look like a pass.
      return [name, [fail(`Check could not run: ${String(error.message).split("\n")[0]}`)]];
    }
  })
);

const totals = { PASS: 0, WARN: 0, FAIL: 0, SKIP: 0 };
for (const [name, results] of reports) {
  console.log(`\n${name}`);
  for (const { level, text } of results) {
    totals[level] += 1;
    console.log(`  ${level}  ${text}`);
  }
}
console.log(`\n${totals.FAIL} fail, ${totals.WARN} warn, ${totals.PASS} pass, ${totals.SKIP} skipped`);
process.exitCode = totals.FAIL ? 1 : 0;
