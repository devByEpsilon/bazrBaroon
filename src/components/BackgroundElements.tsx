import { memo } from 'react';

export const BackgroundElements = memo(() => {
  return (
    <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
      <div className="absolute top-[10%] left-[10%] text-[2rem] opacity-10 animate-float">
        🍃
      </div>
      <div className="absolute top-[60%] right-[15%] text-[1.5rem] opacity-10 animate-float" style={{ animationDelay: '3s' }}>
        🌱
      </div>
      <div className="absolute top-[30%] right-[25%] text-[1.8rem] opacity-10 animate-float" style={{ animationDelay: '6s' }}>
        💧
      </div>
      <div className="absolute bottom-[20%] left-[20%] text-[1.3rem] opacity-10 animate-float" style={{ animationDelay: '9s' }}>
        🌿
      </div>
      <div className="absolute left-[20%] -top-5 w-1 h-5 bg-gradient-to-b from-transparent to-blue-rain rounded-b-full opacity-15 animate-drop"></div>
      <div className="absolute left-1/2 -top-5 w-1 h-5 bg-gradient-to-b from-transparent to-blue-rain rounded-b-full opacity-15 animate-drop" style={{ animationDelay: '4s' }}></div>
      <div className="absolute left-4/5 -top-5 w-1 h-5 bg-gradient-to-b from-transparent to-blue-rain rounded-b-full opacity-15 animate-drop" style={{ animationDelay: '8s' }}></div>
    </div>
  );
});

BackgroundElements.displayName = 'BackgroundElements';

