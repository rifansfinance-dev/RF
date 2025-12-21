
import React, { useState, useEffect } from 'react';
import { Menu, User, Sun, Moon } from 'lucide-react';
import SideMenu from './SideMenu';
import AuthModal from './AuthModal';
import { useLanguage } from '../contexts/LanguageContext.tsx';
import Logo from './Logo';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { t, toggleLanguage, language } = useLanguage();
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <>
      <header className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center transition-all duration-500 rounded-full border border-white/20 shadow-lg px-3 gap-2 h-[46px] min-w-[310px] justify-between
        ${isScrolled ? 'backdrop-blur-md bg-white/80 dark:bg-black/60 border-gold/30' : 'backdrop-blur-sm bg-black/30'}`}>
        
        <button onClick={() => setShowAuthModal(true)} className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all ${isScrolled ? 'bg-brand text-gold' : 'bg-white text-brand'}`}>
          {t('login_register')}
        </button>

        <div className="flex-1 flex justify-center">
          <Logo className="h-6" variant={isScrolled ? 'default' : 'white'} />
        </div>

        <div className="flex items-center gap-1">
          <button onClick={toggleLanguage} className={`w-8 h-8 flex items-center justify-center font-bold text-[10px] rounded-full hover:bg-white/10 ${isScrolled ? 'text-brand dark:text-gold' : 'text-white'}`}>
            {language === 'ar' ? 'EN' : 'ع'}
          </button>
          <button onClick={toggleTheme} className={`w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 ${isScrolled ? 'text-brand dark:text-gold' : 'text-white'}`}>
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button onClick={() => setIsMenuOpen(true)} className={`w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10 ${isScrolled ? 'text-brand dark:text-gold' : 'text-white'}`}>
            <Menu size={20} />
          </button>
        </div>
      </header>

      <SideMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} onLogin={() => setShowAuthModal(false)} />}
    </>
  );
};

export default Header;
