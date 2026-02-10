import { motion } from 'motion/react';
import svgPaths from '../imports/svg-loealapqu4';
import logo from "../assets/logo.svg";

function Logo() {
  return (
    <img
         src={logo}
         alt="Uzofin"
         className="h-10 w-auto object-contain"
       />
  );
}

export function Footer() {
  const footerLinks = {
    products: ['AI Banking', 'Payment', 'Payout', 'Merchant Onboarding', 'FRM'],
    company: ['About Us', 'Help Center', 'Contact'],
    legal: ['Cookie Policy', 'Privacy Policy', 'Terms of Service'],
  };

  const socialLinks = [
    { 
      name: 'LinkedIn', 
      icon: svgPaths.p3f830100,
      handle: '/uzofin'
    },
    { 
      name: 'Twitter', 
      icon: svgPaths.p121cec00,
      handle: '/uzofin'
    },
    { 
      name: 'Instagram', 
      icon: svgPaths.pf5330c0,
      handle: '/uzofin'
    },
    { 
      name: 'Facebook', 
      icon: svgPaths.p1f991900,
      handle: '/uzofin'
    },
  ];

  return (
    <footer className="relative bg-black border-t border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 lg:px-16 py-16 md:py-24">
        {/* Top gradient line */}
        <div className="h-px w-full mb-12 bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Logo and description */}
          <div className="lg:col-span-2 space-y-4">
           <img
                src={logo}
                alt="Uzofin"
                className="h-10 w-auto object-contain"
              />
            <p className="text-[#c4c4c4] text-sm tracking-wider max-w-xs">
              Connect. Control. Comply
            </p>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm">
              Experience the new age of payments with UzOFin and explore new growth opportunities to reach greater heights
            </p>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h3 className="bg-gradient-to-b from-[#37ccf7] to-[#39105e] bg-clip-text text-transparent text-sm uppercase tracking-wider font-semibold">
              Products
            </h3>
            <ul className="space-y-2">
              {footerLinks.products.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="space-y-4">
            <h3 className="bg-gradient-to-b from-[#37ccf7] to-[#39105e] bg-clip-text text-transparent text-sm uppercase tracking-wider font-semibold">
              Company
            </h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Social */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="bg-gradient-to-b from-[#37ccf7] to-[#39105e] bg-clip-text text-transparent text-sm uppercase tracking-wider font-semibold">
                Legal
              </h3>
              <ul className="space-y-2">
                {footerLinks.legal.map((link, index) => (
                  <li key={index}>
                    <a href="#" className="text-white/40 hover:text-white text-sm transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="bg-gradient-to-b from-[#37ccf7] to-[#39105e] bg-clip-text text-transparent text-sm uppercase tracking-wider font-semibold">
                Social
              </h3>
              <ul className="space-y-2">
                {socialLinks.map((social, index) => (
                  <li key={index}>
                    <a href="#" className="flex items-center gap-2 text-white/40 hover:text-white transition-colors group">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-purple-600/20 to-cyan-500/20 border border-purple-500/20 flex items-center justify-center group-hover:border-purple-500/50 transition-colors">
                        <svg width="16" height="16" viewBox="0 0 36 36" fill="none">
                          <path d={social.icon} fill="#94A3B8" />
                        </svg>
                      </div>
                      <span className="text-sm">{social.handle}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-sm">
              Copyright © 2025 UzOFin. All rights reserved
            </p>
            <p className="text-white/30 text-sm">
              India (EN)
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
