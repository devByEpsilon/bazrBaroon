import { memo, ReactNode } from 'react';

interface LinkCardProps {
  href: string;
  icon: ReactNode;
  title: string;
  subtitle: string;
  accent: string;
  variant?: 'instagram' | 'telegram' | 'donation';
}

export const LinkCard = memo(({ href, icon, title, subtitle, accent, variant = 'instagram' }: LinkCardProps) => {
  const variantStyles = {
    instagram: 'from-off-white to-green-sprout/10',
    telegram: 'from-off-white to-blue-rain/10',
    donation: 'from-off-white to-green-primary/15',
  };

  const iconStyles = {
    instagram: 'text-green-primary bg-green-sprout/20',
    telegram: 'text-blue-sky bg-blue-rain/20',
    donation: 'text-brown-soil bg-brown-soil/15',
  };

  const titleStyles = {
    instagram: 'text-green-dark',
    telegram: 'text-blue-sky',
    donation: 'text-brown-soil',
  };

  const CardContent = (
    <div className="relative z-10 flex flex-col items-center text-center">
      <div className={`w-20 h-20 mb-8 flex items-center justify-center rounded-2xl transition-transform duration-400 group-hover:scale-110 group-hover:rotate-[5deg] ${iconStyles[variant]}`}>
        {icon}
      </div>
      <h2 className={`text-3xl font-bold mb-2 ${titleStyles[variant]}`}>
        {title}
      </h2>
      <p className="text-base text-brown-earth font-normal mt-2">
        {subtitle}
      </p>
      <div className="absolute top-4 right-4 text-5xl opacity-15 transition-all duration-400 group-hover:scale-125 group-hover:rotate-[15deg] group-hover:opacity-25">{accent}</div>
    </div>
  );

  if (href.startsWith('#')) {
    return (
      <div className={`relative bg-gradient-to-br ${variantStyles[variant]} rounded-3xl p-12 shadow-soft transition-all duration-400 border-2 border-transparent hover:-translate-y-2.5 hover:scale-[1.02] hover:shadow-lift hover:shadow-glow hover:border-green-light overflow-hidden before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-br before:from-green-sprout/10 before:to-blue-rain/10 before:opacity-0 before:transition-opacity before:duration-400 hover:before:opacity-100 group`}>
        {CardContent}
      </div>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`relative bg-gradient-to-br ${variantStyles[variant]} rounded-3xl p-12 shadow-soft transition-all duration-400 border-2 border-transparent hover:-translate-y-2.5 hover:scale-[1.02] hover:shadow-lift hover:shadow-glow hover:border-green-light overflow-hidden no-underline text-inherit before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-br before:from-green-sprout/10 before:to-blue-rain/10 before:opacity-0 before:transition-opacity before:duration-400 hover:before:opacity-100 group`}
    >
      {CardContent}
    </a>
  );
});

LinkCard.displayName = 'LinkCard';

