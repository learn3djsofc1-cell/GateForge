import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'What is GateForge?',
    answer: 'GateForge is a payment control layer for autonomous AI agents. It allows developers to set per-agent spending budgets, enforce automatic stop controls when budgets are exhausted, and maintain a complete audit trail of every transaction, all from a single interface across Tempo and Solana chains.',
  },
  {
    question: 'How does GateForge prevent runaway agent spending?',
    answer: 'Every payment request from an agent passes through GateForge before reaching the blockchain. The system checks the agent\'s remaining budget, and if the transaction would exceed the cap, it\'s blocked. When a budget is fully consumed, the agent is halted automatically. No manual intervention required.',
  },
  {
    question: 'Which blockchains does GateForge support?',
    answer: 'GateForge currently supports Tempo and Solana as payment rails. Both chains are managed from a unified control plane, so you get consistent budget enforcement, fee sponsorship, and audit logging regardless of which chain your agents transact on.',
  },
  {
    question: 'What is fee sponsorship?',
    answer: 'Fee sponsorship means GateForge co-signs transactions as the fee payer, covering gas costs on behalf of your agents. This way, agents only need to hold stablecoins and never need native gas tokens in their wallets. This dramatically simplifies agent wallet management.',
  },
  {
    question: 'Can I route AI model API calls through GateForge?',
    answer: 'Yes. The API Proxy feature (coming soon) will let you route calls to OpenAI, Anthropic, and other providers through GateForge. Every API call is metered and billed against the calling agent\'s budget with full audit trail integration.',
  },
  {
    question: 'How does the audit trail work?',
    answer: 'Every payment that flows through GateForge is logged with the agent identifier, timestamp, amount, chain, and transaction hash. The audit trail is queryable through the dashboard and API, providing complete transparency into how your agents are spending.',
  },
  {
    question: 'What is the Machine Payments Protocol?',
    answer: 'The Machine Payments Protocol (MPP) is the underlying standard that GateForge is built on. It defines how machines authenticate, negotiate payment challenges (via HTTP 402), and settle transactions on-chain. GateForge extends MPP with budget enforcement and fee sponsorship.',
  },
  {
    question: 'Is GateForge free to use?',
    answer: 'Core features including budget management, auto-stop controls, and audit trails are available at no cost. Standard blockchain transaction fees apply on supported chains. Premium features like the API Proxy will have their own pricing when launched.',
  },
];

const FAQItem = ({ question, answer, isOpen, onToggle, index }: { question: string; answer: string; isOpen: boolean; onToggle: () => void; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="border-b border-gray-200 last:border-0"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-6 sm:py-7 text-left group"
      >
        <span className="text-base sm:text-lg font-medium text-gray-700 group-hover:text-gray-900 transition-colors pr-8 leading-snug">{question}</span>
        <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen ? 'border-[#FF5550]/30 bg-[#FF5550]/10' : 'border-gray-200 bg-gray-50'}`}>
          {isOpen ? (
            <Minus className="w-3.5 h-3.5 text-[#FF5550]" />
          ) : (
            <Plus className="w-3.5 h-3.5 text-gray-400" />
          )}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="text-gray-500 font-light leading-relaxed pb-7 text-sm sm:text-base pr-12">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full py-24 sm:py-32 lg:py-40 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-14 sm:mb-20 lg:mb-0 lg:float-left lg:w-[33%] lg:sticky lg:top-32 lg:pr-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[#FF5550] font-medium tracking-widest text-xs uppercase mb-4 block"
          >
            FAQ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 tracking-tight leading-[1.1]"
          >
            Frequently
            <br />
            Asked
            <br />
            Questions
          </motion.h2>
        </div>

        <div className="lg:ml-[38%]">
          <div className="h-px w-full bg-gradient-to-r from-gray-200 via-gray-100 to-transparent mb-2 lg:hidden" />
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              index={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
        <div className="clear-both" />
      </div>
    </section>
  );
};

export default FAQSection;
