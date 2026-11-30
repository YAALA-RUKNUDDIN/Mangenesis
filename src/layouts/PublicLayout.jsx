import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, Menu, X, ExternalLink } from 'lucide-react';
import Button from '../components/ui/Button';
import BrandMark from '../components/ui/BrandMark';

export default function PublicLayout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Overview', path: '/' },
    { label: 'Methodology', path: '/methodology' },
    { label: 'Technology', path: '/technology' },
    { label: 'Data Sources', path: '/data-sources' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  const citations = [
    { name: 'IBM India', desc: 'National Mineral Inventory', url: 'https://ibm.gov.in' },
    { name: 'GSI NGDR', desc: 'Geoscience Data Repository', url: 'https://www.gsi.gov.in' },
    { name: 'MOIL Limited', desc: 'Annual Reports & Tariffs', url: 'https://moil.nic.in' },
    { name: 'Copernicus Hub', desc: 'Sentinel-2 MSI Level-2A', url: 'https://dataspace.copernicus.eu' },
    { name: 'NASA GPM', desc: 'IMERG Precipitation Radar', url: 'https://gpm.nasa.gov' },
    { name: 'NASA SMAP', desc: 'Soil Moisture Active Passive', url: 'https://smap.jpl.nasa.gov' },
    { name: 'USGS Landsat-9', desc: 'OLI-2 SWIR & Thermal TIRS', url: 'https://earthexplorer.usgs.gov' },
    { name: 'DGMS India', desc: 'Mines Safety Regulations', url: 'https://dgms.gov.in' },
  ];

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F2EDE4] flex flex-col font-sans selection:bg-[#D48A29]/25 selection:text-[#F2EDE4]">
      {/* Skip to Content Link for Keyboard & Screen Reader Users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-3 focus:py-1.5 focus:rounded focus:bg-[#D48A29] focus:text-[#0B0A09] focus:font-mono focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      {/* Scroll Progress Hairline */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none" aria-hidden="true">
        <div
          className="h-full bg-[#D48A29] transition-all duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Institutional Survey Ticker */}
      <div className="bg-[#12110F] border-b border-[#26231F] px-4 py-1.5 text-center text-[11px] font-mono text-[#A8A095] flex items-center justify-center gap-2.5 flex-wrap">
        <span className="w-1.5 h-1.5 rounded-full bg-[#D48A29]" aria-hidden="true" />
        <span className="font-semibold text-[#F2EDE4]">SIH26009</span>
        <span className="text-[#474038]">/</span>
        <span>Ministry of Steel &amp; MOIL Ltd.</span>
        <span className="text-[#474038] hidden sm:inline">/</span>
        <span className="text-[#E6A852] hidden sm:inline">Prithvi-EO-2.0 • Chronos-2 • Gemini 2.5</span>
      </div>

      {/* Main Public Navbar */}
      <header className="sticky top-0 z-40 bg-[#0B0A09]/95 border-b border-[#26231F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Custom Hand-Built Geological Monogram + Wordmark */}
          <Link to="/" className="flex items-center gap-3 group" aria-label="MANGENESIS Home">
            <BrandMark size={30} />
            <div className="leading-none">
              <span className="text-sm font-display font-extrabold tracking-[0.06em] text-[#F2EDE4] group-hover:text-[#E6A852] transition-colors block">
                MANGENESIS
              </span>
              <span className="block text-[9px] font-mono text-[#A8A095] tracking-[0.14em] uppercase mt-1">
                Sausar Belt Intelligence
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`px-3 py-1.5 text-xs font-mono rounded-[6px] transition-colors ${
                    isActive
                      ? 'text-[#F2EDE4] bg-[#181613] border border-[#D48A29]/45'
                      : 'text-[#A8A095] hover:text-[#F2EDE4] hover:bg-[#141210] border border-transparent'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link to="/app">
              <Button variant="primary" size="sm" iconRight={ArrowRight}>
                Open Console
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-[6px] text-[#A8A095] hover:text-[#F2EDE4] hover:bg-[#181613]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden border-t border-[#26231F] bg-[#12110F] px-4 py-4 space-y-1.5"
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block px-3 py-2 text-xs font-mono rounded-[6px] ${
                    isActive
                      ? 'bg-[#181613] text-[#E6A852] border border-[#D48A29]/35'
                      : 'text-[#CBC4B8] hover:text-[#F2EDE4] hover:bg-[#181613]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#26231F]">
              <Link to="/app" onClick={() => setMobileMenuOpen(false)} className="block w-full">
                <Button variant="primary" size="md" className="w-full" iconRight={ArrowRight}>
                  Open Operational Console
                </Button>
              </Link>
            </div>
          </nav>
        )}
      </header>

      {/* Main Page Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Editorial Footer */}
      <footer className="bg-[#12110F] border-t border-[#26231F] py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 mb-10">
          <div className="md:col-span-4 space-y-3.5">
            <div className="flex items-center gap-2.5">
              <BrandMark size={24} />
              <span className="font-display font-extrabold text-[#F2EDE4] tracking-[0.06em] text-sm">
                MANGENESIS
              </span>
            </div>
            <p className="text-xs text-[#A8A095] leading-relaxed">
              Geostatistical manganese reserve intelligence and 30-day production continuity platform built for MOIL Limited across the Nagpur and Balaghat belts.
            </p>
            <div className="text-[10px] font-mono text-[#E6A852] bg-[#D48A29]/10 border border-[#D48A29]/30 px-2.5 py-1 rounded-[4px] inline-block">
              SIH26009 • UNFC 1997/2009 &amp; DGMS Compliant
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#F2EDE4] mb-3.5">
              Workspaces
            </h2>
            <ul className="space-y-2 text-xs font-mono text-[#A8A095]">
              <li><Link to="/app/reserve-intelligence" className="hover:text-[#E6A852] transition-colors">Reserve Mapping</Link></li>
              <li><Link to="/app/geological-explorer" className="hover:text-[#E6A852] transition-colors">Geological Explorer</Link></li>
              <li><Link to="/app/drilling-analytics" className="hover:text-[#E6A852] transition-colors">Drilling Analytics</Link></li>
              <li><Link to="/app/production-forecast" className="hover:text-[#E6A852] transition-colors">Production Forecast</Link></li>
              <li><Link to="/app/recommendations" className="hover:text-[#E6A852] transition-colors">Action Center</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#F2EDE4] mb-3.5">
              Science &amp; Audit
            </h2>
            <ul className="space-y-2 text-xs font-mono text-[#A8A095]">
              <li><Link to="/methodology" className="hover:text-[#E6A852] transition-colors">5-Stage Pipeline Methodology</Link></li>
              <li><Link to="/technology" className="hover:text-[#E6A852] transition-colors">2026 Foundation AI Architecture</Link></li>
              <li><Link to="/data-sources" className="hover:text-[#E6A852] transition-colors">Verified Data Repositories</Link></li>
              <li><Link to="/app/data-health" className="hover:text-[#E6A852] transition-colors">Pipeline Lineage &amp; Telemetry</Link></li>
              <li><Link to="/about" className="hover:text-[#E6A852] transition-colors">SIH26009 Problem Statement</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#F2EDE4] mb-3.5">
              MOIL Operating Belts
            </h2>
            <p className="text-xs text-[#A8A095] leading-relaxed mb-4">
              Calibrated for 7 active mines: Gumgaon, Balaghat, Dongri Buzurg, Kandri, Chikla, Tirodi, and Mansar.
            </p>
            <Link to="/app">
              <Button variant="secondary" size="sm" className="w-full" iconRight={ArrowRight}>
                Enter Command Console
              </Button>
            </Link>
          </div>
        </div>

        {/* Scientific Citations Grid */}
        <div className="max-w-7xl mx-auto mb-8 pt-8 border-t border-[#26231F]">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-[#4B9B74]" aria-hidden="true" />
            <h2 className="text-[11px] font-mono font-semibold uppercase tracking-widest text-[#F2EDE4]">
              Verified Scientific Citations &amp; Public Repositories
            </h2>
          </div>
          <p className="text-xs text-[#A8A095] mb-4 max-w-3xl">
            Every geostatistical block estimate and operational forecast is cross-calibrated against public government repositories, orbital agencies, and statutory safety regulators.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
            {citations.map((src) => (
              <a
                key={src.name}
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-[6px] bg-[#0B0A09] border border-[#26231F] hover:border-[#D48A29]/55 transition-colors flex items-center justify-between group"
              >
                <div className="min-w-0">
                  <span className="text-[#F2EDE4] font-bold block text-[11px] group-hover:text-[#E6A852] truncate">
                    {src.name}
                  </span>
                  <span className="text-[10px] text-[#7D756A] block truncate">{src.desc}</span>
                </div>
                <ExternalLink size={12} className="text-[#645D53] group-hover:text-[#E6A852] shrink-0 ml-2" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 border-t border-[#26231F] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#7D756A] font-mono">
          <div>© 2026 MANGENESIS • Engineered for MOIL Limited (SIH26009)</div>
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span>DGMS Circular 7/1997</span>
            <span>•</span>
            <span>UNFC 1997/2009</span>
            <span>•</span>
            <span>7 Central Indian Deposits</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
