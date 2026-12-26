const ServicesCard = ({ icon, title, description }) => (
  <div className="py-8 px-6 flex flex-col items-center borderRight borderBottom">
    <span className="text-4xl text-designColor mb-2">{icon}</span>
    <h3 className="font-titleFont text-lg font-semibold">{title}</h3>
    <p className="text-base text-center text-zinc-400 px-6">{description}</p>
  </div>
);

export default ServicesCard;
