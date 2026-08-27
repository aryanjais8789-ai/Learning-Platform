/**
 * Card — a themed, reusable card container with optional hover effects.
 */
export default function Card({
  children,
  className = '',
  hover = false,
  padding = true,
  gradient = false,
  onClick,
  ...props
}) {
  const base = 'rounded-2xl border border-[var(--border-primary)] transition-all duration-200';
  const bg = gradient
    ? 'bg-gradient-to-br from-[var(--bg-card)] to-[var(--bg-secondary)]'
    : 'bg-[var(--bg-card)]';
  const hoverClass = hover
    ? 'hover:shadow-lg hover:border-accent-primary/30 hover:scale-[1.01] cursor-pointer'
    : '';
  const pad = padding ? 'p-5' : '';
  const shadow = 'shadow-[var(--shadow-sm)]';

  return (
    <div
      className={`${base} ${bg} ${hoverClass} ${pad} ${shadow} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      {...props}
    >
      {children}
    </div>
  );
}
