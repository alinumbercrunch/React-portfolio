import { Cursor, useTypewriter } from "react-simple-typewriter";
import { PROFILE, SOCIAL_LINKS } from "../../data/profile";
import LanguageSwitcher from "./LanguageSwitcher";

const ProfileCard = () => {
  const [role] = useTypewriter({
    words: PROFILE.roles,
    loop: true,
    typeSpeed: 30,
    deleteSpeed: 20,
    delaySpeed: 2000,
  });

  return (
    <aside className="w-5/12 h-full bg-bodyColor rounded-md shadow-testShadow">
      <div className="w-full h-3/5">
        <div>
          <img className="w-full h-full object-cover rounded-md" src={PROFILE.portrait} alt={PROFILE.name} />
          <div className="w-full h-2/5">
            <div className="flex flex-col items-center gap-2 py-10">
              <h1 className="text-4xl font-semibold">{PROFILE.name}</h1>
              <p className="text-base text-designColor tracking-wide font-semibold">
                {role} <Cursor cursorStyle="|" />
              </p>
              <div className="flex justify-center gap-2 mt-2">
                {SOCIAL_LINKS.map(({ id, label, icon: Icon, href }) => (
                  <span key={id} className="hover:text-designColor duration-300 cursor-pointer text-xl">
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                      <Icon />
                    </a>
                  </span>
                ))}
              </div>
              <LanguageSwitcher />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default ProfileCard;
