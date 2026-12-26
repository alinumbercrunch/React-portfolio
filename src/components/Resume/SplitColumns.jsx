// Two equal columns separated by a hairline.
const SplitColumns = ({ left, right }) => (
  <div className="w-full grid grid-cols-9 px-6">
    <div className="col-span-4">{left}</div>
    <div className="w-full h-full flex justify-center items-center">
      <span className="w-px h-full bg-zinc-800 inline-flex"></span>
    </div>
    <div className="col-span-4">{right}</div>
  </div>
);

export default SplitColumns;
