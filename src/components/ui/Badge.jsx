import { cn } from '../../lib/cn';

const variants = {
  pending: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  verified: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  ai: 'bg-blue-50 text-blue-700 ring-1 ring-blue-200',
  society: 'bg-society-100 text-society-700 ring-1 ring-society-100',
  company: 'bg-company-100 text-company-700 ring-1 ring-company-100',
};

export default function Badge({ variant = 'pending', className, children }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
