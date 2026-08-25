import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Handshake,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import Button from '@/shared/components/ui/Button';
import { cn } from '@/lib/cn';

const features = [
  {
    Icon: Calendar,
    title: 'Events & campaigns',
    description: 'Societies publish events. Companies launch campus campaigns and tasks.',
  },
  {
    Icon: Handshake,
    title: 'Collaboration flows',
    description: 'Apply, chat, negotiate terms, sign contracts, and manage escrow.',
  },
  {
    Icon: Users,
    title: 'Verified partners',
    description: 'Work-email registration and verification for trusted partnerships.',
  },
  {
    Icon: Building2,
    title: 'Two-sided marketplace',
    description: 'Explore societies, companies, tasks, and events from one dashboard.',
  },
];

const steps = [
  {
    step: '01',
    title: 'Sign up & verify',
    description:
      'Register with your work or university email. Get verified to unlock trusted collaborations.',
  },
  {
    step: '02',
    title: 'Post or explore',
    description:
      'Societies post events and seek sponsors. Companies publish campaigns, tasks, and opportunities.',
  },
  {
    step: '03',
    title: 'Collaborate & deliver',
    description:
      'Chat in-app, sign contracts, escrow payments, and track delivery all in one place.',
  },
];

const testimonials = [
  {
    name: 'Camille Moreau',
    role: 'President, Polytech Student Union',
    entityType: 'society',
    quote:
      "We found 3 new sponsors in 2 weeks thanks to Soc-Comp. Contracts and payments are handled for us — we stay focused on the event.",
    rating: 5,
  },
  {
    name: 'Yanis Benali',
    role: 'Campus Manager, ZenBank',
    entityType: 'company',
    quote:
      "Instead of sending 50 cold emails, we publish a campaign and receive qualified applications. Verified, responsive, no off-platform contact sharing.",
    rating: 5,
  },
  {
    name: 'Léa Fernandez',
    role: 'Treasurer, Humanitarian Association',
    entityType: 'society',
    quote:
      "Escrow kept us safe from every risk. The company paid on signature, we received the funds on delivery — no delays, no disputes.",
    rating: 5,
  },
];

const trustedCompanies = ['BNPP', 'Orange', 'Société Générale', 'Decathlon', "L'Oréal", 'La Poste'];
const trustedSchools = ['Polytech', 'HEC', 'Sciences Po', 'ENS', 'INSA', 'Centrale'];

