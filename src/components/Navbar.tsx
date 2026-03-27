import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { useState, useCallback } from 'react';
import logoSrc from '../assets/logo.png';

const navLinks = [
  { label: 'Overview', href: '#top' },
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
];

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const handleAnchorClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (location.pathname === '/') {
      e.preventDefault();
      const targetId = href.replace('#', '');
      if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4">
      <motion.nav 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-6xl bg-white/80 backdrop-blur-xl border border-gray-200/60 rounded-3xl md:rounded-full px-6 py-4 flex flex-col md:flex-row items-center justify-between relative shadow-[0_8px_32px_rgba(0,0,0,0.06)]"
      >
        <div className="w-full md:w-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src={logoSrc} alt="GateForge" className="h-7 w-7 object-contain rounded-md" />
            <span className="text-gray-900 font-bold tracking-widest text-sm uppercase">GateForge</span>
          </div>

          <button 
            className="md:hidden text-gray-700 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((item, index) => (
            <a 
              key={item.label} 
              href={item.href}
              onClick={(e) => handleAnchorClick(e, item.href)}
              className={clsx(
                "text-sm font-medium transition-colors hover:text-gray-900",
                index === 0 ? "text-gray-900 relative" : "text-gray-500"
              )}
            >
              {item.label}
              {index === 0 && (
                <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-[#FF5550] rounded-full" />
              )}
            </a>
          ))}
          <Link 
            to="/docs"
            className="text-sm font-medium transition-colors hover:text-gray-900 text-gray-500"
          >
            Docs
          </Link>
        </div>

        <Link to="/app" className="hidden md:flex items-center gap-2 px-5 py-2 rounded-full bg-[#FF5550] text-white text-xs font-medium hover:bg-[#e04a46] transition-colors group">
          Open Playground
          <ArrowRight className="w-3 h-3 text-white/60 group-hover:text-white transition-colors" />
        </Link>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="w-full md:hidden overflow-hidden flex flex-col gap-4 pt-4 border-t border-gray-200 mt-4"
            >
              {navLinks.map((item) => (
                <a 
                  key={item.label} 
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className="text-gray-600 text-sm font-medium py-2 hover:text-gray-900 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <Link 
                to="/docs"
                className="text-gray-600 text-sm font-medium py-2 hover:text-gray-900 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Docs
              </Link>
              <Link to="/app" className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FF5550] text-white text-sm font-medium hover:bg-[#e04a46] transition-colors w-full" onClick={() => setIsMobileMenuOpen(false)}>
                Open Playground
                <ArrowRight className="w-4 h-4 text-white/60" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
};

export default Navbar;
