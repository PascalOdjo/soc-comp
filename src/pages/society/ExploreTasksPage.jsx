import { useMemo, useState } from 'react';
import { Briefcase } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import * as api from '../../api/client';
import PageHeader from '../../components/ui/PageHeader';
import ListingCard from '../../components/ui/ListingCard';
import SearchToolbar from '../../components/ui/SearchToolbar';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import { formatDateRange, formatDate } from '../../utils/formatDate';

export default function ExploreTasksPage() {
  const { session, refresh } = useAuth();
  const tasks = api.listTasks();
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return tasks;
    return tasks.filter((t) => {
      const company = api.getCompany(t.companyId);
      return (
        t.content.toLowerCase().includes(q) || company?.name.toLowerCase().includes(q)
      );
    });
  }, [tasks, query]);

  function apply(taskId) {
    const result = api.applyToTask(session.entityId, taskId);
    setMessage({
      type: result.error ? 'warning' : 'success',
      text: result.error ?? 'Application submitted. The company will be notified.',
    });
    refresh();
  }

  const alertClass =
    message?.type === 'success'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
      : 'border-amber-200 bg-amber-50 text-amber-800';

  return (
    <>
      <PageHeader
        title="Tasks & campaigns"
        description="Apply to multiple campaigns from different companies — including several from the same one."
      />
      {message && (
        <div className={`mb-5 rounded-lg border px-4 py-3 text-sm ${alertClass}`}>{message.text}</div>
      )}
      <SearchToolbar
        value={query}
        onChange={setQuery}
        placeholder="Search campaigns…"
        count={filtered.length}
        countLabel="campaigns"
      />
      {filtered.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No campaigns found"
          description="Try a different search or check back later."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((t) => {
            const company = api.getCompany(t.companyId);
            return (
              <ListingCard
                key={t.id}
                entityType="company"
                title={company?.name}
                description={t.content}
                meta={`${formatDateRange(t.startDate, t.endDate)} · Apply by ${formatDate(t.validTill)}`}
              >
                <Button variant="society" onClick={() => apply(t.id)}>
                  Apply to campaign
                </Button>
              </ListingCard>
            );
          })}
        </div>
      )}
    </>
  );
}
