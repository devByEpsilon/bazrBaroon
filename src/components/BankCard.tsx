import { memo, useCallback, useMemo } from "react";
import { useLanguage } from "../hooks/useLanguage";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";

export const BankCard = memo(() => {
  const { translations, language } = useLanguage();
  const { copied, copyToClipboard } = useCopyToClipboard();

  const cardNumberWithoutSpaces = useMemo(
    () => translations.bankCardNumberValue.replace(/\s/g, ""),
    [translations.bankCardNumberValue]
  );

  const handleCopy = useCallback(() => {
    copyToClipboard(cardNumberWithoutSpaces);
  }, [cardNumberWithoutSpaces, copyToClipboard]);

  const buttonText = useMemo(
    () => (copied ? translations.copiedText : translations.copyButton),
    [copied, translations.copiedText, translations.copyButton]
  );

  return (
    <section
      className="w-full max-w-4xl mb-16 animate-fadeInUp"
      style={{ animationDelay: "0.7s" }}
    >
      <div className="bg-off-white rounded-3xl p-12 shadow-soft border-2 border-transparent">
        <h2 className="text-[clamp(1.8rem,4vw,2.5rem)] font-bold text-green-dark text-center mb-8 text-gradient">
          {translations.bankCardTitle}
        </h2>
        <div className="bg-gradient-to-br from-green-dark to-green-primary rounded-2xl p-12 mb-8 shadow-soft text-off-white min-h-[200px] flex items-center justify-center">
          <div className="w-full">
            <div className="mb-8">
              <label className="text-sm font-semibold opacity-90 block mb-2 uppercase tracking-wider">
                {translations.bankCardNumber}:
              </label>
              <p
                className="text-xl font-bold font-mono tracking-widest break-all"
                dir={language === "fa" ? "ltr" : undefined}
                style={language === "fa" ? { direction: "ltr" } : undefined}
              >
                {translations.bankCardNumberValue}
              </p>
            </div>
            <div>
              <label className="text-sm font-semibold opacity-90 block mb-2 uppercase tracking-wider">
                {translations.bankCardName}:
              </label>
              <p className="text-xl font-bold font-mono tracking-widest break-all">
                {translations.bankCardNameValue}
              </p>
            </div>
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="w-full bg-green-primary text-off-white border-none rounded-2xl py-4 px-8 text-base font-semibold cursor-pointer flex items-center justify-center gap-2 transition-all duration-300 font-nunito shadow-soft hover:bg-green-dark hover:-translate-y-0.5 hover:shadow-lift active:translate-y-0"
        >
          <span className="text-xl">📋</span>
          <span className="font-semibold">{buttonText}</span>
        </button>
      </div>
    </section>
  );
});

BankCard.displayName = "BankCard";
