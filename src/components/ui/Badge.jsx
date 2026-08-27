/**
 * Badge — small label with color variants for tags, counts, and status indicators.
 */
export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  className = '',
}) {
  const variants = {
    default: 'bg-[var(--bg-secondary)] text-[var(--text-secondary)]',
    primary: 'bg-accent-primary/15 text-accent-primary',
    success: 'bg-accent-success/15 text-accent-success',
    warning: 'bg-accent-warning/15 text-accent-warning',
    danger: 'bg-accent-danger/15 text-accent-danger',
    info: 'bg-accent-info/15 text-accent-info',
  };

  const sizes = {
    sm: 'px-1.5 py-0.5 text-[10px]',
    md: 'px-2.5 py-0.5 text-xs',
    lg: 'px-3 py-1 text-sm',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 font-medium rounded-full whitespace-nowrap ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {dot && (
        <span className="w-1.5 h-1.5 rounded-full bg-current" />
      )}
      {children}
    </span>
  );
}
