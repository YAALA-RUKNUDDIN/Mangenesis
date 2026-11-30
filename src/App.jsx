import { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

// Layouts & Core SEO
import PublicLayout from './layouts/PublicLayout';
import AppLayout from './layouts/AppLayout';
import SEOHead from './components/shared/SEOHead';

// Eager Landing Page for Instant First Contentful Paint (LCP / SEO)
import LandingPage from './pages/public/LandingPage';

// Lazy-loaded Public Pages
const AboutPage = lazy(() => import('./pages/public/AboutPage'));
const MethodologyPage = lazy(() => import('./pages/public/MethodologyPage'));
const TechnologyPage = lazy(() => import('./pages/public/TechnologyPage'));
const ContactPage = lazy(() => import('./pages/public/ContactPage'));
const DataSources = lazy(() => import('./pages/DataSources'));

// Lazy-loaded Application Workspaces (Code-Split for Fast Core Web Vitals)
const CommandCenter = lazy(() => import('./pages/CommandCenter'));
const ReserveIntelligence = lazy(() => import('./pages/ReserveIntelligence'));
const GeologicalExplorer = lazy(() => import('./pages/GeologicalExplorer'));
const DrillingAnalytics = lazy(() => import('./pages/DrillingAnalytics'));
const ProductionForecast = lazy(() => import('./pages/ProductionForecast'));
const RiskIntelligence = lazy(() => import('./pages/RiskIntelligence'));
const ActionCenter = lazy(() => import('./pages/ActionCenter'));
const ReportsPage = lazy(() => import('./pages/ReportsPage'));
const DataHealthPage = lazy(() => import('./pages/DataHealthPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const EquipmentIntelligence = lazy(() => import('./pages/EquipmentIntelligence'));
const SafetyIntelligence = lazy(() => import('./pages/SafetyIntelligence'));
const IncidentManagement = lazy(() => import('./pages/IncidentManagement'));
const AIIntelligence = lazy(() => import('./pages/AIIntelligence'));
const AuditLog = lazy(() => import('./pages/AuditLog'));
const ROIDashboard = lazy(() => import('./pages/ROIDashboard'));
const AlertCenter = lazy(() => import('./pages/AlertCenter'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant',
    });
  }, [pathname]);

  return null;
}

function RouteLoadingShell() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[60vh] flex flex-col items-center justify-center gap-3 font-mono text-xs text-[#A8A095]"
    >
      <div className="w-6 h-6 border-2 border-[#332E28] border-t-[#D48A29] rounded-full animate-spin" />
      <span>Loading workspace module...</span>
    </div>
  );
}

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F2EDE4] font-sans">
      <SEOHead />
      <ScrollToTop />
      <Suspense fallback={<RouteLoadingShell />}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            {/* ===================== PUBLIC WEBSITE ===================== */}
            <Route path="/" element={<PublicLayout><LandingPage /></PublicLayout>} />
            <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
            <Route path="/methodology" element={<PublicLayout><MethodologyPage /></PublicLayout>} />
            <Route path="/technology" element={<PublicLayout><TechnologyPage /></PublicLayout>} />
            <Route path="/data-sources" element={<PublicLayout><DataSources /></PublicLayout>} />
            <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />

            {/* ===================== OPERATIONAL APPLICATION ===================== */}
            <Route path="/app" element={<AppLayout><CommandCenter /></AppLayout>} />
            <Route path="/app/reserve-intelligence" element={<AppLayout><ReserveIntelligence /></AppLayout>} />
            <Route path="/app/geological-explorer" element={<AppLayout><GeologicalExplorer /></AppLayout>} />
            <Route path="/app/drilling-analytics" element={<AppLayout><DrillingAnalytics /></AppLayout>} />
            <Route path="/app/production-forecast" element={<AppLayout><ProductionForecast /></AppLayout>} />
            <Route path="/app/risk-intelligence" element={<AppLayout><RiskIntelligence /></AppLayout>} />
            <Route path="/app/recommendations" element={<AppLayout><ActionCenter /></AppLayout>} />
            <Route path="/app/reports" element={<AppLayout><ReportsPage /></AppLayout>} />
            <Route path="/app/data-health" element={<AppLayout><DataHealthPage /></AppLayout>} />
            <Route path="/app/data-sources" element={<AppLayout><DataSources /></AppLayout>} />
            <Route path="/app/settings" element={<AppLayout><SettingsPage /></AppLayout>} />

            {/* Specialized Modules */}
            <Route path="/app/equipment" element={<AppLayout><EquipmentIntelligence /></AppLayout>} />
            <Route path="/app/safety" element={<AppLayout><SafetyIntelligence /></AppLayout>} />
            <Route path="/app/incidents" element={<AppLayout><IncidentManagement /></AppLayout>} />
            <Route path="/app/ai-intelligence" element={<AppLayout><AIIntelligence /></AppLayout>} />
            <Route path="/app/audit-log" element={<AppLayout><AuditLog /></AppLayout>} />
            <Route path="/app/roi-dashboard" element={<AppLayout><ROIDashboard /></AppLayout>} />
            <Route path="/app/alert-center" element={<AppLayout><AlertCenter /></AppLayout>} />

            {/* ===================== LEGACY ROUTE COMPATIBILITY REDIRECTS ===================== */}
            <Route path="/command-center" element={<Navigate to="/app" replace />} />
            <Route path="/reserve-intelligence" element={<Navigate to="/app/reserve-intelligence" replace />} />
            <Route path="/geological-explorer" element={<Navigate to="/app/geological-explorer" replace />} />
            <Route path="/drilling-analytics" element={<Navigate to="/app/drilling-analytics" replace />} />
            <Route path="/production-forecast" element={<Navigate to="/app/production-forecast" replace />} />
            <Route path="/risk-analysis" element={<Navigate to="/app/risk-intelligence" replace />} />
            <Route path="/risk-intelligence" element={<Navigate to="/app/risk-intelligence" replace />} />
            <Route path="/action-center" element={<Navigate to="/app/recommendations" replace />} />
            <Route path="/recommendations" element={<Navigate to="/app/recommendations" replace />} />
            <Route path="/digital-twin" element={<Navigate to="/app/geological-explorer" replace />} />
            <Route path="/equipment" element={<Navigate to="/app/equipment" replace />} />
            <Route path="/safety" element={<Navigate to="/app/safety" replace />} />
            <Route path="/incidents" element={<Navigate to="/app/incidents" replace />} />
            <Route path="/ai-intelligence" element={<Navigate to="/app/ai-intelligence" replace />} />
            <Route path="/audit-log" element={<Navigate to="/app/audit-log" replace />} />
            <Route path="/roi-dashboard" element={<Navigate to="/app/roi-dashboard" replace />} />
            <Route path="/alert-center" element={<Navigate to="/app/alert-center" replace />} />
            <Route path="/architecture" element={<Navigate to="/technology" replace />} />

            {/* Catch-all fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
    </div>
  );
}

export default App;
