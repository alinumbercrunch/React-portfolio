import dungeonTogether from "../assets/Dun.png";
import guidedEscape from "../assets/Guided.jpg";
import lemonadeStand from "../assets/Lemonade.jpg";
import railsSake from "../assets/RailsSake.jpg";
import reactPortfolio from "../assets/ReactP.png";
import shoppiSheep from "../assets/ShoppiSheep.jpg";

// Listed column by column: the first half fills the left column, the rest the right.
// Titles and categories live under projects.items.<id> in the locale files.
export const PROJECTS = [
  { id: "shoppiSheep", image: shoppiSheep, href: "https://github.com/alinumbercrunch/rails-ecommerce" },
  { id: "railsSake", image: railsSake, href: "https://github.com/alinumbercrunch/react-sake" },
  { id: "guidedEscape", image: guidedEscape, href: "https://github.com/alinumbercrunch/guided-escapes" },
  { id: "lemonadeStand", image: lemonadeStand, href: "https://github.com/alinumbercrunch/lemonade-stand" },
  { id: "dungeonTogether", image: dungeonTogether, href: "https://cpuabuse.github.io/dungeon-together/#/" },
  { id: "reactPortfolio", image: reactPortfolio, href: "https://github.com/alinumbercrunch/React-portfolio" },
];
