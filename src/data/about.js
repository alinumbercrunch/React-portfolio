import { BiCodeAlt, BiCodeCurly } from "react-icons/bi";
import { DiScrum } from "react-icons/di";
import { FaProjectDiagram, FaTrophy } from "react-icons/fa";
import { IoServer } from "react-icons/io5";
import { MdFoodBank, MdPets } from "react-icons/md";

// Each id is the last segment of its translation key: about.facts.<id>, about.funFacts.items.<id>, ...
export const FACTS = ["residence", "address"];

export const FUN_FACTS = [
  { id: "githubAward", icon: FaTrophy },
  { id: "codingHours", icon: BiCodeCurly },
  { id: "tagine", icon: MdFoodBank },
  { id: "cats", icon: MdPets },
];

export const SERVICES = [
  { id: "ui", icon: BiCodeAlt },
  { id: "server", icon: IoServer },
  { id: "agile", icon: FaProjectDiagram },
  { id: "scrum", icon: DiScrum },
];
