"use client";

import { useState, useEffect } from "react";
import {
  Bot, Cpu, Brain, Globe, Mail, Linkedin, Github,
  Sun, Moon, Languages, Award, ArrowUpRight,
  GraduationCap, Factory, Sparkles, CircuitBoard,
  ChevronDown, ChevronUp, MapPin, Phone,
  Boxes, Trophy, BarChart3, Layers
} from "lucide-react";

// ─── CATEGORY ICON MAP ───
const CAT_ICONS = {
  robotics: Bot,
  ai: Brain,
  embedded: CircuitBoard,
  fullstack: Globe,
};

// ─── STAT ICON MAP ───
const STAT_ICONS = [Boxes, Bot, Brain, Trophy];

// ─── BILINGUAL CONTENT ───
const i18n = {
  en: {
    dir: "ltr",
    lang: "en",
    toggleLabel: "عربي",
    nav: { about: "About", skills: "Skills", journey: "Journey", projects: "Projects", certs: "Certifications", contact: "Contact" },
    hero: {
      name: "Mutasim Makin alkamil",
      title: "Computer & Control Engineer",
      subtitle: "Robotics · Embedded Systems · AI/ML",
      cta: "Open to Remote & International Roles",
    },
    links: { email: "Email", linkedin: "LinkedIn", github: "GitHub" },
    about: {
      heading: "About",
      text: "Top-ranked Computer & Control Engineering graduate from Sana'a University (1st in class, 4 consecutive years)with 90%. I architect intelligent systems that bridge hardware and software — from custom PCB design and ESP32 real-time firmware, through ROS 2 autonomous navigation stacks, to production ML pipelines and full-stack web applications. My capstone project coordinated a fleet of 6 autonomous robots with SLAM navigation, YOLOv8 perception, and voice-driven human–robot interaction.",
    },
    skills: { heading: "Skills" },
    journey: {
      heading: "Journey",
      items: [
        { year: "2026", title: "B.Eng. Graduated — 1st in Class", desc: "Computer & Control Engineering, Sana'a University (90%)", icon: GraduationCap },
        { year: "2026", title: "MARS Capstone Completed", desc: "Multi-Agent Robotic System — Team Lead", icon: Bot },
        { year: "2025", title: "Shamlan Factory Training", desc: "Siemens PLC programming on live industrial equipment", icon: Factory },
        { year: "2024-25", title: "AI/ML Projects", desc: "RAG chatbots, image captioning, face recognition, credit risk models", icon: Brain },
        { year: "2023-24", title: "Embedded & IoT Projects", desc: "Solar tracker, fuel filling system, robotic arm, runway lighting", icon: CircuitBoard },
        { year: "2020", title: "University Started", desc: "Began B.Eng. at Sana'a University", icon: Sparkles },
      ],
    },
    projects: {
      heading: "Projects",
      filterAll: "All",
      viewGithub: "View on GitHub",
    },
    categories: {
      "robotics": "Robotics & Autonomy",
      "ai": "AI & Machine Learning",
      "embedded": "Embedded & Industrial",
      "fullstack": "Full-Stack Development",
    },
    stats: { repos: "GitHub Repos", robots: "Robots Built", models: "ML Models", rank: "Class Rank" },
    certs: {
      heading: "Certifications",
      items: [
        "ISDL Certificate — 98.8%",
        "TOEFL PBT — 84% | TESOL Certified",
        "ROS Zero to Hero — Udemy 2026",
        "Solar Panel Systems & PV",
        "Siemens TIA Portal PLC",
        "Deep Learning with PyTorch",
      ],
    },
    footer: {
      open: "Open to remote & international opportunities",
      location: "Sana'a, Yemen · mutasimalkamil@gmail.com · +967-776-725-574",
    },
  },
  ar: {
    dir: "rtl",
    lang: "ar",
    toggleLabel: "EN",
    nav: { about: "نبذة", skills: "المهارات", journey: "المسيرة", projects: "المشاريع", certs: "الشهادات", contact: "تواصل" },
    hero: {
      name: "معتصم مكين الكامل",
      title: "مهندس حاسوب وتحكم",
      subtitle: "روبوتات · أنظمة مدمجة · ذكاء اصطناعي",
      cta: "متاح للعمل عن بُعد والفرص الدولية",
    },
    links: { email: "بريد", linkedin: "لينكدإن", github: "جيتهب" },
    about: {
      heading: "نبذة عني",
      text: "خريج متميز من قسم هندسة الحاسوب والتحكم بجامعة صنعاء (الأول على الدفعة لأربع سنوات متتالية) بنسبة 90%. أصمم وأبني أنظمة ذكية تجمع بين العتاد والبرمجيات — من تصميم الدوائر الالكترونية (PCB) وبرمجة المتحكمات الدقيقة ESP32، مرورًا بأنظمة الملاحة الذاتية باستخدام ROS 2، وصولًا إلى خطوط إنتاج نماذج الذكاء الاصطناعي وتطبيقات الويب المتكاملة. مشروع تخرجي قام بتنسيق أسطول من 6 روبوتات مستقلة باستخدام ملاحة SLAM وكشف YOLOv8 والتفاعل الصوتي بين الإنسان والروبوت.",
    },
    skills: { heading: "المهارات" },
    journey: {
      heading: "المسيرة",
      items: [
        { year: "٢٠٢٦", title: "تخرج بكالوريوس — الأول على الدفعة", desc: "هندسة الحاسوب والتحكم، جامعة صنعاء (٩٠٪)", icon: GraduationCap },
        { year: "٢٠٢٦", title: "إتمام مشروع التخرج MARS", desc: "نظام روبوتي متعدد الوكلاء — قائد الفريق", icon: Bot },
        { year: "٢٠٢٥", title: "تدريب في مصنع شملان", desc: "برمجة PLC سيمنز على معدات صناعية حقيقية", icon: Factory },
        { year: "٢٠٢٤-٢٥", title: "مشاريع الذكاء الاصطناعي", desc: "روبوتات محادثة RAG، توصيف الصور، التعرف على الوجوه، نماذج المخاطر الائتمانية", icon: Brain },
        { year: "٢٠٢٣-٢٤", title: "مشاريع الأنظمة المدمجة وإنترنت الأشياء", desc: "متتبع شمسي، نظام تعبئة وقود، ذراع روبوتية، إضاءة مدرج", icon: CircuitBoard },
        { year: "٢٠٢٠", title: "بدء الدراسة الجامعية", desc: "التحق ببرنامج بكالوريوس الهندسة في جامعة صنعاء", icon: Sparkles },
      ],
    },
    projects: {
      heading: "المشاريع",
      filterAll: "الكل",
      viewGithub: "عرض على جيتهب",
    },
    categories: {
      "robotics": "الروبوتات والاستقلالية",
      "ai": "الذكاء الاصطناعي وتعلم الآلة",
      "embedded": "الأنظمة المدمجة والصناعية",
      "fullstack": "تطوير الويب المتكامل",
    },
    stats: { repos: "مستودع على جيتهب", robots: "روبوتات مبنية", models: "نماذج ذكاء اصطناعي", rank: "ترتيب الدفعة" },
    certs: {
      heading: "الشهادات والتدريب",
      items: [
        "شهادة ISDL — ٩٨.٨٪",
        "TOEFL PBT — ٨٤٪ | شهادة TESOL",
        "ROS من الصفر للاحتراف — Udemy ٢٠٢٦",
        "أنظمة الطاقة الشمسية والخلايا الكهروضوئية",
        "برمجة PLC سيمنز TIA Portal",
        "التعلم العميق مع PyTorch",
      ],
    },
    footer: {
      open: "متاح للعمل عن بُعد والفرص الدولية",
      location: "صنعاء، اليمن · mutasimalkamil@gmail.com · +967-776-725-574",
    },
  },
};

