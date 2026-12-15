import { useRef, useState } from 'react';
import { Terminal, Linkedin, Mail, ExternalLink, ChevronRight, Code, Cpu, Database, Github, Play, X } from 'lucide-react';

type View = 'about' | 'projects' | 'skills' | 'contact';
const views: View[] = ['about', 'projects', 'skills', 'contact'];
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
    name: 'OpsWatch', status: 'Local MVP',
    description: 'A local-first uptime monitoring and incident-management application. Scheduled HTTP checks record service health, open incidents after repeated failures, and resolve them after recovery.',
    details: 'FastAPI dashboard, PostgreSQL history, PgBouncer connection pooling, and a background monitoring worker. Prometheus and Grafana provide metrics; Alloy and Loki collect container logs.',
    stack: ['FastAPI', 'PostgreSQL', 'Docker Compose', 'Nginx', 'Prometheus', 'Grafana'],
  },
  {
    name: 'Cryptocurrency Exchange Platform', status: 'Demo',
    description: 'A cryptocurrency exchange demo with live order book updates and market data visualization. WebSockets deliver updates with less repeated API polling.',
    details: 'A React and TypeScript trading interface backed by Node.js and Express. The project focuses on real-time client-server data flow.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'WebSockets'],
    live: 'https://exchange-ten-flame.vercel.app/', source: 'https://github.com/arjitchitkara/Exchange', video: true,
  },
  {
    name: 'Workflow Automation Platform', status: 'Project',
    description: 'An event-driven workflow engine that uses microservices and webhooks to coordinate multi-step application workflows.',
    details: 'Backend services trigger workflows, coordinate application steps, and track execution so progress can be reviewed.',
    stack: ['Next.js', 'TypeScript', 'Node.js', 'Redis', 'Kafka'], source: 'https://github.com/arjitchitkara/Zapier',
  },
  {
    name: 'Wallet Platform', status: 'Project',
    description: 'A financial application project with peer-to-peer transaction flows and balance tracking.',
    details: 'Built with a TypeScript application stack, PostgreSQL, and Prisma, with Turborepo for the development workspace.',
    stack: ['TypeScript', 'Next.js', 'PostgreSQL', 'Prisma', 'Turborepo'], source: 'https://github.com/arjitchitkara/wallet',
  },
];

