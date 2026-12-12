'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useLang } from './LanguageProvider';



export function Header() {
  const { t } = useLang();
  const [menuOpen, setMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();


  const navItems = [
    { href: '#about', label: t.nav.about },
    { href: '#projects', label: t.nav.projects },
    
    { href: '#contacts', label: t.nav.contacts },
  ];

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  return (
     <header id="top" className="relative z-20 pt-7 pb-6 nav:pt-8 nav:pb-10">  
      {/* Decorative circle framing language switcher on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden nav:block absolute -top-10 -right-14 w-[180px] h-[180px] rounded-full border border-white/[0.12]"
      />

      <div className="flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a
          href="#top"
          className="inline-flex flex-col text-white hover:opacity-85 transition-opacity min-h-[44px] justify-center"
        >
          {/* <span className="hidden nav:block text-[13px] leading-[1.3] font-normal">
            {t.name}
          </span>
          <span className="hidden nav:block text-[13px] leading-[1.3] font-normal">
            {t.name}
          </span> */}
          <span className="nav:block font-mono text-[14px] font-medium tracking-tight">
            {t.logo}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden nav:flex items-center gap-12 xl:gap-12">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[12px] text-[rgba(255,255,255,0.65)] hover:text-white transition-colors duration-200 py-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

   

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-overlay"
          aria-label={t.menu}
          className="nav:hidden inline-flex flex-col items-end justify-center gap-[5px] min-w-[44px] min-h-[44px] -mr-2 px-2 text-white"
        >
          <span className="block h-[1.5px] w-6 bg-white rounded-full" />
          <span className="block h-[1.5px] w-6 bg-white rounded-full" />
          <span className="block h-[1.5px] w-6 bg-white rounded-full" />
        </button>
      </div>

      {/* Mobile Full-screen Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#111111]/95 backdrop-blur-md p-6 sm:p-10"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[15px] font-medium text-white">
                {t.logo}
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={t.close}
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-white/20 text-white hover:bg-white hover:text-[#111111] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7">
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="flex flex-col gap-5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-mono text-3xl sm:text-4xl text-white/80 hover:text-white transition-colors py-1"
                >
                  {item.label}
                </a>
              ))}
            </nav>

      
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