const PROJECTS_DATA = [
  {
    catKey: "robotics",
    items: [
      {
        title: { en: "MARS: Multi-Agent Robotic System", ar: "MARS: نظام روبوتي متعدد الوكلاء" },
        tag: { en: "CAPSTONE", ar: "مشروع تخرج" },
        desc: {
          en: "AI-driven multi-robot logistics platform for indoor environments. 3-tier architecture: PC fleet manager, RPi5 perception bridge, ESP32 real-time control. SLAM navigation, YOLOv8 perception, voice HRI (Whisper + Gemini), custom PCBs, Gazebo simulation.",
          ar: "منصة لوجستية روبوتية متعددة الوكلاء مدعومة بالذكاء الاصطناعي للبيئات الداخلية. بنية من 3 طبقات: مدير الأسطول على الحاسوب، جسر الإدراك على RPi5، تحكم فوري على ESP32. ملاحة SLAM، كشف YOLOv8، تفاعل صوتي (Whisper + Gemini)، دوائر مطبوعة مخصصة، محاكاة Gazebo."
        },
        tech: ["ROS 2", "Nav2", "YOLOv8", "Micro-ROS", "ESP32", "FreeRTOS", "Docker", "Gazebo"],
        metrics: { en: ["6 robots", "±2cm accuracy", "0 collisions", "30% faster"], ar: ["٦ روبوتات", "دقة ±٢سم", "٠ تصادمات", "أسرع بـ٣٠٪"] },
        github: "https://github.com/Asoomkamel/MARS-Multi-Agent-Robotic-System",
      },
      {
        title: { en: "ESP32 Micro-ROS Mobile Robot", ar: "روبوت متنقل ESP32 مع Micro-ROS" },
        desc: {
          en: "Differential drive robot with micro-ROS on ESP32. FreeRTOS stepper control, encoder odometry, RFID integration.",
          ar: "روبوت دفع تفاضلي مع micro-ROS على ESP32. تحكم محركات خطوية بـ FreeRTOS، قياس المسافة بالمشفرات، تكامل RFID."
        },
        tech: ["ESP32", "Micro-ROS", "FreeRTOS", "ROS 2", "C++"],
        github: "https://github.com/Asoomkamel/ESP32-microROS-Mobile-Robot",
      },
      {
        title: { en: "ROS2-Pi5-Bridge", ar: "جسر ROS2 لـ Raspberry Pi 5" },
        desc: {
          en: "Containerised ROS 2 bridge for RPi5 converting Kinect V1 depth to navigation-ready LaserScan.",
          ar: "جسر ROS 2 محوّى لـ RPi5 يحوّل بيانات العمق من Kinect V1 إلى مسح ليزري جاهز للملاحة."
        },
        tech: ["ROS 2", "RPi5", "Docker", "Kinect V1"],
        github: "https://github.com/Asoomkamel/ROS2-Pi5-Bridge",
      },
      {
        title: { en: "Robot Interactive Mode (KAMEL)", ar: "وضع التفاعل للروبوت (كامل)" },
        desc: {
          en: "Arabic-speaking interactive robot on RPi5 using Gemini AI + Edge-TTS for bilingual voice HRI.",
          ar: "روبوت تفاعلي ناطق بالعربية على RPi5 باستخدام Gemini AI و Edge-TTS للتفاعل الصوتي ثنائي اللغة."
        },
        tech: ["RPi5", "Gemini API", "Edge-TTS", "Python"],
        github: "https://github.com/Asoomkamel/robot-interactive-mode",
      },
      {
        title: { en: "6-DOF Robotic Arm", ar: "ذراع روبوتية بـ 6 درجات حرية" },
        desc: {
          en: "3D-printed arm with forward/inverse kinematics and Bluetooth smartphone control.",
          ar: "ذراع مطبوعة ثلاثيًا مع حلول الحركية الأمامية/العكسية وتحكم بالبلوتوث عبر الهاتف."
        },
        tech: ["Arduino", "Bluetooth", "3D Printing", "Python"],
        github: "https://github.com/Asoomkamel/Robotic-Arm-with-Smartphone-Control",
      },
    ],
  },
  {
    catKey: "ai",
    items: [
      { title: { en: "Local AI RAG Chatbot", ar: "روبوت محادثة RAG محلي" }, desc: { en: "Privacy-first RAG pipeline with ChromaDB + Ollama (Llama 3.2, DeepSeek-R1). FastAPI backend, Streamlit UI, Docker deployment.", ar: "خط أنابيب RAG يركز على الخصوصية مع ChromaDB و Ollama. واجهة FastAPI خلفية، واجهة Streamlit، نشر Docker." }, tech: ["LangChain", "ChromaDB", "Ollama", "FastAPI", "Streamlit", "Docker"], github: "https://github.com/Asoomkamel/-Local-AI-RAG-Chatbot" },
      { title: { en: "AI Image Captioning", ar: "توصيف الصور بالذكاء الاصطناعي" }, desc: { en: "CNN-RNN with attention mechanism. VGG16 + LSTM achieving BLEU-4 = 0.28 on 10K+ pairs. Flask app.", ar: "CNN-RNN مع آلية الانتباه. VGG16 + LSTM بمعدل BLEU-4 = 0.28 على أكثر من 10 آلاف زوج. تطبيق Flask." }, tech: ["PyTorch", "VGG16", "LSTM", "Flask"], metrics: { en: ["BLEU-4: 0.28", "35% faster training"], ar: ["BLEU-4: 0.28", "تدريب أسرع بـ٣٥٪"] }, github: "https://github.com/Asoomkamel/image-captioning-project-with-pytorch-" },
      { title: { en: "Face Recognition Attendance", ar: "نظام حضور بالتعرف على الوجوه" }, desc: { en: "97.3% accuracy at 25 FPS real-time. FaceNet transfer learning, PostgreSQL + Tkinter.", ar: "دقة ٩٧.٣٪ بمعدل ٢٥ إطار/ثانية. نقل تعلم FaceNet، قاعدة بيانات PostgreSQL مع واجهة Tkinter." }, tech: ["OpenCV", "FaceNet", "PostgreSQL", "Tkinter"], metrics: { en: ["97.3% accuracy", "25 FPS"], ar: ["دقة ٩٧.٣٪", "٢٥ إطار/ثانية"] }, github: "https://github.com/Asoomkamel/face_app" },
      { title: { en: "Credit Risk Prediction", ar: "نموذج التنبؤ بالمخاطر الائتمانية" }, desc: { en: "93% accuracy, 94% recall with SMOTE-Tomek + Optuna. Streamlit web app.", ar: "دقة ٩٣٪، استدعاء ٩٤٪ مع SMOTE-Tomek + Optuna. تطبيق ويب Streamlit." }, tech: ["Scikit-learn", "XGBoost", "Optuna", "Streamlit"], metrics: { en: ["93% accuracy", "94% recall"], ar: ["دقة ٩٣٪", "استدعاء ٩٤٪"] }, github: "https://github.com/Asoomkamel/credit-risk-prediction-model" },
      { title: { en: "Diabetes & Fire Prediction", ar: "التنبؤ بالسكري وحرائق الغابات" }, desc: { en: "Diabetes: 92% accuracy. Forest Fire: >98% recall, <200ms inference. Flask deployment.", ar: "السكري: دقة ٩٢٪. حرائق الغابات: استدعاء >٩٨٪، استدلال <٢٠٠ مللي ثانية. نشر Flask." }, tech: ["Scikit-learn", "SVM", "XGBoost", "Flask"], github: "https://github.com/Asoomkamel/forest-fire-prediction" },
    ],
  },
  {
    catKey: "embedded",
    items: [
      { title: { en: "Dual-Axis Solar Tracker", ar: "متتبع شمسي ثنائي المحور" }, desc: { en: "Arduino + ESP8266 WiFi solar tracking with RemoteXY. Custom voltage regulator.", ar: "تتبع شمسي بـ Arduino + ESP8266 WiFi مع RemoteXY. منظم جهد مخصص." }, tech: ["Arduino", "ESP8266", "RemoteXY"], metrics: { en: ["+25-35% energy"], ar: ["+٢٥-٣٥٪ طاقة"] }, github: "https://github.com/Asoomkamel/dual-axis-solar-tracker-arduino-esp8266" },
      { title: { en: "Automated Fuel-Filling System", ar: "نظام تعبئة وقود آلي" }, desc: { en: "RFID auth, PID dispensing, 4 sensors, LabVIEW + IoT interface. -60% manual oversight.", ar: "مصادقة RFID، توزيع PID، ٤ مستشعرات، واجهة LabVIEW + IoT. تقليل الإشراف اليدوي بـ٦٠٪." }, tech: ["Arduino", "LabVIEW", "RFID", "PID", "IoT"], github: "https://github.com/Asoomkamel/Automated-Fuel-Filling-Machine-Unified" },
      { title: { en: "Airport Runway Lighting (6-Zone)", ar: "إضاءة مدرج مطار (٦ مناطق)" }, desc: { en: "PWM dimming with current sensing. Arduino + Siemens TIA Portal PLC + Proteus.", ar: "تعتيم PWM مع استشعار التيار. Arduino + سيمنز TIA Portal PLC + Proteus." }, tech: ["Arduino", "TIA Portal", "PLC", "Proteus"], github: "https://github.com/Asoomkamel/airport-lighting-simulation-arduino-plc" },
      { title: { en: "Automated Production Line", ar: "خط إنتاج آلي" }, desc: { en: "Siemens S7-300 + Factory IO. 6-stage workflow from sorting to distribution.", ar: "سيمنز S7-300 + Factory IO. سير عمل من ٦ مراحل من الفرز إلى التوزيع." }, tech: ["Siemens S7-300", "TIA Portal", "Factory IO"], github: "https://github.com/Asoomkamel/Automated-production-Line-with-Integrated-Warehouse" },
      { title: { en: "8-Bit Digital Computer", ar: "حاسوب رقمي ٨ بت" }, desc: { en: "Custom 8-bit CPU: ISA, hardwired control, Python assembler. Logisim + VHDL.", ar: "وحدة معالجة ٨ بت مخصصة: مجموعة تعليمات، وحدة تحكم سلكية، مجمّع Python. Logisim + VHDL." }, tech: ["Logisim", "VHDL", "Python"], github: "https://github.com/Asoomkamel/-Digital-Computer-Design" },
    ],
  },
  {
    catKey: "fullstack",
    items: [
      { title: { en: "Golden Purity — E-Commerce", ar: "الجودة الذهبية — متجر إلكتروني" }, desc: { en: "Production Arabic RTL e-commerce. 9 payment gateways, Google Maps checkout, admin dashboard, automated emails.", ar: "متجر إلكتروني عربي RTL جاهز للإنتاج. ٩ بوابات دفع، دفع عبر خرائط جوجل، لوحة تحكم إدارية، إشعارات بريد إلكتروني آلية." }, tech: ["Next.js 15", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"], metrics: { en: ["9 payment methods", "Full admin"], ar: ["٩ طرق دفع", "لوحة إدارة كاملة"] }, github: "https://github.com/Asoomkamel/golden-purity" },
      { title: { en: "Hospital Management System", ar: "نظام إدارة المستشفيات" }, desc: { en: "Java hospital system with linked list data structures for doctor/patient/appointment management.", ar: "نظام مستشفى بـ Java مع هياكل بيانات القوائم المرتبطة لإدارة الأطباء والمرضى والمواعيد." }, tech: ["Java", "DSA", "Linked Lists"], github: "https://github.com/Asoomkamel/Hospital-management-system-with-Java-Data-structure-and-Algorithm-main" },
    ],
  },
];

const SKILLS = [
  { name: { en: "Python", ar: "Python" }, level: 95 },
  { name: { en: "ROS 2 / Nav2", ar: "ROS 2 / Nav2" }, level: 90 },
  { name: { en: "ESP32 / Arduino", ar: "ESP32 / Arduino" }, level: 90 },
  { name: { en: "C / C++", ar: "C / C++" }, level: 85 },
  { name: { en: "PyTorch / ML", ar: "PyTorch / ML" }, level: 85 },
  { name: { en: "Docker", ar: "Docker" }, level: 80 },
  { name: { en: "Next.js / React", ar: "Next.js / React" }, level: 80 },
  { name: { en: "TypeScript", ar: "TypeScript" }, level: 75 },
  { name: { en: "PLC / TIA Portal", ar: "PLC / TIA Portal" }, level: 75 },
  { name: { en: "MATLAB / Simulink", ar: "MATLAB / Simulink" }, level: 75 },
];

// ─── Components ───

function SkillBar({ name, level, delay }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(level), delay);
    return () => clearTimeout(t);
  }, [level, delay]);
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{name}</span>
        <span style={{ fontSize: 12, color: "var(--muted)" }}>{level}%</span>
      </div>
      <div style={{ height: 6, borderRadius: 3, background: "var(--bar-bg)" }}>
        <div style={{
          height: "100%", borderRadius: 3,
          background: "linear-gradient(90deg, var(--accent), var(--accent2))",
          width: `${width}%`, transition: "width 1.2s cubic-bezier(0.4,0,0.2,1)",
        }} />
      </div>
    </div>
  );
}

