import { memo } from "react";
import { BackgroundElements } from "./components/BackgroundElements";
import { LanguageToggle } from "./components/LanguageToggle";
import { Header } from "./components/Header";
import { Tagline } from "./components/Tagline";
import { LinkCard } from "./components/LinkCard";
import { StorySection } from "./components/StorySection";
import { BankCard } from "./components/BankCard";
import DonatePage from "./pages/DonatePage";
import { Footer } from "./components/Footer";
import { useLanguage } from "./hooks/useLanguage";

const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-12 h-12"
  >
    <rect
      x="2"
      y="2"
      width="20"
      height="20"
      rx="5"
      ry="5"
      stroke="currentColor"
      strokeWidth="2"
    />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);

const TelegramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-12 h-12"
  >
    <path
      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.13-.31-1.09-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"
      fill="currentColor"
    />
  </svg>
);

const DonationIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-12 h-12"
  >
    <path
      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
      fill="currentColor"
    />
  </svg>
);

const App = memo(() => {
  const { translations } = useLanguage();

  return (
    <>
      <BackgroundElements />
      <LanguageToggle />
      {window.location.pathname === "/donate" ? (
        <DonatePage />
      ) : (
        <div className="relative z-10 max-w-6xl mx-auto px-8 min-h-screen flex flex-col items-center justify-center">
          <Header />
          <Tagline />

          <section
            className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-8 w-full max-w-4xl mb-16 animate-fadeInUp"
            style={{ animationDelay: "0.5s" }}
          >
            <LinkCard
              href="https://instagram.com/bazrbaroon"
              icon={<InstagramIcon />}
              title={translations.instagram}
              subtitle={translations.instagramSub}
              accent="🌿"
              variant="instagram"
            />
            <LinkCard
              href="https://t.me/bazrbaroon"
              icon={<TelegramIcon />}
              title={translations.telegram}
              subtitle={translations.telegramSub}
              accent="💧"
              variant="telegram"
            />
            <LinkCard
              href="/donate"
              icon={<DonationIcon />}
              title={translations.donate}
              subtitle={translations.donateSub}
              accent="💚"
              variant="donation"
            />
          </section>

          <Footer />
        </div>
      )}
    </>
  );
});

App.displayName = "App";

export default App;
