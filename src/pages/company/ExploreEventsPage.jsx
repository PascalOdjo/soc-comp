import { useMemo, useState } from 'react';
import { CalendarDays } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import * as api from '../../api/client';
import PageHeader from '../../components/ui/PageHeader';
import ListingCard from '../../components/ui/ListingCard';
import SearchToolbar from '../../components/ui/SearchToolbar';
import EmptyState from '../../components/ui/EmptyState';
import Button from '../../components/ui/Button';
import { formatDateRange } from '../../utils/formatDate';

export default function ExploreEventsPage() {
  const { session, refresh } = useAuth();
  const events = api.listEvents();
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return events;
    return events.filter((e) => {
      const society = api.getSociety(e.societyId);
      return (
        e.content.toLowerCase().includes(q) || society?.name.toLowerCase().includes(q)
      );
    });
  }, [events, query]);

  function apply(eventId) {
    const result = api.applyToEvent(session.entityId, eventId);
    setMessage({
      type: result.error ? 'warning' : 'success',
      text: result.error ?? 'Application submitted. The society will be notified.',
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
        title="Explore events"
        description="Apply to multiple society events — including several from the same society."
      />
      {message && (
        <div className={`mb-5 rounded-lg border px-4 py-3 text-sm ${alertClass}`}>{message.text}</div>
      )}
      <SearchToolbar
        value={query}
        onChange={setQuery}
        placeholder="Search events…"
        count={filtered.length}
        countLabel="events"
      />
      {filtered.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="No events found"
          description="Try a different search or check back later."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((e) => {
            const society = api.getSociety(e.societyId);
            return (
              <ListingCard
                key={e.id}
                entityType="society"
                title={society?.name}
                description={e.content}
                meta={formatDateRange(e.startDate, e.endDate)}
              >
                <Button variant="company" onClick={() => apply(e.id)}>
                  Apply to event
                </Button>
              </ListingCard>
            );
          })}
        </div>
      )}
    </>
  );
}
