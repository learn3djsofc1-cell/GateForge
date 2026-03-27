import { motion } from 'motion/react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
const withoutItems = [
  'No spending limits, agents can drain wallets',
  'No visibility into per-agent costs',
  'Every agent needs gas tokens funded manually',
  'No audit trail when things go wrong',
];

const withItems = [
  'Per-agent budgets with automatic stop controls',
  'Full audit trail with every payment logged',
  'Gas fees sponsored, agents only need stablecoins',
  'Multi-chain: Tempo + Solana from one control plane',
];

const chaosSeeds = [
  { cx: 35, cy: 18, dx: 8, dy: -6 },
  { cx: 62, cy: 42, dx: -10, dy: 5 },
  { cx: 48, cy: 28, dx: 5, dy: -8 },
  { cx: 25, cy: 38, dx: -7, dy: 4 },
  { cx: 72, cy: 15, dx: 9, dy: 7 },
];

const ChaosSVG = () => (
  <motion.svg viewBox="0 0 100 60" className="w-20 h-12 mx-auto mb-4 opacity-40">
    {chaosSeeds.map((seed, i) => (
      <motion.circle
        key={i}
        cx={seed.cx}
        cy={seed.cy}
        r="4"
        fill="none"
        stroke="#ef4444"
        strokeWidth="1.5"
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{
          scale: [0, 1.5, 0.8],
          opacity: [0, 0.7, 0.3],
          x: [0, seed.dx],
          y: [0, seed.dy],
        }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.3 + i * 0.15, repeat: 0 }}
      />
    ))}
    <motion.path
      d="M10 50 L30 20 L50 40 L70 15 L90 45"
      fill="none" stroke="#ef4444" strokeWidth="1" strokeOpacity="0.4"
      strokeDasharray="3 3"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.5, delay: 0.5 }}
    />
  </motion.svg>
);

const OrderSVG = () => (
  <motion.svg viewBox="0 0 100 60" className="w-20 h-12 mx-auto mb-4 opacity-40">
    {[0, 1, 2].map((i) => (
      <motion.circle
        key={i}
        cx={25 + i * 25}
        cy="30"
        r="6"
        fill="none"
        stroke="#10b981"
        strokeWidth="1.5"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 + i * 0.2 }}
      />
    ))}
    {[0, 1].map((i) => (
      <motion.line
        key={i}
        x1={31 + i * 25} y1="30"
        x2={44 + i * 25} y2="30"
        stroke="#10b981" strokeWidth="1" strokeOpacity="0.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.6 + i * 0.2 }}
      />
    ))}
    <motion.path
      d="M40 20 L50 26 L60 20"
      fill="none" stroke="#10b981" strokeWidth="1" strokeOpacity="0.3"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 1 }}
    />
  </motion.svg>
);

const ComparisonSection = () => {
  return (
    <section className="w-full py-24 sm:py-32 lg:py-40 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF5550] font-medium tracking-widest text-xs uppercase mb-4 block"
          >
            The Problem
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight"
          >
            Agents Should Not Spend Without Limits
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed"
          >
            Autonomous agents can execute payments independently. Without proper controls, developers face unexpected costs, drained wallets, and zero accountability.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-red-50 border border-red-200/60 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10"
          >
            <ChaosSVG />
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-red-100 border border-red-200 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
              <h3 className="text-lg font-semibold text-red-600">Without GateForge</h3>
            </div>
            <div className="space-y-4">
              {withoutItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                  <p className="text-gray-600 font-light text-sm leading-relaxed">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-emerald-50 border border-emerald-200/60 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-10"
          >
            <OrderSVG />
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
              </div>
              <h3 className="text-lg font-semibold text-emerald-600">With GateForge</h3>
            </div>
            <div className="space-y-4">
              {withItems.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-3"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                  <p className="text-gray-600 font-light text-sm leading-relaxed">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ComparisonSection;