function ProjectCard({ project, lang, viewText, index }) {
  const [open, setOpen] = useState(false);
  const t = (obj) => typeof obj === "string" ? obj : obj[lang];
  const metrics = project.metrics ? (typeof project.metrics === "object" && !Array.isArray(project.metrics) ? project.metrics[lang] : project.metrics) : null;

  return (
    <div onClick={() => setOpen(!open)} style={{
      background: "var(--card)", border: "1px solid var(--border)",
      borderRadius: 12, padding: "18px 20px", cursor: "pointer",
      transition: "all 0.3s", position: "relative", overflow: "hidden",
      animation: `fadeUp 0.5s ease ${index * 0.06}s both`,
      boxShadow: open ? "0 8px 32px rgba(0,0,0,0.12)" : "0 2px 8px rgba(0,0,0,0.04)",
    }}>
      {project.tag && (
        <span style={{
          position: "absolute", top: 12, [lang === "ar" ? "left" : "right"]: 12,
          fontSize: 10, fontWeight: 700, background: "var(--accent)", color: "#fff",
          padding: "2px 8px", borderRadius: 4, letterSpacing: lang === "ar" ? 0 : 1,
        }}>{t(project.tag)}</span>
      )}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
        <h4 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "var(--text)", paddingRight: project.tag && lang === "en" ? 80 : 0, paddingLeft: project.tag && lang === "ar" ? 80 : 0 }}>
          {t(project.title)}
        </h4>
        {open ? <ChevronUp size={14} style={{ color: "var(--muted)", flexShrink: 0 }} /> : <ChevronDown size={14} style={{ color: "var(--muted)", flexShrink: 0 }} />}
      </div>
      <p style={{ margin: "0 0 10px", fontSize: 13, lineHeight: 1.6, color: "var(--muted)" }}>
        {t(project.desc)}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: open ? 12 : 0 }}>
        {project.tech.map((tech, i) => (
          <span key={i} style={{
            fontSize: 11, padding: "2px 8px", borderRadius: 20,
            background: "var(--tag-bg)", color: "var(--accent)", fontWeight: 600,
            border: "1px solid var(--tag-border)",
          }}>{tech}</span>
        ))}
      </div>
      {open && (
        <div style={{ animation: "fadeUp 0.3s ease", marginTop: 8 }}>
          {metrics && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
              {metrics.map((m, i) => (
                <span key={i} style={{
                  display: "inline-flex", alignItems: "center", gap: 4,
                  fontSize: 12, fontWeight: 700, color: "var(--accent2)",
                  background: "var(--metric-bg)", padding: "3px 10px", borderRadius: 6,
                }}>
                  <BarChart3 size={12} strokeWidth={2} /> {m}
                </span>
              ))}
            </div>
          )}
          <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()} style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            fontSize: 13, fontWeight: 600, color: "var(--accent)",
            textDecoration: "none", padding: "6px 14px", borderRadius: 8,
            background: "var(--tag-bg)", border: "1px solid var(--tag-border)",
          }}>
            <Github size={15} strokeWidth={1.8} /> {viewText}
          </a>
        </div>
      )}
    </div>
  );
}

