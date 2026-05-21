import { motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import { ArrowRight, ChevronRight, Play } from 'lucide-react';
import PageTransition from '@/src/components/layout/PageTransition';
import PropertyCard from '@/src/components/ui/PropertyCard';
import { PROPERTIES } from '@/src/constants/data';
import { Link } from 'react-router-dom';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6199f3e209?auto=format&fit=crop&q=80&w=1920',
    title: 'Elegance Beyond Compare',
    subtitle: 'IMPERIAL INDIAN LIVING',
  },
  {
    image: 'https://images.unsplash.com/photo-1600607687940-4e2003730939?auto=format&fit=crop&q=80&w=1920',
    title: 'Your Private Sanctuary',
    subtitle: 'EXCLUSIVE ESTATES IN INDIA',
  },
  {
    image: 'https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&q=80&w=1920',
    title: 'Architectural Masterpieces',
    subtitle: 'MODERN HERITAGE DESIGN',
  }
];

export default function Home() {
  return (
    <PageTransition>
      <section className="relative h-[100vh] min-h-[700px] w-full overflow-hidden">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination]}
          effect="fade"
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true, el: '.custom-pagination' }}
          className="h-full w-full"
        >
          {HERO_SLIDES.map((slide, index) => (
            <SwiperSlide key={index}>
              <div className="relative h-full w-full flex flex-col lg:flex-row bg-[#0D0D0D]">
                <div className="absolute inset-0 opacity-20 pointer-events-none">
                  <div className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#7A0019] rounded-full blur-[120px]"></div>
                  <div className="absolute bottom-[-5%] left-[-5%] w-[400px] h-[400px] bg-[#8B0000] rounded-full blur-[100px]"></div>
                </div>

                <div className="w-full lg:w-1/2 h-full flex flex-col justify-center px-6 md:px-12 relative z-10">
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="flex items-center gap-4 mb-6"
                  >
                    <div className="h-[1px] w-12 bg-gold/50" />
                    <span className="text-gold uppercase tracking-[0.6em] text-[10px] font-bold font-accent">{slide.subtitle}</span>
                  </motion.div>
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="text-5xl md:text-7xl xl:text-8xl font-serif font-bold text-white mb-10 max-w-4xl tracking-tight leading-[1.1]"
                  >
                    Elevate Your <br />
                    <span className="text-gradient">Lifestyle</span> Standards.
                  </motion.h1>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="text-gray-400 text-lg max-w-lg mb-12 font-light leading-relaxed"
                  >
                    Discover a curated collection of India's most prestigious estates and modern palaces, 
                    designed for those who demand nothing less than legacy-grade design.
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-6"
                  >
                    <Link
                      to="/properties"
                      className="bg-royal-red hover:bg-royal-red-dark text-white px-10 py-4 rounded-full font-accent uppercase tracking-[0.2em] text-sm font-bold shadow-lg shadow-royal-red/40 hover:shadow-[0_0_30px_rgba(122,0,25,0.6)] hover:scale-105 transition-all duration-500 active:scale-95 flex items-center justify-center gap-3"
                    >
                      View Collection <ArrowRight size={18} />
                    </Link>
                    <button className="border border-white/30 hover:border-white text-white px-10 py-4 rounded-full font-accent uppercase tracking-[0.2em] text-sm font-bold backdrop-blur-sm transition-all duration-500 flex items-center justify-center gap-3 hover:bg-white/10 hover:shadow-[0_0_25px_rgba(255,255,255,0.15)]">
                      Take 3D Tour <Play size={18} className="fill-white" />
                    </button>
                  </motion.div>
                </div>

                <div className="hidden lg:flex w-1/2 h-full relative items-center justify-center pr-12">
                   <div className="relative w-full h-3/4 max-h-[600px] border border-white/10 rounded-lg overflow-hidden shadow-2xl group">
                      <img 
                        src={slide.image} 
                        alt={slide.title} 
                        className="absolute inset-0 w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-110" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                      
                      <div className="absolute top-8 right-8 w-28 h-28 rounded-full bg-black/60 backdrop-blur-xl border border-gold/40 flex items-center justify-center text-center p-2 z-20 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
                        <div className="border border-gold/20 w-full h-full rounded-full flex flex-col items-center justify-center">
                          <span className="text-white text-xl font-bold tracking-tighter">TOP</span>
                          <span className="text-[7px] uppercase tracking-[0.3em] text-gold">Elite Choice</span>
                        </div>
                      </div>

                      <div className="absolute bottom-8 left-8 right-8 p-8 backdrop-blur-xl bg-white/5 border border-white/10 rounded-sm flex items-end justify-between">
                        <div>
                          <span className="text-[10px] uppercase tracking-widest text-gold mb-1 block">Signature Estate</span>
                          <h3 className="text-3xl font-serif text-white">{slide.title}</h3>
                          <p className="text-[10px] text-gray-400 mt-2 uppercase tracking-[0.3em]">Curated by Yugex Properties</p>
                        </div>
                        <div className="text-right">
                           <div className="flex -space-x-3 mb-4 justify-end">
                              {[1,2,3].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0D0D0D] bg-gray-600 overflow-hidden">
                                   <img src={[`https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100`, `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100`, `https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100`][i - 1]} alt="Agent" />
                                </div>
                              ))}
                              <div className="w-8 h-8 rounded-full border-2 border-[#0D0D0D] bg-royal-red flex items-center justify-center text-[10px] text-white">+5</div>
                           </div>
                           <span className="text-[10px] uppercase tracking-widest text-gray-400">Award Winning Agents</span>
                        </div>
                      </div>
                   </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
          <div className="custom-pagination absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex gap-2" />
        </Swiper>

        <div className="absolute bottom-10 right-10 z-10 hidden lg:flex flex-col items-center gap-10">
          <span className="text-white/40 font-accent text-[10px] uppercase tracking-[0.5em] rotate-90 translate-y-10">SCROLL</span>
          <div className="w-px h-24 bg-white/20 relative overflow-hidden">
            <motion.div
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="absolute top-0 left-0 w-full h-1/2 bg-royal-red"
            />
          </div>
        </div>
      </section>

      <section className="relative z-20 h-32 border-y border-white/5 bg-black md:flex items-center px-6 md:px-12">
        <div className="flex flex-wrap gap-10 md:gap-20">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-1 font-accent">Active Listings</span>
            <span className="text-xl md:text-2xl font-light text-white">1,248 Units</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-1 font-accent">Market Cap</span>
            <span className="text-xl md:text-2xl font-light text-white">$4.8B</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-1 font-accent">Global Reach</span>
            <span className="text-xl md:text-2xl font-light text-white">14 Countries</span>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-8">
          <div className="flex -space-x-4">
            <div className="w-10 h-10 rounded-full border-2 border-[#0D0D0D] bg-gray-600 shadow-[0_0_10px_rgba(255,255,255,0.1)]"></div>
            <div className="w-10 h-10 rounded-full border-2 border-[#0D0D0D] bg-gray-500 shadow-[0_0_10px_rgba(255,255,255,0.1)]"></div>
            <div className="w-10 h-10 rounded-full border-2 border-[#0D0D0D] bg-gray-400 shadow-[0_0_10px_rgba(255,255,255,0.1)]"></div>
            <div className="w-10 h-10 rounded-full border-2 border-[#0D0D0D] bg-royal-red flex items-center justify-center text-[10px] text-white shadow-[0_0_15px_rgba(122,0,25,0.4)] hover:scale-110 transition-transform cursor-pointer">+12</div>
          </div>
          <span className="text-[10px] text-gray-400 uppercase tracking-widest font-accent">Our Top Tier Agents</span>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 bg-matte-black relative bg-blobs">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <p className="text-royal-red font-accent font-bold tracking-[0.3em] uppercase mb-4 text-[10px]">Curated Collection</p>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">Featured Masterpieces</h2>
            </div>
            <Link to="/properties" className="text-white hover:text-gold flex items-center gap-3 group px-6 py-2 border border-white/10 rounded-full hover:border-gold/50 transition-all duration-500 hover:shadow-[0_0_20px_rgba(212,175,55,0.2)]">
               View All Properties <ChevronRight size={20} className="group-hover:translate-x-2 transition-transform duration-500" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {PROPERTIES.slice(0, 3).map((property, index) => (
              <PropertyCard key={property.id} property={property} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 md:px-12 bg-[#0A0A0A] relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
          <div className="w-full lg:w-1/2">
             <motion.div
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 1 }}
               className="glass-dark p-8 md:p-12 rounded-[2.5rem] border-white/10"
             >
                <p className="text-gold font-accent font-bold tracking-[0.4em] uppercase mb-6">Our Philosophy</p>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-[1.1]">
                  Where Heritage Meets <br/> <span className="text-gradient">Innovation</span>.
                </h2>
                <p className="text-gray-400 text-lg mb-10 font-light leading-relaxed">
                  For over two decades, Yugex Properties has been the silent architect behind India's most significant real estate transitions. We don't just sell homes; we curate legacies. Our approach combines time-honored discretion with cutting-edge market analytics to ensure our clients are always three steps ahead of the prime national trend.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                   <div className="border-l-2 border-royal-red pl-6">
                      <h4 className="text-white font-serif text-xl mb-2 font-bold uppercase tracking-tight">Unrivaled Discretion</h4>
                      <p className="text-gray-500 text-sm">Managing the private portfolios of the world's elite with absolute confidentiality.</p>
                   </div>
                   <div className="border-l-2 border-gold pl-6">
                      <h4 className="text-white font-serif text-xl mb-2 font-bold uppercase tracking-tight">Global Intelligence</h4>
                      <p className="text-gray-500 text-sm">Real-time data from 14 countries ensuring maximum yield on your investment.</p>
                   </div>
                </div>
                <Link to="/about" className="inline-flex items-center gap-3 text-gold uppercase tracking-[0.3em] text-xs font-bold hover:text-white transition-colors duration-300">
                  Read Our Heritage <ArrowRight size={16} />
                </Link>
             </motion.div>
          </div>
          <div className="w-full lg:w-1/2 relative">
             <motion.div 
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 1.2 }}
               className="aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl"
             >
                <img src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&q=80&w=1000" alt="Philosophy" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60" />
                
                <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full bg-royal-red flex items-center justify-center p-8 text-center shadow-[0_0_40px_rgba(122,0,25,0.4)] rotate-12 group hover:rotate-0 transition-transform duration-700">
                   <div className="border border-white/20 w-full h-full rounded-full flex flex-col items-center justify-center">
                      <span className="text-white text-3xl font-bold">25+</span>
                      <span className="text-white/80 text-[8px] uppercase tracking-widest">Years of Excellence</span>
                   </div>
                </div>
             </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 border-y border-white/5 bg-matte-black-light relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-royal-red/5 rounded-full blur-[100px]" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-royal-red/5 rounded-full blur-[100px]" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12 text-center relative z-10 px-6">
          <Stat value="500M+" label="Properties Sold" />
          <Stat value="250+" label="Luxury Listings" />
          <Stat value="150" label="Expert Agents" />
          <Stat value="12" label="Global Offices" />
        </div>
      </section>

      <section className="py-24 bg-matte-black relative px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-royal-red font-accent font-bold tracking-[0.3em] uppercase mb-6 text-[10px]">Imperial Network</p>
            <h2 className="text-5xl md:text-6xl font-serif font-bold text-white tracking-tight">Elite Indian Markets</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <LocationCard name="Lutyens' Delhi" count={12} image="https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&q=80&w=600" />
            <LocationCard name="Malabar Hill" count={18} image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=600" />
            <LocationCard name="Udaipur Lakes" count={8} image="https://images.unsplash.com/photo-1598325434607-a536a2717096?auto=format&fit=crop&q=80&w=600" />
            <LocationCard name="Goa Estuaries" count={15} image="https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=600" />
          </div>
        </div>
      </section>

      <section className="py-32 px-6 md:px-12 bg-[#050505] relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <div className="max-w-2xl">
              <p className="text-gold font-accent font-bold tracking-[0.3em] uppercase mb-6 text-[10px]">Strategic Intelligence</p>
              <h2 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight">Insight Into <br/> The <span className="text-gradient">High-End</span> Market.</h2>
            </div>
            <button className="hidden md:flex items-center gap-2 text-white/60 hover:text-gold uppercase tracking-[0.3em] text-xs transition-colors duration-300 pb-2 border-b border-white/10">
               Market Reports 2026 <ArrowRight size={14} />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
             {[
               {
                 title: "The Rise of Private Islands",
                 category: "Market Trend",
                 date: "May 12, 2026",
                 img: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Luxury Amenities of the Future",
                 category: "Lifestyle",
                 date: "April 28, 2026",
                 img: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800"
               },
               {
                 title: "Investment Hotspots in Southeast Asia",
                 category: "Investment",
                 date: "April 15, 2026",
                 img: "https://images.unsplash.com/photo-1528181304800-2f143c8c798d?auto=format&fit=crop&q=80&w=800"
               }
             ].map((post, idx) => (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.2 }}
                 className="group cursor-pointer"
               >
                  <div className="aspect-video relative overflow-hidden rounded-sm mb-6">
                    <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 text-[10px] text-gold uppercase tracking-widest">{post.category}</div>
                  </div>
                  <p className="text-gray-500 text-[10px] mb-2 uppercase tracking-widest">{post.date}</p>
                  <h3 className="text-2xl font-serif font-bold text-white group-hover:text-gold transition-colors">{post.title}</h3>
                  <div className="mt-6 w-full h-px bg-white/5 relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-0 h-full bg-gold group-hover:w-full transition-all duration-700" />
                  </div>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      <section className="py-32 px-6 md:px-12 bg-matte-black">
         <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24">
               <p className="text-royal-red font-accent font-bold tracking-[0.3em] uppercase mb-6 text-[10px]">The Journey</p>
               <h2 className="text-5xl md:text-6xl font-serif font-bold text-white tracking-tight">Path to Possession</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-20 relative">
               <div className="hidden md:block absolute top-[60px] left-[20%] right-[20%] h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
               
               {[
                 { step: "01", title: "Curation", desc: "Access our off-market portfolio through a private consultation. We identify properties that match your specific lifestyle requirements." },
                 { step: "02", title: "Expedition", desc: "Private tours via helicopter or yacht to preview estates. Our experts handle all logistics and security." },
                 { step: "03", title: "Legacy", desc: "Discrete acquisition process managed by our specialist legal and financial teams to secure your multi-generational asset." }
               ].map((item, idx) => (
                 <div key={idx} className="flex flex-col items-center text-center relative z-10">
                    <div className="w-20 h-20 bg-black border border-white/10 flex items-center justify-center rotate-45 mb-12 group hover:border-gold transition-colors duration-500">
                       <span className="text-gold font-serif text-2xl -rotate-45">{item.step}</span>
                    </div>
                    <h4 className="text-2xl font-serif font-bold text-white mb-6 uppercase tracking-widest">{item.title}</h4>
                    <p className="text-gray-500 font-light leading-relaxed max-w-xs">{item.desc}</p>
                 </div>
               ))}
            </div>
         </div>
      </section>

      <section className="py-32 px-6 bg-royal-red relative overflow-hidden group">
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-10 leading-tight">Ready to Find Your <br/> <span className="text-white/80">Dream Estate?</span></h2>
          <p className="text-white/80 text-lg mb-12 font-sans max-w-2xl mx-auto">
            Connect with our elite team of real estate advisors for a private consultation and access to our exclusive off-market portfolio.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-royal-red px-12 py-5 rounded-none font-accent font-bold uppercase tracking-widest hover:bg-matte-black hover:text-white transition-all duration-500 hover:scale-105 active:scale-95"
          >
            Contact Advisor
          </Link>
        </motion.div>
        
        <div className="absolute top-0 right-0 w-1/3 h-full border-l border-white/10 skew-x-12" />
        <div className="absolute bottom-0 left-0 w-1/4 h-full border-r border-white/10 -skew-x-12" />
      </section>
    </PageTransition>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h3 className="text-5xl font-serif font-bold text-white mb-2">{value}</h3>
      <p className="text-royal-red font-accent uppercase tracking-widest text-xs font-bold">{label}</p>
    </motion.div>
  );
}

function LocationCard({ name, count, image }: { name: string; count: number; image: string }) {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="relative h-[400px] overflow-hidden group cursor-pointer"
    >
      <img src={image} alt={name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent group-hover:from-royal-red/80 transition-colors duration-500" />
      <div className="absolute bottom-6 left-6">
        <h4 className="text-2xl font-serif font-bold text-white mb-2">{name}</h4>
        <p className="text-white/60 font-accent uppercase tracking-widest text-[10px] group-hover:text-white transition-colors">{count} Properties</p>
      </div>
    </motion.div>
  );
}
