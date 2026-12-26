import { FaGithub, FaLinkedin } from "react-icons/fa";
import portrait from "../assets/bannerImg.jpg";

export const PROFILE = {
  name: "Ali Haddi",
  portrait,
  // Cycled by the typewriter under the name.
  roles: ["Web Developer", "Full Stack Developer", "Consultant"],
};

export const SOCIAL_LINKS = [
  { id: "github", label: "GitHub", icon: FaGithub, href: "https://github.com/alinumbercrunch" },
  { id: "linkedin", label: "LinkedIn", icon: FaLinkedin, href: "https://www.linkedin.com/notifications/?filter=all" },
];
