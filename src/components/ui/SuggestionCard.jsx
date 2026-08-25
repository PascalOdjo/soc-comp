import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { cn } from '../../lib/cn';

export default function SuggestionCard({ title, reason, to, entityType }) {
  const className = cn(
    'block min-w-[240px] max-w-[280px] shrink-0 snap-start rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md',
    entityType === 'society' && 'border-l-4 border-l-society-700',
    entityType === 'company' && 'border-l-4 border-l-company-700'
  );

  const content = (
    <>
      <span className="mb-2 inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-blue-700">
        <Sparkles size={10} />
        AI pick
      </span>
      <strong className="mb-1 block text-sm font-semibold text-slate-900">{title}</strong>
      <span className="text-xs leading-relaxed text-slate-500">{reason}</span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={className}>
        {content}
      </Link>
    );
  }

  return <div className={className}>{content}</div>;
}
