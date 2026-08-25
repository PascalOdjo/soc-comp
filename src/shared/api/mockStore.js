const STORAGE_KEY = 'soc-comp-mock-v1';

const seed = () => ({
  societies: [
    {
      id: 'soc-1',
      name: 'Campus Innovators Society',
      email: 'contact@campusinnovators.edu',
      type: 'tech',
      bio: 'Student-led tech and entrepreneurship events.',
      createdAt: '2026-01-10T10:00:00Z',
    },
    {
      id: 'soc-2',
      name: 'Green Earth Collective',
      email: 'hello@greenearth.org',
      type: 'environment',
      bio: 'Sustainability drives and community clean-ups.',
      createdAt: '2026-02-01T10:00:00Z',
    },
  ],
  companies: [
    {
      id: 'comp-1',
      name: 'Nova Brands Pvt Ltd',
      email: 'partnerships@novabrands.co',
      gstNumber: '29ABCDE1234F1Z5',
      bio: 'Consumer brand activations on campuses.',
      createdAt: '2026-01-05T10:00:00Z',
    },
    {
      id: 'comp-2',
      name: 'SkillForge Labs',
      email: 'campus@skillforge.io',
      gstNumber: null,
      bio: 'Ed-tech hiring and workshop campaigns.',
      createdAt: '2026-02-15T10:00:00Z',
    },
  ],
  events: [
    {
      id: 'evt-1',
      content: 'Annual Hackathon 2026 — 500+ participants, sponsor booths welcome.',
      societyId: 'soc-1',
      mediaId: null,
      startDate: '2026-09-12',
      endDate: '2026-09-14',
      createdAt: '2026-03-01T10:00:00Z',
    },
    {
      id: 'evt-2',
      content: 'City-wide sustainability week with volunteer drives.',
      societyId: 'soc-2',
      mediaId: null,
      startDate: '2026-10-01',
      endDate: '2026-10-07',
      createdAt: '2026-03-10T10:00:00Z',
    },
  ],
  tasks: [
    {
      id: 'task-1',
      content: 'Campus ambassador program — onboard 20 societies in Q3.',
      companyId: 'comp-1',
      mediaId: null,
      startDate: '2026-08-01',
      endDate: '2026-11-30',
      validTill: '2026-07-15',
      createdAt: '2026-03-05T10:00:00Z',
    },
    {
      id: 'task-2',
      content: 'Host 3 coding workshops with post-event hiring funnel.',
      companyId: 'comp-2',
      mediaId: null,
      startDate: '2026-09-01',
      endDate: '2026-12-15',
      validTill: '2026-08-20',
      createdAt: '2026-03-12T10:00:00Z',
    },
  ],
  applications: [],
  collaborations: [],
  messageThreads: [],
  notifications: [],
  session: null,
});

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore */
  }
  const data = seed();
  save(data);
  return data;
}

function save(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let cache = null;

export function getStore() {
  if (!cache) cache = load();
  return cache;
}

export function persist() {
  save(cache);
}

export function resetStore() {
  cache = seed();
  persist();
}

export function uid(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}
