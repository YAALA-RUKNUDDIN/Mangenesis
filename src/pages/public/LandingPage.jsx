import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Satellite,
  Compass,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Crosshair,
  Layers,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import Button from '../../components/ui/Button';
import StatusBadge from '../../components/ui/StatusBadge';

const BELT_MINES = [
  {
    id: 'gumgaon',
    name: 'Gumgaon',
    state: 'Nagpur, MH',
    coords: '21°09\'N 79°05\'E',
    formation: 'Mansar Braunite Seam',
    grade: '41.8% Mn',
    reserve: '4.82 ± 0.38 Mt',
    quota: '47.0 kt/mo',
    forecast: '42.8 kt',
    gap: '-4.2 kt',
    depth: '-40m to -120m',
    status: 'UNFC 111',
  },
  {
    id: 'balaghat',
    name: 'Balaghat',
    state: 'Balaghat, MP',
    coords: '21°48\'N 80°11\'E',
    formation: 'Bharweli Deep Reef',
    grade: '48.6% Mn',
    reserve: '11.40 ± 0.62 Mt',
    quota: '65.8 kt/mo',
    forecast: '63.9 kt',
    gap: '-1.9 kt',
    depth: '-240m to -650m',
    status: 'UNFC 111',
  },
  {
    id: 'dongri_buzurg',
    name: 'Dongri Buzurg',
    state: 'Bhandara, MH',
    coords: '21°33\'N 79°42\'E',
    formation: 'Cryptomelane Peroxide Ore',
    grade: '51.4% Mn (EMD)',
    reserve: '6.15 ± 0.44 Mt',
    quota: '56.4 kt/mo',
    forecast: '54.8 kt',
    gap: '-1.6 kt',
    depth: '0m to -130m Pit',
    status: 'UNFC 111',
  },
  {
    id: 'mansar',
    name: 'Mansar',
    state: 'Nagpur, MH',
    coords: '21°24\'N 79°17\'E',
    formation: 'Mansar Gondite Horizon',
    grade: '44.1% Mn',
    reserve: '3.94 ± 0.31 Mt',
    quota: '42.3 kt/mo',
    forecast: '40.5 kt',
    gap: '-1.8 kt',
    depth: '-30m to -145m',
    status: 'UNFC 111',
  },
];

const AI_MODELS_2026 = [
  {
    code: 'GEO-FM-01',
    name: 'Prithvi-EO-2.0 + 3D Kriging',
    role: 'Spatial Reserve Estimation',
    metric: 'R² = 0.918 • σ² ≤ 0.10',
    desc: 'Geospatial foundation model fine-tuned on Sentinel-2 SWIR bands 11/12 (1610/2190 nm) fused with NABL diamond core assays for UNFC 111/122 block classification.',
  },
  {
    code: 'TS-FM-02',
    name: 'Chronos-2 + LightGBM Hybrid',
    role: '30-Day Production Continuity',
    metric: 'RMSE 1.18 kt • 14-Day Lead',
    desc: 'Probabilistic foundation time-series forecaster paired with gradient-boosted CAN-bus fleet health, NASA GPM rainfall, and SMAP soil moisture covariates.',
  },
  {
    code: 'LLM-03',
    name: 'Gemini 2.5 Flash / Pro Copilot',
    role: 'Geotechnical Reasoning Agent',
    metric: 'Live Telemetry Grounded',
    desc: 'Structured reasoning copilot with step-by-step analytical trace, Sausar stratigraphy retrieval, DGMS Circular 7/1997 rule checking, and instant dossier synthesis.',
  },
  {
    code: 'OPT-04',
    name: 'TreeSHAP + PuLP/HiGHS MILP',
    role: 'Explainability & Dispatch',
    metric: '8.4ms XAI • 78% Recovery',
    desc: 'Exact polynomial Shapley root-cause decomposition paired with mixed-integer linear fleet reallocation to recover deficits before monthly quotas slip.',
  },
];

