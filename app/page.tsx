"use client";

import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTheme } from "next-themes";
import { ArrowDown, ArrowUp, ArrowUpRight, Github, Linkedin, Instagram, Mail, Menu, Moon, Sun, X, Code2, Database, GitBranch, Layers3, Sparkles, GraduationCap, Languages, ExternalLink } from "lucide-react";

const nav = ["Home", "About", "Skills", "Projects", "Education", "Contact"];
const socials = { github: "https://github.com/NisargaK-24", linkedin: "", instagram: "" };
const skills = [
  { title: "Programming", icon: Code2, items: ["Python", "PHP", "SQL"] },
  { title: "Development & Analysis", icon: GitBranch, items: ["MySQL", "Git", "Abstract Syntax Trees (AST)", "NetworkX", "Static Code Analysis", "Repository Analysis", "Dependency & Call Graphs", "Backend Logic"] },
  { title: "Software & Design", icon: Layers3, items: ["MVC Architecture", "UML", "Database Integration"] },
  { title: "Tools", icon: Database, items: ["MS Excel"] }
];
const projects = [
  { n: "01", title: "CodeIntel", subtitle: "Intelligent Zombie Code Detection & Predictive Commit Risk Analysis", description: "A Python-based code intelligence platform for identifying potentially unused code and code-quality issues. Includes repository scanning, AST-based analysis, NetworkX dependency and call graphs, heuristic zombie-code detection, and code-quality analysis. Git history and diff-based impact analysis are in development.", tags: ["Python", "AST", "NetworkX", "Static Analysis", "Git"], status: "In development", icon: Code2, url: "https://github.com/NisargaK-24" },
  { n: "02", title: "Women Safety Application", subtitle: "Live Location Tracking", description: "Academic software engineering project focused on women's safety, with emergency alert and live-location tracking workflows. Designed UML class and sequence diagrams and applied MVC architecture.", tags: ["Software Engineering", "UML", "MVC"], status: "Academic project", icon: Sparkles, url: "" },
  { n: "03", title: "Expense Tracker", subtitle: "Web Application", description: "Academic web application with authentication and expense management, backed by database operations and SQL queries for managing expense records.", tags: ["PHP", "MySQL", "SQL", "Backend"], status: "Academic project", icon: Database, url: "" },
  { n: "04", title: "CSR Impact & Allocation System", subtitle: "AI-powered project impact prediction", description: "Academic system using K-Means clustering and a scoring mechanism based on CSR sector, funding amount, and implementation method to generate impact classifications and resource-allocation recommendations.", tags: ["Machine Learning", "K-Means", "Data Processing"], status: "Academic project", icon: Layers3, url: "" },
  { n: "05", title: "Book Digitization", subtitle: "Student Research Project", description: "Collaborated on a team project to convert physical book pages into digital documents, contributing to scanning, organizing, structuring digital content, and documentation.", tags: ["Digitization", "Documentation", "Teamwork"], status: "Team project", icon: GraduationCap, url: "" }
];
const petals = Array.from({ length: 19 }, (_, i) => ({ left: (i * 37 + 7) % 100, delay: (i % 9) * -1.8, duration: 12 + (i % 7) * 2.1, size: 7 + (i % 4) * 3, drift: ((i % 5) - 2) * 42 }));

function BlossomTree() {
  return <svg viewBox="0 0 520 560" role="img" aria-label="Illustration of a cherry blossom tree" className="tree-art">
    <defs>
      <radialGradient id="bloom"><stop stopColor="#fff8fc"/><stop offset=".58" stopColor="#f6bfd5"/><stop offset="1" stopColor="#d982a7"/></radialGradient>
      <linearGradient id="bark" x1="0" x2="1"><stop stopColor="#49332f"/><stop offset=".5" stopColor="#795044"/><stop offset="1" stopColor="#3a2b2b"/></linearGradient>
    </defs>
    <path d="M250 555 C235 470 260 416 226 350 C205 308 167 285 127 242 M237 390 C282 337 300 284 292 220 C288 176 312 134 352 98 M221 350 C178 324 135 315 91 283 M281 302 C333 275 370 235 389 183 M293 230 C260 190 238 148 239 98 M350 100 C385 77 416 67 455 62 M128 242 C108 204 76 180 44 168 M389 183 C418 160 449 145 480 142" fill="none" stroke="url(#bark)" strokeWidth="15" strokeLinecap="round"/>
    <path d="M250 555 C235 470 260 416 226 350 C205 308 167 285 127 242 M237 390 C282 337 300 284 292 220 C288 176 312 134 352 98 M221 350 C178 324 135 315 91 283 M281 302 C333 275 370 235 389 183" fill="none" stroke="#9b6b58" strokeWidth="3" opacity=".5"/>
    {Array.from({length:48},(_,i)=>{const x=38+(i*73)%450;const y=55+(i*47)%285;const r=18+(i%4)*7;return <g key={i} transform={`translate(${x} ${y})`} opacity={.72+(i%3)*.1}><circle r={r} fill="url(#bloom)"/><circle cx="-7" cy="-4" r="3" fill="#fff" opacity=".8"/><circle cx="8" cy="5" r="2.5" fill="#fff" opacity=".7"/></g>})}
    {Array.from({length:22},(_,i)=><g key={i} transform={`translate(${55+(i*61)%415} ${75+(i*39)%255})`}><circle r="5" fill="#fff7fb"/><circle cx="0" cy="-8" r="7" fill="#f4b7d0"/><circle cx="8" cy="-2" r="7" fill="#f4b7d0"/><circle cx="5" cy="7" r="7" fill="#f4b7d0"/><circle cx="-5" cy="7" r="7" fill="#f4b7d0"/><circle cx="-8" cy="-2" r="7" fill="#f4b7d0"/><circle r="3" fill="#d88ba9"/></g>)}
  </svg>;
}

