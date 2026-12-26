// Building blocks shared by the project and blog cards: frame, zooming image, caption.

export const Card = ({ children }) => (
  <div className="w-full py-8 flex flex-col justify-center items-center border-b border-b-zinc-800 transition-transform transform hover:scale-105 group">
    {children}
  </div>
);

// Pass `alt` only when the image is the sole content of its link.
export const CardImage = ({ src, alt = "" }) => (
  <div className="w-full h-full mb-3 overflow-hidden relative cursor-pointer group">
    <img
      src={src}
      alt={alt}
      className="w-full h-auto object-cover transition-transform transform group-hover:scale-110"
    />
    <div className="w-full h-full absolute top-0 left-0 hover:bg-linear-to-t from-green-600 via-green-600 to-green-200 opacity-20"></div>
  </div>
);

export const CardCaption = ({ title, category }) => (
  <div className="text-center">
    <h3 className="font-titleFont text-lg font-semibold text-designColor">{title}</h3>
    <p className="text-base text-gray-400 mt-1 group-hover:text-designColor duration-300">{category}</p>
  </div>
);
