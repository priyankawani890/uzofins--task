import { motion } from 'motion/react';
import { useState } from 'react';
import imgStartBuilding001BgPng from 'figma:asset/1e38275172036e715375cf7cdb7642f633e5c226.png';

const codeExample = `// Initialize UzOFin SDK
import { UzoFin } from '@uzofin/sdk';

const uzofin = new UzoFin({
  apiKey: 'your_api_key',
  environment: 'production'
});

// Create a payment
const payment = await uzofin.payments.create({
  amount: 10000,
  currency: 'USD',
  customer: {
    email: 'customer@example.com',
    name: 'John Doe'
  },
  metadata: {
    orderId: 'order_123'
  }
});

// Process payout
const payout = await uzofin.payouts.create({
  amount: 5000,
  currency: 'USD',
  recipient: 'recipient_id',
  method: 'bank_transfer'
});

console.log('Payment:', payment);
console.log('Payout:', payout);`;

const apiFeatures = [
  {
    title: 'RESTful APIs',
    description: 'Clean, intuitive REST APIs with comprehensive documentation',
    icon: '🔌',
  },
  {
    title: 'SDKs & Libraries',
    description: 'Official SDKs for Node.js, Python, Ruby, PHP, and more',
    icon: '📦',
  },
  {
    title: 'Webhooks',
    description: 'Real-time event notifications for all transactions',
    icon: '🔔',
  },
  {
    title: 'Sandbox Environment',
    description: 'Test your integration risk-free before going live',
    icon: '🧪',
  },
];

export function APIs() {
  const [copiedCode, setCopiedCode] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(codeExample);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <section className="relative py-20 md:py-32 bg-black overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src={imgStartBuilding001BgPng} 
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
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
            Build Faster with Our{' '}
            <span className="bg-gradient-to-r from-[#714DFF] via-[#9C83FF] to-[#E151FF] bg-clip-text text-transparent font-medium">
              Powerful APIs
            </span>
          </h2>
          <p className="text-white/50 text-base md:text-lg max-w-3xl mx-auto">
            Plug in our APIs and start accepting payments in minutes. 
            Simple integration, powerful features, and world-class support.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Code example */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative group"
          >
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#1a1a2e] to-[#16213e] border border-purple-500/20">
              {/* Code header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/30">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <button
                  onClick={copyCode}
                  className="text-xs text-white/60 hover:text-white transition-colors flex items-center gap-2"
                >
                  {copiedCode ? '✓ Copied!' : '📋 Copy'}
                </button>
              </div>

              {/* Code content */}
              <div className="p-6 overflow-x-auto">
                <pre className="text-sm leading-relaxed">
                  <code className="text-cyan-400 font-mono">
                    {codeExample}
                  </code>
                </pre>
              </div>

              {/* Glow effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-cyan-500/10 blur-2xl" />
              </div>
            </div>
          </motion.div>

          {/* API Features */}
          <div className="space-y-6">
            {apiFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ x: 10 }}
                className="group relative p-6 rounded-xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 backdrop-blur-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{feature.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl text-white font-medium mb-2 group-hover:bg-gradient-to-r group-hover:from-[#714DFF] group-hover:to-[#37CCF7] group-hover:bg-clip-text group-hover:text-transparent transition-all">
                      {feature.title}
                    </h3>
                    <p className="text-white/60 text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {/* Hover effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-cyan-500/10 rounded-xl blur-xl" />
                </div>
              </motion.div>
            ))}

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="pt-6"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full md:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#8C01FA] to-black border border-[#440178] text-white uppercase text-sm font-medium hover:shadow-lg hover:shadow-purple-500/50 transition-shadow"
              >
                View Documentation →
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
