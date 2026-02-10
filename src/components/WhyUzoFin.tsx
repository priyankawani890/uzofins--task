import { motion } from 'motion/react';
import { useState } from 'react';

const comparisons = [
  {
    category: 'Traditional Banking',
    traditional: 'Complex paperwork and manual processes',
    uzofin: 'Fully digital and automated onboarding',
  },
  {
    category: 'Processing Time',
    traditional: '3-5 business days for settlements',
    uzofin: 'Instant settlements in real-time',
  },
  {
    category: 'API Integration',
    traditional: 'Limited APIs with complex documentation',
    uzofin: 'Developer-friendly RESTful APIs',
  },
  {
    category: 'Security',
    traditional: 'Basic encryption and manual fraud checks',
    uzofin: 'AI-powered fraud detection with ML',
  },
  {
    category: 'Support',
    traditional: 'Business hours only (9AM - 6PM)',
    uzofin: '24/7 dedicated support team',
  },
  {
    category: 'Scalability',
    traditional: 'Manual scaling with infrastructure limits',
    uzofin: 'Auto-scaling cloud infrastructure',
  },
];

export function WhyUzoFin() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="relative py-20 md:py-32 bg-black overflow-hidden">
      {/* Background gradients */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-3xl" />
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
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white font-light">
            Why{' '}
            <span className="bg-gradient-to-r from-[#714DFF] via-[#9C83FF] to-[#E151FF] bg-clip-text text-transparent font-medium">
              UzOFin
            </span>
            ?
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-3xl mx-auto">
            Modern banking solutions built for developers and businesses who demand excellence.
            See how we compare to traditional banking systems.
          </p>
        </motion.div>

        {/* Comparison table */}
        <div className="max-w-5xl mx-auto">
          {/* Table header */}
          <div className="grid grid-cols-3 gap-4 mb-6 px-4 md:px-6">
            <div></div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <p className="text-white/40 text-sm uppercase tracking-wider">Traditional</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <p className="bg-gradient-to-r from-[#37CCF7] to-[#714DFF] bg-clip-text text-transparent text-sm uppercase tracking-wider font-semibold">
                UzOFin
              </p>
            </motion.div>
          </div>

          {/* Comparison rows */}
          <div className="space-y-3">
            {comparisons.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseLeave={() => setActiveIndex(null)}
                className="group relative"
              >
                <div className={`
                  grid grid-cols-3 gap-4 p-4 md:p-6 rounded-xl
                  bg-gradient-to-br from-white/5 to-white/[0.02]
                  border border-white/10
                  transition-all duration-300
                  ${activeIndex === index ? 'border-purple-500/50 bg-white/10' : ''}
                `}>
                  {/* Category */}
                  <div className="flex items-center">
                    <p className="text-white font-medium text-sm md:text-base">
                      {item.category}
                    </p>
                  </div>

                  {/* Traditional */}
                  <div className="flex items-center justify-center text-center">
                    <p className="text-white/40 text-xs md:text-sm">
                      {item.traditional}
                    </p>
                  </div>

                  {/* UzOFin */}
                  <div className="flex items-center justify-center text-center">
                    <p className="text-white/90 text-xs md:text-sm font-medium">
                      {item.uzofin}
                    </p>
                  </div>
                </div>

                {/* Hover glow */}
                {activeIndex === index && (
                  <motion.div
                    layoutId="comparison-glow"
                    className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-cyan-500/20 rounded-xl blur-xl -z-10"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
