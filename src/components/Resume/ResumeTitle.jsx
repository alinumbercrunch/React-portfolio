const ResumeTitle = ({ icon, children }) => (
  <h3 className="text-lg text-gray-300 uppercase font-medium flex items-center gap-2 py-3">
    <span className="text-designColor text-2xl">{icon}</span>
    {children}
  </h3>
);

export default ResumeTitle;
