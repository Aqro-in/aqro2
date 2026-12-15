/**
 * ─────────────────────────────────────────────────────────────────────────
 *  AQRO PORTFOLIO — add your projects here
 * ─────────────────────────────────────────────────────────────────────────
 *
 *  1. Put the files in /public/portfolio/<service>/   e.g.
 *       public/portfolio/ai-video-production/diwali-film.mp4
 *       public/portfolio/ai-video-production/diwali-film.jpg   (cover)
 *
 *  2. Add an entry to the matching list below. Each project appears on its
 *     service page AND on the Work page. Until a list has entries, the
 *     service page shows three "coming soon" slots.
 *
 *  Media options per project:
 *    cover    – required. The thumbnail image (16:10 or 4:3 looks best).
 *    video    – an .mp4 in /public, or a YouTube / Vimeo link. Plays in a lightbox.
 *    images   – extra images shown in the lightbox (creatives, app screens…).
 *    url      – a live link (website, App Store, Play Store). Shows "Visit".
 *    featured – true to show it as the large featured project on the homepage.
 *
 *  Example (copy, uncomment, edit):
 *
 *    {
 *      title: "Festive brand film",
 *      client: "Client name",
 *      year: "2026",
 *      description: "A 45-second AI film for the festive campaign.",
 *      cover: "/portfolio/ai-video-production/festive-film.jpg",
 *      video: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
 *    },
 */
import type { ServiceSlug } from "./site";

export type PortfolioItem = {
  title: string;
  client?: string;
  year?: string;
  description?: string;
  cover: string;
  video?: string;
  images?: string[];
  url?: string;
  featured?: boolean;
};

