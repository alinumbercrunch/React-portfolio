import { FaLaptopCode } from "react-icons/fa";
import { IoLanguageSharp } from "react-icons/io5";
import { useTranslation } from "react-i18next";
import { SPOKEN_LANGUAGES, TECH_STACKS, TECH_STACKS_TITLE } from "../../data/resume";
import ResumeTitle from "./ResumeTitle";
import SplitColumns from "./SplitColumns";

const TechStacks = () => (
  <>
    <ResumeTitle icon={<FaLaptopCode />}>{TECH_STACKS_TITLE}</ResumeTitle>
    <div className="py-4">
      {TECH_STACKS.map(({ title, items }) => (
        <div key={title} className="p-4 border border-zinc-800 rounded-md bg-zinc-900">
          <p className="text-lg font-semibold text-[#f5f5f5] mb-2">{title}</p>
          <p className="text-sm text-[#999]">{items}</p>
        </div>
      ))}
    </div>
  </>
);

const SpokenLanguages = () => {
  const { t } = useTranslation();

  return (
    <>
      <ResumeTitle icon={<IoLanguageSharp />}>{t("resume.languages.title")}</ResumeTitle>
      <div className="py-4">
        {SPOKEN_LANGUAGES.map(({ id, level }) => (
          <div key={id} className="py-3 border-b border-zinc-800">
            <p className="text-base -mb-1.5">{t(`resume.languages.items.${id}`)}</p>
            <span className="w-full bg-zinc-600 h-1 inline-flex relative">
              {/* Inline width: Tailwind cannot generate classes from runtime values. */}
              <span className="h-full absolute top-0 left-0 bg-designColor" style={{ width: `${level}%` }}></span>
            </span>
          </div>
        ))}
      </div>
    </>
  );
};

const Skills = () => <SplitColumns left={<TechStacks />} right={<SpokenLanguages />} />;

export default Skills;
