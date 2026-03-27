import { motion } from 'motion/react';
import { Wallet, OctagonX, FileSearch, HandCoins, Globe, Cpu } from 'lucide-react';
import { useMemo, memo } from 'react';

const GridLines = memo(() => {
  const lines = useMemo(() => Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: (i / 20) * 100,
  })), []);

  return (
    <div className="absolute inset-0 overflow-hidden opacity-[0.03] pointer-events-none">
      {lines.map((line) => (
        <div
          key={line.id}
          className="absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#FF5550] to-transparent"
          style={{ left: `${line.x}%` }}
        />
      ))}
    </div>
  );
});

const BudgetGaugeSVG = () => (
  <motion.svg viewBox="0 0 80 50" className="w-12 h-8 sm:w-16 sm:h-10 absolute bottom-6 right-6 opacity-20 pointer-events-none">
    <motion.path
      d="M10 40 A30 30 0 0 1 70 40"
      fill="none" stroke="#FF5550" strokeWidth="3" strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 0.7 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
    />
    <motion.path
      d="M10 40 A30 30 0 0 1 70 40"
      fill="none" stroke="#FF5550" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.15"
    />
    <motion.circle
      cx="55" cy="18" r="2.5" fill="#FF5550"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 1.5 }}
    />
  </motion.svg>
);

const AuditLinesSVG = () => (
  <motion.svg viewBox="0 0 80 50" className="w-12 h-8 sm:w-16 sm:h-10 absolute bottom-6 right-6 opacity-20 pointer-events-none">
    {[0, 1, 2, 3].map((i) => (
      <motion.rect
        key={i}
        x="5" y={5 + i * 12} width={60 - i * 8} height="4" rx="2"
        fill="#FF5550" fillOpacity={0.4 - i * 0.08}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
        style={{ transformOrigin: 'left' }}
      />
    ))}
  </motion.svg>
);

const StopShieldSVG = () => (
  <motion.svg viewBox="0 0 80 50" className="w-12 h-8 sm:w-16 sm:h-10 absolute bottom-6 right-6 opacity-20 pointer-events-none">
    <motion.path
      d="M40 5 L65 15 L65 32 Q65 45 40 48 Q15 45 15 32 L15 15 Z"
      fill="none" stroke="#FF5550" strokeWidth="2" strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, delay: 0.3 }}
    />
    <motion.line
      x1="30" y1="20" x2="50" y2="36" stroke="#FF5550" strokeWidth="2.5" strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 1.2 }}
    />
    <motion.line
      x1="50" y1="20" x2="30" y2="36" stroke="#FF5550" strokeWidth="2.5" strokeLinecap="round"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 1.4 }}
    />
  </motion.svg>
);

const CoSignFlowSVG = () => (
  <motion.svg viewBox="0 0 80 50" className="w-12 h-8 sm:w-16 sm:h-10 absolute bottom-6 right-6 opacity-20 pointer-events-none">
    <motion.circle cx="15" cy="25" r="8" fill="none" stroke="#FF5550" strokeWidth="1.5"
      initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.3 }}
    />
    <motion.circle cx="65" cy="25" r="8" fill="none" stroke="#FF5550" strokeWidth="1.5"
      initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.5 }}
    />
    <motion.line x1="23" y1="25" x2="57" y2="25" stroke="#FF5550" strokeWidth="1" strokeDasharray="4 3"
      initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.7 }}
    />
    <motion.circle cx="40" cy="25" r="3" fill="#FF5550" fillOpacity="0.5"
      initial={{ scale: 0 }} whileInView={{ scale: [0, 1.5, 1] }} viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 1 }}
    />
  </motion.svg>
);

const ChainLinkSVG = () => (
  <motion.svg viewBox="0 0 80 50" className="w-12 h-8 sm:w-16 sm:h-10 absolute bottom-6 right-6 opacity-20 pointer-events-none">
    <motion.circle cx="25" cy="20" r="10" fill="none" stroke="#10b981" strokeWidth="1.5"
      initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.3 }}
    />
    <motion.circle cx="55" cy="30" r="10" fill="none" stroke="#9945FF" strokeWidth="1.5"
      initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }}
      transition={{ duration: 0.4, delay: 0.5 }}
    />
    <motion.line x1="33" y1="25" x2="47" y2="25" stroke="#FF5550" strokeWidth="1.5" strokeDasharray="3 3"
      initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.7 }}
    />
  </motion.svg>
);

const RequestFlowSVG = () => (
  <motion.svg viewBox="0 0 80 50" className="w-12 h-8 sm:w-16 sm:h-10 absolute bottom-6 right-6 opacity-20 pointer-events-none">
    {[0, 1, 2].map((i) => (
      <motion.rect
        key={i}
        x={5 + i * 26} y="15" width="20" height="20" rx="4"
        fill="none" stroke="#FF5550" strokeWidth="1" strokeOpacity={0.5 + i * 0.15}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.3 + i * 0.2 }}
      />
    ))}
    {[0, 1].map((i) => (
      <motion.line
        key={i}
        x1={25 + i * 26} y1="25" x2={31 + i * 26} y2="25"
        stroke="#FF5550" strokeWidth="1" strokeOpacity="0.4"
        initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }}
        transition={{ duration: 0.3, delay: 0.7 + i * 0.2 }}
      />
    ))}
    <motion.polygon points="31,23 35,25 31,27" fill="#FF5550" fillOpacity="0.4"
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      transition={{ delay: 1 }}
    />
    <motion.polygon points="57,23 61,25 57,27" fill="#FF5550" fillOpacity="0.4"
      initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
      transition={{ delay: 1.2 }}
    />
  </motion.svg>
);

