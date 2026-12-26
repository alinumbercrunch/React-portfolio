import { useTranslation } from "react-i18next";
import { PROJECTS } from "../../data/projects";
import SectionTitle from "../Common/SectionTitle";
import ProjectCard from "./ProjectCard";

const half = Math.ceil(PROJECTS.length / 2);
const COLUMNS = [PROJECTS.slice(0, half), PROJECTS.slice(half)];

const Projects = () => {
  const { t } = useTranslation();

  return (
    <section id="projects">
      <SectionTitle titleKey="projects.title" />
      <div className="w-full grid grid-cols-2 gap-10">
        {COLUMNS.map((column) => (
          <div key={column[0].id} className="px-6">
            {column.map(({ id, image, href }) => (
              <ProjectCard
                key={id}
                href={href}
                image={image}
                title={t(`projects.items.${id}.title`)}
                category={t(`projects.items.${id}.category`)}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
