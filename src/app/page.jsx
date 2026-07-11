"use client";

import { useEffect, useId, useMemo, useState } from "react";
import {
  Bot,
  Cpu,
  Brain,
  Globe,
  Mail,
  Sun,
  Moon,
  Languages,
  Award,
  ArrowUpRight,
  GraduationCap,
  Factory,
  Sparkles,
  CircuitBoard,
  ChevronDown,
  ChevronUp,
  MapPin,
  Phone,
  Boxes,
  Trophy,
  BarChart3,
  Layers,
} from "lucide-react";
function GithubIcon({ size = 24, style, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      style={style}
      {...props}
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 24, style, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      style={style}
      {...props}
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.024-3.037-1.85-3.037-1.853 0-2.136 1.447-2.136 2.941v5.665H9.353V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.604 0 4.267 2.371 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 110-4.124 2.062 2.062 0 010 4.124zM7.114 20.452H3.557V9h3.557v11.452z" />
    </svg>
  );
}
const CAT_ICONS = {
  robotics: Bot,
  ai: Brain,
  embedded: CircuitBoard,
  fullstack: Globe,
};

const STAT_ICONS = [Boxes, Bot, Brain, Trophy];

const i18n = {
  en: {
    dir: "ltr",
    lang: "en",
    toggleLabel: "عربي",
    nav: {
      about: "About",
      skills: "Skills",
      journey: "Journey",
      projects: "Projects",
      pubs: "Publications",
      certs: "Certifications",
      contact: "Contact",
    },
    hero: {
      name: "Mutasim Makin alkamil",
      title: "Computer & Control Engineer",
      subtitle: "Robotics · Embedded Systems · AI/ML",
      cta: "Open to Remote & International Roles",
    },
    links: { email: "Email", linkedin: "LinkedIn", github: "GitHub" },
    about: {
      heading: "About",
      text: "Top-ranked Computer & Control Engineering graduate from Sana'a University, ranked 1st in class for four consecutive years with a 90% average. I architect intelligent systems that bridge hardware and software — from custom PCB design and ESP32 real-time firmware, through ROS 2 autonomous navigation stacks, to production ML pipelines and full-stack web applications. My capstone project coordinated a fleet of 6 autonomous robots with SLAM navigation, YOLOv8 perception, and voice-driven human–robot interaction.",
    },
    skills: { heading: "Skills" },
    journey: {
      heading: "Journey",
      items: [
        {
          year: "2026",
          title: "B.Eng. Graduated — 1st in Class",
          desc: "Computer & Control Engineering, Sana'a University (90%)",
          icon: GraduationCap,
        },
        {
          year: "2026",
          title: "MARS Capstone Completed",
          desc: "Multi-Agent Robotic System — Team Lead",
          icon: Bot,
        },
        {
          year: "2025",
          title: "Shamlan Factory Training",
          desc: "Siemens PLC programming on live industrial equipment",
          icon: Factory,
        },
        {
          year: "2024-25",
          title: "AI/ML Projects",
          desc: "RAG chatbots, image captioning, face recognition, credit risk models",
          icon: Brain,
        },
        {
          year: "2023-24",
          title: "Embedded & IoT Projects",
          desc: "Solar tracker, fuel filling system, robotic arm, runway lighting",
          icon: CircuitBoard,
        },
        {
          year: "2020",
          title: "University Started",
          desc: "Began B.Eng. at Sana'a University",
          icon: Sparkles,
        },
      ],
    },
    projects: {
      heading: "Projects",
      filterAll: "All",
      viewGithub: "View on GitHub",
    },
    categories: {
      robotics: "Robotics & Autonomy",
      ai: "AI & Machine Learning",
      embedded: "Embedded & Industrial",
      fullstack: "Full-Stack Development",
    },
    stats: {
      repos: "GitHub Repos",
      robots: "Robots Built",
      models: "ML Models",
      rank: "Class Rank",
    },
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
    pubs: {
      heading: "Publications",
      items: [
        {
          title: "MARS: A Three-Tier ROS 2 Multi-Robot Service System with YOLO-RGB-D Semantic Navigation and Dual ESP32 Embedded Control",
          status: "Manuscript completed; submission to peer-reviewed venue in progress.",
        },
      ],
    },
    footer: {
      open: "Open to remote & international opportunities",
      location: "Sana'a, Yemen",
    },
  },
  ar: {
    dir: "rtl",
    lang: "ar",
    toggleLabel: "EN",
    nav: {
      about: "نبذة",
      skills: "المهارات",
      journey: "المسيرة",
      projects: "المشاريع",
      pubs: "المنشورات",
      certs: "الشهادات",
      contact: "تواصل",
    },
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
        {
          year: "٢٠٢٦",
          title: "تخرج بكالوريوس — الأول على الدفعة",
          desc: "هندسة الحاسوب والتحكم، جامعة صنعاء (٩٠٪)",
          icon: GraduationCap,
        },
        {
          year: "٢٠٢٦",
          title: "إتمام مشروع التخرج MARS",
          desc: "نظام روبوتي متعدد الوكلاء — قائد الفريق",
          icon: Bot,
        },
        {
          year: "٢٠٢٥",
          title: "تدريب في مصنع شملان",
          desc: "برمجة PLC سيمنز على معدات صناعية حقيقية",
          icon: Factory,
        },
        {
          year: "٢٠٢٤-٢٥",
          title: "مشاريع الذكاء الاصطناعي",
          desc: "روبوتات محادثة RAG، توصيف الصور، التعرف على الوجوه، نماذج المخاطر الائتمانية",
          icon: Brain,
        },
        {
          year: "٢٠٢٣-٢٤",
          title: "مشاريع الأنظمة المدمجة وإنترنت الأشياء",
          desc: "متتبع شمسي، نظام تعبئة وقود، ذراع روبوتية، إضاءة مدرج",
          icon: CircuitBoard,
        },
        {
          year: "٢٠٢٠",
          title: "بدء الدراسة الجامعية",
          desc: "التحق ببرنامج بكالوريوس الهندسة في جامعة صنعاء",
          icon: Sparkles,
        },
      ],
    },
    projects: {
      heading: "المشاريع",
      filterAll: "الكل",
      viewGithub: "عرض على جيتهب",
    },
    categories: {
      robotics: "الروبوتات والاستقلالية",
      ai: "الذكاء الاصطناعي وتعلم الآلة",
      embedded: "الأنظمة المدمجة والصناعية",
      fullstack: "تطوير الويب المتكامل",
    },
    stats: {
      repos: "مستودع على جيتهب",
      robots: "روبوتات مبنية",
      models: "نماذج ذكاء اصطناعي",
      rank: "ترتيب الدفعة",
    },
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
    pubs: {
      heading: "المنشورات",
      items: [
        {
          title: "MARS: نظام خدمة روبوتي متعدد ROS 2 ثلاثي الطبقات مع ملاحة دلالية YOLO-RGB-D وتحكم مدمج مزدوج ESP32",
          status: "اكتملت المخطوطة؛ جاري التقديم للمجلات العلمية المحكمة.",
        },
      ],
    },
    footer: {
      open: "متاح للعمل عن بُعد والفرص الدولية",
      location: "صنعاء، اليمن",
    },
  },
};

