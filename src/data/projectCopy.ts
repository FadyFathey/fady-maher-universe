import { brandLaunches } from "./brandLaunches";

export type ProjectCategory = "websites" | "stores" | "booking" | "apps";
type ProjectAvailability = "live" | "demo" | "archived";

type CaseCopy = {
  title: string;
  summary: string;
  purpose: string;
  role: string;
  delivered: string[];
};

export type ProjectCase = {
  name: string;
  category: ProjectCategory;
  availability: ProjectAvailability;
  sales?: number;
  instagram?: string;
  ar: CaseCopy;
  en: CaseCopy;
};

export const projectCases: Record<string, ProjectCase> = {
  ...Object.fromEntries(brandLaunches.map(({ project, profile }) => [project.id, profile])),
  "09bcd4a0-daf5-454c-8d27-d1735c73f4d7": {
    name: "Unity Clinics", category: "booking", availability: "live",
    ar: {
      title: "موقع عيادات وحجز مواعيد",
      summary: "موقع يجمع التخصصات والأطباء والخدمات الطبية، ويتيح حجز الاستشارة حسب نوع الموعد.",
      purpose: "جمع التخصصات والأطباء وخدمات المعمل والأشعة في مكان واحد، مع حجز يناسب اختلاف الخدمات والاستشارات.",
      role: "تطوير الموقع وتخصيص نظام الحجز",
      delivered: [
        "نفّذت صفحات لعرض التخصصات والأطباء وخدمات المعمل والأشعة.",
        "جهّزت الحجز باستخدام Amelia، ورتّبت الخدمات ضمن فئات تساعد المريض على اختيار نوع الموعد.",
        "خصّصت قواعد التسعير حسب نوع الاستشارة.",
      ],
    },
    en: {
      title: "Clinic Website and Booking",
      summary: "A website that brings specialties, doctors, and medical services together and lets patients book by consultation type.",
      purpose: "Give patients one place to find specialties, doctors, lab and radiology services, with booking that accounts for different services and consultations.",
      role: "Website development and booking customization",
      delivered: [
        "Built pages for specialties, doctors, lab services, and radiology.",
        "Set up booking with Amelia and organized services into categories for different appointment types.",
        "Customized pricing rules by consultation type.",
      ],
    },
  },
  "dbc87edb-d06e-44a9-8c24-49f45033b7bb": {
    name: "O2 Volta", category: "stores", availability: "live",
    ar: {
      title: "متجر منتجات الأكسجين",
      summary: "متجر يعرض منتجات الأكسجين والعبوات المتاحة، بمسار شراء يبدأ من صفحة المنتج.",
      purpose: "عرض المنتجات والخيارات بوضوح في متجر يقدر العميل يتصفّحه ويطلب منه.",
      role: "تطوير واجهة متجر WooCommerce",
      delivered: [
        "نفّذت واجهة عرض المنتجات والباقات باستخدام WooCommerce وElementor.",
        "جهّزت صفحات المنتجات لعرض تفاصيل الباقات والأسعار.",
        "نفّذت مسار التسوّق من إضافة المنتج للسلة إلى إتمام الطلب.",
      ],
    },
    en: {
      title: "Oxygen Products Store",
      summary: "A storefront for browsing oxygen products and pack options, with a purchase path from the product page.",
      purpose: "Make product options clear and give shoppers a storefront they can browse and order from.",
      role: "WooCommerce storefront development",
      delivered: [
        "Built the storefront and pack displays with WooCommerce and Elementor.",
        "Set up product pages for pack details and pricing.",
        "Implemented the shopping flow from adding an item to the cart through checkout.",
      ],
    },
  },
  "cfe3f35d-f521-4607-a4aa-d7756f225c22": {
    name: "Cairo Kidney Center", category: "booking", availability: "archived",
    ar: {
      title: "موقع طبي وحجز مواعيد",
      summary: "موقع لمركز القاهرة للكلى يجمع دليل الخدمات الطبية مع واجهة لحجز المواعيد.",
      purpose: "تسهيل الوصول لمعلومات المركز والخدمات الطبية وإتاحة مسار لحجز موعد من الموقع.",
      role: "تطوير الواجهة ودليل الخدمات ومسار الحجز",
      delivered: [
        "بنيت واجهة متجاوبة باستخدام React وTypeScript.",
        "نظّمت الخدمات الطبية في دليل على الموقع.",
        "نفّذت واجهة حجز المواعيد ضمن تجربة الموقع.",
      ],
    },
    en: {
      title: "Healthcare Website and Booking",
      summary: "A website for Cairo Kidney Center with a medical services directory and an appointment booking interface.",
      purpose: "Make center information and medical services easy to find, with an appointment path on the website.",
      role: "Front-end development, service directory, and booking interface",
      delivered: [
        "Built a responsive front end using React and TypeScript.",
        "Organized the center’s medical services into an online directory.",
        "Implemented the appointment booking interface within the site.",
      ],
    },
  },
  "f41ed217-84e1-4034-b536-393f42267cb7": {
    name: "Future Shops", category: "stores", availability: "live",
    ar: {
      title: "متجر إلكترونيات وأجهزة منزلية",
      summary: "متجر ينظّم الإلكترونيات والأجهزة المنزلية في أقسام، مع تفاصيل المنتج ومسار طلب واضح.",
      purpose: "مساعدة المتسوّق على الوصول لنوع الجهاز المطلوب ومراجعة مواصفاته قبل الطلب.",
      role: "تطوير المتجر وتنظيم الكتالوج وصفحات المنتجات",
      delivered: [
        "نفّذت عرض الكتالوج مع أقسام للإلكترونيات والأجهزة المنزلية.",
        "جهّزت صفحات المنتجات لعرض المواصفات والتفاصيل.",
        "ربطت تجربة تصفّح المنتجات بالسلة وإتمام الطلب في WooCommerce.",
      ],
    },
    en: {
      title: "Electronics and Appliances Store",
      summary: "A storefront that organizes electronics and appliances into categories, with product specifications and an ordering flow.",
      purpose: "Help shoppers find the right appliance category and check specifications before ordering.",
      role: "Storefront development, catalog organization, and product pages",
      delivered: [
        "Built the catalog layout with separate categories for electronics and home appliances.",
        "Set up product pages for specifications and product details.",
        "Connected product browsing to the WooCommerce cart and checkout flow.",
      ],
    },
  },
  "77f7b77e-c1f6-4c9e-94c6-3937f3d32499": {
    name: "A.H.C Tools", category: "stores", availability: "live",
    ar: {
      title: "متجر أدوات ومعدات كهربائية",
      summary: "متجر للأدوات والمعدات الكهربائية، فيه كتالوج وفلاتر ومسار لإتمام الطلب.",
      purpose: "مساعدة العميل على الوصول للأداة المناسبة وسط مجموعة كبيرة من المعدات والعدد.",
      role: "تطوير واجهة المتجر والكتالوج والفلاتر",
      delivered: [
        "نفّذت كتالوج الأدوات والمعدات على WooCommerce.",
        "جهّزت فلترة المنتجات لتضييق نطاق التصفّح.",
        "نفّذت مسار الشراء من اختيار المنتج حتى السلة وإتمام الطلب.",
      ],
    },
    en: {
      title: "Electrical Tools and Equipment Store",
      summary: "An electrical tools storefront with a product catalog, filters, and an ordering flow.",
      purpose: "Help shoppers find the right tool within a broad range of equipment.",
      role: "Storefront, catalog, and product filtering development",
      delivered: [
        "Built an equipment and tools catalog in WooCommerce.",
        "Set up product filters to narrow down the catalog.",
        "Implemented the shopping flow from choosing a product to cart and checkout.",
      ],
    },
  },
  "147ed5f4-57ae-4907-b245-13fb3837163c": {
    name: "DentexMed", category: "stores", availability: "live",
    ar: {
      title: "متجر مستلزمات طب الأسنان",
      summary: "واجهة متجر تعرض أدوات ومواد طب الأسنان في أقسام يسهل تصفّحها.",
      purpose: "جمع مستلزمات العيادات ومنتجات طب الأسنان في واجهة يسهل البحث والتصفّح فيها.",
      role: "تنفيذ واجهة الموقع وعرض الكتالوج",
      delivered: [
        "نفّذت واجهة الصفحة الرئيسية وعرض فئات المستلزمات والمواد.",
        "جهّزت عرض المنتجات داخل الكتالوج وأقسام المنتجات المعروضة في الهوم.",
      ],
    },
    en: {
      title: "Dental Supplies Store",
      summary: "A storefront that organizes dental instruments and materials into browsable categories.",
      purpose: "Give dental practices a website where they can find and browse supplies.",
      role: "Website front end and catalog presentation",
      delivered: [
        "Built the home page interface and category displays for dental supplies and materials.",
        "Set up product presentation in the catalog and on the home page.",
      ],
    },
  },
  "ddb24015-4f83-4ff9-8498-d406a30df132": {
    name: "Real Estate", category: "websites", availability: "demo",
    ar: {
      title: "صفحة عرض عقارات",
      summary: "صفحة عقارية متجاوبة مبنية بـReact، تعرض القوائم العقارية في أقسام واضحة.",
      purpose: "تجربة لعرض قوائم العقارات في صفحة يسهل تصفّحها على الجوال والكمبيوتر.",
      role: "تنفيذ الواجهة بـReact انطلاقًا من مرجع Figma",
      delivered: [
        "حوّلت الفكرة البصرية المستوحاة من تصميم Figma إلى صفحة React.",
        "نفّذت أقسام عرض العقارات بتنسيق متجاوب مع أحجام الشاشات المختلفة.",
      ],
    },
    en: {
      title: "Property Showcase",
      summary: "A responsive React landing page with organized sections for property listings.",
      purpose: "Explore how a single page can present property listings clearly on phones and desktops.",
      role: "React front-end implementation using a Figma reference",
      delivered: [
        "Built the landing page in React using a Figma design as a visual reference.",
        "Implemented property showcase sections with a responsive layout.",
      ],
    },
  },
  "0353d071-a808-4226-b815-9ef726f0f1d2": {
    name: "Spotlight", category: "apps", availability: "demo",
    ar: {
      title: "تطبيق لتصفّح الأفلام",
      summary: "تطبيق React للبحث عن الأفلام وتصفّحها وفتح صفحة تفاصيل لكل فيلم.",
      purpose: "جمع البحث عن الأفلام واستكشافها وعرض بياناتها في واجهة واحدة.",
      role: "تطوير واجهة التطبيق وربط بيانات الأفلام",
      delivered: [
        "ربطت واجهة React ببيانات الأفلام عبر TMDB.",
        "نفّذت البحث بالعنوان أو الكلمات المفتاحية والتصفّح حسب النوع.",
        "بنيت صفحات تفاصيل تعرض الملخص وفريق التمثيل وتاريخ الإصدار.",
      ],
    },
    en: {
      title: "Movie Discovery App",
      summary: "A React app for searching and browsing movies, with a detail page for each title.",
      purpose: "Bring search, discovery, and movie information together in one interface.",
      role: "Front-end development and movie data integration",
      delivered: [
        "Integrated TMDB movie data into the React interface.",
        "Implemented title and keyword search and browsing by genre.",
        "Built movie detail pages for the synopsis, cast, and release date.",
      ],
    },
  },
  "51a5915d-14e3-428a-8ce6-85b4c4bf501b": {
    name: "Exclusive", category: "stores", availability: "demo",
    ar: {
      title: "تجربة متجر إلكتروني",
      summary: "تجربة متجر متجاوبة لتصفّح المنتجات وإدارة الحساب والسلة وتجربة خطوات الطلب.",
      purpose: "بناء نموذج قابل للتجربة لمسار التسوّق من استكشاف المنتجات إلى إتمام الطلب.",
      role: "تطوير واجهات التسوّق والحساب والسلة",
      delivered: [
        "نفّذت واجهات تصفّح المنتجات وعرض تفاصيلها باستخدام React.",
        "بنيت شاشات الحساب والسلة ضمن المتجر.",
        "نفّذت واجهة خطوات إتمام الطلب في النسخة التجريبية.",
      ],
    },
    en: {
      title: "Online Shopping Demo",
      summary: "A responsive storefront demo for browsing products, managing an account and cart, and exploring checkout.",
      purpose: "Build a working shopping demo that covers the path from product discovery to checkout.",
      role: "Shopping, account, and cart interface development",
      delivered: [
        "Built product browsing and detail interfaces in React.",
        "Implemented account and cart screens within the storefront.",
        "Built the checkout interface in the demo.",
      ],
    },
  },
  "6cdedce0-2d61-48f0-a5c1-4bd8d8a5365b": {
    name: "QuizPro", category: "apps", availability: "demo",
    ar: {
      title: "تجربة اختبارات ويب تفاعلية",
      summary: "تجربة اختبار تعرض الأسئلة بالتتابع، وتتابع تقدّم المستخدم، وتعرض النتيجة ومراجعة الإجابات.",
      purpose: "تجربة مسار اختبار على الويب يبدأ من تحميل الأسئلة وينتهي بعرض النتيجة ومراجعة الإجابات.",
      role: "برمجة واجهة الاختبار ومعالجة الإجابات",
      delivered: [
        "حمّلت الأسئلة من ملف JSON باستخدام Axios.",
        "برمجت عرض الأسئلة والتنقّل بينها ومؤشّر تقدّم الاختبار.",
        "نفّذت تصحيح الإجابات وحساب النتيجة وعرض مراجعة الإجابات.",
      ],
    },
    en: {
      title: "Interactive Web Assessment Demo",
      summary: "A quiz demo that presents questions in sequence, tracks progress, and shows the score and answer review.",
      purpose: "Build a web assessment flow from loading questions to showing a score and reviewing answers.",
      role: "Quiz interface and answer processing",
      delivered: [
        "Loaded quiz questions from a JSON file with Axios.",
        "Implemented question display, navigation, and progress tracking.",
        "Built answer checking, score calculation, and answer review.",
      ],
    },
  },
};

export const projectCategories = {
  ar: { websites: "مواقع", stores: "متاجر", booking: "مواقع وحجز", apps: "تطبيقات ويب" },
  en: { websites: "Websites", stores: "Stores", booking: "Websites and booking", apps: "Web apps" },
};
