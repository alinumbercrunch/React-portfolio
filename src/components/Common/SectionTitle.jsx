import { useTranslation } from "react-i18next";

// `titleKey` names an { accent, rest } pair in the locale files; the accent word is highlighted.
const SectionTitle = ({ titleKey }) => {
  const { t } = useTranslation();

  return (
    <h2 className="font-titleFont font-bold text-xl capitalize text-textColor relative z-10 px-6 py-3 borderBottom group">
      <span className="text-designColor">{t(`${titleKey}.accent`)}</span> {t(`${titleKey}.rest`)}
      <span
        aria-hidden="true"
        className="w-8 h-8 bg-linear-to-t from-designColor to-gray-400 inline-block rounded-full absolute left-2 top-3 opacity-10 z-10 group-hover:translate-x-24 transition-transform duration-500"
      ></span>
    </h2>
  );
};

export default SectionTitle;
