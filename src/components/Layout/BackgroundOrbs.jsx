// Decorative background: blurred colour dots on slowly rotating frames.
// `frame` sizes and places a rotating square, `spin` picks its direction, `dots` sit inside it.
const ORBS = [
  {
    frame: "w-96 h-96 relative top-0 left-10",
    spin: "animate-spin-slow",
    dots: [
      "w-32 h-32 bg-designColor top-0 blur-xl",
      "w-24 h-24 bg-green-600 -bottom-10 left-16 blur-xl",
      "w-28 h-28 bg-designColor top-32 -right-10 blur-2xl",
    ],
  },
  {
    frame: "w-96 h-96 absolute bottom-0 right-32",
    spin: "animate-spin-slow",
    dots: [
      "w-52 h-52 bg-designColor top-0 left-12 blur-2xl",
      "w-24 h-24 bg-green-600 bottom-20 right-16 blur-xl",
      "w-28 h-28 bg-designColor top-48 right-8 blur-2xl",
    ],
  },
  {
    frame: "w-96 h-96 absolute top-72 left-72",
    spin: "animate-reverse-spin",
    dots: [
      "w-32 h-32 bg-gray-400 top-0 blur-xl",
      "w-24 h-24 bg-slate-500 -bottom-10 left-16 blur-sm",
      "w-28 h-28 bg-blue-600 top-32 -right-10 blur-2xl",
    ],
  },
  {
    frame: "w-[800px] h-[800px] absolute top-0 left-1/3",
    spin: "animate-reverse-spin",
    dots: [
      "w-40 h-40 bg-designColor top-10 right-0 blur-3xl",
      "w-28 h-28 bg-blue-600 bottom-32 right-20 blur-2xl",
      "w-28 h-28 bg-blue-600 top-0 -right-10 blur-2xl",
    ],
  },
  {
    frame: "w-96 h-96 absolute bottom-0 -left-10",
    spin: "animate-reverse-spin",
    dots: [
      "w-24 h-24 bg-yellow-500 -bottom-10 left-16 blur-xl",
      "w-28 h-28 bg-designColor top-32 -right-10 blur-2xl",
    ],
  },
];

const BackgroundOrbs = () => (
  <div aria-hidden="true" className="w-full h-full absolute top-0 left-0 z-10">
    {ORBS.map(({ frame, spin, dots }) => (
      <div key={frame} className={frame}>
        <div className={`w-full h-full relative ${spin}`}>
          {dots.map((dot) => (
            <div key={dot} className={`rounded-full absolute ${dot}`}></div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default BackgroundOrbs;
