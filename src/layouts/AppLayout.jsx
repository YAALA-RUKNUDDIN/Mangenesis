import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  Compass,
  Drill,
  TrendingUp,
  AlertTriangle,
  CheckSquare,
  FileText,
  Activity,
  Settings,
  HelpCircle,
  ChevronDown,
  Building2,
  Clock,
  Play,
  Menu,
  X,
  ExternalLink,
  User,
  Search,
  PanelLeftClose,
  PanelLeft,
  Satellite,
  WifiOff,
  Zap,
  CircleDollarSign,
} from 'lucide-react';
import { useScenario } from '../context/ScenarioContext';
import Button from '../components/ui/Button';
import BrandMark from '../components/ui/BrandMark';
import CommandPalette from '../components/ui/CommandPalette';
import SatelliteTelemetryModal from '../components/ui/SatelliteTelemetryModal';
import EdgeGatewayModal from '../components/ui/EdgeGatewayModal';
import MangenesisCopilot from '../components/copilot/MangenesisCopilot';

export default function AppLayout({ children }) {
  const location = useLocation();
  const {
    activeMine,
    setActiveMine,
    switchMine,
    activeMineData,
    minesList,
    activeRole,
    setActiveRole,
    switchRole,
    startSimulation,
    simulationActive,
  } = useScenario();

  const handleMineSelect = (mineId) => {
    if (typeof switchMine === 'function') {
      switchMine(mineId);
    } else if (typeof setActiveMine === 'function') {
      setActiveMine(mineId);
    }
    setMineDropdownOpen(false);
  };

  const handleRoleChange = (roleId) => {
    if (typeof switchRole === 'function') {
      switchRole(roleId);
    } else if (typeof setActiveRole === 'function') {
      setActiveRole(roleId);
    }
  };

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [mineDropdownOpen, setMineDropdownOpen] = useState(false);
  const [satelliteModalOpen, setSatelliteModalOpen] = useState(false);
  const [edgeModalOpen, setEdgeModalOpen] = useState(false);
  const [isOfflineSimulated, setIsOfflineSimulated] = useState(false);

  // Global Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navGroups = [
    {
      group: 'COMMAND',
      items: [{ label: 'Overview', path: '/app', icon: LayoutDashboard }],
    },
    {
      group: 'INTELLIGENCE',
      items: [
        { label: 'Reserve Intelligence', path: '/app/reserve-intelligence', icon: Layers },
        { label: 'Geological Explorer', path: '/app/geological-explorer', icon: Compass },
        { label: 'Drilling Analytics', path: '/app/drilling-analytics', icon: Drill },
      ],
    },
    {
      group: 'OPERATIONS',
      items: [
        { label: 'Production Forecast', path: '/app/production-forecast', icon: TrendingUp },
        { label: 'Risk Intelligence', path: '/app/risk-intelligence', icon: AlertTriangle },
        { label: 'Recommendations', path: '/app/recommendations', icon: CheckSquare },
      ],
    },
    {
      group: 'VALUE & GOVERNANCE',
      items: [
        { label: 'ROI & Value Saved', path: '/app/roi-dashboard', icon: CircleDollarSign },
        { label: 'Executive Reports', path: '/app/reports', icon: FileText },
        { label: 'Data Health', path: '/app/data-health', icon: Activity },
      ],
    },
    {
      group: 'SYSTEM',
      items: [
        { label: 'Settings', path: '/app/settings', icon: Settings },
      ],
    },
  ];

  const getPageTitle = () => {
    const path = location.pathname;
    if (path === '/app') return 'Operational Command Center';
    if (path === '/app/reserve-intelligence') return 'Reserve Intelligence & UNFC Model';
    if (path === '/app/geological-explorer') return 'Geological Explorer & Strata';
    if (path === '/app/drilling-analytics') return 'Drilling Analytics & Assay Logs';
    if (path === '/app/production-forecast') return 'Production Forecast & Shortfall';
    if (path === '/app/risk-intelligence') return 'Production Risk Intelligence';
    if (path === '/app/recommendations') return 'Action Center & Prescriptions';
    if (path === '/app/roi-dashboard') return 'Annual ROI & Financial Value Realization';
    if (path === '/app/reports') return 'Executive Reports & Compliance';
    if (path === '/app/data-health') return 'Data Pipeline Health & Lineage';
    if (path === '/app/settings') return 'Platform & Workspace Settings';
    return 'MANGENESIS Intelligence';
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#0B0A09] text-[#F2EDE4] font-sans selection:bg-[#D48A29]/25 selection:text-[#F2EDE4]">
      <a
        href="#app-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-3 focus:py-1.5 focus:rounded focus:bg-[#D48A29] focus:text-[#0B0A09] focus:font-mono focus:text-xs focus:font-bold"
      >
        Skip to console workspace
      </a>

      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />

      {/* ===================== SIDEBAR (DESKTOP) ===================== */}
      <aside
        aria-label="Workspace Sidebar"
        className={`hidden lg:flex flex-col bg-[#12110F] border-r border-[#26231F] shrink-0 select-none transition-[width] duration-200 ease-in-out ${
          isCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        {/* Brand Header */}
        <div className="p-3.5 border-b border-[#26231F] bg-[#0B0A09] flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 overflow-hidden" aria-label="MANGENESIS Home">
            <BrandMark size={28} />
            {!isCollapsed && (
              <div className="min-w-0 leading-none">
                <span className="font-display font-extrabold text-sm tracking-[0.06em] text-[#F2EDE4] block truncate">
                  MANGENESIS
                </span>
                <span className="block text-[9px] font-mono text-[#E6A852] tracking-wider truncate mt-0.5">
                  SIH26009 • MOIL
                </span>
              </div>
            )}
          </Link>

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-1 rounded-[5px] text-[#A8A095] hover:text-[#F2EDE4] hover:bg-[#181613] transition-colors"
            title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? <PanelLeft className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        </div>

        {/* Cluster indicator */}
        {!isCollapsed && (
          <div className="p-3 border-b border-[#26231F]">
            <div className="bg-[#181613] border border-[#332E28] rounded-[6px] p-2 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 truncate">
                <Building2 className="w-3.5 h-3.5 text-[#A8A095] shrink-0" aria-hidden="true" />
                <span className="truncate text-[#E2DCD2] font-medium">MOIL Central Cluster</span>
              </div>
              <span className="text-[10px] font-mono text-[#E6A852] bg-[#0B0A09] px-1.5 py-0.5 rounded-[4px] border border-[#26231F] num-tabular">
                {minesList.length} Mines
              </span>
            </div>
          </div>
        )}

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-4" aria-label="Application Modules">
          {navGroups.map((group) => (
            <div key={group.group}>
              {!isCollapsed && (
                <div className="px-2 mb-1 text-[10px] font-mono font-semibold uppercase tracking-widest text-[#7D756A]">
                  {group.group}
                </div>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/app'}
                      title={isCollapsed ? item.label : undefined}
                      className={({ isActive }) =>
                        `group relative flex items-center ${
                          isCollapsed ? 'justify-center p-2.5' : 'gap-2.5 px-2.5 py-2'
                        } text-xs rounded-[6px] transition-colors font-medium ${
                          isActive
                            ? 'bg-[#1D1A16] text-[#E6A852] border border-[#D48A29]/40'
                            : 'text-[#A8A095] hover:text-[#F2EDE4] hover:bg-[#181613] border border-transparent'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {!isCollapsed && <span className="truncate">{item.label}</span>}

                      {isCollapsed && (
                        <div className="absolute left-full ml-2 px-2 py-1 bg-[#141210] border border-[#332E28] text-[#F2EDE4] text-[11px] font-mono rounded-[5px] shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                          {item.label}
                        </div>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Methodology Link */}
          <div className="pt-2 border-t border-[#26231F]">
            <Link
              to="/methodology"
              title={isCollapsed ? 'Methodology Docs' : undefined}
              className={`group relative flex items-center ${
                isCollapsed ? 'justify-center p-2.5' : 'justify-between px-2.5 py-2'
              } text-xs text-[#A8A095] hover:text-[#F2EDE4] hover:bg-[#181613] rounded-[6px] transition-colors`}
            >
              <div className="flex items-center gap-2.5">
                <HelpCircle className="w-4 h-4 text-[#A8A095] shrink-0" aria-hidden="true" />
                {!isCollapsed && <span>Methodology</span>}
              </div>
              {!isCollapsed && <ExternalLink className="w-3 h-3 text-[#645D53]" aria-hidden="true" />}

              {isCollapsed && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-[#141210] border border-[#332E28] text-[#F2EDE4] text-[11px] font-mono rounded-[5px] shadow-xl whitespace-nowrap opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity z-50">
                  Methodology Docs
                </div>
              )}
            </Link>
          </div>
        </nav>

        {/* Bottom Sidebar Status & Profile */}
        <div className="p-2.5 border-t border-[#26231F] bg-[#0B0A09] space-y-2">
          {!isCollapsed && (
            <div className="flex items-center justify-between text-[10px] font-mono text-[#A8A095] bg-[#141210] px-2.5 py-1.5 rounded-[5px] border border-[#26231F]">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4B9B74]" aria-hidden="true" />
                <span>Telemetry: LIVE</span>
              </div>
              <span className="text-[#7D756A]">Nagpur: 31°C</span>
            </div>
          )}

          <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-full bg-[#1C1915] border border-[#332E28] flex items-center justify-center text-[#CBC4B8] shrink-0">
                <User className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              {!isCollapsed && (
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[#F2EDE4] leading-tight truncate">
                    Y. Ruknuddin
                  </div>
                  <div className="text-[10px] text-[#E6A852] font-mono capitalize truncate">
                    {activeRole} Perspective
                  </div>
                </div>
              )}
            </div>

            {!isCollapsed && (
              <select
                value={activeRole}
                onChange={(e) => handleRoleChange(e.target.value)}
                aria-label="Switch user perspective"
                className="text-[10px] bg-[#151310] border border-[#332E28] text-[#E2DCD2] rounded-[5px] px-1.5 py-1 cursor-pointer font-mono"
                title="Switch user perspective"
              >
                <option value="manager" className="bg-[#12110F] text-[#F2EDE4] py-1">Manager</option>
                <option value="operations" className="bg-[#12110F] text-[#F2EDE4] py-1">Operations</option>
                <option value="safety" className="bg-[#12110F] text-[#F2EDE4] py-1">Safety</option>
                <option value="maintenance" className="bg-[#12110F] text-[#F2EDE4] py-1">Maintenance</option>
              </select>
            )}
          </div>
        </div>
      </aside>

      {/* ===================== MAIN CONTENT WRAPPER ===================== */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* TOP APPLICATION BAR */}
        <header className="h-14 bg-[#12110F] border-b border-[#26231F] px-4 sm:px-6 flex items-center justify-between gap-3 shrink-0 z-20">
          {/* Left: Mobile Menu + Breadcrumbs */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-1.5 rounded-[6px] text-[#A8A095] hover:text-[#F2EDE4] hover:bg-[#181613]"
              aria-label="Open navigation drawer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#7D756A] uppercase">
                <Link to="/app" className="hover:text-[#CBC4B8]">MANGENESIS</Link>
                <span>/</span>
                <span className="text-[#A8A095] truncate">{activeMineData.name || 'Gumgaon Mine'}</span>
              </div>
              <h1 className="font-display text-xs sm:text-sm font-bold text-[#F2EDE4] truncate tracking-tight">
                {getPageTitle()}
              </h1>
            </div>
          </div>

          {/* Right: Operational Controls */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="flex items-center gap-2 px-2.5 py-1.5 bg-[#151310] border border-[#332E28] hover:border-[#474038] hover:bg-[#1D1A16] rounded-[6px] text-xs font-mono text-[#A8A095] transition-colors cursor-pointer"
              title="Search workspaces, mines, and commands (Ctrl+K)"
              aria-label="Open command palette"
            >
              <Search className="w-3.5 h-3.5 text-[#7D756A]" aria-hidden="true" />
              <span className="hidden md:inline text-[#CBC4B8]">Search...</span>
              <kbd className="text-[10px] bg-[#0B0A09] text-[#A8A095] px-1.5 py-0.5 rounded-[4px] border border-[#26231F]">
                ⌘K
              </kbd>
            </button>

            <Button
              variant="primary"
              size="sm"
              icon={Play}
              onClick={startSimulation}
              className="hidden sm:inline-flex text-[11px] whitespace-nowrap shrink-0"
              title="Launch guided 3-minute SIH evaluation scenario"
            >
              {simulationActive ? 'Demo Running' : 'SIH Tour'}
            </Button>

            {/* Mine Selector Dropdown */}
            <div className="relative">
              <button
                onClick={() => setMineDropdownOpen(!mineDropdownOpen)}
                aria-expanded={mineDropdownOpen}
                aria-haspopup="listbox"
                className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#151310] border border-[#332E28] hover:border-[#D48A29]/60 rounded-[6px] text-xs font-mono text-[#E2DCD2] transition-colors cursor-pointer"
              >
                <span className="text-[#7D756A] text-[10px]">MINE:</span>
                <span className="font-semibold text-[#F2EDE4] truncate max-w-[120px] sm:max-w-none">
                  {activeMineData.name || 'Gumgaon'}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-[#A8A095]" aria-hidden="true" />
              </button>

              {mineDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setMineDropdownOpen(false)}
                  />
                  <div
                    role="listbox"
                    aria-label="Select MOIL Mine"
                    className="absolute right-0 mt-1.5 w-64 bg-[#12110F] border border-[#332E28] rounded-[8px] shadow-2xl py-1 z-50"
                  >
                    <div className="px-3 py-1.5 text-[10px] font-mono text-[#A8A095] uppercase tracking-wider border-b border-[#26231F] flex items-center justify-between">
                      <span>Select MOIL Mine</span>
                      <span className="text-[#E6A852] text-[9px] font-bold">{minesList.length} MINES</span>
                    </div>
                    {minesList.map((m) => (
                      <button
                        key={m.id}
                        role="option"
                        aria-selected={m.id === activeMine}
                        onClick={() => handleMineSelect(m.id)}
                        className={`w-full text-left px-3 py-2 text-xs font-mono flex items-center justify-between transition-colors cursor-pointer ${
                          m.id === activeMine
                            ? 'bg-[#1D1A16] text-[#E6A852] font-semibold'
                            : 'text-[#CBC4B8] hover:bg-[#181613] hover:text-[#F2EDE4]'
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className="font-medium">{m.name}</span>
                          <span className="text-[10px] text-[#7D756A]">
                            {m.district ? `${m.district}, ` : ''}{m.state}
                          </span>
                        </div>
                        {m.id === activeMine && (
                          <span className="w-2 h-2 rounded-full bg-[#D48A29] shrink-0 ml-2" />
                        )}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Annual Value Saved Badge */}
            <Link
              to="/app/roi-dashboard"
              className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-[6px] bg-[#4B9B74]/12 border border-[#4B9B74]/35 text-[10px] font-mono text-[#78BA99] hover:bg-[#4B9B74]/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="View Annual Savings & Economic ROI Breakdown (₹18.42 Cr Single Mine / ₹126.2 Cr Enterprise)"
            >
              <CircleDollarSign className="w-3.5 h-3.5 text-[#54A37C] shrink-0" aria-hidden="true" />
              <span>SAVED: <strong className="text-[#F2EDE4] font-bold num-tabular">₹18.4 Cr/yr</strong></span>
            </Link>

            {/* Orbital Space Telemetry Trigger */}
            <button
              onClick={() => setSatelliteModalOpen(true)}
              className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-[6px] bg-[#5B8BA3]/12 border border-[#5B8BA3]/35 text-[10px] font-mono text-[#89B8CE] hover:bg-[#5B8BA3]/20 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              title="Inspect live satellite telemetry (Sentinel-2, Landsat-9, GPM, SMAP)"
            >
              <Satellite className="w-3.5 h-3.5 text-[#6A9DB5] shrink-0" aria-hidden="true" />
              <span>ORBITAL</span>
            </button>

            {/* In-Pit Edge Gateway Trigger */}
            <button
              onClick={() => setEdgeModalOpen(true)}
              className={`hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-[6px] border text-[10px] font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                isOfflineSimulated
                  ? 'bg-[#D48A29]/12 border-[#D48A29]/35 text-[#E6A852] hover:bg-[#D48A29]/20'
                  : 'bg-[#4B9B74]/12 border-[#4B9B74]/35 text-[#78BA99] hover:bg-[#4B9B74]/20'
              }`}
              title="In-Pit Edge Gateway & Autonomous Offline Sync"
            >
              {isOfflineSimulated ? (
                <>
                  <WifiOff className="w-3 h-3 text-[#E6A852] shrink-0" aria-hidden="true" />
                  <span>EDGE: OFF</span>
                </>
              ) : (
                <>
                  <Zap className="w-3 h-3 text-[#54A37C] shrink-0" aria-hidden="true" />
                  <span>EDGE: ON</span>
                </>
              )}
            </button>

            <div className="hidden 2xl:flex items-center gap-1.5 text-[11px] font-mono text-[#A8A095] bg-[#141210] px-2 py-1.5 rounded-[6px] border border-[#26231F] whitespace-nowrap shrink-0">
              <Clock className="w-3 h-3 text-[#6A9DB5] shrink-0" aria-hidden="true" />
              <span>SYNCED</span>
            </div>
          </div>
        </header>

        {/* VIEWPORT BODY */}
        <main id="app-main" className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#0B0A09]">
          {children}
        </main>
      </div>

      {/* ===================== MOBILE SLIDE-OUT DRAWER ===================== */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/80"
          />
          <div className="relative w-72 bg-[#12110F] border-r border-[#26231F] flex flex-col h-full z-10 p-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#26231F]">
              <div className="flex items-center gap-2">
                <BrandMark size={24} />
                <span className="font-display font-extrabold text-[#F2EDE4] tracking-[0.06em] text-sm">
                  MANGENESIS
                </span>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-1 rounded text-[#A8A095] hover:text-[#F2EDE4]"
                aria-label="Close navigation drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Mine Selector */}
            <div className="py-3 border-b border-[#26231F]">
              <label htmlFor="mobile-mine-select" className="text-[10px] font-mono text-[#7D756A] uppercase tracking-wider block mb-1.5">
                Active MOIL Mine
              </label>
              <select
                id="mobile-mine-select"
                value={activeMine}
                onChange={(e) => {
                  handleMineSelect(e.target.value);
                  setSidebarOpen(false);
                }}
                className="w-full bg-[#151310] border border-[#332E28] text-[#F2EDE4] text-xs font-mono rounded-[6px] px-2.5 py-1.5 focus:outline-none focus:border-[#D48A29]"
              >
                {minesList.map((m) => (
                  <option key={m.id} value={m.id} className="bg-[#12110F] text-[#F2EDE4] py-1.5">
                    {m.name} ({m.state})
                  </option>
                ))}
              </select>
            </div>

            <nav className="flex-1 overflow-y-auto py-4 space-y-4">
              {navGroups.map((group) => (
                <div key={group.group}>
                  <div className="text-[10px] font-mono text-[#7D756A] uppercase mb-1">
                    {group.group}
                  </div>
                  <div className="space-y-0.5">
                    {group.items.map((item) => (
                      <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/app'}
                        onClick={() => setSidebarOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center gap-2.5 px-3 py-2 text-xs rounded-[6px] font-medium ${
                            isActive
                              ? 'bg-[#1D1A16] text-[#E6A852] border border-[#D48A29]/40'
                              : 'text-[#A8A095] hover:text-[#F2EDE4]'
                          }`
                        }
                      >
                        <item.icon className="w-4 h-4" aria-hidden="true" />
                        <span>{item.label}</span>
                      </NavLink>
                    ))}
                  </div>
                </div>
              ))}
            </nav>

            <div className="pt-3 border-t border-[#26231F]">
              <Link to="/" onClick={() => setSidebarOpen(false)}>
                <Button variant="secondary" size="sm" className="w-full">
                  Return to Public Website
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <SatelliteTelemetryModal
        isOpen={satelliteModalOpen}
        onClose={() => setSatelliteModalOpen(false)}
        activeMineData={activeMineData}
      />
      <EdgeGatewayModal
        isOpen={edgeModalOpen}
        onClose={() => setEdgeModalOpen(false)}
        isOfflineSimulated={isOfflineSimulated}
        setIsOfflineSimulated={setIsOfflineSimulated}
      />

      {/* Mangenesis Reasoning Copilot */}
      <MangenesisCopilot />
    </div>
  );
}
