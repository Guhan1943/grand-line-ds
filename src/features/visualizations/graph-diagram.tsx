import type { GraphStep } from "./trace";
import styles from "./visualization.module.css";

export function GraphDiagram({ nodes, graph, active }: {
  nodes: (number | null)[];
  graph: GraphStep;
  active: number[];
}) {
  const radius = nodes.length > 12 ? 164 : 116;
  const center = radius + 36;
  const diameter = center * 2;
  const positions = nodes.map((node, index) => {
    const angle = (2 * Math.PI * index) / nodes.length - Math.PI / 2;
    const distance = nodes.length > 1 ? radius : 0;
    return { node, x: center + distance * Math.cos(angle), y: center + distance * Math.sin(angle) };
  });
  const byNode = new Map(positions.map((point) => [point.node, point]));
  return (
    <figure className={styles.graph}>
      <svg aria-hidden="true" viewBox={"0 0 " + diameter + " " + diameter}>
        {graph.edges.map(([from, to]) => {
          const a = byNode.get(from);
          const b = byNode.get(to);
          if (!a || !b) return null;
          return from === to
            ? <circle key={from + "-loop"} className={styles.graphEdge} cx={a.x + 14} cy={a.y + 14} r={12} />
            : <line key={from + "-" + to} className={styles.graphEdge} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
        })}
        {positions.map(({ node, x, y }, index) => (
          <g key={index} className={styles.graphNode} data-active={active.includes(index)}
            data-visited={node !== null && graph.visited.includes(node)} data-scheduled={node !== null && graph.frontier.includes(node)}>
            <circle cx={x} cy={y} r={17} />
            <text x={x} y={y} dominantBaseline="central" textAnchor="middle">{node}</text>
          </g>
        ))}
      </svg>
      <figcaption>Solid ring: active · Dashed ring: scheduled · Filled circle: visited</figcaption>
    </figure>
  );
}
