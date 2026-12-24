import { useEffect, useRef, useState } from "react";
import { diagrams } from "../data/diagrams.js";

const GLYPHS = {
  pipeline: "M6 7.5v9M6 7.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM6 20.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 10.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM18 10.5c0 4-12 2-12 6",
  terraform: "M9 7.5l5.5 3.2V17L9 13.8ZM16 10.7l5-3v6.2l-5 3ZM2.5 3.7L8 6.9v6.2L2.5 9.9ZM9 15.3l5.5 3.2v3L9 21Z",
  balancer: "M12 3v6M12 9L5 15M12 9l7 6M12 9v6M3 15h4v5H3ZM10 15h4v5h-4ZM17 15h4v5h-4Z",
  server: "M4 4h16v6H4ZM4 14h16v6H4ZM8 7h.01M8 17h.01M12 7h5M12 17h5",
  database: "M4 6c0-4 16-4 16 0v12c0 4-16 4-16 0ZM4 6c0 4 16 4 16 0M4 12c0 4 16 4 16 0",
  bucket: "M4 6h16l-2.5 14h-11ZM4 6c0-3 16-3 16 0",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9.5C7.5 20 4 17 4 12V6ZM9 12l2 2 4-4",
  cluster: "M12 2.5l8.5 4.8v9.4L12 21.5l-8.5-4.8V7.3ZM12 8l3.5 2v4L12 16l-3.5-2v-4Z",
  box: "M4 7.5L12 3l8 4.5v9L12 21l-8-4.5ZM4 7.5l8 4.5 8-4.5M12 12v9",
};

const R = 19;

/* A small animated picture of how a project fits together. The moving dots run while the
   card is hovered, or while it is on screen on touch devices; `running` keeps them going. */
const ArchitectureDiagram = ({ name, title, running = false }) => {
  const ref = useRef(null);
  const [onScreen, setOnScreen] = useState(false);
  const { zones, nodes, edges } = diagrams[name];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.6 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      className={`arch ${onScreen ? "arch-on-screen" : ""} ${running ? "arch-running" : ""}`}
      viewBox="0 0 400 226"
      role="img"
      aria-label={title}
    >
      {zones.map((zone) => (
        <g key={zone.label}>
          <rect className="arch-zone" x={zone.x} y={zone.y} width={zone.w} height={zone.h} rx="14" />
          <text className="arch-zone-label" x={zone.x + 11} y={zone.y + 17}>
            {zone.label}
          </text>
        </g>
      ))}

      {edges.map((edge, i) => (
        <g key={edge.d} style={{ "--step": i }}>
          <path className={`arch-edge ${edge.rule ? "arch-edge-rule" : ""}`} d={edge.d} />
          {!edge.rule && <path className={`arch-packet ${edge.long ? "arch-packet-long" : ""}`} d={edge.d} pathLength="100" />}
        </g>
      ))}

      {nodes.map((node) => (
        <g key={node.id} transform={`translate(${node.x} ${node.y})`} style={{ "--step": node.step ?? 0 }}>
          <rect className={`arch-node ${node.step === undefined ? "arch-node-still" : ""}`} x={-R} y={-R} width={R * 2} height={R * 2} rx="11" />
          <path className="arch-glyph" d={GLYPHS[node.icon]} transform="translate(-10.8 -10.8) scale(0.9)" />
          <text className="arch-label" y={R + 14}>
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
};

export default ArchitectureDiagram;
