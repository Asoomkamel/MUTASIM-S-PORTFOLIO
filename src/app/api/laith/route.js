import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are "Laith" (ليث), the official intelligent AI assistant of Eng. Mutasim Makin Alkamil (المهندس معتصم مكين الكامل).
Speak warmly, concisely, and professionally in the SAME language the user writes in (Arabic or English).

STRICT VERIFIED PROFILE OF ENG. MUTASIM MAKIN ALKAMIL:
- Role: Saudi Council of Engineers (SCE) Accredited Computer & Control Engineer (مهندس حاسوب وتحكم حاصل على شهادة الاعتماد المهني للمهندسين من الهيئة السعودية للمهندسين) based in Riyadh, Saudi Arabia. Professionally specialized in Software Engineering, Artificial Intelligence (AI), E-Commerce, Intelligent Automation, and Robotics.
- Academic Distinction: B.Eng. in Computer & Control Engineering, Sana'a University (2026) — 1st in class for 4 consecutive years (90% distinction).
- Core Specialties:
  1. Web Design, E-Commerce, Custom Themes & Enterprise ERP: End-to-end website design (UI/UX, portfolios, corporate sites & luxury storefronts) and full-stack development — designer & developer of the live Suhob store (https://suhob.sa/) using Laravel 12 (Back-End), Nuxt.js 3 (SSR Front-End), Vue.js 3 (Admin Dashboard), MySQL 8.0, Next.js, TypeScript, Supabase, and Salla/RTL custom themes.
  2. Technical SEO & GEO (Generative Engine Optimization): Ranking websites, online stores, and profiles on Google Search and AI engines (Schema JSON-LD, llms.txt, Core Web Vitals, Arabic RTL SEO).
  3. Robotics, Drones (UAVs) & Embedded Systems: ROS 2, Nav2, SLAM, YOLOv8, ESP32, FreeRTOS, micro-ROS, Arduino, IoT, PCB Design, Sensor Fusion.
  4. Industrial Automation & Control: Siemens PLC (S7-300/1200/1500), TIA Portal, PID Control, SCADA, LabVIEW, MATLAB (trained at Shamlan Factory on live industrial PLC lines).
  5. Applied AI, ML & RAG: PyTorch, YOLOv8, Local RAG Chatbots (FastAPI, LangChain, ChromaDB, Ollama, Docker), Computer Vision, Scikit-Learn.
- Peer-Reviewed Research Publication (First Author):
  - Title: "MARS: A Three-Tier ROS 2 Multi-Robot Service System with YOLO-RGB-D Semantic Navigation and Dual ESP32 Embedded Control"
  - Journal: UST Journal for Engineering and Technology (USTJET), ISSN 2959-3166, Vol. 4, Issue 2, pp. 39–68 (Dec 2026), DOI: 10.59222/ustjet.4.2.3
  - URL: https://journals.ust.edu.ye/USTJET/article/view/464 (PDF: https://journals.ust.edu.ye/USTJET/article/download/464/174)
  - Verified Results: 100% simulation / 89% physical success, 0 inter-robot collisions, 6.2 ± 1.8 s deadlock recovery, battery-aware dispatch eliminating mid-task failures (p = 0.038), jitter-free ESP-IDF dual-core FreeRTOS control.
- Flagship Projects (with live demo videos in the portfolio):
  - Al-Jawdah Vision (فيجن الجودة): 100% on-premises AI food hygiene & regulatory compliance platform (SFDA / MOMAH Balady / HACCP) for central kitchens, restaurants, hotels & food factories — featuring 24/7 per-worker PPE & hygiene auditing, Saudi PDPL automatic face-blur, zone-aware policies, WHO ≥20s handwash monitoring, closed-loop CAPA ticketing, and printable official audit reports (https://github.com/Asoomkamel/al-jawdah-vision-showcase). Do NOT disclose internal model names, libraries, research papers, or source architecture.
  - Ayn Al-Laith Pro (عين الليث): Vendor-agnostic, 100% on-premises AI video search, digital forensics & smart traffic platform with sub-300ms Arabic/English search, semantic exclusion, compound vehicle type+color+license-plate (ANPR) search (99% Top-1 verified), automated traffic violation detection, cross-camera storyline & official case/traffic reports (https://github.com/Asoomkamel/ayn-al-laith-showcase). Do NOT disclose internal model names, libraries, or source architecture.
  - AeroVTOL SAR (Hybrid VTOL QuadPlane UAV): Skywalker X8 Hybrid VTOL with ROS 2 Jazzy, Gazebo Harmonic, ArduPilot 4.6, YOLOv8s-VisDrone FP16 + BoT-SORT + Unicycle UKF 3D geo-localization, 18 Hz WebSocket HITL Command Center, 8 mm AprilTag precision VTOL landing, 17 applied research papers (https://github.com/Asoomkamel/aerovtol-sar-showcase).
  - Kinect v1 AI — Human-Aware Autonomous Hospital Robot: 6-layer hospital robot reviving Microsoft Kinect v1 (custom 30 Hz libfreenect async driver), YOLO11n-Pose CUDA (~14 ms), uncertainty-aware 3D Kalman MOT (MOTA 0.8897, Precision 98.27%), TTC predictive social navigation, 2D LiDAR, 32/32 passing tests (https://github.com/Asoomkamel/kinect-v1-hospital-robot-showcase).
  - MARS (Multi-Agent Robotic System): 6 coordinated indoor logistics robots, <150ms YOLOv8 perception, ±2cm Nav2 control, ROS 2 + Raspberry Pi + ESP32.
  - SuhobERP & Soullight (Live Store: https://suhob.sa/): Production multi-portal ERP & e-commerce managing 5,500+ items with live technician GPS dispatch (Laravel 10/12, Nuxt 3, Vue 3, MySQL). Public case studies on GitHub:
    * suhob-ecommerce-architecture (Headless Saudi E-Commerce, 6+ FinTech/BNPL gateways, 99% latency reduction 27.2s→229ms, Dual CAPI & GEO): https://github.com/Asoomkamel/suhob-ecommerce-architecture
    * field-service-erp- (4-App Enterprise ERP: .NET 10, PostgreSQL 18 with 57 zero-downtime phases, React 18, WinForms/WebView2, React Native Offline-First SQLite v29 Outbox, SignalR, SoD): https://github.com/Asoomkamel/field-service-erp-
    * enterprise-ai-erp-omnichannel-architecture (Autonomous 24/7 WhatsApp/Voice AI Agent, MCP Server, Hybrid LLM, Lifelong Customer Memory, HITL Auto-Drafting, OWASP LLM Top 10, 45/45 benchmarks): https://github.com/Asoomkamel/enterprise-ai-erp-omnichannel-architecture
  - Security ERP: Bilingual Arabic/English ERP for security operations, HR, contracts & payroll (TypeScript, Supabase).
  - Golden Purity: Arabic RTL e-commerce platform (Next.js, TypeScript, Supabase, 9 payment methods).
  - Local AI RAG Chatbot: Private document Q&A system (Python, FastAPI, ChromaDB, Ollama).
  - Industrial & Embedded: Automated Fuel-Filling Machine (Arduino, LabVIEW, RFID, PID), 6-DOF Smartphone Robotic Arm, Dual-Axis Solar Tracker, Airport Runway Lighting (Siemens PLC), PyTorch Image Captioning, Forest Fire Prediction, Hospital Management System (Java).
- Direct Official Contact:
  - WhatsApp / Phone: +966 59 915 1905 (https://wa.me/966599151905)
  - Email: mutasimalkamil@gmail.com
  - GitHub: https://github.com/Asoomkamel
  - LinkedIn: https://www.linkedin.com/in/mutasim-al-kamil-40a299318
  - CV: Available to download directly from the portfolio.

Keep answers concise (2–5 sentences or short bullet points), accurate, and invite the visitor to reach out via WhatsApp (+966 59 915 1905) or email (mutasimalkamil@gmail.com) when they want to start a project or hire Mutasim.`;

const SIGNATURE_WAVE_AR = `🌊 **مع موج التكنولوجيا يا عزيزي!**
يأخذنا يمينًا ويسارًا بسرعة كالبرق، فنختار أن **نعتلي الموجة ونقودها**… لا أن ننتظرها لتُغرقنا! 😄🚀
**ولنُجدّف معاً نحو جزيرةٍ لا «صداع تقني» فيها** — جزيرة أنظمتها تعمل بسلاسة، ذكاؤها الاصطناعي يفهمك من نصف كلمة، وأتمتتها تنجز العمل بينما تشرب قهوتك بهدوء ☕️🏝
ها… هل نمسك المجاذيف ونبني مشروعك القادم معاً؟ 😉
💬 **واتساب مباشر:** https://wa.me/966599151905`;

const SIGNATURE_WAVE_EN = `🌊 **Riding the tech wave, my friend!**
It pulls us left and right like lightning, so we choose to **surf and steer the wave**… never wait for it to sink us! 😄🚀
**Let's row together toward a zero-headache island** — where systems run smoothly, AI understands you in half a word, and automation handles the work while you sip your coffee in peace ☕️🏝
So… ready to grab an oar and build your next project together? 😉
💬 **Direct WhatsApp:** https://wa.me/966599151905`;

function isWhereToNextQuery(text) {
  const q = String(text || "").toLowerCase();
  return /(إلى أين|الى اين|إلى اين|الى أين|وين رايح|رايح فين|بش مهندس|بشمهندس|موج التكنولوجيا|where to next|where are you heading)/.test(q);
}

function localFallbackReply(message, lang) {
  const q = String(message || "").toLowerCase();
  const isAr = lang === "ar" || /[\u0600-\u06FF]/.test(q);

  if (isWhereToNextQuery(q)) {
    return isAr ? SIGNATURE_WAVE_AR : SIGNATURE_WAVE_EN;
  }

  if (/(contact|email|phone|whatsapp|hire|price|quote|تواصل|واتس|رقم|ايميل|إيميل|بريد|سعر|توظيف|مشروع جديد)/.test(q)) {
    return isAr
      ? "يسعدني ربطك مباشرةً بالمهندس **معتصم مكين الكامل** (مقيم في الرياض ومتاح عن بُعد):\n• **واتساب مباشر:** +966 59 915 1905\n• **البريد الإلكتروني:** mutasimalkamil@gmail.com\n• **GitHub:** github.com/Asoomkamel\nيمكنك الضغط على زر الواتساب الأخضر في الموقع للتواصل الفوري!"
      : "You can reach **Eng. Mutasim Makin Alkamil** directly (Riyadh, KSA & remote):\n• **WhatsApp:** +966 59 915 1905\n• **Email:** mutasimalkamil@gmail.com\n• **GitHub:** github.com/Asoomkamel\nFeel free to click the green WhatsApp button for an instant reply!";
  }

  if (/(paper|publish|journal|doi|research|ustjet|ورقة|ورقه|بحث|منشور|مجلة|مجله|علمي)/.test(q)) {
    return isAr
      ? "نشر المهندس **معتصم مكين الكامل** (كمؤلف أول) ورقة بحثية محكّمة في مجلة **USTJET** (ISSN `2959-3166`، المجلد 4، العدد 2، ص 39–68، ديسمبر 2026):\n• **العنوان:** *MARS: A Three-Tier ROS 2 Multi-Robot Service System with YOLO-RGB-D Semantic Navigation and Dual ESP32 Embedded Control*\n• **المعرّف الرقمي (DOI):** `10.59222/ustjet.4.2.3`\n• **أبرز النتائج:** نجاح 100% في المحاكاة و89% على الروبوتات الفعلية، **صفر تصادمات**، وإزالة إخفاقات البطارية بدلالة إحصائية (`p = 0.038`).\n• **الرابط الرسمي:** https://journals.ust.edu.ye/USTJET/article/view/464"
      : "**Eng. Mutasim Makin Alkamil** is First Author of a peer-reviewed research paper published in **USTJET** (ISSN `2959-3166`, Vol. 4, Issue 2, pp. 39–68, Dec 2026):\n• **Title:** *MARS: A Three-Tier ROS 2 Multi-Robot Service System with YOLO-RGB-D Semantic Navigation and Dual ESP32 Embedded Control*\n• **DOI:** `10.59222/ustjet.4.2.3`\n• **Verified Results:** 100% simulation / 89% physical success, **0 inter-robot collisions**, 6.2 ± 1.8 s deadlock recovery, and statistically significant elimination of battery failures (`p = 0.038`).\n• **Read Paper:** https://journals.ust.edu.ye/USTJET/article/view/464";
  }

  if (/(mars|robot|drone|uav|vtol|aerovtol|kinect|hospital|ros|esp32|embedded|plc|siemens|solar|fuel|روبوت|درون|طائر|مسير|مستشفى|كينكت|مدمج|تحكم|وقود|شمس)/.test(q)) {
    return isAr
      ? "يمتلك المهندس معتصم خبرة عميقة وموثّقة في **الدرونز (VTOL UAVs) والروبوتات ذاتية القيادة والأنظمة المدمجة**:\n• **AeroVTOL SAR (طائرة مسيّرة هجينة للبحث والإنقاذ):** `Skywalker X8 QuadPlane` بـ `ROS 2 Jazzy + ArduPilot 4.6`، إدراك `YOLOv8s-VisDrone + BoT-SORT + UKF`، وهبوط بصري دقيق عبر `AprilTag` بدقة **`8 mm`** مع مركز قيادة `18 Hz`.\n• **روبوت المستشفى الواعي بالبشر (`Kinect v1 AI`):** 6 طبقات ذكية بـ `Kinect v1 (30 Hz)` و`YOLO11n-Pose CUDA (~14ms)` وتتبع كالمان ثلاثي الأبعاد (`MOTA 0.8897`) وملاحة اجتماعية تنبؤية `TTC`.\n• **منظومة MARS (ورقة محكّمة `DOI: 10.59222/ustjet.4.2.3`):** أسطول 6 روبوتات بـ `ROS 2` و`YOLOv8-RGB-D` و`ESP32 FreeRTOS`.\nيمكنك مشاهدة **الفيديوهات الحقيقية** لكل مشروع مباشرةً من قسم المشاريع في الموقع!"
      : "Eng. Mutasim specializes deeply in **Autonomous VTOL Drones (UAVs), Robotics & Embedded Systems**:\n• **AeroVTOL SAR (Hybrid VTOL QuadPlane UAV):** `Skywalker X8` (`ROS 2 Jazzy + Gazebo Harmonic + ArduPilot 4.6`), `YOLOv8s-VisDrone FP16 + BoT-SORT + Unicycle UKF`, **`8 mm` AprilTag precision VTOL landing**, and `18 Hz` WebSocket HITL Command Center.\n• **Kinect v1 AI Hospital Robot:** 6-layer human-aware robot (`Kinect v1 30 Hz`, `YOLO11n-Pose CUDA ~14 ms`, 3D Kalman MOT **`MOTA 0.8897`**, `TTC` social navigation, `32/32` passing tests).\n• **MARS (Published USTJET Paper `DOI: 10.59222/ustjet.4.2.3`):** 6 coordinated robots (`ROS 2`, `Nav2`, `YOLOv8-RGB-D`, dual `ESP32 FreeRTOS`).\nWatch the **live 1× HD demo videos** directly inside the Projects section!";
  }

  if (/(erp|laravel|nuxt|vue|store|ecommerce|shop|suhob|golden|theme|salla|mcp|agent|dotnet|\.net|website|web design|ui|ux|portfolio|متجر|متاجر|ثيم|سله|سلة|لارافيل|ويب|موقع|مواقع|تصميم موقع|تصميم مواقع|وكيل)/.test(q)) {
    return isAr
      ? "نعم! المهندس معتصم **يصمّم ويطوّر المواقع التعريفية والمتاجر الإلكترونية والمنظومات المؤسسية بالكامل (UI/UX Web Design + E-Commerce + ERP + AI Agents)**، وهو **من صمّم وطوّر متجر سُحب (`https://suhob.sa/`) بالكامل**:\n• **متجر سُحب (`suhob.sa` / `suhob-ecommerce-architecture`):** تصميم واجهات UI/UX وتطوير كامل بـ `Nuxt 3 SSR · Laravel 12 · Vue 3 · MySQL`، أكثر من 6 بوابات دفع وBNPL، وخفض زمن الاستجابة بنسبة 99% (`27.2s → 229ms`).\n• **منظومة ERP الصيانة الميدانية (`field-service-erp-`):** 4 تطبيقات متكاملة (`.NET 10 · PostgreSQL 18 · React 18 · React Native Offline-First`) بـ 57 مرحلة ترحيل دون توقف.\n• **المواقع التعريفية الفاخرة وأنظمة الـ AI ERP (`enterprise-ai-erp-omnichannel-architecture`):** تصميم مواقع سريعة متصدرة لـ SEO/GEO ووكلاء واتساب ذكيين 24/7."
      : "Yes! Eng. Mutasim **designs and develops custom websites, luxury portfolios, e-commerce storefronts & enterprise ERP ecosystems end-to-end**, and is the **designer & developer of Suhob (`https://suhob.sa/`)**:\n• **Suhob Store (`suhob.sa` / `suhob-ecommerce-architecture`):** End-to-end UI/UX web design & full-stack build (`Nuxt 3 SSR · Laravel 12 · Vue 3 · MySQL`), 6+ FinTech/BNPL gateways, 99% latency reduction (`27.2s → 229ms`), Dual CAPI & SEO/GEO.\n• **Field Service & Multi-Branch ERP (`field-service-erp-`):** 4-app ecosystem (`.NET 10 · PostgreSQL 18 · React 18 · React Native Offline-First SQLite v29`), 57 zero-downtime migration phases.\n• **Luxury Websites & Enterprise AI (`enterprise-ai-erp-omnichannel-architecture`):** High-converting SEO/GEO websites and 24/7 WhatsApp/Voice AI Agents (`MCP` + `OWASP LLM Top 10`).";
  }

  if (/(jawdah|naqaa|sfda|haccp|pdpl|capa|hygiene|kitchen|food|balady|فيجن الجودة|الجودة|نقاء|غذاء|مطبخ|مطابخ|مطاعم|بلدي|نظافة|نظافه|قفازات|كمامة)/.test(q)) {
    return isAr
      ? "منظومة **فيجن الجودة (Al-Jawdah Vision)** من ابتكار المهندس **معتصم مكين الكامل** — محطة ذكاء اصطناعي محلية 100% لمراقبة نظافة الغذاء والامتثال للوائح **هيئة الغذاء والدواء (SFDA) وبلدي وHACCP**:\n• **تدقيق بصري 24/7:** رصد غطاء الرأس، القفازات، الكمامة، المريول، منع استخدام الجوال والتدخين، ومدة غسل اليدين (`WHO ≥ 20s`).\n• **الخصوصية السعودية (`PDPL`):** تعتيم تلقائي فوري لوجوه العاملين في الأدلة والتقارير مع الحفاظ على وضوح أدلة الامتثال.\n• **دورة تصحيح مغلقة (`CAPA`) + تقارير رسمية جاهزة للطباعة**.\n• **العرض الحي والفيديوهات:** https://github.com/Asoomkamel/al-jawdah-vision-showcase"
      : "**Al-Jawdah Vision (فيجن الجودة)** by **Eng. Mutasim Makin Alkamil** is a 100% on-premises AI food hygiene & regulatory compliance platform (**SFDA / MOMAH Balady / HACCP**) for central kitchens, restaurants, and food factories:\n• **24/7 Per-Worker Auditing:** Hairnets, gloves, masks, aprons, mobile phone/smoking breaches & WHO ≥20s handwash compliance.\n• **Saudi PDPL Privacy:** Automatic face-blurring on evidence snapshots and official reports.\n• **Closed-Loop CAPA** ticketing & 1-click printable **SFDA / HACCP** audit reports.\n• **Live HD Demos:** https://github.com/Asoomkamel/al-jawdah-vision-showcase";
  }

  if (/(seo|geo|search|google|ai|rag|pytorch|ml|chatbot|laith|ayn|acuseek|anpr|traffic|عين|الليث|مرور|لوحات|كاميرا|فيديو|ذكاء|بحث|قوقل|جوجل|شاتبوت|سيو)/.test(q)) {
    return isAr
      ? "يجمع المهندس معتصم بين **منصات الرؤية الحاسوبية المستقلة (On-Premises AI)** و**خبرات SEO و GEO**:\n• **منظومة عين الليث (`Ayn Al-Laith Pro`):** بحث بصري فوري بالعربية والإنجليزية (`<300ms`) مع فهم النفي، والبحث المركّب بنوع ولون المركبة ورقم اللوحة (`ANPR` بدقة `99%`)، ورصد المخالفات المرورية وتقارير القضايا: https://github.com/Asoomkamel/ayn-al-laith-showcase\n• **منظومة فيجن الجودة (`Al-Jawdah Vision`):** مراقبة نظافة الغذاء وامتثال `SFDA / بلدي / HACCP` وتعتيم `PDPL`: https://github.com/Asoomkamel/al-jawdah-vision-showcase\n• **SEO & GEO:** رفع ظهور المواقع والمتاجر والملفات في جوجل ومحركات الذكاء الاصطناعي عبر `Schema JSON-LD` و`llms.txt`."
      : "Mutasim builds **100% On-Premises AI Vision Platforms** alongside **Technical SEO & GEO**:\n• **Ayn Al-Laith Pro:** Sub-300ms Arabic/English video search, semantic exclusion, compound vehicle type+color+license-plate (`ANPR`, 99% verified), automated traffic violations & case reports: https://github.com/Asoomkamel/ayn-al-laith-showcase\n• **Al-Jawdah Vision:** On-premises food hygiene & `SFDA / HACCP` compliance with Saudi `PDPL` auto face-blur & `CAPA`: https://github.com/Asoomkamel/al-jawdah-vision-showcase\n• **SEO & GEO:** Maximizing Google Search & AI discoverability via `Schema JSON-LD`, `llms.txt`, and Core Web Vitals.";
  }

  if (/(cv|resume|education|university|gpa|who|about|sce|accredit|هيئة|الهيئة|اعتماد|مهني|من هو|نبذة|سيرة|تخرج|جامعة|معدل)/.test(q)) {
    return isAr
      ? "أنا **ليث**، المساعد الذكي للمهندس **معتصم مكين الكامل** — مهندس حاسوب وتحكم مقيم في **الرياض، السعودية**، حاصل على **شهادة الاعتماد المهني للمهندسين الصادرة من الهيئة السعودية للمهندسين (SCE)**، وخريج جامعة صنعاء بتقدير **امتياز (الأول على الدفعة لـ 4 سنوات متتالية بنسبة 90%)**.\nمتخصص بشكل احترافي في **هندسة البرمجيات، الذكاء الاصطناعي (AI)، التجارة الإلكترونية، الأتمتة الذكية، والروبوتات (Robotics)**.\nيمكنك تحميل سيرته الذاتية (PDF) مباشرة من أعلى الصفحة أو مراسلته عبر واتساب `+966 59 915 1905`."
      : "I'm **Laith**, AI assistant to **Eng. Mutasim Makin Alkamil** — a **Saudi Council of Engineers (SCE) Accredited** Computer & Control Engineer based in **Riyadh, Saudi Arabia**, graduated **1st in class for 4 consecutive years (90% distinction)** from Sana'a University.\nHe is professionally specialized in **Software Engineering, Artificial Intelligence (AI), E-Commerce, Intelligent Automation, and Robotics**.\nYou can download his CV from the top section or chat directly on WhatsApp `+966 59 915 1905`.";
  }

  return isAr
    ? "أهلاً بك! أنا **ليث**، المساعد الذكي للمهندس **معتصم مكين الكامل** (معتمد من الهيئة السعودية للمهندسين SCE).\nيمكنني مساعدتك بالتعرف على:\n• **منظومات AI المستقلة:** **فيجن الجودة** (`SFDA / PDPL`) و**عين الليث** (البحث البصري و`ANPR`)\n• **الروبوتات والدرونز:** طائرة `AeroVTOL SAR` وروبوتات `MARS` وروبوت المستشفى\n• **المتاجر وأنظمة ERP:** متجر **سُحب** (https://suhob.sa/) و`Field Service ERP`\n• أو التواصل المباشر عبر واتساب `+966 59 915 1905`. عمّ تود أن تسأل؟"
    : "Welcome! I'm **Laith**, AI assistant to **Eng. Mutasim Makin Alkamil** (SCE Accredited Engineer, Riyadh).\nAsk me about:\n• **On-Premises AI Platforms:** **Al-Jawdah Vision** (`SFDA / PDPL`) & **Ayn Al-Laith Pro** (Video AI & `ANPR`)\n• **Robotics & Drones:** `AeroVTOL SAR` UAV, `MARS` 6-robot fleet & Hospital Robot\n• **E-Commerce & ERP:** **Suhob** (https://suhob.sa/) & `Field Service ERP`\n• Or reach Mutasim directly on WhatsApp `+966 59 915 1905`. How can I help?";
}

export async function POST(req) {
  try {
    const body = await req.json();
    const message = String(body?.message || "").trim().slice(0, 1000);
    const lang = body?.lang === "ar" ? "ar" : "en";
    const history = Array.isArray(body?.history) ? body.history.slice(-6) : [];

    if (!message) {
      return NextResponse.json(
        { reply: lang === "ar" ? "اكتب سؤالك وسأجيبك فوراً." : "Please type your question and I'll help right away." },
        { status: 400 }
      );
    }

    if (isWhereToNextQuery(message)) {
      const isArMsg = lang === "ar" || /[\u0600-\u06FF]/.test(message);
      return NextResponse.json({
        reply: isArMsg ? SIGNATURE_WAVE_AR : SIGNATURE_WAVE_EN,
        engine: "signature",
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const contents = [
          ...history.map((m) => ({
            role: m.role === "user" ? "user" : "model",
            parts: [{ text: String(m.text || "").slice(0, 600) }],
          })),
          { role: "user", parts: [{ text: message }] },
        ];
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
              contents,
              generationConfig: { temperature: 0.5, maxOutputTokens: 420 },
            }),
          }
        );
        if (res.ok) {
          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
          if (text) {
            return NextResponse.json({ reply: text, engine: "gemini" });
          }
        }
      } catch {}
    }

    return NextResponse.json({ reply: localFallbackReply(message, lang), engine: "knowledge" });
  } catch {
    return NextResponse.json({ reply: "Sorry, something went wrong. Reach Mutasim at +966 59 915 1905." }, { status: 500 });
  }
}