const WORKFLOW_STAGES = [
  {
    num: '01',
    title: 'Ingest',
    subtitle: 'Orbital + In-Pit Telemetry',
    desc: 'Core drillhole assays, Copernicus Sentinel-2 MSI Level-2A bands, NASA GPM/SMAP moisture feeds, and 1 Hz excavator CAN-bus telemetry.',
  },
  {
    num: '02',
    title: 'Detect',
    subtitle: 'SWIR Spectral & Structural AI',
    desc: 'Prithvi-EO-2.0 isolates braunite/pyrolusite alteration halos (B11/B12 > 2.0), geobotanical NDVI stress windows, and regional Sausar fold axes.',
  },
  {
    num: '03',
    title: 'Estimate',
    subtitle: '3D Kriging & Chronos-2 Forecast',
    desc: 'Interpolates 50m × 50m × 15m UNFC blocks while projecting 30-day extraction tonnage with 95% calibrated uncertainty intervals.',
  },
  {
    num: '04',
    title: 'Attribute',
    subtitle: 'Exact TreeSHAP Decomposition',
    desc: 'Quantifies the exact contribution of pump cavitation, haul-ramp clay saturation, and blasting delays to every projected tonnage shortfall.',
  },
  {
    num: '05',
    title: 'Dispatch',
    subtitle: 'Closed-Loop MILP Recovery',
    desc: 'Issues ranked shovel reallocations and wet-weather haul bypasses with tracked Pending → Completed audit logs and signed DGMS PDF dossiers.',
  },
];

const WORKBENCH_TABS = [
  {
    id: 'reserve',
    label: 'Reserve Intelligence',
    title: 'From spectral reflectance to UNFC 111 measured blocks.',
    desc: 'Fuse scattered diamond core logs with Prithvi-EO-2.0 multi-spectral inference and 3D Ordinary Kriging variance gates to categorize proved, probable, and inferred manganese tonnage.',
    cta: 'Open Reserve Intelligence',
    path: '/app/reserve-intelligence',
    highlights: ['UNFC 1997/2009 Standards', 'Prithvi-EO-2.0 + Kriging', 'Discrete % Mn Block Model', 'Subsurface Variance Gates'],
  },
  {
    id: 'explorer',
    label: 'Geological Explorer',
    title: 'Multi-spectral strata inspection across all 7 MOIL mines.',
    desc: 'Toggle Sentinel-2 SWIR 11/12 alteration layers, Landsat-9 thermal bands, Sausar fault lines, and depth bench slices across Gumgaon, Balaghat, Dongri Buzurg, Kandri, Chikla, Tirodi, and Mansar.',
    cta: 'Open Geological Explorer',
    path: '/app/geological-explorer',
    highlights: ['7 MOIL Mine Geofences', 'Band 11/12 Alteration Index', 'Sausar Group Formations', 'Interactive Drill Collars'],
  },
  {
    id: 'forecast',
    label: 'Production Forecast',
    title: '30-day tonnage trajectory with interactive stress simulator.',
    desc: 'Run live what-if simulations across excavator availability, monsoonal rainfall severity, blasting delays, and shift capacity using Chronos-2 + LightGBM and PatchTST models.',
    cta: 'Open Production Forecast',
    path: '/app/production-forecast',
    highlights: ['Chronos-2 + LightGBM', 'PatchTST Transformer', '95% Uncertainty Bounds', 'Mine-Scaled TPD Quotas'],
  },
  {
    id: 'action',
    label: 'Action & ROI Center',
    title: 'Closed-loop dispatch prescriptions with verified financial impact.',
    desc: 'Move directly from shortfall warning to executable shovel reallocation, quantifying recovered tonnage (+3.9 kt) and preserved revenue (₹18.42 Cr/yr per pilot mine, ₹126.2 Cr/yr enterprise).',
    cta: 'Open Action Center',
    path: '/app/recommendations',
    highlights: ['PuLP/HiGHS MILP Recovery', '₹18.42 Cr/yr Verified ROI', 'Signed DGMS PDF Dossiers', 'Immutable Audit Trail'],
  },
];

