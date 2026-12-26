import { Trans, useTranslation } from "react-i18next";
import { FACTS } from "../../data/about";

const AboutMe = () => {
  const { t } = useTranslation();

  return (
    <div className="flex pb-6">
      <div className="w-1/2 text-zinc-400 p-6 borderRight flex flex-col">
        <div className="py-6">
          <h3 className="font-semibold mb-1 text-lg">{t("about.intro.heading")}</h3>
          <p className="text-base leading-6">
            {/* Trans, not t(): the text contains a <br />. */}
            <Trans t={t} i18nKey="about.intro.body" />
          </p>
        </div>
      </div>
      <div className="w-1/2 p-6">
        <ul>
          {FACTS.map((id) => (
            <li key={id} className="aboutRightLi">
              <span className="aboutRightLiSpan">{t(`about.facts.${id}.label`)}</span>
              {t(`about.facts.${id}.value`)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default AboutMe;
