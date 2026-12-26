import SectionTitle from "../Common/SectionTitle";
import AboutMe from "./AboutMe";
import FunFacts from "./FunFacts";
import Services from "./Services";

const About = () => (
  <section id="about" className="w-full">
    <SectionTitle titleKey="about.title" />
    <AboutMe />
    <SectionTitle titleKey="about.funFacts.title" />
    <FunFacts />
    <SectionTitle titleKey="about.services.title" />
    <Services />
  </section>
);

export default About;
