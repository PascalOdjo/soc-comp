import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users } from 'lucide-react';
import * as api from '../../api/client';
import PageHeader from '../../components/ui/PageHeader';
import ListingCard from '../../components/ui/ListingCard';
import SearchToolbar from '../../components/ui/SearchToolbar';
import EmptyState from '../../components/ui/EmptyState';
import { buttonClass } from '../../components/ui/Button';

export default function ExploreSocietiesPage() {
  const societies = api.listSocieties();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return societies;
    return societies.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.bio?.toLowerCase().includes(q) ||
        s.type?.toLowerCase().includes(q)
    );
  }, [societies, query]);

  return (
    <>
      <PageHeader
        title="Explore societies"
        description="Find verified society partners for your campaigns and restricted intro messaging."
      />
      <SearchToolbar
        value={query}
        onChange={setQuery}
        placeholder="Search societies…"
        count={filtered.length}
        countLabel="societies"
      />
      {filtered.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No societies found"
          description="Try a different search term."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <ListingCard
              key={s.id}
              entityType="society"
              title={s.name}
              subtitle={s.type ? `${s.type.charAt(0).toUpperCase()}${s.type.slice(1)}` : null}
              description={s.bio}
            >
              <Link className={buttonClass('secondary', 'md')} to={`/company/societies/${s.id}`}>
                View profile
              </Link>
            </ListingCard>
          ))}
        </div>
      )}
    </>
  );
}
