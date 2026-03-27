import { Link } from 'react-router-dom';
import { Twitter } from 'lucide-react';
import logoSrc from '../assets/logo.png';

const productLinks = [
  { label: 'Open Playground', to: '/app' },
  { label: 'Documentation', to: '/docs' },
  { label: 'Budget Manager', to: '/app/launch' },
  { label: 'Agent Wallets', to: '/app/wallet' },
];

const resourceLinks = [
  { label: 'Architecture', to: '/docs#architecture' },
  { label: 'API Reference', to: '/docs#api-reference' },
  { label: 'Payment Flow', to: '/docs#payment-flow' },
  { label: 'Getting Started', to: '/docs#getting-started' },
];

const legalLinks = [
  { label: 'Privacy Policy', to: '/docs' },
  { label: 'Terms of Service', to: '/docs' },
  { label: 'Cookie Policy', to: '/docs' },
];

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 py-16 sm:py-20">

          <div className="lg:col-span-4 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <img src={logoSrc} alt="GateForge" className="h-8 w-8 object-contain rounded-md" />
              <span className="text-gray-900 font-bold tracking-widest text-sm uppercase">GateForge</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-xs">
              Payment control layer for autonomous AI agents. Per-agent budgets, automatic stop controls, and full audit trails built on the Machine Payments Protocol.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://x.com/GateForge_xyz"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center hover:bg-gray-200 hover:border-gray-300 transition-all duration-300"
              >
                <Twitter size={16} className="text-gray-500" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-5">Product</h4>
            <ul className="space-y-3.5">
              {productLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-5">Resources</h4>
            <ul className="space-y-3.5">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-5">Legal</h4>
            <ul className="space-y-3.5">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-gray-500 hover:text-gray-900 transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 py-10">
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-1">Join the Community</h4>
              <p className="text-sm text-gray-500">Follow us on X for updates, releases, and protocol research.</p>
            </div>
            <a
              href="https://x.com/GateForge_xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-[#FF5550] text-white rounded-full font-semibold text-sm hover:bg-[#e04a46] transition-all duration-300 shadow-[0_0_20px_rgba(255,85,80,0.15)] hover:shadow-[0_0_30px_rgba(255,85,80,0.3)] whitespace-nowrap shrink-0"
            >
              Follow @GateForge_xyz
            </a>
          </div>
        </div>

        <div className="border-t border-gray-200 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <div className="w-1.5 h-1.5 rounded-full bg-[#FF5550] shadow-[0_0_8px_#FF5550]" />
            <span>&copy; 2026 GateForge. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-gray-400 font-mono tracking-wider uppercase">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
            </span>
            <span>All Systems Operational</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
