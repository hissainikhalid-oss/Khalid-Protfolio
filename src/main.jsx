import React, {useEffect,useMemo,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowRight,ArrowUpRight, Github, Linkedin, Mail, MapPin, Download, Menu, X, Search, ChevronLeft, ExternalLink, Layers, Award, GraduationCap, BriefcaseBusiness, Code2, Sparkles, ShieldCheck, Cpu, Database, Zap, FileText, Filter, CircleCheck, Copy, Image as ImageIcon} from 'lucide-react';
import {profile,skills,projects,experiences,certificates,courses,achievements} from './data';
import './style.css';
const nav = [['home','Home'],['about','About'],['projects','Projects'],['experience','Experience'],['certifications','Certificates'],['contact','Contact']];
function IconLink({href,children,className='',download=false}){return href?<a className={className} href={href} target={download?undefined:'_blank'} rel="noopener noreferrer" download={download||undefined}>{children}</a>:<span className={`${className} unavailable`} title="Link not added yet">{children}</span>}
function Mark(){return <div className="mark">KH<span>.</span></div>}
function App(){
 const [route,setRoute]=useState(location.hash.replace('#/','')||'home');
 const [introActive,setIntroActive]=useState(true);
 useEffect(()=>{
  document.body.classList.add('intro-lock');
  const finish=()=>{setIntroActive(false);document.body.classList.remove('intro-lock')};
  const timer=window.setTimeout(finish,3600);
  return ()=>{window.clearTimeout(timer);document.body.classList.remove('intro-lock')};
 },[]);
 const [menu,setMenu]=useState(false);
 const [search,setSearch]=useState('');
 const [filter,setFilter]=useState('All');
 const [certFilter,setCertFilter]=useState('All');
 const [copied,setCopied]=useState(false);
 useEffect(()=>{function onHash(){setRoute(location.hash.replace('#/','')||'home');setMenu(false);window.scrollTo({top:0,behavior:'instant'})};window.addEventListener('hashchange',onHash);return ()=>window.removeEventListener('hashchange',onHash)},[]);
 useEffect(()=>{
  const selector='.section-head, .projects-showcase, .skills-showcase, .journey-showcase, .project-card, .skill-card, .timeline-item, .page-head, .cert-card, .contact-method, .about-photo, .about-copy, .about-grid, .callout, .info-card, .contact-panel, .contact-grid, .project-detail-hero, .wide-visual, .detail-grid, .next-project';
  const targets=document.querySelectorAll(selector);
  if(!('IntersectionObserver' in window)){targets.forEach(el=>el.classList.add('motion-visible'));return}
  targets.forEach(el=>el.classList.add('motion-ready'));
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('motion-visible');observer.unobserve(entry.target)}
   });
  },{threshold:0.12,rootMargin:'0px 0px -36px 0px'});
  targets.forEach(el=>observer.observe(el));
  return ()=>observer.disconnect();
 },[route]);
 useEffect(()=>{
  const bar=document.querySelector('.scroll-progress > span');
  let ticking=false;
  const update=()=>{
   if(!bar)return;
   const max=document.documentElement.scrollHeight-window.innerHeight;
   const progress=max>0?window.scrollY/max:0;
   bar.style.transform='scaleX('+progress+')';
   ticking=false;
  };
  const onScroll=()=>{if(!ticking){window.requestAnimationFrame(update);ticking=true}};
  update();
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  return ()=>{window.removeEventListener('scroll',onScroll);window.removeEventListener('resize',onScroll)};
 },[]);
 useEffect(()=>{
  if(!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches)return;
  const onMove=(event)=>{
   document.documentElement.style.setProperty('--pointer-x',event.clientX+'px');
   document.documentElement.style.setProperty('--pointer-y',event.clientY+'px');
   const stage=document.querySelector('.neon-portrait-stage');
   if(stage){
    const rect=stage.getBoundingClientRect();
    const x=(event.clientX-rect.left)/rect.width-.5;
    const y=(event.clientY-rect.top)/rect.height-.5;
    stage.style.setProperty('--tilt-x',(-y*5).toFixed(2)+'deg');
    stage.style.setProperty('--tilt-y',(x*6).toFixed(2)+'deg');
    stage.style.setProperty('--float-x',(x*9).toFixed(2)+'px');
    stage.style.setProperty('--float-y',(y*9).toFixed(2)+'px');
   }
  };
  const onLeave=()=>{
   const stage=document.querySelector('.neon-portrait-stage');
   if(stage){
    stage.style.setProperty('--tilt-x','0deg');stage.style.setProperty('--tilt-y','0deg');
    stage.style.setProperty('--float-x','0px');stage.style.setProperty('--float-y','0px');
   }
  };
  window.addEventListener('pointermove',onMove,{passive:true});
  window.addEventListener('pointerleave',onLeave);
  return ()=>{window.removeEventListener('pointermove',onMove);window.removeEventListener('pointerleave',onLeave)};
 },[]);
 const go=(s)=>{location.hash='/'+s; if(route===s) window.scrollTo({top:0,behavior:'smooth'})};
 const project=route.startsWith('project/')?projects.find(p=>p.id===route.split('/')[1]):null;
 const categories=['All',...new Set(projects.map(p=>p.label.split(' / ')[0]))];
 const shown=useMemo(()=>projects.filter(p=>(filter==='All'||p.label.startsWith(filter))&&`${p.name} ${p.description} ${p.stack.join(' ')}`.toLowerCase().includes(search.toLowerCase())),[search,filter]);
 const certCategories=['All',...new Set(certificates.map(c=>c.category))];
 return <div className="site">
 {introActive&&<OpeningScene onFinish={()=>{setIntroActive(false);document.body.classList.remove('intro-lock')}}/>}
 <div className="scroll-progress" aria-hidden="true"><span/></div>
 <header className="header"><div className="container header-inner"><button className="brand" onClick={()=>go('home')}><Mark/><span className="brand-text">KHALID<span> / DEV</span></span></button><nav className={menu?'nav open':'nav'}>{nav.map(([key,label])=><button key={key} className={(route===key?'active ':'')+'nav-item'} onClick={()=>go(key)}>{label}</button>)}</nav><div className="header-actions"><IconLink href={profile.github} className="social-small"><Github size={18}/></IconLink><button className="contact-button" onClick={()=>go('contact')}>Let's talk <ArrowUpRight size={15}/></button><button className="mobile-menu" aria-label="Toggle menu" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></div></div></header>
 {project?<main><div className="container project-detail"><button className="back-link" onClick={()=>go('projects')}><ChevronLeft size={17}/> All projects</button><div className="project-detail-hero"><div className="eyebrow"><span className="tiny-dot"/>{project.label}</div><h1>{project.name}<span className="blue-dot">.</span></h1><p className="lead">{project.description}</p><div className="action-row"><IconLink href={project.demo} className="btn primary">Live demo <ExternalLink size={17}/></IconLink><IconLink href={project.github} className="btn secondary"><Github size={18}/> Source code</IconLink></div></div><div className={`wide-visual project-${project.id} ${project.tone} ${project.video ? 'has-video' : ''}`}>{project.video&&<LoopingProjectVideo src={project.video}/>}<ProjectGlyph p={project}/><div><span className="visual-meta">SELECTED WORK / {project.number}</span><strong>{project.name}</strong></div></div><div className="detail-grid"><article><h2>Overview</h2><p>{project.long}</p><h2>The challenge</h2><p>{project.challenge}</p><h2>My contribution</h2><p>{project.contribution}</p><h2>Core features</h2><div className="feature-list">{project.features.map(f=><div key={f}><CircleCheck size={17}/>{f}</div>)}</div></article><aside><div className="detail-side"><h3>Project details</h3><div className="side-label">STATUS</div><div className="status-text">{project.status}</div><div className="side-label">TECH STACK</div><div className="tag-list">{project.stack.map(s=><span className="tag" key={s}>{s}</span>)}</div>{project.metrics.length>0&&<><div className="side-label">HIGHLIGHTS</div>{project.metrics.map(m=><div className="side-metric" key={m.label}><span>{m.label}</span><strong>{m.value}</strong></div>)}</>}</div></aside></div><div className="next-project"><span>CONTINUE EXPLORING</span><button onClick={()=>go('project/'+projects[(projects.findIndex(p=>p.id===project.id)+1)%projects.length].id)}>{projects[(projects.findIndex(p=>p.id===project.id)+1)%projects.length].name} <ArrowRight/></button></div></div></main>:
 <main>
 {route==='home'&&<><section className="hero hero-neon container"><div className="hero-copy"><div className="availability"><span/> OPEN TO AI / ML OPPORTUNITIES</div><p className="eyebrow">HELLO, I'M</p><h1>Syed Mohammed<br/><span>Khalid Hussaini</span><i>.</i></h1><div className="role">{profile.role}</div><p className="hero-sub">{profile.tagline}</p><div className="action-row"><button className="btn primary" onClick={()=>go('projects')}><Code2 size={18}/> Explore my projects <ArrowRight size={18}/></button><IconLink href={profile.github} className="btn secondary"><Github size={18}/> View GitHub</IconLink></div><div className="hero-social"><IconLink href={profile.linkedin}><Linkedin size={19}/> LinkedIn</IconLink><span><MapPin size={16}/>{profile.location}</span></div><div className="hero-proof"><div><strong>06<span>+</span></strong><small>PROJECTS</small></div><div><strong>02<span>+</span></strong><small>INTERNSHIPS</small></div><div><strong>{profile.cgpa.split('/')[0]}</strong><small>CGPA</small></div></div></div><div className="neon-portrait-stage"><div className="stage-orbit orbit-one"/><div className="stage-orbit orbit-two"/><div className="portrait-halo"/><div className="portrait-frame"><div className="portrait-card">{profile.photo?<img src={profile.photo} alt={profile.name}/>:<div className="portrait-fallback"><span>KH</span><small>ADD YOUR PHOTO</small></div>}<div className="portrait-shine"/></div><div className="portrait-caption"><span>TURNING IDEAS</span><strong>INTO INTELLIGENT SOLUTIONS</strong></div></div><div className="tech-float tech-python"><b>Py</b><span>Python</span></div><div className="tech-float tech-django"><b>dj</b><span>Django</span></div><div className="tech-float tech-ml"><Cpu/><span>Machine Learning</span></div><div className="tech-float tech-data"><Database/><span>Data Science</span></div><div className="stage-globe"><div className="globe-lines"/></div></div></section><div className="container"><div className="stats"><div><strong>{String(projects.length).padStart(2,'0')}<span>+</span></strong><small>PROJECTS</small></div><div><strong>{String(certificates.length).padStart(2,'0')}<span>+</span></strong><small>CREDENTIAL RECORDS</small></div><div><strong>02<span>+</span></strong><small>EXPERIENCES</small></div><div><strong>{profile.cgpa}</strong><small>ENGINEERING CGPA</small></div></div></div><section className="section container projects-showcase"><SectionHead kicker="01 / FEATURED WORK" title="Things I've built" description="From fraud detection to generative AI, a selection of real applications and ML experiments." action={<button className="text-link" onClick={()=>go('projects')}>All projects <ArrowUpRight size={17}/></button>}/><div className="projects-grid">{projects.map(p=><ProjectCard key={p.id} p={p} go={go}/>)}</div></section><section className="section skills-section skills-showcase"><div className="container"><SectionHead kicker="02 / EXPERTISE" title="My technical toolkit" description="Tools and technologies I use to take ideas from experiments to working applications."/><SkillGrid/></div></section><section className="section container journey-showcase"><SectionHead kicker="03 / MY JOURNEY" title="Learning by building" description="Education, internship projects, and continuous hands-on development."/><div className="timeline">{experiences.map((e,i)=><Timeline key={i} e={e}/>)}<Timeline e={{role:profile.education,company:'K.C.T. Engineering College',period:'Graduated 2026',type:'Education',details:`Computer Science and Engineering graduate. CGPA: ${profile.cgpa}.`}}/></div></section><Callout go={go}/></>}
 {route==='about'&&<div className="container page about-page"><PageHead kicker="ABOUT / PROFILE" title="The person behind the code." subtitle="I'm a computer science graduate focused on applied AI, machine learning and building useful software."/><div className="about-grid"><div className="about-photo">{profile.photo?<img src={profile.photo} alt={profile.name}/>:<><span>KH</span><small>ADD YOUR PHOTO</small></>}</div><div className="about-copy"><h2>Building with curiosity, engineering with purpose.</h2><p>I'm {profile.name}, a Computer Science & Engineering graduate from Karnataka, India. I work with Python, Django and applied machine learning to develop practical AI-powered products.</p><p>My portfolio documents the full journey—not just polished outcomes, but the problems, technical decisions, and skills behind the work.</p><div className="about-facts"><span><strong>Focus</strong> AI / ML & Backend Development</span><span><strong>Degree</strong> {profile.education}</span><span><strong>CGPA</strong> {profile.cgpa}</span><span><strong>Location</strong> {profile.location}</span></div><button className="btn primary" onClick={()=>go('contact')}>Get in touch <ArrowRight size={17}/></button></div></div><section className="section compact"><SectionHead kicker="TECHNOLOGIES" title="Skills & tools"/><SkillGrid/></section><section className="section compact"><SectionHead kicker="MILESTONES" title="Highlights"/><div className="awards-grid">{achievements.map(a=><div className="info-card" key={a.title}><Award/><h3>{a.title}</h3><small>{a.meta}</small><p>{a.description}</p></div>)}</div></section></div>}
 {route==='projects'&&<div className="container page projects-page"><PageHead kicker="PORTFOLIO / ALL WORK" title="Selected projects." subtitle="A growing collection of machine learning systems, AI apps and full-stack development work."/><div className="filters"><div className="search"><Search size={19}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search projects or technologies..." aria-label="Search projects"/></div><div className="filter-chips">{categories.map(c=><button className={filter===c?'chosen':''} key={c} onClick={()=>setFilter(c)}>{c}</button>)}</div></div><div className="results">{shown.length} project{shown.length===1?'':'s'} found</div><div className="projects-grid">{shown.map(p=><ProjectCard key={p.id} p={p} go={go}/>)}</div>{!shown.length&&<div className="empty">No projects match this search. Try another keyword.</div>}</div>}
 {route==='experience'&&<div className="container page experience-page"><PageHead kicker="EXPERIENCE / EDUCATION" title="My career journey." subtitle="Practical internships, team projects, training and formal education."/><div className="timeline page-timeline">{experiences.map((e,i)=><Timeline key={i} e={e}/>)}<Timeline e={{role:profile.education,company:'K.C.T. Engineering College',period:'Graduated 2026',type:'Education',details:`Bachelor of Engineering in Computer Science, CGPA ${profile.cgpa}.`}}/></div></div>}
 {route==='certifications'&&<div className="container page certificates-page"><PageHead kicker="CREDENTIALS / LEARNING" title="Certificates & courses." subtitle="A visual archive of academic qualifications, internship credentials and completed learning. Original certificate photos and verification links can be added to each record."/><div className="tabbed"><div className="section-mini"><h2>Certificates <span>{certificates.length}</span></h2><div className="filter-chips">{certCategories.map(c=><button key={c} className={certFilter===c?'chosen':''} onClick={()=>setCertFilter(c)}>{c}</button>)}</div></div><div className="cert-grid">{certificates.filter(c=>certFilter==='All'||c.category===certFilter).map(c=><article className="cert-card" key={c.id}><div className="cert-photo-frame">{c.image?<img src={c.image} alt={`${c.title} certificate`} loading="lazy"/>:<div className="cert-photo-placeholder"><div className="cert-photo-corner cert-photo-corner-tl"/><div className="cert-photo-corner cert-photo-corner-br"/><div className="cert-photo-symbol"><Award size={34}/></div><strong>CERTIFICATE PHOTO</strong><span>IMAGE WILL BE ADDED</span><div className="cert-photo-lines"><i/><i/><i/></div></div>}<span className="cert-photo-index">CERTIFICATE / {String(certificates.indexOf(c)+1).padStart(2,"0")}</span></div><div className="cert-card-info"><div className="cert-category">{c.category}</div><h3>{c.title}</h3><p>{c.issuer} · {c.date}</p><div className="cert-links"><IconLink href={c.file}>View certificate <ExternalLink size={14}/></IconLink><IconLink href={c.credential}>Verify <ShieldCheck size={14}/></IconLink></div></div></article>)}</div><div className="section-mini courses"><h2>Courses & training <span>{courses.length}</span></h2><p>Completed courses will appear here when their details are added and verified.</p></div>{courses.length>0&&<div className="cert-grid">{courses.map(c=><div className="cert-card" key={c.title}><GraduationCap/><h3>{c.title}</h3><p>{c.provider} · {c.date}</p></div>)}</div>}</div></div>}
 {route==='contact'&&<div className="container page contact-page"><PageHead kicker="CONTACT / CONNECT" title="Let's build something meaningful." subtitle="Interested in collaborating, offering an opportunity, or talking about a project? You can reach me through the links below."/><div className="contact-grid"><div className="contact-panel"><div className="contact-symbol"><Mail size={29}/></div><h2>Have an opportunity in mind?</h2><p>I'm interested in AI/ML engineering, Python backend development, and applied data projects.</p><IconLink href={profile.email?`mailto:${profile.email}`:''} className="btn primary">{profile.email||'Add public email'} <ArrowUpRight size={16}/></IconLink></div><div className="contact-methods"><IconLink href={profile.github} className="contact-method"><Github size={24}/><div><strong>GitHub</strong><span>Explore repositories and code</span></div><ArrowUpRight/></IconLink><IconLink href={profile.linkedin} className="contact-method"><Linkedin size={24}/><div><strong>LinkedIn</strong><span>Connect professionally</span></div><ArrowUpRight/></IconLink><IconLink href={profile.resume} className="contact-method"><FileText size={24}/><div><strong>Resume</strong><span>View the latest PDF</span></div><ArrowUpRight/></IconLink><div className="contact-method static"><MapPin size={24}/><div><strong>Location</strong><span>{profile.location}</span></div></div></div></div></div>}
 </main>}
 <footer className="footer"><div className="container footer-inner"><div><Mark/><p>Building intelligent things, one project at a time.</p></div><div><span>© {new Date().getFullYear()} {profile.shortName}</span><button onClick={()=>go('home')}>Back to top ↑</button></div></div></footer>
 </div>
}
function OpeningScene({onFinish}){return <div className="opening-scene" role="status" aria-label="Opening portfolio introduction"><div className="opening-grid"/><div className="opening-ring opening-ring-a"/><div className="opening-ring opening-ring-b"/><div className="opening-core"><div className="opening-monogram">KH<span>.</span></div><div className="opening-line"/><p>SYED MOHAMMED KHALID HUSSAINI</p><strong>AI / ML ENGINEER <i>·</i> DATA ANALYST</strong></div><div className="opening-bottom"><span>INITIALIZING PORTFOLIO</span><div className="opening-progress"><i/></div><button onClick={onFinish}>Skip intro <ArrowRight size={14}/></button></div><div className="opening-corner">PORTFOLIO / 2026</div></div>}
function LoopingProjectVideo({src}) {
 return <video
  key={src}
  className="project-cover-video is-active"
  src={src}
  autoPlay
  loop
  muted
  playsInline
  preload="auto"
  aria-hidden="true"
 />;
}
function ProjectGlyph({p}){const Icon=p.id==='fraudshield'?ShieldCheck:p.id==='ai-code'?Code2:p.id==='supply-chain'?Database:p.id==='edupredict'?GraduationCap:p.id==='pubmed'?Sparkles:p.id==='churn'?Zap:Cpu;return <div className="project-glyph"><Icon strokeWidth={1.2}/></div>}
function ProjectCard({p,go}){return <button className="project-card" onClick={()=>go('project/'+p.id)}><div className={`project-visual project-${p.id} ${p.tone} ${p.video ? 'has-video' : ''}`}>{p.video&&<LoopingProjectVideo src={p.video}/>}<div className="project-number">PROJECT / {p.number}</div><ProjectGlyph p={p}/><div className="visual-corner"><ArrowUpRight size={18}/></div></div><div className="project-card-content"><small>{p.label}</small><h3>{p.name} <ArrowUpRight size={19}/></h3><p>{p.description}</p><div className="tag-list">{p.stack.slice(0,3).map(s=><span className="tag" key={s}>{s}</span>)}</div></div></button>}
function SectionHead({kicker,title,description,action}){return <div className="section-head"><div><div className="eyebrow"><span className="tiny-dot"/>{kicker}</div><h2>{title}<span className="blue-dot">.</span></h2>{description&&<p>{description}</p>}</div>{action}</div>}
function PageHead({kicker,title,subtitle}){return <div className="page-head"><div className="eyebrow"><span className="tiny-dot"/>{kicker}</div><h1>{title}</h1><p>{subtitle}</p></div>}
function SkillGrid(){return <div className="skills-grid">{skills.map((s,i)=><div className="skill-card" key={s.group}><div className="skill-icon">{[<Code2/>,<Cpu/>,<Layers/>,<Database/>][i]}</div><h3>{s.group}</h3><div className="tag-list">{s.values.map(v=><span className="tag" key={v}>{v}</span>)}</div></div>)}</div>}
function Timeline({e}){const photoHint=String(e.type||'').toLowerCase().includes('education')?'Add graduation, campus or degree photo':'Add internship, workplace or team photo';return <article className="timeline-item"><span className="timeline-date">{e.period}</span><span className="timeline-point" aria-hidden="true"/><div className="timeline-photo">{e.image?<img src={e.image} alt={e.imageAlt||e.role+' photo'} loading="lazy"/>:<div className="timeline-photo-placeholder"><div className="timeline-photo-mark"><ImageIcon size={27}/></div><strong>PHOTO PLACEHOLDER</strong><span>{photoHint}</span><small>IMAGE WILL BE ADDED</small></div>}</div><div className="timeline-card"><div className="timeline-meta"><span className="timeline-type">{e.type}</span></div><h3>{e.role}</h3><strong>{e.company}</strong><p>{e.details}</p></div></article>}
function Callout({go}){return <div className="container"><div className="callout"><div><div className="eyebrow">WHAT'S NEXT?</div><h2>Have a problem worth solving?</h2><p>I'm always interested in meaningful AI and engineering opportunities.</p></div><button className="btn white" onClick={()=>go('contact')}>Get in touch <ArrowRight size={18}/></button></div></div>}
createRoot(document.getElementById('root')).render(<App/>);

