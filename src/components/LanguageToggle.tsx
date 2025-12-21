import { memo } from 'react';
import { useLanguage } from '../hooks/useLanguage';

export const LanguageToggle = memo(() => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      type="button"
      aria-label="Toggle language"
      className="fixed top-8 left-8 z-[1000] bg-off-white border-2 border-green-primary rounded-full px-4 py-2 flex items-center gap-2 cursor-pointer shadow-soft transition-all duration-300 font-nunito font-semibold text-green-dark text-sm hover:scale-105 hover:shadow-lift hover:bg-green-sprout/10 focus:outline-2 focus:outline-green-primary focus:outline-offset-2 active:scale-95 rtl:left-auto rtl:right-8"
    >
      <span className="text-xl flex items-center">🌍</span>
      <span className="font-bold tracking-wider">{language === 'fa' ? 'FA' : 'EN'}</span>
    </button>
  );
});

LanguageToggle.displayName = 'LanguageToggle';

