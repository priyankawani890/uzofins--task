import { motion } from 'motion/react';
import imgImage2 from 'figma:asset/3537bca2ecceae762bc879aeebc6266858e22651.png';
import imgImage3 from 'figma:asset/c74adee8e9ac6591a15168d3854de1bd657ae0a3.png';
import imgImage4 from 'figma:asset/fd9f0622e847d68e0fee383bd80ac56bb199773d.png';
import imgImage5 from 'figma:asset/fd47fd63fd6bbd9bb7e0a1cf38e71350cc2af544.png';
import imgImage6 from 'figma:asset/f1ad1bc2239279fd78a7f35aed558bdb154c5924.png';

export function PartnerLogos() {
  const logos = [
    { src: imgImage2, alt: 'Google' },
    { src: imgImage3, alt: 'NPCI' },
    { src: imgImage4, alt: 'Mastercard' },
    { src: imgImage5, alt: 'Paytm' },
    { src: imgImage6, alt: 'Partner' },
  ];

  return (
    <section className="relative py-16 md:py-24 bg-black">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-white/40 text-sm md:text-base uppercase tracking-wider">
            Trusted by the Industry Leaders
          </p>
        </motion.div>

        {/* Logos grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-12"
        >
          {logos.map((logo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.1, opacity: 1 }}
              className="opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0"
            >
              <img 
                src={logo.src} 
                alt={logo.alt}
                className="h-8 md:h-10 w-auto object-contain"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
