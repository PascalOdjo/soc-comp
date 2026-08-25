import { cn } from '../../lib/cn';
import { CheckCircle2 } from 'lucide-react';

export default function StatCard({ label, value, hint, variant, icon, tone = 'default' }) {
  const toneStyles = {
    default: null,
    success: 'border-l-emerald-500 bg-gradient-to-br from-emerald-50/50 to-white',
    warning: 'border-l-amber-500 bg-gradient-to-br from-amber-50/50 to-white',
    danger: 'border-l-red-500 bg-gradient-to-br from-red-50/50 to-white',
  };

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md',
        variant === 'society' && 'border-l-4 border-l-society-700',
        variant === 'company' && 'border-l-4 border-l-company-700',
        toneStyles[tone]
      )}
    >
      {icon && (
        <div
          className={cn(
            'absolute right-4 top-4 flex size-9 items-center justify-center rounded-xl',
            variant === 'society' && 'bg-society-50 text-society-700',
            variant === 'company' && 'bg-company-50 text-company-700',
            !variant && 'bg-slate-100 text-slate-600',
            tone === 'success' && '!bg-emerald-100 !text-emerald-700',
            tone === 'warning' && '!bg-amber-100 !text-amber-700'
          )}
        >
          {tone === 'success' ? <CheckCircle2 size={16} /> : icon}
        </div>
      )}
      <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</span>
      <span className="mt-2 block text-3xl font-extrabold tracking-tight text-slate-900">
        {value}
      </span>
      {hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}
    </div>
  );
}
