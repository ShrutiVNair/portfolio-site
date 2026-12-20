/** Small diagrammatic glyph for each case study. Abstract, not data. */
export function CaseGlyph({ slug, dark = false }: { slug: string; dark?: boolean }) {
  const ink = dark ? "#f1eee7" : "#16140f";
  const dim = dark ? "#5e584e" : "#c9c2b4";
  const acc = dark ? "#e2643c" : "#b83a16";
  const moss = dark ? "#7fae8d" : "#3f6b4f";
  const common = { viewBox: "0 0 160 120", className: "h-full w-full", "aria-hidden": true } as const;

  if (slug === "deepswe") {
    const dots = [];
    for (let r = 0; r < 7; r++)
      for (let c = 0; c < 6; c++) {
        const cut = (r * 7 + c * 3) % 5 === 0;
        dots.push(<circle key={`${r}-${c}`} cx={10 + c * 9} cy={16 + r * 11} r="2" fill={cut ? dim : ink} />);
      }
    return (
      <svg {...common}>
        {dots}
        <path d="M70 12 V96 M76 12 V96" stroke={ink} strokeWidth="1.2" />
        <path d="M102 12 V96 M108 12 V96" stroke={ink} strokeWidth="1.2" />
        <rect x="72" y="8" width="5" height="5" fill={acc} />
        <rect x="104" y="8" width="5" height="5" fill={moss} />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x="122" y={86 - i * 6} width="30" height="3.5" fill={moss} />
        ))}
      </svg>
    );
  }
  if (slug === "frontierswe") {
    return (
      <svg {...common}>
        <line x1="6" y1="70" x2="154" y2="70" stroke={ink} strokeWidth="1.2" />
        {Array.from({ length: 15 }, (_, i) => (
          <line key={i} x1={10 + i * 10} y1="66" x2={10 + i * 10} y2="74" stroke={ink} strokeWidth="0.8" />
        ))}
        <path d="M118 66 C 110 20, 50 20, 40 64" stroke={acc} strokeWidth="1.2" strokeDasharray="3 3" fill="none" />
        <path d="M118 40 V100 M124 40 V100" stroke={ink} strokeWidth="1.2" />
        <rect x="120" y="36" width="5" height="5" fill={moss} />
        <path d="M74 84 l8 8 M82 84 l-8 8" stroke={acc} strokeWidth="1.4" />
      </svg>
    );
  }
  if (slug === "new-programs") {
    const cells = [];
    for (let r = 0; r < 6; r++)
      for (let c = 0; c < 10; c++) {
        const seed = r >= 4 && c < 5;
        cells.push(
          <rect
            key={`${r}-${c}`}
            x={12 + c * 14}
            y={18 + r * 14}
            width="9"
            height="9"
            fill={seed ? ink : "none"}
            stroke={seed ? ink : dim}
            strokeDasharray={seed ? undefined : "2 2"}
            strokeWidth="0.8"
          />,
        );
      }
    return (
      <svg {...common}>
        {cells}
        <rect x="9" y="71" width="73" height="31" fill="none" stroke={acc} strokeWidth="1.2" />
      </svg>
    );
  }
  // grading-agents: a trajectory with graded steps
  const pts = [
    [12, 90],
    [34, 72],
    [56, 80],
    [78, 50],
    [100, 58],
    [122, 30],
    [146, 36],
  ];
  return (
    <svg {...common}>
      {[0, 1, 2, 3].map((i) => (
        <line key={i} x1="6" x2="154" y1={22 + i * 24} y2={22 + i * 24} stroke={dim} strokeWidth="0.6" />
      ))}
      <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={ink} strokeWidth="1.2" />
      {pts.map(([x, y], i) => (
        <rect key={i} x={x - 3} y={y - 3} width="6" height="6" fill={i === 2 || i === 4 ? acc : i === 6 ? moss : ink} />
      ))}
    </svg>
  );
}
