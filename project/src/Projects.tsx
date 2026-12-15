import { useRef, useState } from 'react';
import { Network, ChevronLeft, ChevronRight, Github, Images, Play, X, ZoomIn } from 'lucide-react';

import Architecture from './Architecture';

type Slide = { title: string; caption?: string; image?: string; video?: boolean; diagram?: string };
type Project = { name: string; cover?: string; framing?: string; summary: string; tools: string; repo?: string; slides: Slide[] };

const projects: Project[] = [
  {
    name: 'OpsWatch', cover: 'ops-card.jpg', summary: 'Uptime checks and automatic incident tracking.',
    tools: 'FastAPI / PostgreSQL / Docker Compose / Nginx',
    slides: [
      { title: 'Overview', image: 'ops-live.jpg', caption: 'A local Docker deployment. The dashboard separates individual failed checks from incidents that need attention.' },
      { title: 'Incident timeline', image: 'incident.jpg', caption: 'The failure reason stays alongside the response timeline. The default policy opens an incident after three consecutive failures and resolves it after two successful checks.' },
      { title: 'Metrics', image: 'metrics.jpg', caption: 'Prometheus collects API and worker metrics. Grafana shows how monitor health changes over time.' },
      { title: 'Service logs', image: 'health-logs.jpg', caption: 'Alloy forwards container logs to Loki. Filtering by service here isolates health requests to the Failure Lab.' },
      { title: 'Architecture', diagram: 'ops' }
    ]
  },
  {
    name: 'Crypto Exchange', framing: 'market', summary: 'Live market charts and order book updates.',
    tools: 'Next.js / TypeScript / WebSockets / Express', repo: 'Exchange',
    slides: [
      { title: 'Recording', video: true, image: 'exchange.jpg', caption: 'A 50-second walkthrough of the trading interface, price chart and order book.' },
      { title: 'Trading interface', image: 'exchange.jpg', caption: 'The chart sits beside the current bids and asks so price history and available orders can be compared at a glance.' },
      { title: 'Market data', diagram: 'exchange' }
    ]
  },
  {
    name: 'Workflow Automation', cover: 'flow-card.jpg', summary: 'Webhooks trigger multi-step background jobs.',
    tools: 'Next.js / Node.js / Prisma / Kafka', repo: 'Zapier',
    slides: [
      { title: 'Workflow editor', image: 'workflow.jpg', caption: 'Static preview of my project’s editor components using sample data: a webhook triggers an email action.' },
      { title: 'Event flow', diagram: 'workflow' }
    ]
  },
  {
    name: 'Wallet', framing: 'deposit', summary: 'Peer-to-peer transfers and balance tracking.',
    tools: 'Next.js / TypeScript / Prisma / PostgreSQL / Turborepo', repo: 'wallet',
    slides: [
      { title: 'Add money', image: 'wallet.png', caption: 'The demo starts a deposit from a selected bank. A simulated bank callback updates the wallet balance.' },
      { title: 'Peer transfer', diagram: 'wallet' }
    ]
  }
];

function Gallery({ project }: { project: Project }) {
  const { slides, name, repo } = project;
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);
  const slide = index === null ? null : slides[index];
  const video = '/media/exchange-demo.mp4';

  function show(next: number) {
    setFailed(false);
    setIndex((next + slides.length) % slides.length);
    if (!dialog.current?.open) dialog.current?.showModal();
  }

  return <article>
    <div className="project-heading">
      <h2>{name}</h2>
      <div className="project-links">
        <button onClick={() => show(slides.length - 1)} aria-label={name + ' architecture'} aria-haspopup="dialog"><Network size={17} /> Architecture</button>
        {repo && <a href={'https://github.com/arjitchitkara/' + repo} target="_blank" rel="noopener noreferrer" title="View source on GitHub" aria-label={name + ' source on GitHub'}><Github size={19} /></a>}
      </div>
    </div>
    <button className="preview" aria-label={slides[0].video ? 'Play Exchange demo' : 'Explore ' + name}
      onClick={() => show(0)}>
      <img className={project.framing} src={'/media/' + (project.cover ?? slides[0].image)} alt="" loading={repo && repo !== 'Exchange' ? 'lazy' : 'eager'} />
      <span>{slides[0].video ? <><Play size={14} fill="currentColor" /> Play 0:50</> : <><Images size={16} /> Gallery</>}</span>
    </button>
    <p>{project.summary}</p>

    <dialog ref={dialog} aria-label={name} onClose={() => setIndex(null)}
      onKeyDown={e => {
        if (index === null || e.target instanceof HTMLVideoElement) return;
        if (e.key === 'ArrowLeft') show(index - 1);
        if (e.key === 'ArrowRight') show(index + 1);
      }}>
      <form method="dialog"><strong>{name}</strong>
        <button title="Close" aria-label="Close"><X size={22} /></button>
      </form>
      {slide && index !== null && <>
        <div className="slide-bar">
          <button onClick={() => show(index - 1)} title="Previous view" aria-label="Previous view"><ChevronLeft /></button>
          <span aria-live="polite">{index + 1} / {slides.length} &nbsp; {slide.title}</span>
          <button onClick={() => show(index + 1)} title="Next view" aria-label="Next view"><ChevronRight /></button>
        </div>
        <div className="slide" key={index}>
          {slide.diagram ? <Architecture id={slide.diagram} /> : slide.video ?
            <video controls playsInline autoPlay aria-label="Exchange walkthrough" src={video} poster="/media/exchange.jpg" onError={() => setFailed(true)} /> :
            <a href={'/media/' + slide.image} target="_blank" rel="noopener noreferrer" title="Open full-size image" aria-label={'Open full-size ' + slide.title}>
              <img src={'/media/' + slide.image} alt={name + ': ' + slide.title} onError={() => setFailed(true)} />
              <ZoomIn size={24} />
            </a>}
          {failed && <p role="alert">{slide.video ? <a href={video}>Open video file</a> : 'Image unavailable.'}</p>}
        </div>
        <div className="slide-text">{slide.caption && <p>{slide.caption}</p>}<p className="stack">{project.tools}</p></div>
      </>}
    </dialog>
  </article>;
}

export default function Projects() {
  return <section aria-label="Projects" className="work">
    {projects.map(project => <Gallery key={project.name} project={project} />)}
  </section>;
}
