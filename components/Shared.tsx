
import React, { ReactNode } from 'react';
import { useLanguage } from '../contexts/LanguageContext.tsx';

export const Card: React.FC<{ children: ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`rounded-[24px] border border-gold/30 shadow-lg bg-white dark:bg-[#12031a] p-5 transition-colors ${className}`}>
    {children}
  </div>
);

export const Section: React.FC<{ id?: string; children: ReactNode; className?: string }> = ({ id, children, className = '' }) => (
  <section id={id} className={`max-w-[520px] mx-auto px-4 py-6 ${className}`}>
    {children}
  </section>
);

export const SectionHeader: React.FC<{ eyebrow?: string; title?: string; subtitle?: ReactNode; align?: 'right' | 'center' | 'left' }> = ({ eyebrow, title, subtitle, align = 'right' }) => (
  <div className={`mb-5 text-${align}`}>
    {eyebrow && <div className="text-[11px] font-bold text-gold mb-1 uppercase tracking-widest">{eyebrow}</div>}
    {title && <h2 className="text-[18px] font-extrabold text-brand dark:text-white mb-2">{title}</h2>}
    {subtitle && <p className="text-[12px] text-muted dark:text-gray-400 leading-relaxed">{subtitle}</p>}
  </div>
);

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' }> = ({ children, variant = 'primary', className = '', ...props }) => (
  <button 
    className={`inline-flex items-center justify-center rounded-full px-6 py-2.5 text-[13px] font-bold transition-all active:scale-95 shadow-md
    ${variant === 'primary' ? 'bg-gold text-brand' : 'bg-white border border-gold/50 text-brand'} ${className}`}
    {...props}
  >
    {children}
  </button>
);

export const StripContainer: React.FC<{ children: ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`flex gap-4 overflow-x-auto pb-4 scrollbar-hide ${className}`}>
    {children}
  </div>
);
