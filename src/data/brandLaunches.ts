import type { ProjectCase } from "./projectCopy";
import type { ProjectRecord } from "@/lib/projects";

type Launch = {
  id: string;
  name: string;
  website: string;
  logo: string;
  logoOnDark?: boolean;
  instagram?: string;
  sales?: number;
  ar: Omit<ProjectCase["ar"], "role">;
  en: Omit<ProjectCase["en"], "role">;
};

const launches: Launch[] = [
  {
    id: "burgundy-boutique",
    name: "Burgundy",
    website: "https://burgundyboutique.store/",
    logo: "burgundy-boutique-logo.jpg",
    instagram: "https://www.instagram.com/burgundyluxurystore/",
    ar: {
      title: "بوتيك أزياء وإدارة حملات",
      summary: "بنيت متجر Burgundy من الصفر، من عرض الفساتين والإطلالات لحد إطلاق المتجر وإدارة إعلاناته.",
      purpose: "عرض مجموعات الأزياء في متجر يقدر العميل يتصفحه بنفسه، ويشوف صور الإطلالات وتفاصيل القطع قبل الطلب.",
      delivered: ["بنيت وأطلقت متجرًا يعرض الفساتين والحقائب والأحذية ضمن مجموعات واضحة.", "المتجر فيه قسم لإطلالات المشاهير ومعاينات فيديو تساعد الزائر يشوف شكل القطعة وهي ملبوسة.", "أدرت شراء الإعلانات والحملات الخاصة بإطلاق المتجر ونموه."],
    },
    en: {
      title: "Fashion Boutique and Paid Media",
      summary: "I built Burgundy’s store from scratch, from showcasing dresses and styled looks to launching the store and running its advertising.",
      purpose: "Give shoppers a place to browse the fashion collections and see how pieces look before ordering.",
      delivered: ["Built and launched a boutique organized around dresses, bags, and footwear.", "The store features celebrity looks and video previews that show the pieces being worn.", "Handled media buying and managed campaigns for the store’s launch and growth."],
    },
  },
  {
    id: "vantta",
    name: "VANTTA",
    website: "https://vanttaeg.store/",
    logo: "vantta-logo.png",
    sales: 720_000,
    ar: {
      title: "متجر أزياء وإكسسوارات",
      summary: "أطلقت متجر VANTTA للملابس والنظارات، وتولّيت إدارة الإعلانات بعد الإطلاق.",
      purpose: "جمع خطوط منتجات مختلفة، من الملابس للنظارات والإكسسوارات، في متجر يسهل التنقل بين أقسامه.",
      delivered: ["بنيت وأطلقت المتجر من الصفر.", "رتّبت واجهة المتجر حسب مجموعات الملابس والنظارات، مع خيارات المقاس داخل صفحات المنتجات.", "أدرت الحملات وشراء الإعلانات بعد الإطلاق."],
    },
    en: {
      title: "Fashion and Accessories Store",
      summary: "I launched VANTTA’s clothing and eyewear store and managed its paid campaigns after launch.",
      purpose: "Bring clothing, eyewear, and accessories together in a store shoppers can navigate by collection.",
      delivered: ["Built and launched the store from scratch.", "Organized the storefront around clothing and eyewear collections, with size options on product pages.", "Managed campaigns and media buying after launch."],
    },
  },
  {
    id: "mr1-accessories",
    name: "MR1 Accessories",
    website: "https://mr1accessories.com/",
    logo: "mr1-accessories-logo.png",
    instagram: "https://www.instagram.com/mr1accessories/",
    sales: 250_000,
    ar: {
      title: "متجر إكسسوارات وإدارة حملات",
      summary: "أطلقت متجر MR1 للإكسسوارات والهدايا، وتولّيت إعلاناته وشراء الميديا.",
      purpose: "عرض مجموعات الإكسسوارات والهدايا في متجر يخلّي العميل يتصفح حسب نوع المنتج أو المجموعة.",
      delivered: ["بنيت وأطلقت المتجر من الصفر.", "جهّزت واجهة تقدّم مجموعات الإكسسوارات والإصدارات الخاصة بأقسام مستقلة.", "أدرت الحملات المدفوعة وشراء الإعلانات للمتجر."],
    },
    en: {
      title: "Accessories Store and Paid Media",
      summary: "I launched MR1’s accessories and gifts store and managed its advertising and media buying.",
      purpose: "Help shoppers discover accessory and gift collections by product type or collection.",
      delivered: ["Built and launched the store from scratch.", "Set up a storefront with dedicated sections for accessory collections and special editions.", "Managed paid campaigns and media buying for the store."],
    },
  },
  {
    id: "saluzzi",
    name: "SALUZZI",
    website: "https://saluzzi.myshopify.com/",
    logo: "saluzzi-logo.png",
    logoOnDark: true,
    sales: 10_000,
    ar: {
      title: "إطلاق متجر إكسسوارات",
      summary: "أطلقت متجر SALUZZI وبنيت تجربة تصفّح تربط مجموعات الإكسسوارات بقصة البراند، وتولّيت إعلاناته.",
      purpose: "تقديم الإكسسوارات من خلال مجموعات واضحة، مع مساحة لشرح المواد والإلهام وراء التصميم.",
      delivered: ["بنيت وأطلقت متجر Shopify من الصفر.", "جهّزت صفحات المجموعات وأقسام قصة البراند وكيفية تنسيق القطع.", "تولّيت شراء الإعلانات وإدارة الحملات بعد الإطلاق."],
    },
    en: {
      title: "Accessories Store Launch",
      summary: "I launched SALUZZI’s store, connected its accessory collections to the brand story, and managed its advertising.",
      purpose: "Make the accessory collections easy to browse and give shoppers room to discover the materials and design inspiration behind them.",
      delivered: ["Built and launched the Shopify storefront from scratch.", "Set up collection pages and sections for the brand story and styling ideas.", "Handled media buying and managed campaigns after launch."],
    },
  },
];

export const brandLaunches = launches.map((launch, index) => {
  const project: ProjectRecord = {
    id: launch.id,
    slug: launch.id,
    title: launch.name,
    description: launch.en.summary,
    tech_stack: [],
    image_url: `/brand-work/${launch.id}.jpg`,
    live_demo_link: launch.website,
    display_order: index - launches.length,
  };
  const profile: ProjectCase = {
    name: launch.name,
    category: "stores",
    availability: "live",
    sales: launch.sales,
    instagram: launch.instagram,
    ar: { ...launch.ar, role: "بناء المتجر من الصفر، الإطلاق، وإدارة الحملات المدفوعة وشراء الإعلانات" },
    en: { ...launch.en, role: "Store build from scratch, launch, paid campaign management, and media buying" },
  };
  return { project, profile, logo: launch.logo, logoOnDark: launch.logoOnDark };
});

export function formatBrandSales(sales: number, rtl: boolean) {
  return new Intl.NumberFormat(rtl ? "ar-EG" : "en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(sales);
}
