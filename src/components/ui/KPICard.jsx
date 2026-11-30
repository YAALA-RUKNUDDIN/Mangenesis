import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import ProvenanceBadge from './ProvenanceBadge';

/**
 * Enterprise Metric / KPI Card with Scientific Provenance Metadata
 * Warm mineral basalt surface, hairline border, zero purple / zero neon glow.
 */
export default function KPICard({
  title,
  value,
  unit,
  uncertainty,
  provenance,
  trend,
  context,
  timestamp,
  icon: Icon,
  variant = 'default',
  className = '',
  onClick,
}) {
  const variantBorders = {
    default: 'border-[#26231F] hover:border-[#332E28]',
    mineral: 'border-[#D48A29]/35 hover:border-[#D48A29]/60',
    intelligence: 'border-[#5B8BA3]/35 hover:border-[#5B8BA3]/60',
    danger: 'border-[#D05340]/35 hover:border-[#D05340]/60',
    warning: 'border-[#D48A29]/35 hover:border-[#D48A29]/60',
    healthy: 'border-[#4B9B74]/35 hover:border-[#4B9B74]/60',
  };

  const iconColors = {
    default: 'text-[#A8A095] bg-[#181613] border-[#26231F]',
    mineral: 'text-[#E6A852] bg-[#D48A29]/12 border-[#D48A29]/30',
    intelligence: 'text-[#89B8CE] bg-[#5B8BA3]/12 border-[#5B8BA3]/30',
    danger: 'text-[#E39183] bg-[#D05340]/12 border-[#D05340]/30',
    warning: 'text-[#E6A852] bg-[#D48A29]/12 border-[#D48A29]/30',
    healthy: 'text-[#78BA99] bg-[#4B9B74]/12 border-[#4B9B74]/30',
  };

  return (
    <div
      onClick={onClick}
      className={`bg-[#12110F] border rounded-[10px] p-4 transition-colors flex flex-col justify-between overflow-hidden ${variantBorders[variant] || variantBorders.default} ${
        onClick ? 'cursor-pointer hover:bg-[#181613]' : ''
      } ${className}`}
    >
      <div className="min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <span className="text-[11px] font-medium text-[#A8A095] uppercase tracking-wider font-mono truncate">
            {title}
          </span>
          {Icon && (
            <div className={`p-1.5 rounded-[5px] border shrink-0 ${iconColors[variant] || iconColors.default}`}>
              <Icon className="w-3.5 h-3.5" />
            </div>
          )}
        </div>

        <div className="my-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-1.5">
            <span className="text-2xl lg:text-3xl font-bold font-mono text-[#F2EDE4] tracking-tight num-tabular">
              {value}
            </span>
            {unit && <span className="text-xs font-mono text-[#A8A095] font-normal">{unit}</span>}
            {uncertainty && uncertainty.length <= 12 && (
              <span
                className="text-[10px] font-mono font-semibold text-[#E5DCCD] bg-[#C7A97C]/15 px-1.5 py-0.5 rounded-[4px] border border-[#C7A97C]/35 shrink-0"
                title="Statistical Uncertainty Interval"
              >
                {uncertainty}
              </span>
            )}
          </div>
          {uncertainty && uncertainty.length > 12 && (
            <div className="mt-1">
              <span
                className="inline-block text-[10px] font-mono font-medium text-[#E5DCCD] bg-[#C7A97C]/15 px-1.5 py-0.5 rounded-[4px] border border-[#C7A97C]/35 truncate max-w-full"
                title="Statistical Uncertainty / Sensitivity Range"
              >
                {uncertainty}
              </span>
            </div>
          )}
        </div>

        {provenance && (
          <div className="mt-2.5 w-full min-w-0 overflow-hidden">
            <ProvenanceBadge
              tier={provenance.tier || provenance.type}
              type={provenance.type || provenance.tier}
              source={provenance.source}
              model={provenance.model}
              uncertainty={provenance.uncertainty}
              size="xs"
            />
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-2.5 border-t border-[#26231F] text-[11px]">
        {trend ? (
          <span
            className={`inline-flex items-center gap-1 font-mono font-medium ${
              trend.positive === true
                ? 'text-[#78BA99]'
                : trend.positive === false
                ? 'text-[#E39183]'
                : 'text-[#A8A095]'
            }`}
          >
            {trend.positive === true ? (
              <TrendingUp className="w-3 h-3" />
            ) : trend.positive === false ? (
              <TrendingDown className="w-3 h-3" />
            ) : (
              <Minus className="w-3 h-3" />
            )}
            {trend.value}
          </span>
        ) : context ? (
          <span className="text-[#A8A095] truncate text-[11px]">{context}</span>
        ) : (
          <span className="text-[#7D756A] font-mono text-[10px]">Verified Metric</span>
        )}

        {timestamp && (
          <span className="text-[10px] text-[#7D756A] font-mono shrink-0">{timestamp}</span>
        )}
      </div>
    </div>
  );
}
