import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import svgPaths from '../imports/svg-loealapqu4';
import logo from "../assets/logo.svg";
import backgroundImg from "../assets/Background image.png";

function Logo() {
  return (
    <img
      src={logo}
      alt="Uzofin"
      className="h-10 w-auto object-contain"
    />
  );
}

function NavBar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 lg:px-16 py-6 bg-black/50 backdrop-blur-md"
    >
      <div className="max-w-[1732px] mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2 scale-50 md:scale-75 lg:scale-100 origin-left">
          <Logo />
        </div>
        
        <div className="hidden lg:flex items-center gap-8 text-white/80 text-sm">
          <a href="#products" className="hover:text-white transition-colors">Products</a>
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        
        <div className="flex items-center gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden sm:block px-6 py-2.5 rounded-full bg-gradient-to-r from-[#8C01FA] to-[#37CCF7] text-white text-sm font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-shadow"
          >
           START BUILDING
          </motion.button>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <motion.span
                animate={mobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-white block"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-full h-0.5 bg-white block"
              />
              <motion.span
                animate={mobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-white block"
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden"
          >
            <div className="pt-4 pb-6 space-y-4">
              <a href="#products" className="block text-white/80 hover:text-white transition-colors py-2">
                Products
              </a>
              <a href="#features" className="block text-white/80 hover:text-white transition-colors py-2">
                Features
              </a>
              <a href="#about" className="block text-white/80 hover:text-white transition-colors py-2">
                About
              </a>
              <a href="#contact" className="block text-white/80 hover:text-white transition-colors py-2">
                Contact
              </a>
              <button className="w-full sm:hidden px-6 py-2.5 rounded-full bg-gradient-to-r from-[#8C01FA] to-[#37CCF7] text-white text-sm font-medium">
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function FrameL() {
  return (
    <div 
      className="absolute inset-0 z-0"
      style={{
        backgroundImage: `url(${backgroundImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    />
  );
}

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      <FrameL />
      <NavBar />

      {/* Hero Content */}
      <div className="relative z-40 flex flex-col items-center justify-center min-h-screen px-8 text-center">
        <div className="max-w-5xl">
          <h1 className="text-white text-6xl md:text-5xl leading-tight mb-6" style={{ fontFamily: 'Poppins', fontWeight: 'mixed', fontSize: '50px' }}>
            <span className="font-light">AI-powered </span>
            <span className="font-light bg-clip-text text-transparent bg-gradient-to-r from-[#714DFF] via-[#9C83FF] to-[#E151FF]">
              Banking & Payment Solutions
            </span>
            <br />
            <span className="font-light">built for Modern Businesses</span>
          </h1>
          <p className="text-white/60 text-xl max-w-3xl mx-auto mb-12">
            Supercharge your FinTech Operations with Next-Gen AI-Banking, Payments, Merchant onboarding, Fraud Risk Management, and automated compliance with all in one click and unite all your diverse data.
          </p>
          
          {/* CTAs */}
          <div className="flex gap-8 items-center justify-center">
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-[#8C01FA] to-black border border-[#440178] text-white uppercase flex items-center gap-3 hover:scale-105 transition-transform">
              START BUILDING
              <span className="flex gap-1">→</span>
            </button>
            <button className="px-8 py-4 rounded-full border border-[#ba9cff] text-white uppercase flex items-center gap-3 hover:bg-white/5 transition-colors">
              Build AI
              <span className="flex gap-1">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}