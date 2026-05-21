import React, { ReactNode } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Thumbs, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
import { 
  Bed, Bath, Square, MapPin, Check, 
  ArrowLeft, Calendar, User, Phone, Mail, 
  Share2, Heart, Download 
} from 'lucide-react';
import PageTransition from '@/src/components/layout/PageTransition';
import { PROPERTIES } from '@/src/constants/data';
import { formatPrice } from '@/src/utils/utils';

export default function PropertyDetails() {
  const { id } = useParams();
  const property = PROPERTIES.find(p => p.id === id);

  if (!property) return <div className="pt-40 text-center text-white">Property not found</div>;

  return (
    <PageTransition>
      <div className="pt-24 pb-24 bg-matte-black min-h-screen">
        <section className="px-6 py-6 bg-matte-black-light border-b border-white/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
            <Link to="/properties" className="flex items-center gap-2 text-gray-400 hover:text-royal-red transition-all font-accent text-xs uppercase tracking-widest">
              <ArrowLeft size={16} /> Back to Listings
            </Link>
            <div className="flex gap-4">
              <ActionButton icon={<Heart size={18} />} label="Save" />
              <ActionButton icon={<Share2 size={18} />} label="Share" />
              <ActionButton icon={<Download size={18} />} label="Brochure" />
            </div>
          </div>
        </section>

        <section className="px-6 py-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[600px]">
              <div className="lg:col-span-3 rounded-none overflow-hidden group">
                <img src={property.image} alt={property.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="hidden lg:flex flex-col gap-6">
                <div className="flex-1 overflow-hidden group">
                  <img src="https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div className="flex-1 overflow-hidden relative group cursor-pointer">
                  <img src="https://images.unsplash.com/photo-1600607687940-4e2003730939?auto=format&fit=crop&q=80&w=400" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center font-accent uppercase text-xs tracking-widest group-hover:bg-royal-red/80 transition-colors">
                    +15 More Photos
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-6 py-12">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <div className="mb-12 border-b border-white/10 pb-12 font-sans">
                <p className="text-royal-red font-accent font-bold tracking-[0.3em] uppercase mb-4">{property.category} {property.type}</p>
                <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-6 uppercase tracking-tighter">{property.title}</h1>
                <div className="flex items-center gap-2 text-gray-400 text-lg mb-8 uppercase tracking-tight">
                  <MapPin size={20} className="text-royal-red" />
                  {property.location}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  <Spec icon={<Bed size={22} />} value={property.beds} label="Bedrooms" />
                  <Spec icon={<Bath size={22} />} value={property.baths} label="Bathrooms" />
                  <Spec icon={<Square size={22} />} value={property.sqft} label="SQ. Feet" />
                  <Spec icon={<Calendar size={22} />} value="2025" label="Built Year" />
                </div>
              </div>

              <div className="mb-12 font-sans">
                <h3 className="text-2xl font-serif font-bold text-white mb-6 uppercase tracking-widest">Master Description</h3>
                <p className="text-gray-400 leading-relaxed text-lg mb-8 font-sans">
                  {property.description} Experience luxury in every corner of this magnificent estate. Designed by award-winning architects, 
                  every detail has been meticulously crafted to offer an unparalleled lifestyle. 
                  From the floor-to-ceiling windows to the premium Italian finishes, this property is a true work of art.
                </p>
                <p className="text-gray-400 leading-relaxed text-lg font-sans">
                  The flow of the space encourages grand entertaining while maintaining intimate private quarters. 
                  State-of-the-art automation allows you to control everything from lighting to climate with a simple touch.
                </p>
              </div>

              <div className="mb-12 font-sans">
                <h3 className="text-2xl font-serif font-bold text-white mb-8 uppercase tracking-widest">Elite Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-y-6 gap-x-12">
                  {property.amenities.map(item => (
                    <div key={item} className="flex items-center gap-3 text-gray-300">
                      <div className="w-6 h-6 bg-royal-red flex items-center justify-center">
                        <Check size={14} className="text-white" />
                      </div>
                      <span className="font-accent text-xs uppercase tracking-widest">{item}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-3 text-gray-300">
                    <div className="w-6 h-6 bg-royal-red flex items-center justify-center"><Check size={14} className="text-white" /></div>
                    <span className="font-accent text-xs uppercase tracking-widest">Wine Cellar</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <div className="w-6 h-6 bg-royal-red flex items-center justify-center"><Check size={14} className="text-white" /></div>
                    <span className="font-accent text-xs uppercase tracking-widest">Steam Room</span>
                  </div>
                </div>
              </div>

              <div className="bg-matte-black-light border border-white/5 p-12 text-center group cursor-pointer hover:border-royal-red transition-all">
                <h3 className="text-xl font-serif font-bold text-white mb-4 uppercase tracking-widest">View Floor Plans</h3>
                <p className="text-gray-500 mb-6">Detailed architectural diagrams and layout specifications</p>
                <div className="inline-block w-20 h-20 border border-white/10 flex items-center justify-center group-hover:border-royal-red transition-all">
                  <Download className="text-gray-500 group-hover:text-royal-red transition-all" size={32} />
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-32 glass p-10 border border-white/10">
                <div className="mb-10 text-center">
                  <p className="text-gray-500 font-accent uppercase text-[10px] tracking-[0.3em] mb-2">Investment Value</p>
                  <h3 className="text-4xl font-serif font-bold text-royal-red">{formatPrice(property.price)}</h3>
                </div>

                <div className="flex items-center gap-4 mb-10 pb-10 border-b border-white/10">
                  <img src="https://images.unsplash.com/photo-1519085184909-b8552b047514?auto=format&fit=crop&q=80&w=200" alt="Agent" className="w-20 h-20 object-cover rounded-none" />
                  <div>
                    <h4 className="text-white font-serif font-bold">Alexander Sterling</h4>
                    <p className="text-royal-red font-accent text-[10px] uppercase tracking-widest mb-2">Senior Portfolio Partner</p>
                    <div className="flex gap-2">
                       <Link to="#" className="text-gray-400 hover:text-white"><Phone size={16}/></Link>
                       <Link to="#" className="text-gray-400 hover:text-white"><Mail size={16}/></Link>
                    </div>
                  </div>
                </div>

                <form className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-accent tracking-widest text-gray-500">Full Name</label>
                    <input type="text" className="w-full bg-white/5 border border-white/10 p-3 text-white focus:outline-none focus:border-royal-red transition-all" placeholder="Johnathan Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-accent tracking-widest text-gray-500">Email Address</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 p-3 text-white focus:outline-none focus:border-royal-red transition-all" placeholder="john@elite.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase font-accent tracking-widest text-gray-500">Message</label>
                    <textarea className="w-full bg-white/5 border border-white/10 p-3 text-white h-32 focus:outline-none focus:border-royal-red transition-all" placeholder="I am interested in a private viewing..." />
                  </div>
                  <button className="w-full bg-royal-red hover:bg-royal-red-dark text-white p-5 font-accent uppercase tracking-widest shadow-lg shadow-royal-red/20 transition-all hover:scale-[1.02] active:scale-95">
                    Schedule Viewing
                  </button>
                </form>

                <p className="mt-8 text-center text-gray-500 text-[10px] font-accent uppercase tracking-widest px-6">
                  By inquiring, you agree to our private selection terms & confidentiality agreements.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

function ActionButton({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <button className="flex items-center gap-2 text-gray-400 hover:text-royal-red transition-all font-accent text-[10px] uppercase tracking-widest border border-white/10 px-4 py-2 hover:border-royal-red">
      {icon} {label}
    </button>
  );
}

function Spec({ icon, value, label }: { icon: React.ReactNode, value: number | string, label: string }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="text-royal-red">{icon}</div>
      <div className="text-2xl font-serif font-bold text-white leading-none">{value}</div>
      <div className="text-[10px] uppercase font-accent tracking-[0.2em] text-gray-500">{label}</div>
    </div>
  );
}
