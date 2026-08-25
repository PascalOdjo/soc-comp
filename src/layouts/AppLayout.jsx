import { useState } from 'react';
import { NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  LogOut,
  Bell,
  Search,
  ChevronRight,
  Home as HomeIcon,
  Sparkles,
  HelpCircle,
  Settings,
  User as UserIcon,
} from 'lucide-react';
import { useAuth } from '@/features/auth/store/authStore';
import * as api from '@/shared/api/mockClient';
import { cn } from '@/shared/utils/cn';
import { buttonClass } from '@/shared/components/ui/Button';
import Badge from '@/shared/components/ui/Badge';

const pathToBreadcrumbs = (pathname, session) => {
  const crumbs = [{ label: 'Home', to: '/' }];
  const isCompany = session?.entityType === 'company';
  const entityRoot = isCompany ? '/company/home' : '/society/home';
  const entityLabel = isCompany ? 'Company' : 'Society';

  if (pathname === '/dashboard') {
    return [
      ...crumbs,
      { label: entityLabel, to: entityRoot },
      { label: 'Dashboard' },
    ];
  }
  if (pathname.startsWith('/society') || pathname.startsWith('/company')) {
    crumbs.push({ label: entityLabel, to: entityRoot });
    const rest = pathname.replace(/^\/(society|company)/, '');
    const segments = rest.split('/').filter(Boolean);
    const map = {
      home: { label: 'Home' },
      companies: { label: 'Explore companies', to: '/society/companies' },
      societies: { label: 'Explore societies', to: '/company/societies' },
      tasks: { label: 'Campaigns & tasks' },
      events: { label: 'Events' },
      'events/new': { label: 'Post event' },
      'tasks/new': { label: 'Post campaign' },
    };
    segments.forEach((seg, i) => {
      const key = segments.slice(0, i + 1).join('/');
      const entry = map[key] ?? map[seg];
      if (entry) {
        if (entry.to) crumbs.push({ label: entry.label, to: entry.to });
        else crumbs.push({ label: entry.label });
      } else if (seg.length > 4 && /^[a-z0-9-]+$/i.test(seg)) {
        crumbs.push({ label: 'Profile' });
      }
    });
    return crumbs;
  }
  if (pathname === '/messages') return [...crumbs, { label: 'Messages' }];
  if (pathname === '/notifications') return [...crumbs, { label: 'Notifications' }];
  if (pathname.startsWith('/collaborations')) return [...crumbs, { label: 'Collaboration' }];
  return crumbs;
};

