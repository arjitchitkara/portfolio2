import { useRef, useState } from 'react';
import { Terminal, Linkedin, Mail, ChevronRight, ArrowUpRight, Cpu, Database, Github, Briefcase, GraduationCap } from 'lucide-react';

import Mountain from './Mountain';
import Projects from './Projects';

type View = 'about' | 'projects' | 'skills' | 'contact';
const views: View[] = ['projects', 'about', 'skills', 'contact'];
const icons = { about: Briefcase, projects: Cpu, skills: Database, contact: Mail };
const skillGroups = {
  'Cloud and infrastructure': ['Docker', 'Docker Compose', 'Nginx', 'GitHub Actions', 'Terraform', 'AWS', 'Azure', 'Cloudflare', 'Linux fundamentals'],
  'Monitoring and operations': ['Prometheus', 'Grafana', 'Loki', 'Alloy', 'HTTP health checks', 'Incident tracking'],
  'Enterprise systems': ['Windows', 'Active Directory', 'SCCM', 'Endpoint troubleshooting', 'Access management'],
  'Languages': ['Python', 'Java', 'JavaScript', 'TypeScript', 'C', 'C++', 'SQL'],
  'Frameworks and data': ['FastAPI', 'React', 'Next.js', 'Node.js', 'Express', 'PostgreSQL', 'MySQL', 'MongoDB'],
};
const commands: Record<string, View> = {
  projects: 'projects', 'ls projects': 'projects', about: 'about', whoami: 'about',
  experience: 'about', 'cat experience': 'about', skills: 'skills', contact: 'contact'
};
const options = [...Object.keys(commands), 'help', 'clear'];
const logos = new Set(['Docker', 'Terraform', 'Nginx', 'GitHub Actions', 'Azure', 'Prometheus', 'Grafana', 'Python', 'TypeScript', 'PostgreSQL', 'React', 'Linux fundamentals']);

function Skills() {
  return <section aria-label="Technical skills" className="skills">
    {Object.entries(skillGroups).map(([title, skills]) => <div key={title}>
      <h2>{title}</h2>
      <ul>{skills.map(skill => <li key={skill}>
        {logos.has(skill) && <img width="23" height="23" alt="" src={'/media/' + skill.toLowerCase().replace(' fundamentals', '').replace(' ', '') + '.svg'} />}
        {skill}
      </li>)}</ul>
    </div>)}
  </section>;
}

