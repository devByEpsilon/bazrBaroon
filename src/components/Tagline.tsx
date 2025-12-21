import { memo } from 'react';
import { useLanguage } from '../hooks/useLanguage';

export const Tagline = memo(() => {
  const { translations } = useLanguage();

  return (
    <section className="text-center mb-16 max-w-[600px] animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
      <p
        className="text-[clamp(1.1rem,3vw,1.5rem)] leading-[1.8] text-brown-earth font-normal italic"
        dangerouslySetInnerHTML={{ __html: translations.tagline }}
      />
    </section>
  );
});

Tagline.displayName = 'Tagline';

