"use client";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Check,
  ChevronRight,
  CircuitBoard,
  Code2,
  Compass,
  Download,
  ExternalLink,
  Globe2,
  Mail,
  Menu,
  MapPin,
  Search,
  Sparkles,
  X,
} from "lucide-react";


function GithubIcon({ size = 16, ...props }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.92 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" /></svg>; }
function LinkedinIcon({ size = 16, ...props }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.024-3.037-1.85-3.037-1.853 0-2.136 1.447-2.136 2.941v5.665H9.353V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.604 0 4.267 2.371 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 110-4.124 2.062 2.062 0 010 4.124zM7.114 20.452H3.557V9h3.557v11.452z" /></svg>; }

const projects = [
  {
    id: "mars",
    title: "MARS / Multi-Agent Robotic System",
    category: "Robotics & AI",
    tags: ["robotics", "ai"],
    kicker: "01 / CAPSTONE SYSTEM",
    image: "/mars-project-art.png",
    outcome: "6 robots · <150 ms perception · ±2 cm control",
    description:
      "A centralized AI-driven logistics platform for indoor environments, connecting a PC fleet manager, Raspberry Pi bridge, and ESP32 real-time controllers.",
    stack: "ROS 2 · Nav2 · SLAM · YOLOv8 · ESP32 · FreeRTOS · Docker",
  },
  {
    id: "golden",
    title: "Golden Purity / Arabic Commerce",
    category: "E-commerce & SEO",
    tags: ["commerce", "web"],
    kicker: "02 / DIGITAL PRODUCT",
    image: "/golden-purity-project-art.png",
    outcome: "Arabic RTL · 9 payment methods · analytics-ready",
    description:
      "A full-stack Arabic RTL e-commerce experience for water purification products, with a conversion-aware catalog, checkout, admin analytics, maps, and automation.",
    stack: "Next.js · TypeScript · Supabase · Tailwind · Resend · Vercel",
  },
  {
    id: "rag",
    title: "Local AI / Private RAG Chatbot",
    category: "AI & Data",
    tags: ["ai", "web"],
    kicker: "03 / INTELLIGENCE LAYER",
    image: "/ai-rag-project-art.png",
    outcome: "Local inference · semantic chunking · privacy-first",
    description:
      "A local document Q&A system that connects semantic retrieval, vector storage, and local language models through a focused FastAPI and Streamlit interface.",
    stack: "Python · FastAPI · LangChain · ChromaDB · Ollama · Docker",
  },
  {
    id: "embedded",
    title: "Embedded / Control Systems",
    category: "Embedded & Industrial",
    tags: ["embedded"],
    kicker: "04 / PHYSICAL COMPUTING",
    image: "/coastal-precision-reference.png",
    outcome: "PLC · FreeRTOS · sensors · physical prototypes",
    description:
      "A body of embedded and industrial work spanning micro-ROS robots, Siemens PLC sequences, RFID automation, solar tracking, and custom electronics repair.",
    stack: "C++ · ESP32 · Arduino · Siemens TIA Portal · MQTT · SolidWorks",
  },
];

const githubProjects = [
  { repo: "MARS-Multi-Agent-Robotic-System", image: "/mars-robot-real.png", title: "MARS — Multi-Agent Robotic System", category: "Robotics & AI", tech: "ROS 2 · Nav2 · YOLOv8 · ESP32", description: "Multi-robot logistics platform with AI perception and real-time control." },
  { repo: "golden-purity", image: "/golden-purity-real.png", title: "Golden Purity — Arabic E-commerce", category: "Full-stack Commerce", tech: "Next.js · Supabase · TypeScript", description: "Arabic RTL commerce experience for water purification products." },
  { repo: "Local-AI-RAG-Chatbot", title: "Local AI RAG Chatbot", category: "AI & Data", tech: "Python · FastAPI · ChromaDB · Ollama", description: "Private document Q&A system with local inference and semantic retrieval." },
  { repo: "ESP32-microROS-Mobile-Robot", image: "/mars-robot-real.png", title: "ESP32 micro-ROS Mobile Robot", category: "Embedded Robotics", tech: "ESP32 · micro-ROS · FreeRTOS · C++", description: "Differential-drive robot with encoder odometry and RFID integration." },
  { repo: "Automated-Fuel-Filling-Machine-Unified", image: "/fuel-machine-real.jpg", title: "Automated Fuel Filling Machine", category: "Industrial Automation", tech: "Arduino · LabVIEW · RFID · PID · IoT", description: "IoT-integrated fuel dispensing system with smart monitoring." },
  { repo: "Robotic-Arm-with-Smartphone-Control", image: "/robotic-arm-design.png", title: "Robotic Arm with Smartphone Control", category: "Robotics & Embedded", tech: "Arduino · Servo Motors · Bluetooth · CAD", description: "A multi-joint robotic arm designed for smartphone-controlled movement." },
  { repo: "dual-axis-solar-tracker-arduino-esp8266", title: "Dual-Axis Solar Tracker", category: "Embedded Systems", tech: "Arduino · ESP8266 · RemoteXY", description: "Wi-Fi connected solar tracking prototype with remote monitoring." },
  { repo: "airport-lighting-simulation-arduino-plc", title: "Airport Runway Lighting", category: "Control Systems", tech: "Arduino · Siemens PLC · TIA Portal", description: "Six-zone runway lighting simulation with PWM dimming and sensing." },
  { repo: "Hospital-management-system-with-Java-Data-structure-and-Algorithm-main", title: "Hospital Management System", category: "Software Engineering", tech: "Java · Data Structures · Algorithms", description: "Desktop hospital workflow system for doctors, patients, and appointments." },
];

const skills = [
  { label: "Full-stack & Commerce", iconUrl: "https://cdn.simpleicons.org/nextdotjs/ffffff", iconAlt: "Next.js logo", items: "Next.js · React · TypeScript · Supabase · FastAPI · Salla · APIs" },
  { label: "Technical SEO", iconUrl: "https://cdn.simpleicons.org/googlesearchconsole/ffffff", iconAlt: "Google Search Console logo", items: "On-page SEO · structured data · hreflang · sitemaps · GA4 · Core Web Vitals" },
  { label: "AI & Machine Learning", iconUrl: "https://cdn.simpleicons.org/pytorch/ffffff", iconAlt: "PyTorch logo", items: "PyTorch · YOLOv8 · RAG · LLM integration · computer vision · XGBoost" },
  { label: "Robotics & Embedded", iconUrl: "https://cdn.simpleicons.org/ros/ffffff", iconAlt: "ROS logo", items: "ROS 2 · Nav2 · SLAM · ESP32 · FreeRTOS · PCB · sensor fusion" },
  { label: "Control & Industrial", iconUrl: "https://cdn.simpleicons.org/siemens/ffffff", iconAlt: "Siemens logo", items: "PID · Siemens PLC · TIA Portal · Factory IO · LabVIEW · MATLAB" },
  { label: "Digital Growth", iconUrl: "https://cdn.simpleicons.org/googleanalytics/ffffff", iconAlt: "Google Analytics logo", items: "Social media · content planning · keyword research · conversion optimization" },
];

const timeline = [
  ["2026", "B.Eng. completed — 1st in class", "Computer & Control Engineering · Sana'a University · 90%"],
  ["2026", "MARS capstone completed", "Multi-agent robotics system with AI perception and real-time control"],
  ["2025", "Shamlan Factory training", "Siemens S7-1200/1500 PLC programming on live industrial equipment"],
  ["2024–25", "AI, web & embedded systems", "RAG chatbots, e-commerce, computer vision, IoT automation, and control projects"],
  ["2020", "Teaching and communication", "English Language Instructor · TESOL methodology · Sana'a"],
];

function SectionLabel({ children, index }) {
  return <div className="section-label"><span>{index}</span><span>{children}</span></div>;
}

export default function Home() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProjects = useMemo(() => filter === "all" ? projects : projects.filter((project) => project.tags.includes(filter)), [filter]);

  const nav = ["about", "work", "capabilities", "journey", "contact"];
  return (
    <main className="site-shell">
      <header className="site-nav">
        <a className="brand" href="#top" aria-label="Mutasim Makin home">
          <span className="brand-mark"><img src="/mutasim-monogram.png" alt="" /></span>
          <span><strong>Mutasim Makin</strong><small>systems / commerce / intelligence</small></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map((item, index) => <a key={item} href={`#${item}`} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{item}</a>)}
          <a className="nav-contact" href="mailto:mutasimalkamil@gmail.com">Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="hero-profile"><img src="/profile.jpg" alt="Mutasim Makin" /><span>MM / 01</span></div><div className="eyebrow"><span className="pulse-dot" /> AVAILABLE FOR SELECTED ROLES / 2026</div>
          <h1>I build <em>useful digital products</em> and intelligent systems.</h1>
          <p className="hero-lede">Computer & Control Engineer focused on full-stack products, e-commerce, technical SEO, AI, robotics, and embedded systems.</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">View my work <ArrowUpRight size={17} /></a><a className="text-link" href="mailto:mutasimalkamil@gmail.com">Contact me <ChevronRight size={16} /></a></div>
        </div>
        <div className="hero-visual">
          <img src="/coastal-precision-reference.png" alt="Abstract technical contour drawing representing Mutasim's systems work" />
          <div className="hero-stamp"><span>MM</span><small>ENGINEERING<br />PORTFOLIO<br />SA / REMOTE</small></div>
          <div className="hero-readout"><span>LIVE READOUT</span><strong>01.26</strong><small>BUILD / SHIP / LEARN</small></div>
        </div>
        <div className="hero-index">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section className="proof-strip" id="about">
        <div className="proof-intro"><SectionLabel index="00">Profile</SectionLabel><p>I turn complex engineering ideas into clear, working products.</p></div>
        <div className="metric"><strong>01</strong><span>in class<br />4 years</span></div>
        <div className="metric"><strong>06</strong><span>robots<br />coordinated</span></div>
        <div className="metric"><strong>09</strong><span>payment methods<br />in one store</span></div>
        <div className="metric"><strong>90%</strong><span>engineering<br />final score</span></div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-heading"><div><SectionLabel index="01">Projects</SectionLabel><h2>Selected <em>work</em>.</h2></div><p>Explore projects across software, AI, robotics, e-commerce, and embedded systems.</p></div>
        <div className="filter-row"><span>INDEX / {visibleProjects.length.toString().padStart(2, "0")} SYSTEMS</span><div>{[["all", "All"], ["commerce", "E-commerce"], ["ai", "AI / ML"], ["robotics", "Robotics"], ["embedded", "Embedded"]].map(([key, label]) => <button className={filter === key ? "active" : ""} key={key} onClick={() => setFilter(key)}>{label}</button>)}</div></div>
        <div className="projects-grid">{visibleProjects.map((project, index) => <article className={`project-card ${index === 0 ? "project-featured" : ""}`} key={project.id} onClick={() => setSelected(project)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && setSelected(project)}>
          <div className="project-image"><img src={project.image} alt="" /><span className="project-kicker">{project.kicker}</span><span className="project-arrow"><ArrowUpRight size={20} /></span></div>
          <div className="project-meta"><span>{project.category}</span><span>{project.outcome}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-stack">{project.stack}</div>
        </article>)}</div>
      </section>

      <section className="github-section section-pad" id="github-projects">
        <div className="section-heading"><div><SectionLabel index="02">GitHub projects</SectionLabel><h2>More things I’ve <em>built</em>.</h2></div><p>Browse the public repositories behind my work. Click any project to open its GitHub repository.</p></div>
        <div className="github-projects-grid">{githubProjects.map((project) => <a className="github-project-card" key={project.repo} href={`https://github.com/Asoomkamel/${project.repo}`} target="_blank" rel="noreferrer">
          <div className="github-project-image"><img src={project.image || `https://opengraph.githubassets.com/1/Asoomkamel/${project.repo}`} alt={`${project.title} project image`} /><span className="github-project-open"><GithubIcon size={16} /> Open repository <ArrowUpRight size={15} /></span></div>
          <div className="github-project-body"><span className="github-project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><span className="github-project-tech">{project.tech}</span></div>
        </a>)}</div>
      </section>

      <section className="capabilities section-pad" id="capabilities">
        <div className="capability-aside"><SectionLabel index="03">Skills</SectionLabel><h2>What I <em>do</em>.</h2><p>Engineering, digital products, SEO, and automation—organized around practical outcomes.</p><a href="/Mutasim_Makin_CV_Reordered.pdf" className="download-link">Download CV <Download size={15} /></a></div>
        <div className="skill-list">{skills.map(({ label, iconUrl, iconAlt, items }, i) => <div className="skill-row" key={label}><span className="skill-number">0{i + 1}</span><span className="tech-icon"><img src={iconUrl} alt={iconAlt} /></span><div><h3>{label}</h3><p>{items}</p></div><Check size={16} className="skill-check" /></div>)}</div>
      </section>

      <section className="journey section-pad" id="journey">
        <div className="section-heading"><div><SectionLabel index="04">Journey</SectionLabel><h2>Experience & <em>education</em>.</h2></div><p>A short timeline of the work and learning behind these projects.</p></div>
        <div className="timeline">{timeline.map(([year, title, desc]) => <div className="timeline-item" key={title}><span className="timeline-year">{year}</span><span className="timeline-line" /><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orbit"><div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><div className="orbit-dot" /></div>
        <div className="contact-copy"><SectionLabel index="05">Contact</SectionLabel><h2>Let’s build something <em>useful</em>.</h2><p>Open to full-stack, e-commerce, SEO, AI automation, robotics, and digital product roles.</p><a className="button button-copper" href="mailto:mutasimalkamil@gmail.com">Email Mutasim <Mail size={17} /></a></div>
        <div className="contact-details"><a href="mailto:mutasimalkamil@gmail.com"><Mail size={16} /> mutasimalkamil@gmail.com</a><a href="https://www.linkedin.com/in/mutasim-al-kamil" target="_blank" rel="noreferrer"><LinkedinIcon size={16} /> LinkedIn / mutasim-al-kamil</a><a href="https://github.com/Asoomkamel" target="_blank" rel="noreferrer"><GithubIcon size={16} /> GitHub / Asoomkamel</a><span><MapPin size={16} /> Riyadh, Saudi Arabia · open to remote</span></div>
      </section>

      <footer className="site-footer"><span>© 2026 Mutasim Makin Ahmed Abdullah Mohammed</span><span>Designed as a working document, not a monument.</span><span>↑ <a href="#top">Back to top</a></span></footer>

      {selected && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="project-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project"><X size={18} /></button><img src={selected.image} alt="" /><div className="modal-content"><span className="project-kicker">{selected.kicker}</span><h2>{selected.title}</h2><p>{selected.description}</p><div className="modal-outcome"><span>OUTCOME</span><strong>{selected.outcome}</strong></div><div className="project-stack">{selected.stack}</div><a className="button button-primary" href="https://github.com/Asoomkamel" target="_blank" rel="noreferrer">See more on GitHub <ExternalLink size={15} /></a></div></div></div>}
    </main>
  );
}
