import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Handshake,
  PlusCircle,
  Search,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useAuth } from '@/features/auth/store/authStore';
import * as api from '@/shared/api/mockClient';
import StatCard from '@/shared/components/ui/StatCard';
import SuggestionCard from '@/shared/components/ui/SuggestionCard';
import ListingCard from '@/shared/components/ui/ListingCard';
import Button, { buttonClass } from '@/shared/components/ui/Button';
import { formatDateRange } from '@/utils/formatDate';
import { cn } from '@/lib/cn';

export default function CompanyHomePage() {
  const { session } = useAuth();
  const suggestions = api.getAiSuggestions(session);
  const events = api.listEvents().slice(0, 3);
  const collabs = api.listCollaborationsForEntity(session.entityId, 'company');
  const activeCollabs = collabs.filter((c) => c.status === 'active').length;
  const completed = collabs.filter((c) => c.status === 'completed').length;

  const quickActions = [
    {
      to: '/company/events',
      label: 'Explore events',
      sub: 'Campus events to sponsor',
      Icon: CalendarDays,
    },
    {
      to: '/company/tasks/new',
      label: 'Post a campaign',
      sub: 'Reach societies in minutes',
      Icon: PlusCircle,
    },
    {
      to: '/company/societies',
      label: 'Explore societies',
      sub: `${api.listSocieties().length} verified societies`,
      Icon: Search,
    },
  ];

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-company-900 to-slate-900 p-8 text-white shadow-xl sm:p-10 lg:p-12">
        <div
          aria-hidden
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 10%, rgba(225,29,72,0.55), transparent 45%), radial-gradient(circle at 15% 90%, rgba(236,72,153,0.4), transparent 45%)',
          }}
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur">
              <Sparkles size={13} />
              Company workspace
            </div>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Welcome back,{' '}
              <span className="bg-gradient-to-r from-rose-300 to-orange-300 bg-clip-text text-transparent">
                {session.name}
              </span>
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-rose-100 sm:text-lg">
              Find society partners for your campaigns, discover events to sponsor, and manage
              collaborations in one unified workspace.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                className={cn(
                  buttonClass(
                    'secondary',
                    'md',
                    'h-12 px-6 bg-white text-slate-900 hover:bg-slate-100'
                  )
                )}
                to="/company/events"
              >
                <CalendarDays size={16} />
                Explore events
              </Link>
              <Link
                className={cn(
                  buttonClass(
                    'secondary',
                    'md',
                    'h-12 border-white/30 bg-white/10 px-6 text-white hover:bg-white/20'
                  )
                )}
                to="/company/tasks/new"
              >
                <PlusCircle size={16} />
                Post a campaign
              </Link>
            </div>
          </div>
          <div className="grid max-w-md grid-cols-2 gap-3 lg:w-96">
            <InfoPill
              icon={<Users size={18} />}
              label="Partner societies"
              value={api.listSocieties().length}
            />
            <InfoPill
              icon={<Handshake size={18} />}
              label="Active collabs"
              value={activeCollabs}
            />
            <InfoPill icon={<CalendarDays size={18} />} label="Upcoming events" value={api.listEvents().length} />
            <InfoPill
              icon={<CheckCircle2 size={18} />}
              label="Completed"
              value={completed}
            />
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          label="Active collaborations"
          value={activeCollabs}
          variant="company"
          icon={<Handshake size={18} />}
        />
        <StatCard
          label="Upcoming events"
          value={api.listEvents().length}
          variant="company"
          icon={<CalendarDays size={18} />}
          tone="success"
        />
        <StatCard
          label="Partner societies"
          value={api.listSocieties().length}
          hint="Verified on platform"
          variant="company"
          icon={<Users size={18} />}
        />
        <StatCard
          label="Completed projects"
          value={completed}
          variant="company"
          icon={<TrendingUp size={18} />}
          tone="success"
        />
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Quick actions</h2>
            <p className="mt-1 text-sm text-slate-500">
              Jump into the most relevant actions for your company.
            </p>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quickActions.map(({ to, label, sub, Icon }) => (
            <Link
              key={to}
              to={to}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between">
                <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-company-100 to-rose-50 text-company-700 shadow-sm transition group-hover:from-company-200 group-hover:to-rose-100">
                  <Icon size={20} />
                </div>
                <ArrowRight
                  size={18}
                  className="text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-company-600"
                />
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">{label}</h3>
              <p className="mt-1 text-sm text-slate-500">{sub}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">AI-suggested events</h2>
              <p className="mt-1 text-sm text-slate-500">Events aligned with your brand.</p>
            </div>
            <Link to="/company/events" className="text-sm font-semibold text-company-700 hover:underline">
              View all
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {suggestions.events?.map((s) => (
              <SuggestionCard
                key={s.id}
                title={s.title}
                reason={s.reason}
                to="/company/events"
                entityType="company"
              />
            ))}
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Suggested societies</h2>
              <p className="mt-1 text-sm text-slate-500">Societies matching your campaign goals.</p>
            </div>
            <Link
              to="/company/societies"
              className="text-sm font-semibold text-company-700 hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {suggestions.societies?.map((s) => (
              <SuggestionCard
                key={s.id}
                title={s.title}
                reason={s.reason}
                to={`/company/societies/${s.id}`}
                entityType="society"
              />
            ))}
          </div>
        </section>
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Upcoming events</h2>
            <p className="mt-1 text-sm text-slate-500">
              New events posted by verified societies on the platform.
            </p>
          </div>
          <Link to="/company/events">
            <Button variant="company" size="md">
              <CalendarDays size={16} />
              Explore all
            </Button>
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((e) => {
            const society = api.getSociety(e.societyId);
            return (
              <ListingCard
                key={e.id}
                entityType="society"
                title={society?.name}
                description={e.content}
                meta={formatDateRange(e.startDate, e.endDate)}
              >
                <Link className={buttonClass('company', 'md')} to="/company/events">
                  View event
                </Link>
              </ListingCard>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function InfoPill({ icon, label, value }) {
  return (
    <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
      <div className="mb-2 inline-flex size-9 items-center justify-center rounded-lg bg-white/15 text-white ring-1 ring-white/20">
        {icon}
      </div>
      <div className="text-2xl font-extrabold tracking-tight">{value}</div>
      <div className="mt-0.5 text-xs text-white/70">{label}</div>
    </div>
  );
}
