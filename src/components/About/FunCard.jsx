const FunCard = ({ icon, description }) => (
  <div>
    <div className="w-full flex flex-col items-center gap-2 py-8 border-r border-r-zinc-800 border-b border-b-zinc-800">
      <span className="text-2xl text-designColor">{icon}</span>
      <p className="text-base w-32 h-10 text-center text-gray-300 hover:text-white">{description}</p>
    </div>
  </div>
);

export default FunCard;
