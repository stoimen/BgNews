export const sources = [
  {
    id: "boulevard",
    name: "Boulevard Bulgaria",
    shortName: "Boulevard",
    color: "#f97316",
    feedUrl: "https://boulevardbulgaria.bg/feed.atom",
  },
  {
    id: "bnt",
    name: "BNT News",
    shortName: "BNT",
    color: "#dc2626",
    feedUrl: "http://news.bnt.bg/bg/rss/news.xml",
  },
  {
    id: "nova",
    name: "Nova",
    shortName: "Nova",
    color: "#00a7d8",
    feedUrl: "https://nova.bg/rss/latest",
  },
  {
    id: "bta",
    name: "BTA",
    shortName: "BTA",
    color: "#0f766e",
    feedUrl: "https://www.bta.bg/bg/rss/free",
    // bta.bg answers 403 to GitHub's runners; Google News still indexes its stories.
    fallbackFeedUrl: "https://news.google.com/rss/search?q=site:bta.bg+when:2d&hl=bg&gl=BG&ceid=BG:bg",
  },
  {
    id: "darik",
    name: "Darik News",
    shortName: "Darik",
    color: "#7c3aed",
    feedUrl: "https://dariknews.bg/rss.php",
  },
  {
    id: "economic",
    name: "Economic.bg",
    shortName: "Economic",
    color: "#16a34a",
    feedUrl: "https://www.economic.bg/rss/all.xml",
  },
  {
    id: "sega",
    name: "Sega",
    shortName: "Sega",
    color: "#be123c",
    feedUrl: "https://www.segabg.com/rss/hot-news",
  },
] as const;
