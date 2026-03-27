import { motion } from 'motion/react';
import { Send, ShieldAlert, CheckCircle, RotateCcw, ServerCog } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Send,
    title: 'Agent Sends Request',
    description: 'Your AI agent dispatches a request to an endpoint protected by GateForge. The agent carries a budget allocation and API key issued through the control plane.',
    code: 'POST /api/weather → { city: "Tokyo" }',
  },
  {
    number: '02',
    icon: ShieldAlert,
    title: '402 Payment Required',
    description: 'The API responds with a payment challenge specifying the cost, accepted currency, and settlement destination.',
    code: '402 ← WWW-Authenticate: Tempo amount=1000, currency=USDC',
  },
  {
    number: '03',
    icon: CheckCircle,
    title: 'Budget Check & Fee Sponsorship',
    description: 'GateForge validates the agent\'s remaining budget. On approval, it co-signs the transaction as fee payer, broadcasts it, and writes to the audit trail.',
    code: '✓ Budget: $4.20 remaining → co-sign → broadcast → log',
  },
  {
    number: '04',
    icon: RotateCcw,
    title: 'Retry with Payment Proof',
    description: 'The agent retries the original request, now attaching the verified payment credential as proof of settlement.',
    code: 'POST /api/weather + Authorization: Tempo credential=0xabc...',
  },
  {
    number: '05',
    icon: ServerCog,
    title: 'Response Delivered',
    description: 'The server confirms the on-chain payment and serves the requested resource. The complete transaction appears in the GateForge audit trail.',
    code: '200 ← { weather: "Sunny, 24°C in Tokyo" }',
  },
];

const STEP_HEIGHT = 120;
const NODE_R = 7;
const LINE_X = 28;

const StepConnectorSVG = ({ stepCount }: { stepCount: number }) => {
  const totalHeight = (stepCount - 1) * STEP_HEIGHT;

  return (
    <svg
      className="hidden md:block absolute left-0 top-0 pointer-events-none"
      width="57"
      height={totalHeight + 56}
      style={{ overflow: 'visible' }}
    >
      {Array.from({ length: stepCount - 1 }, (_, i) => (
        <motion.line
          key={`line-${i}`}
          x1={LINE_X}
          y1={28 + i * STEP_HEIGHT}
          x2={LINE_X}
          y2={28 + (i + 1) * STEP_HEIGHT}
          stroke="#FF5550"
          strokeWidth="1.5"
          strokeOpacity="0.25"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 + i * 0.4, ease: 'easeOut' }}
        />
      ))}

      {Array.from({ length: stepCount - 1 }, (_, i) => (
        <motion.circle
          key={`dot-${i}`}
          cx={LINE_X}
          r={3}
          fill="#FF5550"
          initial={{ cy: 28 + i * STEP_HEIGHT, opacity: 0 }}
          whileInView={{
            cy: 28 + (i + 1) * STEP_HEIGHT,
            opacity: [0, 1, 1, 0],
          }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 + i * 0.4, ease: 'easeOut' }}
        />
      ))}

      {Array.from({ length: stepCount }, (_, i) => (
        <g key={`node-${i}`}>
          <motion.circle
            cx={LINE_X}
            cy={28 + i * STEP_HEIGHT}
            r={NODE_R}
            fill="white"
            stroke="#FF5550"
            strokeWidth="1.5"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 + i * 0.4, type: 'spring', stiffness: 300 }}
          />
          <motion.circle
            cx={LINE_X}
            cy={28 + i * STEP_HEIGHT}
            r={NODE_R + 4}
            fill="none"
            stroke="#FF5550"
            strokeWidth="1"
            strokeOpacity="0"
            initial={{ scale: 0.8, strokeOpacity: 0 }}
            whileInView={{ scale: [0.8, 1.3, 1], strokeOpacity: [0, 0.4, 0] }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 + i * 0.4 }}
          />
          <motion.circle
            cx={LINE_X}
            cy={28 + i * STEP_HEIGHT}
            r={3}
            fill="#FF5550"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.5 + i * 0.4 }}
          />
        </g>
      ))}
    </svg>
  );
};

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="w-full py-32 sm:py-40 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-20 sm:mb-24">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF5550] font-medium tracking-widest text-xs uppercase mb-4 block"
          >
            The Flow
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 tracking-tight"
          >
            How Payments Are Controlled
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-lg max-w-2xl mx-auto font-light leading-relaxed"
          >
            Every agent payment flows through GateForge. Budget verification, fee sponsorship, and audit logging happen automatically at each step.
          </motion.p>
        </div>

        <div className="relative">
          <StepConnectorSVG stepCount={steps.length} />

          <div className="space-y-8">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative flex gap-6 md:gap-8"
                >
                  <div className="relative shrink-0">
                    <motion.div
                      className="w-14 h-14 rounded-2xl bg-[#FF5550]/[0.06] border border-[#FF5550]/15 flex items-center justify-center group-hover:bg-[#FF5550]/[0.14] group-hover:border-[#FF5550]/30 transition-all duration-500 z-10 relative"
                      whileInView={{ scale: [0.8, 1.05, 1] }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                    >
                      <Icon className="w-6 h-6 text-[#FF5550]" />
                    </motion.div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border border-[#FF5550]/30 flex items-center justify-center z-20 shadow-sm">
                      <span className="text-[9px] font-bold text-[#FF5550]">{step.number}</span>
                    </div>
                  </div>

                  <div className="flex-1 pb-4">
                    <h3 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-3 tracking-tight">{step.title}</h3>
                    <p className="text-gray-500 font-light leading-relaxed text-sm sm:text-base mb-4">{step.description}</p>
                    <motion.div
                      className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 font-mono text-xs text-[#FF5550]/80 overflow-x-auto"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.12 }}
                    >
                      {step.code}
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