// ─── Main Portfolio ───

export default function Portfolio() {
  const [lang, setLang] = useState("en");
  const [theme, setTheme] = useState("dark");
  const [activeCategory, setActiveCategory] = useState("all");

  const t = i18n[lang];
  const dark = theme === "dark";

  const filteredProjects = activeCategory === "all"
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(c => c.catKey === activeCategory);

  return (
    <div dir={t.dir} style={{
      "--bg": dark ? "#0a0a0f" : "#f8f7f4",
      "--card": dark ? "#16161f" : "#ffffff",
      "--text": dark ? "#e8e6e3" : "#1a1a2e",
      "--muted": dark ? "#8a8a9a" : "#666677",
      "--accent": dark ? "#6c8cff" : "#2e5bff",
      "--accent2": dark ? "#a78bfa" : "#7c3aed",
      "--border": dark ? "#252530" : "#e5e5ea",
      "--bar-bg": dark ? "#252530" : "#e5e5ea",
      "--tag-bg": dark ? "rgba(108,140,255,0.1)" : "rgba(46,91,255,0.06)",
      "--tag-border": dark ? "rgba(108,140,255,0.2)" : "rgba(46,91,255,0.15)",
      "--metric-bg": dark ? "rgba(167,139,250,0.12)" : "rgba(124,58,237,0.08)",
      "--hero-grad": dark
        ? "radial-gradient(ellipse at 30% 0%, rgba(108,140,255,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 100%, rgba(167,139,250,0.1) 0%, transparent 50%)"
        : "radial-gradient(ellipse at 30% 0%, rgba(46,91,255,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 100%, rgba(124,58,237,0.06) 0%, transparent 50%)",
      fontFamily: lang === "ar" ? "'Noto Kufi Arabic', 'Sora', system-ui, sans-serif" : "'Sora', system-ui, sans-serif",
      background: "var(--bg)", color: "var(--text)", minHeight: "100vh",
      transition: "all 0.4s ease",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=Noto+Kufi+Arabic:wght@300;400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideIn { from { opacity:0; transform:translateX(${lang === "ar" ? "30px" : "-30px"}); } to { opacity:1; transform:translateX(0); } }
        @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-8px); } }
        a { color: var(--accent); }
        ::selection { background: var(--accent); color: #fff; }
      `}</style>

      {/* TOP BAR: THEME + LANGUAGE */}
      <div style={{ position: "fixed", top: 12, right: 12, zIndex: 100, display: "flex", gap: 8 }}>
        <button onClick={() => setLang(lang === "en" ? "ar" : "en")} style={{
          height: 36, padding: "0 14px", borderRadius: 18, border: "1px solid var(--border)",
          background: "var(--card)", cursor: "pointer", fontSize: 13, fontWeight: 700,
          color: "var(--accent)", display: "flex", alignItems: "center", gap: 5,
          transition: "all 0.3s", boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          fontFamily: lang === "en" ? "'Noto Kufi Arabic', sans-serif" : "'Sora', sans-serif",
        }}>
          <Languages size={15} strokeWidth={1.8} /> {t.toggleLabel}
        </button>
        <button onClick={() => setTheme(dark ? "light" : "dark")} style={{
          width: 36, height: 36, borderRadius: "50%", border: "1px solid var(--border)",
          background: "var(--card)", cursor: "pointer",
          display: "flex", alignItems: "center", justifyContent: "center",
          transition: "all 0.3s", boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          color: "var(--accent)",
        }}>
          {dark ? <Sun size={16} strokeWidth={1.8} /> : <Moon size={16} strokeWidth={1.8} />}
        </button>
      </div>

      {/* HERO */}
      <div style={{ backgroundImage: "var(--hero-grad)", padding: "60px 24px 50px", textAlign: "center" }}>
        <div style={{
          width: 80, height: 80, borderRadius: "50%", margin: "0 auto 20px",
          background: "linear-gradient(135deg, var(--accent), var(--accent2))",
          display: "flex", alignItems: "center", justifyContent: "center",
          animation: "float 3s ease-in-out infinite",
          boxShadow: `0 8px 30px ${dark ? "rgba(108,140,255,0.3)" : "rgba(46,91,255,0.2)"}`,
          color: "#fff",
        }}>
          <Cpu size={36} strokeWidth={1.5} />
        </div>
        <h1 style={{
          fontSize: 32, fontWeight: 800, letterSpacing: lang === "ar" ? 0 : -1,
          animation: "fadeUp 0.6s ease",
          background: "linear-gradient(135deg, var(--text) 0%, var(--accent) 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
        }}>{t.hero.name}</h1>
        <p style={{ fontSize: 16, color: "var(--muted)", marginTop: 8, fontWeight: 300, animation: "fadeUp 0.6s ease 0.1s both" }}>{t.hero.title}</p>
        <p style={{ fontSize: 13, color: "var(--muted)", marginTop: 6, fontWeight: 400, animation: "fadeUp 0.6s ease 0.2s both", letterSpacing: lang === "ar" ? 0 : 1.5, textTransform: lang === "ar" ? "none" : "uppercase" }}>{t.hero.subtitle}</p>
        <p style={{ fontSize: 12, color: "var(--accent)", marginTop: 10, fontWeight: 600, animation: "fadeUp 0.6s ease 0.25s both" }}>{t.hero.cta}</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24, animation: "fadeUp 0.6s ease 0.3s both", flexWrap: "wrap" }}>
          {[
            { icon: Mail, label: t.links.email, href: "mailto:mutasimalkamil@gmail.com" },
            { icon: Linkedin, label: t.links.linkedin, href: "https://linkedin.com/in/mutasim-al-kamil" },
            { icon: Github, label: t.links.github, href: "https://github.com/Asoomkamel" },
          ].map((link, i) => (
            <a key={i} href={link.href} target="_blank" rel="noopener noreferrer" style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              padding: "8px 18px", borderRadius: 10, fontSize: 13, fontWeight: 600,
              background: "var(--card)", border: "1px solid var(--border)",
              color: "var(--text)", textDecoration: "none", transition: "all 0.2s",
            }}>
              <link.icon size={15} strokeWidth={1.8} /> {link.label}
            </a>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <div style={{ maxWidth: 780, margin: "0 auto", padding: "40px 24px 20px" }}>
        <h2 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: lang === "ar" ? 1 : 3, color: "var(--accent)", fontWeight: 700, marginBottom: 12 }}>{t.about.heading}</h2>
        <p style={{ fontSize: 14, lineHeight: 1.9, color: "var(--muted)" }}>{t.about.text}</p>
      </div>

      {/* SKILLS */}
      <div style={{ maxWidth: 780, margin: "0 auto", padding: "30px 24px" }}>
        <h2 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: lang === "ar" ? 1 : 3, color: "var(--accent)", fontWeight: 700, marginBottom: 20 }}>{t.skills.heading}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 28px" }}>
          {SKILLS.map((s, i) => <SkillBar key={i} name={s.name[lang]} level={s.level} delay={200 + i * 100} />)}
        </div>
      </div>

      {/* JOURNEY */}
      <div style={{ maxWidth: 780, margin: "0 auto", padding: "30px 24px" }}>
        <h2 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: lang === "ar" ? 1 : 3, color: "var(--accent)", fontWeight: 700, marginBottom: 20 }}>{t.journey.heading}</h2>
        <div style={{ position: "relative", paddingLeft: lang === "ar" ? 0 : 36, paddingRight: lang === "ar" ? 36 : 0 }}>
          <div style={{ position: "absolute", [lang === "ar" ? "right" : "left"]: 11, top: 4, bottom: 4, width: 2, background: "var(--border)" }} />
          {t.journey.items.map((item, i) => {
            const JourneyIcon = item.icon;
            return (
              <div key={i} style={{ marginBottom: 22, position: "relative", animation: `slideIn 0.5s ease ${i * 0.1}s both` }}>
                <div style={{
                  position: "absolute", [lang === "ar" ? "right" : "left"]: -32, top: 2,
                  width: 24, height: 24, borderRadius: "50%",
                  border: "2px solid var(--accent)",
                  background: i === 0 ? "var(--accent)" : "var(--bg)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: i === 0 ? "#fff" : "var(--accent)",
                }}>
                  <JourneyIcon size={12} strokeWidth={2} />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, color: "var(--accent)", letterSpacing: 1 }}>{item.year}</span>
                <h4 style={{ fontSize: 14, fontWeight: 700, color: "var(--text)", margin: "2px 0" }}>{item.title}</h4>
                <p style={{ fontSize: 13, color: "var(--muted)" }}>{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* PROJECTS */}
      <div style={{ maxWidth: 780, margin: "0 auto", padding: "30px 24px 20px" }}>
        <h2 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: lang === "ar" ? 1 : 3, color: "var(--accent)", fontWeight: 700, marginBottom: 16 }}>{t.projects.heading}</h2>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
          {[
            { label: t.projects.filterAll, value: "all", icon: Layers },
            ...PROJECTS_DATA.map(c => ({ label: t.categories[c.catKey], value: c.catKey, icon: CAT_ICONS[c.catKey] }))
          ].map(f => {
            const FilterIcon = f.icon;
            return (
              <button key={f.value} onClick={() => setActiveCategory(f.value)} style={{
                padding: "6px 16px", borderRadius: 20, border: "1px solid var(--border)",
                background: activeCategory === f.value ? "var(--accent)" : "var(--card)",
                color: activeCategory === f.value ? "#fff" : "var(--muted)",
                fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "all 0.2s",
                fontFamily: "inherit", display: "inline-flex", alignItems: "center", gap: 5,
              }}>
                <FilterIcon size={13} strokeWidth={1.8} /> {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredProjects.map((cat, ci) => {
        const CatIcon = CAT_ICONS[cat.catKey];
        return (
          <div key={ci} style={{ maxWidth: 780, margin: "0 auto", padding: "0 24px 30px" }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "var(--text)", marginBottom: 14, display: "flex", alignItems: "center", gap: 8 }}>
              <CatIcon size={20} strokeWidth={1.8} style={{ color: "var(--accent)" }} /> {t.categories[cat.catKey]}
            </h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {cat.items.map((p, pi) => <ProjectCard key={pi} project={p} lang={lang} viewText={t.projects.viewGithub} index={pi} />)}
            </div>
          </div>
        );
      })}

      {/* STATS */}
      <div style={{ maxWidth: 780, margin: "20px auto", padding: "30px 24px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {[
          { num: "27", label: t.stats.repos },
          { num: "6", label: t.stats.robots },
          { num: "10+", label: t.stats.models },
          { num: lang === "ar" ? "\u0661" : "1st", label: t.stats.rank },
        ].map((s, i) => {
          const StatIcon = STAT_ICONS[i];
          return (
            <div key={i} style={{
              background: "var(--card)", border: "1px solid var(--border)",
              borderRadius: 12, padding: 20, textAlign: "center", animation: `fadeUp 0.5s ease ${i * 0.1}s both`,
            }}>
              <StatIcon size={20} strokeWidth={1.8} style={{ color: "var(--accent)", margin: "0 auto 8px", display: "block" }} />
              <div style={{
                fontSize: 28, fontWeight: 800,
                background: "linear-gradient(135deg, var(--accent), var(--accent2))",
                WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              }}>{s.num}</div>
              <div style={{ fontSize: 11, color: "var(--muted)", fontWeight: 600, marginTop: 4, textTransform: lang === "ar" ? "none" : "uppercase", letterSpacing: lang === "ar" ? 0 : 1 }}>{s.label}</div>
            </div>
          );
        })}
      </div>

      {/* CERTS */}
      <div style={{ maxWidth: 780, margin: "0 auto", padding: "30px 24px" }}>
        <h2 style={{ fontSize: 13, textTransform: "uppercase", letterSpacing: lang === "ar" ? 1 : 3, color: "var(--accent)", fontWeight: 700, marginBottom: 16 }}>{t.certs.heading}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {t.certs.items.map((c, i) => (
            <div key={i} style={{
              padding: "10px 14px", borderRadius: 8, fontSize: 13,
              background: "var(--card)", border: "1px solid var(--border)",
              color: "var(--muted)", display: "flex", alignItems: "center", gap: 8,
            }}>
              <Award size={15} strokeWidth={1.8} style={{ color: "var(--accent)", flexShrink: 0 }} /> {c}
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <div style={{ textAlign: "center", padding: "40px 24px 30px", borderTop: "1px solid var(--border)", marginTop: 40 }}>
        <p style={{ fontSize: 13, color: "var(--muted)" }}>{t.footer.open}</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 8, opacity: 0.6, flexWrap: "wrap" }}>
          <MapPin size={12} style={{ color: "var(--muted)" }} />
          <span style={{ fontSize: 12, color: "var(--muted)" }}>{lang === "ar" ? "صنعاء، اليمن" : "Sana'a, Yemen"}</span>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>·</span>
          <Mail size={12} style={{ color: "var(--muted)" }} />
          <span style={{ fontSize: 12, color: "var(--muted)" }}>mutasimalkamil@gmail.com</span>
          <span style={{ fontSize: 12, color: "var(--muted)" }}>·</span>
          <Phone size={12} style={{ color: "var(--muted)" }} />
          <span style={{ fontSize: 12, color: "var(--muted)" }}>+967-776-725-574</span>
        </div>
        <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 16 }}>
          {[
            { icon: Github, label: "GitHub", href: "https://github.com/Asoomkamel" },
            { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/mutasim-al-kamil" },
            { icon: Mail, label: lang === "ar" ? "بريد" : "Email", href: "mailto:mutasimalkamil@gmail.com" },
          ].map((link, i) => (
            <a key={i} href={link.href} target="_blank" rel="noopener noreferrer" style={{
              display: "inline-flex", alignItems: "center", gap: 5,
              fontSize: 13, color: "var(--accent)", textDecoration: "none", fontWeight: 600,
            }}>
              <link.icon size={14} strokeWidth={1.8} /> {link.label} <ArrowUpRight size={12} strokeWidth={2} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
