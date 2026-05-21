import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Home, Building2, Info, Briefcase, Image as ImageIcon, Phone, FileText, Crown } from 'lucide-react';
import { cn } from '@/src/utils/utils';

const NAV_LINKS = [
  { name: 'Home', path: '/', icon: Home },
  { name: 'Listings', path: '/properties', icon: Building2 },
  { name: 'Heritage', path: '/about', icon: Info },
  { name: 'Contact', path: '/contact', icon: Phone },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 px-6 md:px-12',
        isScrolled ? 'bg-black/90 backdrop-blur-md shadow-2xl py-3 border-b border-white/5' : 'bg-gradient-to-b from-black/80 to-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group" id="navbar-logo-link">
          <div className="relative flex items-center justify-center">
            <img 
              id="navbar-logo-img"
              src="https://res.cloudinary.com/dbge8xram/image/upload/v1779338711/ChatGPT_Image_May_21_2026_10_12_26_AM_v8movr.png" 
              alt="Yugex Properties Logo" 
              referrerPolicy="no-referrer"
              className="w-12 h-12 rounded-full object-cover border-2 border-gold/40 transition-all duration-700 group-hover:scale-110 drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-2xl font-serif font-bold tracking-[-0.05em] text-white flex items-center gap-2">
              Yugex 
              <span className="text-[9px] font-accent uppercase tracking-[0.2em] text-gold border-l border-white/20 pl-2 font-bold select-none">
                by Yogesh Sharma
              </span>
            </span>
            <span className="text-[8px] font-bold tracking-[0.5em] uppercase text-gold">Properties</span>
          </div>
        </Link>

        <div className="hidden md:flex items-center gap-12">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-[10px] font-accent font-bold uppercase tracking-[0.3em] relative group transition-all duration-500',
                location.pathname === link.path ? 'text-gold' : 'text-gray-400 hover:text-white'
              )}
            >
              {link.name}
              <span className={cn(
                "absolute -bottom-1 left-0 h-0.5 bg-gold transition-all duration-500",
                location.pathname === link.path ? "w-full" : "w-0 group-hover:w-full"
              )} />
            </Link>
          ))}
          <Link
            to="/contact"
            className="px-8 py-2.5 border border-gold/30 text-gold text-[10px] uppercase tracking-[0.2em] rounded-full hover:bg-gold hover:text-black transition-all duration-500 active:scale-95 shadow-lg shadow-gold/5 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:border-gold"
          >
            Contact Agent
          </Link>
        </div>

        <button
          className="md:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="absolute top-20 left-6 right-6 glass p-8 rounded-2xl md:hidden z-50 border border-white/10"
          >
            <div className="flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    'flex items-center gap-4 text-lg font-accent uppercase tracking-widest transition-colors',
                    location.pathname === link.path ? 'text-royal-red' : 'text-gray-300'
                  )}
                >
                  <link.icon size={20} className={location.pathname === link.path ? 'text-royal-red' : 'text-gray-500'} />
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="bg-royal-red text-center text-white p-4 rounded-xl font-accent uppercase tracking-widest"
              >
                Inquire Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
