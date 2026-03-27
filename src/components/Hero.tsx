import { motion } from 'motion/react';
import { ArrowRight, Bot, Receipt, DollarSign } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useRef } from 'react';
import Navbar from './Navbar';
import { useAnimatedStats, formatStat } from './useAnimatedStats';

const ShieldSVG = () => (
  <motion.svg
    viewBox="0 0 200 220"
    className="w-full h-full"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 1.2, delay: 0.5 }}
  >
    <defs>
      <linearGradient id="shield-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FF5550" stopOpacity="0.15" />
        <stop offset="100%" stopColor="#FF5550" stopOpacity="0.03" />
      </linearGradient>
      <linearGradient id="circuit-grad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#FF5550" stopOpacity="0" />
        <stop offset="50%" stopColor="#FF5550" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#FF5550" stopOpacity="0" />
      </linearGradient>
    </defs>
    <motion.path
      d="M100 10 L180 50 L180 120 Q180 180 100 210 Q20 180 20 120 L20 50 Z"
      fill="url(#shield-grad)"
      stroke="#FF5550"
      strokeWidth="1.5"
      initial={{ pathLength: 0, opacity: 0 }}
      animate={{ pathLength: 1, opacity: 1 }}
      transition={{ duration: 2, ease: "easeInOut", delay: 0.3 }}
    />
    <motion.path
      d="M70 110 L90 130 L135 85"
      fill="none"
      stroke="#FF5550"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 0.8, delay: 1.8 }}
    />
    <motion.rect
      x="60" y="55" width="80" height="10" rx="5"
      fill="#FF5550"
      fillOpacity="0.1"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.6, delay: 1 }}
    />
    <motion.rect
      x="75" y="155" width="50" height="6" rx="3"
      fill="#FF5550"
      fillOpacity="0.12"
      initial={{ scaleX: 0 }}
      animate={{ scaleX: 1 }}
      transition={{ duration: 0.6, delay: 1.2 }}
    />
    {[
      { cx: 45, cy: 70, delay: 1.4 },
      { cx: 155, cy: 70, delay: 1.6 },
      { cx: 100, cy: 180, delay: 2.2 },
      { cx: 40, cy: 130, delay: 1.8 },
      { cx: 160, cy: 130, delay: 2.0 },
    ].map((dot, i) => (
      <motion.circle
        key={i}
        cx={dot.cx} cy={dot.cy} r="3"
        fill="#FF5550"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.5, 1], opacity: [0, 0.8, 0.5] }}
        transition={{ duration: 0.6, delay: dot.delay }}
      />
    ))}
    <motion.line
      x1="45" y1="70" x2="155" y2="70"
      stroke="#FF5550" strokeWidth="0.5" strokeOpacity="0.2"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1, delay: 2.4 }}
    />
    <motion.line
      x1="40" y1="130" x2="160" y2="130"
      stroke="#FF5550" strokeWidth="0.5" strokeOpacity="0.2"
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={{ duration: 1, delay: 2.6 }}
    />
  </motion.svg>
);

const HeroStats = () => {
  const stats = useAnimatedStats();
  const items = [
    { icon: Bot, label: 'Active Agents', value: formatStat('agents', stats.agents) },
    { icon: Receipt, label: 'Settlements', value: formatStat('settlements', stats.settlements) },
    { icon: DollarSign, label: 'Volume (USD)', value: formatStat('volume', stats.volume) },
  ];
  return (
    <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-6 sm:gap-12 lg:gap-16">
      {items.map((stat) => (
        <div key={stat.label} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FF5550]/[0.06] border border-[#FF5550]/10 flex items-center justify-center">
            <stat.icon className="w-4 h-4 text-[#FF5550]" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-gray-900 leading-none tabular-nums">{stat.value}</span>
            <span className="text-[10px] text-gray-400 uppercase tracking-widest">{stat.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

const Hero = () => {
  const ref = useRef(null);

  return (
    <div ref={ref} className="relative w-full min-h-screen overflow-hidden flex flex-col">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(255,85,80,0.06),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_80%)] pointer-events-none" />

      <Navbar />

      <main className="flex-grow flex flex-col items-center justify-center relative max-w-7xl mx-auto w-full px-6 pt-36 sm:pt-40 lg:pt-44 pb-16 z-10">

        <div className="absolute top-24 right-0 w-[300px] h-[400px] pointer-events-none z-0 opacity-30 lg:opacity-50 hidden lg:block">
          <ShieldSVG />
        </div>

        <div className="w-full max-w-4xl z-20 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gray-100 border border-gray-200 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-[#FF5550] animate-pulse" />
            <span className="text-xs font-medium text-gray-500 uppercase tracking-widest">Built on Machine Payments Protocol</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-gray-900 leading-[1.02] tracking-tight mb-8"
          >
            Spending Guardrails
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5550] to-[#FF5550]/60">
              for AI Agents
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-gray-500 text-lg sm:text-xl max-w-2xl leading-relaxed mb-12 font-light"
          >
            Per-agent budgets, automatic stop controls, and complete audit trails. Manage what your autonomous agents spend across Tempo and Solana.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link to="/app" className="px-8 py-4 bg-[#FF5550] text-white rounded-full font-semibold text-sm flex items-center gap-2.5 hover:bg-[#e04a46] transition-all duration-300 shadow-[0_0_30px_rgba(255,85,80,0.2)] hover:shadow-[0_0_40px_rgba(255,85,80,0.35)]">
              Open Playground
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/docs" className="px-8 py-4 bg-gray-100 border border-gray-200 text-gray-700 rounded-full font-semibold text-sm hover:bg-gray-200 hover:border-gray-300 transition-all duration-300">
              Documentation
            </Link>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="z-20 mt-16 sm:mt-20 px-6"
        >
          <HeroStats />
        </motion.div>

      </main>
    </div>
  );
};

export default Hero;
