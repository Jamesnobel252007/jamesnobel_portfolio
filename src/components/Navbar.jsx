import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: 0.01 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-rich-black/80 backdrop-blur-md border-b border-secondary-black py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <a href="#home" className="font-heading font-bold text-2xl text-white-text flex items-center gap-2 transition-opacity hover:opacity-90">
              <span className="text-neon-red">S J</span>Nobel<span className="text-neon-red">.</span>
            </a>
          </div>
           
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative py-1 transition-colors duration-300 text-sm font-medium ${
                    isActive ? 'text-neon-red' : 'text-gray-text hover:text-neon-red'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-neon-red rounded-full"
                    />
                  )}
                </a>
              );
            })}
            <a
              href="#contact"
              className="px-5 py-2 rounded-full border border-neon-red text-neon-red hover:bg-neon-red hover:text-white-text transition-all duration-300 text-sm font-medium neon-glow-hover active:scale-[0.97]"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              className="p-1 text-gray-text hover:text-white-text focus:outline-none focus-visible:ring-2 focus-visible:ring-neon-red rounded transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

     {/* Mobile Drawer Overlay Context */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="absolute top-full left-0 w-full md:hidden bg-[#0A0A0A]/95 backdrop-blur-lg border-b border-red-950/60 overflow-y-auto max-h-[calc(100dvh-4.5rem)] shadow-[0_20px_40px_rgba(0,0,0,0.9)]"
          >
            <div className="px-5 pt-3 pb-8 space-y-2">
              {navLinks.map((link, idx) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center gap-3 px-3 py-3 text-xs tracking-widest border rounded transition-all duration-300 ${
                      isActive
                        ? 'text-white bg-red-950/30 border-red-900/60'
                        : 'text-neutral-400 hover:text-white hover:bg-red-950/20 border-transparent hover:border-red-950/40'
                    }`}
                  >
                    <span className="text-red-600 text-[10px] font-mono">0{idx + 1}</span>
                    <span>{link.name}</span>
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="mt-3 block text-center px-5 py-2.5 rounded-full border border-neon-red text-neon-red hover:bg-neon-red hover:text-white-text transition-all duration-300 text-sm font-medium"
              >
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
