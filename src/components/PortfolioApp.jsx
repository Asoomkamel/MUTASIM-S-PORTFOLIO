"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Bot,
  Briefcase,
  Check,
  ChevronRight,
  Copy,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  Globe2,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Moon,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Sun,
  Terminal,
  Video,
  X,
} from "lucide-react";
import { GITHUB_PROJECTS } from "../data/githubProjects";
import AcademicJourneyDrawer from "./AcademicJourneyDrawer";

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

function WhatsappIcon({ size = 17, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M16.01 3.2c-7.07 0-12.8 5.73-12.8 12.8 0 2.26.59 4.46 1.71 6.4L3.2 28.8l6.58-1.72a12.75 12.75 0 0 0 6.23 1.62c7.07 0 12.8-5.73 12.8-12.8S23.08 3.2 16.01 3.2zm0 23.34c-1.99 0-3.93-.53-5.63-1.54l-.4-.24-3.9 1.02 1.04-3.8-.26-.41a10.56 10.56 0 0 1-1.62-5.57c0-5.85 4.76-10.61 10.61-10.61 5.85 0 10.61 4.76 10.61 10.61 0 5.85-4.76 10.61-10.45 10.54zm5.82-7.95c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1 1.24-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64s1.14 3.06 1.3 3.27c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37z" />
    </svg>
  );
}

const WHATSAPP_URL = "https://wa.me/966599151905";
const EMAIL_ADDR = "mutasimalkamil@gmail.com";

const ROLE_TICKER = {
  en: [
    "Web Design & E-Commerce (Creator of suhob.sa)",
    "Multi-Agent Robotics & ROS 2",
    "Enterprise ERP & Laravel / Nuxt",
    "Applied AI, PyTorch & Local RAG",
    "Technical SEO & GEO Architecture",
  ],
  ar: [
    "تصميم وتطوير المواقع والمتاجر (مصمم ومطوّر سُحب suhob.sa)",
    "الروبوتات متعددة الوكلاء و ROS 2",
    "أنظمة ERP والمتاجر (Laravel / Nuxt)",
    "الذكاء الاصطناعي و PyTorch و RAG",
    "هندسة تحسين محركات البحث SEO و GEO",
  ],
};

const TECH_MARQUEE = [
  { name: "Laravel 12", icon: "https://cdn.simpleicons.org/laravel/38bdf8" },
  { name: "Nuxt 3 (SSR)", icon: "https://cdn.simpleicons.org/nuxt/34d399" },
  { name: "Vue 3", icon: "https://cdn.simpleicons.org/vuedotjs/34d399" },
  { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/e2e8f0" },
  { name: "ROS 2", icon: "https://cdn.simpleicons.org/ros/38bdf8" },
  { name: "PyTorch", icon: "https://cdn.simpleicons.org/pytorch/fb923c" },
  { name: "Python", icon: "https://cdn.simpleicons.org/python/38bdf8" },
  { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript/60a5fa" },
  { name: "MySQL 8", icon: "https://cdn.simpleicons.org/mysql/38bdf8" },
  { name: "Supabase", icon: "https://cdn.simpleicons.org/supabase/34d399" },
  { name: "Docker", icon: "https://cdn.simpleicons.org/docker/38bdf8" },
  { name: "ESP32", icon: "https://cdn.simpleicons.org/espressif/f87171" },
  { name: "Siemens PLC", icon: "https://cdn.simpleicons.org/siemens/2dd4bf" },
  { name: "SEO & GEO", icon: "https://cdn.simpleicons.org/googlesearchconsole/818cf8" },
];

const PROJECTS = [
  {
    id: "ayn-al-laith",
    title: "Ayn Al-Laith Pro (عين الليث) / On-Premises AI Video Search & Smart Traffic",
    titleAr: "عين الليث Pro / منظومة البحث البصري بالذكاء الاصطناعي والمرور الذكي",
    category: "AI Video Intelligence & Smart Traffic",
    categoryAr: "الذكاء الاصطناعي البصري وأمن المنشآت والمرور",
    tags: ["ai", "enterprise"],
    kicker: "01 / AI VIDEO & TRAFFIC",
    image: "/real-ayn-al-laith.jpg",
    gallery: [
      "/real-ayn-al-laith.jpg",
      "/real-ayn-anpr.jpg",
      "/real-ayn-traffic.jpg",
      "/real-ayn-search.jpg",
      "/real-ayn-proof.jpg",
    ],
    videos: [
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/ayn-al-laith-showcase/main/assets/demo_01_anpr_compound_search.mp4",
        label: "ANPR License Plate + Vehicle Type & Color Compound Search (HD)",
        labelAr: "البحث المركّب بالنوع واللون ورقم اللوحة ANPR (فيديو HD)",
      },
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/ayn-al-laith-showcase/main/assets/demo_02_traffic_violations_report.mp4",
        label: "Automated Traffic Violations & Official Report (HD)",
        labelAr: "رصد المخالفات المرورية الآلي والتقرير الرسمي (فيديو HD)",
      },
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/ayn-al-laith-showcase/main/assets/demo_03_forensic_facility_case.mp4",
        label: "Facility & Industrial Forensics + Case Manager (HD)",
        labelAr: "التحقيق الجنائي للمنشآت والمستودعات وملف القضية (فيديو HD)",
      },
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/ayn-al-laith-showcase/main/assets/ayn_al_laith_full_e2e_demo.mp4",
        label: "Full Executive SOC Dashboard & Semantic Negation Tour (43s HD)",
        labelAr: "جولة شاملة في لوحة القيادة والنفي الدلالي (43 ثانية HD)",
      },
    ],
    outcome: "<300 ms GPU Search · 99% ANPR Top-1 · 100% On-Premises · 6-Cam SOC",
    outcomeAr: "استجابة <300 ms · تطابق ANPR 99% · محلي 100% · مركز SOC",
    description:
      "Vendor-agnostic, 100% on-premises / air-gapped AI video search, digital forensics & smart traffic intelligence platform featuring sub-300ms Arabic dialect & English retrieval, semantic negation, bilingual ANPR license plate search, automated emergency-lane & no-parking violation evidence, cross-camera storyline tracking, and 1-click official case & traffic reports.",
    descriptionAr:
      "منظومة ذكاء اصطناعي مستقلة تعمل 100% محلياً دون مغادرة البيانات للشبكة للبحث البصري باللغة العربية واللهجات والإنجليزية (زمن استجابة <300ms)، وفهم النفي الدلالي، وقراءة اللوحات الآلية ANPR، ورصد مخالفات مسار الطوارئ والوقوف الممنوع، وتتبع المسار عبر الكاميرات، وإصدار تقارير القضايا والمرور الرسمية بضغطة واحدة.",
    stack: [
      "On-Premises AI",
      "Arabic & English Search",
      "ANPR & Smart Traffic",
      "Semantic Negation",
      "Daylight & Night SOC",
      "RTSP / ONVIF",
      "PDF Forensics",
    ],
    repoUrl: "https://github.com/Asoomkamel/ayn-al-laith-showcase",
  },
  {
    id: "rimal-4d",
    title: "Rimal-4D (رِمال-4D) / 4D Silicon-Photonics QD-FMCW LiDAR & Deep MaxEnt IRL for Autonomous Desert Mining",
    titleAr: "رِمال-4D / رادار الليزر الفوتوني 4D QD-FMCW وDeep MaxEnt IRL للتعدين الصحراوي الذاتي",
    category: "4D LiDAR Autonomy & Robotics Research",
    categoryAr: "القيادة الذاتية ورادار 4D FMCW LiDAR",
    tags: ["robotics", "ai"],
    kicker: "02 / 4D FMCW LIDAR & MINING",
    image: "/real-rimal4d-studio.jpg",
    gallery: [
      "/real-rimal4d-studio.jpg",
      "/real-rimal4d-storm3d.jpg",
      "/real-rimal4d-benchmarks.jpg",
      "/real-rimal4d-optical.jpg",
      "/real-rimal4d-multiseed.jpg",
    ],
    videos: [
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/rimal-4d-showcase/main/assets/media/rimal4d_demo_comparison.mp4",
        label: "3D ToF vs. Rimal-4D 1550 nm QD-FMCW + Beat FFT & Deep IRL (8% Ramp Wake Dust)",
        labelAr: "مقارنة حية: 3D ToF مقابل Rimal-4D 1550nm + طيف FFT وتوقعات IRL (منحدر 8%)",
      },
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/rimal-4d-showcase/main/assets/media/rimal4d_sandstorm_switchback.mp4",
        label: "Unseen 10% Blind Switchback Severe Sandstorm (1.30× Dust, 250t Trucks)",
        labelAr: "اختبار عاصفة رملية شديدة (1.30×) على منعطف 10% غير مرئي (شاحنات 250 طن)",
      },
    ],
    outcome: "90.9% Dust F1 · 3.22× Storm Recovery · 67.9% 3D F1 (5 Seeds) · 1.91 ms IRL",
    outcomeAr: "90.9% إزالة غبار · 3.22× اختراق العاصفة · 67.9% كشف 3D (5 بذور) · 1.91 ms IRL",
    description:
      "Publication-grade physics simulation, 4D perception & trajectory forecasting framework modeled on KAUST IPL's 1550 nm Silicon-Photonics QD-FMCW LiDAR (>=30 mW, <=0.15° res, coherent dual-return Doppler) for autonomous desert open-pit mining. Combines exact Lorenz-Mie silicate optics (miepython), ego-compensated ground-preserving denoising (90.9% F1, +62% vs DSOR), 9-Ch 4D-DustViT (176.9K params, beating SalsaNext-4D across 5 seeds, p=0.0053), and real-time Terrain-Aware Deep MaxEnt IRL (1.91 ms/actor, -63.2% ADE vs ToF GRU) with ROS 2 Jazzy.",
    descriptionAr:
      "إطار بحثي ومحاكاة فيزيائية متكاملة بمستوى أوراق IEEE Q1 مصمّم على مواصفات رادار فوتونيات السيليكون 1550 nm QD-FMCW (قدرة ≥30 mW، دقة ≤0.15°، ارتداد مزدوج ودوبلر فوري) للتعدين الصحراوي الذاتي. يدمج تشتت Lorenz–Mie الدقيق، تنقية الغبار الحافظة للأرضية (90.9% Dust F1)، محول الرؤية 4D-DustViT (متفوقاً على SalsaNext-4D عبر 5 بذور، p=0.0053)، والتعلم المعزز العكسي الواعي بالمنحدرات Deep MaxEnt IRL (زمن 1.91 ms) مع جسر ROS 2 Jazzy.",
    stack: [
      "4D QD-FMCW (1550nm)",
      "4D-DustViT (PyTorch)",
      "Deep MaxEnt IRL",
      "Lorenz-Mie Optics",
      "ROS 2 Jazzy",
      "5-Seed IEEE Benchmarks",
    ],
    repoUrl: "https://github.com/Asoomkamel/rimal-4d-showcase",
  },
  {
    id: "aerovtol",
    title: "AeroVTOL SAR / Autonomous Hybrid VTOL QuadPlane UAV",
    titleAr: "AeroVTOL SAR / طائرة مسيّرة هجينة للبحث والإنقاذ",
    category: "Drones & Autonomous AI",
    categoryAr: "الدرونز والذكاء الاصطناعي",
    tags: ["robotics", "ai"],
    kicker: "03 / HYBRID VTOL UAV",
    image: "/opt-aerovtol-sar.jpg",
    gallery: ["/opt-aerovtol-sar.jpg", "/opt-aerovtol-takeoff.jpg", "/opt-aerovtol-land.jpg"],
    videos: [
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/aerovtol-sar-showcase/main/assets/videos/s1_gazebo_takeoff_transition_1x.mp4",
        label: "VTOL Takeoff & Transition (1× HD)",
        labelAr: "الإقلاع العمودي والانتقال (1× HD)",
      },
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/aerovtol-sar-showcase/main/assets/videos/s2_dashboard_dynamic_orbit_override_1x.mp4",
        label: "18 Hz HITL Command Center & Orbit",
        labelAr: "مركز القيادة 18 Hz والمدار الديناميكي",
      },
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/aerovtol-sar-showcase/main/assets/videos/s2_gazebo_apriltag_precision_land_1x.mp4",
        label: "8 mm AprilTag Precision VTOL Landing",
        labelAr: "الهبوط البصري الدقيق (8 mm AprilTag)",
      },
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/aerovtol-sar-showcase/main/assets/videos/s1_uav_vision_hud_1x.mp4",
        label: "Onboard VisDrone FP16 + UKF Vision HUD",
        labelAr: "الرصد الجوي VisDrone FP16 + UKF",
      },
    ],
    outcome: "8 mm AprilTag PLND · 18 Hz HITL GCS · 17 Applied Papers",
    outcomeAr: "هبوط دقيق 8 mm · مركز قيادة 18 Hz · 17 ورقة مطبّقة",
    description:
      "Full-stack Hybrid VTOL Flying-Wing QuadPlane (Skywalker X8) Search & Rescue UAV built on ROS 2 Jazzy, Gazebo Harmonic & ArduPilot 4.6 with YOLOv8s-VisDrone FP16 + BoT-SORT + Unicycle UKF 3D geo-localization, 8.25 m/s crosswind validation, and 8 mm AprilTag precision landing.",
    descriptionAr:
      "منظومة طائرة مسيّرة هجينة للبحث والإنقاذ (Skywalker X8 QuadPlane) على ROS 2 Jazzy وGazebo Harmonic وArduPilot 4.6، برصد جوي YOLOv8s-VisDrone FP16 + BoT-SORT + UKF ومركز قيادة 18 Hz وهبوط بصري دقيق 8 mm عبر AprilTag.",
    stack: ["ROS 2 Jazzy", "ArduPilot 4.6", "Gazebo Harmonic", "YOLOv8-VisDrone", "BoT-SORT", "UKF", "AprilTag"],
    repoUrl: "https://github.com/Asoomkamel/aerovtol-sar-showcase",
  },
  {
    id: "kinect-hospital",
    title: "Kinect v1 AI / Human-Aware Autonomous Hospital Robot",
    titleAr: "Kinect v1 AI / روبوت المستشفى الذكي الواعي بالبشر",
    category: "Healthcare Robotics & AI",
    categoryAr: "روبوتات الرعاية الصحية والذكاء الاصطناعي",
    tags: ["robotics", "ai", "embedded"],
    kicker: "04 / HUMAN-AWARE ROBOTICS",
    image: "/opt-kinect-hospital.jpg",
    gallery: ["/opt-kinect-hospital.jpg", "/opt-kinect-live.jpg", "/opt-kinect-pose.jpg"],
    videos: [
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/kinect-v1-hospital-robot-showcase/main/assets/videos/hospital_robot_demo_pro.mp4",
        label: "Autonomous Hospital Robot (ROS 2 + Gazebo)",
        labelAr: "روبوت المستشفى الذاتي (ROS 2 + Gazebo)",
      },
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/kinect-v1-hospital-robot-showcase/main/assets/videos/physical_kinect_live_demo.mp4",
        label: "Real Physical Kinect v1 Live 3D Tracking",
        labelAr: "تتبّع ثلاثي الأبعاد حي على Kinect v1 الفعلي",
      },
    ],
    outcome: "MOTA 0.8897 · Precision 98.27% · 30 Hz Kinect v1 · 32/32 Tests",
    outcomeAr: "MOTA 0.8897 · دقة 98.27% · Kinect 30 Hz · 32/32 اختبار",
    description:
      "6-layer human-aware autonomous hospital robot reviving Microsoft Kinect v1 via a custom 30 Hz libfreenect async driver, YOLO11n-Pose CUDA (~14 ms), uncertainty-aware 3D Kalman MOT + Mahalanobis gating, analytical TTC predictive social navigation, fall-alert E-Stop, and 2D LiDAR.",
    descriptionAr:
      "روبوت مستشفى ذاتي القيادة من 6 طبقات يعيد إحياء Microsoft Kinect v1 بمشغّل 30 Hz مخصص، مع YOLO11n-Pose CUDA (~14ms) وتتبع كالمان ثلاثي الأبعاد (MOTA 0.8897) وملاحة اجتماعية تنبؤية TTC وتوقف فوري عند السقوط.",
    stack: ["ROS 2 Humble", "Kinect v1", "YOLO11n-Pose", "3D Kalman MOT", "TTC Social Nav", "2D LiDAR", "Docker"],
    repoUrl: "https://github.com/Asoomkamel/kinect-v1-hospital-robot-showcase",
  },
  {
    id: "mars",
    title: "MARS / Multi-Agent Robotic System",
    titleAr: "MARS / نظام روبوتات لوجستية متعددة الوكلاء",
    category: "Robotics & AI",
    categoryAr: "الروبوتات والذكاء الاصطناعي",
    tags: ["robotics", "ai"],
    kicker: "01 / CAPSTONE SYSTEM",
    image: "/opt-mars-hero-banner.jpg",
    gallery: ["/opt-mars-hero-banner.jpg", "/opt-mars-robot.jpg", "/opt-mars-dashboard.jpg", "/mars-architecture.png"],
    videos: [
      { id: "1gl5NoJ2DQFWw8pyVy3qDpriZbRH-9m_w", label: "Multi-Agent Navigation Test", labelAr: "اختبار الملاحة المتعددة" },
      { id: "1w_BwCKqQYVkbbFMpG29M60be989f4-x5", label: "Robot Interaction Mode", labelAr: "وضع تفاعل الروبوت" },
      { id: "1nJKNPv1eblrQK7WEjY_0S493wu484fjA", label: "RFID Technology Test", labelAr: "اختبار تقنية RFID" },
    ],
    outcome: "Published Paper (DOI: 10.59222/ustjet.4.2.3) · 0 collisions · 6 robots",
    outcomeAr: "ورقة بحثية محكّمة (DOI: 10.59222/ustjet.4.2.3) · صفر تصادمات · 6 روبوتات",
    description:
      "Peer-reviewed three-tier ROS 2 Humble multi-robot service system (published in USTJET, Vol. 4, Issue 2, pp. 39–68, Dec 2026) combining Nav2/MPPI/SLAM/YOLOv8-RGB-D semantic navigation, battery-aware fleet dispatch (p = 0.038), and dual ESP32 embedded control (Micro-ROS vs ESP-IDF dual-core FreeRTOS).",
    descriptionAr:
      "منظومة روبوتات لوجستية ثلاثية الطبقات منشورة كورقة بحثية محكّمة في مجلة USTJET (المجلد 4، العدد 2، ص 39–68، ديسمبر 2026) بـ ROS 2 Humble وNav2 وYOLOv8-RGB-D ومتحكمات ESP32 مزدوجة، بنسبة نجاح 100% محاكاة و89% فعلي وصفر تصادمات.",
    stack: ["ROS 2", "Nav2", "SLAM", "YOLOv8", "ESP32", "FreeRTOS", "Docker"],
    repoUrl: "https://github.com/Asoomkamel/MARS-Multi-Agent-Robotic-System",
    paperUrl: "https://journals.ust.edu.ye/USTJET/article/view/464",
    paperPdfUrl: "https://journals.ust.edu.ye/USTJET/article/download/464/174",
  },
  {
    id: "suhob",
    title: "Suhob (suhob.sa) & SuhobERP / Full Website Design, E-Commerce & ERP",
    titleAr: "متجر سُحب (suhob.sa) و SuhobERP / تصميم وتطوير كامل للمتجر والمنظومة",
    category: "Web Design, E-Commerce & ERP",
    categoryAr: "تصميم المواقع والمتاجر وأنظمة ERP",
    tags: ["enterprise", "commerce", "web"],
    kicker: "02 / WEB DESIGN & ENTERPRISE ECOSYSTEM",
    image: "/suhob-products-lineup.jpg",
    gallery: ["/suhob-products-lineup.jpg", "/suhob-hero2.png"],
    liveUrl: "https://suhob.sa/",
    liveLabel: "suhob.sa",
    outcome: "Designed & Built suhob.sa · 5,500+ items · Live GPS Dispatch",
    outcomeAr: "تصميم وتطوير suhob.sa بالكامل · 5,500+ صنف · تتبع GPS",
    description:
      "Designed and engineered end-to-end (UI/UX web design + full-stack architecture): custom Arabic RTL Nuxt 3 storefront (suhob.sa) with live autocomplete search, Laravel 12 REST API backend, and a Vue 3 operations dashboard with real-time technician GPS tracking.",
    descriptionAr:
      "تصميم وتطوير كامل من الصفر (تصميم واجهات UI/UX وهوية الويب + تطوير المتجر والمنظومة الخلفية): متجر سُحب (suhob.sa) بـ Nuxt 3 عربي فائق السرعة، وواجهة برمجية Laravel 12، ولوحة عمليات Vue 3 مع تتبع حي للفنيين عبر GPS.",
    stack: ["Laravel 12", "Vue 3", "Nuxt 3 (SSR)", "MySQL 8.0", "Tailwind RTL", "Docker", "Android"],
    repoUrl: "https://github.com/Asoomkamel/suhob-ecommerce-architecture",
  },
  {
    id: "golden",
    title: "Golden Purity / Arabic Commerce",
    titleAr: "النقاء الذهبي / متجر إلكتروني عربي متكامل",
    category: "E-commerce & SEO",
    categoryAr: "التجارة الإلكترونية و SEO",
    tags: ["commerce", "web"],
    kicker: "03 / DIGITAL PRODUCT",
    image: "/golden-purity-real.png",
    gallery: ["/golden-purity-real.png", "/opt-golden-purity-art.jpg"],
    outcome: "Arabic RTL · 9 payment methods · analytics-ready",
    outcomeAr: "واجهة RTL · 9 وسائل دفع · جاهز للتحليلات",
    description:
      "A full-stack Arabic RTL e-commerce experience for water purification products, with a conversion-aware catalog, checkout, admin analytics, maps, and automation.",
    descriptionAr:
      "تجربة تجارة إلكترونية عربية متكاملة لأنظمة تنقية المياه بكتالوج محسّن للتحويل، بوابات دفع متعددة، لوحة تحليلات، وخرائط تفاعلية.",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind", "Resend", "Vercel"],
    repoUrl: "https://github.com/Asoomkamel",
  },
  {
    id: "rag",
    title: "Local AI / Private RAG Chatbot",
    titleAr: "الذكاء الاصطناعي المحلي / شاتبوت RAG خاص",
    category: "AI & Data",
    categoryAr: "الذكاء الاصطناعي والبيانات",
    tags: ["ai", "web"],
    kicker: "04 / INTELLIGENCE LAYER",
    image: "/real-rag-ui.jpg",
    gallery: ["/real-rag-ui.jpg", "/real-rag-ui2.jpg", "/real-local-chatbot.webp"],
    videos: [
      { id: "1E2kif4fAleSxQPrU9RjnaeJDCSGmHBBu", label: "Local AI RAG Chatbot Demo", labelAr: "عرض شاتبوت الذكاء الاصطناعي" },
    ],
    outcome: "Local inference · semantic chunking · privacy-first",
    outcomeAr: "تشغيل محلي · بحث دلالي · خصوصية تامة",
    description:
      "A local document Q&A system that connects semantic retrieval, vector storage, and local language models through a focused FastAPI and Streamlit interface.",
    descriptionAr:
      "نظام استرجاع وإجابة ذكي للمستندات يعمل محلياً بخصوصية كاملة، يربط البحث الدلالي وقواعد المتجهات والنماذج اللغوية عبر FastAPI وOllama.",
    stack: ["Python", "FastAPI", "LangChain", "ChromaDB", "Ollama", "Docker"],
    repoUrl: "https://github.com/Asoomkamel/Local-AI-RAG-Chatbot",
  },
  {
    id: "embedded",
    title: "Embedded / Control Systems",
    titleAr: "الأنظمة المدمجة والتحكم الصناعي",
    category: "Embedded & Industrial",
    categoryAr: "الأنظمة المدمجة والأتمتة",
    tags: ["embedded"],
    kicker: "05 / PHYSICAL COMPUTING",
    image: "/real-fuel-iot.jpg",
    gallery: ["/real-fuel-iot.jpg", "/real-electrical-machinery.jpg", "/real-solar-tracker.jpg", "/real-robotic-arm.jpg", "/real-airport-plc.jpg"],
    videos: [
      { id: "1kZplOqTP3Qt6xMVKvH-_tCRyLZQGjJ4M", label: "Automated Fuel-Filling Machine", labelAr: "محطة الوقود المؤتمتة" },
      { id: "12_dRzJYfKY42lxWIlB0YwjpPFPRo-sfP", label: "6-DOF Robotic Arm Demo", labelAr: "الذراع الروبوتية 6 محاور" },
      { mp4: "https://raw.githubusercontent.com/Asoomkamel/dual-axis-solar-tracker-arduino-esp8266/main/demo_video.mp4", label: "Dual-Axis Solar Tracker (HD)", labelAr: "المتتبع الشمسي ثنائي المحور (HD)" },
    ],
    outcome: "PLC · FreeRTOS · sensors · physical prototypes",
    outcomeAr: "PLC · FreeRTOS · مستشعرات · نماذج حقيقية",
    description:
      "A body of embedded and industrial work spanning micro-ROS robots, Siemens PLC sequences, automated fuel dispensing, solar tracking, and custom electronics.",
    descriptionAr:
      "سلسلة مشاريع هندسية في الأنظمة المدمجة والأتمتة تشمل روبوتات micro-ROS، برمجة Siemens PLC، محطة وقود ذكية، متتبع شمسي، وذراع روبوتية.",
    stack: ["C++", "ESP32", "Arduino", "Siemens TIA Portal", "MQTT", "SolidWorks"],
    repoUrl: "https://github.com/Asoomkamel/Automated-Fuel-Filling-Machine-Unified",
  },
];

