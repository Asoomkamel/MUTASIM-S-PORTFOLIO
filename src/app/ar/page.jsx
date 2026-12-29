import { PortfolioApp } from "../../components/PortfolioApp";

const SITE_URL = "https://mutasim-s-murex.vercel.app";

export const metadata = {
  title:
    "معتصم مكين الكامل (Mutasim Makin Alkamil) — مهندس معتمد من الهيئة السعودية للمهندسين | هندسة البرمجيات، AI، التجارة الإلكترونية، الأتمتة الذكية والروبوتات",
  description:
    "الموقع الرسمي للمهندس معتصم مكين الكامل (Mutasim Makin Alkamil) — مهندس حاسوب وتحكم مقيم في الرياض، السعودية، حاصل على شهادة الاعتماد المهني للمهندسين الصادرة من الهيئة السعودية للمهندسين (SCE)، والأول على الدفعة لـ 4 سنوات متتالية بنسبة 90% من جامعة صنعاء. متخصص بشكل احترافي في هندسة البرمجيات، الذكاء الاصطناعي (AI)، التجارة الإلكترونية، الأتمتة الذكية، والروبوتات والدرونز (ROS 2 / VTOL / MARS).",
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
