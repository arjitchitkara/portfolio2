import { useLayoutEffect, useRef, useState } from 'react';
import { Activity, Box, Database, Globe, Layers, Server, Workflow } from 'lucide-react';

type Node = [label: string, icon: typeof Box, detail: string, outputs?: string[]];
type Layer = { title: string; columns: Node[][] };

const diagrams: Record<string, Layer[]> = {
  ops: [
    { title: 'Application', columns: [
      [['Nginx', Globe, 'Routes incoming dashboard and API requests to FastAPI. The database stays on the private Docker network.', ['FastAPI']]],
      [['FastAPI', Server, 'Serves the dashboard and manages monitors and incidents. It shares the connection pool with the worker.', ['PgBouncer']],
       ['Worker', Activity, 'Runs scheduled HTTP checks outside the web process. It records results and opens or resolves incidents when consecutive checks reach the configured thresholds.', ['PgBouncer']]],
      [['PgBouncer', Layers, 'Pools database connections for the API and worker. Alembic migrations connect directly to PostgreSQL.', ['PostgreSQL']]],
      [['PostgreSQL', Database, 'Stores monitor configuration, check history and incident records so the dashboard and worker see the same state.']]
    ] },
    { title: 'Observability', columns: [
      [['API + worker', Server, 'Both services expose metrics on the Compose network. Operators can inspect their health without publishing metrics through Nginx.', ['Prometheus']],
       ['Alloy', Layers, 'Collects logs from labelled Docker containers and forwards them to Loki with their service names.', ['Loki']]],
      [['Prometheus', Activity, 'Scrapes API and worker metrics every 15 seconds. Grafana queries these time series for trends and counts.', ['Grafana']],
       ['Loki', Database, 'Stores log streams for queries by service, including the Failure Lab health checks shown in the gallery.', ['Grafana']]],
      [['Grafana', Activity, 'Queries Prometheus for metrics and Loki for logs. The dashboards show monitor health, worker activity and service logs.']]
    ] }
  ],
  exchange: [{ title: 'Market data', columns: [
    [['HTTP', Globe, 'Loads the initial order book for the selected market. This gives the interface a starting set of bids and asks.', ['React state']],
     ['WebSocket', Activity, 'Subscribes to market depth updates from Backpack and passes price and quantity changes to the interface.', ['React state']]],
    [['React state', Layers, 'Matches incoming price levels against the current bids and asks, updating quantities without repeatedly fetching the full book.', ['Order book']]],
    [['Order book', Server, 'Renders the bid and ask tables beside the price history. The chart loads historical candles separately over HTTP.']]
  ] }],
  workflow: [{ title: 'Event flow', columns: [
    [['Webhook', Globe, 'Receives an event for a configured workflow and passes its payload into a new run.', ['Run + outbox']]],
    [['Run + outbox', Database, 'Writes the run and its pending event in one database transaction. The webhook does not wait for downstream actions.', ['Processor']]],
    [['Processor', Server, 'Polls the outbox for pending rows and publishes the corresponding run IDs to Kafka.', ['Kafka']]],
    [['Kafka', Layers, 'Carries each run ID and action stage to the worker, separating event intake from execution.', ['Worker']]],
    [['Worker', Workflow, 'Loads the workflow, runs the selected action and queues the next stage when the run has more steps.']]
  ] }],
  wallet: [{ title: 'Peer transfer', columns: [
    [['Server action', Server, 'Identifies the sender from the session and looks up the recipient before starting a transfer.', ['Row lock']]],
    [['Row lock', Database, 'Locks the sender’s balance row with SELECT FOR UPDATE. Concurrent transfers from that sender wait before checking available funds.', ['Debit + credit']]],
    [['Debit + credit', Layers, 'If funds are sufficient, Prisma decrements one balance and increments the other inside the same transaction.', ['Transfer record']]],
    [['Transfer record', Box, 'Records the sender, recipient and amount before commit. A failed write rolls back both balance changes.']]
  ] }]
};