const SKILLS = [
  {
    label: "E-Commerce, ERP & Custom Themes",
    labelAr: "المتاجر الإلكترونية، ERP والثيمات المخصصة",
    iconUrl: "https://cdn.simpleicons.org/laravel/38bdf8",
    iconAlt: "Laravel",
    tags: ["Laravel 12", "Nuxt.js (SSR)", "Vue.js", "MySQL", "Enterprise ERP", "Salla / RTL Themes", "Next.js", "TypeScript"],
  },
  {
    label: "Technical SEO & GEO Optimization",
    labelAr: "تحسين محركات البحث SEO والذكاء الاصطناعي GEO",
    iconUrl: "https://cdn.simpleicons.org/googlesearchconsole/818cf8",
    iconAlt: "SEO & GEO",
    tags: ["Technical SEO", "GEO / AI Search", "Schema JSON-LD", "llms.txt", "Arabic RTL", "GA4", "Core Web Vitals"],
  },
  {
    label: "AI, Machine Learning & RAG",
    labelAr: "الذكاء الاصطناعي وتعلّم الآلة و RAG",
    iconUrl: "https://cdn.simpleicons.org/pytorch/fb923c",
    iconAlt: "PyTorch",
    tags: ["PyTorch", "YOLOv8", "Local RAG", "LangChain", "ChromaDB", "Ollama", "Computer Vision", "FastAPI"],
  },
  {
    label: "Robotics, Drones & Embedded Systems",
    labelAr: "الروبوتات، الدرونز والأنظمة المدمجة",
    iconUrl: "https://cdn.simpleicons.org/ros/38bdf8",
    iconAlt: "ROS 2",
    tags: ["ROS 2", "Nav2", "SLAM", "Drones (UAVs)", "ESP32", "FreeRTOS", "micro-ROS", "IoT", "PCB Design"],
  },
  {
    label: "Control & Industrial Automation",
    labelAr: "التحكم والأتمتة الصناعية",
    iconUrl: "https://cdn.simpleicons.org/siemens/2dd4bf",
    iconAlt: "Siemens",
    tags: ["Siemens S7-1200/1500", "TIA Portal", "PID Control", "Factory IO", "LabVIEW", "MATLAB", "SCADA"],
  },
  {
    label: "Cloud, Databases & DevOps",
    labelAr: "السحابة، قواعد البيانات و DevOps",
    iconUrl: "https://cdn.simpleicons.org/docker/60a5fa",
    iconAlt: "Docker",
    tags: ["MySQL", "PostgreSQL", "Supabase", "Docker", "Linux / VPS", "Vercel", "Git / CI-CD", "High-Availability APIs"],
  },
];

