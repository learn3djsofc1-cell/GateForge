import { Routes, Route, Navigate } from 'react-router-dom';
import Hero from './components/Hero';
import FeaturesSection from './components/PrecisionSection';
import ControlPlaneSection from './components/CytopathologySection';
import UseCasesSection from './components/UseCasesSection';
import PaymentRailsSection from './components/SupportedChainsSection';
import HowItWorksSection from './components/HowItWorksSection';
import ArchitectureSection from './components/InfrastructureSection';
import ProblemSection from './components/ComparisonSection';
import MetricsSection from './components/CaseStudySection';
import FAQSection from './components/FAQSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import Documentation from './pages/Documentation';
import AppLayout from './app/AppLayout';
import Dashboard from './app/pages/Dashboard';
import LaunchSession from './app/pages/LaunchSession';
import Wallet from './app/pages/Wallet';
import Relayers from './app/pages/Relayers';
import Sessions from './app/pages/Sessions';
import ActiveSession from './app/pages/ActiveSession';
import Settings from './app/pages/Settings';

function LandingPage() {
  return (
    <div id="top" className="min-h-screen relative bg-white">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_60%_at_50%_0%,rgba(255,85,80,0.04),transparent_50%)]" />
      </div>
      <div className="relative z-10">
        <Hero />
        <FeaturesSection />
        <ControlPlaneSection />
        <UseCasesSection />
        <PaymentRailsSection />
        <HowItWorksSection />
        <ArchitectureSection />
        <ProblemSection />
        <MetricsSection />
        <FAQSection />
        <CTASection />
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/docs" element={<Documentation />} />
      <Route path="/app" element={<AppLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="launch" element={<LaunchSession />} />
        <Route path="wallet" element={<Wallet />} />
        <Route path="relayers" element={<Relayers />} />
        <Route path="sessions" element={<Sessions />} />
        <Route path="session/:id" element={<ActiveSession />} />
        <Route path="settings" element={<Settings />} />
        <Route path="*" element={<Navigate to="/app" replace />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
