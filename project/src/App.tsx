import { useRef, useState } from 'react';
import { Terminal, Linkedin, Mail, ChevronRight, Code, Cpu, Database, Github, Play, X, Maximize2 } from 'lucide-react';

type View = 'about' | 'projects' | 'skills' | 'contact';
const views: View[] = ['projects', 'about', 'skills', 'contact'];
const icons = { about: Code, projects: Cpu, skills: Database, contact: Mail };
const skillGroups = {
  'Cloud and infrastructure': ['Docker', 'Docker Compose', 'Nginx', 'GitHub Actions', 'Terraform', 'AWS', 'Azure', 'Cloudflare', 'Linux fundamentals'],
  'Monitoring and operations': ['Prometheus', 'Grafana', 'Loki', 'Alloy', 'HTTP health checks', 'Incident tracking'],
  'Enterprise systems': ['Windows', 'Active Directory', 'SCCM', 'Endpoint troubleshooting', 'Access management'],
  'Languages': ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'C++', 'SQL'],
  'Frameworks and data': ['FastAPI', 'React', 'Next.js', 'Node.js', 'Express', 'PostgreSQL', 'MySQL', 'MongoDB'],
};
const projects = [
  {
    name: 'OpsWatch', image: 'opswatch.png', caption: 'Uptime checks and automatic incident tracking.',
    description: 'A local-first uptime monitoring and incident-management application. Scheduled HTTP checks record service health, open incidents after repeated failures, and resolve them after recovery.',
    details: 'FastAPI dashboard, PostgreSQL history, PgBouncer connection pooling, and a background monitoring worker. Prometheus and Grafana provide metrics; Alloy and Loki collect container logs.',
    stack: ['FastAPI', 'PostgreSQL', 'Docker Compose', 'Nginx', 'Prometheus', 'Grafana'],
  },
  {
    name: 'Crypto Exchange', image: 'exchange.jpg', caption: 'Live market charts and order book updates.',
    description: 'A cryptocurrency exchange demo with live order book updates and market data visualization. WebSockets deliver updates with less repeated API polling.',
    details: 'A React and TypeScript trading interface backed by Node.js and Express. The project focuses on real-time client-server data flow.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'WebSockets'],
    source: 'https://github.com/arjitchitkara/Exchange', video: true,
  },
  {
    name: 'Workflow Automation Platform',
    description: 'An event-driven workflow engine that uses microservices and webhooks to coordinate multi-step application workflows.',
    details: 'Backend services trigger workflows, coordinate application steps, and track execution so progress can be reviewed.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Redis', 'Kafka'], source: 'https://github.com/arjitchitkara/Zapier',
  },
  {
    name: 'Wallet Platform',
    description: 'A financial application project with peer-to-peer transaction flows and balance tracking.',
    details: 'Built with a TypeScript application stack, PostgreSQL, and Prisma, with Turborepo for the development workspace.',
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Prisma', 'Turborepo'], source: 'https://github.com/arjitchitkara/wallet',
  },
];

