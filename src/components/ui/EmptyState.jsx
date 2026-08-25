import { cn } from '../../lib/cn';

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="py-12 text-center">
      {Icon && (
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
          <Icon size={28} strokeWidth={1.5} />
        </div>
      )}
      {title && <h3 className="text-base font-semibold text-slate-900">{title}</h3>}
      {description && <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
