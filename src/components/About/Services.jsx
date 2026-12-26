import { useTranslation } from "react-i18next";
import { SERVICES } from "../../data/about";
import ServicesCard from "./ServicesCard";

const Services = () => {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-2">
      {SERVICES.map(({ id, icon: Icon }) => (
        <ServicesCard
          key={id}
          icon={<Icon />}
          title={t(`about.services.items.${id}.title`)}
          description={t(`about.services.items.${id}.description`)}
        />
      ))}
    </div>
  );
};

export default Services;
