import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';
import * as api from '../../api/client';
import PageHeader from '../../components/ui/PageHeader';
import ListingCard from '../../components/ui/ListingCard';
import SearchToolbar from '../../components/ui/SearchToolbar';
import EmptyState from '../../components/ui/EmptyState';
import { buttonClass } from '../../components/ui/Button';

export default function ExploreCompaniesPage() {
  const companies = api.listCompanies();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return companies;
    return companies.filter(
      (c) => c.name.toLowerCase().includes(q) || c.bio?.toLowerCase().includes(q)
    );
  }, [companies, query]);

  return (
    <>
      <PageHeader
        title="Explore companies"
        description="View profiles and send a single restricted intro message — like LinkedIn, but within platform rules."
      />
      <SearchToolbar
        value={query}
        onChange={setQuery}
        placeholder="Search companies…"
        count={filtered.length}
        countLabel="companies"
      />
      {filtered.length === 0 ? (
        <EmptyState
          icon={Building2}
          title="No companies found"
          description="Try a different search term."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <ListingCard
              key={c.id}
              entityType="company"
              title={c.name}
              description={c.bio}
              badge={c.gstNumber ? { text: 'GST verified', variant: 'verified' } : null}
            >
              <Link className={buttonClass('secondary', 'md')} to={`/society/companies/${c.id}`}>
                View profile
              </Link>
            </ListingCard>
          ))}
        </div>
      )}
    </>
  );
}
