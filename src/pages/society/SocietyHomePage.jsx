import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  CheckCircle2,
  Handshake,
  Home as HomeIcon,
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

export default function SocietyHomePage() {
  const { session } = useAuth();
  const suggestions = api.getAiSuggestions(session);
  const tasks = api.listTasks().slice(0, 3);
  const collabs = api.listCollaborationsForEntity(session.entityId, 'society');
  const activeCollabs = collabs.filter((c) => c.status === 'active').length;
  const completed = collabs.filter((c) => c.status === 'completed').length;

  const quickActions = [
    {
      to: '/society/tasks',
      label: 'Browse campaigns',
      sub: 'New opportunities today',
      Icon: Briefcase,
    },
    {
      to: '/society/events/new',
      label: 'Post an event',
      sub: 'Find sponsors and partners',
      Icon: PlusCircle,
    },
    {
      to: '/society/companies',
      label: 'Explore companies',
      sub: `${api.listCompanies().length} verified partners`,
      Icon: Search,
    },
  ];

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-society-900 to-slate-900 p-8 text-white shadow-xl sm:p-10 lg:p-12">
        <div
          aria-hidden
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 10%, rgba(124,58,237,0.55), transparent 45%), radial-gradient(circle at 85% 90%, rgba(99,102,241,0.45), transparent 45%)',
          }}
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white/90 backdrop-blur">
              <Sparkles size={13} />
              Society workspace
            </div>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Welcome back,{' '}
              <span className="bg-gradient-to-r from-violet-300 to-fuchsia-300 bg-clip-text text-transparent">
                {session.name}
              </span>
            </h1>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-violet-100 sm:text-lg">
              Discover campaigns from verified companies, apply to tasks, and grow your society&apos;s
              partnerships — all in one workspace.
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
                to="/society/tasks"
              >
                <Briefcase size={16} />
                Browse campaigns
              </Link>
              <Link
                className={cn(
                  buttonClass(
                    'secondary',
                    'md',
                    'h-12 border-white/30 bg-white/10 px-6 text-white hover:bg-white/20'
                  )
                )}
                to="/society/events/new"
              >
                <PlusCircle size={16} />
                Post an event
              </Link>
            </div>
          </div>
          <div className="grid max-w-md grid-cols-2 gap-3 lg:w-96">
            <InfoPill
              icon={<Users size={18} />}
              label="Partner companies"
              value={api.listCompanies().length}
            />
            <InfoPill
              icon={<Handshake size={18} />}
              label="Active collabs"
              value={activeCollabs}
            />
            <InfoPill icon={<Briefcase size={18} />} label="Open campaigns" value={api.listTasks().length} />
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
          variant="society"
          icon={<Handshake size={18} />}
        />
        <StatCard
          label="Open campaigns"
          value={api.listTasks().length}
          variant="society"
          icon={<Briefcase size={18} />}
          tone="success"
        />
        <StatCard
          label="Partner companies"
          value={api.listCompanies().length}
          hint="Verified on platform"
          variant="society"
          icon={<Users size={18} />}
        />
        <StatCard
          label="Completed projects"
          value={completed}
          variant="society"
          icon={<TrendingUp size={18} />}
          tone="success"
        />
      </section>

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Quick actions</h2>
            <p className="mt-1 text-sm text-slate-500">Jump into the most relevant tasks for you.</p>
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
                <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-society-100 to-primary-100 text-society-700 shadow-sm transition group-hover:from-society-200 group-hover:to-primary-200">
                  <Icon size={20} />
                </div>
                <ArrowRight
                  size={18}
                  className="text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-society-600"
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
              <h2 className="text-lg font-bold text-slate-900">AI-suggested campaigns</h2>
              <p className="mt-1 text-sm text-slate-500">Handpicked based on your profile.</p>
            </div>
            <Link to="/society/tasks" className="text-sm font-semibold text-society-700 hover:underline">
              View all
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {suggestions.tasks?.map((s) => (
              <SuggestionCard
                key={s.id}
                title={s.title}
                reason={s.reason}
                to="/society/tasks"
                entityType="society"
              />
            ))}
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Suggested companies</h2>
              <p className="mt-1 text-sm text-slate-500">Partners you may want to reach out to.</p>
            </div>
            <Link
              to="/society/companies"
              className="text-sm font-semibold text-society-700 hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {suggestions.companies?.map((s) => (
              <SuggestionCard
                key={s.id}
                title={s.title}
                reason={s.reason}
                to={`/society/companies/${s.id}`}
                entityType="company"
              />
            ))}
          </div>
        </section>
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Recent campaigns</h2>
            <p className="mt-1 text-sm text-slate-500">
              Latest campaigns from verified companies on the platform.
            </p>
          </div>
          <Link to="/society/tasks">
            <Button variant="society" size="md">
              <Briefcase size={16} />
              Browse all
            </Button>
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tasks.map((t) => {
            const company = api.getCompany(t.companyId);
            return (
              <ListingCard
                key={t.id}
                entityType="company"
                title={company?.name}
                description={t.content}
                meta={`${formatDateRange(t.startDate, t.endDate)} · Apply by ${t.validTill}`}
              >
                <Link className={buttonClass('society', 'md')} to="/society/tasks">
                  View campaign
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
