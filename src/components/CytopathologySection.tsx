import { motion } from 'motion/react';
import { useAnimatedStats, formatStat } from './useAnimatedStats';

const AnimatedProgressBar = ({ width, delay, color }: { width: number; delay: number; color: string }) => (
  <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
    <motion.div
      className="h-full rounded-full"
      style={{ backgroundColor: color }}
      initial={{ width: '0%' }}
      whileInView={{ width: `${width}%` }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, delay, ease: [0.22, 1, 0.36, 1] }}
    />
  </div>
);

const DataStreamLine = ({ delay }: { delay: number }) => (
  <motion.div
    className="h-px bg-gradient-to-r from-transparent via-[#FF5550]/30 to-transparent"
    initial={{ scaleX: 0, opacity: 0 }}
    whileInView={{ scaleX: 1, opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 1.5, delay, ease: 'easeInOut' }}
    style={{ transformOrigin: 'left' }}
  />
);

const DashboardSVG = () => (
  <motion.svg
    viewBox="0 0 300 120"
    className="w-full max-w-xs absolute -top-6 -right-6 opacity-15 pointer-events-none hidden lg:block"
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 0.15 }}
    viewport={{ once: true }}
    transition={{ duration: 1.5, delay: 0.5 }}
  >
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
      const h = Math.max(10, 20 + Math.sin(i * 0.8) * 50);
      return (
      <motion.rect
        key={i}
        x={10 + i * 36} y={100 - h}
        width="24" height={h}
        rx="4" fill="#FF5550" fillOpacity={0.3 + i * 0.05}
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.8 + i * 0.1 }}
        style={{ transformOrigin: 'bottom' }}
      />
      );
    })}
    <motion.line
      x1="10" y1="105" x2="290" y2="105"
      stroke="#FF5550" strokeWidth="0.5" strokeOpacity="0.3"
    />
  </motion.svg>
);

const CytopathologyStats = () => {
  const stats = useAnimatedStats();
  const statItems = [
    { label: 'Agents Managed', color: 'text-gray-900', value: formatStat('agents', stats.agents), progress: 66, progressColor: '#6b7280' },
    { label: 'Total Volume', color: 'text-[#FF5550]', value: formatStat('volume', stats.volume), progress: 82, progressColor: '#FF5550' },
    { label: 'Settlements', color: 'text-gray-900', value: formatStat('settlements', stats.settlements), progress: 94, progressColor: '#10b981' },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
      {statItems.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
          className="bg-gray-50 border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 text-center hover:border-[#FF5550]/30 transition-all duration-500"
        >
          <div className={`text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 tracking-tight tabular-nums ${stat.color}`}>
            {stat.value}
          </div>
          <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-gray-400 font-medium mb-3">{stat.label}</div>
          <AnimatedProgressBar width={stat.progress} delay={0.5 + i * 0.15} color={stat.progressColor} />
        </motion.div>
      ))}
    </div>
  );
};

const ControlPlaneSection = () => {
  return (
    <section className="w-full relative overflow-hidden flex items-center py-24 sm:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(255,85,80,0.04),transparent_70%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[#FF5550] font-medium tracking-widest text-xs uppercase mb-5 block"
            >
              Control Plane
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight leading-[1.05]"
            >
              One Interface,
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5550] to-[#FF5550]/50">Total Oversight</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-500 text-base sm:text-lg max-w-lg font-light leading-relaxed mb-8 sm:mb-10"
            >
              Set up agent budgets, monitor live spending, and review audit logs from a single dashboard. Every transaction is captured in real time.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex items-center gap-3"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FF5550] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FF5550]"></span>
              </span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
                Payment Control Layer Active
              </span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <DashboardSVG />
            <CytopathologyStats />

            <div className="mt-3 space-y-1">
              <DataStreamLine delay={0.8} />
              <DataStreamLine delay={1.2} />
              <DataStreamLine delay={1.6} />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="mt-4 bg-gray-50 border border-gray-200 rounded-xl sm:rounded-2xl p-4 sm:p-6"
            >
              <div className="flex flex-col gap-3 text-[11px] font-mono text-gray-500">
                {[
                  { key: 'BUDGET_CHECK', status: 'PASSED', statusColor: 'text-emerald-600' },
                  { key: 'FEE_SPONSOR', status: 'CO-SIGNED', statusColor: 'text-emerald-600' },
                  { key: 'AUDIT_LOG', status: 'RECORDING', statusColor: 'text-[#FF5550]' },
                ].map((item) => (
                  <div key={item.key} className="flex justify-between items-center">
                    <span>{item.key}</span>
                    <span className={`${item.statusColor} flex items-center gap-1.5`}>
                      <span className={`w-1 h-1 rounded-full ${item.statusColor === 'text-emerald-600' ? 'bg-emerald-500' : 'bg-[#FF5550]'}`} />
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ControlPlaneSection;