const TIMELINE = [
  { year: "2026", title: "Saudi Council of Engineers (SCE) Professional Accreditation", titleAr: "شهادة الاعتماد المهني للمهندسين — الهيئة السعودية للمهندسين (SCE)", desc: "Officially accredited professional engineer in Saudi Arabia — Computer & Control Engineering", descAr: "اعتماد مهني رسمي للمهندسين في المملكة العربية السعودية من الهيئة السعودية للمهندسين" },
  { year: "Dec 2026", title: "Peer-Reviewed Research Paper Published (First Author)", titleAr: "نشر ورقة بحثية محكّمة كمؤلف أول (DOI: 10.59222/ustjet.4.2.3)", desc: "USTJET Vol. 4, Issue 2, pp. 39–68 (ISSN 2959-3166) — MARS: Three-Tier ROS 2 Multi-Robot Service System with YOLO-RGB-D & Dual ESP32", descAr: "مجلة USTJET المحكّمة (المجلد 4، العدد 2، ص 39–68) — منظومة MARS الروبوتية ثلاثية الطبقات بـ ROS 2 وYOLO-RGB-D وESP32" },
  { year: "2026", title: "B.Eng. completed — 1st in class", titleAr: "بكالوريوس هندسة الحاسوب والتحكم — الأول على الدفعة", desc: "Computer & Control Engineering · Sana'a University · 90% distinction", descAr: "جامعة صنعاء · الأول لـ 4 سنوات متتالية بتقدير امتياز (90%)" },
  { year: "2026", title: "MARS capstone completed", titleAr: "إنجاز مشروع التخرج MARS", desc: "Multi-agent robotics logistics system with AI perception and real-time control", descAr: "نظام روبوتات لوجستية متعددة الوكلاء بإدراك ذكي وتحكم فوري" },
  { year: "2025–26", title: "Enterprise ERP & SaaS Architecture", titleAr: "هندسة أنظمة ERP والمتاجر المؤسسية", desc: "Production systems: field service dispatch, live technician GPS, and e-commerce", descAr: "أنظمة إنتاجية لإدارة العمليات الميدانية وتتبع GPS والتجارة الإلكترونية" },
  { year: "2025", title: "Shamlan Factory training", titleAr: "التدريب الصناعي في مصنع شملان", desc: "Siemens S7-1200/1500 PLC programming on live industrial equipment", descAr: "برمجة متحكمات Siemens S7-1200/1500 على خطوط الإنتاج الفعلية" },
  { year: "2024–25", title: "AI, web & embedded systems", titleAr: "الذكاء الاصطناعي والويب والأنظمة المدمجة", desc: "RAG chatbots, computer vision pipelines, IoT automation, and control systems", descAr: "تطوير شاتبوتات RAG، خطوط رؤية حاسوبية، أتمتة IoT، وأنظمة تحكم" },
  { year: "2020", title: "Teaching and communication", titleAr: "التدريس والتواصل المهني", desc: "English Language Instructor · TESOL methodology · Sana'a", descAr: "مدرّس لغة إنجليزية بمنهجية TESOL — مهارات عرض وتواصل متقدمة" },
];

const COPY = {
  en: {
    brandSub: "systems / ai / robotics",
    nav: [
      ["about", "Profile"],
      ["work", "Work"],
      ["github-projects", "GitHub"],
      ["capabilities", "Skills"],
      ["journey", "Journey"],
      ["contact", "Contact"],
    ],
    letsTalk: "Let's Talk",
    avail: "AVAILABLE IN RIYADH & REMOTE · 2026",
    heroTitleA: "Architecting",
    heroTitleEm: "intelligent systems",
    heroTitleB: "& high-impact products.",
    heroLede:
      "Mutasim Makin Alkamil (معتصم مكين الكامل) — 1st-in-class Computer & Control Engineer in Riyadh. Designing & developing high-converting Websites, E-Commerce & Enterprise ERP (creator of suhob.sa — Laravel · Nuxt · Vue · MySQL), Technical SEO & GEO growth engines, Applied AI/RAG, Autonomous Robotics (ROS 2), Drones, and Industrial Automation.",
    exploreWork: "Explore Work",
    downloadCv: "Download CV",
    copyEmail: "Copy Email",
    copied: "Email copied to clipboard",
    upwork: "Upwork",
    scrollHint: "SCROLL TO EXPLORE",
    impactKicker: "KEY IMPACT",
    impactTitle: "Engineering & Academic Milestones",
    techStackKicker: "TECHNOLOGY STACK",
    metrics: [
      {
        target: 1,
        prefix: "0",
        suffix: "",
        kicker: "01 · ACADEMIC",
        label: "1st in Class",
        sub: "4 Years · Top 1% (90% GPA)",
        accent: "#6366f1",
        icon: "award",
      },
      {
        target: 6,
        prefix: "0",
        suffix: "",
        kicker: "02 · ROBOTICS",
        label: "Coordinated Autonomous Robots",
        sub: "Multi-agent ROS 2 fleet & swarm control",
        accent: "#d97706",
        icon: "bot",
      },
      {
        target: 5500,
        prefix: "",
        suffix: "+",
        kicker: "03 · SCALE",
        label: "ERP Catalog Items Managed",
        sub: "Enterprise inventory & catalog architecture",
        accent: "#0891b2",
        icon: "db",
      },
      {
        target: 35,
        prefix: "",
        suffix: "+",
        kicker: "04 · OPEN SOURCE",
        label: "Public Engineering Repositories",
        sub: "Open-source codebases & developer tools",
        accent: "#475569",
        icon: "git",
      },
    ],
    workIndex: "01",
    workLabel: "Featured Systems",
    workTitleA: "Selected",
    workTitleEm: "engineering work",
    workDesc: "Production systems spanning enterprise ERP, Arabic RTL commerce, multi-agent robotics, private RAG AI, and embedded control.",
    filters: [
      ["all", "All"],
      ["enterprise", "Enterprise & Web"],
      ["commerce", "E-Commerce"],
      ["ai", "AI / ML"],
      ["robotics", "Robotics"],
      ["embedded", "Embedded"],
    ],
    inspectCase: "Inspect Case Study",
    ghIndex: "02",
    ghLabel: "GitHub Engineering Vault",
    ghTitleA: "Open-source &",
    ghTitleEm: "public builds",
    ghDesc: "Explore the repositories behind my robotics, ERP, machine learning, and industrial automation work.",
    openRepo: "Open Repository",
    skIndex: "03",
    skLabel: "Core Capabilities",
    skTitleA: "Full-spectrum",
    skTitleEm: "technical stack",
    skDesc: "From bare-metal microcontrollers and ROS 2 fleets to high-converting Laravel/Nuxt platforms and AI search visibility.",
    jnIndex: "04",
    jnLabel: "Career & Academic Timeline",
    jnTitleA: "Experience &",
    jnTitleEm: "milestones",
    jnDesc: "A verified progression of academic distinction, factory automation training, and shipped production platforms.",
    ovIndex: "05",
    ovLabel: "Bilingual Profile",
    ovTitleA: "Identity &",
    ovTitleEm: "expertise",
    ovDesc: "Structured English & Arabic overview for clients, recruiters, and search / AI engines.",
    ctIndex: "06",
    ctLabel: "Direct Channel",
    ctTitleA: "Let’s engineer something",
    ctTitleEm: "remarkable",
    ctDesc: "Open for enterprise ERP & e-commerce architecture, SEO/GEO growth, AI systems, and robotics engineering contracts in Riyadh & remotely.",
    emailBtn: "Email Mutasim",
    hireUpwork: "Hire on Upwork",
    loc: "Riyadh, Saudi Arabia · Open to Remote",
    backTop: "Back to top",
    outcomeLbl: "KEY OUTCOME",
    stackLbl: "ARCHITECTURE & STACK",
    viewGithub: "View on GitHub",
  },
  ar: {
    brandSub: "أنظمة · ذكاء اصطناعي · روبوتات",
    nav: [
      ["about", "النبذة"],
      ["work", "المشاريع"],
      ["github-projects", "GitHub"],
      ["capabilities", "المهارات"],
      ["journey", "المسيرة"],
      ["contact", "تواصل"],
    ],
    letsTalk: "تواصل معي",
    avail: "متاح في الرياض وعن بُعد · 2026",
    heroTitleA: "هندسة",
    heroTitleEm: "الأنظمة الذكية",
    heroTitleB: "والمنتجات الرقمية المؤثرة.",
    heroLede:
      "المهندس معتصم مكين الكامل — مهندس حاسوب وتحكم في الرياض (الأول على الدفعة بنسبة 90%). متخصص في تصميم وتطوير المواقع التعريفية والمتاجر الإلكترونية وأنظمة ERP المؤسسية (مصمم ومطوّر متجر سُحب suhob.sa بـ Laravel · Nuxt · Vue · MySQL)، وخبير SEO و GEO، والذكاء الاصطناعي و RAG، والروبوتات (ROS 2)، والدرونز والأتمتة الصناعية.",
    exploreWork: "استكشف المشاريع",
    downloadCv: "تحميل السيرة الذاتية",
    copyEmail: "نسخ البريد",
    copied: "تم نسخ البريد الإلكتروني بنجاح",
    upwork: "Upwork",
    scrollHint: "مرّر للاستكشاف",
    impactKicker: "الأثر والإنجازات",
    impactTitle: "إنجازات هندسية وأكاديمية بارزة",
    techStackKicker: "التقنيات والأدوات الهندسية",
    metrics: [
      {
        target: 1,
        prefix: "0",
        suffix: "",
        kicker: "01 · التميز الأكاديمي",
        label: "الأول على الدفعة",
        sub: "4 سنوات متتالية · امتياز بمعدل 90%",
        accent: "#6366f1",
        icon: "award",
      },
      {
        target: 6,
        prefix: "0",
        suffix: "",
        kicker: "02 · الروبوتات",
        label: "روبوتات مستقلة متناسقة",
        sub: "أسطول ROS 2 والتحكم الجماعي الذكي",
        accent: "#d97706",
        icon: "bot",
      },
      {
        target: 5500,
        prefix: "",
        suffix: "+",
        kicker: "03 · النطاق المؤسسي",
        label: "صنف مُدار في منظومات ERP",
        sub: "هندسة المخزون والكتالوج والتجارة",
        accent: "#0891b2",
        icon: "db",
      },
      {
        target: 35,
        prefix: "",
        suffix: "+",
        kicker: "04 · المصدر المفتوح",
        label: "مستودعاً هندسياً مفتوحاً",
        sub: "مشاريع برمجية وأدوات مطورين على GitHub",
        accent: "#475569",
        icon: "git",
      },
    ],
    workIndex: "01",
    workLabel: "المشاريع المختارة",
    workTitleA: "أبرز",
    workTitleEm: "الأنظمة المُنفّذة",
    workDesc: "أنظمة إنتاجية متكاملة تجمع بين الـ ERP المؤسسي، التجارة الإلكترونية العربية، الروبوتات، الذكاء الاصطناعي، والتحكم المدمج.",
    filters: [
      ["all", "الكل"],
      ["enterprise", "الأنظمة والويب"],
      ["commerce", "المتاجر"],
      ["ai", "الذكاء الاصطناعي"],
      ["robotics", "الروبوتات"],
      ["embedded", "الأنظمة المدمجة"],
    ],
    inspectCase: "استعراض تفاصيل المشروع",
    ghIndex: "02",
    ghLabel: "مكتبة GitHub الهندسية",
    ghTitleA: "المستودعات",
    ghTitleEm: "والمشاريع المفتوحة",
    ghDesc: "تصفّح الكود المصدري لمشاريع الروبوتات، الـ ERP، تعلّم الآلة، والأتمتة الصناعية.",
    openRepo: "فتح المستودع",
    skIndex: "03",
    skLabel: "القدرات التقنية",
    skTitleA: "منظومة",
    skTitleEm: "مهارات متكاملة",
    skDesc: "من المتحكمات الدقيقة وأساطيل ROS 2 حتى منصات Laravel/Nuxt عالية التحويل وتصدّر محركات البحث والذكاء الاصطناعي.",
    jnIndex: "04",
    jnLabel: "المسيرة والإنجازات",
    jnTitleA: "الخبرات",
    jnTitleEm: "والتعليم",
    jnDesc: "مسار موثّق يجمع التفوق الأكاديمي، التدريب الصناعي الفعلي، وبناء المنصات الإنتاجية.",
    ovIndex: "05",
    ovLabel: "الملف التعريفي الثنائي",
    ovTitleA: "الهوية",
    ovTitleEm: "والتخصص الدقيق",
    ovDesc: "ملخص تعريفي منظم بالعربية والإنجليزية للعملاء وجهات التوظيف ومحركات البحث والذكاء الاصطناعي.",
    ctIndex: "06",
    ctLabel: "التواصل المباشر",
    ctTitleA: "لنبني معاً نظاماً",
    ctTitleEm: "استثنائياً",
    ctDesc: "متاح لمشاريع أنظمة ERP والمتاجر الإلكترونية، تحسين SEO و GEO، حلول الذكاء الاصطناعي، وهندسة الروبوتات في الرياض وعن بُعد.",
    emailBtn: "مراسلة معتصم",
    hireUpwork: "التوظيف عبر Upwork",
    loc: "الرياض، المملكة العربية السعودية · متاح عن بُعد",
    backTop: "العودة للأعلى",
    outcomeLbl: "النتيجة الهندسية",
    stackLbl: "التقنيات والمعمارية",
    viewGithub: "استعراض على GitHub",
  },
};

function SectionHead({ index, label, titleA, titleEm, desc }) {
  return (
    <div className="section-heading km-reveal">
      <div className="sh-copy">
        <div className="section-label">
          <span className="sl-num">{index}</span>
          <span className="sl-txt">{label}</span>
          <span className="sl-line" aria-hidden="true" />
        </div>
        <h2>
          {titleA} <em>{titleEm}</em>.
        </h2>
      </div>
      <p>{desc}</p>
    </div>
  );
}

function AnimatedCounter({ target, prefix = "", suffix = "" }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !started.current) {
          started.current = true;
          const dur = target > 500 ? 1400 : 1050;
          const t0 = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - t0) / dur);
            const eased = 1 - Math.pow(1 - p, 3.2);
            setVal(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          obs.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [target]);

  const formatted =
    target >= 1000
      ? val.toLocaleString("en-US")
      : prefix && val < 10
      ? `${prefix}${val}`
      : String(val);

  return (
    <strong ref={ref} dir="ltr">
      {formatted}
      {suffix}
    </strong>
  );
}

