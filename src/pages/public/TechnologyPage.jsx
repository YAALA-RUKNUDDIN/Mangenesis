import { Link } from 'react-router-dom';
import { Cpu, ArrowRight } from 'lucide-react';
import Button from '../../components/ui/Button';

export default function TechnologyPage() {
  const stack = [
    {
      category: 'Geospatial Foundation AI & Remote Sensing',
      tech: 'Prithvi-EO-2.0, Copernicus Sentinel-2 MSI, USGS Landsat-9 TIRS, NASA SRTM, Leaflet GIS',
      desc: 'Multi-spectral earth observation vision transformer paired with SWIR Band 11/12 alteration indices, geobotanical NDVI stress detection, and terrain slope models.',
    },
    {
      category: 'Geostatistics & 3D Block Modeling',
      tech: 'PyKrige, SciPy, 3D Ordinary Kriging, XGBoost 3.0, UNFC 1997/2009 Standards',
      desc: 'Discrete volumetric estimation interpolating manganese grade percentages across 50m × 50m × 15m blocks with strict variogram variance gates (σ² ≤ 0.10).',
    },
    {
      category: 'Time-Series Continuity & Prescriptive AI',
      tech: 'Chronos-2 Foundation Forecaster, PatchTST, LightGBM, Exact TreeSHAP, PuLP / HiGHS MILP',
      desc: 'Probabilistic 30-day tonnage projections with exact polynomial Shapley root-cause attributions and sub-120ms fleet reallocation optimization.',
    },
    {
      category: 'Reasoning Copilot & Multimodal Synthesis',
      tech: 'Google Gemini 2.5 Flash / 2.5 Pro / 3 Flash Preview + Local Geotechnical Knowledge Engine',
      desc: 'Grounded domain copilot with inspectable reasoning traces, Sausar stratigraphy retrieval, DGMS Circular 7/1997 rule checks, and signed PDF dossier export.',
    },
    {
      category: 'Frontend, Security & Persistence',
      tech: 'React 19, Vite 8 (Route Code-Splitting), Tailwind CSS, Supabase PostgreSQL / PostGIS',
      desc: 'Warm mineral obsidian cockpit designed for high-contrast shift legibility, strict XSS sanitization, WCAG AA accessibility, and immutable audit logging.',
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
      <div className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] bg-[#131E26] border border-[#5B8BA3]/35 text-[#89B8CE] text-[11px] font-mono">
          <Cpu className="w-3.5 h-3.5 text-[#6A9DB5]" aria-hidden="true" />
          <span>2026 FOUNDATION AI &amp; GEOSPATIAL ARCHITECTURE</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F2EDE4]">
          Technology &amp; Systems Architecture
        </h1>
        <p className="text-base text-[#CBC4B8] leading-relaxed">
          Engineered for low-latency inference, transparent provenance, and fault-tolerant multi-mine deployment across all 7 MOIL Central Indian extraction clusters.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {stack.map((item, idx) => (
          <div
            key={item.category}
            className="bg-[#12110F] border border-[#26231F] rounded-[10px] p-6 space-y-3"
          >
            <span className="text-[10px] font-mono text-[#E6A852] uppercase font-bold tracking-widest">
              LAYER 0{idx + 1}
            </span>
            <h2 className="font-display text-lg font-bold text-[#F2EDE4]">{item.category}</h2>
            <div className="text-xs font-mono text-[#89B8CE] bg-[#0B0A09] px-3 py-2 rounded-[6px] border border-[#26231F]">
              {item.tech}
            </div>
            <p className="text-xs text-[#A8A095] leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-[#12110F] border border-[#332E28] rounded-[10px] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="font-display text-xl font-bold text-[#F2EDE4]">
            Verify Live Pipeline Health &amp; Latency
          </h2>
          <p className="text-xs text-[#A8A095] max-w-xl">
            Inspect telemetry latency benchmarks, data completeness, and sensor calibration lineage in real time.
          </p>
        </div>
        <Link to="/app/data-health" className="shrink-0">
          <Button variant="primary" size="md" iconRight={ArrowRight}>
            Inspect Data Health
          </Button>
        </Link>
      </div>
    </div>
  );
}
