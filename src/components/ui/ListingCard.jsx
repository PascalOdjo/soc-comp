import { cn } from '../../lib/cn';
import Badge from './Badge';

const avatarStyles = {
  society: 'bg-society-100 text-society-700',
  company: 'bg-company-100 text-company-700',
};

export default function ListingCard({
  entityType,
  title,
  subtitle,
  description,
  meta,
  badge,
  children,
}) {
  return (
    <article className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="mb-3 flex items-start gap-3">
        <div
          className={cn(
            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-base font-bold',
            avatarStyles[entityType]
          )}
        >
          {title?.charAt(0)?.toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-slate-900">{title}</h3>
          {subtitle && <span className="text-xs text-slate-500">{subtitle}</span>}
        </div>
        {badge && <Badge variant={badge.variant ?? 'verified'}>{badge.text}</Badge>}
      </div>
      {description && (
        <p className="mb-3 text-sm leading-relaxed text-slate-600">{description}</p>
      )}
      {meta && <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-500">{meta}</div>}
      {children && <div className="mt-auto flex flex-wrap gap-2">{children}</div>}
    </article>
  );
}
