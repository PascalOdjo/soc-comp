import {
  LayoutDashboard,
  Home,
  Search,
  PlusCircle,
  MessageSquare,
  Bell,
} from 'lucide-react';

export const societyNav = [
  { to: '/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/society/home', label: 'Home', end: true, Icon: Home },
  { to: '/society/companies', label: 'Explore companies', Icon: Search },
  { to: '/society/tasks', label: 'Tasks / campaigns', Icon: Search },
  { to: '/society/events/new', label: 'Post event', Icon: PlusCircle },
  { to: '/messages', label: 'Messages', Icon: MessageSquare },
  { to: '/notifications', label: 'Notifications', Icon: Bell, showBadge: true },
];

export const companyNav = [
  { to: '/dashboard', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/company/home', label: 'Home', end: true, Icon: Home },
  { to: '/company/societies', label: 'Explore societies', Icon: Search },
  { to: '/company/events', label: 'Explore events', Icon: Search },
  { to: '/company/tasks/new', label: 'Post task', Icon: PlusCircle },
  { to: '/messages', label: 'Messages', Icon: MessageSquare },
  { to: '/notifications', label: 'Notifications', Icon: Bell, showBadge: true },
];
