"use client";

const nodes = [
  { id: "problem", label: "Business Problem", x: 60, y: 150, color: "#6f85a8" },
  { id: "data", label: "Data", x: 230, y: 70, color: "#22bcc7" },
  { id: "ai", label: "AI", x: 400, y: 150, color: "#22d3ee" },
  { id: "automation", label: "Automation", x: 400, y: 250, color: "#0e9fb8" },
  { id: "software", label: "Software", x: 570, y: 70, color: "#22bcc7" },
  { id: "outcome", label: "Business Outcome", x: 720, y: 160, color: "#0b7a91" },
];

const links: [string, string][] = [
  ["problem", "data"],
  ["data", "ai"],
  ["ai", "automation"],
  ["ai", "software"],
  ["automation", "software"],
  ["software", "outcome"],
  ["automation", "outcome"],
];

export default function HeroVisual() {
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));
  return (
    <div className="relative w-full">
      <svg
        viewBox="0 0 800 340"
        className="w-full"
        role="img"
        aria-label="Diagram showing business problems transformed through data, AI, automation and software into business outcomes"
      >
        <defs>
          <linearGradient id="flow-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#0e9fb8" stopOpacity="0.1" />
          </linearGradient>
          <radialGradient id="node-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* connection lines */}
        <g stroke="url(#flow-grad)" strokeWidth="1.5" fill="none">
          {links.map(([a, b], i) => {
            const na = nodeMap[a];
            const nb = nodeMap[b];
            return (
              <line
                key={i}
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                strokeDasharray="6 8"
                className="animate-flow-dash"
                opacity={0.55}
              />
            );
          })}
        </g>

        {/* nodes */}
        {nodes.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={42} fill="url(#node-glow)" />
            <circle
              cx={n.x}
              cy={n.y}
              r={26}
              fill="#0b1220"
              stroke={n.color}
              strokeWidth="1.5"
            />
            <circle cx={n.x} cy={n.y} r={4} fill={n.color} className="animate-pulse-soft" />
            <text
              x={n.x}
              y={n.y + 52}
              textAnchor="middle"
              fontSize="12"
              fontWeight={600}
              fill="#c6d2e4"
              fontFamily="inherit"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
