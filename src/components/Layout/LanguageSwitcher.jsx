import { useTranslation } from "react-i18next";
import { LANGUAGES } from "../../i18n";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  return (
    <div className="flex justify-center gap-2 mt-4">
      {Object.entries(LANGUAGES).map(([code, { nativeName }]) => (
        <button
          key={code}
          type="button"
          lang={code}
          onClick={() => i18n.changeLanguage(code)}
          disabled={i18n.resolvedLanguage === code}
          className="px-3 py-1 border rounded-sm text-gray-600 hover:text-designColor transition-colors"
        >
          {nativeName}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