const stats = [
  { label: 'Verified societies', value: '240+' },
  { label: 'Partner companies', value: '120+' },
  { label: 'Events delivered', value: '1.2K' },
  { label: 'Volume processed', value: '€1.8M' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-society-600 to-company-600 text-white shadow-md">
              <Sparkles size={18} />
            </div>
            <span className="bg-gradient-to-r from-society-700 to-company-700 bg-clip-text text-xl font-bold text-transparent">
              Soc-Comp
            </span>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              Features
            </a>
            <a href="#how" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              How it works
            </a>
            <a href="#testimonials" className="text-sm font-medium text-slate-600 hover:text-slate-900">
              Testimonials
            </a>
          </nav>
          <nav className="flex items-center gap-3">
            <Link
              to="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              Sign in
            </Link>
            <Link to="/register">
              <Button size="md">Get started</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
          >
            <div
              style={{
                clipPath:
                  'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
              }}
              className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-society-200 via-primary-200 to-company-200 opacity-40 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
            />
          </div>

          <div className="mx-auto max-w-7xl px-6 pb-16 pt-20 lg:pt-28">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
                <ShieldCheck size={14} className="text-primary-600" />
                Trusted by 240+ societies and 120+ companies
              </div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-society-700">
                Societies × Companies
              </p>
              <h1 className="mx-auto mb-6 max-w-4xl text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
                The platform for{' '}
                <span className="bg-gradient-to-r from-society-600 via-primary-600 to-company-600 bg-clip-text text-transparent">
                  campus events
                </span>
                , brand campaigns, and trusted collaborations
              </h1>
              <p className="mx-auto mb-10 max-w-2xl text-lg text-slate-600">
                Connect verified societies with companies. Publish opportunities, collaborate via
                messaging, and manage contracts and payments — all in one place.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link to="/register">
                  <Button size="md" className="h-12 px-6 text-base">
                    Create account
                    <ArrowRight size={18} />
                  </Button>
                </Link>
                <a href="#testimonials">
                  <Button variant="secondary" size="md" className="h-12 px-6 text-base">
                    Read success stories
                  </Button>
                </a>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500" />
                  No credit card required
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500" />
                  Verified partners only
                </span>
                <span className="inline-flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-emerald-500" />
                  Escrow-protected payments
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="testimonials" className="mx-auto max-w-7xl px-6 pb-24">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary-700">
              Success stories
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Societies and companies trust Soc-Comp
            </h2>
            <p className="mt-3 text-slate-600">
              Read stories from users who collaborate every day on the platform.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <figure
                key={t.name}
                className={cn(
                  'relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl',
                  i === 1 && 'md:-translate-y-4 md:border-primary-200 md:ring-2 md:ring-primary-100'
                )}
              >
                <Quote
                  size={28}
                  className={cn(
                    'absolute right-5 top-5',
                    t.entityType === 'company' ? 'text-company-100' : 'text-society-100'
                  )}
                />
                <div className="mb-4 flex gap-0.5 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} size={16} fill="currentColor" />
                  ))}
                </div>
                <blockquote className="flex-1 text-sm leading-relaxed text-slate-700">
                  <span className="sr-only">&ldquo;</span>
                  {t.quote}
                  <span className="sr-only">&rdquo;</span>
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                  <div
                    className={cn(
                      'flex size-10 items-center justify-center rounded-xl text-sm font-bold text-white shadow-sm',
                      t.entityType === 'company'
                        ? 'bg-gradient-to-br from-company-500 to-company-700'
                        : 'bg-gradient-to-br from-society-500 to-society-700'
                    )}
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-slate-900">{t.name}</div>
                    <div className="truncate text-xs text-slate-500">{t.role}</div>
                  </div>
                  <BadgeInline entityType={t.entityType} />
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl space-y-10 px-6 py-16">
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                  <Building2 size={13} className="text-company-600" />
                  Trusted companies
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                  Brands already active on campus
                </h3>
                <p className="mt-2 max-w-md text-slate-600">
                  Enterprises, SMBs and startups publish their campaigns on Soc-Comp.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                {trustedCompanies.map((c) => (
                  <LogoPill key={c} label={c} />
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-10"></div>

            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <div className="md:order-2">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
                  <GraduationCap size={13} className="text-society-600" />
                  Student network
                </div>
                <h3 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
                  Top schools and verified societies
                </h3>
                <p className="mt-2 max-w-md text-slate-600">
                  Verified associations from the best schools, universities and campuses.
                </p>
              </div>
              <div className="md:order-1 grid grid-cols-3 gap-3 sm:grid-cols-6">
                {trustedSchools.map((s) => (
                  <LogoPill key={s} label={s} />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
            {stats.map(({ label, value }) => (
              <div key={label} className="text-center">
                <div className="bg-gradient-to-br from-society-600 via-primary-600 to-company-600 bg-clip-text text-4xl font-bold text-transparent md:text-5xl">
                  {value}
                </div>
                <div className="mt-2 text-sm font-medium text-slate-600">{label}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary-700">
                Everything you need
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Built for end-to-end campus collaborations
              </h2>
              <p className="mt-3 text-slate-600">
                From discovery to delivery and payout — we've got every step covered.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map(({ Icon, title, description }) => (
                <article
                  key={title}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-society-100 to-primary-100 text-society-700 transition group-hover:from-society-200 group-hover:to-primary-200">
                    <Icon size={22} />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-slate-900">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-600">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="how" className="border-y border-slate-200 bg-white py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-society-700">
                Simple process
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                From sign-up to success in 3 steps
              </h2>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {steps.map(({ step, title, description }) => (
                <div
                  key={step}
                  className="relative rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-8"
                >
                  <div className="mb-4 inline-flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-600 to-company-600 text-lg font-bold text-white shadow-md">
                    {step}
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-slate-900">{title}</h3>
                  <p className="text-slate-600">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="mx-auto max-w-5xl px-6">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-8 py-16 text-center shadow-2xl md:px-16 md:py-20">
              <div
                aria-hidden
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 20% 20%, rgba(124,58,237,0.5), transparent 40%), radial-gradient(circle at 80% 80%, rgba(225,29,72,0.5), transparent 40%)',
                }}
              />
              <div className="relative">
                <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white md:text-5xl">
                  Ready to transform your campus collaborations?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-base text-slate-300 md:text-lg">
                  Join hundreds of societies and companies already running successful partnerships on
                  Soc-Comp.
                </p>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                  <Link to="/register">
                    <Button
                      size="md"
                      className="h-12 px-6 text-base hover:bg-slate-100"
                    >
                      Get started free
                      <ArrowRight size={18} />
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button
                      size="md"
                      variant="secondary"
                      className="h-12 border-white/20 bg-white/5 px-6 text-base text-white hover:bg-white/10"
                    >
                      Sign in
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-society-600 to-company-600 text-white">
              <Sparkles size={14} />
            </div>
            <span className="bg-gradient-to-r from-society-700 to-company-700 bg-clip-text font-bold text-transparent">
              Soc-Comp
            </span>
            <span className="text-sm text-slate-500">
              © {new Date().getFullYear()} All rights reserved.
            </span>
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-900">
              Privacy
            </a>
            <a href="#" className="hover:text-slate-900">
              Terms
            </a>
            <a href="#" className="hover:text-slate-900">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function BadgeInline({ entityType }) {
  const isCompany = entityType === 'company';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ring-1',
        isCompany
          ? 'bg-company-50 text-company-700 ring-company-100'
          : 'bg-society-50 text-society-700 ring-society-100'
      )}
    >
      {isCompany ? (
        <>
          <Building2 size={10} /> Company
        </>
      ) : (
        <>
          <GraduationCap size={10} /> Society
        </>
      )}
    </span>
  );
}

function LogoPill({ label }) {
  return (
    <div className="group flex h-14 items-center justify-center rounded-xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 px-2 text-center text-sm font-bold text-slate-500 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:text-slate-800 hover:shadow-md">
      {label}
    </div>
  );
}
