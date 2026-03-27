import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const CTASection = () => {
  return (
    <section className="py-24 sm:py-32 lg:py-40 px-4 sm:px-6 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_50%,rgba(255,85,80,0.04),transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="bg-gray-50 border border-gray-200 rounded-2xl sm:rounded-3xl lg:rounded-[2rem] p-6 sm:p-10 md:p-16 lg:p-20 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#FF5550]/[0.03] via-transparent to-transparent pointer-events-none" />

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.05] relative z-10"
          >
            <span className="text-gray-900">Controlled</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5550] via-[#FF5550]/80 to-[#FF5550]/40">
              Autonomy.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-base sm:text-lg md:text-xl text-gray-500 max-w-xl mx-auto mb-8 sm:mb-12 leading-relaxed relative z-10"
          >
            Let your agents operate freely, within the boundaries you define. GateForge keeps spending predictable and every transaction accountable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10"
          >
            <Link to="/app" className="px-8 py-4 bg-[#FF5550] text-white rounded-full font-semibold text-sm flex items-center gap-2.5 hover:bg-[#e04a46] transition-all duration-300 shadow-[0_0_30px_rgba(255,85,80,0.2)] hover:shadow-[0_0_40px_rgba(255,85,80,0.35)]">
              Open Playground
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/docs" className="px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-full font-semibold text-sm hover:bg-gray-100 hover:border-gray-300 transition-all duration-300">
              Read Documentation
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
