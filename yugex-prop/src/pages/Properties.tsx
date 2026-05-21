import { useState } from 'react';
import { motion } from 'motion/react';
import { Search, SlidersHorizontal, Grid, List as ListIcon } from 'lucide-react';
import PageTransition from '@/src/components/layout/PageTransition';
import PropertyCard from '@/src/components/ui/PropertyCard';
import { PROPERTIES } from '@/src/constants/data';

export default function Properties() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  
  const filteredProperties = PROPERTIES.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'All' || p.type === filterType;
    return matchesSearch && matchesType;
  });

  return (
    <PageTransition>
      <div className="pt-24 min-h-screen bg-matte-black">
        <section className="py-24 px-6 md:px-12 bg-matte-black-light border-b border-white/5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-royal-red/5 blur-[120px] -z-0" />
          <div className="max-w-7xl mx-auto relative z-10">
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 tracking-tight">
              EXQUISITE <span className="text-gradient">ESTATES</span>
            </h1>
            <p className="text-gray-400 max-w-2xl font-light text-xl leading-relaxed border-l-2 border-gold pl-8">
              Discover our portfolio of ultra-luxury residences, meticulously vetted for the most discerning elite tastes and legacy collectors.
            </p>
          </div>
        </section>

        <section className="sticky top-20 z-30 bg-matte-black/90 backdrop-blur-xl border-b border-white/5 px-6 py-6 overflow-x-auto no-scrollbar">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="relative flex-grow max-w-xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input 
                type="text" 
                placeholder="Search by location, title, or style..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/10 py-3.5 pl-12 pr-4 text-white focus:outline-none focus:border-gold transition-all rounded-full glass"
              />
            </div>

            <div className="flex items-center gap-4">
              <div className="flex gap-2 bg-white/5 p-1 rounded-full border border-white/10 glass-dark">
                {['All', 'Villa', 'Penthouse', 'Mansion'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-8 py-2 text-[10px] uppercase font-accent tracking-widest transition-all rounded-full ${
                      filterType === type ? 'bg-royal-red text-white shadow-[0_0_15px_rgba(122,0,25,0.4)]' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
              <button className="glass p-3.5 text-white transition-all hover:bg-royal-red rounded-full hover:shadow-[0_0_15px_rgba(122,0,25,0.4)] border border-white/10">
                <SlidersHorizontal size={20} />
              </button>
            </div>
          </div>
        </section>

        <section className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-10">
              <p className="text-gray-400 font-accent uppercase text-[10px] tracking-[0.3em]">
                Showing {filteredProperties.length} elite properties
              </p>
              <div className="flex gap-4">
                <button className="text-royal-red"><Grid size={20} /></button>
                <button className="text-gray-500"><ListIcon size={20} /></button>
              </div>
            </div>

            {filteredProperties.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                {filteredProperties.map((property, index) => (
                  <PropertyCard key={property.id} property={property} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-40">
                <h3 className="text-3xl font-serif text-white mb-4">No matching properties found</h3>
                <p className="text-gray-400">Try adjusting your filters or search query.</p>
                <button 
                  onClick={() => {setSearchQuery(''); setFilterType('All');}}
                  className="mt-8 text-royal-red border-b border-royal-red hover:text-white hover:border-white transition-all uppercase font-accent tracking-widest text-xs"
                >
                  Reset Filters
                </button>
              </div>
            )}

            {filteredProperties.length > 0 && (
              <div className="flex justify-center mt-20 gap-4">
                <PaginationButton label="1" active />
                <PaginationButton label="2" />
                <PaginationButton label="3" />
                <div className="w-10 h-10 flex items-center justify-center text-gray-500">...</div>
                <PaginationButton label="Next" />
              </div>
            )}
          </div>
        </section>

        <section className="py-32 px-6 bg-[#0A0A0A] border-t border-white/5">
           <div className="max-w-7xl mx-auto">
              <div className="text-center mb-20">
                 <p className="text-gold font-accent font-bold tracking-[0.4em] uppercase mb-6 text-[10px]">Visual Heritage</p>
                 <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-8 tracking-tight">The Curation <br/> <span className="text-gradient">Gallery</span></h2>
                 <p className="text-gray-400 max-w-2xl mx-auto font-light text-lg">
                    A cinematic journey through our most significant historical sales and architectural achievements across the globe.
                 </p>
              </div>

              <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                 {[
                   "https://images.unsplash.com/photo-1600585154526-990dcea4db0d?auto=format&fit=crop&q=80&w=600",
                   "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80&w=600",
                   "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=600",
                   "https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?auto=format&fit=crop&q=80&w=600",
                   "https://images.unsplash.com/photo-1600570997594-d21c4820d11b?auto=format&fit=crop&q=80&w=600",
                   "https://images.unsplash.com/photo-1600566753086-00f18fb6f3ea?auto=format&fit=crop&q=80&w=600"
                 ].map((src, idx) => (
                   <motion.div 
                     key={idx}
                     initial={{ opacity: 0, scale: 0.95 }}
                     whileInView={{ opacity: 1, scale: 1 }}
                     viewport={{ once: true }}
                     transition={{ delay: idx * 0.1 }}
                     className="relative group overflow-hidden break-inside-avoid rounded-3xl"
                   >
                      <img src={src} alt={`Gallery ${idx}`} className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105 rounded-3xl" />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                         <span className="text-white text-xs uppercase tracking-[0.4em] font-accent">View Architecture</span>
                      </div>
                   </motion.div>
                 ))}
              </div>
           </div>
        </section>

        <section className="py-32 px-6 bg-matte-black-light relative overflow-hidden">
           <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                 <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-10 leading-tight tracking-tight">Quarterly <br/> <span className="text-royal-red">Market Report</span></h2>
                 <p className="text-gray-400 text-lg font-light leading-relaxed mb-10">
                    The luxury real estate market is evolving. Our latest analysis shows a significant shift towards "Privacy First" architecture and self-sustaining estate ecosystems. Stay informed with our deep-dive reports.
                 </p>
                 <div className="flex flex-col gap-6">
                    <div className="flex justify-between items-end border-b border-white/10 pb-4">
                       <span className="text-white/60 uppercase tracking-widest text-xs">Global Volatility Index</span>
                       <span className="text-gold text-xl font-light">-2.4%</span>
                    </div>
                    <div className="flex justify-between items-end border-b border-white/10 pb-4">
                       <span className="text-white/60 uppercase tracking-widest text-xs">Luxury Inventory Absorption</span>
                       <span className="text-gold text-xl font-light">+18%</span>
                    </div>
                 </div>
              </div>
              <div className="bg-matte-black p-12 border border-white/5 rounded-[2.5rem] shadow-2xl glass-dark">
                 <h4 className="text-2xl font-serif font-bold text-white mb-10 uppercase tracking-widest">Request Custom Analysis</h4>
                 <form className="space-y-6">
                    <input type="email" placeholder="Your Professional Email" className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors rounded-2xl glass" />
                    <select className="w-full bg-white/5 border border-white/10 p-4 text-white focus:border-gold outline-none transition-colors rounded-2xl appearance-none glass">
                       <option>Region of Interest</option>
                       <option>Middle East</option>
                       <option>North America</option>
                       <option>Europe</option>
                    </select>
                    <button className="w-full bg-royal-red py-4 rounded-2xl text-white uppercase tracking-[0.2em] text-sm font-bold hover:bg-royal-red-dark transition-all duration-500 hover:shadow-[0_0_25px_rgba(122,0,25,0.5)] active:scale-95">Get Insights</button>
                 </form>
              </div>
           </div>
        </section>
      </div>
    </PageTransition>
  );
}

function PaginationButton({ label, active }: { label: string; active?: boolean }) {
  return (
    <button className={`w-12 h-12 flex items-center justify-center border font-accent text-[10px] font-bold uppercase tracking-widest transition-all rounded-full ${
      active ? 'bg-royal-red border-royal-red text-white shadow-[0_0_15px_rgba(122,0,25,0.4)]' : 'border-white/10 text-gray-500 hover:border-gold hover:text-gold'
    }`}>
      {label}
    </button>
  );
}
