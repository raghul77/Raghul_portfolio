import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Code2, Sparkles, Terminal } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'education', label: 'EDUCATION' },
  { id: 'certifications', label: 'CERTIFICATIONS' },
  { id: 'contact', label: 'CONTACT' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = NAV_ITEMS.map((item) => document.getElementById(item.id));
      const scrollPos = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = sections[i];
        if (sec && sec.offsetTop <= scrollPos) {
          setActiveSection(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080A12]/80 backdrop-blur-md border-b border-white/10 shadow-2xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <button
          onClick={() => scrollToSection('home')}
          className="flex items-center gap-2 group focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF6B35] to-[#00D9FF] p-[1px] shadow-lg group-hover:shadow-[#00D9FF]/30 transition-all">
            <div className="w-full h-full bg-[#080A12] rounded-[11px] flex items-center justify-center">
              <span className="font-heading font-bold text-lg text-white group-hover:text-[#00D9FF] transition-colors">
                RT
              </span>
            </div>
          </div>
          <div className="text-left hidden sm:block">
            <span className="block font-heading font-bold text-sm tracking-wide text-white group-hover:text-[#FF6B35] transition-colors">
              RAGHUL T
            </span>
            <span className="block font-mono text-[10px] text-[#9CA3AF]">ECE &bull; JAVA &bull; AI</span>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#111827]/60 p-1.5 rounded-full border border-white/10 backdrop-blur-md">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-heading font-medium tracking-wider transition-all duration-300 ${
                  isActive ? 'text-white' : 'text-[#9CA3AF] hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-[#FF6B35] to-[#00D9FF] rounded-full -z-10 opacity-80"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            onClick={() => scrollToSection('contact')}
            className="px-4 py-2 text-xs font-mono font-medium tracking-wide text-[#080A12] bg-gradient-to-r from-[#FF6B35] to-[#F7C948] rounded-lg shadow-lg hover:shadow-[#FF6B35]/40 hover:scale-105 active:scale-95 transition-all"
          >
            LET'S TALK
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-[#9CA3AF] hover:text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#080A12]/95 border-b border-white/10 backdrop-blur-xl overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-left py-2 font-heading text-sm tracking-wider flex items-center justify-between ${
                    activeSection === item.id
                      ? 'text-[#00D9FF] font-bold pl-2 border-l-2 border-[#00D9FF]'
                      : 'text-[#9CA3AF]'
                  }`}
                >
                  <span>{item.label}</span>
                  {activeSection === item.id && <Sparkles size={14} className="text-[#00D9FF]" />}
                </button>
              ))}
              <div className="pt-4 border-t border-white/10 flex gap-3">
                <button
                  onClick={() => scrollToSection('contact')}
                  className="w-full py-3 text-center text-xs font-mono font-bold text-[#080A12] bg-gradient-to-r from-[#FF6B35] to-[#00D9FF] rounded-lg shadow-md"
                >
                  CONTACT RAGHUL
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
