import { Link } from 'react-router-dom';
import { useAuth } from '@/features/auth/store/authStore';
import * as api from '@/shared/api/mockClient';
import PageHeader from '@/shared/components/ui/PageHeader';
import StatCard from '@/shared/components/ui/StatCard';
import EmptyState from '@/shared/components/ui/EmptyState';
import Badge from '@/shared/components/ui/Badge';
import Button, { buttonClass } from '@/shared/components/ui/Button';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Handshake,
  Inbox,
  LayoutDashboard,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/cn';

export default function DashboardPage() {
  const { session, refresh, tick } = useAuth();
  void tick;
  const collabs = api.listCollaborationsForEntity(session.entityId, session.entityType);
  const applications = api.listApplicationsForOwner(session.entityId);
  const pendingApps = applications.filter((a) => a.status === 'pending');
  const activeCollabs = collabs.filter((c) => c.status === 'active').length;
  const completedCollabs = collabs.filter((c) => c.status === 'completed').length;
  const variant = session.entityType === 'company' ? 'company' : 'society';
  const isCompany = session.entityType === 'company';

  const quickLinks = isCompany
    ? [
        { label: 'Explore societies', to: '/company/societies', icon: Users },
        { label: 'Explore events', to: '/company/events', icon: Clock },
        { label: 'Post campaign', to: '/company/tasks/new', icon: Sparkles },
      ]
    : [
        { label: 'Explore companies', to: '/society/companies', icon: Users },
        { label: 'Browse campaigns', to: '/society/tasks', icon: TrendingUp },
        { label: 'Post event', to: '/society/events/new', icon: Sparkles },
      ];

  return (
    <div className="space-y-8">
      <PageHeader
        title={
          <span className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-100 to-society-100 text-primary-700">
              <LayoutDashboard size={18} />
            </span>
            Dashboard
          </span>
        }
        description={
          <>
            Welcome back, <strong className="text-slate-700">{session.name}</strong>. Here is your
            snapshot of collaborations, pending approvals, and quick actions.
          </>
        }
      >
        <Link to={isCompany ? '/company/home' : '/society/home'}>
          <Button variant="secondary" size="md">
            Go to workspace
            <ArrowRight size={16} />
          </Button>
        </Link>
      </PageHeader>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Active collaborations"
          value={activeCollabs}
          variant={variant}
          icon={<Handshake size={18} />}
        />
        <StatCard
          label="Pending applications"
          value={pendingApps.length}
          variant={variant}
          icon={<Inbox size={18} />}
          tone={pendingApps.length > 0 ? 'warning' : 'default'}
        />
        <StatCard
          label="Completed projects"
          value={completedCollabs}
          variant={variant}
          icon={<CheckCircle2 size={18} />}
          tone="success"
        />
        <StatCard
          label="Account status"
          value="Verified"
          hint="Full platform access"
          variant={variant}
          icon={<CheckCircle2 size={18} />}
          tone="success"
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {pendingApps.length > 0 && (
            <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-6 shadow-sm ring-1 ring-amber-100">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    Review applications
                  </h2>
                  <p className="mt-0.5 text-sm text-slate-500">
                    Approve incoming candidates to open a restricted messaging thread.
                  </p>
                </div>
                <Badge variant="pending">{pendingApps.length} pending</Badge>
              </div>
              <div className="space-y-3">
                {pendingApps.map((app) => (
                  <ApplicationRow key={app.id} app={app} onDone={refresh} variant={variant} />
                ))}
              </div>
            </div>
          )}

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Your collaborations</h2>
                <p className="mt-0.5 text-sm text-slate-500">
                  Track active, pending, and completed partnerships.
                </p>
              </div>
              <Link to={isCompany ? '/company/societies' : '/society/companies'}>
                <Button variant="ghost" size="sm">
                  Explore
                  <ArrowRight size={14} />
                </Button>
              </Link>
            </div>
            {collabs.length === 0 ? (
              <div className="p-10">
                <EmptyState
                  icon={Handshake}
                  title="No collaborations yet"
                  description="Apply to tasks or events, or approve incoming applications to get started."
                />
              </div>
            ) : (
              <ul className="divide-y divide-slate-100">
                {collabs.map((c) => {
                  const partner =
                    session.entityType === 'society'
                      ? api.getCompany(c.companyId)
                      : api.getSociety(c.societyId);
                  const statusLabel = c.status.replace(/_/g, ' ');
                  const statusVariant =
                    c.status === 'active'
                      ? 'verified'
                      : c.status === 'completed'
                      ? 'success'
                      : 'pending';
                  return (
                    <li key={c.id} className="group px-6 py-4 transition hover:bg-slate-50">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                          <div
                            className={cn(
                              'flex size-12 shrink-0 items-center justify-center rounded-2xl text-base font-bold shadow-sm',
                              isCompany
                                ? 'bg-society-100 text-society-700'
                                : 'bg-company-100 text-company-700'
                            )}
                          >
                            {partner?.name?.charAt(0)?.toUpperCase() ?? '?'}
                          </div>
                          <div className="min-w-0">
                            <strong className="block text-sm font-semibold text-slate-900">
                              {partner?.name ?? 'Partner'}
                            </strong>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                              <Badge variant={statusVariant}>{statusLabel}</Badge>
                              <span className="text-slate-500 capitalize">
                                {c.source.replace(/_/g, ' ')}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Link
                          className={buttonClass('secondary', 'sm', 'gap-1.5')}
                          to={`/collaborations/${c.id}`}
                        >
                          Open
                          <ArrowRight size={14} />
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-900 to-slate-800 p-6 text-white shadow-sm">
            <div className="mb-3 inline-flex size-10 items-center justify-center rounded-xl bg-white/10 ring-1 ring-white/20">
              <Sparkles size={18} />
            </div>
            <h3 className="text-lg font-bold leading-tight">
              Unlock the next collaboration
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Browse verified partners, apply to relevant campaigns, and move your pipeline
              forward.
            </p>
            <Link to={quickLinks[0].to}>
              <Button
                variant="secondary"
                size="md"
                className="mt-5 w-full justify-center bg-white text-slate-900 hover:bg-slate-100"
              >
                {quickLinks[0].label}
                <ArrowRight size={16} />
              </Button>
            </Link>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">
              Quick actions
            </h3>
            <ul className="space-y-2">
              {quickLinks.map(({ label, to, icon: Icon }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="group flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 transition hover:border-slate-200 hover:bg-white hover:shadow-sm"
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={cn(
                          'flex size-9 items-center justify-center rounded-lg text-slate-700',
                          variant === 'company'
                            ? 'bg-company-50 text-company-700 group-hover:bg-company-100'
                            : 'bg-society-50 text-society-700 group-hover:bg-society-100'
                        )}
                      >
                        <Icon size={16} />
                      </span>
                      <span className="text-sm font-semibold text-slate-800">{label}</span>
                    </span>
                    <ArrowRight
                      size={16}
                      className="text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-slate-500"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

function ApplicationRow({ app, onDone, variant }) {
  let title = app.targetId;
  if (app.type === 'task') {
    const t = api.listTasks().find((x) => x.id === app.targetId);
    title = t?.content?.slice(0, 90) ?? app.targetId;
  } else {
    const e = api.listEvents().find((x) => x.id === app.targetId);
    title = e?.content?.slice(0, 90) ?? app.targetId;
  }

  const applicant =
    app.applicantType === 'company'
      ? api.getCompany(app.applicantId)
      : api.getSociety(app.applicantId);

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white bg-white/70 p-4 ring-1 ring-amber-100 backdrop-blur">
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={cn(
            'flex size-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold',
            variant === 'company'
              ? 'bg-society-100 text-society-700'
              : 'bg-company-100 text-company-700'
          )}
        >
          {applicant?.name?.charAt(0)?.toUpperCase() ?? '?'}
        </div>
        <div className="min-w-0">
          <div className="mb-1 flex flex-wrap items-center gap-2">
            <Badge variant="pending">{app.type}</Badge>
            <span className="text-xs font-medium text-slate-500">
              from <strong className="text-slate-700">{applicant?.name ?? 'Applicant'}</strong>
            </span>
          </div>
          <p className="truncate text-sm text-slate-700">{title}</p>
        </div>
      </div>
      <Button
        variant={variant === 'company' ? 'company' : 'society'}
        size="sm"
        onClick={() => {
          api.approveApplication(app.id);
          onDone();
        }}
      >
        <CheckCircle2 size={14} />
        Approve & message
      </Button>
    </div>
  );
}
