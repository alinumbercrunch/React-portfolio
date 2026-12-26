import { FaUser, FaYoutube } from "react-icons/fa";
import { MdWork } from "react-icons/md";
import { PiReadCvLogo } from "react-icons/pi";
import { SiGooglechat } from "react-icons/si";

export const DEFAULT_SECTION = "about";

// Icon rail, top to bottom. An item with `href` is an external link; the others switch section.
export const NAV_ITEMS = [
  { id: "about", icon: FaUser },
  { id: "projects", icon: MdWork },
  { id: "blog", icon: SiGooglechat },
  { id: "music", icon: FaYoutube, href: "https://www.youtube.com/watch?v=4cc1cZvFBzs" },
  { id: "resume", icon: PiReadCvLogo },
];
