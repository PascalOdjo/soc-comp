import Badge from './Badge';
import { cn } from '../../lib/cn';

export default function ProfileHero({ entityType, name, bio, meta }) {
  return (
    <div
      className={cn(
        'mb-6 flex gap-5 rounded-2xl border p-6',
        entityType === 'society'
          ? 'border-society-100 bg-gradient-to-r from-society-50 to-white'
          : 'border-company-100 bg-gradient-to-r from-company-50 to-white'
      )}
    >
      <div
        className={cn(
          'flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-2xl text-2xl font-bold text-white',
          entityType === 'society' ? 'bg-society-700' : 'bg-company-700'
        )}
      >
        {name?.charAt(0)?.toUpperCase()}
      </div>
      <div>
        <Badge variant={entityType}>{entityType === 'company' ? 'Company' : 'Society'}</Badge>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{name}</h1>
        {bio && <p className="mt-1 max-w-2xl text-sm text-slate-600">{bio}</p>}
        {meta && <div className="mt-2 text-xs text-slate-500">{meta}</div>}
      </div>
    </div>
  );
}
