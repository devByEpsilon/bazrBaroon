import { memo } from 'react';
import { useLanguage } from '../hooks/useLanguage';

export const Footer = memo(() => {
  const { translations } = useLanguage();

  return (
    <footer className="mt-auto pt-12 text-center w-full animate-fadeInUp pb-4" style={{ animationDelay: '0.7s' }}>
      <div className="w-full max-w-md h-1 mx-auto mb-8 bg-gradient-to-r from-transparent via-brown-soil via-brown-earth via-brown-soil to-transparent rounded-full opacity-40"></div>
      <p className="text-sm text-brown-earth font-normal flex items-center justify-center gap-2">
        <span className="text-xl animate-grow">🌱</span>
        <span>{translations.footer}</span>
      </p>
    </footer>
  );
});

Footer.displayName = 'Footer';