function PetalField() {
  const reduce = useReducedMotion();
  if (reduce) return null;
  return <div className="petal-field" aria-hidden="true">{petals.map((p,i)=><span key={i} className="petal" style={{left:`${p.left}%`, animationDelay:`${p.delay}s`, animationDuration:`${p.duration}s`, width:p.size, height:p.size*1.35, "--drift":`${p.drift}px`} as CSSProperties} />)}</div>;
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  return <button className="theme-toggle" aria-label="Toggle color theme" onClick={()=>setTheme(theme==="dark"?"light":"dark")}>{theme==="dark"?<Sun size={17}/>:<Moon size={17}/>}</button>;
}

export default function Home() {
  const [menuOpen,setMenuOpen]=useState(false);
  const [active,setActive]=useState("Home");
  const [showTop,setShowTop]=useState(false);
  useEffect(()=>{
    const onScroll=()=>{setShowTop(window.scrollY>500);let current="Home";nav.forEach(item=>{const el=document.getElementById(item.toLowerCase());if(el&&window.scrollY>=el.offsetTop-150)current=item;});setActive(current);};
    window.addEventListener("scroll",onScroll,{passive:true});onScroll();return()=>window.removeEventListener("scroll",onScroll);
  },[]);
  const closeMenu=()=>setMenuOpen(false);
  return <main>
    <PetalField />
    <header className="site-header">
      <a href="#home" className="brand" onClick={closeMenu}>N<span>.</span><small> NISARGA</small></a>
      <nav className={menuOpen?"nav-links open":"nav-links"} aria-label="Main navigation">{nav.map(item=><a key={item} className={active===item?"active":""} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}</nav>
      <div className="header-actions"><ThemeToggle/><button className="menu-toggle" aria-label={menuOpen?"Close menu":"Open menu"} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button></div>
    </header>

    <section id="home" className="hero section-shell">
      <div className="hero-copy">
        <motion.p className="eyebrow" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.7}}>PORTFOLIO · 2026 <span>✳</span> BENGALURU, INDIA</motion.p>
        <motion.h1 initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{delay:.12,duration:.8}}>Hey, I’m<br/><em>K. Nisarga</em><span className="flower-mark"> ✿</span></motion.h1>
        <motion.p className="hero-role" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.35}}>MCA Student <i/> Aspiring Software Developer <i/> Tech Enthusiast</motion.p>
        <motion.p className="hero-intro" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.45}}>Turning ideas into meaningful digital experiences through code, creativity, and curiosity.</motion.p>
        <motion.div className="hero-buttons" initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:.55}}><a className="button button-primary" href="#projects">Explore My Work <ArrowUpRight size={16}/></a><a className="button button-ghost" href="/resume.txt" download>Download Resume <ArrowDown size={15}/></a></motion.div>
        <div className="profile-photo-wrap"><img className="profile-photo" src="/profile.png" alt="Illustrated portrait of Nisarga" /></div><div className="social-row"><a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>{socials.linkedin&&<a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>}{socials.instagram&&<a href={socials.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram/></a>}<span className="social-note">Curious mind. Thoughtful code.</span></div>
      </div>
      <motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{delay:.25,duration:1}}><div className="sun-disc" aria-hidden="true"></div><img className="dark-moon-image" src="/file_00000000c6788211afa291a3fb25aff2.png" alt="" aria-hidden="true" /><div className="tree-wrap"><img className="hero-tree-image" src="/file_00000000e21c8211a053ffc37b47759c.png" alt="Cherry blossom tree with pink flowers" /></div><div className="hero-stamp"><span>桜</span><small>SAKURA<br/>SEASON</small></div><div className="photo-note">A little wonder in every new beginning.</div></motion.div>
      <a href="#about" className="scroll-cue"><span/> SCROLL TO EXPLORE</a>
    </section>

    <section id="about" className="section-shell content-section">
      <div className="section-heading"><p className="eyebrow">01 — THE PERSON BEHIND THE CODE</p><h2>A Little <em>About Me</em></h2></div>
      <div className="about-grid"><div className="about-art"><div className="about-orbit">✿</div><span className="vertical-note">GROW · LEARN · CREATE</span><div className="about-jp">春の<br/>こころ</div></div><div className="about-card"><span className="quote-mark">“</span><p>I’m <strong>K. Nisarga</strong>, an MCA student at PES University, Bengaluru, and a BCA graduate. I enjoy exploring software development, analyzing problems, and building practical technology solutions.</p><p>My academic journey has helped me develop a foundation in Python, PHP, SQL, software analysis, backend development, and technical project coordination.</p><p>I believe in continuous learning, meaningful collaboration, and creating technology that solves real-world problems.</p><div className="about-sign">— Nisarga <span>✿</span></div></div></div>
    </section>

    <section id="skills" className="section-shell content-section soft-section"><div className="section-heading"><p className="eyebrow">02 — MY TOOLKIT</p><h2>Skills & <em>Curiosities</em></h2><p className="section-lead">A growing collection of tools and concepts I enjoy learning and working with.</p></div><div className="skills-grid">{skills.map((group,i)=><motion.article className="skill-card" key={group.title} whileHover={{y:-6}} transition={{duration:.2}}><div className="skill-top"><span className="skill-icon"><group.icon size={19}/></span><span className="skill-index">0{i+1}</span></div><h3>{group.title}</h3><div className="skill-pills">{group.items.map(skill=><span key={skill}>{skill}</span>)}</div></motion.article>)}</div></section>

    <section id="projects" className="section-shell content-section"><div className="section-heading"><p className="eyebrow">03 — SELECTED WORK</p><h2>Things I’ve <em>Built</em></h2><p className="section-lead">A few academic and personal explorations, each one teaching me something new.</p></div><div className="projects-grid">{projects.map((project,i)=><motion.article className="project-card" key={project.n} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{delay:i*.06}}><div className="project-meta"><span>{project.n} / 05</span><span className="project-status">{project.status}</span></div><div className="project-icon"><project.icon size={23}/></div><p className="project-kicker">{project.subtitle}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="tag-row">{project.tags.map(tag=><span key={tag}>{tag}</span>)}</div>{project.url?<a className="project-link" href={project.url} target="_blank" rel="noreferrer">Explore on GitHub <ArrowUpRight size={15}/></a>:<span className="project-link muted-link">Academic work <span>✳</span></span>}</motion.article>)}</div></section>

    <section id="education" className="section-shell content-section soft-section"><div className="section-heading"><p className="eyebrow">04 — THE LEARNING PATH</p><h2>Education & <em>Growth</em></h2></div><div className="timeline"><article className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">NOV 2025 — PRESENT</div><div className="timeline-card"><span className="timeline-icon"><GraduationCap/></span><h3>Master of Computer Applications</h3><p>PES University · Bengaluru</p><small>Currently pursuing</small></div></article><article className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">SEP 2022 — MAY 2025</div><div className="timeline-card"><span className="timeline-icon"><GraduationCap/></span><h3>Bachelor of Computer Applications</h3><p>SDM Degree College · Ujire</p><small>CGPA: 8.44 / 10</small></div></article></div><div className="languages"><div><Languages size={20}/><h3>Languages</h3></div>{[["Kannada","Native"],["Tulu","Native"],["English","Professional"],["Hindi","Conversational"]].map(([lang,level])=><div className="language-row" key={lang}><span>{lang}</span><small>{level}</small></div>)}</div></section>

    <section id="contact" className="section-shell contact-section"><div className="contact-bloom">✿</div><p className="eyebrow">05 — THE NEXT CHAPTER</p><h2>Let’s <em>Connect!</em></h2><p className="contact-subtitle">Have an interesting opportunity or a project in mind? I’d love to connect!</p><a className="email-card" href="mailto:knisargaa248@gmail.com"><span className="email-icon"><Mail/></span><span><small>DROP ME A NOTE</small><strong>knisargaa248@gmail.com</strong></span><ArrowUpRight/></a><div className="contact-socials"><a href={socials.github} target="_blank" rel="noreferrer"><Github size={18}/> GitHub</a>{socials.linkedin&&<a href={socials.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> LinkedIn</a>}{socials.instagram&&<a href={socials.instagram} target="_blank" rel="noreferrer"><Instagram size={18}/> Instagram</a>}</div><p className="contact-footnote">For LinkedIn and Instagram, add your profile URLs in <code>app/page.tsx</code> when ready.</p></section>

    <footer className="site-footer"><a href="#home" className="footer-brand">N<span>.</span></a><p>Designed with <span>♡</span> and a little cherry blossom magic by Nisarga.</p><span className="footer-year">© 2026</span></footer>
    {showTop&&<button className="back-top" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} aria-label="Back to top"><ArrowUp size={18}/></button>}
  </main>;
}
