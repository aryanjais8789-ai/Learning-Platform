/**
 * Input — styled text input with optional label, icon, and error state.
 */
import { forwardRef } from 'react';

const Input = forwardRef(function Input(
  {
    label,
    error,
    icon: Icon,
    className = '',
    type = 'text',
    ...props
  },
  ref
) {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]">
            <Icon size={18} />
          </div>
        )}
        <input
          ref={ref}
          type={type}
          className={`w-full rounded-xl border bg-[var(--bg-input)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent-primary/30 focus:border-[var(--border-focus)] ${
            Icon ? 'pl-10 pr-4' : 'px-4'
          } py-2.5 text-sm ${
            error
              ? 'border-accent-danger focus:ring-accent-danger/30'
              : 'border-[var(--border-primary)]'
          }`}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-xs text-accent-danger">{error}</p>
      )}
    </div>
  );
});

export default Input;
