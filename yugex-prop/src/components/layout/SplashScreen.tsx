import { motion } from 'motion/react';

export default function SplashScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[100] bg-matte-black flex items-center justify-center text-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center"
      >
        <div className="relative mb-10 group" id="splash-logo-container">
          <img 
            id="splash-logo-img"
            src="https://res.cloudinary.com/dbge8xram/image/upload/v1779338711/ChatGPT_Image_May_21_2026_10_12_26_AM_v8movr.png" 
            alt="Yugex Properties Logo" 
            referrerPolicy="no-referrer"
            className="w-28 h-28 rounded-full object-cover border-2 border-gold/40 transition-all duration-700 animate-pulse drop-shadow-[0_0_30px_rgba(212,175,55,0.6)]"
          />
        </div>
        <h1 className="text-5xl font-serif font-bold tracking-[0.3em] text-white">
          YUGEX <span className="text-gold">PROPERTIES</span>
        </h1>
        <p className="mt-4 text-[10px] tracking-[0.5em] uppercase font-bold text-gray-400 font-accent">
          Curation By <span className="text-gold">Yogesh Sharma</span>
        </p>
        <div className="mt-10 w-64 h-1 bg-white/10 rounded-full relative overflow-hidden shadow-inner">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-royal-red via-gold to-royal-red shadow-[0_0_15px_rgba(122,0,25,0.8)]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
