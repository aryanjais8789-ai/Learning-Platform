/**
 * ProgressBar — an animated progress bar with optional label and percentage display.
 */
export default function ProgressBar({
  value = 0,
  max = 100,
  label,
  showPercent = true,
  size = 'md',
  color = 'primary',
  className = '',
}) {
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  const heights = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  const colors = {
    primary: 'bg-accent-primary',
    success: 'bg-accent-success',
    warning: 'bg-accent-warning',
    danger: 'bg-accent-danger',
    gradient: '',
  };

  return (
    <div className={`w-full ${className}`}>
      {(label || showPercent) && (
        <div className="flex items-center justify-between mb-1.5">
          {label && (
            <span className="text-sm font-medium text-[var(--text-secondary)]">
              {label}
            </span>
          )}
          {showPercent && (
            <span className="text-sm font-semibold text-[var(--text-primary)]">
              {Math.round(percent)}%
            </span>
          )}
        </div>
      )}
      <div
        className={`w-full ${heights[size]} bg-[var(--bg-secondary)] rounded-full overflow-hidden`}
      >
        <div
          className={`${heights[size]} rounded-full transition-all duration-500 ease-out ${colors[color]}`}
          style={{
            width: `${percent}%`,
            ...(color === 'gradient'
              ? { background: 'var(--gradient-primary)' }
              : {}),
          }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
          aria-label={label || 'Progress'}
        />
      </div>
    </div>
  );
}
