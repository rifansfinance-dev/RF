
import React from 'react';
import { Lock, ShieldCheck, Landmark, HandCoins } from 'lucide-react';
import Logo from './Logo';

const paymentMethods = [
  { name: "STC Pay", logo: "https://i.top4top.io/p_3627yp40q1.jpg", height: "h-4" },
  { name: "Emkan", logo: "https://l.top4top.io/p_3627dpq1t1.jpg", height: "h-5" },
  { name: "Madfu", logo: "https://k.top4top.io/p_362748moq1.jpg", height: "h-5" },
  { name: "Tabby", logo: "https://h.top4top.io/p_36270p3n41.jpg", height: "h-6" },
  { name: "Tamara", logo: "https://a.top4top.io/p_3627hccoa1.jpg", height: "h-6" },
  { name: "Visa", logo: "https://e.top4top.io/p_3627apav41.jpg", height: "h-3 sm:h-4" },
  { name: "Mastercard", logo: "https://g.top4top.io/p_3627pvzwv1.jpg", height: "h-5" },
  { name: "Apple Pay", logo: "https://f.top4top.io/p_3627zoj4q1.jpg", height: "h-5" },
  { name: "Mada", logo: "https://d.top4top.io/p_3627qlj7s1.jpg", height: "h-4" },
];

const Footer: React.FC = () => {
  return (
    <footer className="w-full mt-auto pt-12 pb-8 bg-[#F9F8FC] dark:bg-[#0f0216] border-t border-gold/20">
      <div className="max-w-[520px] mx-auto px-6">
        <div className="flex justify-center mb-6">
          <Logo className="h-14" />
        </div>
        <div className="text-center mb-8">
            <h2 className="text-[14px] font-extrabold text-brand dark:text-gold mb-3">
                ريفانس المالية | شركة حلول وإستشارات مالية
            </h2>
            <p className="text-[12px] leading-7 text-muted dark:text-gray-400 text-justify dir-rtl border-b border-gold/10 pb-6">
              مرخصة من البنك المركزي السعودي وخاضعة لإشراف ورقابة هيئة السوق المالية ، لضمان جودة الخدمة واستدامة الموثوقية. 
              تهتم بدراسة ومعالجة طلبات الأفراد في القطاع المصرفي ، وتقدم الحلول التمويلية ، والإستشارات المالية. 
            </p>
        </div>
        <div className="flex justify-center items-center gap-4 mb-10">
            <SocialLink href="https://wa.me/966125911227" icon="https://d.top4top.io/p_3610clh810.png" label="WhatsApp" />
            <SocialLink href="https://x.com/rifaniis" icon="https://l.top4top.io/p_3606y8uyv7.png" label="X" />
            <SocialLink href="https://www.snapchat.com/add/rifaniis" icon="https://f.top4top.io/p_3606vb8in1.png" label="Snapchat" />
            <SocialLink href="mailto:rifanis@hotmail.com" icon="https://i.top4top.io/p_36065rqnc4.png" label="Email" />
        </div>
        <div className="grid grid-cols-2 gap-6 mb-10">
            <div className="text-right">
                <h3 className="text-[14px] font-extrabold text-brand dark:text-white mb-4 border-r-2 border-gold pr-2">روابط مهمة</h3>
                <ul className="space-y-3 pr-2">
                    <li><FooterLink href="#/services">خدماتنا</FooterLink></li>
                    <li><FooterLink href="#/terms">الشروط والأحكام</FooterLink></li>
                    <li><FooterLink href="#/privacy">سياسة الخصوصية</FooterLink></li>
                    <li><FooterLink href="#/contact">اتصل بنا</FooterLink></li>
                </ul>
            </div>
            <div className="text-left" dir="ltr">
                <h3 className="text-[14px] font-extrabold text-brand dark:text-white mb-4 border-l-2 border-gold pl-2">عن ريفانس</h3>
                <ul className="space-y-3 pl-2">
                    <li><FooterLink href="#/about">من نحن</FooterLink></li>
                    <li><FooterLink href="#/vision">رؤيتنا</FooterLink></li>
                    <li><FooterLink href="#/mission">مهمتنا</FooterLink></li>
                </ul>
            </div>
        </div>
        <div className="text-center mb-10 bg-white rounded-[20px] p-6 border border-gold/30 shadow-sm">
             <h3 className="text-[16px] font-extrabold text-brand mb-2">ريفانس المالية</h3>
             <div className="flex justify-center pt-2">
                <img src="https://upload.wikimedia.org/wikipedia/commons/1/16/Logo_Saudi_Arabian_Monetary_Authority.svg" alt="SAMA" className="h-[55px] opacity-90" />
             </div>
        </div>
        <div className="text-center pt-6 border-t border-gold/10">
            <p className="text-[11px] text-brand/60 dark:text-gray-500 font-medium">جميع الحقوق محفوظة | لدى ريفانس المالية 2025 ©</p>
        </div>
      </div>
    </footer>
  );
};

const SocialLink: React.FC<{ href: string; icon: string; label: string }> = ({ href, icon, label }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="w-[38px] h-[38px] rounded-full bg-white dark:bg-white/10 border border-gold/30 flex items-center justify-center shadow-sm hover:scale-110 transition-all group">
    <img src={icon} alt={label} className="w-[20px] h-[20px] object-contain opacity-80 group-hover:opacity-100 transition-opacity" />
  </a>
);

const FooterLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
    <a href={href} className="text-[12px] font-medium text-muted hover:text-gold transition-colors block hover:translate-x-1 duration-200">
        {children}
    </a>
);

export default Footer;
