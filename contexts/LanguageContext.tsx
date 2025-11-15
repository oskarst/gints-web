'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'ka' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  ka: {
    // Navigation
    'nav.moneyRecovery': 'თანხის დაბრუნება',
    'nav.aboutUs': 'ჩვენს შესახებ',
    'nav.services': 'მომსახურება',
    'nav.history': 'ისტორია',
    'nav.owners': 'მფლობელები',
    'nav.vacancies': 'ვაკანსიები',
    'nav.codeOfEthics': 'ეთიკის კოდექსი',
    'nav.faq': 'ხშირად დასმული შეკითხვები',
    'nav.contacts': 'კონტაქტები',
    'nav.search': 'ძიება',

    // Hero Section
    'hero.title': 'ჭკვიანი, სწრაფი და ეფექტური თანხის დაბრუნება',
    'hero.subtitle': 'კვალიფიციური იურისტების გუნდი თქვენი ფინანსური მოთხოვნების დასაბრუნებლად',
    'hero.cta': 'დაიწყე ახლა',
    'hero.learnMore': 'გაიგე მეტი',

    // Process Section
    'process.title': 'როგორ მუშაობს',
    'process.step1.title': 'რეგისტრაცია',
    'process.step1.desc': 'დარეგისტრირდით პლატფორმაზე და შექმენით პირადი ანგარიში',
    'process.step2.title': 'დოკუმენტაცია',
    'process.step2.desc': 'წარმოადგინეთ საჭირო დოკუმენტები - ხელშეკრულებები, ინვოისები, სასამართლო გადაწყვეტილებები',
    'process.step3.title': 'შეთავაზება',
    'process.step3.desc': 'მიიღეთ შეთავაზება ორი სამუშაო დღის განმავლობაში',
    'process.step4.title': 'გადახდა',
    'process.step4.desc': 'თანხის გადარიცხვა თქვენს საბანკო ანგარიშზე შეთანხმების პირობების შესაბამისად',

    // About Section
    'about.title': 'ჩვენს შესახებ',
    'about.description': 'ჩვენ ვართ გაერთიანებული გუნდი კვალიფიციური, მოტივირებული და მიზანმიმართული იურისტებისა და ექსპერტებისგან, რომლებსაც აქვთ ევროპული და საერთაშორისო ფინანსური ბაზრების ვრცელი გამოცდილება',

    // Footer
    'footer.company': 'კომპანია',
    'footer.legal': 'იურიდიული',
    'footer.contact': 'კონტაქტი',
    'footer.rights': '© 2024 Credit Expert. ყველა უფლება დაცულია.',
  },
  en: {
    // Navigation
    'nav.moneyRecovery': 'Money Recovery',
    'nav.aboutUs': 'About Us',
    'nav.services': 'Services',
    'nav.history': 'History',
    'nav.owners': 'Owners',
    'nav.vacancies': 'Vacancies',
    'nav.codeOfEthics': 'Code of Ethics',
    'nav.faq': 'FAQ',
    'nav.contacts': 'Contacts',
    'nav.search': 'Search',

    // Hero Section
    'hero.title': 'Smart, Fast, and Effective Debt Recovery',
    'hero.subtitle': 'A team of qualified lawyers to recover your financial claims',
    'hero.cta': 'Get Started',
    'hero.learnMore': 'Learn More',

    // Process Section
    'process.title': 'How It Works',
    'process.step1.title': 'Register',
    'process.step1.desc': 'Register on the platform and create a personal account',
    'process.step2.title': 'Documentation',
    'process.step2.desc': 'Submit required documentation - contracts, invoices, court decisions',
    'process.step3.title': 'Proposal',
    'process.step3.desc': 'Receive a proposal within two business days',
    'process.step4.title': 'Payment',
    'process.step4.desc': 'Funds transfer to your designated bank account per agreement terms',

    // About Section
    'about.title': 'About Us',
    'about.description': 'We are a unified team of qualified, motivated, goal-oriented lawyers and experts with extensive European and international financial market experience',

    // Footer
    'footer.company': 'Company',
    'footer.legal': 'Legal',
    'footer.contact': 'Contact',
    'footer.rights': '© 2024 Credit Expert. All rights reserved.',
  },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('ka');

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
