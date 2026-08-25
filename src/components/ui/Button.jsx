import { cn } from '../../lib/cn';

const variants = {
  primary:
    'bg-slate-900 text-white shadow-sm hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2',
  secondary:
    'border border-slate-200 bg-white text-slate-900 shadow-sm hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2',
  society:
    'bg-society-700 text-white shadow-sm hover:bg-society-800 focus-visible:ring-2 focus-visible:ring-society-600 focus-visible:ring-offset-2',
  company:
    'bg-company-700 text-white shadow-sm hover:bg-company-800 focus-visible:ring-2 focus-visible:ring-company-600 focus-visible:ring-offset-2',
  ghost: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
};

const sizes = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
};

export function buttonClass(variant = 'primary', size = 'md', className) {
  return cn(
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50',
    variants[variant],
    sizes[size],
    className
  );
}

export default function Button({ variant = 'primary', size = 'md', className, children, ...props }) {
  return (
    <button type="button" className={buttonClass(variant, size, className)} {...props}>
      {children}
    </button>
  );
}