function MapLayer({ layer }: { layer: Layer }) {
  const [{ selected, pulse }, select] = useState({ selected: layer.columns[0][0][0], pulse: 0 });
  const graph = useRef<HTMLDivElement>(null);
  const [paths, setPaths] = useState<{ from: string; to: string; d: string }[]>([]);
  const nodes = layer.columns.flat();
  const current = nodes.find(node => node[0] === selected)!;

  // Read actual button positions so connectors follow wrapped text and mobile stacking.
  useLayoutEffect(() => {
    const root = graph.current!;
    function measure() {
      const boxes = new Map(Array.from(root.querySelectorAll('button'), el => [el.value, el]));
      const vertical = getComputedStyle(root).flexDirection === 'column';
      setPaths(layer.columns.flat().flatMap(([from, , , outputs]) => (outputs ?? []).map(to => {
        const a = boxes.get(from)!;
        const b = boxes.get(to)!;
        const x = a.offsetLeft + a.offsetWidth * (vertical ? .5 : 1);
        const y = a.offsetTop + a.offsetHeight * (vertical ? 1 : .5);
        const endX = b.offsetLeft + (vertical ? b.offsetWidth / 2 : -5);
        const endY = b.offsetTop + (vertical ? -5 : b.offsetHeight / 2);
        const midX = (x + endX) / 2;
        const midY = (y + endY) / 2;
        const controls = vertical ? [x, midY, endX, midY] : [midX, y, midX, endY];
        return { from, to, d: 'M' + x + ',' + y + ' C' + controls.join(' ') + ' ' + endX + ',' + endY };
      })));
    }
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    root.querySelectorAll('button').forEach(button => observer.observe(button));
    return () => observer.disconnect();
  }, [layer]);

  return <>
    <div className="system-map" ref={graph} role="group" aria-label={layer.title}>
      <svg aria-hidden="true">
        <defs>
          <marker id="flow-arrow" viewBox="0 0 6 8" markerWidth="6" markerHeight="8" refX="3" refY="4" orient="auto">
            <path d="M0,0 L6,4 L0,8 Z" fill="context-stroke" />
          </marker>
        </defs>
        {paths.map(({ from, to, d }) => {
          const active = from === selected || to === selected;
          return <g key={from + to} fill="none">
            <path d={d} strokeWidth="1.6" stroke={active ? 'var(--mint)' : '#58746b'} markerEnd="url(#flow-arrow)" />
            {active && pulse > 0 && <path key={pulse} d={d} className="flow-pulse" opacity="0"
              pathLength="1" stroke="var(--accent)" strokeWidth="7" strokeLinecap="round" strokeDasharray="0 2" />}
          </g>;
        })}
      </svg>
      {layer.columns.map(column => <div className="node-column" key={column[0][0]}>
        {column.map(([label, Icon, , outputs]) => <button key={label} value={label} aria-pressed={label === selected}
          className={current[3]?.includes(label) || outputs?.includes(selected) ? 'connected' : ''}
          onClick={() => select({ selected: label, pulse: pulse + 1 })}>
          <Icon size={21} aria-hidden="true" />{label}
          {outputs && <span className="sr-only">Feeds {outputs.join(', ')}</span>}
        </button>)}
      </div>)}
    </div>
    <div className="node-info" aria-live="polite" aria-atomic="true">
      <strong>{selected}</strong><p>{current[2]}</p>
    </div>
  </>;
}

export default function Architecture({ id }: { id: string }) {
  const layers = diagrams[id];
  const [active, setActive] = useState(0);
  return <div className="architecture">
    {layers.length > 1 && <div className="layer-switch" role="group" aria-label="Architecture layer">
      {layers.map(({ title }, i) => <button key={title} aria-pressed={active === i} onClick={() => setActive(i)}>{title}</button>)}
    </div>}
    <MapLayer key={active} layer={layers[active]} />
  </div>;
}
