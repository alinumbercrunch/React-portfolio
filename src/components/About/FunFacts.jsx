import { useTranslation } from "react-i18next";
import { FUN_FACTS } from "../../data/about";
import FunCard from "./FunCard";

const FunFacts = () => {
  const { t } = useTranslation();

  return (
    <div className="px-0 grid grid-cols-4 pb-10">
      {FUN_FACTS.map(({ id, icon: Icon }) => (
        <FunCard key={id} icon={<Icon />} description={t(`about.funFacts.items.${id}`)} />
      ))}
    </div>
  );
};

export default FunFacts;
