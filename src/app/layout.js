import './globals.css'

const SITE_URL = 'https://mutasim-s-murex.vercel.app'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Mutasim Makin Alkamil (معتصم مكين الكامل) — Computer & Control Engineer | AI, Robotics, ERP & Full-Stack',
    template: '%s | Mutasim Makin Alkamil (معتصم مكين الكامل)',
  },
  description:
    'Official portfolio of Mutasim Makin Alkamil (معتصم مكين الكامل), Computer & Control Engineer in Riyadh, Saudi Arabia (1st in class, 90%, Sana\'a University). Specializing in ROS 2 autonomous robotics, AI/ML & RAG systems, embedded systems (ESP32, Siemens PLC), full-stack enterprise ERP & Arabic RTL e-commerce (Laravel, Next.js, Vue/Nuxt), and technical SEO/GEO.',
  keywords: [
    'Mutasim Makin Alkamil',
    'معتصم مكين الكامل',
    'Mutasim Makin',
    'Mutasim Al-Kamil',
    'معتصم مكين',
    'Asoomkamel',
    'Computer and Control Engineer',
    'مهندس حاسوب وتحكم',
    'Robotics Engineer Riyadh',
    'AI Engineer Saudi Arabia',
    'ROS 2',
    'Nav2',
    'SLAM',
    'micro-ROS',
    'ESP32',
    'FreeRTOS',
    'Siemens PLC',
    'TIA Portal',
    'YOLOv8',
    'PyTorch',
    'RAG Chatbot',
    'LangChain',
    'FastAPI',
    'Full-Stack Developer Riyadh',
    'Laravel 12',
    'Next.js',
    'Vue 3',
    'Nuxt 3',
    'TypeScript',
    'Enterprise ERP',
    'Arabic RTL E-Commerce',
    'Technical SEO',
    'GEO Generative Engine Optimization',
    'MARS Multi-Agent Robotic System',
    'SuhobERP',
  ],
  authors: [{ name: 'Mutasim Makin Alkamil (معتصم مكين الكامل)', url: SITE_URL }],
  creator: 'Mutasim Makin Alkamil',
  publisher: 'Mutasim Makin Alkamil',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'profile',
    url: SITE_URL,
    siteName: 'Mutasim Makin Alkamil — Engineering Portfolio',
    title: 'Mutasim Makin Alkamil (معتصم مكين الكامل) — Computer & Control Engineer',
    description:
      'Computer & Control Engineer in Riyadh, Saudi Arabia (1st in class, 90%). Building ROS 2 robotics, AI/ML & RAG pipelines, embedded & PLC automation, and full-stack ERP/e-commerce platforms.',
    locale: 'en_US',
    alternateLocale: ['ar_SA'],
    firstName: 'Mutasim',
    lastName: 'Alkamil',
    username: 'Asoomkamel',
    images: [
      {
        url: '/profile.jpg',
        width: 800,
        height: 800,
        alt: 'Mutasim Makin Alkamil (معتصم مكين الكامل) — Computer & Control Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mutasim Makin Alkamil (معتصم مكين الكامل) — Computer & Control Engineer',
    description:
      'Computer & Control Engineer in Riyadh, Saudi Arabia | ROS 2 Robotics, AI/ML & RAG, Embedded Systems, Siemens PLC, Full-Stack Enterprise ERP & Technical SEO/GEO.',
    images: ['/profile.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#person`,
      name: 'Mutasim Makin Alkamil',
      alternateName: [
        'معتصم مكين الكامل',
        'Mutasim Makin',
        'Mutasim Al-Kamil',
        'Mutasim Makin Ahmed Abdullah Mohammed',
        'معتصم مكين',
        'Asoomkamel',
      ],
      url: SITE_URL,
      image: `${SITE_URL}/profile.jpg`,
      email: 'mailto:mutasimalkamil@gmail.com',
      jobTitle: 'Computer & Control Engineer | AI, Robotics, Embedded Systems & Full-Stack Engineer',
      description:
        'Mutasim Makin Alkamil (معتصم مكين الكامل) is a top-ranked Computer & Control Engineer (1st in class for 4 consecutive years, 90%, Sana\'a University) based in Riyadh, Saudi Arabia. He builds autonomous multi-robot systems (ROS 2, Nav2, SLAM, YOLOv8, ESP32), private AI/ML & RAG applications, industrial PLC/IoT control systems, and production Arabic RTL full-stack web & ERP platforms.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Riyadh',
        addressCountry: 'SA',
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: "Sana'a University",
        department: 'Computer & Control Engineering',
      },
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          name: "B.Eng. in Computer & Control Engineering — 1st in Class (90% Distinction)",
          credentialCategory: 'degree',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'TESOL Certified & TOEFL PBT (84%)',
          credentialCategory: 'certificate',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'Siemens TIA Portal PLC Industrial Training (Shamlan Factory)',
          credentialCategory: 'certificate',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          name: 'ROS 2 Zero to Hero & Deep Learning with PyTorch',
          credentialCategory: 'certificate',
        },
      ],
      knowsLanguage: ['Arabic', 'English'],
      knowsAbout: [
        'Computer & Control Engineering',
        'Autonomous Robotics',
        'ROS 2',
        'Nav2',
        'SLAM',
        'micro-ROS',
        'Gazebo Simulation',
        'Embedded Systems',
        'ESP32',
        'FreeRTOS',
        'Arduino',
        'PCB Design',
        'Industrial Automation',
        'Siemens PLC (S7-300, S7-1200, S7-1500)',
        'TIA Portal',
        'Factory IO',
        'LabVIEW',
        'PID Control',
        'Artificial Intelligence',
        'Machine Learning',
        'Deep Learning',
        'PyTorch',
        'YOLOv8',
        'Computer Vision',
        'Retrieval-Augmented Generation (RAG)',
        'LangChain',
        'ChromaDB',
        'Ollama',
        'FastAPI',
        'Full-Stack Web Development',
        'Laravel 12',
        'Vue 3',
        'Nuxt 3',
        'Next.js',
        'React',
        'TypeScript',
        'PostgreSQL',
        'MySQL',
        'Supabase',
        'Enterprise ERP Systems',
        'Arabic RTL E-Commerce',
        'Technical SEO',
        'Generative Engine Optimization (GEO)',
        'Docker',
        'Linux',
      ],
      sameAs: [
        'https://github.com/Asoomkamel',
        'https://www.linkedin.com/in/mutasim-al-kamil-40a299318',
        'https://www.linkedin.com/in/mutasim-al-kamil',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Mutasim Makin Alkamil (معتصم مكين الكامل) — Portfolio',
      inLanguage: ['en', 'ar'],
      publisher: { '@id': `${SITE_URL}/#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profilepage`,
      url: SITE_URL,
      name: 'Mutasim Makin Alkamil (معتصم مكين الكامل) — Engineering Profile & Projects',
      mainEntity: { '@id': `${SITE_URL}/#person` },
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/#projects`,
      name: 'Featured Engineering & Software Projects by Mutasim Makin Alkamil',
      itemListElement: [
        {
          '@type': 'SoftwareSourceCode',
          position: 1,
          name: 'MARS: Multi-Agent Robotic System',
          description:
            'Centralized AI-driven multi-robot logistics platform coordinating 6 autonomous robots using ROS 2, Nav2, SLAM, YOLOv8, Raspberry Pi 5, ESP32, micro-ROS, FreeRTOS, and Docker.',
          codeRepository: 'https://github.com/Asoomkamel/MARS-Multi-Agent-Robotic-System',
          author: { '@id': `${SITE_URL}/#person` },
        },
        {
          '@type': 'SoftwareSourceCode',
          position: 2,
          name: 'Local AI RAG Chatbot',
          description:
            'Privacy-first local Retrieval-Augmented Generation (RAG) chatbot powered by Ollama, LangChain, ChromaDB, FastAPI, Streamlit, and Docker.',
          codeRepository: 'https://github.com/Asoomkamel/Local-AI-RAG-Chatbot',
          author: { '@id': `${SITE_URL}/#person` },
        },
        {
          '@type': 'SoftwareSourceCode',
          position: 3,
          name: 'ESP32 micro-ROS Mobile Robot',
          description:
            'Differential-drive mobile robot built on ESP32 with micro-ROS, FreeRTOS real-time stepper control, encoder odometry, and RFID.',
          codeRepository: 'https://github.com/Asoomkamel/ESP32-microROS-Mobile-Robot',
          author: { '@id': `${SITE_URL}/#person` },
        },
        {
          '@type': 'SoftwareSourceCode',
          position: 4,
          name: 'AI-Powered Hospital Environment Monitor',
          description:
            'Real-time hospital zone monitoring system with 3-layer anomaly detection (Thresholds, Isolation Forest, LSTM).',
          codeRepository: 'https://github.com/Asoomkamel/AI-Powered-Hospital-Environment-Monitor',
          author: { '@id': `${SITE_URL}/#person` },
        },
        {
          '@type': 'SoftwareSourceCode',
          position: 5,
          name: 'PyTorch Image Captioning with Attention',
          description:
            'CNN-RNN image captioning system with attention mechanism (VGG16 + LSTM, BLEU-4 0.28) and Flask web interface.',
          codeRepository: 'https://github.com/Asoomkamel/image-captioning-project-with-pytorch-',
          author: { '@id': `${SITE_URL}/#person` },
        },
        {
          '@type': 'SoftwareSourceCode',
          position: 6,
          name: 'Security ERP (Laravel & TypeScript)',
          description:
            'Bilingual Arabic/English enterprise resource planning system for security guard companies covering HR, payroll, contracts, invoicing, and site scheduling.',
          codeRepository: 'https://github.com/Asoomkamel/security-erp-typescript-',
          author: { '@id': `${SITE_URL}/#person` },
        },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Who is Mutasim Makin Alkamil (من هو معتصم مكين الكامل)?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Mutasim Makin Alkamil (معتصم مكين الكامل) is a top-ranked Computer & Control Engineer based in Riyadh, Saudi Arabia, who graduated 1st in his class for 4 consecutive years (90%) from Sana\'a University. He specializes in autonomous robotics (ROS 2, Nav2, SLAM, ESP32), AI/ML & RAG systems, industrial PLC automation, full-stack enterprise ERP & Arabic RTL e-commerce platforms, and technical SEO/GEO.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are Mutasim Makin Alkamil\'s core technical skills and expertise?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'His core competencies span Robotics & Embedded Systems (ROS 2, Nav2, SLAM, micro-ROS, ESP32, FreeRTOS, Raspberry Pi 5, PCB design), AI & Machine Learning (PyTorch, YOLOv8, OpenCV, LangChain, ChromaDB, Ollama RAG, Scikit-learn, FastAPI), Industrial Control (Siemens S7-300/1200/1500 PLC, TIA Portal, Factory IO, LabVIEW, PID), Full-Stack & Enterprise Web Development (Laravel 12, Vue 3, Nuxt 3, Next.js, React, TypeScript, MySQL, PostgreSQL, Supabase, Docker), and Technical SEO/GEO.',
          },
        },
        {
          '@type': 'Question',
          name: 'ما هي أبرز المشاريع والخبرات الهندسية للمهندس معتصم مكين الكامل؟',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'قاد معتصم مكين الكامل مشروع نظام الروبوتات المتعددة MARS لتنسيق أسطول من 6 روبوتات ذاتية القيادة باستخدام ROS 2 و YOLOv8 و Raspberry Pi 5 و ESP32، وطوّر أنظمة ERP ومتاجر إلكترونية عربية (مثل SuhobERP و Security ERP و Golden Purity)، وبنى مساعد ذكاء اصطناعي محلي بتقنية RAG، وأنظمة رؤية حاسوبية، ومشاريع أتمتة صناعية عبر Siemens PLC و IoT.',
          },
        },
      ],
    },
  ],
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs Profile Summary" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
