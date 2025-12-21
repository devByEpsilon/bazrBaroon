import { memo } from "react";
import { useLanguage } from "../hooks/useLanguage";

export const Header = memo(() => {
  const { translations } = useLanguage();

  return (
    <header className="text-center mb-12 animate-fadeInUp">
      <div className="mb-4">
        <a href="/" className="no-underline" aria-label="Go to home">
          <div className="w-[clamp(140px,18vw,200px)] max-w-[200px] mx-auto bg-off-white border-4 border-green-primary rounded-[35px] p-[clamp(10px,1.8vw,16px)] shadow-soft transition-all duration-300 animate-scaleIn hover:scale-105 hover:shadow-lift flex items-center justify-center">
            <img
              src="/assets/images/logo.png"
              alt="bazrbaroon logo"
              className="w-full h-auto block object-contain"
            />
          </div>
        </a>
      </div>
      <h1 className="text-[clamp(2.5rem,8vw,4rem)] font-bold text-green-dark mt-4 flex items-center justify-center gap-2 -tracking-[0.02em]">
        <span className="text-gradient">{translations.brandName}</span>
        <span className="text-[0.8em] inline-block animate-wiggle">🌱</span>
      </h1>
    </header>
  );
});

Header.displayName = "Header";
