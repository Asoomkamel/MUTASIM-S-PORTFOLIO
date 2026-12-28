"use client";
import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Briefcase,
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

function GithubIcon({ size = 16, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.92 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.024-3.037-1.85-3.037-1.853 0-2.136 1.447-2.136 2.941v5.665H9.353V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.604 0 4.267 2.371 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 110-4.124 2.062 2.062 0 010 4.124zM7.114 20.452H3.557V9h3.557v11.452z" />
    </svg>
  );
}

const projects = [
  {
    id: "mars",
    title: "MARS / Multi-Agent Robotic System",
    category: "Robotics & AI",
    tags: ["robotics", "ai"],
    kicker: "01 / CAPSTONE SYSTEM",
    image: "/mars-robot-real.png",
    gallery: [
      "/mars-robot-real.png",
      "/mars-fleet-dashboard.png",
      "/mars-architecture.png",
    ],
    outcome: "6 robots · <150 ms perception · ±2 cm control",
    description:
      "A centralized AI-driven logistics platform for indoor environments, connecting a PC fleet manager, Raspberry Pi bridge, and ESP32 real-time controllers with real-time YOLOv8 perception.",
    stack: "ROS 2 · Nav2 · SLAM · YOLOv8 · ESP32 · FreeRTOS · Docker",
  },
  {
    id: "suhob",
    title: "SuhobERP & Soullight / Enterprise Operations & Commerce",
    category: "Enterprise & Full-Stack",
    tags: ["enterprise", "commerce", "web"],
    kicker: "02 / ENTERPRISE ECOSYSTEM",
    image: "/suhob-platform-real.png",
    gallery: [
      "/suhob-platform-real.png",
      "/suhob-hero2.png",
    ],
    outcome: "5,500+ items · Live GPS Dispatch · Arabic RTL",
    description:
      "A production multi-portal ecosystem: Laravel 12 REST API backend, Arabic RTL Nuxt 3 storefront with live autocomplete search, and a Vue 3 operations dashboard with real-time technician GPS tracking.",
    stack: "Laravel 12 · Vue 3 · Nuxt 3 (SSR) · MySQL 8.0 · Tailwind RTL · Docker · Android",
  },
  {
    id: "golden",
    title: "Golden Purity / Arabic Commerce",
    category: "E-commerce & SEO",
    tags: ["commerce", "web"],
    kicker: "03 / DIGITAL PRODUCT",
    image: "/golden-purity-real.png",
    gallery: [
      "/golden-purity-real.png",
      "/golden-purity-project-art.png",
    ],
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
    kicker: "04 / INTELLIGENCE LAYER",
    image: "/ai-rag-project-art.png",
    gallery: [
      "/ai-rag-project-art.png",
    ],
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
    kicker: "05 / PHYSICAL COMPUTING",
    image: "/fuel-machine-real.png",
    gallery: [
      "/fuel-machine-real.png",
      "/robotic-arm-real.png",
      "/coastal-precision-reference.png",
    ],
    outcome: "PLC · FreeRTOS · sensors · physical prototypes",
    description:
      "A body of embedded and industrial work spanning micro-ROS robots, Siemens PLC sequences, automated fuel dispensing, solar tracking, and custom electronics.",
    stack: "C++ · ESP32 · Arduino · Siemens TIA Portal · MQTT · SolidWorks",
  },
];