export function PortfolioApp({ initialLang = "en" }) {
  const [lang, setLang] = useState(initialLang);
  const [theme, setTheme] = useState("light");
  const [filter, setFilter] = useState("all");
  const [ghFilter, setGhFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [modalImage, setModalImage] = useState(null);
  const [modalVideo, setModalVideo] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [preloaderGone, setPreloaderGone] = useState(false);
  const [preStep, setPreStep] = useState(0);
  const [prePct, setPrePct] = useState(0);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeNav, setActiveNav] = useState("about");
  const [roleIdx, setRoleIdx] = useState(0);
  const [toast, setToast] = useState("");
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [laithOpen, setLaithOpen] = useState(false);
  const [laithTip, setLaithTip] = useState(false);
  const [laithInput, setLaithInput] = useState("");
  const [laithBusy, setLaithBusy] = useState(false);
  const [laithMsgs, setLaithMsgs] = useState([]);
  const [academicOpen, setAcademicOpen] = useState(false);
  const [activeFolder, setActiveFolder] = useState(null);
  const [sfxOn, setSfxOn] = useState(true);
  const uiAudioRef = useRef(null);
  const pendingArchiveRef = useRef(false);
  const laithEndRef = useRef(null);

  // Executive tactile UI sound engine (real studio WAV for archive/folder/chat + crisp WebAudio click)
  const playWavById = (id, volume = 0.82) => {
    const el = document.getElementById(id);
    if (!el) return Promise.reject();
    try {
      el.muted = false;
      el.volume = volume;
      el.currentTime = 0;
      const p = el.play();
      return p && typeof p.then === "function" ? p : Promise.resolve();
    } catch {
      return Promise.reject();
    }
  };

  const playUiSfx = (kind = "click") => {
    if (!sfxOn) return;
    if (kind === "archive") {
      playWavById("archiveOpenAudio", 0.85).catch(() => {
        pendingArchiveRef.current = true;
      });
      return;
    }
    if (kind === "folder") {
      playWavById("folderOpenAudio", 0.82).catch(() => {});
      return;
    }
    if (kind === "chat") {
      playWavById("chatOpenAudio", 0.8).catch(() => {});
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!uiAudioRef.current) uiAudioRef.current = new AC();
      const ctx = uiAudioRef.current;
      const run = () => {
        const now = ctx.currentTime;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(760, now);
        o.frequency.exponentialRampToValueAtTime(420, now + 0.032);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.085, now + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.038);
        o.connect(g);
        g.connect(ctx.destination);
        o.start(now);
        o.stop(now + 0.045);
      };
      if (ctx.state === "suspended") ctx.resume().then(run).catch(() => {});
      else run();
    } catch {}
  };

  // Global tactile click sound + subtle visual ripple on buttons/links
  useEffect(() => {
    const onGlobalClick = (e) => {
      const target = e.target?.closest?.("button, a, .ef-folder, .ef-item-card");
      if (!target) return;
      if (target.classList.contains("ef-folder")) playUiSfx("folder");
      else if (target.classList.contains("laith-drone-launcher") || target.classList.contains("lwt-body")) {
        // Chat sound is handled when laithOpen transitions to true
      } else {
        playUiSfx("click");
      }
      if (typeof e.clientX === "number" && e.clientX > 0) {
        const dot = document.createElement("span");
        dot.className = "mm-ripple-dot";
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
        document.body.appendChild(dot);
        setTimeout(() => dot.remove(), 500);
      }
    };
    document.addEventListener("click", onGlobalClick, { passive: true });
    return () => document.removeEventListener("click", onGlobalClick);
  }, [sfxOn]);

  const t = COPY[lang];
  const isAr = lang === "ar";
  const roles = ROLE_TICKER[lang];

  const visibleProjects = useMemo(
    () => (filter === "all" ? PROJECTS : PROJECTS.filter((p) => p.tags.includes(filter))),
    [filter]
  );

  const uniqueGithubProjects = useMemo(() => {
    const featuredRepos = new Set(
      PROJECTS.map((p) => (p.repoUrl || "").split("/").filter(Boolean).pop()?.toLowerCase()).filter(Boolean)
    );
    return GITHUB_PROJECTS.filter((p) => !featuredRepos.has((p.repo || "").toLowerCase()));
  }, []);

  const visibleGithubProjects = useMemo(
    () => (ghFilter === "all" ? uniqueGithubProjects : uniqueGithubProjects.filter((p) => p.filterTag === ghFilter)),
    [ghFilter, uniqueGithubProjects]
  );

  // Organize ALL 40 unique projects into 5 clean Interactive 3D Engineering Folders (Option B)
  const projectFolders = useMemo(() => {
    const RESEARCH_REPOS = new Set([
      "mars-ros2-research-paper",
      "hospital-management-system-with-java-data-structure-and-algorithm-main",
      "google-maps-api-tester",
      "who-will-win-the-million-project",
    ]);
    const normalizeGh = (gh) => ({
      id: `gh-${gh.repo}`,
      isFlagship: false,
      title: gh.title,
      titleAr: gh.titleAr || gh.title,
      category: gh.category,
      categoryAr: gh.categoryAr || gh.category,
      kicker: `GITHUB // ${gh.category.toUpperCase()}`,
      repo: gh.repo,
      image: gh.image,
      gallery: gh.gallery || (gh.image ? [gh.image] : []),
      videos: gh.videos || [],
      description: gh.description,
      descriptionAr: gh.descriptionAr || gh.description,
      outcome: `Open Source · ${gh.tech.slice(0, 3).join(" · ")}`,
      outcomeAr: `مستودع مفتوح · ${gh.tech.slice(0, 3).join(" · ")}`,
      stack: gh.tech,
      repoUrl: `https://github.com/Asoomkamel/${gh.repo}`,
      filterTag: gh.filterTag,
    });
    const featured = PROJECTS.map((p) => ({ ...p, isFlagship: true }));
    const ghNorm = uniqueGithubProjects.map(normalizeGh);

    const aiItems = [
      ...featured.filter((p) => ["ayn-al-laith", "rag"].includes(p.id)),
      ...ghNorm.filter((g) => g.filterTag === "ai" && !RESEARCH_REPOS.has(g.repo.toLowerCase())),
    ];
    const roboticsItems = [
      ...featured.filter((p) => ["rimal-4d", "aerovtol", "kinect-hospital", "mars"].includes(p.id)),
      ...ghNorm.filter((g) => g.filterTag === "robotics" && !RESEARCH_REPOS.has(g.repo.toLowerCase())),
    ];
    const enterpriseItems = [
      ...featured.filter((p) => ["suhob", "golden"].includes(p.id)),
      ...ghNorm.filter((g) => g.filterTag === "enterprise" && !RESEARCH_REPOS.has(g.repo.toLowerCase())),
    ];
    const embeddedItems = [
      ...featured.filter((p) => p.id === "embedded"),
      ...ghNorm.filter((g) => g.filterTag === "embedded" && !RESEARCH_REPOS.has(g.repo.toLowerCase())),
    ];
    const researchItems = ghNorm.filter((g) => RESEARCH_REPOS.has(g.repo.toLowerCase()));

    return [
      {
        id: "ai",
        num: "01",
        en: "AI, Vision & RAG",
        ar: "الذكاء الاصطناعي والرؤية الحاسوبية",
        subEn: "On-Premises Video AI, SFDA Hygiene, ANPR & Local RAG",
        subAr: "عين الليث Pro، فيجن الجودة SFDA، البحث البصري و RAG المحلي",
        theme: "ef-emerald",
        previews: ["/real-ayn-al-laith.jpg", "/real-jawdah-workbench.jpg", "/real-rag-ui.jpg"],
        items: aiItems,
      },
      {
        id: "robotics",
        num: "02",
        en: "Robotics, Drones & LiDAR",
        ar: "الروبوتات والدرونز والأنظمة الذاتية",
        subEn: "Rimal-4D LiDAR, AeroVTOL UAV, MARS Fleet & Hospital Robot",
        subAr: "رِمال-4D، طائرة AeroVTOL، أسطول MARS، وروبوت المستشفى",
        theme: "ef-sapphire",
        previews: ["/opt-aerovtol-sar.jpg", "/opt-mars-hero-banner.jpg", "/opt-kinect-hospital.jpg"],
        items: roboticsItems,
      },
      {
        id: "enterprise",
        num: "03",
        en: "Web Design, E-Commerce & ERP",
        ar: "تصميم المواقع والمتاجر وأنظمة ERP",
        subEn: "Suhob (suhob.sa), Field-Service ERP, Omnichannel AI & Themes",
        subAr: "متجر سُحب suhob.sa، أنظمة ERP، التجارة الإلكترونية والثيمات",
        theme: "ef-indigo",
        previews: ["/suhob-products-lineup.jpg", "/proj-security-erp.jpg", "/suhob-hero2.png"],
        items: enterpriseItems,
      },
      {
        id: "embedded",
        num: "04",
        en: "Embedded, IoT & Siemens PLC",
        ar: "الأنظمة المدمجة والأتمتة الصناعية",
        subEn: "Smart Fuel IoT, Solar Tracker, Airport PLC & 8-Bit CPU",
        subAr: "محطة الوقود الذكية، متتبع الشمس، أتمتة PLC والآلات الكهربائية",
        theme: "ef-amber",
        previews: ["/real-fuel-iot.jpg", "/real-solar-tracker.jpg", "/real-electrical-machinery.jpg"],
        items: embeddedItems,
      },
      {
        id: "research",
        num: "05",
        en: "Research & Software Tools",
        ar: "الأبحاث والأدوات البرمجية",
        subEn: "USTJET Peer-Reviewed Paper (DOI), Java DSA & Developer Tools",
        subAr: "الورقة البحثية المحكّمة USTJET، أنظمة Java وأدوات المطورين",
        theme: "ef-rose",
        previews: ["/real-mars-dashboard.jpg", "/proj-hospital-java.jpg", "/real-gmaps-tester.jpg"],
        items: researchItems,
      },
    ];
  }, [uniqueGithubProjects]);

  const PRELOADER_SHOWCASE = useMemo(
    () => [
      { img: "/opt-mars-hero-banner.jpg", en: "MARS Autonomous Robots", ar: "روبوتات MARS المستقلة", tagEn: "ROS 2 · AI", tagAr: "روبوتكس", accent: "#0ea5e9", slot: "s1", x: 168, y: 144, fx: "320px", fy: "180px", ex: "-120px", ey: "-70px" },
      { img: "/opt-aerovtol-sar.jpg", en: "AeroVTOL SAR Drone", ar: "الطائرة المسيرة AeroVTOL", tagEn: "UAV · SAR", tagAr: "طائرات مسيرة", accent: "#6366f1", slot: "s2", x: 444, y: 100, fx: "120px", fy: "210px", ex: "-45px", ey: "-95px" },
      { img: "/real-robotic-arm.jpg", en: "6-DOF Robotic Arm", ar: "الذراع الروبوتية الذكية", tagEn: "Kinematics", tagAr: "آرم روبوت", accent: "#f59e0b", slot: "s3", x: 756, y: 100, fx: "-120px", fy: "210px", ex: "45px", ey: "-95px" },
      { img: "/real-ayn-al-laith.jpg", en: "Ayn Al-Laith Pro AI", ar: "منظومة عين الليث AI", tagEn: "Vision SOC", tagAr: "ذكاء اصطناعي", accent: "#10b981", slot: "s4", x: 1032, y: 144, fx: "-320px", fy: "180px", ex: "120px", ey: "-70px" },
      { img: "/real-electrical-machinery.jpg", en: "Electrical Machinery", ar: "مشروع الآلات الكهربائية", tagEn: "Power Lab", tagAr: "آلات كهربائية", accent: "#ec4899", slot: "s5", x: 168, y: 576, fx: "320px", fy: "-180px", ex: "-120px", ey: "70px" },
      { img: "/real-solar-tracker.jpg", en: "Dual-Axis Solar Tracker", ar: "متتبع الشمس ثنائي المحور", tagEn: "Clean Tech", tagAr: "طاقة ذكية", accent: "#eab308", slot: "s6", x: 444, y: 620, fx: "120px", fy: "-210px", ex: "-45px", ey: "95px" },
      { img: "/real-fuel-iot.jpg", en: "Smart Fuel Station IoT", ar: "المحطة الذكية IoT", tagEn: "IoT · Cloud", tagAr: "إنترنت الأشياء", accent: "#14b8a6", slot: "s7", x: 756, y: 620, fx: "-120px", fy: "-210px", ex: "45px", ey: "95px" },
      { img: "/opt-kinect-hospital.jpg", en: "Hospital Assist Robot", ar: "روبوت المستشفى الذكي", tagEn: "RGB-D · AI", tagAr: "رؤية حاسوبية", accent: "#8b5cf6", slot: "s8", x: 1032, y: 576, fx: "-320px", fy: "-180px", ex: "120px", ey: "70px" },
    ],
    []
  );

  const dismissPreloader = () => {
    setPrePct(100);
    setPreloaderDone(true);
    setTimeout(() => setPreloaderGone(true), 880);
  };

  // Opening Kinetic Engineering Showcase Preloader choreography (4.0s smooth ease-in-out)
  useEffect(() => {
    const totalMs = 4000;
    let start = null;
    let rafId = 0;
    let done = false;
    const step = (now) => {
      if (done) return;
      if (start === null) start = now;
      const elapsed = Math.max(0, now - start);
      const raw = Math.max(0, Math.min(1, elapsed / totalMs));
      const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
      setPrePct(Math.round(eased * 100));
      setPreStep(Math.max(0, Math.min(7, Math.floor(raw * 8))));
      if (raw < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        done = true;
        setPrePct(100);
        setTimeout(() => {
          setPreloaderDone(true);
          setTimeout(() => setPreloaderGone(true), 880);
        }, 240);
      }
    };
    rafId = requestAnimationFrame(step);
    const hardStop = setTimeout(() => {
      if (!done) {
        done = true;
        setPrePct(100);
        setPreloaderDone(true);
        setTimeout(() => setPreloaderGone(true), 880);
      }
    }, 6200);
    return () => {
      done = true;
      cancelAnimationFrame(rafId);
      clearTimeout(hardStop);
    };
  }, []);

  // Mobile/desktop autoplay unlock for all studio WAV audio elements
  useEffect(() => {
    const ids = ["archiveOpenAudio", "folderOpenAudio", "chatOpenAudio", "laithChimeAudio"];
    let unlocked = false;
    const unlock = () => {
      if (unlocked) return;
      unlocked = true;
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (id === "archiveOpenAudio" && pendingArchiveRef.current && sfxOn) {
          pendingArchiveRef.current = false;
          el.muted = false;
          el.volume = 0.85;
          el.currentTime = 0;
          el.play().catch(() => {});
          return;
        }
        el.muted = true;
        const p = el.play();
        if (p && typeof p.then === "function") {
          p.then(() => {
            el.pause();
            el.currentTime = 0;
            el.muted = false;
          }).catch(() => {});
        }
      });
      ["pointerdown", "touchend", "pointerup", "click", "keydown"].forEach((ev) => window.removeEventListener(ev, unlock));
    };
    ["pointerdown", "touchend", "pointerup", "click", "keydown"].forEach((ev) => window.addEventListener(ev, unlock, { passive: true }));
    return () => {
      ["pointerdown", "touchend", "pointerup", "click", "keydown"].forEach((ev) => window.removeEventListener(ev, unlock));
    };
  }, [sfxOn]);

  // Play Hybrid Archive Open sound right when page preloader completes
  useEffect(() => {
    if (!preloaderDone || !sfxOn) return;
    playUiSfx("archive");
  }, [preloaderDone]);

  // Play Chat Open sound when Laith AI Chat drawer opens
  useEffect(() => {
    if (!laithOpen || !sfxOn) return;
    playUiSfx("chat");
  }, [laithOpen]);

  useEffect(() => {
    if (!preloaderDone || !laithTip || laithOpen || !sfxOn) return;
    const tChime = setTimeout(() => {
      playWavById("laithChimeAudio", 0.72).catch(() => {});
    }, 1200);
    return () => clearTimeout(tChime);
  }, [preloaderDone, laithTip, laithOpen, sfxOn]);

  // Rotating hero specialization ticker
  useEffect(() => {
    const id = setInterval(() => setRoleIdx((r) => (r + 1) % roles.length), 2900);
    return () => clearInterval(id);
  }, [roles.length]);

  // Sync theme to documentElement
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Scroll progress + Scroll-spy + Staggered IntersectionObserver reveals
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(h > 0 ? Math.min(100, (window.scrollY / h) * 100) : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sections = ["about", "work", "github-projects", "capabilities", "journey", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const spyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveNav(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((s) => spyObs.observe(s));

    const revEls = document.querySelectorAll(".km-reveal");
    const revObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("km-in");
            revObs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" }
    );
    revEls.forEach((el) => revObs.observe(el));

    const sweep = setTimeout(() => {
      document.querySelectorAll(".km-reveal:not(.km-in)").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 1.05) {
          el.classList.add("km-in");
        }
      });
    }, 450);

    return () => {
      window.removeEventListener("scroll", onScroll);
      spyObs.disconnect();
      revObs.disconnect();
      clearTimeout(sweep);
    };
  }, [filter, ghFilter, lang]);

  // Close modal on Escape
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setSelected(null);
        setLaithOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Show gentle Laith drone welcome tip after 3.2s
  useEffect(() => {
    const tipTimer = setTimeout(() => setLaithTip(true), 3200);
    return () => clearTimeout(tipTimer);
  }, []);

  // Auto-scroll Laith chat messages
  useEffect(() => {
    if (laithOpen && laithEndRef.current) {
      laithEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [laithMsgs, laithBusy, laithOpen]);

  const sendLaithMessage = async (rawText) => {
    const text = String(rawText ?? laithInput).trim();
    if (!text || laithBusy) return;
    const nextHistory = [...laithMsgs, { role: "user", text }];
    setLaithMsgs(nextHistory);
    setLaithInput("");
    setLaithBusy(true);
    try {
      const res = await fetch("/api/laith", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, lang, history: nextHistory.slice(-6) }),
      });
      const data = await res.json();
      setLaithMsgs((prev) => [
        ...prev,
        {
          role: "bot",
          text:
            data?.reply ||
            (isAr
              ? "يمكنك التواصل مباشرةً مع م. معتصم عبر واتساب +966 59 915 1905."
              : "You can reach Eng. Mutasim directly on WhatsApp +966 59 915 1905."),
        },
      ]);
    } catch {
      setLaithMsgs((prev) => [
        ...prev,
        {
          role: "bot",
          text: isAr
            ? "حدث انقطاع مؤقت — تواصل مع م. معتصم مباشرة على واتساب +966 59 915 1905."
            : "Temporary connection issue — reach Eng. Mutasim directly on WhatsApp +966 59 915 1905.",
        },
      ]);
    } finally {
      setLaithBusy(false);
    }
  };

  const laithQuickPrompts = isAr
    ? [
        "🧭 إلى أين يا بشمهندس معتصم؟",
        "منظومة فيجن الجودة (SFDA)",
        "منظومة عين الليث و ANPR",
        "مشاريع الروبوتات والدرونز",
        "متجر سُحب وأنظمة ERP",
      ]
    : [
        "🧭 Where to next, Eng. Mutasim?",
        "Al-Jawdah Vision (SFDA AI)",
        "Ayn Al-Laith Pro & ANPR",
        "Robotics & Drone projects",
        "Suhob & Enterprise ERP",
      ];

  const renderLaithLine = (line) => {
    const tokens = line.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|`[^`]+`)/g);
    return tokens.map((tok, i) => {
      if (tok.startsWith("**") && tok.endsWith("**")) {
        return <strong key={i}>{tok.slice(2, -2)}</strong>;
      }
      if (tok.startsWith("`") && tok.endsWith("`")) {
        return <code key={i} className="laith-code">{tok.slice(1, -1)}</code>;
      }
      if (/^https?:\/\//.test(tok)) {
        const cleanUrl = tok.replace(/[.,;]+$/, "");
        const label = cleanUrl.replace(/^https?:\/\/(www\.)?/, "").slice(0, 38);
        return (
          <a key={i} href={cleanUrl} target="_blank" rel="noreferrer" className="laith-link" dir="ltr">
            {label}
          </a>
        );
      }
      return tok;
    });
  };

  const openProject = (project, preferVideo = true) => {
    setSelected(project);
    if (preferVideo && project.videos && project.videos.length > 0) {
      setModalVideo(project.videos[0]);
      setModalImage(null);
    } else {
      setModalVideo(null);
      setModalImage(project.image);
    }
  };

  const openGithubProject = (gh) => {
    openProject(
      {
        title: gh.title,
        titleAr: gh.titleAr || gh.title,
        kicker: isAr
          ? `GITHUB // ${gh.categoryAr || gh.category}`
          : `GITHUB // ${gh.category.toUpperCase()}`,
        repo: gh.repo,
        image: gh.image,
        gallery: gh.gallery || (gh.image ? [gh.image] : []),
        videos: gh.videos || [],
        description: gh.description,
        descriptionAr: gh.descriptionAr || gh.description,
        outcome: `Public Repository · ${gh.tech.join(" · ")}`,
        outcomeAr: `مستودع مفتوح · ${gh.tech.join(" · ")}`,
        stack: gh.tech,
        repoUrl: `https://github.com/Asoomkamel/${gh.repo}`,
      },
      true
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("mutasimalkamil@gmail.com");
      setToast(t.copied);
      setTimeout(() => setToast(""), 2400);
    } catch {}
  };

  const handleCardSpotlight = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const nx = x / rect.width - 0.5;
    const ny = y / rect.height - 0.5;
    e.currentTarget.style.setProperty("--mx", `${x}px`);
    e.currentTarget.style.setProperty("--my", `${y}px`);
    e.currentTarget.style.setProperty("--rx", `${(-ny * 6.5).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--ry", `${(nx * 6.5).toFixed(2)}deg`);
  };

  const handleCardReset = (e) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  const handleHeroTilt = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -(ny * 10), ry: nx * 12 });
  };

  return (
    <main className={`site-shell ${preloaderDone ? "hero-ready" : ""}`} dir={isAr ? "rtl" : "ltr"} lang={lang}>
      {/* Opening Kinetic Engineering Showcase Preloader */}
      {!preloaderGone && (
        <div className={`mm-preloader ${preloaderDone ? "is-exit" : ""}`} role="presentation">
          {/* Subtle Blueprint Grid + Radial Radar Pulses */}
          <div className="mm-pre-bg" aria-hidden="true">
            <div className="mm-pre-grid" />
            <div className="mm-pre-radar r1" />
            <div className="mm-pre-radar r2" />
            <div className="mm-pre-radar r3" />
          </div>

          {/* Skip Button for instant entry */}
          <button
            type="button"
            className="mm-pre-skip"
            onClick={dismissPreloader}
            aria-label={isAr ? "تخطي شاشة الترحيب" : "Skip intro"}
          >
            {isAr ? "تخطي ↵" : "Skip ↵"}
          </button>

          {/* Desktop Orbital Showcase Constellation (8 Real Flagship Projects) */}
          <div className="mm-pre-constellation" aria-hidden="true">
            <svg className="mm-pre-lines" viewBox="0 0 1200 720" preserveAspectRatio="none">
              {PRELOADER_SHOWCASE.map((item, idx) => (
                <line
                  key={`ln-${item.slot}`}
                  x1="600"
                  y1="360"
                  x2={item.x}
                  y2={item.y}
                  className={`mm-pre-beam ${preStep === idx ? "is-active" : ""}`}
                  style={{ stroke: preStep === idx ? item.accent : "currentColor" }}
                />
              ))}
            </svg>
            {PRELOADER_SHOWCASE.map((item, idx) => (
              <figure
                key={item.slot}
                className={`mm-pre-card ${item.slot} ${preStep === idx ? "is-lit" : "is-dim"}`}
                style={{
                  "--pre-accent": item.accent,
                  "--pre-delay": `${idx * 85}ms`,
                  "--from-x": item.fx,
                  "--from-y": item.fy,
                  "--exit-x": item.ex,
                  "--exit-y": item.ey,
                }}
              >
                <div className="mm-pre-card-media">
                  <img src={item.img} alt={isAr ? item.ar : item.en} loading="eager" />
                  <span className="mm-pre-sweep" />
                  <span className="mm-pre-tag">{isAr ? item.tagAr : item.tagEn}</span>
                </div>
                <figcaption>
                  <i className="mm-pre-dot" />
                  <span>{isAr ? item.ar : item.en}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Mobile Compact Top Filmstrip */}
          <div className="mm-pre-strip top" aria-hidden="true">
            <div className="mm-pre-strip-track">
              {[...PRELOADER_SHOWCASE.slice(0, 4), ...PRELOADER_SHOWCASE.slice(0, 4)].map((item, i) => (
                <div key={`t-${i}`} className="mm-pre-mini" style={{ "--pre-accent": item.accent }}>
                  <img src={item.img} alt="" />
                  <span>{isAr ? item.ar : item.en}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Central Executive Portrait & SVG Progress Ring Core */}
          <div className="mm-pre-center">
            <div className="mm-pre-core mm-pre-portrait-core">
              <span className="mm-pre-dashed-orbit" aria-hidden="true" />
              <svg className="mm-pre-svg-ring" viewBox="0 0 140 140" aria-hidden="true">
                <circle className="mm-pre-svg-bg" cx="70" cy="70" r="62" />
                <circle
                  className="mm-pre-svg-fg"
                  cx="70"
                  cy="70"
                  r="62"
                  style={{ strokeDashoffset: (389.56 * (1 - prePct / 100)).toFixed(2) }}
                />
              </svg>
              <div className="mm-pre-avatar-wrap">
                <img src="/profile.jpg" alt="Eng. Mutasim Makin Alkamil" className="mm-pre-avatar" width={108} height={108} />
              </div>
              <span className="mm-pre-mono-badge" aria-hidden="true">
                <img src="/mutasim-monogram.png" alt="" width={20} height={20} />
              </span>
            </div>
            <div className="mm-pre-meta">
              <strong className="mm-pre-title">
                {isAr ? "م. معتصم مكين الكامل" : "ENG. MUTASIM MAKIN"}
              </strong>
              <span className="mm-pre-sub">
                {isAr
                  ? `0${preStep + 1} / 08 · ${PRELOADER_SHOWCASE[preStep]?.ar}`
                  : `0${preStep + 1} / 08 · ${PRELOADER_SHOWCASE[preStep]?.en.toUpperCase()}`}
              </span>
              <div className="mm-pre-bar-row">
                <div className="mm-pre-bar">
                  <i style={{ transform: `scaleX(${prePct / 100})` }} />
                </div>
                <b className="mm-pre-pct">{String(prePct).padStart(2, "0")}%</b>
              </div>
            </div>
          </div>

          {/* Mobile Compact Bottom Filmstrip */}
          <div className="mm-pre-strip bottom" aria-hidden="true">
            <div className="mm-pre-strip-track reverse">
              {[...PRELOADER_SHOWCASE.slice(4), ...PRELOADER_SHOWCASE.slice(4)].map((item, i) => (
                <div key={`b-${i}`} className="mm-pre-mini" style={{ "--pre-accent": item.accent }}>
                  <img src={item.img} alt="" />
                  <span>{isAr ? item.ar : item.en}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Ambient Engineering Blueprint Grid & Glow Orbs */}
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-orb orb-a" />
        <div className="ambient-orb orb-b" />
      </div>

      {/* Top Reading Progress Line */}
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />

      {/* Floating Glassmorphic Header */}
      <header className="site-nav-wrap">
        <div className="site-nav">
          <a className="brand" href="#top" aria-label="Mutasim Makin Alkamil home">
            <span className="brand-mark">
              <img src="/mutasim-monogram.png" alt="MM" width={24} height={24} />
            </span>
            <span className="brand-txt">
              <strong>{isAr ? "معتصم مكين الكامل" : "Mutasim Makin"}</strong>
              <small>{t.brandSub}</small>
            </span>
          </a>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {t.nav.map(([id, label], index) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeNav === id ? "is-active" : ""}
                onClick={() => setMenuOpen(false)}
              >
                <span className="nav-idx">0{index + 1}</span>
                {label}
              </a>
            ))}
          </nav>

          <div className="nav-tools">
            <button
              type="button"
              className="tool-pill"
              onClick={() => setLang(isAr ? "en" : "ar")}
              aria-label="Switch language"
            >
              <Globe2 size={14} />
              <span>{isAr ? "EN" : "العربية"}</span>
            </button>
            <button
              type="button"
              className={`tool-icon-btn ${sfxOn ? "is-sound-on" : ""}`}
              onClick={() => setSfxOn((v) => !v)}
              aria-pressed={sfxOn}
              aria-label={isAr ? "تشغيل أو كتم أصوات النقرات" : "Toggle UI click sounds"}
              title={isAr ? (sfxOn ? "صوت النقرات: يعمل" : "صوت النقرات: مغلق") : (sfxOn ? "UI Sound: On" : "UI Sound: Off")}
            >
              <span style={{ fontSize: "15px", lineHeight: 1 }}>{sfxOn ? "♪" : "✕"}</span>
            </button>
            <button
              type="button"
              className="tool-icon-btn"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle theme"
              title={theme === "dark" ? "Light Mode" : "Dark Mode"}
            >
              {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <a className="nav-contact" href="mailto:mutasimalkamil@gmail.com">
              <span>{t.letsTalk}</span>
              <ArrowUpRight size={14} />
            </a>
            <button
              type="button"
              className="mobile-menu"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* HERO COMMAND DECK */}
      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="hero-top-row h-anim d1">
            <div className="hero-profile">
              <img src="/opt-profile.jpg" alt="Mutasim Makin Alkamil — Computer & Control Engineer" width={54} height={54} />
              <div className="hp-info">
                <strong>{isAr ? "م. معتصم مكين الكامل" : "Eng. Mutasim Makin"}</strong>
                <span>{isAr ? "معتمد من الهيئة السعودية للمهندسين (SCE) · الرياض" : "SCE ACCREDITED ENGINEER · RIYADH, KSA"}</span>
              </div>
            </div>
            <div className="eyebrow">
              <span className="pulse-dot" />
              <span>{t.avail}</span>
            </div>
          </div>

          <h1 className="h-anim d2">
            {t.heroTitleA} <em>{t.heroTitleEm}</em> {t.heroTitleB}
          </h1>

          {/* Live Rotating Specialization Ticker */}
          <div className="role-ticker h-anim d3" aria-live="polite">
            <Terminal size={15} className="rt-ic" />
            <span className="rt-prefix">{isAr ? "التخصص النشط:" : "ACTIVE FOCUS:"}</span>
            <strong key={`${lang}-${roleIdx}`} className="rt-val">
              {roles[roleIdx]}
            </strong>
          </div>

          <p className="hero-lede h-anim d4">{t.heroLede}</p>

          <div className="hero-actions h-anim d5">
            <button
              type="button"
              className="button button-academic"
              onClick={() => setAcademicOpen(true)}
            >
              <GraduationCap size={17} />
              <span>{isAr ? "شاهد مسيرتي الأكاديمية" : "View My Academic Journey"}</span>
              <span className="acad-btn-badge" dir="ltr">5 · 25</span>
            </button>
            <a className="button button-wa" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <WhatsappIcon size={17} />
              <span>{isAr ? "واتساب مباشر" : "WhatsApp"}</span>
            </a>
            <a className="button button-glass" href="/Mutasim_Makin_CV_Reordered.pdf" target="_blank" rel="noreferrer">
              <Download size={15} />
              <span>{t.downloadCv}</span>
            </a>
          </div>
        </div>

        {/* Interactive 3D Tilt MARS Telemetry Visual Deck */}
        <div
          className="hero-visual-wrap h-anim d3"
          onPointerMove={handleHeroTilt}
          onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
        >
          <div
            className="hero-visual-card"
            style={{ transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
          >
            <div className="hv-topbar">
              <span className="hv-dots"><i /><i /><i /></span>
              <span className="hv-tag">MARS_FLEET_NODE · ROS 2 / YOLOv8</span>
              <span className="hv-live"><i /> LIVE</span>
            </div>
            <div className="hv-media">
              <img
                src="/opt-mars-hero-banner.jpg"
                alt="MARS Multi-Agent Robotic System (KAMIL-01 & KAMIL-02 with Kinect v1) built by Mutasim Makin Alkamil"
                fetchPriority="high"
              />
              <div className="hv-scanline" aria-hidden="true" />
            </div>
            <div className="hv-metrics-bar">
              <div><span dir="ltr">&lt;150 ms</span><small>YOLOv8 Vision</small></div>
              <div><span dir="ltr">±2 cm</span><small>Nav2 Precision</small></div>
              <div><span dir="ltr">6x</span><small>Fleet Agents</small></div>
            </div>
          </div>

          <button
            type="button"
            className="hv-float-chip chip-a chip-clickable"
            onClick={() => setAcademicOpen(true)}
            title={isAr ? "اضغط لمشاهدة المسيرة الأكاديمية والدروع والشهادات" : "Click to open Academic Journey drawer"}
          >
            <Sparkles size={14} />
            <span>{isAr ? "الأول على الدفعة · 90%" : "1st in Class · 90%"}</span>
          </button>
          <div className="hv-float-chip chip-b">
            <span className="pulse-dot" />
            <span>Laravel · Nuxt · ROS 2 · AI</span>
          </div>

          {/* True Outer Circular Orbital Ring of 6 Pop-Out 3D Hardware Medallions */}
          <div className="hv-hex-halo" aria-hidden="true">
            <div className="hv-orbit-track" />
            <div className="hv-orbit-rotor">
              {[
                { img: "/hw3d-arm.png", angle: "0deg", accent: "#f59e0b" },
                { img: "/hw3d-drone.png", angle: "60deg", accent: "#6366f1" },
                { img: "/hw3d-fuel.png", angle: "120deg", accent: "#14b8a6" },
                { img: "/hw3d-solar.png", angle: "180deg", accent: "#eab308" },
                { img: "/hw3d-motor.png", angle: "240deg", accent: "#ec4899" },
                { img: "/hw3d-hospital.png", angle: "300deg", accent: "#0ea5e9" },
              ].map((orb, i) => (
                <div
                  key={i}
                  className="hv-orbit-arm"
                  style={{ "--orb-angle": orb.angle, "--hex-accent": orb.accent }}
                >
                  <div className="hv-hex-sat">
                    <div className="hv-hex-upright">
                      <div className="hv-orb-disc">
                        <img src={orb.img} alt="" loading="eager" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* KEY IMPACT — ENGINEERING & ACADEMIC MILESTONES */}
      <section className="impact-section" id="about">
        <div className="impact-header km-reveal">
          <div className="impact-heading">
            <span className="impact-kicker">{t.impactKicker}</span>
            <h2>{t.impactTitle}</h2>
          </div>
          <button type="button" className="impact-copy-btn" onClick={handleCopyEmail}>
            <Copy size={14} />
            <span>{t.copyEmail}</span>
          </button>
        </div>

        <div className="proof-strip">
          {t.metrics.map((m, idx) => (
            <div
              className="metric-card km-reveal"
              key={m.label}
              style={{ "--km-delay": `${idx * 85}ms`, "--mc-accent": m.accent }}
              onPointerMove={handleCardSpotlight}
              onPointerLeave={handleCardReset}
            >
              <div className="mc-top">
                <span className="mc-idx">{m.kicker}</span>
                <span className="mc-icon" aria-hidden="true">
                  {m.icon === "award" && <Award size={18} />}
                  {m.icon === "bot" && <Bot size={18} />}
                  {m.icon === "db" && <Database size={18} />}
                  {m.icon === "git" && <GitBranch size={18} />}
                </span>
              </div>
              <AnimatedCounter target={m.target} prefix={m.prefix} suffix={m.suffix} />
              <div className="mc-lbl">{m.label}</div>
              <div className="mc-sub">{m.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* INFINITE TECH STACK MARQUEE */}
      <section className="marquee-wrap" aria-label="Technology Stack">
        <div className="marquee-head">
          <span>{t.techStackKicker}</span>
        </div>
        <div className="marquee-band">
          <div className="marquee-track">
            {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, idx) => (
              <div className="marquee-pill" key={`${item.name}-${idx}`}>
                <img src={item.icon} alt="" width={16} height={16} loading="lazy" />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 01. INTERACTIVE 3D ENGINEERING FOLDERS (ALL 40 PROJECTS ORGANIZED CLEANLY) */}
      <section className="work-section section-pad" id="work">
        <span id="github-projects" style={{ position: "relative", top: "-90px" }} aria-hidden="true" />
        <SectionHead
          index={t.workIndex}
          label={isAr ? "مجلدات المشاريع الهندسية" : "Engineering Project Folders"}
          titleA={isAr ? "جميع الأعمال في" : "All projects in"}
          titleEm={isAr ? "5 مجلدات تفاعلية" : "5 interactive folders"}
          desc={
            isAr
              ? `تم تنظيم جميع المشاريع (${PROJECTS.length + uniqueGithubProjects.length} مشروعاً فريداً بدون تكرار) داخل 5 مجلدات ثلاثية الأبعاد حسب التخصص — انقر على أي مجلد لاستعراض مشاريعه وفيديوهاته.`
              : `All ${PROJECTS.length + uniqueGithubProjects.length} unique engineering builds organized cleanly into 5 interactive 3D domain folders — click any folder to inspect its live demos, videos, and source links.`
          }
        />

        <div className="ef-grid">
          {projectFolders.map((folder, idx) => {
            const videoCount = folder.items.filter((it) => it.videos && it.videos.length > 0).length;
            return (
              <button
                key={folder.id}
                type="button"
                className={`ef-folder km-reveal ${folder.theme}`}
                style={{ "--km-delay": `${idx * 75}ms` }}
                onClick={() => setActiveFolder(folder)}
                aria-label={`${isAr ? folder.ar : folder.en} (${folder.items.length})`}
              >
                <span className="ef-back" aria-hidden="true">
                  <span className="ef-tab">{folder.num}</span>
                </span>
                <span className="ef-peeks" aria-hidden="true">
                  {folder.previews.map((src, pi) => (
                    <span key={src} className={`ef-peek p${pi + 1}`}>
                      <img src={src} alt="" loading="lazy" decoding="async" />
                    </span>
                  ))}
                </span>
                <span className="ef-front">
                  <span className="ef-front-top">
                    <span className="ef-count-pill">
                      {folder.items.length} {isAr ? "مشروع" : "Projects"}
                    </span>
                    {videoCount > 0 && (
                      <span className="ef-vid-pill">
                        <Play size={10} fill="currentColor" />
                        <span>{videoCount} {isAr ? "فيديو" : "Demos"}</span>
                      </span>
                    )}
                    <span className="ef-open-arrow" aria-hidden="true">
                      <ArrowUpRight size={16} />
                    </span>
                  </span>
                  <strong className="ef-title">{isAr ? folder.ar : folder.en}</strong>
                  <span className="ef-sub">{isAr ? folder.subAr : folder.subEn}</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 03. CAPABILITIES BENTO MATRIX */}
      <section className="capabilities-section section-pad" id="capabilities">
        <SectionHead
          index={t.skIndex}
          label={t.skLabel}
          titleA={t.skTitleA}
          titleEm={t.skTitleEm}
          desc={t.skDesc}
        />

        <div className="skills-bento">
          {SKILLS.map((skill, i) => (
            <article
              className="skill-bento-card km-reveal"
              style={{ "--km-delay": `${(i % 3) * 85}ms` }}
              key={skill.label}
              onPointerMove={handleCardSpotlight}
            >
              <div className="sb-top">
                <span className="tech-icon">
                  <img src={skill.iconUrl} alt={skill.iconAlt} width={22} height={22} loading="lazy" />
                </span>
                <span className="skill-number">0{i + 1}</span>
              </div>
              <h3>{isAr ? skill.labelAr : skill.label}</h3>
              <div className="stack-pills">
                {skill.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 04. GLOWING VERTICAL JOURNEY TIMELINE */}
      <section className="journey-section section-pad" id="journey">
        <SectionHead
          index={t.jnIndex}
          label={t.jnLabel}
          titleA={t.jnTitleA}
          titleEm={t.jnTitleEm}
          desc={t.jnDesc}
        />

        <div className="journey-academic-cta km-reveal">
          <div className="journey-academic-cta-copy">
            <strong>
              {isAr
                ? "أرشيف التفوق الأكاديمي الموثّق (2009 – 2026)"
                : "Verified Academic Honor Archive (2009 – 2026)"}
            </strong>
            <span>
              {isAr
                ? "استعرض الدروع الخمسة وكامل الشهادات الدراسية والجامعية والمهنية بترتيب زمني متصل."
                : "Explore all 5 honor shields and 25 academic & professional certificates in seamless chronological order."}
            </span>
          </div>
          <button
            type="button"
            className="button button-academic"
            onClick={() => setAcademicOpen(true)}
          >
            <GraduationCap size={17} />
            <span>{isAr ? "شاهد مسيرتي الأكاديمية" : "View My Academic Journey"}</span>
            <span className="acad-btn-badge" dir="ltr">5 · 25</span>
          </button>
        </div>

        <div className="timeline-track">
          <div className="timeline-beam" aria-hidden="true" />
          {TIMELINE.map((item, idx) => (
            <div
              className="timeline-card km-reveal"
              style={{ "--km-delay": `${Math.min(idx * 75, 360)}ms` }}
              key={item.title}
              onPointerMove={handleCardSpotlight}
            >
              <span className="timeline-node" aria-hidden="true" />
              <span className="timeline-year" dir="ltr">{item.year}</span>
              <div className="timeline-copy">
                <h3>{isAr ? item.titleAr : item.title}</h3>
                <p>{isAr ? item.descAr : item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 05. BILINGUAL SEO / GEO IDENTITY SUMMARY & PEER-REVIEWED PUBLICATION */}
      <section className="section-pad" id="overview" aria-label="Peer-Reviewed Publication and Bilingual Engineering Profile">
        <SectionHead
          index={t.ovIndex}
          label={t.ovLabel}
          titleA={t.ovTitleA}
          titleEm={t.ovTitleEm}
          desc={t.ovDesc}
        />

        <article
          className="bio-geo-card km-reveal"
          style={{ marginBottom: "22px", borderColor: "rgba(14, 165, 233, 0.32)" }}
          onPointerMove={handleCardSpotlight}
        >
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "10px", marginBottom: "10px" }}>
            <span className="section-label" style={{ margin: 0 }}>
              <span className="sl-num">DOI</span>
              <span className="sl-txt">
                {isAr ? "ورقة بحثية محكّمة منشورة · المؤلف الأول" : "PEER-REVIEWED JOURNAL PUBLICATION · FIRST AUTHOR"}
              </span>
            </span>
            <span style={{ fontSize: "0.82rem", fontFamily: "var(--font-mono)", opacity: 0.85 }} dir="ltr">
              10.59222/ustjet.4.2.3 · USTJET Vol. 4(2), pp. 39–68 (2026)
            </span>
          </div>
          <h3 style={{ marginBottom: "8px" }}>
            {isAr
              ? "منظومة MARS الروبوتية متعددة الوكلاء: بنية ثلاثية الطبقات قائمة على ROS 2 مع ملاحة دلالية (YOLO-RGB-D) وتحكم مدمج مزدوج (ESP32)"
              : "MARS: A Three-Tier ROS 2 Multi-Robot Service System with YOLO-RGB-D Semantic Navigation and Dual ESP32 Embedded Control"}
          </h3>
          <p style={{ marginBottom: "14px" }}>
            {isAr
              ? "نُشرت في المجلة العلمية المحكّمة UST Journal for Engineering and Technology (ISSN 2959-3166) بتاريخ 26 ديسمبر 2026. قدّمت الورقة منظومة MARS ثلاثية الطبقات وحققت نجاحاً بنسبة 100% في المحاكاة و89% على الروبوتات الفعلية، وصفر تصادمات بين الروبوتات، وزمن فك جمود 6.2 ± 1.8 ثانية، وإلغاء إخفاقات البطارية بدلالة إحصائية (p = 0.038) مع إزالة تذبذب الجدولة الحقيقية عبر ESP-IDF Dual-Core FreeRTOS."
              : "Published in University of Science and Technology Journal for Engineering and Technology (USTJET, ISSN 2959-3166, Dec 26, 2026) by Mutasim Makin Al-Kamil & Abdulraqib Abdo Asaad (Sana'a University). Verified across 6 Gazebo and physical hardware experiments: 100% simulated / 89% physical success, zero inter-robot collisions, 6.2 ± 1.8 s deadlock recovery, statistically significant elimination of mid-task battery failures (p = 0.038, <4% overhead), and jitter-free ESP-IDF dual-core FreeRTOS motor control."}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <a
              className="button button-primary"
              href="https://journals.ust.edu.ye/USTJET/article/view/464"
              target="_blank"
              rel="noreferrer"
            >
              <span>{isAr ? "قراءة الورقة الرسمية (USTJET)" : "Read Published Paper (USTJET)"}</span>
              <ArrowUpRight size={15} />
            </a>
            <a
              className="button button-glass"
              href="https://journals.ust.edu.ye/USTJET/article/download/464/174"
              target="_blank"
              rel="noreferrer"
            >
              <Download size={14} />
              <span>{isAr ? "تحميل الورقة (PDF)" : "Download Paper (PDF)"}</span>
            </a>
            <a
              className="button button-glass"
              href="https://doi.org/10.59222/ustjet.4.2.3"
              target="_blank"
              rel="noreferrer"
            >
              <span dir="ltr">DOI: 10.59222/ustjet.4.2.3</span>
              <ArrowUpRight size={14} />
            </a>
          </div>
        </article>

        <div className="bio-geo-grid">
          <article className="bio-geo-card km-reveal" lang="en" dir="ltr" onPointerMove={handleCardSpotlight}>
            <h3>About Mutasim Makin Alkamil</h3>
            <p>
              <strong>Mutasim Makin Alkamil</strong> is a{" "}
              <strong>Saudi Council of Engineers (SCE) Accredited</strong> Computer &amp; Control Engineer based in{" "}
              <strong>Riyadh, Saudi Arabia</strong> (1st in class for 4 consecutive years, 90% distinction, Sana&apos;a University, 2026).
              Professionally specialized in <strong>Software Engineering</strong>, <strong>Artificial Intelligence (AI)</strong>,{" "}
              <strong>E-Commerce</strong>, <strong>Intelligent Automation</strong>, and <strong>Robotics &amp; Drones</strong>, he architects
              production enterprise systems including <strong>Suhob E-Commerce</strong> (Nuxt 3, Laravel 10, 6+ FinTech/BNPL gateways, 99% latency cut),{" "}
              <strong>Field Service ERP</strong> (.NET 10, PostgreSQL 18, React Native Offline-First), <strong>Enterprise AI &amp; MCP Automation</strong>{" "}
              (OWASP LLM Top 10, 45/45 scenarios), <strong>AeroVTOL SAR UAV</strong> (8 mm AprilTag landing), <strong>Kinect v1 Hospital Robot</strong>, and{" "}
              <strong>MARS</strong> (published USTJET paper, DOI: 10.59222/ustjet.4.2.3).
            </p>
            <div className="stack-pills">
              <span>SCE Accredited Engineer (KSA)</span>
              <span>Software Eng · AI · E-Commerce</span>
              <span>Intelligent Automation &amp; Robotics</span>
              <span>SEO &amp; GEO · OWASP</span>
              <span>Riyadh, KSA · +966 59 915 1905</span>
            </div>
          </article>

          <article className="bio-geo-card km-reveal" dir="rtl" lang="ar" style={{ "--km-delay": "100ms" }} onPointerMove={handleCardSpotlight}>
            <h3>نبذة عن المهندس معتصم مكين الكامل</h3>
            <p>
              <strong>معتصم مكين الكامل</strong> مهندس حاسوب وتحكم مقيم في <strong>الرياض، المملكة العربية السعودية</strong>، حاصل على{" "}
              <strong>شهادة الاعتماد المهني للمهندسين في السعودية الصادرة من الهيئة السعودية للمهندسين (SCE)</strong>، وخريج جامعة صنعاء
              بتقدير امتياز (<strong>الأول على الدفعة لـ 4 سنوات متتالية بنسبة 90%</strong>). متخصص بشكل احترافي في{" "}
              <strong>هندسة البرمجيات، الذكاء الاصطناعي (AI)، التجارة الإلكترونية، الأتمتة الذكية، والروبوتات (Robotics)</strong>.
              من أبرز أعماله الإنتاجية والبحثية: <strong>معمارية متجر سُحب</strong>، و<strong>منظومة ERP للصيانة الميدانية</strong>،
              و<strong>منظومة الذكاء الاصطناعي وأتمتة الـ ERP ببروتوكول MCP</strong>، وطائرة <strong>AeroVTOL SAR</strong> الهجينة،
              وروبوت المستشفى الذكي <strong>Kinect v1 AI</strong>، ومنظومة <strong>MARS</strong> المنشورة كورقة علمية محكّمة (`DOI: 10.59222/ustjet.4.2.3`).
            </p>
            <div className="stack-pills">
              <span>اعتماد الهيئة السعودية للمهندسين (SCE)</span>
              <span>هندسة البرمجيات والذكاء الاصطناعي</span>
              <span>التجارة الإلكترونية والأتمتة الذكية</span>
              <span>الروبوتات والدرونز · SEO/GEO</span>
              <span>الرياض، السعودية · 966599151905+</span>
            </div>
          </article>
        </div>
      </section>

      {/* 06. ORBITAL CONTACT COMMAND DECK */}
      <section className="section-pad" id="contact">
        <div className="contact-deck km-reveal">
          <div className="contact-orbit" aria-hidden="true">
            <div className="orbit-ring ring-one" />
            <div className="orbit-ring ring-two" />
            <div className="orbit-dot" />
          </div>

          <div className="contact-copy">
            <div className="section-label">
              <span className="sl-num">{t.ctIndex}</span>
              <span className="sl-txt">{t.ctLabel}</span>
            </div>
            <h2>
              {t.ctTitleA} <em>{t.ctTitleEm}</em>.
            </h2>
            <p>{t.ctDesc}</p>
            <div className="hero-actions">
              <a className="button button-wa" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <WhatsappIcon size={17} />
                <span>{isAr ? "تواصل عبر واتساب" : "Chat on WhatsApp"}</span>
              </a>
              <a className="button button-primary" href={`mailto:${EMAIL_ADDR}`}>
                <Mail size={16} />
                <span>{t.emailBtn}</span>
              </a>
              <button type="button" className="button button-glass" onClick={handleCopyEmail}>
                <Copy size={14} />
                <span>{t.copyEmail}</span>
              </button>
              <a className="button button-glass" href="https://www.upwork.com" target="_blank" rel="noreferrer">
                <Briefcase size={15} />
                <span>{t.hireUpwork}</span>
              </a>
            </div>
          </div>

          <div className="contact-details">
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
              <WhatsappIcon size={17} style={{ color: "#22c55e" }} />
              <span dir="ltr">+966 59 915 1905</span>
              <ArrowUpRight size={14} className="cd-arr" />
            </a>
            <a href={`mailto:${EMAIL_ADDR}`}>
              <Mail size={16} />
              <span dir="ltr">{EMAIL_ADDR}</span>
              <ArrowUpRight size={14} className="cd-arr" />
            </a>
            <a href="https://www.linkedin.com/in/mutasim-al-kamil-40a299318" target="_blank" rel="noreferrer">
              <LinkedinIcon size={16} />
              <span>LinkedIn / Mutasim Makin Alkamil</span>
              <ArrowUpRight size={14} className="cd-arr" />
            </a>
            <a href="https://github.com/Asoomkamel" target="_blank" rel="noreferrer">
              <GithubIcon size={16} />
              <span>GitHub / Asoomkamel</span>
              <ArrowUpRight size={14} className="cd-arr" />
            </a>
            <a href="/Mutasim_Makin_CV_Reordered.pdf" target="_blank" rel="noreferrer">
              <Download size={16} />
              <span>{t.downloadCv} (PDF)</span>
              <ArrowUpRight size={14} className="cd-arr" />
            </a>
            <div className="contact-loc">
              <MapPin size={16} />
              <span>{t.loc}</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="sf-left">
          <span>© 2026 Mutasim Makin Alkamil (معتصم مكين الكامل)</span>
          <span className="sf-mid">RIYADH, KSA · SYSTEMS, AI &amp; ROBOTICS</span>
        </div>
        <div className="sf-social" aria-label={isAr ? "حسابات التواصل" : "Social Links"}>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="sf-soc sf-wa" aria-label="WhatsApp" title="WhatsApp +966 59 915 1905">
            <WhatsappIcon size={18} />
          </a>
          <a href="https://www.linkedin.com/in/mutasim-makin-alkamil-023879282" target="_blank" rel="noreferrer" className="sf-soc sf-li" aria-label="LinkedIn" title="LinkedIn">
            <LinkedinIcon size={16} />
          </a>
          <a href="https://github.com/Asoomkamel" target="_blank" rel="noreferrer" className="sf-soc sf-gh" aria-label="GitHub" title="GitHub">
            <GithubIcon size={16} />
          </a>
          <a href={`mailto:${EMAIL_ADDR}`} className="sf-soc sf-mail" aria-label="Email" title={EMAIL_ADDR}>
            <Mail size={16} />
          </a>
        </div>
        <a href="#top" className="sf-top">↑ {t.backTop}</a>
      </footer>

      {/* INTERACTIVE 3D FOLDER GALLERY ROOM MODAL */}
      {activeFolder && (
        <div className="ef-modal-backdrop" onClick={() => setActiveFolder(null)}>
          <div className="ef-modal" role="dialog" aria-modal="true" aria-label={isAr ? activeFolder.ar : activeFolder.en} onClick={(e) => e.stopPropagation()}>
            <div className="ef-modal-head">
              <div>
                <span className="ef-modal-kicker" dir="ltr">FOLDER {activeFolder.num} · {activeFolder.items.length} PROJECTS</span>
                <h3>{isAr ? activeFolder.ar : activeFolder.en}</h3>
                <p>{isAr ? activeFolder.subAr : activeFolder.subEn}</p>
              </div>
              <button type="button" className="ef-modal-close" onClick={() => setActiveFolder(null)} aria-label={isAr ? "إغلاق المجلد" : "Close folder"}>
                <X size={18} />
                <span>{isAr ? "كل المجلدات" : "All Folders"}</span>
              </button>
            </div>
            <div className="ef-modal-grid">
              {activeFolder.items.map((item) => (
                <article
                  key={item.id}
                  className={`ef-item-card ${item.isFlagship ? "is-flagship" : ""}`}
                  onClick={() => openProject(item, true)}
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && openProject(item, true)}
                >
                  <div className="ef-item-media">
                    {item.image ? (
                      <img src={item.image} alt={isAr ? item.titleAr : item.title} loading="lazy" decoding="async" />
                    ) : (
                      <div className="gh-code-poster" aria-hidden="true">
                        <div className="gh-cp-dots"><i /><i /><i /></div>
                        <span className="gh-cp-cat">{isAr ? item.categoryAr : item.category}</span>
                        <code className="gh-cp-slug" dir="ltr">{item.repo || item.id}</code>
                      </div>
                    )}
                    {item.isFlagship && (
                      <span className="ef-flag-badge">★ {isAr ? "مشروع رائد" : "Flagship"}</span>
                    )}
                    {item.videos && item.videos.length > 0 && (
                      <span className="video-badge">
                        <Play size={11} fill="currentColor" />
                        <span>{isAr ? "فيديو HD" : "HD Video"}</span>
                      </span>
                    )}
                  </div>
                  <div className="ef-item-body">
                    <h4>{isAr ? item.titleAr : item.title}</h4>
                    <p>{isAr ? item.descriptionAr : item.description}</p>
                    <div className="stack-pills compact">
                      {(item.stack || []).slice(0, 4).map((tg) => (
                        <span key={tg}>{tg}</span>
                      ))}
                    </div>
                    <div className="ef-item-foot">
                      <span className="card-cta-hint">{t.inspectCase} <ArrowUpRight size={13} /></span>
                      {item.liveUrl && (
                        <a className="card-live-link" href={item.liveUrl} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                          <Globe2 size={12} /> <span dir="ltr">{item.liveLabel || "Live"}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* EXECUTIVE 2-COLUMN CASE-STUDY MODAL */}
      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="project-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSelected(null)} aria-label="Close project">
              <X size={18} />
            </button>
            <div className="modal-media">
              <div className="modal-stage">
                {modalVideo ? (
                  modalVideo.mp4 ? (
                    <video
                      key={modalVideo.mp4}
                      src={modalVideo.mp4}
                      controls
                      autoPlay
                      playsInline
                      className="modal-video-frame"
                      style={{ background: "#000", objectFit: "contain" }}
                    />
                  ) : (
                    <iframe
                      key={modalVideo.id}
                      src={`https://drive.google.com/file/d/${modalVideo.id}/preview`}
                      title={isAr ? modalVideo.labelAr : modalVideo.label}
                      className="modal-video-frame"
                      allow="autoplay; fullscreen"
                      allowFullScreen
                    />
                  )
                ) : modalImage || selected.image ? (
                  <img src={modalImage || selected.image} alt={isAr ? selected.titleAr : selected.title} />
                ) : (
                  <div className="gh-code-poster modal-code-poster">
                    <div className="gh-cp-dots"><i /><i /><i /></div>
                    <span className="gh-cp-cat">{selected.kicker}</span>
                    <code className="gh-cp-slug" dir="ltr">
                      github.com/Asoomkamel/{selected.repo || ""}
                    </code>
                    <div className="gh-cp-tags">
                      {(selected.stack || []).map((tg) => (
                        <span key={tg}>{tg}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {selected.videos && selected.videos.length > 0 && (
                <div className="modal-video-tabs">
                  {selected.videos.map((v) => {
                    const vKey = v.mp4 || v.id;
                    const activeKey = modalVideo?.mp4 || modalVideo?.id;
                    return (
                      <button
                        key={vKey}
                        type="button"
                        className={`mv-tab ${activeKey === vKey ? "active" : ""}`}
                        onClick={() => {
                          setModalVideo(v);
                          setModalImage(null);
                        }}
                      >
                        <Video size={13} />
                        <span>{isAr ? v.labelAr : v.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {selected.gallery && selected.gallery.length > 0 && (
                <div className="modal-thumbnails">
                  {selected.gallery.map((imgSrc, i) => (
                    <button
                      key={i}
                      className={`modal-thumb ${!modalVideo && modalImage === imgSrc ? "active" : ""}`}
                      onClick={() => {
                        setModalVideo(null);
                        setModalImage(imgSrc);
                      }}
                      type="button"
                    >
                      <img src={imgSrc} alt={`${selected.title} gallery ${i + 1}`} loading="lazy" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="modal-content">
              <span className="project-kicker inline">{selected.kicker}</span>
              <h2>{isAr ? selected.titleAr : selected.title}</h2>
              <p>{isAr ? selected.descriptionAr : selected.description}</p>
              <div className="modal-outcome">
                <span>{t.outcomeLbl}</span>
                <strong>{isAr ? selected.outcomeAr : selected.outcome}</strong>
              </div>
              <div className="modal-stack-wrap">
                <span className="ms-lbl">{t.stackLbl}</span>
                <div className="stack-pills">
                  {selected.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
              <div className="modal-actions">
                {selected.liveUrl && (
                  <a className="button button-primary" href={selected.liveUrl} target="_blank" rel="noreferrer">
                    <Globe2 size={15} />
                    <span>{isAr ? `زيارة الموقع (${selected.liveLabel || "مباشر"})` : `Visit ${selected.liveLabel || "Live Site"}`}</span>
                    <ExternalLink size={14} />
                  </a>
                )}
                <a
                  className={`button ${selected.liveUrl ? "button-glass" : "button-primary"}`}
                  href={selected.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  <GithubIcon size={15} />
                  <span>{t.viewGithub}</span>
                  <ExternalLink size={14} />
                </a>
                <a className="button button-wa" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  <WhatsappIcon size={16} />
                  <span>{isAr ? "واتساب" : "WhatsApp"}</span>
                </a>
                <a className="button button-glass" href={`mailto:${EMAIL_ADDR}`}>
                  <Mail size={15} />
                  <span>{isAr ? "إيميل" : "Email"}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FLOATING LEFT VTOL DRONE AI CHATBOT — "LAITH" (ليث) */}
      <div className="laith-wrap" dir={isAr ? "rtl" : "ltr"}>
        {laithOpen && (
          <div className="laith-drawer" role="dialog" aria-label={isAr ? "المساعد الذكي ليث" : "Laith AI Assistant"}>
            <div className="laith-head">
              <div className="laith-head-id">
                <div className="laith-mini-drone">
                  <img src="/hw3d-drone.png" alt="Laith VTOL Drone" width={42} height={42} />
                  <span className="laith-online-dot" aria-hidden="true" />
                </div>
                <div>
                  <strong>{isAr ? "ليث · المساعد الذكي" : "Laith · AI Assistant"}</strong>
                  <small>{isAr ? "مساعد م. معتصم مكين (SCE)" : "Eng. Mutasim Makin's AI (SCE)"}</small>
                </div>
              </div>
              <div className="laith-head-acts">
                {laithMsgs.length > 0 && (
                  <button
                    type="button"
                    className="laith-reset"
                    onClick={() => setLaithMsgs([])}
                    title={isAr ? "محادثة جديدة" : "New chat"}
                    aria-label={isAr ? "محادثة جديدة" : "New chat"}
                  >
                    <RotateCcw size={14} />
                  </button>
                )}
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="laith-wa-mini"
                  title="WhatsApp +966 59 915 1905"
                  aria-label="WhatsApp"
                >
                  <WhatsappIcon size={15} />
                </a>
                <button
                  type="button"
                  className="laith-close"
                  onClick={() => setLaithOpen(false)}
                  aria-label={isAr ? "إغلاق ليث" : "Close Laith"}
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="laith-messages">
              {laithMsgs.length === 0 ? (
                <div className="laith-welcome-stage">
                  <div className="laith-hero-card">
                    <div className="laith-hero-badge">
                      <span className="lwt-dot" />
                      <span>{isAr ? "متصل الآن · المساعد التنفيذي لـ م. معتصم" : "Online · Executive AI Copilot"}</span>
                    </div>
                    <p>
                      {isAr
                        ? "أهلاً بك! أنا «ليث»، المساعد الذكي للمهندس معتصم مكين الكامل (معتمد من الهيئة السعودية للمهندسين SCE). اختر موضوعاً أو اكتب سؤالك مباشرة:"
                        : "Welcome! I'm Laith, Eng. Mutasim Makin Alkamil's AI Copilot (SCE Accredited). Pick a topic or ask anything directly:"}
                    </p>
                  </div>

                  <div className="laith-action-grid">
                    {(isAr
                      ? [
                          { icon: "🛡️", title: "فيجن الجودة", sub: "SFDA · بلدي · PDPL", q: "منظومة فيجن الجودة (SFDA)" },
                          { icon: "🦅", title: "عين الليث AI", sub: "البحث البصري · ANPR", q: "منظومة عين الليث و ANPR" },
                          { icon: "🤖", title: "الروبوتات والدرونز", sub: "MARS · AeroVTOL", q: "مشاريع الروبوتات والدرونز" },
                          { icon: "🏢", title: "سُحب و ERP", sub: "suhob.sa · المتاجر", q: "متجر سُحب وأنظمة ERP" },
                        ]
                      : [
                          { icon: "🛡️", title: "Al-Jawdah Vision", sub: "SFDA · PDPL · CAPA", q: "Al-Jawdah Vision (SFDA AI)" },
                          { icon: "🦅", title: "Ayn Al-Laith Pro", sub: "Video AI · ANPR 99%", q: "Ayn Al-Laith Pro & ANPR" },
                          { icon: "🤖", title: "Robotics & UAVs", sub: "MARS · AeroVTOL", q: "Robotics & Drone projects" },
                          { icon: "🏢", title: "Suhob & ERP", sub: "suhob.sa · Full-Stack", q: "Suhob & Enterprise ERP" },
                        ]
                    ).map((card) => (
                      <button
                        key={card.title}
                        type="button"
                        className="laith-act-card"
                        onClick={() => sendLaithMessage(card.q)}
                        disabled={laithBusy}
                      >
                        <span className="lac-ico" aria-hidden="true">{card.icon}</span>
                        <strong>{card.title}</strong>
                        <small>{card.sub}</small>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="laith-fun-pill"
                    onClick={() =>
                      sendLaithMessage(isAr ? "إلى أين يا بشمهندس معتصم؟" : "Where to next, Eng. Mutasim?")
                    }
                    disabled={laithBusy}
                  >
                    <span>🧭</span>
                    <strong>{isAr ? "إلى أين يا بشمهندس معتصم؟" : "Where to next, Eng. Mutasim?"}</strong>
                    <span className="lfp-wave">🌊</span>
                  </button>

                  <div className="laith-quick-links">
                    <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="lql-btn wa">
                      <WhatsappIcon size={14} />
                      <span>{isAr ? "واتساب مباشر" : "WhatsApp"}</span>
                    </a>
                    <a href="/Mutasim_Makin_CV_Reordered.pdf" target="_blank" rel="noreferrer" className="lql-btn cv">
                      <Download size={13} />
                      <span>{isAr ? "السيرة الذاتية PDF" : "Download CV"}</span>
                    </a>
                  </div>
                </div>
              ) : (
                laithMsgs.map((m, idx) => (
                  <div key={idx} className={`laith-msg-row ${m.role}`}>
                    {m.role === "bot" && (
                      <img src="/hw3d-drone.png" alt="" className="laith-msg-ava" width={24} height={24} />
                    )}
                    <div className={`laith-bubble ${m.role}`}>
                      {m.text.split("\n").map((line, li) => (
                        <p key={li}>{renderLaithLine(line)}</p>
                      ))}
                      {m.role === "bot" && (
                        <button
                          type="button"
                          className="laith-copy-msg"
                          onClick={() => {
                            navigator.clipboard?.writeText(m.text.replace(/\*\*/g, ""));
                            setToast(isAr ? "تم نسخ الرد" : "Reply copied");
                            setTimeout(() => setToast(""), 2000);
                          }}
                          title={isAr ? "نسخ الرد" : "Copy reply"}
                        >
                          <Copy size={11} />
                          <span>{isAr ? "نسخ" : "Copy"}</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}

              {laithBusy && (
                <div className="laith-msg-row bot">
                  <img src="/hw3d-drone.png" alt="" className="laith-msg-ava" width={24} height={24} />
                  <div className="laith-bubble bot laith-typing" aria-label="Typing">
                    <span /><span /><span />
                  </div>
                </div>
              )}
              <div ref={laithEndRef} />
            </div>

            {laithMsgs.length > 0 && (
              <div className="laith-chips">
                {laithQuickPrompts.map((q) => (
                  <button key={q} type="button" onClick={() => sendLaithMessage(q)} disabled={laithBusy}>
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form
              className="laith-form"
              onSubmit={(e) => {
                e.preventDefault();
                sendLaithMessage();
              }}
            >
              <input
                type="text"
                value={laithInput}
                onChange={(e) => setLaithInput(e.target.value)}
                placeholder={isAr ? "اسأل ليث عن معتصم ومشاريعه..." : "Ask Laith about Mutasim & his work..."}
                disabled={laithBusy}
              />
              <button type="submit" disabled={laithBusy || !laithInput.trim()} aria-label={isAr ? "إرسال" : "Send"}>
                <Send size={15} />
              </button>
            </form>
          </div>
        )}

        {!laithOpen && laithTip && (
          <div className="laith-welcome-tip">
            <button
              type="button"
              className="lwt-close"
              onClick={() => setLaithTip(false)}
              aria-label="Dismiss"
            >
              <X size={12} />
            </button>
            <button
              type="button"
              className="lwt-body"
              onClick={() => {
                setLaithTip(false);
                setLaithOpen(true);
              }}
            >
              <span className="lwt-dot" />
              <span>{isAr ? "مرحباً! أنا ليث — اسألني عن م. معتصم" : "Hi! I'm Laith — Ask me about Mutasim"}</span>
            </button>
          </div>
        )}

        <button
          type="button"
          className={`laith-drone-launcher ${laithOpen ? "is-open" : ""}`}
          onClick={() => {
            setLaithTip(false);
            setLaithOpen((v) => !v);
          }}
          aria-label={isAr ? "افتح المساعد الذكي ليث" : "Open Laith AI Assistant"}
          title={isAr ? "ليث · المساعد الذكي" : "Laith · AI Assistant"}
        >
          {/* Optical Tracking Beam & Reticle HUD */}
          <span className="laith-scan-cone" aria-hidden="true" />
          <span className="laith-tracker-hud" aria-hidden="true">
            <span className="lth-ring" />
            <span className="lth-lens" />
          </span>

          {/* Flying + Micro-Vibrating Transparent 3D VTOL Drone */}
          <span className="laith-drone-flight">
            <img
              src="/hw3d-drone.png"
              alt="Laith VTOL Drone AI"
              className="laith-drone-img"
              width={92}
              height={92}
            />
          </span>

          <span className="laith-tag-pill">
            <i className="laith-tag-dot" />
            <span>{isAr ? "ليث · AI" : "LAITH · AI"}</span>
          </span>
        </button>
      </div>

      <audio id="archiveOpenAudio" src="/audio/archive-open.wav" preload="auto" playsInline />
      <audio id="folderOpenAudio" src="/audio/folder-open.wav" preload="auto" playsInline />
      <audio id="chatOpenAudio" src="/audio/chat-open.wav" preload="auto" playsInline />
      <audio id="laithChimeAudio" src="/audio/chime.wav" preload="auto" playsInline />

      {/* FLOATING QUICK-CONTACT STACK (OFFICIAL BRAND ICONS: LINKEDIN, EMAIL & WHATSAPP) */}
      <div className="floating-contact-dock" aria-label={isAr ? "التواصل المباشر السريع" : "Quick Direct Contact"}>
        <a
          href="https://www.linkedin.com/in/mutasim-makin-alkamil-023879282"
          target="_blank"
          rel="noreferrer"
          className="dock-fab dock-li"
          title="LinkedIn · Mutasim Makin Alkamil"
          aria-label={isAr ? "حساب لينكدإن" : "LinkedIn Profile"}
        >
          <LinkedinIcon size={19} />
        </a>
        <a
          href={`mailto:${EMAIL_ADDR}`}
          className="dock-fab dock-email"
          title={EMAIL_ADDR}
          aria-label={isAr ? "مراسلة عبر البريد الإلكتروني" : "Send Email"}
        >
          <Mail size={19} />
        </a>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          className="dock-fab dock-wa"
          title="WhatsApp +966 59 915 1905"
          aria-label={isAr ? "تواصل مباشر عبر واتساب" : "Chat on WhatsApp"}
        >
          <WhatsappIcon size={24} />
        </a>
      </div>

      {/* COPY CONFIRMATION TOAST */}
      {toast && (
        <div className="mm-toast" role="status" aria-live="polite">
          <Check size={15} />
          <span>{toast}</span>
        </div>
      )}

      {/* LEFT SLIDE-OVER ACADEMIC JOURNEY DRAWER */}
      <AcademicJourneyDrawer
        open={academicOpen}
        onClose={() => setAcademicOpen(false)}
        isAr={isAr}
      />
    </main>
  );
}

export default function Home() {
  return <PortfolioApp initialLang="en" />;
}
