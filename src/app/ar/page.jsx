import { PortfolioApp } from "../../components/PortfolioApp";

const SITE_URL = "https://mutasim-s-murex.vercel.app";

export const metadata = {
  title:
    "معتصم مكين الكامل (Mutasim Makin Alkamil) — مهندس حاسوب وتحكم | معمارية ERP والمتاجر، وكلاء AI وMCP، SEO/GEO، الروبوتات والدرونز",
  description:
    "الموقع الرسمي للمهندس معتصم مكين الكامل (Mutasim Makin Alkamil) — مهندس حاسوب وتحكم مقيم في الرياض، السعودية (الأول على الدفعة لـ 4 سنوات متتالية بنسبة 90% من جامعة صنعاء). متخصص في بناء المنظومات المؤسسية ERP والمتاجر الإلكترونية (Laravel، Nuxt 3، Vue 3، MySQL، .NET 10، PostgreSQL 18، React Native Offline-First)، وكلاء الذكاء الاصطناعي المستقلين وبروتوكول MCP وأمن OWASP LLM Top 10، تحسين محركات البحث والذكاء الاصطناعي (SEO & GEO)، والروبوتات (MARS / ROS 2) والدرونز والأنظمة المدمجة والأتمتة الصناعية (Siemens PLC).",
  alternates: {
    canonical: "/ar",
    languages: {
      en: "/",
      ar: "/ar",
      "ar-SA": "/ar",
      "x-default": "/",
    },
  },
  openGraph: {
    type: "profile",
    url: `${SITE_URL}/ar`,
    siteName: "معتصم مكين الكامل — الملف الهندسي الرسمي",
    title:
      "معتصم مكين الكامل (Mutasim Makin Alkamil) — مهندس حاسوب وتحكم ومعماري أنظمة ERP والذكاء الاصطناعي في الرياض",
    description:
      "الموقع العربي الرسمي للمهندس معتصم مكين الكامل في الرياض، السعودية: منظومات ERP الميدانية، متاجر Laravel/Nuxt/Vue، وكلاء AI وبروتوكول MCP، خبرات SEO وGEO، الروبوتات MARS/ROS 2، الدرونز، والأنظمة المدمجة.",
    locale: "ar_SA",
    alternateLocale: ["en_US"],
    images: [
      {
        url: "/profile.jpg",
        width: 1024,
        height: 1024,
        alt: "المهندس معتصم مكين الكامل — مهندس حاسوب وتحكم",
      },
    ],
  },
};

export default function ArabicHomePage() {
  return <PortfolioApp initialLang="ar" />;
}
