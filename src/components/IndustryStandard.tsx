import { motion } from 'motion/react';
import imgAbstract from 'figma:asset/46317bad44d2419041b8f323021810a11883ea29.png';

const standardFeatures = [
  {
    title: 'Modern & clean design',
    description: 'Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed.',
  },
  {
    title: 'Easy to customize',
    description: 'Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed.',
  },
  {
    title: 'Scalability & Integration',
    description: 'Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed.',
  },
  {
    title: 'Step-by-step guide',
    description: 'Lorem ipsum is a dummy or placeholder text commonly used in graphic design, publishing, and web development. Its purpose is to permit a page layout to be designed.',
  },
];

export function IndustryStandard() {
  return (
    <section className="relative py-20 md:py-32 bg-black overflow-hidden">
      {/* Background abstract image */}
      <div className="absolute inset-0 flex items-center justify-center opacity-30">
        <img 
          src={imgAbstract} 
          alt=""
          className="w-full max-w-4xl h-auto object-contain"
        />
      </div>

      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />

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
            <span className="text-sm md:text-base text-[#37CCF7] uppercase tracking-wider">
              24/7 support
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl text-white font-light">
            Industry{' '}
            <span className="bg-gradient-to-r from-[#714DFF] via-[#9C83FF] to-[#E151FF] bg-clip-text text-transparent font-medium">
              Standard
            </span>
          </h2>
        </motion.div>

        {/* Features carousel */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {standardFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative p-8 rounded-2xl bg-gradient-to-br from-white/10 to-white/[0.02] border border-white/10 backdrop-blur-sm"
            >
              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-pink-500/10 to-cyan-500/20 rounded-2xl blur-xl" />
              </div>

              <div className="relative z-10 space-y-6">
                <h3 className="text-2xl text-white font-medium">
                  {feature.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {feature.description}{' '}
                  <span className="underline cursor-pointer hover:text-white/80 transition-colors">
                    Know more
                  </span>
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8"
        >
          <h3 className="text-3xl md:text-4xl lg:text-5xl text-white font-light">
            The future of your
            <br />
            <span className="text-white">industry </span>
            <span className="bg-gradient-to-r from-[#714DFF] via-[#9C83FF] to-[#E151FF] bg-clip-text text-transparent font-medium">
              starts here
            </span>
          </h3>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 rounded-full bg-gradient-to-r from-[#8C01FA] to-black border border-[#440178] text-white uppercase text-sm font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-shadow"
            >
              <span className="flex items-center gap-2">
                Get Started
                <span className="inline-flex gap-1 text-[#f4f0ff]">
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                 
                </span>
              </span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-8 py-4 rounded-full border border-[#ba9cff] text-white uppercase text-sm font-medium hover:bg-white/5 transition-colors"
            >
              <span className="flex items-center gap-2">
                Read More
                <span className="inline-flex gap-1 text-[#f4f0ff]">
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                  
                </span>
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
