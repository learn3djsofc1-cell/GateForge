import { motion } from 'motion/react';

const rails = [
  {
    name: 'Tempo',
    status: 'Supported',
    description: 'High-throughput payment rail optimized for micropayments and machine-to-machine settlement.',
    color: 'text-emerald-600',
    borderColor: 'border-emerald-200',
    bgColor: 'bg-emerald-50',
    dotColor: 'bg-emerald-500',
    logo: '/tempo-logo.png',
    logoClass: 'h-10 w-auto object-contain',
  },
  {
    name: 'Solana',
    status: 'Supported',
    description: 'Sub-second finality and minimal transaction costs make Solana ideal for high-frequency agent payments.',
    color: 'text-[#9945FF]',
    borderColor: 'border-[#9945FF]/20',
    bgColor: 'bg-[#9945FF]/[0.04]',
    dotColor: 'bg-[#9945FF]',
    logo: '/solana-logo.png',
    logoClass: 'h-10 w-10 object-contain',
  },
];

const PaymentRailsSVG = () => (
  <motion.svg
    viewBox="0 0 600 200"
    className="w-full max-w-2xl mx-auto"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
  >
    <motion.rect
      x="220" y="60" width="160" height="80" rx="12"
      fill="none" stroke="#FF5550" strokeWidth="1.5"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1, delay: 0.3 }}
    />
    <text x="300" y="95" textAnchor="middle" fill="#FF5550" fontSize="11" fontFamily="Chakra Petch" fontWeight="600">GATEFORGE</text>
    <text x="300" y="115" textAnchor="middle" fill="#9ca3af" fontSize="8" fontFamily="Chakra Petch">Payment Control Layer</text>

    <motion.rect
      x="30" y="75" width="120" height="50" rx="8"
      fill="none" stroke="#d1d5db" strokeWidth="1"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.5 }}
    />
    <text x="90" y="105" textAnchor="middle" fill="#6b7280" fontSize="10" fontFamily="Chakra Petch">AI Agents</text>

    <motion.line
      x1="150" y1="100" x2="220" y2="100"
      stroke="#d1d5db" strokeWidth="1" strokeDasharray="4 3"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.8 }}
    />

    <motion.circle
      cx="185" cy="100" r="2.5" fill="#FF5550"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0], x: [0, 15, 30] }}
      transition={{ duration: 1.5, delay: 1.5, repeat: Infinity, repeatDelay: 1 }}
    />

    <motion.rect
      x="450" y="50" width="130" height="40" rx="8"
      fill="none" stroke="#10b981" strokeWidth="1"
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.7 }}
    />
    <image href="/tempo-logo.png" x="462" y="58" width="60" height="24" />
    <text x="542" y="74" textAnchor="middle" fill="#10b981" fontSize="9" fontFamily="Chakra Petch" fontWeight="500">Tempo</text>

    <motion.rect
      x="450" y="110" width="130" height="40" rx="8"
      fill="none" stroke="#9945FF" strokeWidth="1"
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.9 }}
    />
    <image href="/solana-logo.png" x="462" y="117" width="26" height="26" />
    <text x="515" y="135" textAnchor="middle" fill="#9945FF" fontSize="9" fontFamily="Chakra Petch" fontWeight="500">Solana</text>

    <motion.line
      x1="380" y1="90" x2="450" y2="70"
      stroke="#d1d5db" strokeWidth="1" strokeDasharray="4 3"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 1 }}
    />
    <motion.line
      x1="380" y1="110" x2="450" y2="130"
      stroke="#d1d5db" strokeWidth="1" strokeDasharray="4 3"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 1.1 }}
    />

    <motion.circle
      cx="415" cy="80" r="2.5" fill="#10b981"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0], x: [0, 15, 30] }}
      transition={{ duration: 1.5, delay: 2, repeat: Infinity, repeatDelay: 1.5 }}
    />
    <motion.circle
      cx="415" cy="120" r="2.5" fill="#9945FF"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0], x: [0, 15, 30] }}
      transition={{ duration: 1.5, delay: 2.3, repeat: Infinity, repeatDelay: 1.5 }}
    />
  </motion.svg>
);

const SupportedChainsSection = () => {
  return (
    <section className="w-full py-24 sm:py-32 lg:py-40 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF5550] font-medium tracking-widest text-xs uppercase mb-4 block"
          >
            Payment Rails
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight"
          >
            Two Chains. One Control Plane.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed"
          >
            Unified spending governance across Tempo and Solana. Manage budgets, audit transactions, and control fees from a single interface.
          </motion.p>
        </div>

        <div className="mb-12 sm:mb-16 overflow-x-auto">
          <div className="min-w-[500px]">
            <PaymentRailsSVG />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 max-w-3xl mx-auto">
          {rails.map((rail, i) => (
            <motion.div
              key={rail.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`${rail.bgColor} border ${rail.borderColor} rounded-2xl p-6 sm:p-8 text-center hover:scale-[1.02] transition-transform duration-300`}
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <img src={rail.logo} alt={rail.name} className={rail.logoClass} />
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">{rail.name}</h3>
              </div>
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className={`w-2 h-2 rounded-full ${rail.dotColor}`} />
                <span className={`text-xs font-mono uppercase tracking-widest ${rail.color}`}>{rail.status}</span>
              </div>
              <p className="text-gray-500 text-sm font-light leading-relaxed">{rail.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center text-sm text-gray-400 mt-8 sm:mt-10"
        >
          Additional payment rails under evaluation. Protocol-level extensibility by design.
        </motion.p>
      </div>
    </section>
  );
};

export default SupportedChainsSection;
