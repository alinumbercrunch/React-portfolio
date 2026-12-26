import { useTranslation } from "react-i18next";
import { NAV_ITEMS } from "../../data/navigation";

const ITEM_CLASSES =
  "w-full h-6 text-textColor text-xl flex items-center justify-center hover:text-designColor duration-300 cursor-pointer relative group";
// Slides out to the right of the icon on hover.
const LABEL_CLASSES =
  "absolute text-black font-semibold text-sm uppercase bg-designColor px-4 py-px rounded-md left-0 translate-x-8 group-hover:translate-x-12 transition-all duration-300 z-200 opacity-0 group-hover:opacity-100";

const NavRail = ({ activeId, onSelect }) => {
  const { t } = useTranslation();

  return (
    <nav className="w-16 h-96 bg-transparent flex flex-col">
      <div className="w-full h-80 bg-bodyColor rounded-md py-6 flex flex-col items-center justify-between">
        {NAV_ITEMS.map(({ id, icon: Icon, href }) => {
          const label = <span className={LABEL_CLASSES}>{t(`nav.${id}`)}</span>;

          return href ? (
            <a key={id} href={href} target="_blank" rel="noopener noreferrer" className={ITEM_CLASSES}>
              <Icon />
              {label}
            </a>
          ) : (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              aria-current={id === activeId ? "true" : undefined}
              className={ITEM_CLASSES}
            >
              <Icon />
              {label}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default NavRail;
