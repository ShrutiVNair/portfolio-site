/**
 * Static 2D version of "The Gate": shown before WebGL loads, and as the
 * permanent fallback when WebGL is unavailable.
 */
export function PipelineDiagram({ className = "" }: { className?: string }) {
  const raw = [
    [40, 120, -18],
    [70, 190, 12],
    [28, 240, -6],
    [96, 140, 22],
    [110, 230, -14],
    [60, 290, 8],
    [140, 180, -9],
  ];
  const between1 = [
    [270, 165, -6],
    [292, 215, 5],
    [300, 260, -3],
  ];
  const between2 = [
    [392, 185, 2],
    [412, 230, -1],
  ];
  const stack = Array.from({ length: 9 }, (_, i) => i);
  const gates = [
    { x: 220, label: "01 · ORACLE" },
    { x: 350, label: "02 · NO-OP" },
    { x: 480, label: "03 · REVIEW" },
  ];
  return (
    <svg viewBox="0 0 700 380" className={className} role="img" aria-label="Pipeline: tasks pass three gates and are accepted, reworked or rejected">
      <line x1="0" y1="330" x2="700" y2="330" stroke="var(--rule)" />
      {raw.map(([x, y, r], i) => (
        <rect
          key={`r${i}`}
          x={x}
          y={y - 26}
          width="34"
          height="52"
          rx="1.5"
          fill="#e3ddd1"
          stroke="var(--graphite)"
          strokeWidth="0.8"
          transform={`rotate(${r} ${x + 17} ${y})`}
        />
      ))}
      {gates.map((g) => (
        <g key={g.x}>
          <path d={`M${g.x} 330 V86 H${g.x + 6}`} stroke="var(--ink)" strokeWidth="2" fill="none" />
          <path d={`M${g.x + 40} 330 V86 H${g.x}`} stroke="var(--ink)" strokeWidth="2" fill="none" />
          <rect x={g.x + 34} y="74" width="12" height="12" fill={g.x === 480 ? "var(--moss)" : "var(--accent)"} />
          <text x={g.x - 2} y="66" fontFamily="var(--font-geist-mono), monospace" fontSize="10" letterSpacing="1.2" fill="var(--graphite)">
            {g.label}
          </text>
        </g>
      ))}
      {between1.map(([x, y, r], i) => (
        <rect key={`a${i}`} x={x} y={y - 26} width="34" height="52" rx="1.5" fill="#fbf9f4" stroke="var(--graphite)" strokeWidth="0.8" transform={`rotate(${r} ${x + 17} ${y})`} />
      ))}
      {between2.map(([x, y, r], i) => (
        <rect key={`b${i}`} x={x} y={y - 26} width="34" height="52" rx="1.5" fill="#fbf9f4" stroke="var(--graphite)" strokeWidth="0.8" transform={`rotate(${r} ${x + 17} ${y})`} />
      ))}
      {/* rework loop */}
      <path d="M392 150 C 330 20, 160 20, 120 96" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="4 4" fill="none" />
      <rect x="398" y="124" width="34" height="52" rx="1.5" fill="var(--accent)" transform="rotate(-12 415 150)" />
      <text x="190" y="30" fontFamily="var(--font-geist-mono), monospace" fontSize="10" letterSpacing="1.2" fill="var(--accent)">
        REWORK
      </text>
      {/* reject */}
      <rect x="244" y="296" width="34" height="52" rx="1.5" fill="#9a958b" opacity="0.55" transform="rotate(58 261 322)" />
      <text x="232" y="370" fontFamily="var(--font-geist-mono), monospace" fontSize="10" letterSpacing="1.2" fill="var(--graphite)">
        REJECT
      </text>
      {/* delivered stack */}
      {stack.map((i) => (
        <rect key={`s${i}`} x="560" y={322 - i * 7} width="110" height="5" rx="1" fill="var(--moss)" opacity={0.65 + i * 0.04} />
      ))}
      <text x="560" y="240" fontFamily="var(--font-geist-mono), monospace" fontSize="10" letterSpacing="1.2" fill="var(--graphite)">
        DELIVERED
      </text>
    </svg>
  );
}