const githubProjects = [
  { repo: "MARS-Multi-Agent-Robotic-System", image: "/mars-robot-real.png", title: "MARS — Multi-Agent Robotic System", category: "Robotics & AI", tech: "ROS 2 · Nav2 · YOLOv8 · ESP32", description: "Multi-robot logistics platform with AI perception and real-time control." },
  { repo: "security-erp-typescript-", image: "/suhob-platform-real.png", title: "Security ERP — Bilingual Arabic/English ERP", category: "Enterprise ERP & Full-Stack", tech: "TypeScript · Supabase · Arabic RTL · Auth", description: "Bilingual enterprise resource planning system for security operations, HR, contracts, and payroll." },
  { repo: "Automated-Fuel-Filling-Machine-Unified", image: "/fuel-machine-real.png", title: "Automated Fuel Filling Machine", category: "Industrial Automation", tech: "Arduino · LabVIEW · RFID · PID · IoT", description: "IoT-integrated fuel dispensing system with smart monitoring." },
  { repo: "Robotic-Arm-with-Smartphone-Control", image: "/robotic-arm-real.png", title: "Robotic Arm with Smartphone Control", category: "Robotics & Embedded", tech: "Arduino · Servo Motors · Bluetooth · CAD", description: "A multi-joint robotic arm designed for smartphone-controlled movement." },
  { repo: "image-captioning-project-with-pytorch-", title: "PyTorch Image Captioning", category: "Deep Learning & Vision", tech: "PyTorch · CNN · Sequence Modeling · OpenCV", description: "Deep learning neural network generating descriptive natural captions from complex images." },
  { repo: "Local-AI-RAG-Chatbot", image: "/ai-rag-project-art.png", title: "Local AI RAG Chatbot", category: "AI & Data", tech: "Python · FastAPI · ChromaDB · Ollama", description: "Private document Q&A system with local inference and semantic retrieval." },
  { repo: "ESP32-microROS-Mobile-Robot", image: "/mars-robot-real.png", title: "ESP32 micro-ROS Mobile Robot", category: "Embedded Robotics", tech: "ESP32 · micro-ROS · FreeRTOS · C++", description: "Differential-drive robot with encoder odometry and RFID integration." },
  { repo: "forest-fire-prediction", title: "Forest Fire Prediction Pipeline", category: "Machine Learning & APIs", tech: "Python · Scikit-Learn · Flask · PostgreSQL", description: "End-to-end predictive machine learning pipeline with automated data preprocessing and web API." },
  { repo: "dual-axis-solar-tracker-arduino-esp8266", title: "Dual-Axis Solar Tracker", category: "Embedded Systems", tech: "Arduino · ESP8266 · RemoteXY", description: "Wi-Fi connected solar tracking prototype with remote monitoring." },
  { repo: "airport-lighting-simulation-arduino-plc", title: "Airport Runway Lighting", category: "Control Systems", tech: "Arduino · Siemens PLC · TIA Portal", description: "Six-zone runway lighting simulation with PWM dimming and sensing." },
  { repo: "Hospital-management-system-with-Java-Data-structure-and-Algorithm-main", title: "Hospital Management System", category: "Software Engineering", tech: "Java · Data Structures · Algorithms", description: "Desktop hospital workflow system for doctors, patients, and appointments." },
];

const skills = [
  { label: "E-Commerce, ERP & Custom Themes", iconUrl: "https://cdn.simpleicons.org/laravel/ffffff", iconAlt: "Laravel logo", items: "Back-End: Laravel · Front-End: Nuxt.js (SSR) · Dashboard: Vue.js · Database: MySQL · Enterprise ERP · Custom Store Themes (Salla/RTL) · Next.js · TypeScript" },
  { label: "Technical SEO & GEO Optimization", iconUrl: "https://cdn.simpleicons.org/googlesearchconsole/ffffff", iconAlt: "Google Search Console logo", items: "SEO & GEO for Pages, Online Stores & Profiles · Schema.org JSON-LD · llms.txt · AI Search Visibility · On-Page & Technical SEO · Arabic RTL · GA4 · Core Web Vitals" },
  { label: "AI, Machine Learning & RAG", iconUrl: "https://cdn.simpleicons.org/pytorch/ffffff", iconAlt: "PyTorch logo", items: "PyTorch · YOLOv8 · Local RAG · LLM Integration · LangChain · ChromaDB · Ollama · Computer Vision · Scikit-Learn · FastAPI" },
  { label: "Robotics, Drones & Embedded Systems", iconUrl: "https://cdn.simpleicons.org/ros/ffffff", iconAlt: "ROS logo", items: "ROS 2 · Nav2 · SLAM · Drones (UAVs) · Embedded Systems · ESP32 · FreeRTOS · micro-ROS · IoT · PCB Design · Sensor Fusion" },
  { label: "Control & Industrial Automation", iconUrl: "https://cdn.simpleicons.org/siemens/ffffff", iconAlt: "Siemens logo", items: "Industrial Automation · PID Control · Siemens PLC (S7-300/1200/1500) · TIA Portal · Factory IO · LabVIEW · MATLAB · SCADA" },
  { label: "Cloud, Databases & DevOps", iconUrl: "https://cdn.simpleicons.org/docker/ffffff", iconAlt: "Docker logo", items: "MySQL · PostgreSQL · Supabase · Docker · Linux/VPS · Vercel · Git/GitHub · High-Availability Database & API Architecture" },
];

