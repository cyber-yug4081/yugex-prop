import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';
import About from './pages/About';
import Contact from './pages/Contact';

function AnimatedRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/properties/:id" element={<PropertyDetails />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </AnimatePresence>
  );
}

import SplashScreen from './components/layout/SplashScreen';
import { useState, useEffect } from 'react';

export default function App() {
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [loading]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'auto';
    };
  }, []);
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-matte-black selection:bg-royal-red selection:text-white">
        <AnimatePresence>
          {loading && <SplashScreen />}
        </AnimatePresence>
        <motion.div 
          className="fixed top-0 left-0 right-0 h-1 bg-royal-red z-[60] origin-left"
          style={{ scaleX }}
        />
        <Navbar />
        <main className="flex-grow">
          <AnimatedRoutes />
        </main>
        
        <div className="fixed right-8 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-8">
          <div className="w-[1px] h-20 bg-gradient-to-t from-transparent via-gold to-transparent mx-auto"></div>
          <a href="#" className="text-[10px] uppercase tracking-[0.4em] rotate-90 origin-center text-gray-500 hover:text-white transition-colors">Instagram</a>
          <a href="#" className="text-[10px] uppercase tracking-[0.4em] rotate-90 origin-center text-gray-500 hover:text-white mt-12 transition-colors">LinkedIn</a>
          <a href="#" className="text-[10px] uppercase tracking-[0.4em] rotate-90 origin-center text-gray-500 hover:text-white mt-12 transition-colors">Facebook</a>
          <div className="w-[1px] h-20 bg-gradient-to-b from-transparent via-gold to-transparent mx-auto mt-12"></div>
        </div>

        <Footer />
      </div>
    </Router>
  );
}
