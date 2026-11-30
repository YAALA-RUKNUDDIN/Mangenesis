import { forwardRef } from 'react';
import { Loader2 } from 'lucide-react';

/**
 * MANGENESIS Tactile Engineering Button
 * Solid flat mineral surfaces, 1px hairline borders, crisp ochre primary CTA.
 * Zero neon glow, zero gradients.
 */
const Button = forwardRef(function Button(
  {
    children,
    variant = 'secondary',
    size = 'md',
    className = '',
    disabled = false,
    loading = false,
    icon: Icon,
    iconRight: IconRight,
    onClick,
    type = 'button',
    ...props
  },
  ref
) {
  const baseStyles =
    'group relative inline-flex items-center justify-center font-medium transition-colors duration-150 ease-out select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 focus-visible:ring-offset-1 focus-visible:ring-offset-[#0B0A09] disabled:opacity-40 disabled:pointer-events-none active:translate-y-[1px] cursor-pointer';

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 rounded-[6px] gap-1.5 font-mono',
    md: 'text-xs px-4 py-2 rounded-[6px] gap-2 font-mono font-semibold',
    lg: 'text-xs px-5 py-2.5 rounded-[6px] gap-2 font-mono font-semibold tracking-wide',
    text: 'text-xs px-1.5 py-0.5 rounded gap-1.5 font-mono',
  };

  const variantStyles = {
    // Solid Mineral Ochre primary CTA (high contrast dark ink on ochre)
    primary:
      'bg-[#D48A29] text-[#0B0A09] border border-[#E6A852] hover:bg-[#E09A3D] hover:border-[#ECCF9D] font-semibold',
    // Basalt secondary control
    secondary:
      'bg-[#151310] text-[#E2DCD2] border border-[#332E28] hover:bg-[#201D19] hover:border-[#474038] hover:text-[#F2EDE4]',
    // Minimal text control
    tertiary:
      'bg-transparent text-[#A8A095] hover:text-[#E6A852] hover:underline decoration-[#D48A29]/60 underline-offset-4 active:translate-y-0 p-0',
    // Survey Steel accent control
    intelligence:
      'bg-[#131E26] text-[#BAD3DE] border border-[#5B8BA3]/45 hover:bg-[#1B2B36] hover:border-[#89B8CE]/70 hover:text-[#F2EDE4]',
    // Ghost
    ghost:
      'bg-transparent text-[#A8A095] hover:text-[#F2EDE4] hover:bg-[#181613] border border-transparent hover:border-[#26231F]',
    // Oxide Vermilion danger
    danger:
      'bg-[#32100C]/70 text-[#F0BFB6] border border-[#D05340]/45 hover:bg-[#521D16] hover:border-[#D86A58]/70',
    destructive:
      'bg-[#32100C]/70 text-[#F0BFB6] border border-[#D05340]/45 hover:bg-[#521D16] hover:border-[#D86A58]/70',
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[variant === 'tertiary' ? 'text' : size]} ${variantStyles[variant] || variantStyles.secondary} ${className}`}
      {...props}
    >
      {loading ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
      ) : Icon ? (
        <Icon className="w-3.5 h-3.5 shrink-0" />
      ) : null}
      <span>{children}</span>
      {!loading && IconRight ? (
        <IconRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
      ) : null}
    </button>
  );
});

export default Button;