function Link({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer" className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-200 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-400">{children}</a>;
}

function ExchangeVideo() {
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const source = `${import.meta.env.BASE_URL}media/exchange-demo.mp4`;
  return <div>
    <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-200 py-2">
      {open ? <X size={16} /> : <Play size={16} />} {open ? 'Close video' : 'Watch demo'}
    </button>
    {open && <div className="mt-3">
      <video controls playsInline preload="metadata" aria-label="Cryptocurrency exchange project demonstration" className="w-full aspect-video rounded-md bg-black" onError={() => setFailed(true)}>
        <source src={source} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
      {failed && <p role="alert" className="mt-2 text-sm text-red-300">The video could not be played here. <Link href={source}>Open the video file</Link></p>}
    </div>}
  </div>;
}

function About() {
  return <div className="space-y-8">
    <section aria-labelledby="profile-title">
      <h2 id="profile-title" className="text-xl font-semibold text-emerald-400 mb-3">About</h2>
      <p className="text-gray-300 leading-relaxed">I work on software and the systems that keep it running. My experience spans enterprise IT support, backend development, and monitoring. I am based in Calgary and focused on cloud, DevOps, infrastructure, and technical operations roles.</p>
    </section>
    <section aria-labelledby="experience-title">
      <h2 id="experience-title" className="text-xl font-semibold text-emerald-400 mb-4">Experience</h2>
      <div className="space-y-6">
        <article>
          <h3 className="font-semibold">Desktop Support Co-op</h3>
          <p className="text-emerald-300 text-sm mt-1">Elk Valley Resources (Glencore Group)</p>
          <p className="text-gray-400 text-sm mt-1">September 2025 - April 2026 | Fording River Coal Mine, Elkford, BC</p>
          <ul className="list-disc pl-5 mt-3 space-y-2 text-gray-300 text-sm leading-relaxed">
            <li>Resolved 250+ incidents per quarter involving Windows endpoints, Active Directory, SCCM, network access, and enterprise applications.</li>
            <li>Worked hands-on with 300+ devices as part of a team supporting 800+ endpoints for engineering, geology, and operations staff.</li>
            <li>Contributed to a measured 35% reduction in the team's average ticket closure time.</li>
            <li>Coordinated device migrations and security baseline rollouts at Fording River, the first site to complete the enterprise migration under Glencore security policies.</li>
          </ul>
        </article>
        <article>
          <h3 className="font-semibold">ML and Software Engineering Intern</h3>
          <p className="text-emerald-300 text-sm mt-1">Sphere Global</p>
          <p className="text-gray-400 text-sm mt-1">April 2025 - August 2025 | Remote</p>
          <p className="text-gray-300 text-sm leading-relaxed mt-3">Developed multi-camera image pipelines capturing 20+ images per vehicle inspection, trained and deployed damage-detection models, and integrated inference services into the inspection backend.</p>
        </article>
        <article>
          <h3 className="font-semibold">Web Developer Intern</h3>
          <p className="text-emerald-300 text-sm mt-1">Indian Institute of Technology</p>
          <p className="text-gray-400 text-sm mt-1">April 2024 - July 2024</p>
          <p className="text-gray-300 text-sm leading-relaxed mt-3">Developed a React weather dashboard for environmental sensor data, with API integration, responsive components, and data caching using TanStack Query.</p>
        </article>
      </div>
    </section>
    <section aria-labelledby="education-title">
      <h2 id="education-title" className="text-xl font-semibold text-emerald-400 mb-3">Education</h2>
      <p className="font-semibold">University of Calgary</p>
      <p className="text-gray-300 mt-1">Bachelor of Science in Computer Science</p>
      <p className="text-gray-400 text-sm mt-1">September 2022 - December 2026</p>
      <p className="text-gray-300 text-sm mt-3">Concentration in Distributed Systems and Network Security. Dean's List: 2022-2023, 2023-2024, 2024-2025.</p>
      <p className="text-gray-400 text-sm mt-2">Computer Science Alumni Chapter Undergraduate Scholarship, UCCSSA Award, and International Entrance Award.</p>
    </section>
  </div>;
}

function App() {
  const [view, setView] = useState<View>('about');
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  function navigate(next: View) {
    setView(next);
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

  return <div className="min-h-screen bg-gray-900 text-gray-100 p-4 md:p-8 font-mono">
    <div className="max-w-4xl mx-auto">
      <header className="py-6 md:py-8">
        <p className="text-sm text-emerald-400 mb-3">Calgary, Alberta</p>
        <h1 className="text-3xl font-bold">Arjit Chitkara</h1>
        <p className="text-gray-300 mt-3 leading-relaxed">Software development, infrastructure, and monitoring.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-3 mt-5 text-sm">
          <Link href="mailto:arjitchitkarawork@gmail.com"><Mail size={16} /> Email</Link>
          <Link href="https://github.com/arjitchitkara"><Github size={16} /> GitHub</Link>
          <Link href="https://www.linkedin.com/in/arjitchitkara"><Linkedin size={16} /> LinkedIn</Link>
        </div>
      </header>
      <main className="bg-gray-800/70 rounded-lg border border-gray-700 overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-700 flex items-center gap-2 text-sm text-gray-400"><Terminal size={16} aria-hidden="true" /> portfolio.sh</div>
        <nav aria-label="Portfolio sections" className="flex flex-wrap gap-2 p-4 border-b border-gray-700">
          {views.map(item => { const Icon = icons[item]; return <button key={item} type="button" aria-current={view === item ? 'page' : undefined} onClick={() => navigate(item)} className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm border transition-colors ${view === item ? 'border-emerald-400 text-emerald-300 bg-emerald-400/10' : 'border-gray-600 text-gray-300 hover:border-emerald-400'}`}><Icon size={16} />{item.charAt(0).toUpperCase() + item.slice(1)}</button>; })}
        </nav>
        <div className="p-4 sm:p-6 min-h-[400px]">
          {view === 'about' && <About />}
          {view === 'projects' && <section aria-labelledby="projects-title">
            <h2 id="projects-title" className="text-xl font-semibold text-emerald-400 mb-5">Projects</h2>
            <div className="space-y-5">{projects.map(project => <article key={project.name} className="border border-gray-700 rounded-lg p-4 sm:p-5">
              <div className="flex flex-wrap items-start justify-between gap-2"><h3 className="text-lg font-semibold">{project.name}</h3><span className="text-xs text-emerald-300 border border-gray-600 rounded px-2 py-1">{project.status}</span></div>
              <p className="text-gray-300 text-sm mt-3 leading-relaxed">{project.description}</p>
              <p className="text-gray-400 text-sm mt-3 leading-relaxed">{project.details}</p>
              <ul aria-label="Technologies" className="flex flex-wrap gap-2 mt-4">{project.stack.map(skill => <li key={skill} className="text-xs text-gray-300 bg-gray-700/50 rounded px-2 py-1">{skill}</li>)}</ul>
              <div className="flex flex-wrap gap-5 mt-4 text-sm">{project.live && <Link href={project.live}><ExternalLink size={16} /> Live demo</Link>}{project.source && <Link href={project.source}><Github size={16} /> Source code</Link>}</div>
              {project.video && <ExchangeVideo />}
            </article>)}</div>
          </section>}
          {view === 'skills' && <section aria-labelledby="skills-title"><h2 id="skills-title" className="text-xl font-semibold text-emerald-400 mb-5">Technical skills</h2><div className="space-y-6">{Object.entries(skillGroups).map(([title, skills]) => <div key={title}><h3 className="font-semibold mb-3">{title}</h3><ul className="flex flex-wrap gap-2">{skills.map(skill => <li key={skill} className="px-2 py-1 bg-gray-700/50 text-gray-300 text-sm rounded border border-gray-600">{skill}</li>)}</ul></div>)}</div></section>}
          {view === 'contact' && <section aria-labelledby="contact-title"><h2 id="contact-title" className="text-xl font-semibold text-emerald-400 mb-4">Contact</h2><p className="text-gray-300 leading-relaxed mb-6">Open to opportunities in cloud, DevOps, infrastructure, and technical operations.</p><div className="flex flex-col items-start gap-5 text-sm break-all"><Link href="mailto:arjitchitkarawork@gmail.com"><Mail size={18} /> arjitchitkarawork@gmail.com</Link><Link href="https://www.linkedin.com/in/arjitchitkara"><Linkedin size={18} /> linkedin.com/in/arjitchitkara</Link><Link href="https://github.com/arjitchitkara"><Github size={18} /> github.com/arjitchitkara</Link></div></section>}
        </div>
        <form onSubmit={runCommand} className="border-t border-gray-700 p-4 sm:px-6">
          <label htmlFor="terminal-command" className="sr-only">Portfolio command</label>
          <div className="flex items-center gap-2 text-sm"><span className="text-emerald-400 shrink-0">@portfolio</span><ChevronRight size={16} className="text-emerald-400 shrink-0" /><input id="terminal-command" ref={inputRef} value={input} onChange={event => setInput(event.target.value)} autoComplete="off" spellCheck={false} className="min-w-0 flex-1 bg-transparent text-gray-200 outline-none focus:ring-1 focus:ring-emerald-400 rounded px-2 py-1" /><button type="submit" className="px-3 py-2 border border-gray-600 rounded-md hover:border-emerald-400">Run</button></div>
          {error && <p role="status" className="text-sm text-gray-300 mt-3 break-words">{error}</p>}
        </form>
      </main>
      <footer className="py-6 text-xs text-gray-500">Arjit Chitkara</footer>
    </div>
  </div>;
}

export default App;
