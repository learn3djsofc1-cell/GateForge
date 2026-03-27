import { motion } from 'motion/react';
import { Bot, Receipt, ShieldCheck, Activity } from 'lucide-react';
import { useAnimatedStats, formatStat } from './useAnimatedStats';

const audiences = [
  'AI agent developers who need predictable spending controls across autonomous systems.',
  'Protocol teams deploying service-to-service micropayment infrastructure.',
  'Enterprises running multi-agent fleets that require complete audit visibility.',
  'Startups routing AI model API calls through pay-per-request billing layers.',
];

const CaseStudySection = () => {
  const stats = useAnimatedStats();

  const statItems = [
    { icon: Bot, label: 'Active Agents', color: 'text-[#FF5550]', value: formatStat('agents', stats.agents) },
    { icon: Receipt, label: 'Settlements', color: 'text-[#FF5550]', value: formatStat('settlements', stats.settlements) },
    { icon: ShieldCheck, label: 'Uptime SLA', color: 'text-emerald-500', value: '99.9%' },
    { icon: Activity, label: 'Total Volume', color: 'text-emerald-500', value: formatStat('volume', stats.volume) },
  ];

  return (
    <section className="py-24 sm:py-32 lg:py-40 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF5550] font-medium tracking-widest text-xs uppercase mb-4 block"
          >
            Platform Metrics
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight"
          >
            Built for Production
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 mb-12 sm:mb-16">
          {statItems.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-gray-50 border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 text-center hover:border-[#FF5550]/30 transition-all duration-500"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-[#FF5550]/[0.06] border border-[#FF5550]/10 flex items-center justify-center mx-auto mb-3 sm:mb-4">
                  <Icon className={`w-4 h-4 sm:w-5 sm:h-5 ${stat.color}`} />
                </div>
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 tracking-tight mb-1 tabular-nums">
                  {stat.value}
                </div>
                <div className="text-[9px] sm:text-[10px] lg:text-xs text-gray-400 uppercase tracking-wider font-medium">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6"
        >
          <div className="bg-gray-50 border border-gray-200 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-900 mb-6 sm:mb-8 tracking-tight">Who It's For</h3>
            <div className="space-y-4 sm:space-y-5">
              {audiences.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                  className="flex items-start gap-3 sm:gap-4"
                >
                  <div className="w-6 h-6 rounded-full bg-[#FF5550]/10 border border-[#FF5550]/20 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-[10px] font-bold text-[#FF5550]">{i + 1}</span>
                  </div>
                  <p className="text-gray-500 font-light leading-relaxed text-sm sm:text-base">{item}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 flex flex-col">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-semibold text-gray-900 mb-4 tracking-tight">Spending Control</h3>
            <p className="text-sm text-gray-400 mb-6 sm:mb-8">Platform Comparison</p>

            <div className="flex-1 flex items-end justify-center gap-8 sm:gap-12 lg:gap-20 min-h-[200px] sm:min-h-[250px] pb-4">
              <div className="flex flex-col items-center gap-3 sm:gap-4 w-20 sm:w-24">
                <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-gray-400">No Gate</span>
                <div className="w-full h-[60px] bg-gray-200 rounded-lg" />
              </div>
              <div className="flex flex-col items-center gap-3 sm:gap-4 w-20 sm:w-24">
                <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-[#FF5550]">GateForge</span>
                <motion.div
                  initial={{ height: 0 }}
                  whileInView={{ height: 200 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
                  className="w-full bg-gradient-to-b from-[#FF5550]/60 to-[#FF5550] rounded-xl relative shadow-[0_0_40px_-10px_rgba(255,85,80,0.25)]"
                >
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-white/40 rounded-t-xl" />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CaseStudySection;
