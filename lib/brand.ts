export const BRAND = {
  fallbackName: "Sushi Kaze",
  heroTitle: "Vers gerold, klaar om af te halen.",
  heroText: "Kies uw sushi, maki of warm gerecht, kies een afhaaluur en betaal online. Alles wordt op bestelling bereid.",
  metaDescription: "Bestel online bij Sushi Kaze: sushi, maki, nigiri en warme gerechten. Kies een afhaaluur en haal af.",
  heroAlt: "Een schotel met verse sushi",
  popularLabel: "Meest besteld",
  menuIntro: "Tik op de plus om iets toe te voegen. Extra's kiest u per gerecht.",
  extrasNote: "Kies zelf uw extra's",
  cartEmpty: "Bekijk de kaart en voeg uw sushi toe!",
  footerBlurb: "Sushi, maki en warme gerechten. Online besteld, vers afgehaald.",
  themeColor: "#e9e4d8",
  layout: "rows" as "rows" | "grid",
  leaders: false,
  categories: null as readonly string[] | null,
  steps: [
      {
          "title": "Kies uw sushi",
          "text": "Sets, maki, nigiri of een warm gerecht."
      },
      {
          "title": "Kies uw afhaaluur",
          "text": "Per kwartier. Wij bereiden het vlak voor uw afhaling."
      },
      {
          "title": "Betaal en haal af",
          "text": "Online betaald, aan de toog afgehaald. Zonder wachtrij."
      }
  ],
} as const;

export const LIST_CLASS =
  BRAND.layout === "grid" ? "mt-5 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3" : "";

export const categoryFilter = BRAND.categories
  ? { slug: { in: [...BRAND.categories] } }
  : undefined;
