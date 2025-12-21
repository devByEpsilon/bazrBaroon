import { memo } from "react";
import { Header } from "../components/Header";
import { StorySection } from "../components/StorySection";
import { BankCard } from "../components/BankCard";
import { Footer } from "../components/Footer";
import { useLanguage } from "../hooks/useLanguage";

const DonatePage = memo(() => {
  const { translations } = useLanguage();

  return (
    <div className="relative z-10 max-w-6xl mx-auto px-8 min-h-screen flex flex-col items-center justify-start">
      <Header />

      <main className="w-full max-w-4xl mb-16 mt-8">
        <StorySection />

        <div className="mt-8">
          <BankCard />
        </div>
      </main>

      <Footer />
    </div>
  );
});

DonatePage.displayName = "DonatePage";

export default DonatePage;
