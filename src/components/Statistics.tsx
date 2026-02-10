import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import imgImage7 from '../assets/Frame 12.png';

function AnimatedCounter({ end, suffix = '', prefix = '' }: { end: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <span>
      {prefix}
      {count.toFixed(suffix === '%' ? 1 : 0)}
      {suffix}
    </span>
  );
}

export function Statistics() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1.1, 0.8]);

  return (
    <section ref={sectionRef} className="relative py-20 md:py-32 bg-black overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/10 to-black" />
      
      <div className="relative max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - 3D Heart Visual */}
          <motion.div
            style={{ y, scale }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-md aspect-square">
              {/* Glowing background */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 via-pink-500/20 to-cyan-500/30 rounded-full blur-3xl animate-pulse" />
              
              {/* Heart image with rotation */}
              <motion.div
                style={{ rotate }}
                className="relative z-10"
              >
                <img 
                  src={imgImage7} 
                  alt="3D Heart Visual"
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </motion.div>

              {/* Orbiting rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 border-2 border-purple-500/20 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-4 border border-cyan-500/20 rounded-full"
              />
            </div>
          </motion.div>

          {/* Right side - Statistics */}
          <div className="space-y-12">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-light">
                Your Business Pays Are Now{' '}
                <span className="bg-gradient-to-r from-[#714DFF] to-[#E151FF] bg-clip-text text-transparent font-medium">
                  Faster and Secure
                </span>
              </h2>
            </motion.div>

            {/* Statistics */}
            <div className="space-y-8">
              {/* Stat 1 */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="group"
              >
                <div className="text-5xl md:text-6xl lg:text-7xl font-light bg-gradient-to-r from-[#714DFF] via-[#9C83FF] to-[#37CCF7] bg-clip-text text-transparent">
                  <AnimatedCounter end={11.5} suffix="M+" />
                </div>
                <p className="text-white/60 mt-2 text-lg">Active Users</p>
              </motion.div>

              {/* Stat 2 */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="group"
              >
                <div className="text-5xl md:text-6xl lg:text-7xl font-light bg-gradient-to-r from-[#37CCF7] to-[#714DFF] bg-clip-text text-transparent">
                  <AnimatedCounter end={99.9} suffix="%" />
                </div>
                <p className="text-white/60 mt-2 text-lg">Uptime Guarantee</p>
              </motion.div>

              {/* Stat 3 */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="group"
              >
                <div className="text-5xl md:text-6xl lg:text-7xl font-light">
                  <span className="bg-gradient-to-r from-[#37CCF7] to-[#E151FF] bg-clip-text text-transparent">
                    <AnimatedCounter end={70} suffix="%" />
                  </span>{' '}
                  <span className="text-white/40">Faster</span>
                </div>
                <p className="text-white/60 mt-2 text-lg">Transaction Speed</p>
              </motion.div>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-white/50 text-base leading-relaxed max-w-xl"
            >
              Our intelligent financial suite leverages cutting-edge AI technology to provide
              seamless, secure, and lightning-fast payment solutions for modern businesses.
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
