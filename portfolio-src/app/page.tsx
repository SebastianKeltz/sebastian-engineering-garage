import { publicPath } from '@/lib/site';
import Link from '@/components/site-link';
import { PageFrame } from '@/components/page-frame';
import { projects } from '@/lib/projects';
import { experience, skills, featuredProjects, resumePath, resumeViewPath } from '@/lib/profile';

export default function HomePage() {
  return (
    <PageFrame compactFooter>
      <section className="portfolio-hero shell">
        <div>
          <p className="eyebrow">Sebastian Keltz · Orlando, Florida</p>
          <h1>Electrical engineering.<br /><em>Hands-on problem solving.</em></h1>
          <p className="portfolio-lede">I&apos;m an electrical engineering student at UCF interested in embedded systems, power electronics, and hardware testing. I build across hardware and software, from electric vehicle prototypes to OurWay, a campus platform I founded. I bring hands-on testing, iterative development, and experience leading a community service project.</p>
          <div className="hero-actions">
            <Link className="button button-primary" href={resumeViewPath}>View Résumé <span aria-hidden="true">↗</span></Link>
            <a className="button button-dark" href={resumePath} download="Sebastian-Keltz-Resume.pdf">Download Résumé <span aria-hidden="true">↓</span></a>
            <Link className="button portfolio-contact-button" href="/contact">Contact</Link>
          </div>
          <div className="portfolio-socials"><a href="https://www.linkedin.com/in/sebastian-keltz-0ab141259/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href="https://github.com/SebastianKeltz" target="_blank" rel="noopener noreferrer">GitHub ↗</a><a href="#selected-projects">Explore my work ↓</a></div>
        </div>
        <figure className="portfolio-portrait"><img src={publicPath('/assets/about-me-project.jpg')} alt="Sebastian working on an engineering project" fetchPriority="high" /><figcaption><span>FROM THEORY TO HARDWARE</span>Building, testing, and improving.</figcaption></figure>
      </section>
      <nav className="portfolio-index shell" aria-label="On this page"><span>Explore</span><a href="#selected-projects">Projects</a><a href="#applied-ai">Applied AI</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#education">Education</a></nav>
      <section className="portfolio-section shell" id="selected-projects" aria-labelledby="selected-title">
        <div className="portfolio-heading"><div><p className="eyebrow">01 / Selected projects</p><h2 id="selected-title">Built to put theory to work.</h2></div><Link className="text-link" href="/projects">All projects <span aria-hidden="true">↗</span></Link></div>
        <div className="portfolio-projects">{featuredProjects.map((item) => {
          const project = projects.find((entry) => entry.slug === item.slug)!;
          return <article className="portfolio-project" key={item.slug}>
            <Link href={'/projects/' + item.slug} tabIndex={-1} aria-hidden="true" className="portfolio-project-image"><img src={project.image} alt="" loading="lazy" decoding="async" /></Link>
            <div className="portfolio-project-body"><p className="project-discipline">{project.discipline}</p><h3><Link href={'/projects/' + item.slug}>{project.shortTitle}</Link></h3><p>{item.summary}</p>
              <p className="portfolio-project-date">{item.dates}</p><dl><div><dt>My role</dt><dd>{item.role}</dd></div><div><dt>Tools</dt><dd>{item.tools}</dd></div><div><dt>Result</dt><dd>{item.result}</dd></div></dl>
              <Link className="text-link" href={'/projects/' + item.slug}>View project <span aria-hidden="true">↗</span></Link>
            </div>
          </article>;
        })}</div>
        <div className="portfolio-more"><p>More from the garage</p><Link href="/projects/ourway-campus-app"><strong>OurWay Campus App</strong><span>Next.js · TypeScript · Supabase</span><b aria-hidden="true">↗</b></Link><Link href="/projects/cad-prototyping"><strong>CAD &amp; 3D printing</strong><span>Autodesk Fusion · Prototype fit checks</span><b aria-hidden="true">↗</b></Link><Link href="/toolkit"><strong>Engineering Toolkit</strong><span>Four interactive circuit calculators</span><b aria-hidden="true">↗</b></Link></div>
      </section>
      <section className="portfolio-section shell" id="applied-ai" aria-labelledby="applied-ai-title"><div className="portfolio-heading"><div><p className="eyebrow">Applied AI</p><h2 id="applied-ai-title">Practical AI in real work.</h2></div></div><p>As founder of Engage Campus Technologies LLC and an electrical engineering student, I use AI to help turn practical problems into working solutions. My approach is to understand the need, build or improve a workflow, and test the result before relying on it.</p><div className="portfolio-timeline"><article><div><p className="timeline-date">Working web beta · mobile in development</p><h3>OurWay Campus App</h3><p className="timeline-organization">Campus community software</p><a className="experience-link" href="/sebastian-engineering-garage/projects/ourway-campus-app/">View the OurWay case study ↗</a></div><p>I use AI-assisted development to plan, implement, and review a full-stack campus community platform. The web beta brings together responsive discovery, club and event workflows, authentication, and role-based access. Mobile packaging and release verification remain in progress.</p></article><article><div><p className="timeline-date">MVP prototype</p><h3>FoodGenie</h3><p className="timeline-organization">Mobile application development</p></div><p>I used AI-assisted development to structure and iterate on an Expo mobile app, working through the app architecture and implementation. The MVP source was exported for continued development; it is not presented as a launched product.</p></article><article><div><p className="timeline-date">Tested on phone and laptop</p><h3>PrintMonitor</h3><p className="timeline-organization">Remote monitoring · Python and web interface</p></div><p>I needed to check my 3D printer without staying next to it. With AI-assisted coding and debugging, I built and tested a laptop-hosted webcam viewer with live streaming, camera controls, and a mobile layout. I accessed the live feed from my phone over Tailscale.</p></article><article><div><p className="timeline-date">Applied to club operations</p><h3>UCF Men's Ultimate Frisbee</h3><p className="timeline-organization">Community leadership · Administrative workflows</p></div><p>As club president, I used ChatGPT to organize membership dues, jersey orders, sponsorship contributions, expenses, and reimbursements. The workflow helped me reconcile records, identify outstanding items, and communicate next steps with club officers.</p></article></div><p>I want to help small businesses and community organizations adopt AI responsibly, with practical workflows they can understand, verify, and continue using independently.</p></section>
      <section className="portfolio-skills-band" id="skills" aria-labelledby="skills-title"><div className="shell portfolio-section"><div className="portfolio-heading"><div><p className="eyebrow">02 / Technical skills</p><h2 id="skills-title">From code to circuits.</h2></div></div><div className="portfolio-skills">{skills.map((group) => <article key={group.title}><h3>{group.title}</h3><p>{group.items.join(' · ')}</p></article>)}</div><p className="portfolio-certification"><strong>Certified SOLIDWORKS Associate</strong><span>CSWA</span></p></div></section>
      <section className="portfolio-section shell" id="experience" aria-labelledby="experience-title"><div className="portfolio-heading"><div><p className="eyebrow">03 / Experience &amp; leadership</p><h2 id="experience-title">Software development &amp; leadership.</h2></div></div><div className="portfolio-timeline">{experience.map((item) => <article key={item.title}><div><p className="timeline-date">{item.dates}</p><h3>{item.title}</h3><p className="timeline-organization">{item.organization}</p>{item.href && <Link className="experience-link" href={item.href}>View OurWay project ↗</Link>}</div><p>{item.summary}</p></article>)}</div></section>
      <section className="portfolio-education shell" id="education" aria-labelledby="education-title"><div><p className="eyebrow">04 / Education</p><h2 id="education-title">An engineering foundation.</h2><Link className="text-link" href="/academics">Explore academic work <span aria-hidden="true">↗</span></Link></div><div><article><h3>University of Central Florida</h3><p>Bachelor of Science in Electrical Engineering</p><span>Expected June 2027 · Orlando, Florida</span></article><article><h3>Florida Gulf Coast University</h3><p>Associate of Science in Software Engineering</p><span>December 2024 · Fort Myers, Florida</span></article></div></section>
    </PageFrame>
  );
}