export default function AppLayout({ navItems, entityLabel }) {
  const { session, logout, tick } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  void tick;
  const unreadCount = session
    ? api.listNotifications(session.entityId).filter((n) => !n.read).length
    : 0;
  const isCompany = session?.entityType === 'company';
  const breadcrumbs = pathToBreadcrumbs(location.pathname, session);

  function closeMenu() {
    setMenuOpen(false);
  }

  function navItemClass({ isActive }) {
    return cn(
      'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all',
      isActive
        ? 'bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-md shadow-slate-900/10'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex h-screen w-72 flex-col border-r border-slate-200 bg-white shadow-xl transition-transform duration-300 lg:sticky lg:top-0 lg:translate-x-0 lg:shadow-none',
          menuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 lg:px-6">
          <LinkWithFallback to="/" className="flex items-center gap-2.5" onClick={closeMenu}>
            <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-society-600 via-primary-600 to-company-600 text-white shadow-md">
              <Sparkles size={18} />
            </div>
            <span className="bg-gradient-to-r from-society-700 via-primary-700 to-company-700 bg-clip-text text-lg font-extrabold tracking-tight text-transparent">
              Soc-Comp
            </span>
          </LinkWithFallback>
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-5">
          <div>
            <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Overview
            </p>
            <div className="space-y-1">
              {navItems.slice(0, 2).map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={closeMenu}
                  className={navItemClass}
                >
                  <item.Icon size={18} strokeWidth={2} className="shrink-0" />
                  <span className="flex-1">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Explore
            </p>
            <div className="space-y-1">
              {navItems.slice(2, 5).map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={closeMenu}
                  className={navItemClass}
                >
                  <item.Icon size={18} strokeWidth={2} className="shrink-0" />
                  <span className="flex-1">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Communication
            </p>
            <div className="space-y-1">
              {navItems.slice(5).map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  className={navItemClass}
                >
                  <item.Icon size={18} strokeWidth={2} className="shrink-0" />
                  <span className="flex-1">{item.label}</span>
                  {item.showBadge && unreadCount > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-br from-company-600 to-company-700 px-1.5 text-[10px] font-bold text-white shadow-sm">
                      {unreadCount}
                    </span>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        </nav>

        <div className="border-t border-slate-100 p-4">
          <div
            className={cn(
              'mb-3 rounded-2xl p-4 shadow-sm ring-1',
              isCompany
                ? 'bg-gradient-to-br from-company-50 to-rose-50 text-company-800 ring-company-100'
                : 'bg-gradient-to-br from-society-50 to-violet-50 text-society-800 ring-society-100'
            )}
          >
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  'flex size-10 items-center justify-center rounded-xl font-bold shadow-sm',
                  isCompany ? 'bg-white/80 text-company-700' : 'bg-white/80 text-society-700'
                )}
              >
                {session?.name?.charAt(0)?.toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-xs font-semibold opacity-80">{entityLabel}</div>
                <div className="truncate text-sm font-bold">{session?.name}</div>
              </div>
              <Badge variant="verified">OK</Badge>
            </div>
          </div>
          <button
            type="button"
            className={cn(
              buttonClass('secondary', 'md', 'w-full justify-center gap-2 border-slate-200 bg-white text-slate-700 hover:bg-slate-50')
            )}
            onClick={() => {
              logout();
              navigate('/login');
              closeMenu();
            }}
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-h-screen w-full flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur">
          <div className="flex items-center gap-3 px-4 py-3.5 sm:px-6 lg:px-10">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>

            <div className="hidden items-center gap-2 text-sm text-slate-500 md:flex">
              {breadcrumbs.map((c, i) => {
                const last = i === breadcrumbs.length - 1;
                return (
                  <span key={i} className="flex items-center gap-2">
                    {i > 0 && <ChevronRight size={14} className="text-slate-300" />}
                    {c.to && !last ? (
                      <LinkWithFallback
                        to={c.to}
                        className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-slate-900"
                      >
                        {i === 0 && <HomeIcon size={14} />}
                        {c.label}
                      </LinkWithFallback>
                    ) : (
                      <span
                        className={cn(
                          'inline-flex items-center gap-1.5',
                          last ? 'font-semibold text-slate-900' : 'font-medium'
                        )}
                      >
                        {i === 0 && <HomeIcon size={14} />}
                        {c.label}
                      </span>
                    )}
                  </span>
                );
              })}
            </div>

            <div className="ml-auto flex items-center gap-2 sm:gap-3">
              <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-500 sm:flex">
                <Search size={15} className="text-slate-400" />
                <span className="hidden lg:inline">Search…</span>
                <kbd className="ml-4 hidden rounded-md border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 lg:inline-block">
                  ⌘K
                </kbd>
              </div>

              <LinkWithFallback
                to="/notifications"
                className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                aria-label="Notifications"
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-br from-company-500 to-company-700 px-1.5 text-[10px] font-bold text-white shadow-sm ring-2 ring-white">
                    {unreadCount}
                  </span>
                )}
              </LinkWithFallback>

              <div className="relative">
                <button
                  type="button"
                  className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-1.5 py-1.5 pr-3 hover:bg-slate-50"
                  onClick={() => setUserMenuOpen((o) => !o)}
                  aria-expanded={userMenuOpen}
                >
                  <div
                    className={cn(
                      'flex size-8 items-center justify-center rounded-lg text-sm font-bold text-white shadow-sm',
                      isCompany
                        ? 'bg-gradient-to-br from-company-500 to-company-700'
                        : 'bg-gradient-to-br from-society-500 to-society-700'
                    )}
                  >
                    {session?.name?.charAt(0)?.toUpperCase()}
                  </div>
                  <div className="hidden text-left sm:block">
                    <div className="text-xs font-bold leading-tight text-slate-900">
                      {session?.name}
                    </div>
                    <div className="text-[10px] font-medium uppercase tracking-wide text-slate-400">
                      {session?.entityType}
                    </div>
                  </div>
                </button>
                {userMenuOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setUserMenuOpen(false)}
                      aria-hidden
                    />
                    <div className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white py-1.5 shadow-xl">
                      <div className="border-b border-slate-100 px-4 py-3">
                        <div className="text-sm font-bold text-slate-900">{session?.name}</div>
                        <div className="text-xs text-slate-500">{session?.email}</div>
                      </div>
                      {[
                        { Icon: UserIcon, label: 'Profile' },
                        { Icon: Settings, label: 'Settings' },
                        { Icon: HelpCircle, label: 'Help center' },
                      ].map(({ Icon, label }) => (
                        <button
                          key={label}
                          type="button"
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
                          onClick={() => setUserMenuOpen(false)}
                        >
                          <Icon size={16} className="text-slate-400" />
                          {label}
                        </button>
                      ))}
                      <div className="border-t border-slate-100 py-1.5">
                        <button
                          type="button"
                          className="flex w-full items-center gap-3 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
                          onClick={() => {
                            logout();
                            navigate('/login');
                            setUserMenuOpen(false);
                          }}
                        >
                          <LogOut size={16} />
                          Sign out
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1">
          <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
            <Outlet />
          </div>
        </main>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex w-full max-w-7xl flex-col items-start justify-between gap-3 px-4 py-5 sm:px-6 md:flex-row md:items-center lg:px-10">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <div className="flex size-7 items-center justify-center rounded-lg bg-gradient-to-br from-society-600 to-company-600 text-white">
                <Sparkles size={13} />
              </div>
              <span className="font-semibold text-slate-700">Soc-Comp</span>
              <span>· © {new Date().getFullYear()} · All rights reserved.</span>
            </div>
            <div className="flex flex-wrap items-center gap-5 text-sm text-slate-500">
              <a href="#" className="hover:text-slate-900">
                Privacy
              </a>
              <a href="#" className="hover:text-slate-900">
                Terms
              </a>
              <a href="#" className="hover:text-slate-900">
                Security
              </a>
              <a href="#" className="hover:text-slate-900">
                Support
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

function LinkWithFallback({ to, className, onClick, children, ...props }) {
  const navigate = useNavigate();
  const tag =
    typeof to === 'string' && to.startsWith('/')
      ? NavLinkWithClass
      : AnchorWithOnClick;
  return tag({ to, className, onClick, children, navigate, ...props });
}

function NavLinkWithClass({ to, className, onClick, children }) {
  return (
    <NavLink to={to} className={className} onClick={onClick}>
      {children}
    </NavLink>
  );
}

function AnchorWithOnClick({ to, className, onClick, children, navigate }) {
  return (
    <a
      href={to}
      className={className}
      onClick={(e) => {
        if (onClick) onClick();
        if (typeof to === 'string' && to.startsWith('/')) {
          e.preventDefault();
          navigate(to);
        }
      }}
    >
      {children}
    </a>
  );
}
