import { Search } from 'lucide-react';

export default function SearchToolbar({ value, onChange, placeholder, count, countLabel }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div className="relative min-w-[200px] max-w-md flex-1">
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-3 text-sm shadow-sm outline-none transition-shadow placeholder:text-slate-400 focus:border-society-600 focus:ring-2 focus:ring-society-100"
        />
      </div>
      {count != null && (
        <span className="text-sm font-medium text-slate-500">
          {count} {countLabel ?? 'results'}
        </span>
      )}
    </div>
  );
}
