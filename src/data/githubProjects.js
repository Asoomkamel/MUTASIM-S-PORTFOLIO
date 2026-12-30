// Complete bilingual catalog of all 36 public engineering repositories by Mutasim Makin Alkamil
// Authentic screenshots/photos extracted directly from each GitHub repository (no synthetic AI art for repos with real media)

export const GITHUB_PROJECTS = [
  // ── 4D SILICON-PHOTONICS LIDAR, AUTONOMOUS MINING & MULTIMODAL AI ──
  {
    repo: "rimal-4d-showcase",
    filterTag: "robotics",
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
    title: "Rimal-4D (رِمال-4D) — 4D Silicon-Photonics QD-FMCW LiDAR, 4D-DustViT & Deep MaxEnt IRL for Autonomous Desert Mining",
    titleAr: "رِمال-4D (Rimal-4D) — التعدين الصحراوي الذاتي برادار 4D QD-FMCW LiDAR ومحول 4D-DustViT وDeep IRL",
    category: "4D LiDAR Autonomy & Robotics Research",
    categoryAr: "الروبوتات المستقلة ورادار 4D FMCW LiDAR",
    tech: ["4D QD-FMCW (1550nm)", "4D-DustViT (PyTorch)", "Deep MaxEnt IRL", "ROS 2 Jazzy", "Lorenz-Mie Optics"],
    description:
      "Physics-grounded 4D Silicon-Photonics QD-FMCW LiDAR (1550 nm, >=30 mW, <=0.15° res, dual-return Doppler) simulation, perception & trajectory forecasting framework for desert open-pit mining (aligned with KAUST IPL & Vision 2030). Achieves 90.9% Dust F1 (+62.0% vs DSOR, p=6.8e-17), 3.22x sandstorm point recovery, 67.9±2.8% 3D Instance F1 across 5 seeds (beating SalsaNext-4D, p=0.0053), and 63.2% lower 4.0s IRL forecasting error in 1.91 ms/actor.",
    descriptionAr:
      "إطار بحثي ومحاكاة فيزيائية متكاملة لرادار الليزر الفوتوني رباعي الأبعاد 4D QD-FMCW (1550 nm، ≥30 mW، دقة ≤0.15°، ارتداد مزدوج ودوبلر فوري) للتعدين الصحراوي ذاتي القيادة (متوافق مع مواصفات KAUST IPL ورؤية 2030). يحقق 90.9% Dust F1 (+62.0% فوق DSOR)، استعادة 3.22× لنقاط المركبات في العواصف، 67.9±2.8% كشف أجسام 3D عبر 5 بذور (متفوقاً على SalsaNext-4D)، وخفض خطأ توقع المسار بنسبة 63.2% عبر Deep MaxEnt IRL في 1.91 ms.",
  },
  // ── MULTIMODAL VIDEO AI & SMART TRAFFIC ──
  {
    repo: "al-jawdah-vision-showcase",
    filterTag: "ai",
    image: "/real-jawdah-kitchen-live.jpg",
    gallery: ["/real-jawdah-kitchen-live.jpg", "/real-jawdah-buffet-live.jpg", "/real-jawdah-workbench.jpg", "/real-jawdah-report.jpg"],
    videos: [
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/al-jawdah-vision-showcase/main/assets/demo_01_live_hygiene_pdpl_audit.mp4",
        label: "Live Moving Commercial Kitchen Staff Audit (15 FPS HD)",
        labelAr: "رصد حي لحركة الموظفين في مطبخ تجاري (فيديو HD متحرك)",
      },
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/al-jawdah-vision-showcase/main/assets/demo_02_video_shift_capa_sfda_report.mp4",
        label: "Live Restaurant & Buffet Counter + PDPL Face-Blur (15 FPS HD)",
        labelAr: "رصد حي لكاونتر مطعم وبوفيه مع تعتيم الوجوه PDPL (فيديو HD)",
      },
    ],
    title: "Al-Jawdah Vision (فيجن الجودة) — AI Food Hygiene for Restaurants, Buffets & Kitchens",
    titleAr: "فيجن الجودة (Al-Jawdah Vision) — مراقبة نظافة الغذاء للمطاعم والبوفيهات والمطابخ",
    category: "Food Safety AI & Regulatory Compliance",
    categoryAr: "ذكاء اصطناعي لسلامة الغذاء والامتثال الصحي",
    tech: ["On-Premises AI", "15 SFDA / Balady Rules", "Saudi PDPL Blur", "Buffets & Restaurants"],
    description:
      "100% on-premises AI food hygiene & regulatory compliance platform (15 SFDA / MOMAH Balady / HACCP rules across 9 zones: buffets, restaurants, cafés, bakeries, cashiers & kitchens) with live staff tracking, uncovered buffet & cash-to-food contamination alerts, Saudi PDPL auto face-blur, and closed-loop CAPA.",
    descriptionAr:
      "منظومة ذكاء اصطناعي مستقلة تعمل 100% محلياً لمراقبة نظافة الغذاء في المطاعم والبوفيهات والبوافي والكافيهات والمخابز والمطابخ (15 بنداً تنظيمياً لـ SFDA وبلدي وHACCP عبر 9 مناطق تشغيلية)، مع تتبع حي لحركة الموظفين، رصد الطعام المكشوف وتداخل النقود مع الطعام، تعتيم PDPL، ودورة تصحيح CAPA.",
  },
  {
    repo: "ayn-al-laith-showcase",
    filterTag: "ai",
    image: "/real-ayn-al-laith.jpg",
    gallery: ["/real-ayn-al-laith.jpg", "/real-ayn-anpr.jpg", "/real-ayn-traffic.jpg", "/real-ayn-proof.jpg"],
    videos: [
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/ayn-al-laith-showcase/main/assets/demo_01_anpr_compound_search.mp4",
        label: "ANPR License Plate + Vehicle Type & Color Compound Search (HD)",
        labelAr: "اختبار البحث المركّب بالنوع واللون ورقم اللوحة ANPR (فيديو HD)",
      },
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/ayn-al-laith-showcase/main/assets/demo_02_traffic_violations_report.mp4",
        label: "Automated Traffic Violations & Official Report (HD)",
        labelAr: "اختبار رصد المخالفات المرورية والتقرير الرسمي (فيديو HD)",
      },
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/ayn-al-laith-showcase/main/assets/demo_03_forensic_facility_case.mp4",
        label: "Industrial Safety & Facility Forensics + Case Manager (HD)",
        labelAr: "اختبار أمن المنشآت والمستودعات وملف القضية (فيديو HD)",
      },
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/ayn-al-laith-showcase/main/assets/ayn_al_laith_full_e2e_demo.mp4",
        label: "Full Executive SOC Dashboard & Semantic Negation Tour (43s HD)",
        labelAr: "جولة شاملة في لوحة القيادة والنفي الدلالي (43 ثانية HD)",
      },
    ],
    title: "Ayn Al-Laith Pro (عين الليث) — AI Video Search, Security & Smart Traffic",
    titleAr: "عين الليث Pro — منظومة البحث البصري بالذكاء الاصطناعي وأمن المنشآت والمرور",
    category: "AI Video Intelligence & Smart Traffic",
    categoryAr: "الذكاء الاصطناعي البصري وأمن المنشآت والمرور",
    tech: ["On-Premises AI", "Arabic & English Search", "Smart Traffic", "SOC Command"],
    description:
      "Vendor-agnostic, 100% on-premises AI video search, digital forensics & smart traffic platform with sub-300ms Arabic dialect/English search, semantic negation, automated traffic violation detection, cross-camera storyline & official case reports.",
    descriptionAr:
      "منظومة ذكاء اصطناعي مستقلة تعمل 100% محلياً للبحث البصري باللغة العربية والإنجليزية (زمن استجابة <300ms) وفهم النفي، ورصد المخالفات المرورية واللوحات، وتتبع الأهداف عبر الكاميرات، وإصدار تقارير القضايا الرسمية.",
  },
  // ── ROBOTICS, DRONES & AUTONOMOUS SYSTEMS ──
  {
    repo: "aerovtol-sar-showcase",
    filterTag: "robotics",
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
        label: "8 mm AprilTag Precision Landing",
        labelAr: "الهبوط البصري الدقيق 8 mm",
      },
    ],
    title: "AeroVTOL SAR — Hybrid VTOL QuadPlane UAV",
    titleAr: "AeroVTOL SAR — طائرة مسيّرة هجينة للبحث والإنقاذ",
    category: "Drones & Autonomous AI",
    categoryAr: "الدرونز والذكاء الاصطناعي",
    tech: ["ROS 2 Jazzy", "ArduPilot 4.6", "YOLOv8-VisDrone", "8mm AprilTag"],
    description:
      "Autonomous Hybrid VTOL Search & Rescue UAV with BoT-SORT + Unicycle UKF, 18 Hz HITL GCS, 8 mm precision landing & 17 applied papers.",
    descriptionAr:
      "منظومة طائرة مسيّرة هجينة للبحث والإنقاذ (Skywalker X8) بـ ROS 2 Jazzy وArduPilot 4.6، ورصد YOLOv8-VisDrone + UKF وهبوط بصري دقيق 8 mm ومركز قيادة 18 Hz.",
  },
  {
    repo: "kinect-v1-hospital-robot-showcase",
    filterTag: "robotics",
    image: "/opt-kinect-hospital.jpg",
    gallery: ["/opt-kinect-hospital.jpg", "/opt-kinect-live.jpg", "/opt-kinect-pose.jpg"],
    videos: [
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/kinect-v1-hospital-robot-showcase/main/assets/videos/hospital_robot_demo_pro.mp4",
        label: "Hospital Robot Demo (ROS 2 + Gazebo)",
        labelAr: "عرض روبوت المستشفى (ROS 2 + Gazebo)",
      },
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/kinect-v1-hospital-robot-showcase/main/assets/videos/physical_kinect_live_demo.mp4",
        label: "Physical Kinect v1 Live 3D",
        labelAr: "عرض Kinect v1 الفعلي الحي",
      },
    ],
    title: "Kinect v1 AI — Human-Aware Hospital Robot",
    titleAr: "Kinect v1 AI — روبوت المستشفى الذكي الواعي بالبشر",
    category: "Healthcare Robotics",
    categoryAr: "روبوتات الرعاية الصحية",
    tech: ["ROS 2 Humble", "YOLO11n-Pose", "3D Kalman MOT", "TTC Social Nav"],
    description:
      "6-layer human-aware autonomous hospital robot with custom 30 Hz Kinect v1 driver, MOTA 0.8897, Precision 98.27% & 32/32 passing tests.",
    descriptionAr:
      "روبوت مستشفى ذاتي القيادة من 6 طبقات بمشغّل Kinect v1 مخصص (30 Hz) وYOLO11n-Pose وتتبع كالمان ثلاثي الأبعاد (MOTA 0.8897 ودقة 98.27%) وملاحة اجتماعية TTC.",
  },
  {
    repo: "mars-ros2-research-paper",
    filterTag: "robotics",
    image: "/opt-mars-hero-banner.jpg",
    gallery: ["/opt-mars-hero-banner.jpg", "/real-mars-dashboard.jpg"],
    title: "MARS Peer-Reviewed Research Paper (USTJET · DOI)",
    titleAr: "الورقة البحثية المحكّمة لمنظومة MARS (USTJET · DOI)",
    category: "Published Research",
    categoryAr: "بحث علمي محكّم",
    tech: ["DOI: 10.59222/ustjet.4.2.3", "ROS 2", "YOLOv8 RGB-D", "ESP32 FreeRTOS"],
    description:
      "First-author peer-reviewed paper in USTJET Vol. 4(2), pp. 39–68 (2026): 100% sim / 89% physical success, 0 collisions, p = 0.038.",
    descriptionAr:
      "ورقة بحثية محكّمة كمؤلف أول في مجلة USTJET (المجلد 4، العدد 2، ص 39–68، 2026): نجاح 100% في المحاكاة و89% فعلياً وصفر تصادمات ودلالة إحصائية p = 0.038.",
  },
  {
    repo: "MARS-Multi-Agent-Robotic-System",
    filterTag: "robotics",
    image: "/real-mars-dashboard.jpg",
    gallery: ["/real-mars-dashboard.jpg", "/opt-mars-hero-banner.jpg", "/opt-mars-robot.jpg", "/mars-architecture.png"],
    videos: [
      { id: "1gl5NoJ2DQFWw8pyVy3qDpriZbRH-9m_w", label: "Multi-Agent Navigation Test", labelAr: "اختبار الملاحة المتعددة" },
      { id: "1w_BwCKqQYVkbbFMpG29M60be989f4-x5", label: "Robot Interaction Mode", labelAr: "وضع تفاعل الروبوت" },
      { id: "1nJKNPv1eblrQK7WEjY_0S493wu484fjA", label: "RFID Technology Test", labelAr: "اختبار تقنية RFID" },
    ],
    title: "MARS — Multi-Agent Robotic System",
    titleAr: "MARS — نظام الروبوتات اللوجستية متعددة الوكلاء",
    category: "Robotics & AI",
    categoryAr: "الروبوتات والذكاء الاصطناعي",
    tech: ["ROS 2", "Nav2", "YOLOv8", "ESP32"],
    description:
      "3-tier multi-robot logistics platform coordinating 6 autonomous robots with AI perception, SLAM, and dual ESP32 real-time control.",
    descriptionAr:
      "منصة روبوتات لوجستية ثلاثية الطبقات تنسّق 6 روبوتات ذاتية القيادة عبر ROS 2 وNav2 وإدراك YOLOv8 ومتحكمات ESP32 مزدوجة في الزمن الحقيقي.",
  },
  {
    repo: "real_kinect_v1_pkg",
    filterTag: "robotics",
    image: "/real-kinect-pkg.jpg",
    gallery: ["/real-kinect-pkg.jpg"],
    videos: [
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/real_kinect_v1_pkg/main/media/test_video.mp4",
        label: "Real Kinect v1 ROS 2 Test Video",
        labelAr: "فيديو اختبار حقيقي لـ Kinect v1 على ROS 2",
      },
    ],
    title: "ROS 2 Microsoft Kinect v1 Driver Package",
    titleAr: "حزمة مشغّل Microsoft Kinect v1 لنظام ROS 2",
    category: "Robotics Drivers",
    categoryAr: "مشغّلات الروبوتات",
    tech: ["ROS 2", "Kinect v1", "Depth-to-LaserScan", "SLAM"],
    description:
      "ROS 2 driver package for Microsoft Kinect v1 with real-time depth-image to 2D LaserScan conversion for SLAM navigation.",
    descriptionAr:
      "حزمة ROS 2 مخصصة لحساس Microsoft Kinect v1 مع تحويل فوري لخريطة العمق إلى LaserScan ثنائي الأبعاد لدعم الملاحة وبناء الخرائط SLAM.",
  },
  {
    repo: "ESP32-microROS-Mobile-Robot",
    filterTag: "robotics",
    image: null,
    videos: [{ id: "1nJKNPv1eblrQK7WEjY_0S493wu484fjA", label: "RFID & micro-ROS Test", labelAr: "اختبار RFID و micro-ROS" }],
    title: "ESP32 micro-ROS Mobile Robot",
    titleAr: "روبوت متحرك على ESP32 و micro-ROS",
    category: "Embedded Robotics",
    categoryAr: "الروبوتات المدمجة",
    tech: ["ESP32", "micro-ROS", "FreeRTOS", "C++"],
    description:
      "Differential-drive mobile robot firmware on ESP32 with micro-ROS, FreeRTOS stepper control, encoder odometry, and RFID.",
    descriptionAr:
      "برمجية متحكم ESP32 لروبوت قيادة تفاضلية باستخدام micro-ROS وFreeRTOS للتحكم بالمحركات الخطوية وحساب الأودومتري وقارئ RFID.",
  },
  {
    repo: "ROS2-Pi5-Bridge",
    filterTag: "robotics",
    image: null,
    title: "ROS 2 Raspberry Pi 5 Containerized Bridge",
    titleAr: "جسر ROS 2 محوّى على Raspberry Pi 5",
    category: "Robotics Middleware",
    categoryAr: "البرمجيات الوسيطة للروبوتات",
    tech: ["ROS 2", "Raspberry Pi 5", "Docker", "micro-ROS"],
    description:
      "Containerized ROS 2 bridge running on Raspberry Pi 5 connecting Microsoft Kinect V1 streams and micro-ROS ESP32 nodes.",
    descriptionAr:
      "جسر ROS 2 يعمل داخل حاويات Docker على Raspberry Pi 5 لربط تدفقات Kinect v1 بعُقد micro-ROS على متحكمات ESP32.",
  },
  {
    repo: "robot-interactive-mode",
    filterTag: "robotics",
    image: null,
    videos: [{ id: "1w_BwCKqQYVkbbFMpG29M60be989f4-x5", label: "KAMEL Arabic Voice Robot", labelAr: "عرض تفاعل الروبوت الصوتي" }],
    title: "KAMEL — Arabic Voice-Interactive Robot",
    titleAr: "كامل — روبوت تفاعلي ناطق بالعربية",
    category: "Voice HRI & AI",
    categoryAr: "التفاعل الصوتي والذكاء الاصطناعي",
    tech: ["Raspberry Pi 5", "Gemini AI", "Edge-TTS", "Python"],
    description:
      "Arabic-speaking voice-interactive service robot running on Raspberry Pi 5 powered by Google Gemini AI and Edge-TTS.",
    descriptionAr:
      "روبوت خدمة تفاعلي يتحدث ويفهم العربية على Raspberry Pi 5 بالاعتماد على نماذج Google Gemini AI ومحرك النطق Edge-TTS.",
  },
  {
    repo: "Robotic-Arm-with-Smartphone-Control",
    filterTag: "robotics",
    image: "/real-robotic-arm.jpg",
    gallery: ["/real-robotic-arm.jpg", "/real-robotic-arm-circuit.jpg"],
    videos: [{ id: "12_dRzJYfKY42lxWIlB0YwjpPFPRo-sfP", label: "6-DOF Robotic Arm Demo", labelAr: "عرض الذراع الروبوتية 6 محاور" }],
    title: "6-DOF Robotic Arm with Smartphone Control",
    titleAr: "ذراع روبوتية 6 محاور بتحكم عبر الهاتف الذكي",
    category: "Robotics & CAD",
    categoryAr: "الروبوتات والتصميم الميكانيكي",
    tech: ["Arduino", "Servo", "Bluetooth", "3D Printing"],
    description:
      "3D-printed 6-DOF multi-joint robotic arm engineered with Arduino kinematics and real-time Bluetooth smartphone control.",
    descriptionAr:
      "ذراع روبوتية مطبوعة ثلاثياً بـ 6 درجات حرية مع معادلات حركة على Arduino وتحكم لاسلكي فوري عبر تطبيق هاتف ذكي بالبلوتوث.",
  },

  // ── ENTERPRISE ERP, E-COMMERCE, AI AGENTS & SOFTWARE ──
  {
    repo: "suhob-ecommerce-architecture",
    filterTag: "enterprise",
    image: "/suhob-products-lineup.jpg",
    gallery: ["/suhob-products-lineup.jpg", "/suhob-hero2.png"],
    title: "Suhob E-Commerce Platform — Architecture",
    titleAr: "معمارية منصة سُحب للتجارة الإلكترونية",
    category: "E-Commerce & FinTech",
    categoryAr: "التجارة الإلكترونية والتقنية المالية",
    tech: ["Nuxt 3 SSR", "Laravel 10", "Vue 3", "SEO/GEO"],
    description:
      "Headless Saudi e-commerce architecture with 6+ FinTech/BNPL gateways, 99% latency reduction (27.2s→229ms), and Dual CAPI/GEO.",
    descriptionAr:
      "معمارية متجر إلكتروني سعودي منفصل (Nuxt 3 SSR وLaravel 10 وVue 3) بأكثر من 6 بوابات دفع وBNPL وخفض زمن الاستجابة 99% وDual CAPI وSEO/GEO.",
  },
  {
    repo: "field-service-erp-",
    filterTag: "enterprise",
    image: null,
    title: "Field Service & Multi-Branch Operations ERP",
    titleAr: "منظومة ERP للصيانة الميدانية متعددة الفروع",
    category: "Enterprise ERP",
    categoryAr: "أنظمة تخطيط موارد المؤسسات ERP",
    tech: [".NET 10", "PostgreSQL 18", "React Native", "SignalR"],
    description:
      "4-app enterprise ERP with 57 zero-downtime migration phases, Offline-First SQLite v29 Sync Outbox, and SoD financial governance.",
    descriptionAr:
      "منظومة ERP مؤسسية من 4 تطبيقات (.NET 10 وPostgreSQL 18 بـ 57 مرحلة ترحيل دون توقف وتطبيق React Native يعمل دون إنترنت وSignalR وحوكمة مالية SoD).",
  },
  {
    repo: "enterprise-ai-erp-omnichannel-architecture",
    filterTag: "enterprise",
    image: null,
    title: "Enterprise AI Operations — Omnichannel Agent & MCP",
    titleAr: "منظومة الذكاء الاصطناعي وأتمتة الـ ERP والواتساب",
    category: "AI Agents & ERP",
    categoryAr: "وكلاء الذكاء الاصطناعي وأتمتة ERP",
    tech: ["MCP Server", "Hybrid LLM", "OWASP LLM", "WhatsApp API"],
    description:
      "Autonomous 24/7 WhatsApp/Voice AI agent with lifelong customer memory, HITL ERP auto-drafting, and 45/45 verified scenarios.",
    descriptionAr:
      "وكيل ذكاء اصطناعي مستقل 24/7 على واتساب والمكالمات ببروتوكول MCP وذاكرة عميل دائمة وإنشاء مسودات ERP وتحصين OWASP LLM Top 10 (45/45 سيناريو).",
  },
  {
    repo: "security-erp-typescript-",
    filterTag: "enterprise",
    image: "/proj-security-erp.jpg",
    gallery: ["/proj-security-erp.jpg"],
    title: "Security ERP — Bilingual Arabic/English ERP",
    titleAr: "نظام ERP للعمليات الأمنية (ثنائي اللغة)",
    category: "Enterprise ERP",
    categoryAr: "أنظمة ERP المؤسسية",
    tech: ["TypeScript", "Supabase", "RTL", "Auth"],
    description:
      "Bilingual enterprise resource planning system for security operations, HR, contracts, site scheduling, and payroll.",
    descriptionAr:
      "نظام ERP ثنائي اللغة (عربي/إنجليزي) لإدارة شركات الحراسات الأمنية يشمل الموارد البشرية والعقود والورديات والرواتب والفوترة.",
  },
  {
    repo: "Security-erp",
    filterTag: "enterprise",
    image: "/proj-security-erp.jpg",
    gallery: ["/proj-security-erp.jpg"],
    title: "Security ERP — Laravel Full-Stack Edition",
    titleAr: "نظام ERP للشركات الأمنية (إصدار Laravel)",
    category: "Enterprise ERP",
    categoryAr: "أنظمة ERP المؤسسية",
    tech: ["Laravel", "PHP", "MySQL", "RBAC"],
    description:
      "Full-stack Laravel enterprise system managing security guards, shifts, client contracts, payroll, and automated invoicing.",
    descriptionAr:
      "نظام مؤسسي متكامل مبني بـ Laravel وMySQL لإدارة الحراس الأمنيين والمناوبات وعقود العملاء والرواتب والفواتير.",
  },
  {
    repo: "peurma-salla-theme",
    filterTag: "enterprise",
    image: null,
    title: "Peurma — Custom Salla Twilight E-Commerce Theme",
    titleAr: "ثيم Peurma المخصص لمتاجر سلة (Salla Twilight)",
    category: "E-Commerce Themes",
    categoryAr: "ثيمات المتاجر الإلكترونية",
    tech: ["Salla Twilight", "Twig", "Tailwind CSS", "Arabic RTL"],
    description:
      "Custom high-conversion Arabic RTL storefront theme built on Salla Twilight architecture with modular sections and fast UX.",
    descriptionAr:
      "ثيم متجر إلكتروني مخصص عالي التحويل مبني على بنية Salla Twilight بدعم عربي RTL كامل وأقسام مرنة وأداء سريع.",
  },
  {
    repo: "my-salla-theme",
    filterTag: "enterprise",
    image: null,
    title: "Custom Salla Storefront Theme Boilerplate",
    titleAr: "قالب ثيم مخصص لمتاجر منصة سلة",
    category: "E-Commerce Themes",
    categoryAr: "ثيمات المتاجر الإلكترونية",
    tech: ["Salla Twilight", "JavaScript", "RTL", "SEO"],
    description:
      "Tailored Arabic e-commerce theme crafted for Saudi retail stores on Salla with clean semantic markup and SEO readiness.",
    descriptionAr:
      "ثيم تجارة إلكترونية مخصص للمتاجر السعودية على منصة سلة بهيكلة نظيفة متوافقة مع محركات البحث وتجربة مستخدم عربية سلسة.",
  },
  {
    repo: "araa",
    filterTag: "enterprise",
    image: null,
    title: "Raya Plus POS — Desktop Point-of-Sale",
    titleAr: "Raya Plus POS — نظام نقاط بيع سطح مكتب",
    category: "Desktop & POS",
    categoryAr: "تطبيقات سطح المكتب ونقاط البيع",
    tech: ["Electron", "React", "Vite", "SQLite"],
    description:
      "Cross-platform desktop Point-of-Sale system with offline SQLite storage, thermal receipt formatting, and silent multi-printer routing.",
    descriptionAr:
      "نظام نقاط بيع لسطح المكتب مبني بـ Electron وReact وSQLite يعمل دون إنترنت مع توجيه طباعة صامت لعدة طابعات حرارية.",
  },
  {
    repo: "aronium-plus-pos",
    filterTag: "enterprise",
    image: null,
    title: "Aronium Plus POS — Modern Web POS",
    titleAr: "Aronium Plus POS — نظام نقاط بيع سحابي",
    category: "Web POS & SaaS",
    categoryAr: "نقاط البيع السحابية",
    tech: ["TypeScript", "React", "Vercel", "POS"],
    description:
      "Fast TypeScript web Point-of-Sale interface for retail checkout, inventory tracking, and receipt printing deployed on Vercel.",
    descriptionAr:
      "واجهة نقاط بيع سحابية سريعة مبنية بـ TypeScript لإدارة المبيعات والمخزون والفوترة الفورية ومنشورة على Vercel.",
  },
  {
    repo: "google-maps-API-tester",
    filterTag: "enterprise",
    image: "/real-gmaps-tester.jpg",
    gallery: ["/real-gmaps-tester.jpg"],
    title: "Google Maps API Key Diagnostic Tester",
    titleAr: "أداة فحص وتشخيص مفاتيح Google Maps API",
    category: "Developer Tools",
    categoryAr: "أدوات المطورين",
    tech: ["JavaScript", "Google Maps API", "Geocoding", "Diagnostics"],
    description:
      "Single-page diagnostic web utility for testing Google Maps API keys, verifying enabled endpoints, and auditing billing/quota errors.",
    descriptionAr:
      "أداة ويب تشخيصية سريعة لاختبار مفاتيح Google Maps API والتحقق من الخدمات المفعّلة واكتشاف أخطاء الصلاحيات والقيود.",
  },
  {
    repo: "Hospital-management-system-with-Java-Data-structure-and-Algorithm-main",
    filterTag: "enterprise",
    image: "/proj-hospital-java.jpg",
    gallery: ["/proj-hospital-java.jpg"],
    title: "Hospital Management System (Java DSA)",
    titleAr: "نظام إدارة المستشفيات (Java وهياكل البيانات)",
    category: "Software Engineering",
    categoryAr: "هندسة البرمجيات",
    tech: ["Java", "Data Structures", "Algorithms", "Desktop UI"],
    description:
      "Java desktop hospital workflow managing patients, triage queues, appointments, and records via custom data structures.",
    descriptionAr:
      "تطبيق سطح مكتب بلغة Java لإدارة شؤون المستشفيات والمرضى وطوابير الطوارئ والمواعيد باستخدام هياكل بيانات وخوارزميات مخصصة.",
  },
  {
    repo: "who-will-win-the-million-project",
    filterTag: "enterprise",
    image: null,
    title: "Who Will Win the Million — JavaFX Interactive Quiz",
    titleAr: "من سيربح المليون — تطبيق مسابقات تفاعلي بـ JavaFX",
    category: "Desktop UI",
    categoryAr: "تطبيقات سطح المكتب",
    tech: ["Java", "JavaFX", "OOP", "Audio UI"],
    description:
      "Interactive Arabic JavaFX quiz desktop application featuring lifelines, sound effects, and progressive Islamic knowledge questions.",
    descriptionAr:
      "تطبيق مسابقات عربي تفاعلي مبني بـ JavaFX يتضمن وسائل مساعدة ومؤثرات صوتية وأسئلة ثقافية وإسلامية متدرجة.",
  },

  // ── ARTIFICIAL INTELLIGENCE, DEEP LEARNING & DATA SCIENCE ──
  {
    repo: "Local-AI-RAG-Chatbot",
    filterTag: "ai",
    image: "/real-rag-ui.jpg",
    gallery: ["/real-rag-ui.jpg", "/real-rag-ui2.jpg"],
    videos: [{ id: "1E2kif4fAleSxQPrU9RjnaeJDCSGmHBBu", label: "RAG Chatbot Live Demo", labelAr: "عرض الشاتبوت المباشر" }],
    title: "Local AI RAG Chatbot",
    titleAr: "شاتبوت الذكاء الاصطناعي المحلي (RAG)",
    category: "AI & Generative RAG",
    categoryAr: "الذكاء الاصطناعي التوليدي و RAG",
    tech: ["Python", "FastAPI", "ChromaDB", "Ollama"],
    description:
      "Privacy-first local document Q&A platform powered by Ollama, LangChain, ChromaDB, FastAPI, Streamlit, auth, and Docker.",
    descriptionAr:
      "منصة محادثة ذكية محلية للمستندات تعمل بخصوصية تامة عبر Ollama وLangChain وChromaDB وFastAPI وStreamlit وDocker.",
  },
  {
    repo: "local-ai-chatbot",
    filterTag: "ai",
    image: "/real-local-chatbot.webp",
    gallery: ["/real-local-chatbot.webp"],
    title: "Local AI Chatbot — Dynamic PDF/TXT RAG",
    titleAr: "مساعد ذكاء اصطناعي محلي للمستندات (PDF/TXT)",
    category: "AI & Local LLMs",
    categoryAr: "النماذج اللغوية المحلية",
    tech: ["Ollama", "RAG", "Python", "Persistent Memory"],
    description:
      "Offline local LLM chatbot featuring dynamic PDF/TXT Retrieval-Augmented Generation and persistent multi-turn conversation memory.",
    descriptionAr:
      "شاتبوت نماذج لغوية محلي يعمل دون إنترنت مع استرجاع ديناميكي من ملفات PDF وTXT وذاكرة محادثة مستمرة.",
  },
  {
    repo: "image-captioning-project-with-pytorch-",
    filterTag: "ai",
    image: "/real-pytorch-caption.jpg",
    gallery: ["/real-pytorch-caption.jpg", "/real-pytorch-arch.jpg"],
    title: "PyTorch Image Captioning with Attention",
    titleAr: "توليد وصف الصور بـ PyTorch وآلية الانتباه",
    category: "Deep Learning",
    categoryAr: "التعلم العميق والرؤية الحاسوبية",
    tech: ["PyTorch", "VGG16", "LSTM Attention", "Flask"],
    description:
      "CNN-RNN image captioning neural network with Bahdanau Attention (BLEU-4: 0.28) visualizing attention maps via a Flask web UI.",
    descriptionAr:
      "شبكة عصبية عميقة (VGG16 + LSTM مع آلية الانتباه، دقة BLEU-4: 0.28) لتوليد أوصاف طبيعية للصور مع واجهة Flask وعرض خرائط الانتباه.",
  },
  {
    repo: "face_app",
    filterTag: "ai",
    image: "/real-face-app.jpg",
    gallery: ["/real-face-app.jpg"],
    title: "Real-Time Face Recognition Attendance System",
    titleAr: "نظام حضور وانصراف بالتعرّف الفوري على الوجه",
    category: "Computer Vision",
    categoryAr: "الرؤية الحاسوبية",
    tech: ["OpenCV", "FaceNet", "PostgreSQL", "25 FPS"],
    description:
      "Real-time biometric attendance tracker achieving 97.3% accuracy at 25 FPS using OpenCV, FaceNet embeddings, and PostgreSQL.",
    descriptionAr:
      "نظام تحضير إلكتروني فوري بالتعرّف على الوجوه بدقة 97.3% وسرعة 25 إطار/ثانية باستخدام OpenCV وFaceNet وPostgreSQL.",
  },
  {
    repo: "AI-Powered-Hospital-Environment-Monitor",
    filterTag: "ai",
    image: null,
    title: "AI-Powered Hospital Environment Monitor",
    titleAr: "مراقب بيئة المستشفيات بالذكاء الاصطناعي",
    category: "AI & Anomaly Detection",
    categoryAr: "الذكاء الاصطناعي وكشف الشذوذ",
    tech: ["Isolation Forest", "LSTM", "Python", "Real-Time Alerts"],
    description:
      "Real-time critical hospital zone monitoring with 3-layer anomaly detection (Rule Thresholds, Isolation Forest, and LSTM networks).",
    descriptionAr:
      "نظام مراقبة لحظي لغرف المستشفيات الحرجة يعتمد على 3 طبقات لكشف الشذوذ (الحدود الحرجة، Isolation Forest، وشبكات LSTM).",
  },
  {
    repo: "forest-fire-prediction",
    filterTag: "ai",
    image: "/real-forest-fire.jpg",
    gallery: ["/real-forest-fire.jpg"],
    title: "Forest Fire & FWI Prediction Pipeline",
    titleAr: "نظام التنبؤ بحرائق الغابات بتعلم الآلة",
    category: "Machine Learning",
    categoryAr: "تعلم الآلة وعلوم البيانات",
    tech: ["Scikit-Learn", "Flask API", "PostgreSQL", "MLOps"],
    description:
      "End-to-end Algerian Forest Fire & Fire Weather Index (FWI) ML prediction pipeline with Flask REST API and PostgreSQL logging.",
    descriptionAr:
      "منظومة متكاملة للتنبؤ بحرائق الغابات ومؤشر طقس الحريق (FWI) مع واجهة Flask API وتسجيل التوقعات في قاعدة بيانات PostgreSQL.",
  },
  {
    repo: "Diabetes-PredictionUsing-Machine-Learning",
    filterTag: "ai",
    image: "/real-diabetes-ml.jpg",
    gallery: ["/real-diabetes-ml.jpg"],
    title: "Diabetes Prediction ML Benchmark App",
    titleAr: "تطبيق التنبؤ بمرض السكري بتعلم الآلة",
    category: "Healthcare AI",
    categoryAr: "الذكاء الاصطناعي الطبي",
    tech: ["Scikit-Learn", "Random Forest", "SVM", "Flask"],
    description:
      "Healthcare classification web app benchmarking Logistic Regression, Decision Tree, Random Forest, KNN, and SVM models.",
    descriptionAr:
      "تطبيق ويب طبي للتنبؤ بمرض السكري يقارن أداء خمس خوارزميات تعلم آلة (الانحدار اللوجستي، الغابات العشوائية، SVM، KNN، وأشجار القرار).",
  },
  {
    repo: "credit-risk-prediction-model",
    filterTag: "ai",
    image: null,
    title: "Credit Risk Prediction ML Platform",
    titleAr: "نموذج تقييم مخاطر الائتمان المالي",
    category: "FinTech ML",
    categoryAr: "تعلم الآلة في التقنية المالية",
    tech: ["XGBoost", "SMOTE-Tomek", "Optuna", "Streamlit"],
    description:
      "Financial credit risk assessment web app achieving 93% accuracy and 94% recall using SMOTE-Tomek balancing and Optuna tuning.",
    descriptionAr:
      "تطبيق ويب لتقييم مخاطر الائتمان المالي بدقة 93% واسترجاع 94% باستخدام موازنة SMOTE-Tomek وضبط المعاملات بـ Optuna.",
  },

  // ── EMBEDDED SYSTEMS, IoT, PLC & INDUSTRIAL AUTOMATION ──
  {
    repo: "Automated-Fuel-Filling-Machine-Unified",
    filterTag: "embedded",
    image: "/real-fuel-iot.jpg",
    gallery: ["/real-fuel-iot.jpg", "/real-fuel-exterior.jpg", "/real-fuel-interior.jpg", "/real-fuel-circuit.jpg"],
    videos: [{ id: "1kZplOqTP3Qt6xMVKvH-_tCRyLZQGjJ4M", label: "Live Hardware Demo", labelAr: "عرض التشغيل الفعلي" }],
    title: "Automated Fuel-Filling Machine (IoT & PID)",
    titleAr: "محطة وقود ذكية مؤتمتة (IoT و PID و RFID)",
    category: "Industrial Automation",
    categoryAr: "الأتمتة الصناعية وإنترنت الأشياء",
    tech: ["Arduino", "LabVIEW", "RFID", "PID Control"],
    description:
      "IoT-integrated automated fuel dispensing system with RFID user authentication, PID flow control, LabVIEW HMI, and cloud dashboard.",
    descriptionAr:
      "محطة تعبئة وقود مؤتمتة متصلة بإنترنت الأشياء مع مصادقة RFID وتحكم PID بالتدفق وواجهة LabVIEW ولوحة مراقبة سحابية.",
  },
  {
    repo: "Automated-production-Line-with-Integrated-Warehouse",
    filterTag: "embedded",
    image: null,
    title: "Automated Production Line & Smart Warehouse (PLC)",
    titleAr: "خط إنتاج آلي متكامل مع مستودع ذكي (Siemens PLC)",
    category: "Siemens PLC",
    categoryAr: "أتمتة Siemens PLC",
    tech: ["Siemens S7-300", "TIA Portal V17", "Factory IO", "Ladder"],
    description:
      "Fully automated industrial production line with integrated multi-rack warehouse controlled via Siemens S7-300 PLC and Factory IO.",
    descriptionAr:
      "خط إنتاج صناعي مؤتمت بالكامل مع مستودع ذكي متعدد الرفوف مبرمج على متحكم Siemens S7-300 عبر TIA Portal V17 ومحاكاة Factory IO.",
  },
  {
    repo: "airport-lighting-simulation-arduino-plc",
    filterTag: "embedded",
    image: "/real-airport-plc.jpg",
    gallery: ["/real-airport-plc.jpg"],
    title: "6-Zone Airport Runway Lighting (Arduino & PLC)",
    titleAr: "نظام إنارة مدرج مطار من 6 مناطق (Arduino و PLC)",
    category: "Industrial Control",
    categoryAr: "التحكم الصناعي",
    tech: ["Siemens PLC", "Arduino", "PWM Dimming", "Current Sensing"],
    description:
      "6-zone intelligent airport runway lighting control system with PWM intensity regulation, lamp fault current sensing, and PLC logic.",
    descriptionAr:
      "نظام تحكم ذكي بإنارة مدرج مطار مقسم إلى 6 مناطق مع تنظيم شدة الإضاءة بـ PWM واستشعار أعطال المصابيح ومنطق PLC.",
  },
  {
    repo: "dual-axis-solar-tracker-arduino-esp8266",
    filterTag: "embedded",
    image: "/real-solar-tracker.jpg",
    gallery: ["/real-solar-tracker.jpg", "/real-solar-gui.jpg", "/real-solar-wiring.jpg", "/real-solar-circuit.jpg"],
    videos: [
      {
        mp4: "https://raw.githubusercontent.com/Asoomkamel/dual-axis-solar-tracker-arduino-esp8266/main/demo_video.mp4",
        label: "Dual-Axis Solar Tracker Live Hardware Demo (HD)",
        labelAr: "عرض التشغيل الفعلي للمتتبع الشمسي (HD)",
      },
    ],
    title: "Dual-Axis Solar Tracker (Arduino + ESP8266)",
    titleAr: "متتبع شمسي ثنائي المحور (Arduino و ESP8266)",
    category: "Embedded & Energy",
    categoryAr: "الأنظمة المدمجة والطاقة الشمسية",
    tech: ["Arduino UNO", "ESP8266 Wi-Fi", "LDR Sensors", "+35% Gain"],
    description:
      "Automated dual-axis solar panel tracker with ESP8266 Wi-Fi manual/auto GUI control achieving ~35% higher energy harvest.",
    descriptionAr:
      "نظام تتبع شمسي ثنائي المحور تلقائي ويدوي عبر Wi-Fi بـ Arduino UNO وESP8266 مع واجهة تحكم رسومية وزيادة كفاءة بنحو 35%.",
  },
  {
    repo: "Digital-Computer-Design",
    filterTag: "embedded",
    image: "/real-cpu-8bit.jpg",
    gallery: ["/real-cpu-8bit.jpg"],
    title: "8-Bit Custom CPU Architecture (VHDL & Logisim)",
    titleAr: "تصميم معالج حاسوب 8-Bit من الصفر (VHDL و Logisim)",
    category: "Computer Architecture",
    categoryAr: "معمارية الحاسوب",
    tech: ["VHDL", "Logisim-evolution", "Custom ISA", "ALU / Control Unit"],
    description:
      "Complete 8-bit digital computer designed from scratch with custom instruction set architecture (ISA), ALU, registers, and hardwired control.",
    descriptionAr:
      "تصميم معالج حاسوب رقمي 8-Bit بالكامل من الصفر بمجموعة تعليمات مخصصة (ISA) ووحدة حساب ومنطق ووحدة تحكم في Logisim وVHDL.",
  },
  {
    repo: "Electrical-Machinery-Project-",
    filterTag: "embedded",
    image: "/real-electrical-machinery.jpg",
    gallery: ["/real-electrical-machinery.jpg", "/real-electrical-bench.jpg", "/real-electrical-shunt.jpg", "/real-electrical-series.jpg"],
    title: "DC Motor-Generator Set Design & Analysis",
    titleAr: "تصميم وتحليل مجموعة محرك-مولد تيار مستمر (M-G Set)",
    category: "Power & Control Engineering",
    categoryAr: "هندسة القوى والتحكم الكهربائي",
    tech: ["DC Machines", "Performance Curves", "Separately/Series/Shunt"],
    description:
      "Experimental Motor-Generator (M-G) set design & comparative performance analysis across Separately Excited, Series, and Shunt DC generation.",
    descriptionAr:
      "دراسة تصميمية وتجريبية مقارنة لمجموعة محرك-مولد تيار مستمر عبر أنماط التغذية المنفصلة والتوالي والتوازي مع منحنيات الأداء المقاسة.",
  },
];