function Link({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target={href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer" className="external">{children}</a>;
}

function Experience({ onOpen }: { onOpen?: () => void }) {
  return <section className="experience" aria-label="Featured experience">
    <div className="experience-title">
      <h2><Briefcase size={21} /> Experience</h2>
      {onOpen && <button onClick={onOpen}>All roles <ArrowUpRight size={17} /></button>}
    </div>
    <div className="experience-body">
      <div>
        <h3>Elk Valley Resources</h3>
        <p>Desktop Support Co-op &middot; Glencore Group</p>
        <p>Fording River Coal Mine, BC</p>
        <span>Sep 2025 – Apr 2026</span>
      </div>
      <dl>
        <div><dt>Incidents resolved</dt><dd>250+</dd></div>
        <div><dt>Devices I worked on</dt><dd>300+</dd></div>
        <div><dt>Reduction in team ticket closure time</dt><dd>35%</dd></div>
      </dl>
    </div>
  </section>;
}

function About() {
  return <div className="career space-y-8">
    <Experience />
    <section aria-labelledby="experience-title">
      <h2 id="experience-title" className="text-xl font-semibold mint mb-4">Work history</h2>
      <div className="timeline">
        <details><summary>
          <h3 className="font-semibold">Desktop Support Co-op</h3>
          <p className="mint text-sm mt-1">Elk Valley Resources (Glencore Group)</p>
          <p className="text-zinc-400 text-sm mt-1">September 2025 - April 2026 | Fording River Coal Mine, Elkford, BC</p></summary>
          <ul className="list-disc pl-5 mt-3 space-y-2 text-zinc-300 text-sm leading-relaxed">
            <li>Resolved 250+ incidents involving Windows endpoints, Active Directory, SCCM, network access, and enterprise applications.</li>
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
      <p className="text-zinc-300 text-sm mt-3">Dean's List: 2022-2023, 2023-2024, 2024-2025.</p>
      <p className="text-zinc-400 text-sm mt-2">Computer Science Alumni Chapter Undergraduate Scholarship, UCCSSA Award, and International Entrance Award.</p>
    </section>
  </div>;
}

function App() {
  const [view, setView] = useState<View>('projects');
  const [input, setInput] = useState('');
  const [message, setMessage] = useState('');
  const history = useRef<string[]>([]);
  const position = useRef(0);
  const draft = useRef('');
  const navigation = useRef<HTMLElement>(null);

  function navigate(next: View) {
    setView(next);
    setMessage('');
    navigation.current?.focus({ preventScroll: true });
    navigation.current?.scrollIntoView({ block: 'nearest' });
  }

  function runCommand(event: React.FormEvent) {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;
    history.current = [...history.current.slice(-49), command];
    position.current = history.current.length;
    setInput('');
    if (Object.prototype.hasOwnProperty.call(commands, command)) navigate(commands[command]);
    else if (command === 'clear') setMessage('');
    else if (command === 'help') setMessage(options.join('  /  '));
    else setMessage('Unknown command. Type help for available commands.');
  }

  function handleKey(event: React.KeyboardEvent<HTMLInputElement>) {
    const { key } = event;
    if (event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
    if (key === 'Tab' && input.trim()) {
      const matches = options.filter(c => c.startsWith(input.toLowerCase()));
      if (matches.length === 1 && matches[0] !== input) {
        event.preventDefault();
        setInput(matches[0]);
        setMessage('');
      } else if (matches.length > 1) setMessage(matches.join(' / '));
    }
    if (key !== 'ArrowUp' && key !== 'ArrowDown') return;
    event.preventDefault();
    const end = history.current.length;
    if (position.current === end) draft.current = input;
    position.current = Math.max(0, Math.min(end, position.current + (key === 'ArrowUp' ? -1 : 1)));
    setInput(history.current[position.current] ?? draft.current);
  }

  return <div className="portfolio-shell min-h-screen">
    <div className="portfolio-layout">
      <header className="identity">
        <div className="identity-meta"><span><Terminal size={19} /> arjit@portfolio:~</span><span>Calgary, AB</span></div>
        <div className="hero">
        <Mountain />
        <p className="identity-command">$ whoami<span className="terminal-cursor" aria-hidden="true" /></p>
        <h1 className="identity-name">Arjit Chitkara<span>.</span></h1>
        <div className="identity-bottom"><p>Cloud / DevOps / Infrastructure</p>
        <div className="identity-links flex flex-wrap gap-x-5 gap-y-3 text-sm">
          <Link href="mailto:arjitchitkarawork@gmail.com"><Mail size={16} /> Email</Link>
          <Link href="https://github.com/arjitchitkara"><Github size={16} /> GitHub</Link>
          <Link href="https://www.linkedin.com/in/arjitchitkara"><Linkedin size={16} /> LinkedIn</Link>
        </div>
        <button className="credentials" onClick={() => navigate('about')} aria-label="View experience and education">
          <span><Briefcase size={15} /> Elk Valley Resources</span>
          <span><GraduationCap size={16} /> University of Calgary</span>
        </button>
        </div></div>
      </header>
      <main className="terminal-surface">
        <nav ref={navigation} tabIndex={-1} aria-label="Portfolio sections">
          {views.map(item => {
            const Icon = icons[item];
            return <button key={item} aria-current={view === item ? 'page' : undefined} onClick={() => navigate(item)}>
              <Icon size={16} />{item === 'about' ? 'Experience' : item}
            </button>;
          })}
        </nav>
        <div className="terminal-content" key={view}>
          {view === 'about' && <About />}
          {view === 'projects' && <Projects><Experience onOpen={() => navigate('about')} /></Projects>}
          {view === 'skills' && <Skills />}
          {view === 'contact' && <section aria-labelledby="contact-title"><h2 id="contact-title" className="text-xl font-semibold mint mb-4">Contact</h2><p className="text-zinc-300 leading-relaxed mb-6">Open to opportunities in cloud, DevOps, infrastructure, and technical operations.</p><div className="flex flex-col items-start gap-5 text-sm break-all"><Link href="mailto:arjitchitkarawork@gmail.com"><Mail size={18} /> arjitchitkarawork@gmail.com</Link><Link href="https://www.linkedin.com/in/arjitchitkara"><Linkedin size={18} /> linkedin.com/in/arjitchitkara</Link><Link href="https://github.com/arjitchitkara"><Github size={18} /> github.com/arjitchitkara</Link></div></section>}
        </div>
        <form onSubmit={runCommand} className="terminal-input border-t rule p-4 sm:px-6">
          <label htmlFor="terminal-command" className="sr-only">Portfolio command</label>
          <div className="flex items-center gap-2 text-sm"><span className="mint shrink-0">@portfolio</span><ChevronRight size={16} className="mint shrink-0" /><input id="terminal-command" placeholder="help" value={input} onKeyDown={handleKey}
            onChange={event => { setInput(event.target.value); position.current = history.current.length; }} autoComplete="off" spellCheck={false} className="min-w-0 flex-1 bg-transparent text-zinc-200 outline-none focus:ring-1  rounded px-2 py-1" /><button type="submit" className="px-3 py-2 border rule rounded-md ">Run</button></div>
          {message && <p role="status" className="text-sm text-zinc-300 mt-3 break-words">{message}</p>}
        </form>
      </main>
      <footer className="portfolio-footer"><span>ARJIT CHITKARA</span><span>END OF OUTPUT <span aria-hidden="true">_</span></span></footer>
    </div>
  </div>;
}

export default App;
