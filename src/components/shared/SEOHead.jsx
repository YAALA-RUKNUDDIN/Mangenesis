import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_ORIGIN = 'https://mangenesis-v2.vercel.app';

const ROUTE_SEO = {
  '/': {
    title: 'MANGENESIS — Manganese Reserve Intelligence & Production Continuity AI | MOIL',
    description:
      'Enterprise geospatial AI platform for MOIL Limited. Combines Prithvi-EO-2.0, 3D Ordinary Kriging, Chronos-2 forecasting, and Gemini 2.5 reasoning across 7 Central Indian manganese mines.',
  },
  '/methodology': {
    title: 'Methodology — 5-Stage Geostatistical & AI Pipeline | MANGENESIS',
    description:
      'Explore the 5-stage MANGENESIS methodology: Sentinel-2 SWIR feature engineering, Prithvi-EO-2.0 embeddings, 3D Ordinary Kriging UNFC 111/122 modeling, Chronos-2 forecasting, and MILP recovery.',
  },
  '/technology': {
    title: 'Technology & 2026 Foundation AI Stack | MANGENESIS',
    description:
      'Technical systems architecture powering MANGENESIS: Prithvi-EO-2.0, Chronos-2 + LightGBM, Gemini 2.5 Flash/Pro, Exact TreeSHAP, PuLP/HiGHS MILP, React 19, and PostGIS.',
  },
  '/data-sources': {
    title: 'Verified Scientific Data Repositories & Provenance | MANGENESIS',
    description:
      'Auditable public data lineage: IBM India, GSI NGDR, MOIL Limited annual returns, Copernicus Sentinel-2, NASA GPM/SMAP, USGS Landsat-9, and DGMS safety circulars.',
  },
  '/about': {
    title: 'About MANGENESIS — SIH26009 Ministry of Steel & MOIL Mandate',
    description:
      'Built for Smart India Hackathon SIH26009 to strengthen India’s critical manganese supply chain across MOIL Limited’s Nagpur and Balaghat mining belts.',
  },
  '/contact': {
    title: 'Contact & Operational Briefing Request | MANGENESIS',
    description:
      'Request an operational briefing or multi-mine deployment walkthrough for MOIL Limited central Indian manganese operations.',
  },
  '/app': {
    title: 'Operational Command Center | MANGENESIS',
    description:
      'Live multi-mine command console tracking UNFC proved reserves, 30-day production continuity, equipment hazards, and MILP recovery prescriptions.',
  },
  '/app/reserve-intelligence': {
    title: 'Reserve Intelligence & UNFC 111/122 Block Model | MANGENESIS',
    description:
      'Interactive 3D Ordinary Kriging and Prithvi-EO-2.0 manganese reserve mapping with calibrated estimation variance and drillhole verification.',
  },
  '/app/geological-explorer': {
    title: 'Geological Explorer & Sausar Strata Map | MANGENESIS',
    description:
      'Multi-spectral Sentinel-2 SWIR 11/12 exploration console, Sausar Group structural faults, and depth bench filtering across 7 MOIL mines.',
  },
  '/app/drilling-analytics': {
    title: 'Drilling Analytics & Diamond Core Assays | MANGENESIS',
    description:
      'Core drillhole collar repository, RQD rock quality logs, and depth-grade manganese assay profiles across active MOIL mines.',
  },
  '/app/production-forecast': {
    title: 'Production Forecast & Shortfall Simulator | MANGENESIS',
    description:
      'Chronos-2 + LightGBM and PatchTST 30-day extraction forecasting with interactive weather, equipment, and blasting stress simulation.',
  },
  '/app/risk-intelligence': {
    title: 'Production Risk Intelligence & DGMS Matrix | MANGENESIS',
    description:
      'Real-time operational risk radar indexing excavator availability, monsoon haul-road saturation, and DGMS blasting safety buffers.',
  },
  '/app/recommendations': {
    title: 'Action Center & MILP Dispatch Prescriptions | MANGENESIS',
    description:
      'Closed-loop prescriptive fleet reallocations with quantified tonnage recovery, financial preservation, and immutable audit tracking.',
  },
  '/app/roi-dashboard': {
    title: 'Annual ROI & Economic Value Saved (₹18.42 Cr/yr) | MANGENESIS',
    description:
      'Audited financial impact across 5 operational value streams showing ₹18.42 Cr/yr single-mine savings and ₹126.2 Cr/yr MOIL enterprise scale.',
  },
  '/app/reports': {
    title: 'Executive Reports & Signed DGMS PDF Dossiers | MANGENESIS',
    description:
      'Generate and export statutory UNFC reserve, 30-day production continuity, and geotechnical risk audit PDF dossiers.',
  },
  '/app/data-health': {
    title: 'Data Pipeline Health & Telemetry Latency | MANGENESIS',
    description:
      'Live pipeline diagnostics, orbital overpass freshness, sensor completeness, and model calibration verification.',
  },
  '/app/ai-intelligence': {
    title: 'AI Decision Intelligence & TreeSHAP XAI | MANGENESIS',
    description:
      '5-fold cross-validation benchmarks, exact polynomial TreeSHAP root-cause attributions, and operational query console.',
  },
  '/app/settings': {
    title: 'Workspace & Threshold Calibration Settings | MANGENESIS',
    description:
      'Configure geostatistical grade cutoffs, DGMS safety buffers, and telemetry synchronization intervals.',
  },
};

function setMetaTag(attrName, attrValue, content) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function SEOHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
    const meta = ROUTE_SEO[cleanPath] || ROUTE_SEO['/'];
    const canonicalUrl = `${SITE_ORIGIN}${cleanPath === '/' ? '/' : cleanPath}`;

    document.title = meta.title;
    setMetaTag('name', 'description', meta.description);
    setMetaTag('property', 'og:title', meta.title);
    setMetaTag('property', 'og:description', meta.description);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('name', 'twitter:title', meta.title);
    setMetaTag('name', 'twitter:description', meta.description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }, [pathname]);

  return null;
}
