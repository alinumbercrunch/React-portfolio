import SectionTitle from "../Common/SectionTitle";
import Skills from "./Skills";
import Timeline from "./Timeline";

const Resume = () => (
  <section id="resume">
    <SectionTitle titleKey="resume.skillsTitle" />
    <Skills />
    <SectionTitle titleKey="resume.resumeTitle" />
    <Timeline />
  </section>
);

export default Resume;