function Link({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer" className="external">{children}</a>;
}

function Preview({ project }: { project: typeof projects[number] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const source = `${import.meta.env.BASE_URL}media/exchange-demo.mp4`;
  const image = <img src={`${import.meta.env.BASE_URL}media/${project.image}`}
    alt={project.video ? 'Exchange candlestick chart and order book' : 'OpsWatch dashboard with a simulated HTTP incident'} />;

  return <>
    <button className="preview" aria-label={project.video ? 'Play Exchange demo' : 'Enlarge OpsWatch demo dashboard'}
      onClick={() => {
        dialog.current?.showModal();
        setPlaying(Boolean(project.video));
      }}>
      {image}
      <span>{project.video ? <><Play size={14} fill="currentColor" /> Play 0:50</> : <><Maximize2 size={14} /> Demo data</>}</span>
    </button>
    <dialog ref={dialog} aria-label={project.name} onClose={() => { setPlaying(false); setFailed(false); }}>
      <form method="dialog"><strong>{project.name} / {project.video ? 'Video' : 'Demo data'}</strong>
        <button title="Close" aria-label="Close"><X /></button>
      </form>
      {playing ? <video controls autoPlay playsInline src={source} aria-label="Exchange demo" onError={() => setFailed(true)} /> : image}
      {failed && <p role="alert">Playback unavailable. <Link href={source}>Open video file</Link></p>}
    </dialog>
  </>;
}

function Projects() {
  return <section aria-label="Projects" className="work">
    {projects.map(project => <article key={project.name}>
      {project.image && <>
        <Preview project={project} />
        <h2>{project.name}</h2>
        <p>{project.caption}</p>
      </>}
      <details>
        <summary>{project.image ? 'Technical details' : project.name}</summary>
        <p>{project.description}</p>
        <p>{project.details}</p>
        <p className="stack">{project.stack.join(' / ')}</p>
        {project.source && <Link href={project.source}><Github size={16} /> Source code</Link>}
      </details>
    </article>)}
  </section>;
}

function About() {
  return <div className="space-y-8">
    <section aria-labelledby="experience-title">
      <h2 id="experience-title" className="text-xl font-semibold mint mb-4">Experience</h2>
      <div className="space-y-6">
        <details><summary>
          <h3 className="font-semibold">Desktop Support Co-op</h3>
          <p className="mint text-sm mt-1">Elk Valley Resources (Glencore Group)</p>
          <p className="text-zinc-400 text-sm mt-1">September 2025 - April 2026 | Fording River Coal Mine, Elkford, BC</p></summary>
          <ul className="list-disc pl-5 mt-3 space-y-2 text-zinc-300 text-sm leading-relaxed">
            <li>Resolved 250+ incidents per quarter involving Windows endpoints, Active Directory, SCCM, network access, and enterprise applications.</li>
            <li>Worked hands-on with 300+ devices as part of a team supporting 800+ endpoints for engineering, geology, and operations staff.</li>
            <li>Contributed to a measured 35% reduction in the team's average ticket closure time.</li>
            <li>Coordinated device migrations and security baseline rollouts at Fording River, the first site to complete the enterprise migration under Glencore security policies.</li>
          </ul>
        </details>
        <details><summary>
          <h3 className="font-semibold">ML and Software Engineering Intern</h3>
          <p className="mint text-sm mt-1">Sphere Global</p>
          <p className="text-zinc-400 text-sm mt-1">April 2025 - August 2025 | Remote</p></summary>
          <p className="text-zinc-300 text-sm leading-relaxed mt-3">Developed multi-camera image pipelines capturing 20+ images per vehicle inspection, trained and deployed damage-detection models, and integrated inference services into the inspection backend.</p>
        </details>
        <details><summary>
          <h3 className="font-semibold">Web Developer Intern</h3>
          <p className="mint text-sm mt-1">Indian Institute of Technology</p>
          <p className="text-zinc-400 text-sm mt-1">April 2024 - July 2024</p></summary>
          <p className="text-zinc-300 text-sm leading-relaxed mt-3">Developed a React weather dashboard for environmental sensor data, with API integration, responsive components, and data caching using TanStack Query.</p>
        </details>
      </div>
    </section>
    <section aria-labelledby="education-title">
      <h2 id="education-title" className="text-xl font-semibold mint mb-3">Education</h2>
      <p className="font-semibold">University of Calgary</p>
      <p className="text-zinc-300 mt-1">Bachelor of Science in Computer Science</p>
      <p className="text-zinc-400 text-sm mt-1">September 2022 - December 2026</p>
      <p className="text-zinc-300 text-sm mt-3">Concentration in Distributed Systems and Network Security. Dean's List: 2022-2023, 2023-2024, 2024-2025.</p>
      <p className="text-zinc-400 text-sm mt-2">Computer Science Alumni Chapter Undergraduate Scholarship, UCCSSA Award, and International Entrance Award.</p>
    </section>
  </div>;
}

function App() {
  const [view, setView] = useState<View>('projects');
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  function navigate(next: View) {
    setView(next);
    document.querySelector('nav')?.scrollIntoView({ block: 'nearest' });
    setError('');
  }
  function runCommand(event: React.FormEvent) {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (views.includes(command as View)) navigate(command as View);
    else if (command === 'clear') { setError(''); inputRef.current?.focus(); }
    else if (command === 'help') setError('Available commands: about, projects, skills, contact, clear.');
    else if (command) setError(`Unknown command: ${command}. Type help to see available commands.`);
    setInput('');
  }

  return <div className="portfolio-shell min-h-screen font-mono">
    <div className="portfolio-layout">
      <header className="identity">
        <div className="identity-meta"><span><Terminal size={19} /> arjit@portfolio:~</span><span>Calgary, AB</span></div>
        <div className="hero">
        <img className="ridge" src="/media/ridge.svg" alt="" />
        <p className="identity-command">$ whoami<span className="terminal-cursor" aria-hidden="true" /></p>
        <h1 className="identity-name">Arjit Chitkara<span>.</span></h1>
        <div className="identity-bottom"><p>Cloud / DevOps / Infrastructure</p>
        <div className="identity-links flex flex-wrap gap-x-5 gap-y-3 text-sm">
          <Link href="mailto:arjitchitkarawork@gmail.com"><Mail size={16} /> Email</Link>
          <Link href="https://github.com/arjitchitkara"><Github size={16} /> GitHub</Link>
          <Link href="https://www.linkedin.com/in/arjitchitkara"><Linkedin size={16} /> LinkedIn</Link>
        </div></div></div>
      </header>
      <main className="terminal-surface overflow-hidden">
        <nav aria-label="Portfolio sections">
          {views.map(item => {
            const Icon = icons[item];
            return <button key={item} aria-current={view === item ? 'page' : undefined} onClick={() => navigate(item)}>
              <Icon size={16} />{item}
            </button>;
          })}
        </nav>
        <div className="terminal-content" key={view}>
          {view === 'about' && <About />}
          {view === 'projects' && <Projects />}
          {view === 'skills' && <section aria-labelledby="skills-title"><h2 id="skills-title" className="text-xl font-semibold mint mb-5">Technical skills</h2><div className="space-y-6">{Object.entries(skillGroups).map(([title, skills]) => <div key={title}><h3 className="font-semibold mb-3">{title}</h3><ul className="flex flex-wrap gap-2">{skills.map(skill => <li key={skill} className="px-2 py-1 chip text-zinc-300 text-sm rounded border rule">{skill}</li>)}</ul></div>)}</div></section>}
          {view === 'contact' && <section aria-labelledby="contact-title"><h2 id="contact-title" className="text-xl font-semibold mint mb-4">Contact</h2><p className="text-zinc-300 leading-relaxed mb-6">Open to opportunities in cloud, DevOps, infrastructure, and technical operations.</p><div className="flex flex-col items-start gap-5 text-sm break-all"><Link href="mailto:arjitchitkarawork@gmail.com"><Mail size={18} /> arjitchitkarawork@gmail.com</Link><Link href="https://www.linkedin.com/in/arjitchitkara"><Linkedin size={18} /> linkedin.com/in/arjitchitkara</Link><Link href="https://github.com/arjitchitkara"><Github size={18} /> github.com/arjitchitkara</Link></div></section>}
        </div>
        <form onSubmit={runCommand} className="terminal-input border-t rule p-4 sm:px-6">
          <label htmlFor="terminal-command" className="sr-only">Portfolio command</label>
          <div className="flex items-center gap-2 text-sm"><span className="mint shrink-0">@portfolio</span><ChevronRight size={16} className="mint shrink-0" /><input id="terminal-command" ref={inputRef} value={input} onChange={event => setInput(event.target.value)} autoComplete="off" spellCheck={false} className="min-w-0 flex-1 bg-transparent text-zinc-200 outline-none focus:ring-1  rounded px-2 py-1" /><button type="submit" className="px-3 py-2 border rule rounded-md ">Run</button></div>
          {error && <p role="status" className="text-sm text-zinc-300 mt-3 break-words">{error}</p>}
        </form>
      </main>
      <footer className="portfolio-footer"><span>ARJIT CHITKARA</span><span>END OF OUTPUT <span aria-hidden="true">_</span></span></footer>
    </div>
  </div>;
}

export default App;