const timeline = [
  ["2026", "B.Eng. completed — 1st in class", "Computer & Control Engineering · Sana'a University · 90% distinction"],
  ["2026", "MARS capstone completed", "Multi-agent robotics logistics system with AI perception and real-time control"],
  ["2025–26", "Enterprise ERP & SaaS Architecture", "Production systems: field service dispatch, live technician GPS, and e-commerce"],
  ["2025", "Shamlan Factory training", "Siemens S7-1200/1500 PLC programming on live industrial equipment"],
  ["2024–25", "AI, web & embedded systems", "RAG chatbots, computer vision pipelines, IoT automation, and control systems"],
  ["2020", "Teaching and communication", "English Language Instructor · TESOL methodology · Sana'a"],
];

function SectionLabel({ children, index }) {
  return <div className="section-label"><span>{index}</span><span>{children}</span></div>;
}

export default function Home() {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [modalImage, setModalImage] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const visibleProjects = useMemo(() => filter === "all" ? projects : projects.filter((project) => project.tags.includes(filter)), [filter]);

  const openProject = (project) => {
    setSelected(project);
    setModalImage(project.image);
  };

  const nav = ["about", "work", "capabilities", "journey", "contact"];
  return (
    <main className="site-shell">
      <header className="site-nav">
        <a className="brand" href="#top" aria-label="Mutasim Makin Alkamil (معتصم مكين الكامل) home">
          <span className="brand-mark"><img src="/mutasim-monogram.png" alt="Mutasim Makin Alkamil monogram" /></span>
          <span><strong>Mutasim Makin Alkamil</strong><small>معتصم مكين الكامل · systems / ai / robotics</small></span>
        </a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map((item, index) => <a key={item} href={`#${item}`} onClick={() => setMenuOpen(false)}><span>0{index + 1}</span>{item}</a>)}
          <a className="nav-contact" href="mailto:mutasimalkamil@gmail.com">Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="hero-profile"><img src="/profile.jpg" alt="Mutasim Makin Alkamil (معتصم مكين الكامل) — Computer & Control Engineer" /><span>MM / RIYADH, KSA</span></div>
          <div className="eyebrow"><span className="pulse-dot" /> AVAILABLE IN RIYADH &amp; REMOTE / 2026</div>
          <h1>I build <em>useful digital products</em> and intelligent systems.</h1>
          <p className="hero-lede"><strong>Mutasim Makin Alkamil (معتصم مكين الكامل)</strong> — Computer &amp; Control Engineer in Riyadh, Saudi Arabia. Expert in <strong>SEO &amp; GEO</strong> for websites, stores &amp; profiles; E-Commerce &amp; Custom Themes (<strong>Laravel · Nuxt.js · Vue.js · MySQL</strong>); Enterprise <strong>ERP</strong>; and <strong>Embedded Systems, Drones, Robotics, IoT, Automation &amp; AI</strong>.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore Work <ArrowUpRight size={17} /></a>
            <a className="button button-outline" href="https://www.upwork.com" target="_blank" rel="noreferrer"><Briefcase size={15} /> Work on Upwork</a>
            <a className="text-link" href="mailto:mutasimalkamil@gmail.com">Contact Me <ChevronRight size={16} /></a>
          </div>
        </div>
        <div className="hero-visual">
          <img src="/mars-robot-real.png" alt="MARS Multi-Agent Robotic System capstone built by Mutasim Makin Alkamil" />
          <div className="hero-stamp"><span>MM</span><small>ENGINEERING<br />PORTFOLIO<br />RIYADH / REMOTE</small></div>
          <div className="hero-readout"><span>LIVE READOUT</span><strong>01.26</strong><small>BUILD / SHIP / LEARN</small></div>
        </div>
        <div className="hero-index">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section className="proof-strip" id="about">
        <div className="proof-intro"><SectionLabel index="00">Profile</SectionLabel><p>I turn complex engineering challenges into scalable, production-grade systems.</p></div>
        <div className="metric"><strong>01</strong><span>in class<br />4 years (90%)</span></div>
        <div className="metric"><strong>06</strong><span>robots<br />coordinated</span></div>
        <div className="metric"><strong>5.5k+</strong><span>catalog products<br />managed in ERP</span></div>
        <div className="metric"><strong>100%</strong><span>Arabic RTL &<br />production-ready</span></div>
      </section>

      <section className="work-section section-pad" id="work">
        <div className="section-heading"><div><SectionLabel index="01">Projects</SectionLabel><h2>Selected <em>work</em>.</h2></div><p>Explore production systems across enterprise software, AI, robotics, e-commerce, and embedded computing.</p></div>
        <div className="filter-row"><span>INDEX / {visibleProjects.length.toString().padStart(2, "0")} SYSTEMS</span><div>{[["all", "All"], ["enterprise", "Enterprise & Web"], ["commerce", "E-commerce"], ["ai", "AI / ML"], ["robotics", "Robotics"], ["embedded", "Embedded"]].map(([key, label]) => <button className={filter === key ? "active" : ""} key={key} onClick={() => setFilter(key)}>{label}</button>)}</div></div>
        <div className="projects-grid">{visibleProjects.map((project, index) => <article className={`project-card ${index === 0 ? "project-featured" : ""}`} key={project.id} onClick={() => openProject(project)} tabIndex={0} onKeyDown={(e) => e.key === "Enter" && openProject(project)}>
          <div className="project-image"><img src={project.image} alt={`${project.title} by Mutasim Makin Alkamil`} loading="lazy" decoding="async" /><span className="project-kicker">{project.kicker}</span><span className="project-arrow"><ArrowUpRight size={20} /></span></div>
          <div className="project-meta"><span>{project.category}</span><span>{project.outcome}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="project-stack">{project.stack}</div>
        </article>)}</div>
      </section>

      <section className="github-section section-pad" id="github-projects">
        <div className="section-heading"><div><SectionLabel index="02">GitHub projects</SectionLabel><h2>More things I’ve <em>built</em>.</h2></div><p>Browse the public repositories behind my work. Click any project to open its GitHub repository.</p></div>
        <div className="github-projects-grid">{githubProjects.map((project) => <a className="github-project-card" key={project.repo} href={`https://github.com/Asoomkamel/${project.repo}`} target="_blank" rel="noreferrer">
          <div className="github-project-image"><img src={project.image || `https://opengraph.githubassets.com/1/Asoomkamel/${project.repo}`} alt={`${project.title} project image by Mutasim Makin Alkamil`} loading="lazy" decoding="async" /><span className="github-project-open"><GithubIcon size={16} /> Open repository <ArrowUpRight size={15} /></span></div>
          <div className="github-project-body"><span className="github-project-category">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><span className="github-project-tech">{project.tech}</span></div>
        </a>)}</div>
      </section>

      <section className="capabilities section-pad" id="capabilities">
        <div className="capability-aside"><SectionLabel index="03">Skills</SectionLabel><h2>What I <em>do</em>.</h2><p>Engineering, scalable architectures, SEO, and automation—organized around practical business outcomes.</p><a href="/Mutasim_Makin_CV_Reordered.pdf" className="download-link">Download CV <Download size={15} /></a></div>
        <div className="skill-list">{skills.map(({ label, iconUrl, iconAlt, items }, i) => <div className="skill-row" key={label}><span className="skill-number">0{i + 1}</span><span className="tech-icon"><img src={iconUrl} alt={iconAlt} loading="lazy" decoding="async" /></span><div><h3>{label}</h3><p>{items}</p></div><Check size={16} className="skill-check" /></div>)}</div>
      </section>

      <section className="journey section-pad" id="journey">
        <div className="section-heading"><div><SectionLabel index="04">Journey</SectionLabel><h2>Experience & <em>education</em>.</h2></div><p>A timeline of the work, training, and achievements behind these projects.</p></div>
        <div className="timeline">{timeline.map(([year, title, desc]) => <div className="timeline-item" key={title}><span className="timeline-year">{year}</span><span className="timeline-line" /><div><h3>{title}</h3><p>{desc}</p></div></div>)}</div>
      </section>

      <section className="section-pad" id="overview" aria-label="Bilingual Engineering Profile">
        <div className="section-heading">
          <div><SectionLabel index="05">Profile Summary</SectionLabel><h2>Identity &amp; <em>expertise</em>.</h2></div>
          <p>Structured bilingual overview of Mutasim Makin Alkamil (معتصم مكين الكامل) for clients, recruiters, and search/AI engines.</p>
        </div>
        <div className="bio-geo-grid">
          <article className="bio-geo-card" lang="en">
            <h3>About Mutasim Makin Alkamil</h3>
            <p>
              <strong>Mutasim Makin Alkamil</strong> is a top-ranked Computer &amp; Control Engineer based in <strong>Riyadh, Saudi Arabia</strong> (1st in class for 4 consecutive years, 90% distinction, Sana&apos;a University). He is an expert in <strong>SEO &amp; GEO (Generative Engine Optimization)</strong> for websites, online stores, and personal/corporate profiles; a specialist in building scalable <strong>e-commerce stores, custom themes, and enterprise ERP systems</strong> using <strong>Laravel (Back-End)</strong>, <strong>Nuxt.js (Front-End)</strong>, <strong>Vue.js (Dashboard)</strong>, and <strong>MySQL (Database)</strong>; and an engineering expert across <strong>Embedded Systems, Drones (UAVs), Autonomous Robotics (ROS 2), IoT, Industrial Automation, and AI/ML</strong>.
            </p>
            <div className="bio-geo-tags">
              <span>SEO &amp; GEO Expert</span>
              <span>Laravel · Nuxt.js · Vue.js · MySQL</span>
              <span>E-Commerce, ERP &amp; Themes</span>
              <span>Embedded · Drones · Robotics</span>
              <span>IoT · Automation · AI/ML</span>
              <span>Riyadh, Saudi Arabia</span>
            </div>
          </article>
          <article className="bio-geo-card" dir="rtl" lang="ar">
            <h3>نبذة عن المهندس معتصم مكين الكامل</h3>
            <p>
              <strong>معتصم مكين الكامل</strong> مهندس حاسوب وتحكم مقيم في <strong>الرياض، المملكة العربية السعودية</strong>، خريج جامعة صنعاء بتقدير امتياز (<strong>الأول على الدفعة لـ 4 سنوات متتالية بنسبة 90%</strong>). خبير في <strong>تحسين ظهور الصفحات والمتاجر الإلكترونية والملفات التعريفية</strong> في محركات البحث (<strong>SEO</strong>) ومحركات الذكاء الاصطناعي (<strong>GEO</strong>)، ومحترف في <strong>تصميم وتطوير المتاجر الإلكترونية والثيمات المخصصة وبناء أنظمة ERP</strong> باستخدام حزمة تقنيات متكاملة: <strong>Laravel</strong> للواجهة الخلفية، <strong>Nuxt.js</strong> للواجهة الأمامية، <strong>Vue.js</strong> للوحات التحكم، و <strong>MySQL</strong> لقواعد البيانات. كما يمتلك خبرة هندسية عميقة في <strong>الأنظمة المدمجة (Embedded Systems)، الدرونز (Drones)، الروبوتات (ROS 2)، إنترنت الأشياء (IoT)، الأتمتة الصناعية، والذكاء الاصطناعي (AI)</strong>.
            </p>
            <div className="bio-geo-tags">
              <span>خبير SEO و GEO</span>
              <span>متاجر Laravel + Nuxt.js + Vue.js + MySQL</span>
              <span>بناء أنظمة ERP والثيمات</span>
              <span>الأنظمة المدمجة والدرونز والروبوتات</span>
              <span>IoT والأتمتة والذكاء الاصطناعي</span>
              <span>الرياض، السعودية</span>
            </div>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orbit"><div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><div className="orbit-dot" /></div>
        <div className="contact-copy">
          <SectionLabel index="06">Contact</SectionLabel>
          <h2>Let’s build something <em>useful</em>.</h2>
          <p>Available for full-stack engineering, enterprise SaaS/ERPs, e-commerce, AI automation, and robotics contracts in Riyadh, Saudi Arabia &amp; remotely.</p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <a className="button button-primary" href="mailto:mutasimalkamil@gmail.com">Email Mutasim <Mail size={17} /></a>
            <a className="button button-outline" href="https://www.upwork.com" target="_blank" rel="noreferrer"><Briefcase size={15} /> Hire on Upwork</a>
          </div>
        </div>
        <div className="contact-details">
          <a href="mailto:mutasimalkamil@gmail.com"><Mail size={16} /> mutasimalkamil@gmail.com</a>
          <a href="https://www.linkedin.com/in/mutasim-al-kamil-40a299318" target="_blank" rel="noreferrer"><LinkedinIcon size={16} /> LinkedIn / Mutasim Makin Alkamil</a>
          <a href="https://github.com/Asoomkamel" target="_blank" rel="noreferrer"><GithubIcon size={16} /> GitHub / Asoomkamel</a>
          <a href="https://www.upwork.com" target="_blank" rel="noreferrer"><Briefcase size={16} /> Upwork / Available for Projects</a>
          <span><MapPin size={16} /> Riyadh, Saudi Arabia · open to remote</span>
        </div>
      </section>

      <footer className="site-footer"><span>© 2026 Mutasim Makin Alkamil (معتصم مكين الكامل)</span><span>Designed as a working document, not a monument.</span><span>↑ <a href="#top">Back to top</a></span></footer>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelected(null)} aria-label="Close project">
              <X size={18} />
            </button>
            <div className="modal-media">
              <img src={modalImage || selected.image} alt={selected.title} />
              {selected.gallery && selected.gallery.length > 1 && (
                <div className="modal-thumbnails">
                  {selected.gallery.map((imgSrc, i) => (
                    <button
                      key={i}
                      className={`modal-thumb ${modalImage === imgSrc ? "active" : ""}`}
                      onClick={() => setModalImage(imgSrc)}
                      type="button"
                    >
                      <img src={imgSrc} alt={`${selected.title} gallery image ${i + 1}`} loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="modal-content">
              <span className="project-kicker">{selected.kicker}</span>
              <h2>{selected.title}</h2>
              <p>{selected.description}</p>
              <div className="modal-outcome">
                <span>OUTCOME</span>
                <strong>{selected.outcome}</strong>
              </div>
              <div className="project-stack">{selected.stack}</div>
              <a className="button button-primary" href="https://github.com/Asoomkamel" target="_blank" rel="noreferrer">
                See more on GitHub <ExternalLink size={15} />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}