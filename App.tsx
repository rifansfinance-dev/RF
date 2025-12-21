
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import FinanceServices from './components/FinanceServices';
import Calculator from './components/Calculator';
import AiAssistant from './components/AiAssistant';
import Performance from './components/Performance';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import Partners from './components/Partners';
import BackToTop from './components/BackToTop';
import { Section, SectionHeader, Card } from './components/Shared';
import { Check, Scale, MessageCircle, Lock, ChevronLeft } from 'lucide-react';
import { useLanguage } from './contexts/LanguageContext.tsx';
import { Terms, Privacy, Complaints, Contact, AboutPage, GoalPage, VisionPage, MessagePage, MissionPage, ServicesPage, ToolsPage } from './components/StaticPages';
import { ServiceDetailPage } from './components/ServiceDetailPage';

const StorySection = () => {
  const { direction } = useLanguage();
  return (
    <Section id="story">
      <Card className="bg-story-gradient dark:bg-none dark:bg-[#1a0520] border-gold/90 shadow-xl">
        <h2 className={`text-[18px] font-extrabold text-brand dark:text-gold mb-2 ${direction === 'rtl' ? 'text-right' : 'text-left'}`}>قصتنا</h2>
        <div className={`space-y-3 text-[12px] leading-7 text-muted dark:text-gray-300 ${direction === 'rtl' ? 'text-right' : 'text-left'}`}>
          <p>بدأت ريفانس المالية من رؤية تهدف إلى تبسيط القطاع المالي المعقد وجعله في متناول الجميع.</p>
          <p>نحن نؤمن بأن كل فرد يستحق فرصة للحصول على استشارة مالية صادقة وحلول تمويلية تتوافق مع قدراته الحقيقية.</p>
        </div>
      </Card>
    </Section>
  );
};

const WhySection = () => (
  <Section id="why-rv">
    <Card>
      <SectionHeader 
        eyebrow="لماذا نحن؟" 
        title="ما الذي يميز ريفانس المالية" 
        subtitle="نحن نجمع بين الخبرة القانونية والذكاء المالي لخدمتك"
      />
      <div className="grid grid-cols-1 gap-4">
        {[
          { icon: <Check size={14} />, title: "موثوقية تامة", text: "نلتزم بكافة معايير البنك المركزي السعودي." },
          { icon: <Scale size={14} />, title: "عدالة وشفافية", text: "لا توجد رسوم مخفية، كل شيء واضح منذ البداية." },
          { icon: <MessageCircle size={14} />, title: "دعم مستمر", text: "فريقنا معك في كل خطوة حتى استلام قرارك المالي." },
          { icon: <Lock size={14} />, title: "أمان البيانات", text: "بياناتك مشفرة ومحمية بأعلى معايير الأمن السيبراني." }
        ].map((item, i) => (
          <div key={i} className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center text-gold shrink-0">
              {item.icon}
            </div>
            <div>
              <div className="text-[13px] font-extrabold text-brand dark:text-gray-100">{item.title}</div>
              <div className="text-[11px] text-muted dark:text-gray-400">{item.text}</div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  </Section>
);

const LandingPage: React.FC = () => (
  <>
    <Header />
    <Hero />
    <div className="relative -mt-10 z-10">
      <Section id="intro">
        <Card>
           <p className="text-center text-muted dark:text-gray-300 leading-7 font-bold">
             ريفانس المالية منصة إلكترونية رائدة تقدّم خدمات مالية رقمية واستشارية تهدف إلى تمكين الأفراد من تحقيق الاستقرار المالي.
           </p>
        </Card>
      </Section>
      <About />
      <StorySection />
      <Performance />
      <WhySection />
      <Services />
      <FinanceServices />
      <Calculator />
      <AiAssistant />
      <FAQ />
      <Partners />
      <Footer />
    </div>
    <BackToTop />
  </>
);

const App: React.FC = () => {
  const [route, setRoute] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(window.location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const getComponent = () => {
    if (route.startsWith('#/service/')) {
      const fullType = route.replace('#/service/', '');
      const [type, subType] = fullType.split('/');
      return <ServiceDetailPage type={type} subType={subType} />;
    }
    switch(route) {
      case '#/services': return <ServicesPage />;
      case '#/terms': return <Terms />;
      case '#/privacy': return <Privacy />;
      case '#/complaints': return <Complaints />;
      case '#/contact': return <Contact />;
      case '#/about': return <AboutPage />;
      case '#/tools': return <ToolsPage />;
      default: return <LandingPage />;
    }
  };

  return (
    <main className="w-full max-w-full overflow-x-hidden mx-auto min-h-screen bg-[#F5F4FA] dark:bg-[#06010a] transition-colors duration-300">
      {getComponent()}
    </main>
  );
};

export default App;
