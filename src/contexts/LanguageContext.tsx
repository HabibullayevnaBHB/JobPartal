import React, { useEffect, useState, createContext, useContext } from 'react';
type Language = 'uz' | 'ru' | 'en';
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}
const translations = {
  uz: {
    home: 'Bosh sahifa',
    about: 'Biz haqimizda',
    jobs: "Ish o'rinlari",
    employers: 'Ish beruvchilar',
    login: 'Kirish',
    signUp: "Ro'yxatdan o'tish",
    heroTitle: "O'zbekistondagi eng yaxshi ish o'rinlarini toping",
    heroSubtitle: 'Minglab kompaniyalar va ish izlovchilarni birlashtiradigan platforma',
    getStarted: 'Boshlash',
    companies: 'Kompaniyalar',
    jobListings: "Ish e'lonlari",
    activeUsers: 'Faol foydalanuvchilar',
    easyJobSearch: 'Oson qidiruv',
    easyJobSearchDesc: "Kuchli filtrlar va qidiruv tizimi bilan o'zingizga mos ishni toping",
    verifiedEmployers: 'Tasdiqlangan kompaniyalar',
    verifiedEmployersDesc: 'Faqat ishonchli va tekshirilgan kompaniyalar bilan ishlang',
    securePlatform: 'Xavfsiz platforma',
    securePlatformDesc: "Ma'lumotlaringiz himoyalangan va xavfsiz saqlanadi",
    realTimeChat: 'Jonli chat',
    realTimeChatDesc: "Ish beruvchilar bilan to'g'ridan-to'g'ri muloqot qiling",
    firstName: 'Ism',
    lastName: 'Familiya',
    email: 'Email',
    password: 'Parol',
    role: 'Rol',
    location: 'Joylashuv',
    jobSeeker: 'Ish izlovchi',
    employer: 'Ish beruvchi',
    findYourDreamJob: 'Orzuingizdagi ishni toping',
    connectWithTopEmployers: "Eng yaxshi kompaniyalar bilan bog'laning"
  },
  ru: {
    home: 'Главная',
    about: 'О нас',
    jobs: 'Вакансии',
    employers: 'Работодатели',
    login: 'Войти',
    signUp: 'Регистрация',
    heroTitle: 'Найдите лучшую работу в Узбекистане',
    heroSubtitle: 'Платформа, объединяющая тысячи компаний и соискателей',
    getStarted: 'Начать',
    companies: 'Компании',
    jobListings: 'Вакансии',
    activeUsers: 'Активные пользователи',
    easyJobSearch: 'Удобный поиск',
    easyJobSearchDesc: 'Найдите подходящую работу с мощными фильтрами и поиском',
    verifiedEmployers: 'Проверенные компании',
    verifiedEmployersDesc: 'Работайте только с надежными и проверенными компаниями',
    securePlatform: 'Безопасная платформа',
    securePlatformDesc: 'Ваши данные защищены и надежно хранятся',
    realTimeChat: 'Чат в реальном времени',
    realTimeChatDesc: 'Общайтесь с работодателями напрямую',
    firstName: 'Имя',
    lastName: 'Фамилия',
    email: 'Email',
    password: 'Пароль',
    role: 'Роль',
    location: 'Местоположение',
    jobSeeker: 'Соискатель',
    employer: 'Работодатель',
    findYourDreamJob: 'Найдите работу мечты',
    connectWithTopEmployers: 'Свяжитесь с лучшими компаниями'
  },
  en: {
    home: 'Home',
    about: 'About',
    jobs: 'Jobs',
    employers: 'Employers',
    login: 'Login',
    signUp: 'Sign Up',
    heroTitle: 'Find the Best Jobs in Uzbekistan',
    heroSubtitle: 'A platform connecting thousands of companies and job seekers',
    getStarted: 'Get Started',
    companies: 'Companies',
    jobListings: 'Job Listings',
    activeUsers: 'Active Users',
    easyJobSearch: 'Easy Job Search',
    easyJobSearchDesc: 'Find your perfect job with powerful filters and search',
    verifiedEmployers: 'Verified Employers',
    verifiedEmployersDesc: 'Work only with trusted and verified companies',
    securePlatform: 'Secure Platform',
    securePlatformDesc: 'Your data is protected and stored securely',
    realTimeChat: 'Real-time Chat',
    realTimeChatDesc: 'Communicate directly with employers',
    firstName: 'First Name',
    lastName: 'Last Name',
    email: 'Email',
    password: 'Password',
    role: 'Role',
    location: 'Location',
    jobSeeker: 'Job Seeker',
    employer: 'Employer',
    findYourDreamJob: 'Find Your Dream Job',
    connectWithTopEmployers: 'Connect with Top Employers'
  }
};
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
export function LanguageProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguage] = useState<Language>('uz');
  useEffect(() => {
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang) {
      setLanguage(savedLang);
    }
  }, []);
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);
  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)['uz']] || key;
  };
  return <LanguageContext.Provider value={{
    language,
    setLanguage,
    t
  }}>
      {children}
    </LanguageContext.Provider>;
}
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
}