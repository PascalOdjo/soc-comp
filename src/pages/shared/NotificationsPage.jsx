import { Link } from 'react-router-dom';
import { Bell } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import * as api from '../../api/client';
import PageHeader from '../../components/ui/PageHeader';
import EmptyState from '../../components/ui/EmptyState';
import Button, { buttonClass } from '../../components/ui/Button';
import { cn } from '../../lib/cn';

export default function NotificationsPage() {
  const { session, refresh } = useAuth();
  const items = api.listNotifications(session.entityId);
  const unread = items.filter((n) => !n.read).length;

  return (
    <>
      <PageHeader
        title="Notifications"
        description={
          unread > 0
            ? `${unread} unread notification${unread === 1 ? '' : 's'}`
            : 'Applications, verification, reminders, and collaboration updates.'
        }
      />
      <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
        {items.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="All caught up"
            description="Notifications about applications, verifications, and collaborations will appear here."
          />
        ) : (
          <div className="divide-y divide-slate-100 px-5">
            {items.map((n) => (
              <div key={n.id} className={cn('flex gap-4 py-4', n.read && 'opacity-60')}>
                <div className={cn('mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full', n.read ? 'bg-slate-200' : 'bg-company-600')} />
                <div className="flex-1">
                  <strong className="text-sm text-slate-900">{n.title}</strong>
                  <p className="mt-0.5 text-sm text-slate-500">{n.body}</p>
                  <div className="mt-2 flex gap-2">
                    {n.href && (
                      <Link
                        className={buttonClass('primary', 'sm')}
                        to={n.href}
                        onClick={() => {
                          api.markNotificationRead(n.id);
                          refresh();
                        }}
                      >
                        View
                      </Link>
                    )}
                    {!n.read && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          api.markNotificationRead(n.id);
                          refresh();
                        }}
                      >
                        Mark read
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
