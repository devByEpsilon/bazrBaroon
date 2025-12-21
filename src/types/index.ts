export type Language = "en" | "fa";

export interface Translations {
  title: string;
  brandName: string;
  brandingSlogan: string;
  tagline: string;
  instagram: string;
  instagramSub: string;
  telegram: string;
  telegramSub: string;
  donate: string;
  donateSub: string;
  storyTitle: string;
  storyPara1: string;
  storyPara2: string;
  storyPara3: string;
  bankCardTitle: string;
  bankCardNumber: string;
  bankCardName: string;
  bankCardNumberValue: string;
  bankCardNameValue: string;
  copyButton: string;
  copiedText: string;
  languageBtn: string;
  languageSub: string;
  footer: string;
}

export interface TranslationsMap {
  en: Translations;
  fa: Translations;
}
