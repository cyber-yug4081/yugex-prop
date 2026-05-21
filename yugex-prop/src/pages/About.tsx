import React, { ReactNode } from 'react';
import { motion } from 'motion/react';
import PageTransition from '@/src/components/layout/PageTransition';
import { TEAM_MEMBERS } from '@/src/constants/data';
import { Award, Briefcase, Globe, Users } from 'lucide-react';

export default function About() {
  return (
    <PageTransition>
      <div className="pt-24 min-h-screen bg-matte-black">
        <section className="relative py-32 px-6 overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 grayscale pointer-events-none">
            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" alt="Yugex Office" className="w-full h-full object-cover" />
          </div>
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-royal-red font-accent font-bold tracking-[0.4em] uppercase mb-6"
            >
              Our Heritage
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl md:text-8xl font-serif font-bold text-white mb-10 tracking-tight leading-[1.1]"
            >
              CRAFTING ELITE <br /> <span className="text-gradient">LEGACIES</span>
            </motion.h1>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="max-w-2xl"
            >
              <p className="text-gray-400 text-xl font-sans leading-relaxed mb-8">
                Since its inception, Yugex Properties has been the silent architect behind India's most significant real estate transactions. 
                We don't just sell properties; we curate lifestyles for the premium elite.
              </p>
              <div className="w-20 h-1 bg-royal-red" />
            </motion.div>
          </div>
        </section>

        <section className="py-24 px-6 bg-matte-black-light border-y border-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
            <div className="space-y-10">
               <div>
                 <h3 className="text-3xl md:text-4xl font-serif font-bold text-white mb-8 uppercase tracking-tight">Our Vision</h3>
                 <p className="text-gray-400 text-xl font-light leading-relaxed border-l-2 border-gold pl-8">
                   "To redefine the paradigm of luxury real estate through architectural excellence, technological innovation, and an unwavering commitment to discretion."
                 </p>
               </div>
               <div className="grid grid-cols-2 gap-8">
                 <Feature value="25+" label="Years Experience" />
                 <Feature value="12B+" label="Total Sales" />
               </div>
            </div>
            <div className="aspect-[16/9] bg-white/5 overflow-hidden group">
               <img src="https://images.unsplash.com/photo-1541746972996-4e0b0f43e01a?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" />
            </div>
          </div>
        </section>

        <section className="py-32 px-6 bg-matte-black">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <p className="text-royal-red font-accent font-bold tracking-[0.3em] uppercase mb-6 text-[10px]">Elite Advisory</p>
              <h2 className="text-5xl md:text-6xl font-serif font-bold text-white tracking-tight">The Partners</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {TEAM_MEMBERS.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="group"
                >
                  <div className="aspect-[3/4] overflow-hidden mb-6 relative">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-royal-red/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <h4 className="text-2xl font-serif font-bold text-white mb-2 group-hover:text-royal-red transition-colors tracking-tight">{member.name}</h4>
                  <p className="text-royal-red font-accent text-xs uppercase tracking-widest font-bold">{member.role}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 px-6 bg-[#080808] border-y border-white/5 relative overflow-hidden">
           <div className="max-w-7xl mx-auto">
              <div className="flex flex-col lg:flex-row gap-20">
                 <div className="w-full lg:w-1/3">
                    <p className="text-gold font-accent font-bold tracking-[0.4em] uppercase mb-6 text-[10px]">Concierge & Advisory</p>
                    <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-10 leading-tight tracking-tight">Bespoke <br/> <span className="text-gradient">Ecosystem</span></h2>
                    <p className="text-gray-400 text-lg font-light leading-relaxed mb-12">
                       Our service extends far beyond the transaction. We provide a full-spectrum luxury ecosystem designed to manage your global assets with precision and grace.
                    </p>
                    <div className="hidden lg:block w-px h-64 bg-gradient-to-b from-gold to-transparent ml-4" />
                 </div>
                 
                 <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                    {[
                      { 
                        title: "Asset Curation", 
                        desc: "Specialized sourcing of off-market estates, architectural land, and mixed-use luxury developments.",
                        icon: <Globe size={40} />
                      },
                      { 
                        title: "Discrete Acquisition", 
                        desc: "Expert legal and financial mediation ensuring absolute anonymity for high-profile acquisitions.",
                        icon: <Briefcase size={40} />
                      },
                      { 
                        title: "Estate Management", 
                        desc: "Global property maintenance and staff curation for secondary and tertiary luxury residences.",
                        icon: <Users size={40} />
                      },
                      { 
                        title: "Portfolio Strategy", 
                        desc: "Data-driven investment modeling for global real estate holdings to maximize long-term equity.",
                        icon: <Award size={40} />
                      }
                    ].map((service, idx) => (
                      <div key={idx} className="glass-dark p-12 rounded-3xl hover:bg-black/60 transition-all duration-500 group border border-white/5 hover:shadow-[0_0_30px_rgba(212,175,55,0.05)] hover:-translate-y-2">
                         <div className="text-gold mb-8 group-hover:scale-110 transition-transform duration-500">{service.icon}</div>
                         <h4 className="text-2xl font-serif font-bold text-white mb-4 uppercase tracking-widest">{service.title}</h4>
                         <p className="text-gray-500 font-light leading-relaxed">"{service.desc}"</p>
                      </div>
                    ))}
                 </div>
              </div>
           </div>
        </section>

        <section className="py-32 px-6 bg-matte-black">
           <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                 <div className="order-2 lg:order-1">
                    <img src="https://images.unsplash.com/photo-1486406146926-c627a92af1ab?auto=format&fit=crop&q=80&w=1000" alt="Global Headquarter" className="w-full aspect-[4/3] object-cover grayscale opacity-50 rounded-3xl shadow-2xl" />
                 </div>
                 <div className="order-1 lg:order-2">
                    <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-10 leading-tight tracking-tight">Unrivaled <br/> <span className="text-royal-red">National Reach</span></h2>
                    <p className="text-gray-400 text-lg font-light leading-relaxed mb-10">
                       With premium offices in New Delhi, Mumbai, Bengaluru, and Goa, we bridge the gap between global capital and high-end real estate. Our network provides exclusive access to properties before they ever reach the public eye.
                    </p>
                    <div className="space-y-6">
                       {['Confidential Off-Market Haveli & Estate Access', 'INR & NRI Wealth Transaction Support', 'Indian Heritage Estate Tax Advice'].map((item, i) => (
                         <div key={i} className="flex items-center gap-4 text-white font-accent uppercase tracking-widest text-xs">
                            <div className="w-2 h-2 bg-royal-red rotate-45" />
                            {item}
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
           </div>
        </section>

        <section className="py-32 px-6 bg-matte-black-light border-t border-white/5">
           <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              <ValueCard icon={<Award size={32}/>} title="Excellence" desc="Merging beauty and function in every listing." />
              <ValueCard icon={<Globe size={32}/>} title="Global" desc="Connecting international portfolios with precision." />
              <ValueCard icon={<Users size={32}/>} title="Discretion" desc="Absolute privacy for high-net-worth individuals." />
              <ValueCard icon={<Briefcase size={32}/>} title="Insight" desc="Data-driven intelligence behind every move." />
           </div>
        </section>
      </div>
    </PageTransition>
  );
}

function Feature({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <h4 className="text-4xl font-serif font-bold text-royal-red mb-2">{value}</h4>
      <p className="text-gray-500 font-accent text-[10px] uppercase tracking-widest font-bold">{label}</p>
    </div>
  );
}

function ValueCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="group border-l border-white/10 pl-8 hover:border-royal-red transition-all cursor-crosshair">
      <div className="text-royal-red mb-6 group-hover:scale-110 transition-transform">{icon}</div>
      <h4 className="text-xl font-serif font-bold text-white mb-4 uppercase tracking-widest">{title}</h4>
      <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}
