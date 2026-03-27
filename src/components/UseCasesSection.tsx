import { motion } from 'motion/react';
import { Bot, Workflow, CreditCard, Server } from 'lucide-react';

const useCases = [
  {
    icon: Bot,
    title: 'Autonomous Trading Agents',
    description: 'Deploy trading agents with hard spending limits. Each agent operates within its budget. When the cap is reached, it stops automatically.',
    tag: 'Trading',
  },
  {
    icon: Workflow,
    title: 'Multi-Agent Orchestration',
    description: 'Run fleets of agents across different tasks. Allocate distinct budgets per agent and monitor aggregate spend from one control plane.',
    tag: 'Orchestration',
  },
  {
    icon: CreditCard,
    title: 'Pay-Per-Call APIs',
    description: 'Route model API calls through GateForge. Every request is metered, logged, and billed against the calling agent\'s allocated budget.',
    tag: 'APIs',
  },
  {
    icon: Server,
    title: 'Service-to-Service Payments',
    description: 'Enable microservices to pay each other for compute, data, or inference. Each service gets its own budget with complete audit visibility.',
    tag: 'Infrastructure',
  },
];

const UseCasesSection = () => {
  return (
    <section id="use-cases" className="w-full py-24 sm:py-32 lg:py-40 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF5550] font-medium tracking-widest text-xs uppercase mb-4 block"
          >
            Use Cases
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight"
          >
            Control Across Every Workflow
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed"
          >
            From autonomous trading to multi-agent orchestration, GateForge ensures every payment is authorized, logged, and within budget.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {useCases.map((useCase, index) => {
            const Icon = useCase.icon;
            return (
              <motion.div
                key={useCase.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gray-50 border border-gray-200 p-6 sm:p-8 lg:p-10 hover:border-[#FF5550]/30 hover:bg-[#FF5550]/[0.02] transition-all duration-500"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF5550]/[0.04] rounded-full blur-[60px] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                <div className="flex items-center gap-4 mb-8">
                  <motion.div
                    className="w-12 h-12 rounded-2xl bg-[#FF5550]/[0.08] border border-[#FF5550]/15 flex items-center justify-center group-hover:bg-[#FF5550]/[0.14] transition-colors duration-500"
                    whileHover={{ rotate: [0, -5, 5, 0], scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                  >
                    <Icon className="w-5 h-5 text-[#FF5550]" />
                  </motion.div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-gray-400 bg-gray-100 px-3 py-1.5 rounded-full border border-gray-200">{useCase.tag}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3 tracking-tight">{useCase.title}</h3>
                <p className="text-gray-500 font-light leading-relaxed text-sm sm:text-base">{useCase.description}</p>

                <div className="mt-6 flex items-center gap-2 text-[#FF5550]/60 group-hover:text-[#FF5550] transition-colors duration-300 text-xs font-medium">
                  <span>Learn more</span>
                  <svg className="w-3 h-3 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default UseCasesSection;