const PROJECTS_DATA = [
  {
    catKey: "robotics",
    items: [
      {
        title: {
          en: "MARS: Multi-Agent Robotic System",
          ar: "MARS: نظام روبوتي متعدد الوكلاء",
        },
        tag: { en: "CAPSTONE", ar: "مشروع تخرج" },
        desc: {
          en: "AI-driven multi-robot logistics platform for indoor environments. 3-tier architecture: PC fleet manager, RPi5 perception bridge, ESP32 real-time control. SLAM navigation, YOLOv8 perception, voice HRI (Whisper + Gemini), custom PCBs, Gazebo simulation.",
          ar: "منصة لوجستية روبوتية متعددة الوكلاء مدعومة بالذكاء الاصطناعي للبيئات الداخلية. بنية من 3 طبقات: مدير الأسطول على الحاسوب، جسر الإدراك على RPi5، تحكم فوري على ESP32. ملاحة SLAM، كشف YOLOv8، تفاعل صوتي (Whisper + Gemini)، دوائر مطبوعة مخصصة، محاكاة Gazebo.",
        },
        tech: ["ROS 2", "Nav2", "YOLOv8", "Micro-ROS", "ESP32", "FreeRTOS", "Docker", "Gazebo"],
        metrics: {
          en: ["6 robots", "±2cm accuracy", "0 collisions", "30% faster"],
          ar: ["٦ روبوتات", "دقة ±٢سم", "٠ تصادمات", "أسرع بـ٣٠٪"],
        },
        github: "https://github.com/Asoomkamel/MARS-Multi-Agent-Robotic-System",
      },
      {
        title: {
          en: "ESP32 Micro-ROS Mobile Robot",
          ar: "روبوت متنقل ESP32 مع Micro-ROS",
        },
        desc: {
          en: "Differential drive robot with micro-ROS on ESP32. FreeRTOS stepper control, encoder odometry, RFID integration.",
          ar: "روبوت دفع تفاضلي مع micro-ROS على ESP32. تحكم محركات خطوية بـ FreeRTOS، قياس المسافة بالمشفرات، تكامل RFID.",
        },
        tech: ["ESP32", "Micro-ROS", "FreeRTOS", "ROS 2", "C++"],
        github: "https://github.com/Asoomkamel/ESP32-microROS-Mobile-Robot",
      },
      {
        title: {
          en: "ROS2-Pi5-Bridge",
          ar: "جسر ROS2 لـ Raspberry Pi 5",
        },
        desc: {
          en: "Containerised ROS 2 bridge for RPi5 converting Kinect V1 depth to navigation-ready LaserScan.",
          ar: "جسر ROS 2 محوّى لـ RPi5 يحوّل بيانات العمق من Kinect V1 إلى مسح ليزري جاهز للملاحة.",
        },
        tech: ["ROS 2", "RPi5", "Docker", "Kinect V1"],
        github: "https://github.com/Asoomkamel/ROS2-Pi5-Bridge",
      },
      {
        title: {
          en: "Robot Interactive Mode (KAMEL)",
          ar: "وضع التفاعل للروبوت (كامل)",
        },
        desc: {
          en: "Arabic-speaking interactive robot on RPi5 using Gemini AI + Edge-TTS for bilingual voice HRI.",
          ar: "روبوت تفاعلي ناطق بالعربية على RPi5 باستخدام Gemini AI و Edge-TTS للتفاعل الصوتي ثنائي اللغة.",
        },
        tech: ["RPi5", "Gemini API", "Edge-TTS", "Python"],
        github: "https://github.com/Asoomkamel/robot-interactive-mode",
      },
      {
        title: {
          en: "6-DOF Robotic Arm",
          ar: "ذراع روبوتية بـ 6 درجات حرية",
        },
        desc: {
          en: "3D-printed arm with forward/inverse kinematics and Bluetooth smartphone control.",
          ar: "ذراع مطبوعة ثلاثيًا مع حلول الحركية الأمامية/العكسية وتحكم بالبلوتوث عبر الهاتف.",
        },
        tech: ["Arduino", "Bluetooth", "3D Printing", "Python"],
        github: "https://github.com/Asoomkamel/Robotic-Arm-with-Smartphone-Control",
      },
    ],
  },
  {
    catKey: "ai",
    items: [
      {
        title: { en: "Local AI RAG Chatbot", ar: "روبوت محادثة RAG محلي" },
        desc: {
          en: "Privacy-first RAG pipeline with ChromaDB + Ollama (Llama 3.2, DeepSeek-R1). FastAPI backend, Streamlit UI, Docker deployment.",
          ar: "خط أنابيب RAG يركز على الخصوصية مع ChromaDB و Ollama. واجهة FastAPI خلفية، واجهة Streamlit، نشر Docker.",
        },
        tech: ["LangChain", "ChromaDB", "Ollama", "FastAPI", "Streamlit", "Docker"],
        github: "https://github.com/Asoomkamel/-Local-AI-RAG-Chatbot",
      },
      {
        title: { en: "AI Image Captioning", ar: "توصيف الصور بالذكاء الاصطناعي" },
        desc: {
          en: "CNN-RNN with attention mechanism. VGG16 + LSTM achieving BLEU-4 = 0.28 on 10K+ pairs. Flask app.",
          ar: "CNN-RNN مع آلية الانتباه. VGG16 + LSTM بمعدل BLEU-4 = 0.28 على أكثر من 10 آلاف زوج. تطبيق Flask.",
        },
        tech: ["PyTorch", "VGG16", "LSTM", "Flask"],
        metrics: {
          en: ["BLEU-4: 0.28", "35% faster training"],
          ar: ["BLEU-4: 0.28", "تدريب أسرع بـ٣٥٪"],
        },
        github: "https://github.com/Asoomkamel/image-captioning-project-with-pytorch-",
      },
      {
        title: { en: "Face Recognition Attendance", ar: "نظام حضور بالتعرف على الوجوه" },
        desc: {
          en: "97.3% accuracy at 25 FPS real-time. FaceNet transfer learning, PostgreSQL + Tkinter.",
          ar: "دقة ٩٧.٣٪ بمعدل ٢٥ إطار/ثانية. نقل تعلم FaceNet، قاعدة بيانات PostgreSQL مع واجهة Tkinter.",
        },
        tech: ["OpenCV", "FaceNet", "PostgreSQL", "Tkinter"],
        metrics: {
          en: ["97.3% accuracy", "25 FPS"],
          ar: ["دقة ٩٧.٣٪", "٢٥ إطار/ثانية"],
        },
        github: "https://github.com/Asoomkamel/face_app",
      },
      {
        title: { en: "Credit Risk Prediction", ar: "نموذج التنبؤ بالمخاطر الائتمانية" },
        desc: {
          en: "93% accuracy, 94% recall with SMOTE-Tomek + Optuna. Streamlit web app.",
          ar: "دقة ٩٣٪، استدعاء ٩٤٪ مع SMOTE-Tomek + Optuna. تطبيق ويب Streamlit.",
        },
        tech: ["Scikit-learn", "XGBoost", "Optuna", "Streamlit"],
        metrics: {
          en: ["93% accuracy", "94% recall"],
          ar: ["دقة ٩٣٪", "استدعاء ٩٤٪"],
        },
        github: "https://github.com/Asoomkamel/credit-risk-prediction-model",
      },
      {
        title: { en: "Diabetes & Fire Prediction", ar: "التنبؤ بالسكري وحرائق الغابات" },
        desc: {
          en: "Diabetes: 92% accuracy. Forest Fire: >98% recall, <200ms inference. Flask deployment.",
          ar: "السكري: دقة ٩٢٪. حرائق الغابات: استدعاء >٩٨٪، استدلال <٢٠٠ مللي ثانية. نشر Flask.",
        },
        tech: ["Scikit-learn", "SVM", "XGBoost", "Flask"],
        github: "https://github.com/Asoomkamel/forest-fire-prediction",
      },
    ],
  },
  {
    catKey: "embedded",
    items: [
      {
        title: { en: "Dual-Axis Solar Tracker", ar: "متتبع شمسي ثنائي المحور" },
        desc: {
          en: "Arduino + ESP8266 WiFi solar tracking with RemoteXY. Custom voltage regulator.",
          ar: "تتبع شمسي بـ Arduino + ESP8266 WiFi مع RemoteXY. منظم جهد مخصص.",
        },
        tech: ["Arduino", "ESP8266", "RemoteXY"],
        metrics: { en: ["+25-35% energy"], ar: ["+٢٥-٣٥٪ طاقة"] },
        github: "https://github.com/Asoomkamel/dual-axis-solar-tracker-arduino-esp8266",
      },
      {
        title: { en: "Automated Fuel-Filling System", ar: "نظام تعبئة وقود آلي" },
        desc: {
          en: "RFID auth, PID dispensing, 4 sensors, LabVIEW + IoT interface. -60% manual oversight.",
          ar: "مصادقة RFID، توزيع PID، ٤ مستشعرات، واجهة LabVIEW + IoT. تقليل الإشراف اليدوي بـ٦٠٪.",
        },
        tech: ["Arduino", "LabVIEW", "RFID", "PID", "IoT"],
        github: "https://github.com/Asoomkamel/Automated-Fuel-Filling-Machine-Unified",
      },
      {
        title: { en: "Airport Runway Lighting (6-Zone)", ar: "إضاءة مدرج مطار (٦ مناطق)" },
        desc: {
          en: "PWM dimming with current sensing. Arduino + Siemens TIA Portal PLC + Proteus.",
          ar: "تعتيم PWM مع استشعار التيار. Arduino + سيمنز TIA Portal PLC + Proteus.",
        },
        tech: ["Arduino", "TIA Portal", "PLC", "Proteus"],
        github: "https://github.com/Asoomkamel/airport-lighting-simulation-arduino-plc",
      },
      {
        title: { en: "Automated Production Line", ar: "خط إنتاج آلي" },
        desc: {
          en: "Siemens S7-300 + Factory IO. 6-stage workflow from sorting to distribution.",
          ar: "سيمنز S7-300 + Factory IO. سير عمل من ٦ مراحل من الفرز إلى التوزيع.",
        },
        tech: ["Siemens S7-300", "TIA Portal", "Factory IO"],
        github: "https://github.com/Asoomkamel/Automated-production-Line-with-Integrated-Warehouse",
      },
      {
        title: { en: "8-Bit Digital Computer", ar: "حاسوب رقمي ٨ بت" },
        desc: {
          en: "Custom 8-bit CPU: ISA, hardwired control, Python assembler. Logisim + VHDL.",
          ar: "وحدة معالجة ٨ بت مخصصة: مجموعة تعليمات، وحدة تحكم سلكية، مجمّع Python. Logisim + VHDL.",
        },
        tech: ["Logisim", "VHDL", "Python"],
        github: "https://github.com/Asoomkamel/-Digital-Computer-Design",
      },
    ],
  },
  {
    catKey: "fullstack",
    items: [
      {
        title: { en: "Golden Purity — E-Commerce", ar: "الجودة الذهبية — متجر إلكتروني" },
        desc: {
          en: "Production Arabic RTL e-commerce. 9 payment gateways, Google Maps checkout, admin dashboard, automated emails.",
          ar: "متجر إلكتروني عربي RTL جاهز للإنتاج. ٩ بوابات دفع، دفع عبر خرائط جوجل، لوحة تحكم إدارية، إشعارات بريد إلكتروني آلية.",
        },
        tech: ["Next.js 15", "TypeScript", "Supabase", "Tailwind CSS", "Vercel"],
        metrics: { en: ["9 payment methods", "Full admin"], ar: ["٩ طرق دفع", "لوحة إدارة كاملة"] },
        github: "https://github.com/Asoomkamel/golden-purity",
      },
      {
        title: { en: "Hospital Management System", ar: "نظام إدارة المستشفيات" },
        desc: {
          en: "Java hospital system with linked list data structures for doctor/patient/appointment management.",
          ar: "نظام مستشفى بـ Java مع هياكل بيانات القوائم المرتبطة لإدارة الأطباء والمرضى والمواعيد.",
        },
        tech: ["Java", "DSA", "Linked Lists"],
        github: "https://github.com/Asoomkamel/Hospital-management-system-with-Java-Data-structure-and-Algorithm-main",
      },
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

function SkillBar({ name, level, delay }) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setWidth(level), delay);
    return () => window.clearTimeout(timer);
  }, [level, delay]);

  return (
    <div className="skill-item">
      <div className="skill-topline">
        <span className="skill-name">{name}</span>
        <span className="skill-level">{level}%</span>
      </div>
      <div className="skill-track" aria-hidden="true">
        <div className="skill-fill" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

function ProjectCard({ project, lang, viewText, index }) {
  const [open, setOpen] = useState(false);
  const detailsId = useId();
  const tr = (value) => (typeof value === "string" ? value : value[lang]);
  const metrics = project.metrics
    ? Array.isArray(project.metrics)
      ? project.metrics
      : project.metrics[lang]
    : null;

  return (
    <article className={`project-card ${open ? "project-card-open" : ""}`} style={{ animationDelay: `${index * 60}ms` }}>
      {project.tag && <span className="project-tag">{tr(project.tag)}</span>}

      <button
        type="button"
        className="project-toggle"
        aria-expanded={open}
        aria-controls={detailsId}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="project-title">{tr(project.title)}</span>
        {open ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
      </button>

      <p className="project-description">{tr(project.desc)}</p>

      <div className="tech-list" aria-label="Technologies used">
        {project.tech.map((tech) => (
          <span className="tech-tag" key={tech}>
            {tech}
          </span>
        ))}
      </div>

      <div id={detailsId} className="project-details" hidden={!open}>
        {metrics && (
          <div className="metrics-list" aria-label="Project metrics">
            {metrics.map((metric) => (
              <span className="metric-tag" key={metric}>
                <BarChart3 size={12} strokeWidth={2} />
                {metric}
              </span>
            ))}
          </div>
        )}

        <a className="project-link" href={project.github} target="_blank" rel="noopener noreferrer">
          <GithubIcon size={15} strokeWidth={1.8} />
          {viewText}
          <ArrowUpRight size={12} strokeWidth={2} />
        </a>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [lang, setLang] = useState("en");
  const [theme, setTheme] = useState("dark");
  const [prefsLoaded, setPrefsLoaded] = useState(false);

  const t = i18n[lang];
  const dark = theme === "dark";
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    try {
      const savedLang = window.localStorage.getItem("portfolio-lang");
      const savedTheme = window.localStorage.getItem("portfolio-theme");

      if (savedLang === "en" || savedLang === "ar") setLang(savedLang);
      if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
    } catch {
      // Ignore storage errors in restricted browsers.
    } finally {
      setPrefsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (!prefsLoaded) return;
    try {
      window.localStorage.setItem("portfolio-lang", lang);
    } catch {
      // Ignore storage errors in restricted browsers.
    }
  }, [lang, prefsLoaded]);

  useEffect(() => {
    if (!prefsLoaded) return;
    try {
      window.localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Ignore storage errors in restricted browsers.
    }
  }, [theme, prefsLoaded]);

  const filteredProjects = useMemo(() => {
    if (activeCategory === "all") return PROJECTS_DATA;
    return PROJECTS_DATA.filter((category) => category.catKey === activeCategory);
  }, [activeCategory]);

  const navItems = [
    { href: "#about", label: t.nav.about },
    { href: "#skills", label: t.nav.skills },
    { href: "#journey", label: t.nav.journey },
    { href: "#projects", label: t.nav.projects },
    { href: "#pubs", label: t.nav.pubs },
    { href: "#certs", label: t.nav.certs },
    { href: "#contact", label: t.nav.contact },
  ];

  const contactLinks = [
    { icon: Mail, label: t.links.email, href: "mailto:mutasimalkamil@gmail.com", external: false },
    { icon: LinkedinIcon, label: t.links.linkedin, href: "https://linkedin.com/in/mutasim-al-kamil", external: true },
    { icon: GithubIcon, label: t.links.github, href: "https://github.com/Asoomkamel", external: true },
  ];

  return (
    <main
      dir={t.dir}
      lang={t.lang}
      className="portfolio-page"
      style={{
        "--bg": dark ? "#0a0a0f" : "#f8f7f4",
        "--card": dark ? "#16161f" : "#ffffff",
        "--text": dark ? "#e8e6e3" : "#1a1a2e",
        "--muted": dark ? "#9a9aaa" : "#666677",
        "--accent": dark ? "#6c8cff" : "#2e5bff",
        "--accent2": dark ? "#a78bfa" : "#7c3aed",
        "--border": dark ? "#252530" : "#e5e5ea",
        "--bar-bg": dark ? "#252530" : "#e5e5ea",
        "--tag-bg": dark ? "rgba(108,140,255,0.1)" : "rgba(46,91,255,0.06)",
        "--tag-border": dark ? "rgba(108,140,255,0.2)" : "rgba(46,91,255,0.15)",
        "--metric-bg": dark ? "rgba(167,139,250,0.12)" : "rgba(124,58,237,0.08)",
        "--shadow": dark ? "0 16px 50px rgba(0,0,0,0.22)" : "0 16px 50px rgba(28,35,60,0.08)",
        "--hero-grad": dark
          ? "radial-gradient(ellipse at 30% 0%, rgba(108,140,255,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 100%, rgba(167,139,250,0.1) 0%, transparent 50%)"
          : "radial-gradient(ellipse at 30% 0%, rgba(46,91,255,0.08) 0%, transparent 60%), radial-gradient(ellipse at 70% 100%, rgba(124,58,237,0.06) 0%, transparent 50%)",
        "--font-main": lang === "ar" ? "'Noto Kufi Arabic', 'Sora', system-ui, sans-serif" : "'Sora', system-ui, sans-serif",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600;700;800&family=Noto+Kufi+Arabic:wght@300;400;600;700;800&display=swap');

        .portfolio-page {
          min-height: 100vh;
          background: var(--bg);
          color: var(--text);
          font-family: var(--font-main);
          transition: background 0.35s ease, color 0.35s ease;
          scroll-behavior: smooth;
        }

        .portfolio-page * {
          box-sizing: border-box;
        }

        .portfolio-page a {
          color: var(--accent);
        }

        .portfolio-page ::selection {
          background: var(--accent);
          color: #fff;
        }

        .topbar {
          position: fixed;
          top: 12px;
          right: 12px;
          z-index: 100;
          display: flex;
          gap: 8px;
        }

        [dir="rtl"] .topbar {
          right: auto;
          left: 12px;
        }

        .control-button {
          border: 1px solid var(--border);
          background: var(--card);
          color: var(--accent);
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          height: 36px;
          min-width: 36px;
          border-radius: 18px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          padding: 0 14px;
          transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }

        .theme-button {
          width: 36px;
          padding: 0;
        }

        .control-button:hover,
        .control-button:focus-visible,
        .nav-link:hover,
        .nav-link:focus-visible,
        .contact-button:hover,
        .contact-button:focus-visible,
        .project-link:hover,
        .project-link:focus-visible,
        .footer-link:hover,
        .footer-link:focus-visible {
          transform: translateY(-1px);
          border-color: var(--accent);
          outline: none;
        }

        .hero {
          background-image: var(--hero-grad);
          padding: 64px 24px 34px;
          text-align: center;
        }

        .hero-avatar {
          width: 160px;
          height: 160px;
          border-radius: 50%;
          margin: 0 auto 20px;
          background: linear-gradient(135deg, var(--accent), var(--accent2));
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          animation: float 3s ease-in-out infinite;
          box-shadow: 0 8px 30px rgba(108,140,255,0.25);
          overflow: hidden;
          border: 3px solid var(--accent);
        }

        .hero-title {
          margin: 0;
          font-size: clamp(28px, 5vw, 46px);
          font-weight: 800;
          letter-spacing: -1px;
          animation: fadeUp 0.6s ease both;
          background: linear-gradient(135deg, var(--text) 0%, var(--accent) 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        [dir="rtl"] .hero-title {
          letter-spacing: 0;
        }

        .hero-role {
          margin: 8px 0 0;
          font-size: 16px;
          color: var(--muted);
          font-weight: 300;
          animation: fadeUp 0.6s ease 0.1s both;
        }

        .hero-subtitle {
          margin: 6px 0 0;
          font-size: 13px;
          color: var(--muted);
          font-weight: 400;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          animation: fadeUp 0.6s ease 0.2s both;
        }

        [dir="rtl"] .hero-subtitle {
          letter-spacing: 0;
          text-transform: none;
        }

        .hero-cta {
          margin: 10px 0 0;
          color: var(--accent);
          font-size: 12px;
          font-weight: 700;
          animation: fadeUp 0.6s ease 0.25s both;
        }

        .contact-buttons {
          display: flex;
          gap: 12px;
          justify-content: center;
          margin-top: 24px;
          flex-wrap: wrap;
          animation: fadeUp 0.6s ease 0.3s both;
        }

        .contact-button,
        .project-link,
        .footer-link {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          text-decoration: none;
          font-weight: 700;
          transition: transform 0.2s ease, border-color 0.2s ease, background 0.2s ease;
        }

        .contact-button {
          padding: 8px 18px;
          border-radius: 10px;
          font-size: 13px;
          background: var(--card);
          border: 1px solid var(--border);
          color: var(--text) !important;
        }

        .portfolio-nav {
          position: sticky;
          top: 0;
          z-index: 50;
          display: flex;
          justify-content: center;
          gap: 6px;
          padding: 10px 14px;
          background: color-mix(in srgb, var(--bg) 88%, transparent);
          border-block: 1px solid var(--border);
          backdrop-filter: blur(16px);
          overflow-x: auto;
          scrollbar-width: none;
        }

        .portfolio-nav::-webkit-scrollbar {
          display: none;
        }

        .nav-link {
          color: var(--muted) !important;
          text-decoration: none;
          white-space: nowrap;
          font-size: 12px;
          font-weight: 700;
          border: 1px solid transparent;
          border-radius: 999px;
          padding: 7px 12px;
          transition: color 0.2s ease, background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
        }

        .nav-link:hover,
        .nav-link:focus-visible {
          color: var(--accent) !important;
          background: var(--tag-bg);
        }

        .section {
          max-width: 780px;
          margin: 0 auto;
          padding: 34px 24px;
          scroll-margin-top: 70px;
        }

        .section-tight {
          padding-bottom: 14px;
        }

        .section-heading {
          margin: 0 0 18px;
          font-size: 13px;
          text-transform: uppercase;
          letter-spacing: 3px;
          color: var(--accent);
          font-weight: 800;
        }

        [dir="rtl"] .section-heading {
          letter-spacing: 1px;
        }

        .about-text {
          margin: 0;
          font-size: 14px;
          line-height: 1.9;
          color: var(--muted);
        }

        .skills-grid,
        .project-grid,
        .pubs-grid,
        .cert-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px 28px;
        }

        .skill-item {
          margin-bottom: 4px;
        }

        .skill-topline {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 6px;
        }

        .skill-name {
          font-size: 13px;
          font-weight: 700;
          color: var(--text);
        }

        .skill-level {
          font-size: 12px;
          color: var(--muted);
        }

        .skill-track {
          height: 6px;
          border-radius: 999px;
          background: var(--bar-bg);
          overflow: hidden;
        }

        .skill-fill {
          height: 100%;
          border-radius: 999px;
          background: linear-gradient(90deg, var(--accent), var(--accent2));
          transition: width 1.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .timeline {
          position: relative;
          padding-inline-start: 36px;
        }

        .timeline::before {
          content: "";
          position: absolute;
          inset-block: 4px;
          inset-inline-start: 11px;
          width: 2px;
          background: var(--border);
        }

        .timeline-item {
          position: relative;
          margin-bottom: 22px;
          animation: slideIn 0.5s ease both;
        }

        .timeline-icon {
          position: absolute;
          inset-inline-start: -36px;
          top: 2px;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          border: 2px solid var(--accent);
          background: var(--bg);
          color: var(--accent);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .timeline-item:first-child .timeline-icon {
          background: var(--accent);
          color: #fff;
        }

        .timeline-year {
          font-size: 11px;
          font-weight: 800;
          color: var(--accent);
          letter-spacing: 1px;
        }

        .timeline-title {
          margin: 3px 0 3px;
          font-size: 14px;
          font-weight: 800;
          color: var(--text);
        }

        .timeline-desc {
          margin: 0;
          font-size: 13px;
          color: var(--muted);
          line-height: 1.6;
        }

        .filter-row {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 20px;
        }

        .filter-button {
          padding: 7px 16px;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: var(--card);
          color: var(--muted);
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease, border-color 0.2s ease;
          font-family: inherit;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .filter-button:hover,
        .filter-button:focus-visible {
          transform: translateY(-1px);
          border-color: var(--accent);
          outline: none;
        }

        .filter-button-active {
          background: var(--accent);
          color: #fff;
          border-color: var(--accent);
        }

        .category-section {
          max-width: 780px;
          margin: 0 auto;
          padding: 0 24px 30px;
        }

        .category-heading {
          margin: 0 0 14px;
          font-size: 16px;
          font-weight: 800;
          color: var(--text);
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .category-heading svg {
          color: var(--accent);
          flex-shrink: 0;
        }

        .project-card {
          position: relative;
          overflow: hidden;
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 18px 20px;
          animation: fadeUp 0.5s ease both;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
        }

        .project-card:hover,
        .project-card-open {
          transform: translateY(-2px);
          border-color: color-mix(in srgb, var(--accent) 45%, var(--border));
          box-shadow: var(--shadow);
        }

        .project-tag {
          position: absolute;
          top: 12px;
          inset-inline-end: 12px;
          font-size: 10px;
          font-weight: 800;
          background: var(--accent);
          color: #fff;
          padding: 3px 8px;
          border-radius: 6px;
          letter-spacing: 1px;
        }

        [dir="rtl"] .project-tag {
          letter-spacing: 0;
        }

        .project-toggle {
          width: 100%;
          border: 0;
          background: transparent;
          color: var(--text);
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 12px;
          padding: 0;
          margin: 0 0 8px;
          cursor: pointer;
          text-align: inherit;
          font-family: inherit;
        }

        .project-toggle:focus-visible {
          outline: 2px solid var(--accent);
          outline-offset: 4px;
          border-radius: 8px;
        }

        .project-title {
          display: block;
          font-size: 15px;
          font-weight: 800;
          line-height: 1.35;
          padding-inline-end: 78px;
        }

        .project-card:not(:has(.project-tag)) .project-title {
          padding-inline-end: 0;
        }

        .project-description {
          margin: 0 0 12px;
          font-size: 13px;
          line-height: 1.65;
          color: var(--muted);
        }

        .tech-list,
        .metrics-list {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .tech-tag {
          font-size: 11px;
          padding: 3px 8px;
          border-radius: 999px;
          background: var(--tag-bg);
          color: var(--accent);
          font-weight: 700;
          border: 1px solid var(--tag-border);
        }

        .project-details {
          animation: fadeUp 0.25s ease both;
          margin-top: 12px;
        }

        .metric-tag {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          font-size: 12px;
          font-weight: 800;
          color: var(--accent2);
          background: var(--metric-bg);
          padding: 4px 10px;
          border-radius: 8px;
        }

        .project-link {
          margin-top: 12px;
          font-size: 13px;
          color: var(--accent) !important;
          padding: 7px 14px;
          border-radius: 10px;
          background: var(--tag-bg);
          border: 1px solid var(--tag-border);
        }

        .stats-grid {
          max-width: 780px;
          margin: 20px auto;
          padding: 30px 24px;
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 16px;
        }

        .stat-card {
          background: var(--card);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 20px;
          text-align: center;
          animation: fadeUp 0.5s ease both;
        }

        .stat-icon {
          color: var(--accent);
          margin: 0 auto 8px;
          display: block;
        }

        .stat-number {
          font-size: 28px;
          font-weight: 800;
          background: linear-gradient(135deg, var(--accent), var(--accent2));
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .stat-label {
          font-size: 11px;
          color: var(--muted);
          font-weight: 800;
          margin-top: 4px;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        [dir="rtl"] .stat-label {
          text-transform: none;
          letter-spacing: 0;
        }

        .pub-card,
        .cert-card {
          padding: 11px 14px;
          border-radius: 10px;
          font-size: 13px;
          background: var(--card);
          border: 1px solid var(--border);
          color: var(--muted);
          display: flex;
          align-items: center;
          gap: 9px;
          line-height: 1.55;
        }

        .pub-card {
          flex-direction: column;
          align-items: flex-start;
          gap: 4px;
        }

        .pub-status {
          font-size: 11px;
          opacity: 0.8;
          font-style: italic;
        }

        .cert-card svg {
          color: var(--accent);
          flex-shrink: 0;
        }

        .footer {
          text-align: center;
          padding: 40px 24px 30px;
          border-top: 1px solid var(--border);
          margin-top: 40px;
          scroll-margin-top: 70px;
        }

        .footer-open {
          margin: 0;
          font-size: 13px;
          color: var(--muted);
        }

        .footer-contact-line {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 7px;
          margin-top: 10px;
          opacity: 0.72;
          flex-wrap: wrap;
          color: var(--muted);
        }

        .footer-contact-line span {
          font-size: 12px;
        }

        .footer-links {
          display: flex;
          gap: 16px;
          justify-content: center;
          margin-top: 16px;
          flex-wrap: wrap;
        }

        .footer-link {
          font-size: 13px;
          color: var(--accent) !important;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-24px); }
          to { opacity: 1; transform: translateX(0); }
        }

        [dir="rtl"] .timeline-item {
          animation-name: slideInRtl;
        }

        @keyframes slideInRtl {
          from { opacity: 0; transform: translateX(24px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @media (max-width: 760px) {
          .topbar {
            top: 10px;
            right: 10px;
          }

          [dir="rtl"] .topbar {
            right: auto;
            left: 10px;
          }

          .hero {
            padding: 74px 18px 28px;
          }

          .portfolio-nav {
            justify-content: flex-start;
          }

          .section,
          .category-section {
            padding-inline: 18px;
          }

          .skills-grid,
          .project-grid,
          .pubs-grid,
          .cert-grid {
            grid-template-columns: 1fr;
          }

          .stats-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            padding-inline: 18px;
          }

          .project-title {
            padding-inline-end: 70px;
          }
        }

        @media (max-width: 460px) {
          .control-button {
            height: 34px;
            min-width: 34px;
            padding-inline: 11px;
          }

          .theme-button {
            width: 34px;
          }

          .hero-avatar {
            width: 72px;
            height: 72px;
          }

          .contact-button {
            width: 100%;
            justify-content: center;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .project-card {
            padding: 16px;
          }

          .project-title {
            padding-inline-end: 0;
          }

          .project-tag {
            position: static;
            display: inline-flex;
            width: fit-content;
            margin-bottom: 10px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .portfolio-page *,
          .portfolio-page *::before,
          .portfolio-page *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <div className="topbar" aria-label="Portfolio controls">
        <button
          type="button"
          className="control-button"
          aria-label={lang === "en" ? "Switch language to Arabic" : "Switch language to English"}
          onClick={() => setLang((current) => (current === "en" ? "ar" : "en"))}
        >
          <Languages size={15} strokeWidth={1.8} />
          {t.toggleLabel}
        </button>

        <button
          type="button"
          className="control-button theme-button"
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
        >
          {dark ? <Sun size={16} strokeWidth={1.8} /> : <Moon size={16} strokeWidth={1.8} />}
        </button>
      </div>

      <header className="hero">
        <div className="hero-avatar" aria-hidden="true">
          <img 
            src="/profile.jpg" 
            alt={t.hero.name} 
            style={{ 
              width: '100%', 
              height: '100%', 
              borderRadius: '50%', 
              objectFit: 'cover' 
            }} 
          />
        </div>
        <h1 className="hero-title">{t.hero.name}</h1>
        <p className="hero-role">{t.hero.title}</p>
        <p className="hero-subtitle">{t.hero.subtitle}</p>
        <p className="hero-cta">{t.hero.cta}</p>

        <div className="contact-buttons">
          {contactLinks.map((link) => {
            const LinkIcon = link.icon;
            return (
              <a
                key={link.href}
                className="contact-button"
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
              >
                <LinkIcon size={15} strokeWidth={1.8} />
                {link.label}
              </a>
            );
          })}
        </div>
      </header>

      <nav className="portfolio-nav" aria-label="Portfolio sections">
        {navItems.map((item) => (
          <a className="nav-link" href={item.href} key={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <section id="about" className="section section-tight">
        <h2 className="section-heading">{t.about.heading}</h2>
        <p className="about-text">{t.about.text}</p>
      </section>

      <section id="skills" className="section">
        <h2 className="section-heading">{t.skills.heading}</h2>
        <div className="skills-grid">
          {SKILLS.map((skill, index) => (
            <SkillBar key={skill.name.en} name={skill.name[lang]} level={skill.level} delay={200 + index * 90} />
          ))}
        </div>
      </section>

      <section id="journey" className="section">
        <h2 className="section-heading">{t.journey.heading}</h2>
        <div className="timeline">
          {t.journey.items.map((item, index) => {
            const JourneyIcon = item.icon;
            return (
              <article className="timeline-item" style={{ animationDelay: `${index * 90}ms` }} key={`${item.year}-${item.title}`}>
                <div className="timeline-icon" aria-hidden="true">
                  <JourneyIcon size={12} strokeWidth={2} />
                </div>
                <span className="timeline-year">{item.year}</span>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-desc">{item.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="projects" className="section section-tight">
        <h2 className="section-heading">{t.projects.heading}</h2>
        <div className="filter-row" role="list" aria-label="Project categories">
          {[
            { label: t.projects.filterAll, value: "all", icon: Layers },
            ...PROJECTS_DATA.map((category) => ({
              label: t.categories[category.catKey],
              value: category.catKey,
              icon: CAT_ICONS[category.catKey],
            })),
          ].map((filter) => {
            const FilterIcon = filter.icon;
            const selected = activeCategory === filter.value;
            return (
              <button
                type="button"
                className={`filter-button ${selected ? "filter-button-active" : ""}`}
                aria-pressed={selected}
                key={filter.value}
                onClick={() => setActiveCategory(filter.value)}
              >
                <FilterIcon size={13} strokeWidth={1.8} />
                {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      {filteredProjects.map((category) => {
        const CategoryIcon = CAT_ICONS[category.catKey];
        return (
          <section className="category-section" key={category.catKey} aria-label={t.categories[category.catKey]}>
            <h3 className="category-heading">
              <CategoryIcon size={20} strokeWidth={1.8} aria-hidden="true" />
              {t.categories[category.catKey]}
            </h3>
            <div className="project-grid">
              {category.items.map((project, index) => (
                <ProjectCard
                  key={project.github}
                  project={project}
                  lang={lang}
                  viewText={t.projects.viewGithub}
                  index={index}
                />
              ))}
            </div>
          </section>
        );
      })}

      <section className="stats-grid" aria-label="Portfolio statistics">
        {[
          { num: "27", label: t.stats.repos },
          { num: "6", label: t.stats.robots },
          { num: "10+", label: t.stats.models },
          { num: lang === "ar" ? "١" : "1st", label: t.stats.rank },
        ].map((stat, index) => {
          const StatIcon = STAT_ICONS[index];
          return (
            <article className="stat-card" style={{ animationDelay: `${index * 90}ms` }} key={stat.label}>
              <StatIcon className="stat-icon" size={20} strokeWidth={1.8} aria-hidden="true" />
              <div className="stat-number">{stat.num}</div>
              <div className="stat-label">{stat.label}</div>
            </article>
          );
        })}
      </section>

      <section id="pubs" className="section">
        <h2 className="section-heading">{t.pubs.heading}</h2>
        <div className="pubs-grid">
          {t.pubs.items.map((pub) => (
            <div className="pub-card" key={pub.title}>
              <div style={{ display: 'flex', gap: '9px', alignItems: 'center' }}>
                <Award size={15} strokeWidth={1.8} aria-hidden="true" />
                <span style={{ fontWeight: 700, color: 'var(--text)' }}>{pub.title}</span>
              </div>
              <p className="pub-status">{pub.status}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="certs" className="section">
        <h2 className="section-heading">{t.certs.heading}</h2>
        <div className="cert-grid">
          {t.certs.items.map((cert) => (
            <div className="cert-card" key={cert}>
              <Award size={15} strokeWidth={1.8} aria-hidden="true" />
              <span>{cert}</span>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="footer">
        <p className="footer-open">{t.footer.open}</p>
        <div className="footer-contact-line">
          <MapPin size={12} aria-hidden="true" />
          <span>{t.footer.location}</span>
          <span aria-hidden="true">·</span>
          <Mail size={12} aria-hidden="true" />
          <span>mutasimalkamil@gmail.com</span>
          <span aria-hidden="true">·</span>
          <Phone size={12} aria-hidden="true" />
          <span>+967-776-725-574</span>
        </div>

        <div className="footer-links">
          {contactLinks.map((link) => {
            const LinkIcon = link.icon;
            return (
              <a
                key={link.href}
                className="footer-link"
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
              >
                <LinkIcon size={14} strokeWidth={1.8} />
                {link.label}
                {link.external && <ArrowUpRight size={12} strokeWidth={2} />}
              </a>
            );
          })}
        </div>
      </footer>
    </main>
  );
}
