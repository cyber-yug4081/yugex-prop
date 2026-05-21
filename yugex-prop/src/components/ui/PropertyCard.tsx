import React, { ReactNode, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Bed, Bath, Square, MapPin, ArrowRight } from 'lucide-react';
import { Property } from '@/src/constants/data';
import { formatPrice } from '@/src/utils/utils';

interface PropertyCardProps {
  property: Property;
  index: number;
  key?: string;
}

export default function PropertyCard({ property, index }: PropertyCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 100, damping: 22 });
  const mouseYSpring = useSpring(y, { stiffness: 100, damping: 22 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const glowX = useTransform(mouseXSpring, [-0.5, 0.5], ['0%', '100%']);
  const glowY = useTransform(mouseYSpring, [-0.5, 0.5], ['0%', '100%']);

  const imageX = useTransform(mouseXSpring, [-0.5, 0.5], ['-15px', '15px']);
  const imageY = useTransform(mouseYSpring, [-0.5, 0.5], ['-15px', '15px']);

  const badgeX = useTransform(mouseXSpring, [-0.5, 0.5], ['12px', '-12px']);
  const badgeY = useTransform(mouseYSpring, [-0.5, 0.5], ['12px', '-12px']);

  const arrowX = useTransform(mouseXSpring, [-0.5, 0.5], ['20px', '-20px']);
  const arrowY = useTransform(mouseYSpring, [-0.5, 0.5], ['20px', '-20px']);

  const categoryX = useTransform(mouseXSpring, [-0.5, 0.5], ['6px', '-6px']);
  const categoryY = useTransform(mouseYSpring, [-0.5, 0.5], ['6px', '-6px']);

  const titleX = useTransform(mouseXSpring, [-0.5, 0.5], ['10px', '-10px']);
  const titleY = useTransform(mouseYSpring, [-0.5, 0.5], ['10px', '-10px']);

  const statsX = useTransform(mouseXSpring, [-0.5, 0.5], ['5px', '-5px']);
  const statsY = useTransform(mouseYSpring, [-0.5, 0.5], ['5px', '-5px']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
    if (!isHovered) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
      style={{
        perspective: 1000,
      }}
      className="group"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full h-full relative"
      >
        <Link 
          to={`/properties/${property.id}`} 
          className="block overflow-hidden relative glass-dark rounded-[2.5rem] p-5 transition-all duration-500 hover:shadow-[0_0_60px_rgba(212,175,55,0.2),0_0_30px_rgba(122,0,25,0.35)] group-hover:border-gold/40 border-white/5 bg-matte-black/40 hover:bg-matte-black/60 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)]"
          style={{ 
            transform: "translateZ(20px)",
            transformStyle: "preserve-3d"
          }}
        >
          <motion.div
            style={{
              background: useTransform(
                [glowX, glowY],
                ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(212, 175, 55, 0.22) 0%, rgba(122, 0, 25, 0.08) 55%, transparent 80%)`
              ),
              transform: "translateZ(10px)",
            }}
            className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[2.5rem]"
          />

          <div 
            className="relative aspect-[4/3] overflow-hidden rounded-[1.8rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.7)] transition-all duration-500"
            style={{ 
              transform: "translateZ(40px)",
              transformStyle: "preserve-3d"
            }}
          >
            <motion.img
              src={property.image}
              alt={property.title}
              className="w-full h-full object-cover"
              style={{
                x: imageX,
                y: imageY,
              }}
              animate={{
                scale: isHovered ? 1.15 : 1.02,
              }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 22,
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-matte-black/95 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />
            
            <motion.div 
              className="absolute top-5 left-5 border border-gold/40 bg-black/85 backdrop-blur-md text-gold py-1.5 px-5 text-[10px] uppercase tracking-[0.3em] font-accent rounded-full font-bold shadow-xl overflow-hidden"
              style={{ 
                transform: "translateZ(55px)",
                x: badgeX,
                y: badgeY 
              }}
            >
              <div className="relative z-10">{property.type}</div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/12 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
            </motion.div>

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <motion.div 
                className="glass p-5 rounded-full shadow-[0_0_40px_rgba(212,175,55,0.4)] bg-black/50 backdrop-blur-md"
                style={{ 
                  transform: "translateZ(70px)",
                  x: arrowX,
                  y: arrowY
                }}
                animate={{
                  scale: isHovered ? 1 : 0.5,
                }}
                transition={{
                  type: "spring",
                  stiffness: 150,
                  damping: 18,
                }}
              >
                <ArrowRight className="text-white animate-pulse" size={32} />
              </motion.div>
            </div>
          </div>

          <div 
            className="pt-8 px-4 relative"
            style={{ 
              transform: "translateZ(30px)",
              transformStyle: "preserve-3d" 
            }}
          >
            <motion.div 
              className="flex items-center gap-3 mb-3"
              style={{ 
                transform: "translateZ(35px)",
                x: categoryX,
                y: categoryY
              }}
            >
              <span className="w-8 h-px bg-gold/50" />
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-gold font-accent">{property.category}</span>
            </motion.div>
            
            <motion.div 
              className="flex justify-between items-start mb-4"
              style={{ 
                transform: "translateZ(45px)",
                x: titleX,
                y: titleY
              }}
            >
              <h3 className="text-2xl font-serif font-bold leading-tight group-hover:text-gold transition-colors tracking-tight">
                {property.title}
              </h3>
            </motion.div>

            <motion.div 
              className="flex items-center gap-2 text-gray-400 text-[11px] mb-8 uppercase tracking-[0.25em] font-accent font-bold"
              style={{ 
                transform: "translateZ(40px)",
                x: titleX,
                y: titleY
              }}
            >
              <MapPin size={14} className="text-royal-red drop-shadow-[0_0_8px_rgba(122,0,25,0.5)]" />
              <span className="truncate">{property.location}</span>
            </motion.div>

            <motion.div 
              className="flex justify-between items-center border-t border-white/10 pt-8 mt-4"
              style={{ 
                transform: "translateZ(35px)",
                transformStyle: "preserve-3d",
                x: statsX,
                y: statsY
              }}
            >
               <div className="grid grid-cols-3 gap-8" style={{ transform: "translateZ(45px)" }}>
                  <Feature icon={<Bed size={18} />} label={`${property.beds} Bed`} />
                  <Feature icon={<Bath size={18} />} label={`${property.baths} Bath`} />
                  <Feature icon={<Square size={18} />} label={`${property.sqft} ft²`} />
               </div>
               <div className="flex flex-col items-end" style={{ transform: "translateZ(40px)" }}>
                  <span className="text-[10px] uppercase tracking-widest text-gray-500 font-accent mb-1 font-bold">Starting From</span>
                  <span className="text-xl font-medium text-white tracking-tight font-serif text-shadow-gold">
                   {formatPrice(property.price)}
                 </span>
               </div>
            </motion.div>

            <div className="absolute -bottom-4 left-0 w-0 h-1 bg-gradient-to-r from-royal-red via-gold to-royal-red transition-all duration-[1000ms] group-hover:w-full rounded-full opacity-70 shadow-[0_0_20px_rgba(212,175,55,0.5)]" />
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}

function Feature({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1.5 group/feature">
      <div className="text-royal-red/60 group-hover/feature:text-gold transition-colors duration-300 drop-shadow-[0_0_5px_rgba(122,0,25,0.3)] group-hover/feature:drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]">{icon}</div>
      <span className="text-[9px] uppercase font-accent font-bold tracking-[0.1em] text-gray-500 group-hover/feature:text-white transition-colors duration-300">
        {label}
      </span>
    </div>
  );
}
