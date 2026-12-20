const DIR = "/shokhersoft/projects/";

export type Shot = { src: string; label: string };

export type AgencyProject = {
  name: string;
  category: string;
  desc: string;
  logo: string;
  logoDark?: boolean;
  stack?: string[];
  links: Array<{ label: string; href: string }>;
  shots: Shot[]; // desktop screenshots (web + portal), 1400×846
  phone?: string; // mobile app home screen, 1080×2400
};

const shot = (file: string, label: string): Shot => ({ src: DIR + file, label });

export const CLIENT_PROJECTS: AgencyProject[] = [
  {
    name: "Hanafi Fiqh",
    category: "Website & App",
    desc: "A platform for Hanafi fiqh rulings, prayer times and Islamic guidance — structured, searchable content on the web and in a companion Flutter app.",
    logo: "/shokhersoft/logos/hanafi-fiqh.png",
    stack: ["Flutter", "Next.js", "Firebase"],
    links: [
      { label: "Website", href: "https://hanafifiqh.net" },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.hanafifiqh.app",
      },
    ],
    shots: [
      shot("hanafifiqh-1-home.jpg", "Home"),
      shot("hanafifiqh-2-questions.jpg", "Questions"),
      shot("hanafifiqh-3-articles.jpg", "Articles"),
    ],
    phone: DIR + "hanafifiqh-app-home.jpg",
  },
  {
    name: "Sondipon",
    category: "Bookstore · ERP",
    desc: "An online bookstore for finding and buying books, backed by an ERP portal with POS, inventory and sales reports — on web and mobile.",
    logo: "/shokhersoft/logos/sondipon.png",
    links: [{ label: "Website", href: "https://sondipon.com" }],
    shots: [
      shot("sondipon-web-1-home.jpg", "Store home"),
      shot("sondipon-web-2-popular.jpg", "Popular books"),
      shot("sondipon-web-3-book.jpg", "Book page"),
      shot("sondipon-1-dashboard.jpg", "ERP dashboard"),
      shot("sondipon-2-reports.jpg", "Reports"),
      shot("sondipon-3-pos-with-cart.jpg", "POS"),
    ],
    phone: DIR + "sondipon-app-home.jpg",
  },
  {
    name: "MediwholeBD",
    category: "Website, App & Pharmacy Portal",
    desc: "Wholesale medicine ordering across a Flutter app, a Next.js storefront and a separate portal where pharmacies manage orders and products.",
    logo: "/shokhersoft/logos/mediwholebd.png",
    stack: ["Flutter", "Next.js", "Express", "MongoDB"],
    links: [
      { label: "Website", href: "https://mediwholebd.com" },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.devskafela.mediwhole",
      },
    ],
    shots: [
      shot("mediwhole-web-1-home.jpg", "Store home"),
      shot("mediwhole-web-2-featured.jpg", "Featured"),
      shot("mediwhole-web-3-product.jpg", "Product"),
      shot("mediwhole-1-dashboard.jpg", "Portal dashboard"),
      shot("mediwhole-2-orders.jpg", "Orders"),
      shot("mediwhole-3-products.jpg", "Products"),
    ],
    phone: DIR + "mediwhole-app-home.jpg",
  },
  {
    name: "Prophetic Healing",
    category: "Website, App & Admin Portal",
    desc: "Prophetic-medicine based diagnosis and healing services — a Flutter app, a Next.js website and an admin portal for blogs, audios and users.",
    logo: "/shokhersoft/logos/prophetic-healing.png",
    logoDark: true,
    stack: ["Flutter", "Next.js", "Express", "MongoDB"],
    links: [
      { label: "Website", href: "https://prophetichealingbd.com" },
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.devskafela.prophetichealingbd",
      },
    ],
    shots: [
      shot("prophetichealing-1-home.jpg", "Home"),
      shot("prophetichealing-2-services.jpg", "Services"),
      shot("prophetichealing-3-audios.jpg", "Audios"),
      shot("prophetichealing-portal-1-blogs.jpg", "Portal · Blogs"),
      shot("prophetichealing-portal-2-audios.jpg", "Portal · Audios"),
      shot("prophetichealing-portal-3-blog-editor.jpg", "Portal · Editor"),
    ],
    phone: DIR + "prophetichealing-app-home.jpg",
  },
  {
    name: "Ruqyah & Ayat",
    category: "App & Admin Portal",
    desc: "Ruqyah and Quranic audio for at-home spiritual healing. Flutter app with offline mode and push, plus an admin portal for ayat, audios and app versions.",
    logo: "/shokhersoft/logos/sunnahcure.png",
    stack: ["Flutter", "GetX", "Vite", "Express", "MongoDB", "Firebase"],
    links: [
      {
        label: "Play Store",
        href: "https://play.google.com/store/apps/details?id=com.sunnahcurebd.rukiyah_and_ayat",
      },
    ],
    shots: [
      shot("ruqyah-portal-1-ayat.jpg", "Ayat"),
      shot("ruqyah-portal-2-editor.jpg", "Editor"),
      shot("ruqyah-portal-3-audios.jpg", "Audios"),
    ],
    phone: DIR + "ruqyah-app-home.jpg",
  },
  {
    name: "Muhaasib",
    category: "Accounting Software",
    desc: "An in-house accounting product — bookkeeping, reports, loans and day-to-day business management made effortless.",
    logo: "/shokhersoft/logos/muhaasib.png",
    links: [{ label: "Website", href: "https://muhaasib.online" }],
    shots: [
      shot("muhasib-1-home.jpg", "Home"),
      shot("muhasib-2-reports.jpg", "Reports"),
      shot("muhasib-3-loans.jpg", "Loans"),
      shot("muhasib-extra-good-deeds.jpg", "Good deeds"),
    ],
    phone: DIR + "muhaasib-app-home.jpg",
  },
  {
    name: "SafwaMed",
    category: "Website, App & Admin Portal",
    desc: "A storefront and admin portal built to run SafwaMed's medical business — orders, products, POS and checkout in one place.",
    logo: "/shokhersoft/logos/safwamed.png",
    links: [{ label: "Website", href: "https://safwamedbd.com" }],
    shots: [
      shot("safwamed-web-1-home.jpg", "Store home"),
      shot("safwamed-web-2-products.jpg", "Products"),
      shot("safwamed-web-3-cart.jpg", "Cart"),
      shot("safwamed-1-dashboard.jpg", "Dashboard"),
      shot("safwamed-2-orders.jpg", "Orders"),
      shot("safwamed-3-products.jpg", "Inventory"),
      shot("safwamed-extra-pos.jpg", "POS"),
    ],
    phone: DIR + "safwamed-app-home.jpg",
  },
];