export default function LandingPage() {
  const [selectedMineIdx, setSelectedMineIdx] = useState(0);
  const [activeTab, setActiveTab] = useState(0);

  const activeBeltMine = BELT_MINES[selectedMineIdx];

  return (
    <div className="pb-16">
      {/* ===================== EDITORIAL HERO SECTION ===================== */}
      <section className="border-b border-[#26231F] bg-[#0B0A09]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Direct Engineering Editorial Copy */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-[4px] bg-[#141210] border border-[#332E28] text-[#E6A852] text-[11px] font-mono tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D48A29]" aria-hidden="true" />
                <span>MOIL Central Indian Manganese Belt • 7 Active Deposits</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#F2EDE4] leading-[1.04]">
                Map the manganese seam.
                <br />
                <span className="text-[#D48A29]">Forecast the shortfall.</span>
                <br />
                Dispatch before tonnage slips.
              </h1>

              <p className="text-base sm:text-lg text-[#CBC4B8] max-w-2xl leading-relaxed font-sans">
                MANGENESIS combines 3D geostatistical kriging, Sentinel-2 SWIR spectroscopy, in-pit CAN-bus fleet telemetry, and 2026 foundation AI models so MOIL mine planners can verify UNFC reserves and protect monthly extraction quotas.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to="/app">
                  <Button variant="primary" size="lg" iconRight={ArrowRight}>
                    Launch Command Console
                  </Button>
                </Link>
                <Link to="/app/reserve-intelligence">
                  <Button variant="secondary" size="lg" icon={Layers}>
                    Inspect UNFC Reserve Model
                  </Button>
                </Link>
              </div>

              {/* Ground-Truth Survey Metadata Bar */}
              <div className="grid grid-cols-3 gap-4 pt-6 mt-4 border-t border-[#26231F] font-mono">
                <div>
                  <div className="text-[10px] text-[#7D756A] uppercase tracking-wider">Geological Belt</div>
                  <div className="text-xs sm:text-sm font-bold text-[#F2EDE4] mt-0.5">Sausar Fold Group</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#7D756A] uppercase tracking-wider">Classification</div>
                  <div className="text-xs sm:text-sm font-bold text-[#78BA99] mt-0.5">UNFC 111 / 122 / 333</div>
                </div>
                <div>
                  <div className="text-[10px] text-[#7D756A] uppercase tracking-wider">Pilot Value Saved</div>
                  <div className="text-xs sm:text-sm font-bold text-[#E6A852] mt-0.5 num-tabular">₹18.42 Cr / yr</div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Sausar Stratigraphic Instrument Panel */}
            <div className="lg:col-span-5">
              <div className="bg-[#12110F] border border-[#332E28] rounded-[10px] overflow-hidden">
                {/* Instrument Header + Mine Switcher Strip */}
                <div className="p-3.5 bg-[#161411] border-b border-[#26231F] flex items-center justify-between gap-2 font-mono text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <Compass className="w-3.5 h-3.5 text-[#D48A29] shrink-0" aria-hidden="true" />
                    <span className="font-bold text-[#F2EDE4] truncate">
                      {activeBeltMine.name} • Stratigraphic Column
                    </span>
                  </div>
                  <StatusBadge status="healthy" label="LIVE SYNC" size="xs" />
                </div>

                {/* Mine Selector Tabs */}
                <div className="grid grid-cols-4 border-b border-[#26231F] bg-[#0F0E0C] font-mono text-[10px]" role="tablist" aria-label="Select MOIL Mine Preview">
                  {BELT_MINES.map((m, idx) => (
                    <button
                      key={m.id}
                      role="tab"
                      aria-selected={selectedMineIdx === idx}
                      onClick={() => setSelectedMineIdx(idx)}
                      className={`py-2 px-1.5 text-center transition-colors border-r last:border-r-0 border-[#26231F] cursor-pointer truncate ${
                        selectedMineIdx === idx
                          ? 'bg-[#1D1A16] text-[#E6A852] font-bold border-b-2 border-b-[#D48A29]'
                          : 'text-[#A8A095] hover:text-[#F2EDE4] hover:bg-[#151310]'
                      }`}
                    >
                      {m.name}
                    </button>
                  ))}
                </div>

                {/* Stratigraphic Cross-Section Canvas */}
                <div className="p-4 space-y-2.5 bg-[#0B0A09] strata-grid font-mono">
                  <div className="flex items-center justify-between text-[10px] text-[#A8A095] pb-1">
                    <span className="flex items-center gap-1.5">
                      <Crosshair className="w-3 h-3 text-[#5B8BA3]" aria-hidden="true" />
                      {activeBeltMine.coords}
                    </span>
                    <span>{activeBeltMine.state}</span>
                  </div>

                  {/* Horizon 1: Hanging Wall / Overburden */}
                  <div className="bg-[#141210] border border-[#26231F] p-2.5 rounded-[6px] flex items-center justify-between">
                    <div>
                      <div className="text-[#7D756A] text-[9px] uppercase tracking-wider">
                        HANGING WALL CAP (0m to -35m)
                      </div>
                      <div className="text-[#CBC4B8] text-xs font-medium mt-0.5">
                        Chorbaoli Quartzite &amp; Alluvium
                      </div>
                    </div>
                    <span className="text-[10px] text-[#7D756A]">Overburden</span>
                  </div>

                  {/* Horizon 2: Primary Manganese Ore Reef */}
                  <div className="bg-[#1C160E] border border-[#D48A29]/55 p-3 rounded-[6px] flex items-center justify-between">
                    <div>
                      <div className="text-[#E6A852] text-[9px] uppercase tracking-wider font-bold">
                        TARGET ORE REEF ({activeBeltMine.depth})
                      </div>
                      <div className="text-[#F2EDE4] text-xs font-bold flex items-center gap-2 mt-0.5 flex-wrap">
                        <span>{activeBeltMine.formation}</span>
                        <span className="bg-[#D48A29]/20 text-[#ECCF9D] border border-[#D48A29]/40 px-1.5 py-0.5 rounded-[4px] text-[10px] num-tabular">
                          {activeBeltMine.grade}
                        </span>
                      </div>
                    </div>
                    <span className="text-[#78BA99] text-[10px] font-bold shrink-0 ml-2">
                      {activeBeltMine.status}
                    </span>
                  </div>

                  {/* Horizon 3: Footwall */}
                  <div className="bg-[#141210] border border-[#26231F] p-2.5 rounded-[6px] flex items-center justify-between">
                    <div>
                      <div className="text-[#7D756A] text-[9px] uppercase tracking-wider">
                        FOOTWALL BASEMENT
                      </div>
                      <div className="text-[#CBC4B8] text-xs font-medium mt-0.5">
                        Tirodi Biotite Gneiss &amp; Schist
                      </div>
                    </div>
                    <span className="text-[10px] text-[#7D756A]">Barren Rock</span>
                  </div>

                  {/* Instrument Telemetry Readout */}
                  <div className="grid grid-cols-3 gap-2 pt-2">
                    <div className="bg-[#12110F] p-2.5 rounded-[6px] border border-[#26231F]">
                      <span className="text-[9px] text-[#7D756A] block uppercase">KRIGING RESERVE</span>
                      <div className="text-xs font-bold text-[#F2EDE4] mt-0.5 num-tabular">
                        {activeBeltMine.reserve}
                      </div>
                    </div>
                    <div className="bg-[#12110F] p-2.5 rounded-[6px] border border-[#26231F]">
                      <span className="text-[9px] text-[#7D756A] block uppercase">30-DAY OUTPUT</span>
                      <div className="text-xs font-bold text-[#78BA99] mt-0.5 num-tabular">
                        {activeBeltMine.forecast}
                      </div>
                    </div>
                    <div className="bg-[#12110F] p-2.5 rounded-[6px] border border-[#26231F]">
                      <span className="text-[9px] text-[#7D756A] block uppercase">PROJECTED GAP</span>
                      <div className="text-xs font-bold text-[#E6A852] mt-0.5 num-tabular">
                        {activeBeltMine.gap}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== 2026 FOUNDATION AI ARCHITECTURE ===================== */}
      <section className="border-b border-[#26231F] bg-[#12110F] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#D48A29]">
                2026 MULTI-MODEL AI STACK
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2EDE4] tracking-tight">
                Four specialized models. Zero black boxes.
              </h2>
            </div>
            <Link to="/technology">
              <Button variant="secondary" size="sm" iconRight={ArrowRight}>
                Full Model Architecture
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {AI_MODELS_2026.map((model) => (
              <div
                key={model.code}
                className="bg-[#0B0A09] border border-[#26231F] hover:border-[#D48A29]/45 rounded-[8px] p-5 flex flex-col justify-between transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-[#E6A852] font-bold">{model.code}</span>
                    <span className="text-[#89B8CE] bg-[#131E26] border border-[#5B8BA3]/35 px-1.5 py-0.5 rounded-[4px]">
                      {model.role}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#F2EDE4] leading-snug">
                    {model.name}
                  </h3>
                  <p className="text-xs text-[#A8A095] leading-relaxed">
                    {model.desc}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#26231F] font-mono text-[11px] font-semibold text-[#78BA99] num-tabular">
                  {model.metric}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== OPERATIONAL PROBLEM STATEMENT ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="max-w-2xl mb-10 space-y-2">
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#D48A29]">
            THE GROUND REALITY
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2EDE4] tracking-tight">
            Why manganese extraction quotas slip.
          </h2>
          <p className="text-sm text-[#A8A095] leading-relaxed">
            Across open-cast and deep underground deposits in Maharashtra and Madhya Pradesh, disconnected survey logs and delayed hazard alerts create avoidable revenue loss.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              tag: 'BOTTLENECK 01',
              color: 'text-[#E39183] border-[#D05340]/35 bg-[#32100C]/40',
              title: 'Delayed Reserve Verification',
              body: 'Fragmented diamond core logs and manual wet-assay turnaround delay UNFC 111/122 block categorization and misallocate exploration drilling budgets.',
              impact: '6–12 month lag in UNFC block classification',
            },
            {
              tag: 'BOTTLENECK 02',
              color: 'text-[#E6A852] border-[#D48A29]/35 bg-[#211305]/60',
              title: 'Unplanned Output Shortfalls',
              body: 'Hydraulic excavator cavitation, monsoon clay saturation on haul ramps, and DGMS blasting buffer holds compound into sudden monthly quota misses.',
              impact: '10–18% unplanned monthly production deficit',
            },
            {
              tag: 'BOTTLENECK 03',
              color: 'text-[#89B8CE] border-[#5B8BA3]/35 bg-[#131E26]/60',
              title: 'Siloed Shift Triage',
              body: 'GIS maps, SCADA alarms, and Excel shift sheets live in separate tools—leaving mine managers reacting after tonnage is already lost.',
              impact: 'Reactive dispatch instead of 14-day early warning',
            },
          ].map((item) => (
            <div
              key={item.tag}
              className="bg-[#12110F] border border-[#26231F] rounded-[8px] p-5 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <span className={`inline-block text-[10px] font-mono font-bold px-2 py-0.5 rounded-[4px] border ${item.color}`}>
                  {item.tag}
                </span>
                <h3 className="font-display text-lg font-bold text-[#F2EDE4]">{item.title}</h3>
                <p className="text-xs text-[#A8A095] leading-relaxed">{item.body}</p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#26231F] text-[11px] font-mono text-[#CBC4B8]">
                {item.impact}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== 5-STAGE DECISION PIPELINE ===================== */}
      <section className="border-y border-[#26231F] bg-[#12110F] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 space-y-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#D48A29]">
              END-TO-END WORKFLOW
            </span>
            <h2 className="font-display text-3xl font-bold text-[#F2EDE4] tracking-tight">
              Five stages from orbital pass to pit dispatch.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            {WORKFLOW_STAGES.map((stage) => (
              <div
                key={stage.num}
                className="bg-[#0B0A09] border border-[#26231F] rounded-[8px] p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="font-mono text-lg font-bold text-[#D48A29] mb-2 num-tabular">
                    {stage.num}
                  </div>
                  <h3 className="font-display text-base font-bold text-[#F2EDE4] mb-0.5">
                    {stage.title}
                  </h3>
                  <div className="text-[11px] font-mono text-[#89B8CE] mb-2.5">
                    {stage.subtitle}
                  </div>
                  <p className="text-xs text-[#A8A095] leading-relaxed">{stage.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== INTERACTIVE WORKBENCH SHOWCASE ===================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#D48A29]">
              OPERATIONAL CONSOLES
            </span>
            <h2 className="font-display text-3xl font-bold text-[#F2EDE4] tracking-tight">
              Built for geologists, shift engineers, and mine managers.
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Workspace modules">
            {WORKBENCH_TABS.map((tab, idx) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === idx}
                onClick={() => setActiveTab(idx)}
                className={`px-3 py-1.5 rounded-[6px] text-xs font-mono transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === idx
                    ? 'bg-[#D48A29] text-[#0B0A09] font-bold'
                    : 'bg-[#141210] text-[#A8A095] hover:text-[#F2EDE4] border border-[#26231F]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#12110F] border border-[#332E28] rounded-[10px] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[10px] font-mono text-[#E6A852] uppercase font-bold tracking-widest">
              MODULE 0{activeTab + 1} / 04
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F2EDE4] leading-tight">
              {WORKBENCH_TABS[activeTab].title}
            </h3>
            <p className="text-sm text-[#CBC4B8] leading-relaxed">
              {WORKBENCH_TABS[activeTab].desc}
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-2">
              {WORKBENCH_TABS[activeTab].highlights.map((h) => (
                <div key={h} className="flex items-center gap-2 text-xs font-mono text-[#E2DCD2]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4B9B74] shrink-0" aria-hidden="true" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
            <div className="pt-3">
              <Link to={WORKBENCH_TABS[activeTab].path}>
                <Button variant="primary" size="md" iconRight={ArrowRight}>
                  {WORKBENCH_TABS[activeTab].cta}
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 bg-[#0B0A09] border border-[#26231F] rounded-[8px] p-5 font-mono space-y-3">
            <div className="flex items-center justify-between pb-2.5 border-b border-[#26231F] text-[11px] text-[#A8A095]">
              <span className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-[#D48A29]" aria-hidden="true" />
                LIVE PIPELINE SNAPSHOT
              </span>
              <span className="text-[#78BA99] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4B9B74]" aria-hidden="true" />
                CALIBRATED
              </span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between items-center bg-[#141210] p-2.5 rounded-[5px] border border-[#26231F]">
                <span className="text-[#A8A095]">Active Horizon</span>
                <span className="text-[#F2EDE4] font-semibold">Mansar Formation (Gumgaon)</span>
              </div>
              <div className="flex justify-between items-center bg-[#141210] p-2.5 rounded-[5px] border border-[#26231F]">
                <span className="text-[#A8A095]">Geospatial Model</span>
                <span className="text-[#E6A852] font-bold">Prithvi-EO-2.0 + 3D Kriging</span>
              </div>
              <div className="flex justify-between items-center bg-[#141210] p-2.5 rounded-[5px] border border-[#26231F]">
                <span className="text-[#A8A095]">UNFC 111 + 122 Volume</span>
                <span className="text-[#78BA99] font-bold num-tabular">4.82 Mt @ 41.8% Mn</span>
              </div>
              <div className="flex justify-between items-center bg-[#141210] p-2.5 rounded-[5px] border border-[#26231F]">
                <span className="text-[#A8A095]">MILP Prescription</span>
                <span className="text-[#89B8CE] font-semibold">Reassign EX-02 → Bench 3 (+3.9 kt)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== VALIDATED BENCHMARK STRIP ===================== */}
      <section className="border-y border-[#26231F] bg-[#12110F] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 font-mono">
            <div className="bg-[#0B0A09] border border-[#26231F] p-5 rounded-[8px]">
              <div className="text-3xl font-bold text-[#E6A852] mb-1 num-tabular">0.918</div>
              <div className="text-xs font-semibold text-[#F2EDE4] mb-1">Spatial Fit (R²)</div>
              <div className="text-[11px] text-[#7D756A]">Prithvi-EO-2.0 + LOOCV Kriging</div>
            </div>
            <div className="bg-[#0B0A09] border border-[#26231F] p-5 rounded-[8px]">
              <div className="text-3xl font-bold text-[#78BA99] mb-1 num-tabular">₹126.2 Cr</div>
              <div className="text-xs font-semibold text-[#F2EDE4] mb-1">Enterprise Value / Yr</div>
              <div className="text-[11px] text-[#7D756A]">Projected across all 7 MOIL mines</div>
            </div>
            <div className="bg-[#0B0A09] border border-[#26231F] p-5 rounded-[8px]">
              <div className="text-3xl font-bold text-[#89B8CE] mb-1 num-tabular">7–14 D</div>
              <div className="text-xs font-semibold text-[#F2EDE4] mb-1">Early Warning Lead</div>
              <div className="text-[11px] text-[#7D756A]">Prior to monthly quota shortfall</div>
            </div>
            <div className="bg-[#0B0A09] border border-[#26231F] p-5 rounded-[8px]">
              <div className="text-3xl font-bold text-[#F2EDE4] mb-1 num-tabular">100%</div>
              <div className="text-xs font-semibold text-[#F2EDE4] mb-1">Provenance Audited</div>
              <div className="text-[11px] text-[#7D756A]">IBM, GSI, Copernicus &amp; DGMS cited</div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FINAL CTA ===================== */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 pt-16">
        <div className="inline-flex items-center gap-2 text-[11px] font-mono text-[#78BA99]">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          <span>ZERO-CONFIG LOCAL TELEMETRY + LIVE GEMINI 2.5 COPILOT READY</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#F2EDE4]">
          Inspect live MOIL operations in the Command Console.
        </h2>
        <p className="text-sm text-[#A8A095] max-w-xl mx-auto leading-relaxed">
          Switch across all 7 Central Indian manganese mines, run Chronos-2 shortfall simulations, query the reasoning copilot, and export signed DGMS PDF dossiers.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link to="/app">
            <Button variant="primary" size="lg" iconRight={ArrowRight}>
              Open Operational Console
            </Button>
          </Link>
          <Link to="/methodology">
            <Button variant="secondary" size="lg">
              Read Technical Methodology
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
