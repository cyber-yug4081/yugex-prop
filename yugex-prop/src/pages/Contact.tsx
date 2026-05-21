import React, { ReactNode } from 'react';
import { motion } from 'motion/react';
import PageTransition from '@/src/components/layout/PageTransition';
import { Mail, Phone, MapPin, Send, MessageSquare, Instagram, Linkedin, X } from 'lucide-react';

export default function Contact() {
  return (
    <PageTransition>
      <div className="pt-24 min-h-screen bg-matte-black">
        <section className="py-24 px-6 border-b border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-royal-red/5 blur-[120px] rounded-full" />
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-royal-red font-accent font-bold tracking-[0.3em] uppercase mb-4"
            >
              Get In Touch
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-serif font-bold text-white mb-6 uppercase tracking-tighter"
            >
              PRIVATE <br /><span className="text-royal-red">CONSULTATION</span>
            </motion.h1>
            <p className="text-gray-400 max-w-2xl font-sans text-xl leading-relaxed">
              Connect with our world-class advisors to begin your journey towards 
              acquiring the world's most sought-after real estate.
            </p>
          </div>
        </section>

        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass p-12 rounded-[2.5rem] border-white/10 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-royal-red/5 blur-3xl -z-0" />
              <h3 className="text-3xl font-serif font-bold text-white mb-10 uppercase tracking-widest relative z-10">Send Inquiry</h3>
              <form className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-accent tracking-widest text-gray-500">First Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-gold transition-all text-lg font-sans" placeholder="Arthur" />
                  </div>
                  <div className="space-y-2">
                     <label className="text-[10px] uppercase font-accent tracking-widest text-gray-500">Last Name</label>
                     <input type="text" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-gold transition-all text-lg font-sans" placeholder="Morgan" />
                  </div>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] uppercase font-accent tracking-widest text-gray-500">Email Address</label>
                   <input type="email" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white focus:outline-none focus:border-gold transition-all text-lg font-sans" placeholder="arthur@royal.com" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] uppercase font-accent tracking-widest text-gray-500">Subject</label>
                   <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-gray-400 focus:outline-none focus:border-gold transition-all text-lg font-sans appearance-none">
                     <option>Investment Inquiry</option>
                     <option>Selling My Property</option>
                     <option>Partnership Proposal</option>
                     <option>Other</option>
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] uppercase font-accent tracking-widest text-gray-500">Your Message</label>
                   <textarea className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white h-40 focus:outline-none focus:border-gold transition-all text-lg font-sans" placeholder="Tell us more about your requirements..." />
                </div>
                <button className="w-full bg-royal-red hover:bg-royal-red-dark text-white p-6 rounded-2xl font-accent uppercase tracking-widest font-bold flex items-center justify-center gap-4 group transition-all duration-500 hover:shadow-[0_0_30px_rgba(122,0,25,0.4)] hover:scale-[1.02] active:scale-95">
                  Deliver Message <Send size={20} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                </button>
              </form>
            </motion.div>

            <div className="space-y-16">
               <div className="space-y-10">
                  <ContactInfo 
                    icon={<MapPin size={24} className="text-royal-red" />} 
                    title="Headquarters"
                    desc="45 Nariman Point, Marine Drive, Mumbai, MH 400021"
                  />
                  <ContactInfo 
                    icon={<Phone size={24} className="text-royal-red" />} 
                    title="Reception"
                    desc="+91 (22) 4966 0000"
                  />
                  <ContactInfo 
                    icon={<Mail size={24} className="text-royal-red" />} 
                    title="Concierge"
                    desc="concierge@luxproperties.com"
                  />
                  <ContactInfo 
                    icon={<MessageSquare size={24} className="text-royal-red" />} 
                    title="Live Support"
                    desc="Available 24/7 for VIP & Imperial Members"
                  />
               </div>

               <div className="pt-10 border-t border-white/5">
                  <h4 className="text-white font-serif font-bold text-xl uppercase tracking-widest mb-8">Follow Our Lifestyle</h4>
                  <div className="flex gap-6">
                    <SocialIcon icon={<Instagram size={28} />} name="Instagram" />
                    <SocialIcon icon={<Linkedin size={28} />} name="LinkedIn" />
                    <SocialIcon icon={<X size={26} className="stroke-[2.5]" />} name="X" />
                  </div>
               </div>

               <div className="h-[300px] bg-matte-black-light border border-white/5 grayscale hover:grayscale-0 transition-all cursor-crosshair relative overflow-hidden group">
                  <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-30 group-hover:opacity-60" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4 h-4 bg-royal-red rounded-full animate-ping" />
                    <div className="w-4 h-4 bg-royal-red rounded-full absolute" />
                    <p className="absolute mt-10 text-white font-accent uppercase text-[10px] tracking-widest">MUMBAI HQ</p>
                  </div>
               </div>
            </div>
          </div>
        </section>

        <section className="py-32 px-6 bg-[#080808] border-y border-white/5">
           <div className="max-w-7xl mx-auto">
              <div className="text-center mb-20">
                 <p className="text-gold font-accent font-bold tracking-[0.4em] uppercase mb-4">Imperial Reach</p>
                 <h2 className="text-4xl md:text-5xl font-serif text-white">Our Regional Hubs</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                 {[
                   { city: "Mumbai", region: "Malabar Hill", address: "Sea View Heights, Walkeshwar Rd", phone: "+91 22 4966 0001" },
                   { city: "New Delhi", region: "Jor Bagh", address: "19 Hemkunt Compound", phone: "+91 11 4988 0000" },
                   { city: "Bengaluru", region: "Sadashivanagar", address: "88 Palace Cross Road", phone: "+91 80 4999 0000" },
                   { city: "Goa", region: "Candolim", address: "7 Coastal Road, Candolim", phone: "+91 832 4977 0000" }
                 ].map((office, idx) => (
                   <div key={idx} className="group cursor-default glass-dark p-8 rounded-[2rem] border border-white/5 hover:border-gold/30 hover:bg-black/60 transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,175,55,0.05)]">
                      <h4 className="text-royal-red font-serif text-2xl mb-4 group-hover:text-gold transition-colors">{office.city}</h4>
                      <p className="text-white font-accent text-[10px] uppercase tracking-widest mb-4 opacity-60">{office.region}</p>
                      <p className="text-gray-500 text-sm mb-2">{office.address}</p>
                      <p className="text-gray-500 text-sm">{office.phone}</p>
                   </div>
                 ))}
              </div>
           </div>
        </section>

        <section className="py-32 px-6 bg-matte-black">
           <div className="max-w-4xl mx-auto">
              <div className="text-center mb-20">
                 <p className="text-gold font-accent font-bold tracking-[0.4em] uppercase mb-4">Intelligence</p>
                 <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8">Common Inquiries</h2>
              </div>
              
              <div className="space-y-12">
                 {[
                   { q: "How do I access off-market listings?", a: "Private off-market access is granted upon successful verification of liquidity and a signed non-disclosure agreement. Connect with an advisor to begin the process." },
                   { q: "Do you handle international legal mediation?", a: "Yes, we work with a network of specialized maritime and real estate attorneys to ensure all international transactions comply with local and global regulations." },
                   { q: "Can you manage my property after acquisition?", a: "Our Bespoke Concierge service handles full estate management, including staff curation, security, and maintenance for properties globally." }
                 ].map((faq, idx) => (
                   <div key={idx} className="border-b border-white/5 pb-10">
                      <h4 className="text-white font-serif text-2xl mb-6">"{faq.q}"</h4>
                      <p className="text-gray-400 font-light leading-relaxed max-w-3xl">{faq.a}</p>
                   </div>
                 ))}
              </div>
           </div>
        </section>
      </div>
    </PageTransition>
  );
}

function ContactInfo({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="flex gap-6 group">
      <div className="w-16 h-16 glass flex items-center justify-center shrink-0 border-white/5 group-hover:bg-royal-red transition-all duration-500">
        {icon}
      </div>
      <div>
        <h4 className="text-white font-serif font-bold text-xl uppercase tracking-widest mb-1">{title}</h4>
        <p className="text-gray-400 text-lg">{desc}</p>
      </div>
    </div>
  );
}

function SocialIcon({ icon, name }: { icon: React.ReactNode, name: string }) {
  return (
    <motion.a 
      whileHover={{ y: -5 }}
      href="#" 
      className="text-gray-500 hover:text-royal-red transition-colors flex flex-col items-center gap-2"
    >
      {icon}
      <span className="text-[10px] uppercase font-accent tracking-widest">{name}</span>
    </motion.a>
  );
}
