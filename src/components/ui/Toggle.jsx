/**
 * Toggle — a styled toggle switch for boolean settings.
 */
export default function Toggle({
  checked = false,
  onChange,
  label,
  size = 'md',
  className = '',
  disabled = false,
}) {
  const sizes = {
    sm: { track: 'w-8 h-4', thumb: 'w-3.5 h-3.5', translate: 'translate-x-4' },
    md: { track: 'w-11 h-6', thumb: 'w-5 h-5', translate: 'translate-x-5' },
    lg: { track: 'w-14 h-7', thumb: 'w-6 h-6', translate: 'translate-x-7' },
  };

  const s = sizes[size] || sizes.md;

  return (
    <label
      className={`inline-flex items-center gap-3 cursor-pointer select-none ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
    >
      <button
        role="switch"
        type="button"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => !disabled && onChange?.(!checked)}
        className={`relative inline-flex shrink-0 ${s.track} rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary/30 cursor-pointer ${
          checked ? 'bg-accent-primary' : 'bg-[var(--bg-secondary)] border border-[var(--border-primary)]'
        }`}
      >
        <span
          className={`inline-block ${s.thumb} rounded-full bg-white shadow-md transition-transform duration-200 ${
            checked ? s.translate : 'translate-x-0.5'
          }`}
          style={{ marginTop: '1px' }}
        />
      </button>
      {label && (
        <span className="text-sm font-medium text-[var(--text-primary)]">
          {label}
        </span>
      )}
    </label>
  );
}
