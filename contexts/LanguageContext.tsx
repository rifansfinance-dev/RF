
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Language = 'ar' | 'en';
type Direction = 'rtl' | 'ltr';

interface LanguageContextType {
  language: Language;
  direction: Direction;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    "login_register": "دخول / تسجيل",
    "my_profile": "ملفي",
    "intro_text": "ريفانس المالية منصة إلكترونية رائدة تقدّم خدمات مالية رقمية واستشارية تهدف إلى تمكين الأفراد من تحقيق الاستقرار المالي والرفاهية المستدامة.",
    "story_title": "قصتنا",
    "services_title": "خدمات ريفانس المالية",
    "srv_finance": "الخدمات التمويلية",
    "srv_finance_desc": "خدمات متكاملة لتنظيم التمويل الشخصي والعقاري والتمويل التأجيري.",
    "know_more": "اعرف المزيد",
    "goto_service": "الانتقال للخدمة",
    // Add other necessary translations here to avoid missing keys
  },
  en: {
    "login_register": "Login / Register",
    "my_profile": "My Profile",
    "intro_text": "Rifans Financial is a leading digital platform providing financial solutions and consulting.",
    "story_title": "Our Story",
    "services_title": "Rifans Financial Services",
    "srv_finance": "Financing Services",
    "srv_finance_desc": "Integrated services for personal and real estate financing.",
    "know_more": "Learn More",
    "goto_service": "Go to Service",
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    const storedLang = localStorage.getItem('language') as Language;
    if (storedLang) setLanguage(storedLang);
  }, []);

  useEffect(() => {
    const direction = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    document.documentElement.dir = direction;
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
  const t = (key: string) => translations[language][key] || key;

  return (
    <LanguageContext.Provider value={{ language, direction: language === 'ar' ? 'rtl' : 'ltr', toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) throw new Error('useLanguage must be used within a LanguageProvider');
  return context;
};