export const portfolio: Record<ServiceSlug, PortfolioItem[]> = {
  creatives: [
    {
      title: "Tourism Creative",
      client: "Tourism & Travel",
      year: "2026",
      description: "Destination branding, promotional campaign visuals, and travel storytelling.",
      cover: "/portfolio/creatives/01_c8d592715074af208f374fecb0ff8107.webp",
      images: ["/portfolio/creatives/01_c8d592715074af208f374fecb0ff8107.webp"],
      featured: true,
    },
    {
      title: "Chef Laban Creative",
      client: "Chef Laban",
      year: "2026",
      description: "We're Coming Soon — premium food brand launch poster with clean minimalist product photography.",
      cover: "/portfolio/creatives/08_chef_laban.webp",
      images: ["/portfolio/creatives/08_chef_laban.webp"],
      featured: true,
    },
    {
      title: "Finance App Creative",
      client: "Wealth & Digital Banking",
      year: "2026",
      description: "Finance app feature showcase, digital marketing banners, and user onboarding creatives.",
      cover: "/portfolio/creatives/03_0300ef93cbc9cae14c57d6cb05c790cb.webp",
      images: ["/portfolio/creatives/03_0300ef93cbc9cae14c57d6cb05c790cb.webp"],
      featured: true,
    },
    {
      title: "Taco Fiesta Creative",
      client: "Taco Fiesta",
      year: "2026",
      description: "Refresh — where taste meets tradition. Creative coffee cup campaign with clever desktop context menu twist.",
      cover: "/portfolio/creatives/09_taco_fiesta.webp",
      images: ["/portfolio/creatives/09_taco_fiesta.webp"],
      featured: true,
    },
    {
      title: "Edutech Creative",
      client: "Edutech Platform",
      year: "2026",
      description: "Interactive learning platform launch creatives, engaging student visuals, and feature promos.",
      cover: "/portfolio/creatives/05_App_Creative.webp",
      images: ["/portfolio/creatives/05_App_Creative.webp"],
      featured: true,
    },
    {
      title: "Airtel Creative",
      client: "Airtel",
      year: "2026",
      description: "Enjoy gifts and offers on Airtel — promotional 3D SIM card gift box campaign creative.",
      cover: "/portfolio/creatives/06_airtel_creative.webp",
      images: ["/portfolio/creatives/06_airtel_creative.webp"],
      featured: true,
    },
    {
      title: "Lembas Product Creative",
      client: "Lembas",
      year: "2026",
      description: "Signature visual assets, premium packaging style, and high-fidelity promotional product art.",
      cover: "/portfolio/creatives/07_lembas_creative_3.webp",
      images: ["/portfolio/creatives/07_lembas_creative_3.webp"],
      featured: true,
    },
    {
      title: "Happy Onam Creative",
      client: "Nirmithi Builders",
      year: "2026",
      description: "Festive key visual campaign capturing the spirit of Onam with architectural craft.",
      cover: "/portfolio/creatives/hero-wall/hero_01_onam.webp",
      images: ["/portfolio/creatives/hero-wall/hero_01_onam.webp"],
      featured: true,
    },
    {
      title: "Chatkah Aam Masala Creative",
      client: "Chatkah",
      year: "2026",
      description: "Zesty product marketing poster with bold typography and whimsical green flag motif.",
      cover: "/portfolio/creatives/hero-wall/hero_02_chatkah.webp",
      images: ["/portfolio/creatives/hero-wall/hero_02_chatkah.webp"],
      featured: true,
    },
    {
      title: "Flash Sparkle Soda Creative",
      client: "Flash Beverages",
      year: "2026",
      description: "The Power of Sparkle — vibrant carbonated drink launch creative against clear summer skies.",
      cover: "/portfolio/creatives/hero-wall/hero_03_flash.webp",
      images: ["/portfolio/creatives/hero-wall/hero_03_flash.webp"],
      featured: true,
    },
    {
      title: "Belly Dance Kefir Soda Creative",
      client: "Gut Groovin'",
      year: "2026",
      description: "Playful probiotic drink can lineup with retro-inspired typographic flow and disco energy.",
      cover: "/portfolio/creatives/hero-wall/hero_04_bellydance.webp",
      images: ["/portfolio/creatives/hero-wall/hero_04_bellydance.webp"],
      featured: true,
    },
    {
      title: "Muse Enhanced Water Creative",
      client: "Muse Hydration",
      year: "2026",
      description: "Dynamic floating splash composition featuring organic peach mango and super berry fruit infusions.",
      cover: "/portfolio/creatives/hero-wall/hero_05_muse.webp",
      images: ["/portfolio/creatives/hero-wall/hero_05_muse.webp"],
      featured: true,
    },
    {
      title: "Seven Days Fruit Soda Creative",
      client: "Seven Days",
      year: "2026",
      description: "Color-blocked soda can campaign with refreshing citrus, strawberry, and blueberry notes.",
      cover: "/portfolio/creatives/hero-wall/hero_06_sevendays.webp",
      images: ["/portfolio/creatives/hero-wall/hero_06_sevendays.webp"],
      featured: true,
    },
    {
      title: "Doughlicious Cookie Dough Creative",
      client: "Doughlicious",
      year: "2026",
      description: "Chocolate chip cookie dough & gelato bites held high in crisp denim against summer clouds.",
      cover: "/portfolio/creatives/hero-wall/hero_07_doughlicious.webp",
      images: ["/portfolio/creatives/hero-wall/hero_07_doughlicious.webp"],
      featured: true,
    },
    {
      title: "Foxnuts Creative",
      client: "Earthen Connect",
      year: "2026",
      description: "This or That — Foxnuts Peri Peri vs Harvest Cheddar. Fun snack brand social media creative with bold sky backdrop.",
      cover: "/portfolio/creatives/10_foxnuts.webp",
      images: ["/portfolio/creatives/10_foxnuts.webp"],
      featured: true,
    },
  ],
  "ai-video-production": [
    {
      title: "Tata Safari AI Ad",
      client: "TATA",
      year: "2026",
      description: "Generative AI commercial and cinematic brand storytelling.",
      cover: "https://img.youtube.com/vi/MXMXieBWdlo/hqdefault.jpg",
      video: "https://youtu.be/MXMXieBWdlo?si=1KkffuDREOyK7WrK",
      url: "https://youtu.be/MXMXieBWdlo?si=1KkffuDREOyK7WrK",
    },
    {
      title: "NXTFACE AI Ad",
      client: "NXTFACE",
      year: "2026",
      description: "AI-directed visual production and motion sequence.",
      cover: "https://img.youtube.com/vi/HRhE2Bu6O4s/hqdefault.jpg",
      video: "https://youtu.be/HRhE2Bu6O4s",
      url: "https://youtu.be/HRhE2Bu6O4s",
    },
    {
      title: "Tata Sierra AI Ad",
      client: "TATA",
      year: "2026",
      description: "AI brand film crafted for high-impact digital campaigns.",
      cover: "https://img.youtube.com/vi/8zqjhLhIlZU/hqdefault.jpg",
      video: "https://youtu.be/8zqjhLhIlZU?si=dtkaDzTwXIlHCudT",
      url: "https://youtu.be/8zqjhLhIlZU?si=dtkaDzTwXIlHCudT",
    },
  ],
  "app-development": [
    {
      title: "Time Wallet",
      client: "Available on Play Store",
      year: "2026",
      description: "Turn your time into money — track live earnings, work-day goals, and big money decisions. Available on Google Play Store.",
      cover: "/portfolio/app-development/timewallet-cover.jpg",
      images: [
        "/portfolio/app-development/timewallet-1.webp",
        "/portfolio/app-development/timewallet-2.webp",
        "/portfolio/app-development/timewallet-3.webp",
        "/portfolio/app-development/timewallet-4.webp",
      ],
      url: "https://play.google.com/store/apps/details?id=in.no1ads.timewallet&pcampaignid=web_share",
      featured: true,
    },
  ],
  "web-development": [
    {
      title: "Interactive Edutech website",
      client: "Innolite technologies",
      year: "2026",
      description: "Interactive edutech web platform built for modern learning experiences.",
      cover: "/portfolio/web-development/web-innolite.jpg",
      images: ["/portfolio/web-development/web-innolite.jpg"],
      url: "https://www.innolitetech.com/",
      featured: true,
    },
    {
      title: "E commerce website",
      client: "Pandam sweets",
      year: "2026",
      description: "Custom e-commerce storefront designed for effortless browsing and online ordering.",
      cover: "/portfolio/web-development/web-pandam.jpg",
      images: ["/portfolio/web-development/web-pandam.jpg"],
      url: "https://pandam.store/",
    },
    {
      title: "Ad Agency website",
      client: "No1 Ads",
      year: "2026",
      description: "Bold agency website showcasing campaigns, brand strategy, and creative production.",
      cover: "/portfolio/web-development/web-no1ads.jpg",
      images: ["/portfolio/web-development/web-no1ads.jpg"],
      url: "https://www.no1ads.in/",
    },
  ],
};
