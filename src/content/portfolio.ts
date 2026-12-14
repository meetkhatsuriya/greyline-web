/**
 * PORTFOLIO - websites designed and built by Greyline Web.
 * Website builds only: no marketing results are claimed for these projects.
 *
 * • `show: false` hides a project everywhere (e.g. if a client asks not to be listed).
 * • `featured: true` puts it on the homepage (6 recommended).
 * • `image`: add a screenshot to /public/portfolio/ (e.g. "/portfolio/magana.jpg", ~1600×1000)
 *   and set the path here; until then a typographic tile is shown.
 */

export type PortfolioCategory =
  | "Watches & Jewellery"
  | "Fashion & Accessories"
  | "Beauty & Wellness"
  | "Food & Grocery"
  | "Home & Interiors"
  | "Lifestyle & Gifting"
  | "Services & Platforms";

export type PortfolioItem = {
  slug: string;
  name: string;
  url: string;
  category: PortfolioCategory;
  sells: string;
  location: string;
  country: string;
  platform?: string;
  featured?: boolean;
  show?: boolean;
  image?: string;
};

const items: PortfolioItem[] = [
  { slug: "magana", image: "/portfolio/magana.webp", name: "Magana", url: "https://maganawatches.com/", category: "Watches & Jewellery", sells: "Purposeful luxury watches", location: "UAE", country: "UAE", platform: "Shopify", featured: true },
  { slug: "emerald-house-jaipur", image: "/portfolio/emerald-house-jaipur.webp", name: "Emerald House Jaipur", url: "https://emeraldhousejaipur.com/", category: "Watches & Jewellery", sells: "Fine jewellery in precious metals and gemstones", location: "Jaipur · Mexico City", country: "India", platform: "Shopify", featured: true },
  { slug: "only-watches", image: "/portfolio/only-watches.webp", name: "Only Watches", url: "https://onlywatches.in/", category: "Watches & Jewellery", sells: "Authentic men's and women's watches from leading brands", location: "India", country: "India" },
  { slug: "artisan-virasat", image: "/portfolio/artisan-virasat.webp", name: "Artisan Virasat", url: "https://artisanvirasat.com/", category: "Home & Interiors", sells: "Handcrafted Indian art, from oil to miniature paintings", location: "Rajasthan", country: "India" },
  { slug: "greyweave", image: "/portfolio/greyweave.webp", name: "Greyweave", url: "https://greyweave.com/", category: "Home & Interiors", sells: "Handmade carpets and rugs from Jaipur", location: "Jaipur", country: "India" },
  { slug: "mastoor", image: "/portfolio/mastoor.webp", name: "Mastoor", url: "https://mastoor.co/", category: "Fashion & Accessories", sells: "Modest menswear, grooming and editorial", location: "Amsterdam", country: "Netherlands", platform: "Shopify" },
  { slug: "agnaya", image: "/portfolio/agnaya.webp", name: "Agnaya", url: "https://agnaya.in/", category: "Beauty & Wellness", sells: "Ayurvedic hair and body rituals", location: "India", country: "India", platform: "Shopify" },
  { slug: "lunour", image: "/portfolio/lunour.webp", name: "LUNOUR", url: "https://lunourofficial.com/", category: "Fashion & Accessories", sells: "Contemporary day-to-night womenswear", location: "UAE", country: "UAE", platform: "Shopify" },
  { slug: "time-square-watches", image: "/portfolio/time-square-watches.webp", name: "Time Square Watches", url: "https://timesquarewatchesuae.com/", category: "Watches & Jewellery", sells: "Premium watch retailer, English and Arabic", location: "Abu Dhabi", country: "UAE", platform: "Shopify" },
  { slug: "subculture", image: "/portfolio/subculture.webp", name: "Subculture", url: "https://leathersubculture.com/", category: "Fashion & Accessories", sells: "Handcrafted leather fashion", location: "Jaipur", country: "India", platform: "Shopify" },
  { slug: "healthy-master", image: "/portfolio/healthy-master.webp", name: "Healthy Master", url: "https://healthymaster.in/", category: "Food & Grocery", sells: "Baked and roasted millet snacks", location: "Bengaluru", country: "India", platform: "Shopify" },
  { slug: "stylobug", image: "/portfolio/stylobug.webp", name: "StyloBug", url: "https://stylobug.com/", category: "Fashion & Accessories", sells: "Children's ethnic and party wear", location: "India", country: "India", platform: "Shopify" },
  { slug: "glidinggear", image: "/portfolio/glidinggear.webp", name: "GlidingGear Company", url: "https://www.glidinggearcompany.com/", category: "Fashion & Accessories", sells: "Leather wallets, bags and riding essentials", location: "India", country: "India", platform: "Shopify" },
  { slug: "the-fabrique", image: "/portfolio/the-fabrique.webp", name: "The Fabrique", url: "https://thefabrique.ae/", category: "Food & Grocery", sells: "Premium halal butchery, grazing and delivery", location: "Dubai", country: "UAE", platform: "Shopify", featured: true },
  { slug: "stylemeghd", image: "/portfolio/stylemeghd.webp", name: "StyleMe GHD", url: "https://stylemeghd.com/", category: "Home & Interiors", sells: "Curated furniture, rugs and lighting", location: "International", country: "International", platform: "Shopify" },
  { slug: "ill-write-you-letters", image: "/portfolio/ill-write-you-letters.webp", name: "I'll Write You Letters", url: "https://illwriteyouletters.com/", category: "Fashion & Accessories", sells: "Contemporary streetwear", location: "Dubai", country: "UAE", platform: "Shopify" },
  { slug: "handicraft-haveli", image: "/portfolio/handicraft-haveli.webp", name: "Handicraft Haveli", url: "https://handicrafthavelijaipur.com/", category: "Home & Interiors", sells: "Indian handicrafts, brass, marble and vintage furniture", location: "Jaipur", country: "India", platform: "Shopify" },
  { slug: "padma-events", image: "/portfolio/padma-events.webp", name: "Padma Events", url: "https://www.padmaeventsllc.com/", category: "Services & Platforms", sells: "Event management and production", location: "Dubai", country: "UAE" },
  { slug: "arlo-stone", image: "/portfolio/arlo-stone.webp", name: "Arlo Stone & Finishes", url: "https://arlostone.com.au/", category: "Home & Interiors", sells: "Natural stone, tiles and bespoke finishes", location: "Sunshine Coast", country: "Australia", platform: "Shopify", featured: true },
  { slug: "loukiya", image: "/portfolio/loukiya.webp", name: "Loukiya", url: "https://www.loukiya.com/", category: "Fashion & Accessories", sells: "Designer bridal and occasion wear", location: "Dorking, Surrey", country: "United Kingdom", platform: "Shopify", featured: true },
  { slug: "unsaid", image: "/portfolio/unsaid.webp", name: "Unsaid", url: "https://unsaid.com/", category: "Watches & Jewellery", sells: "Lab-grown diamond jewellery", location: "Paris", country: "France" },
  { slug: "amrita-naturals", image: "/portfolio/amrita-naturals.webp", name: "Amrita Naturals", url: "https://amritanaturals.co.in/", category: "Beauty & Wellness", sells: "Organic herbal teas and superfoods", location: "Jaipur", country: "India", platform: "Shopify" },
  { slug: "silksouq", image: "/portfolio/silksouq.webp", name: "SilkSouq", url: "https://www.silksouq.com/", category: "Beauty & Wellness", sells: "Mulberry silk sleep and beauty", location: "UAE", country: "UAE", platform: "Shopify" },
  { slug: "ancora", image: "/portfolio/ancora.webp", name: "Ancora 1919", url: "https://ancora1919.it/", category: "Lifestyle & Gifting", sells: "Handcrafted Italian writing instruments", location: "Milan", country: "Italy", platform: "Shopify", featured: true },
  { slug: "salvatori", image: "/portfolio/salvatori.webp", name: "Salvatori", url: "https://www.salvatoriofficial.com/", category: "Home & Interiors", sells: "Italian natural stone surfaces, bathrooms and home decor", location: "Tuscany", country: "Italy" },
  { slug: "hobbyz", image: "/portfolio/hobbyz.webp", name: "Hobbyz", url: "https://www.hobbyz.ae/", category: "Lifestyle & Gifting", sells: "Children's books, new and pre-loved", location: "UAE", country: "UAE", platform: "Shopify" },
  { slug: "glome", image: "/portfolio/glome.webp", name: "GLOME", url: "https://glome.app/", category: "Services & Platforms", sells: "Private members' travel club", location: "International", country: "International", platform: "Framer" },
];

export const portfolio = items.filter((p) => p.show !== false);
export const featuredPortfolio = portfolio.filter((p) => p.featured);
export const portfolioCategories = Array.from(new Set(portfolio.map((p) => p.category)));
export const portfolioCountries = Array.from(new Set(portfolio.map((p) => p.country).filter((c) => c !== "International")));
export const domainOf = (url: string) => new URL(url).hostname.replace(/^www\./, "");
