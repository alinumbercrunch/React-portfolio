const BADGE_CLASSES = "w-24 text-center text-sm py-px border border-zinc-600 rounded-md";

// `current` highlights the period badge of the ongoing entry.
const ResumeCard = ({ period, current = false, title, subTitle, description }) => (
  <div className="w-full py-6 flex flex-col gap-2.5 border-b">
    <p className={`${BADGE_CLASSES} ${current ? "text-designColor font-semibold" : "text-[#999]"}`}>{period}</p>
    <h4 className="text-lg text-gray-200 font-medium">{title}</h4>
    <p className="text-sm text-[#999] -mt-2">{subTitle}</p>
    <p className="text-base text-[#999] font-medium pr-10">{description}</p>
  </div>
);

export default ResumeCard;
