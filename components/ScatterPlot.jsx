function makePoints() {
  let seed = 7;

  function random() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }

  return Array.from({ length: 70 }, () => {
    const x = 20 + random() * 260;
    const y = 210 - (x - 20) * 0.73 - (random() - 0.5) * 70;
    return { x: x.toFixed(1), y: Math.max(12, Math.min(228, y)).toFixed(1) };
  });
}

const points = makePoints();

export default function ScatterPlot({ compact = false }) {
  return (
    <svg
      className={compact ? "dots sm" : "dots"}
      viewBox="0 0 300 240"
      aria-hidden="true"
    >
      <path
        d="M20 215 L280 20"
        stroke="#fff"
        strokeWidth="2"
        strokeDasharray="5 6"
        fill="none"
      />
      {points.map(({ x, y }, index) => (
        <circle key={index} cx={x} cy={y} r="3.6" />
      ))}
    </svg>
  );
}
