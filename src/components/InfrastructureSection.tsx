import { motion } from 'motion/react';

const badges = [
  'PER-AGENT BUDGETS',
  'AUTO-STOP',
  'AUDIT TRAIL',
  'FEE SPONSORSHIP',
  'MULTI-CHAIN',
];

const ArchitectureSVG = () => (
  <motion.svg
    viewBox="0 0 800 350"
    className="w-full"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1 }}
  >
    <defs>
      <linearGradient id="flow-grad-1" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FF5550" stopOpacity="0" />
        <stop offset="50%" stopColor="#FF5550" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#FF5550" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="flow-grad-2" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FF5550" stopOpacity="0" />
        <stop offset="50%" stopColor="#10b981" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
      </linearGradient>
    </defs>

    <motion.rect
      x="50" y="130" width="180" height="90" rx="12"
      fill="none" stroke="#d1d5db" strokeWidth="1.5"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2 }}
    />
    <text x="140" y="170" textAnchor="middle" fill="#374151" fontSize="13" fontFamily="Chakra Petch" fontWeight="500">Your AI Agents</text>
    <text x="140" y="195" textAnchor="middle" fill="#9ca3af" fontSize="9" fontFamily="Chakra Petch">Trading / Research / Ops</text>

    <motion.line
      x1="230" y1="175" x2="290" y2="175"
      stroke="#d1d5db" strokeWidth="1.5" strokeDasharray="5 4"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.6 }}
    />
    <motion.polygon
      points="288,170 298,175 288,180"
      fill="#d1d5db"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 1 }}
    />

    <motion.circle
      cx="260" cy="175" r="3" fill="#FF5550"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0], x: [0, 30, 60] }}
      transition={{ duration: 2, delay: 1.5, repeat: Infinity, repeatDelay: 1 }}
    />

    <motion.rect
      x="300" y="100" width="200" height="150" rx="16"
      fill="rgba(255,85,80,0.04)" stroke="#FF5550" strokeWidth="2"
      initial={{ scale: 0.9, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.4 }}
    />
    <text x="400" y="140" textAnchor="middle" fill="#FF5550" fontSize="15" fontFamily="Chakra Petch" fontWeight="700">GATEFORGE</text>
    <text x="400" y="165" textAnchor="middle" fill="#6b7280" fontSize="8.5" fontFamily="Chakra Petch">Budgets / Auto-stop / Audit</text>
    <text x="400" y="180" textAnchor="middle" fill="#6b7280" fontSize="8.5" fontFamily="Chakra Petch">Fee Payer / Multi-chain</text>

    <motion.rect
      x="330" y="195" width="140" height="35" rx="8"
      fill="rgba(255,85,80,0.06)" stroke="#FF5550" strokeWidth="0.8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.9 }}
    />
    <text x="400" y="217" textAnchor="middle" fill="#9ca3af" fontSize="9" fontFamily="Chakra Petch">MPP Protocol</text>

    <motion.line
      x1="500" y1="155" x2="570" y2="130"
      stroke="#d1d5db" strokeWidth="1.5" strokeDasharray="5 4"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 1.1 }}
    />
    <motion.line
      x1="500" y1="195" x2="570" y2="220"
      stroke="#d1d5db" strokeWidth="1.5" strokeDasharray="5 4"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 1.2 }}
    />

    <motion.circle
      cx="530" cy="145" r="3" fill="#10b981"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0], x: [0, 20, 40] }}
      transition={{ duration: 1.5, delay: 2, repeat: Infinity, repeatDelay: 1.5 }}
    />

    <motion.circle
      cx="530" cy="205" r="3" fill="#9945FF"
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 0], x: [0, 20, 40] }}
      transition={{ duration: 1.5, delay: 2.3, repeat: Infinity, repeatDelay: 1.5 }}
    />

    <motion.rect
      x="570" y="100" width="180" height="60" rx="10"
      fill="none" stroke="#10b981" strokeWidth="1.5"
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.8 }}
    />
    <image href="/tempo-logo.png" x="590" y="112" width="80" height="36" opacity="0.9" />
    <text x="700" y="137" textAnchor="middle" fill="#10b981" fontSize="11" fontFamily="Chakra Petch" fontWeight="500">Tempo</text>

    <motion.rect
      x="570" y="190" width="180" height="60" rx="10"
      fill="none" stroke="#9945FF" strokeWidth="1.5"
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 1 }}
    />
    <image href="/solana-logo.png" x="590" y="202" width="36" height="36" />
    <text x="660" y="225" textAnchor="middle" fill="#9945FF" fontSize="11" fontFamily="Chakra Petch" fontWeight="500">Solana</text>
  </motion.svg>
);

const InfrastructureSection = () => {
  return (
    <section className="w-full py-24 sm:py-32 lg:py-40 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#FF5550] font-medium tracking-widest text-xs uppercase mb-4 block"
            >
              Architecture
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05]"
            >
              Where GateForge
              <br />
              Sits
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-base sm:text-lg max-w-md font-light leading-relaxed lg:text-right"
          >
            GateForge operates as a middleware layer between your AI agents and on-chain payment infrastructure. Budget enforcement and audit logging happen before any transaction reaches the blockchain.
          </motion.p>
        </div>

        <div className="bg-gray-50 border border-gray-200 rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-10 overflow-x-auto">
          <div className="min-w-[600px]">
            <ArchitectureSVG />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-8 sm:mt-10 border-t border-gray-200 pt-6 sm:pt-8"
        >
          <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-3 sm:gap-x-8 md:gap-x-14">
            {badges.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-2"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF5550]" />
                <span className="text-[9px] sm:text-[10px] md:text-xs font-bold tracking-widest text-gray-500 uppercase font-mono whitespace-nowrap">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InfrastructureSection;
