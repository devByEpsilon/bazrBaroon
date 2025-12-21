import { memo } from 'react';
import { useLanguage } from '../hooks/useLanguage';

export const StorySection = memo(() => {
  const { translations } = useLanguage();

  return (
    <section className="w-full max-w-4xl mb-16 animate-fadeInUp" style={{ animationDelay: '0.6s' }}>
      <div className="bg-off-white rounded-3xl p-12 shadow-soft border-2 border-transparent transition-all duration-300">
        <h2 className="text-[clamp(1.8rem,4vw,2.5rem)] font-bold text-green-dark text-center mb-8 text-gradient">
          {translations.storyTitle}
        </h2>
        <div className="text-brown-earth leading-[1.8]">
          <p className="text-[clamp(1rem,2vw,1.1rem)] mb-8 text-justify">
            {translations.storyPara1}
          </p>
          <p className="text-[clamp(1rem,2vw,1.1rem)] mb-8 text-justify">
            {translations.storyPara2}
          </p>
          <p className="text-[clamp(1rem,2vw,1.1rem)] text-justify">
            {translations.storyPara3}
          </p>
        </div>
      </div>
    </section>
  );
});

StorySection.displayName = 'StorySection';

