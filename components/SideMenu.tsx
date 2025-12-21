
import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import Logo from './Logo';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { label: 'الصفحة الرئيسية', href: '#/' },
  { label: 'دليل الخدمات', href: '#/services' },
  { label: 'أدوات ريفانس', href: '#/tools' },
  { label: 'من نحن', href: '#/about' },
  { label: 'اتصل بنا', href: '#/contact' },
  { label: 'الشروط والأحكام', href: '#/terms' },
];

const SideMenu: React.FC<SideMenuProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-[300px] h-full bg-white dark:bg-[#12031a] flex flex-col animate-in slide-in-from-right duration-300">
        <div className="p-5 border-b border-gold/10 flex justify-between items-center">
           <Logo className="h-8" />
           <button onClick={onClose} className="text-muted"><X size={24} /></button>
        </div>
        <div className="flex-1 py-4">
            {menuItems.map((item, idx) => (
                <a key={idx} href={item.href} onClick={onClose} className="block px-6 py-4 text-[14px] font-bold text-brand dark:text-white border-b border-gray-50">
                    {item.label}
                </a>
            ))}
        </div>
      </div>
    </div>
  );
};

export default SideMenu;
