import { ShieldCheck, Satellite, Cpu, Calculator, Activity } from 'lucide-react';

/**
 * Universal Scientific Data Provenance Badge
 * Classifies every metric on Mangenesis into one of 5 verified tiers
 * using the mineral pigment palette (zero purple / zero neon cyan).
 */
export default function ProvenanceBadge({
  tier,
  type,
  source = '',
  model = '',
  uncertainty = '',
  size = 'sm',
  showSource = true,
  showTooltip = true,
  className = '',
}) {
  const shouldShowSource = showSource && showTooltip !== false;
  const configs = {
    government: {
      label: 'Govt Verified',
      defaultSource: 'IBM / MOIL / GSI',
      badgeClass: 'bg-[#4B9B74]/12 border-[#4B9B74]/35 text-[#78BA99]',
      icon: ShieldCheck,
    },
    satellite: {
      label: 'Satellite Data',
      defaultSource: 'Sentinel-2 / GPM',
      badgeClass: 'bg-[#5B8BA3]/12 border-[#5B8BA3]/35 text-[#89B8CE]',
      icon: Satellite,
    },
    prediction: {
      label: 'AI Model',
      defaultSource: model ? `Model: ${model}` : 'Prithvi-EO-2.0 / Kriging',
      badgeClass: 'bg-[#C7A97C]/12 border-[#C7A97C]/35 text-[#E5DCCD]',
      icon: Cpu,
    },
    simulation: {
      label: 'Scenario Sim',
      defaultSource: 'Economic / MILP',
      badgeClass: 'bg-[#D48A29]/12 border-[#D48A29]/35 text-[#E6A852]',
      icon: Calculator,
    },
    observed: {
      label: 'Field Telemetry',
      defaultSource: 'CAN-bus / IoT Sensor',
      badgeClass: 'bg-[#A8A095]/12 border-[#A8A095]/30 text-[#CBC4B8]',
      icon: Activity,
    },
  };

  const raw = (tier || type || 'government').toLowerCase();
  const key =
    raw === 'ai' || raw === 'prediction' ? 'prediction' :
    raw === 'telemetry' || raw === 'observed' ? 'observed' :
    raw === 'satellite' ? 'satellite' :
    raw === 'simulation' ? 'simulation' :
    'government';

  const cfg = configs[key] || configs.government;
  const Icon = cfg.icon;
  const displaySource = source || cfg.defaultSource;

  const sizeClasses = {
    xs: 'text-[9px] px-1.5 py-0.5 gap-1',
    sm: 'text-[10px] px-2 py-0.5 gap-1.5',
    md: 'text-xs px-2.5 py-1 gap-1.5',
  };

  return (
    <div
      className={`flex items-center gap-1.5 w-full min-w-0 overflow-hidden ${className}`}
      title={`${cfg.label}: ${displaySource}${uncertainty ? ` (${uncertainty})` : ''}`}
    >
      <span className={`inline-flex items-center shrink-0 font-mono font-bold uppercase tracking-wider rounded-[4px] border ${cfg.badgeClass} ${sizeClasses[size]}`}>
        <Icon className="w-3 h-3 shrink-0" />
        <span>{cfg.label}</span>
      </span>
      {shouldShowSource && displaySource && (
        <span className="text-[10px] text-[#A8A095] font-mono truncate min-w-0 flex-1">
          • {displaySource}
        </span>
      )}
      {uncertainty && (
        <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-[#0B0A09] text-[#E6A852] shrink-0 border border-[#D48A29]/30">
          {uncertainty}
        </span>
      )}
    </div>
  );
}