const features = [
  {
    icon: Wallet,
    title: 'Per-Agent Budgets',
    description: 'Assign explicit spending caps to each agent or session. Know precisely how much every agent is authorized to spend before it halts.',
    stat: '$0.00',
    statLabel: 'Overrun Risk',
    span: 'lg:col-span-7',
    accent: true,
    svg: 'gauge',
  },
  {
    icon: OctagonX,
    title: 'Auto-Stop',
    description: 'Agents are terminated automatically when their allocated budget is exhausted. No surprise invoices, no runaway expenditure.',
    stat: '0',
    statLabel: 'Surprise Bills',
    span: 'lg:col-span-5',
    accent: false,
    comingSoon: true,
    svg: 'stop',
  },
  {
    icon: FileSearch,
    title: 'Audit Trail',
    description: 'A comprehensive ledger of every transaction, capturing which agent initiated it, the exact amount, timestamp, and which chain processed it.',
    stat: '100%',
    statLabel: 'Visibility',
    span: 'lg:col-span-5',
    accent: false,
    comingSoon: true,
    svg: 'audit',
  },
  {
    icon: HandCoins,
    title: 'Fee Sponsorship',
    description: 'Co-sign transactions as fee payer so your agents never need to hold gas tokens. They operate with stablecoins only.',
    stat: '0',
    statLabel: 'Gas Needed',
    span: 'lg:col-span-7',
    accent: true,
    svg: 'cosign',
  },
  {
    icon: Globe,
    title: 'Multi-Chain',
    description: 'Supports Tempo and Solana as payment rails. Unified spending oversight regardless of which blockchain your agents transact on.',
    stat: '2',
    statLabel: 'Chains',
    span: 'lg:col-span-7',
    accent: false,
    svg: 'chain',
  },
  {
    icon: Cpu,
    title: 'API Proxy',
    description: 'Route OpenAI, Anthropic, and other model API calls through GateForge. Pay-per-call billing with integrated spending controls.',
    stat: 'PPR',
    statLabel: 'Pay Per Request',
    span: 'lg:col-span-5',
    accent: true,
    comingSoon: true,
    svg: 'request',
  },
];

const PrecisionSection = () => {
  return (
    <section id="features" className="w-full py-24 sm:py-32 lg:py-40 px-4 sm:px-6 relative z-10">
      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-12 sm:mb-16 lg:mb-20 gap-4 sm:gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#FF5550] font-medium tracking-widest text-xs uppercase mb-4 block"
            >
              Core Capabilities
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-[1.05]"
            >
              Engineered for
              <br />
              Control
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-base sm:text-lg max-w-md font-light leading-relaxed lg:text-right"
          >
            Six integrated primitives that work together to give you full authority over how your AI agents handle payments.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-5">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className={`${feature.span} group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gray-50 border border-gray-200 p-6 sm:p-8 lg:p-10 flex flex-col justify-between min-h-[240px] sm:min-h-[280px] lg:min-h-[320px] hover:border-[#FF5550]/30 hover:bg-[#FF5550]/[0.02] transition-all duration-500`}
              >
                {feature.accent && <GridLines />}
                {feature.svg === 'gauge' && <BudgetGaugeSVG />}
                {feature.svg === 'stop' && <StopShieldSVG />}
                {feature.svg === 'audit' && <AuditLinesSVG />}
                {feature.svg === 'cosign' && <CoSignFlowSVG />}
                {feature.svg === 'chain' && <ChainLinkSVG />}
                {feature.svg === 'request' && <RequestFlowSVG />}

                <div className="flex items-start justify-between mb-auto relative z-10">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-[#FF5550]/[0.08] border border-[#FF5550]/15 flex items-center justify-center group-hover:bg-[#FF5550]/[0.14] group-hover:border-[#FF5550]/30 transition-all duration-500">
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#FF5550]" />
                  </div>
                  <div className="text-right flex flex-col items-end gap-1">
                    {'comingSoon' in feature && feature.comingSoon && (
                      <span className="text-[8px] sm:text-[9px] uppercase tracking-widest font-semibold text-[#FF5550]/70 bg-[#FF5550]/10 px-2 py-0.5 rounded-full">Soon</span>
                    )}
                    <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight">{feature.stat}</div>
                    <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium">{feature.statLabel}</div>
                  </div>
                </div>

                <div className="mt-6 sm:mt-8 relative z-10">
                  <h3 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 mb-2 sm:mb-3 tracking-tight">{feature.title}</h3>
                  <p className="text-gray-500 font-light leading-relaxed text-sm">{feature.description}</p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#FF5550]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PrecisionSection;
