import React, { ReactNode, useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, X } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-matte-black border-t border-white/5 pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
        <div>
          <Link to="/" className="flex items-center gap-3 mb-8 group" id="footer-logo-link">
            <div className="relative flex items-center justify-center">
              <img 
                id="footer-logo-img"
                src="https://res.cloudinary.com/dbge8xram/image/upload/v1779338711/ChatGPT_Image_May_21_2026_10_12_26_AM_v8movr.png" 
                alt="Yugex Properties Logo" 
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover border-2 border-gold/40 transition-all duration-700 group-hover:scale-110 drop-shadow-[0_0_10px_rgba(212,175,55,0.4)]"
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
          <p className="text-gray-400 font-light leading-relaxed mb-8">
            The pinnacle of elite real estate. We specialize in the world's most exclusive properties, 
            offering unmatched service to the most discerning clients.
          </p>
          <div className="flex gap-4">
            <SocialLink 
              href="#" 
              icon={<Facebook size={18} />} 
              hoverStyle={{ backgroundColor: '#1877F2', borderColor: '#1877F2' }}
              hoverClassName="hover:border-[#1877F2]/50 hover:shadow-[0_0_15px_rgba(24,119,242,0.4)]"
            />
            <SocialLink 
              href="#" 
              icon={<Instagram size={18} />} 
              hoverStyle={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', borderColor: 'transparent' }}
              hoverClassName="hover:border-transparent hover:shadow-[0_0_15px_rgba(220,39,67,0.4)]"
            />
            <SocialLink 
              href="#" 
              icon={<X size={16} className="stroke-[2.5]" />} 
              hoverStyle={{ backgroundColor: '#000000', borderColor: '#ffffff' }}
              hoverClassName="hover:border-white/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.35)]"
            />
            <SocialLink 
              href="#" 
              icon={<Linkedin size={18} />} 
              hoverStyle={{ backgroundColor: '#0077B5', borderColor: '#0077B5' }}
              hoverClassName="hover:border-[#0077B5]/50 hover:shadow-[0_0_15px_rgba(0,119,181,0.4)]"
            />
          </div>
        </div>

        <div>
          <h4 className="text-white font-serif text-lg font-bold mb-8 uppercase tracking-[0.3em]">Quick Links</h4>
          <ul className="flex flex-col gap-5">
            <FooterLink to="/">Home</FooterLink>
            <FooterLink to="/properties">Properties</FooterLink>
            <FooterLink to="/about">Heritage & About</FooterLink>
            <FooterLink to="/contact">Contact Advisor</FooterLink>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-serif text-lg mb-6 uppercase tracking-[0.2em]">Contact Info</h4>
          <ul className="flex flex-col gap-6">
            <li className="flex items-start gap-4 text-gray-400 group cursor-pointer hover:text-gold transition-colors">
              <MapPin size={18} className="text-gold shrink-0" />
              <span className="text-sm font-light">14 Nehru Nagar , Agra , UP 282007</span>
            </li>
            <li className="flex items-center gap-4 text-gray-400 group cursor-pointer hover:text-gold transition-colors">
              <Phone size={18} className="text-gold shrink-0" />
              <span className="text-sm font-light">+91 8449728336</span>
            </li>
            <li className="flex items-center gap-4 text-gray-400 group cursor-pointer hover:text-gold transition-colors">
              <Mail size={18} className="text-gold shrink-0" />
              <span className="text-sm font-light">yogeshsharmaa4081@gmail.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-serif text-lg font-bold mb-8 uppercase tracking-[0.3em]">Newsletter</h4>
          <p className="text-gray-400 mb-8 text-sm font-light leading-relaxed">Subscribe for exclusive off-market listings and curated market intelligence.</p>
          <form className="relative group">
            <input 
              type="email" 
              placeholder="Your Email" 
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white text-sm focus:outline-none focus:border-gold transition-all duration-500 glass"
            />
            <button className="absolute right-2 top-2 bottom-2 bg-royal-red px-6 rounded-xl text-white text-[10px] font-bold uppercase tracking-widest hover:bg-royal-red-dark transition-all duration-500 shadow-lg shadow-royal-red/20 active:scale-95">
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-gray-500 text-[10px] font-accent tracking-[0.25em]">
          © 2026 YUGEX PROPERTIES. Designed & Curated by YOGESH SHARMA. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-8 text-[10px] font-accent tracking-[0.2em] uppercase text-gray-500">
          <Link to="#" className="hover:text-gold transition-colors">Privacy Policy</Link>
          <Link to="#" className="hover:text-gold transition-colors">Terms of Service</Link>
          <Link to="#" className="hover:text-gold transition-colors">Cookie Policy</Link>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ 
  href, 
  icon, 
  hoverStyle, 
  hoverClassName 
}: { 
  href: string; 
  icon: React.ReactNode; 
  hoverStyle?: React.CSSProperties; 
  hoverClassName?: string;
}) {
  const [isHovered, setIsHovered] = useState(false);
  return (
    <a 
      href={href} 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`w-10 h-10 glass flex items-center justify-center text-gray-400 border border-white/5 transition-all duration-300 rounded-lg hover:-translate-y-1 ${
        isHovered ? (hoverClassName || "hover:bg-royal-red hover:text-white") : ""
      }`}
      style={isHovered ? { color: '#ffffff', ...hoverStyle } : {}}
    >
      {icon}
    </a>
  );
}

function FooterLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="text-gray-400 hover:text-royal-red transition-colors flex items-center gap-2 group tracking-widest text-sm uppercase">
        <span className="w-0 h-px bg-royal-red transition-all duration-300 group-hover:w-4" />
        {children}
      </Link>
    </li>
  );
}
