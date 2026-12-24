import { describe, expect, it } from "vitest";
import { links, neighboursOf, positions } from "./techMap.js";
import { stackSections } from "./techStack.js";

const tools = stackSections.flatMap((section) => section.items.map((item) => item.name));

describe("the tool map", () => {
  it("has a place for every tool in the stack, and no strays", () => {
    expect(Object.keys(positions).sort()).toEqual([...tools].sort());
  });

  it("only links tools that exist, and leaves none unconnected", () => {
    expect(links.flat().filter((name) => !tools.includes(name))).toEqual([]);
    expect(tools.filter((name) => neighboursOf(name).length === 0)).toEqual([]);
  });
});
