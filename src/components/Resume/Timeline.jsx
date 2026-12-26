import { GiGraduateCap } from "react-icons/gi";
import { MdWork } from "react-icons/md";
import { Trans, useTranslation } from "react-i18next";
import { EDUCATION, EXPERIENCE } from "../../data/resume";
import ResumeCard from "./ResumeCard";
import ResumeTitle from "./ResumeTitle";
import SplitColumns from "./SplitColumns";

// One column of dated entries; `group` is "experience" or "education" under resume.* in the locale files.
const TimelineColumn = ({ group, icon, entries }) => {
  const { t } = useTranslation();
  const key = (id, field) => `resume.${group}.items.${id}.${field}`;

  return (
    <>
      <ResumeTitle icon={icon}>{t(`resume.${group}.title`)}</ResumeTitle>
      {entries.map(({ id, period, current }) => (
        <ResumeCard
          key={id}
          period={period}
          current={current}
          title={t(key(id, "title"))}
          subTitle={t(key(id, "subTitle"))}
          // Trans, not t(): descriptions contain <strong> and <br />.
          description={<Trans t={t} i18nKey={key(id, "description")} />}
        />
      ))}
    </>
  );
};

const Timeline = () => (
  <SplitColumns
    left={<TimelineColumn group="experience" icon={<MdWork />} entries={EXPERIENCE} />}
    right={<TimelineColumn group="education" icon={<GiGraduateCap />} entries={EDUCATION} />}
  />
);

export default Timeline;
