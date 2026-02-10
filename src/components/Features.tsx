import { motion } from 'motion/react';
import svgPaths from '../imports/svg-loealapqu4';

const features = [
  {
    title: 'AI Banking',
    description: 'Leverage artificial intelligence to automate and optimize your banking operations with smart insights and predictive analytics.',
  },
  {
    title: 'Payments',
    description: 'Accept payments from multiple channels with our unified payment gateway supporting all major payment methods.',
  },
  {
    title: 'Payouts',
    description: 'Automate bulk payouts with lightning speed. Send money to thousands of recipients instantly with our payout engine.',
  },
  {
    title: 'Merchant Onboarding',
    description: 'Streamlined KYC and merchant verification process powered by AI for faster onboarding and compliance.',
  },
  {
    title: 'Fraud & Risk Management',
    description: 'Advanced fraud detection and prevention using machine learning to protect your business and customers.',
  },
  {
    title: 'UPIs',
    description: 'Seamless UPI integration with real-time payment processing and instant settlement capabilities.',
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="group relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-sm overflow-hidden"
    >
      {/* Hover glow effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/10 to-cyan-500/20 blur-xl" />
      </div>

      {/* Check icon */}
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
        className="relative mb-6 w-10 h-10 rounded-full bg-gradient-to-br from-purple-600/30 to-cyan-500/30 flex items-center justify-center border border-purple-500/20"
      >
        <svg width="20" height="20" viewBox="0 0 32 32" fill="none">
          <path 
            d={svgPaths.p3f361000} 
            fill="url(#gradient-check)"
          />
          <defs>
            <linearGradient id="gradient-check" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#714DFF" />
              <stop offset="100%" stopColor="#37CCF7" />
            </linearGradient>
          </defs>
        </svg>
      </motion.div>

      <div className="relative z-10 space-y-4">
        <h3 className="text-xl md:text-2xl text-white font-medium group-hover:bg-gradient-to-r group-hover:from-[#714DFF] group-hover:to-[#37CCF7] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
          {feature.title}
        </h3>
        <p className="text-white/60 text-sm md:text-base leading-relaxed">
          {feature.description}
        </p>
      </div>

      {/* Border gradient animation on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-[-1px] bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 rounded-2xl blur-sm" />
        <div className="absolute inset-0 bg-black rounded-2xl" />
      </div>
    </motion.div>
  );
}

export function Features() {
  return (
    <section className="relative py-20 md:py-32 bg-black overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 space-y-6"
        >
          <div className="inline-block">
            <span className="text-sm md:text-base uppercase tracking-wider bg-gradient-to-r from-[#37CCF7] to-[#714DFF] bg-clip-text text-transparent font-semibold">
              Our Features
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white font-light max-w-4xl mx-auto">
            Our intelligent{' '}
            <span className="bg-gradient-to-r from-[#714DFF] via-[#9C83FF] to-[#E151FF] bg-clip-text text-transparent font-medium">
              Financial Suite
            </span>
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-2xl mx-auto">
            Comprehensive financial tools designed to streamline your business operations
            and accelerate growth
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
