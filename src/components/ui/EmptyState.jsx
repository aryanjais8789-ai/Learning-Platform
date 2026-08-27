/**
 * EmptyState — placeholder for empty views with icon, title, description, and optional action.
 */
import Button from './Button';

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  onAction,
  className = '',
}) {
  return (
    <div className={`flex flex-col items-center justify-center py-16 px-6 text-center ${className}`}>
      {Icon && (
        <div className="w-16 h-16 rounded-2xl bg-accent-primary/10 flex items-center justify-center mb-5 animate-float">
          <Icon size={28} className="text-accent-primary" />
        </div>
      )}
      <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
        {title}
      </h3>
      {description && (
        <p className="text-sm text-[var(--text-secondary)] max-w-sm mb-6">
          {description}
        </p>
      )}
      {action && onAction && (
        <Button variant="gradient" onClick={onAction}>
          {action}
        </Button>
      )}
    </div>
  );
}
