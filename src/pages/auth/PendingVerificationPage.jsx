import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import * as api from '../../api/client';
import PageHeader from '../../components/ui/PageHeader';
import ListingCard from '../../components/ui/ListingCard';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

export default function PendingVerificationPage() {
  const { session, simulateVerificationApproved, refresh } = useAuth();

  if (!session) return null;

  const companies = api.listCompanies();
  const societies = api.listSocieties();

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Your account is pending verification. You will receive an email when approved.
          Main features stay locked until then.
        </div>
        <div className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-bold text-slate-900">Verification status</h2>
          <p className="mt-2">
            <Badge variant="pending">Pending</Badge>{' '}
            <span className="text-sm text-slate-600">
              {session.verificationStatus === 'pending_gst_api'
                ? 'GST verification in progress via API'
                : 'Manual document review in progress'}
            </span>
          </p>
          <Button variant="secondary" className="mt-4" onClick={() => { simulateVerificationApproved(); refresh(); }}>
            Dev: simulate approval email
          </Button>
        </div>
        <PageHeader title="Limited browse" description="Preview listings — full access unlocks after verification." />
        <section className="mb-8">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">Companies</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {companies.map((c) => (
              <ListingCard key={c.id} entityType="company" title={c.name} description={c.bio} />
            ))}
          </div>
        </section>
        <section className="mb-8">
          <h2 className="mb-4 text-sm font-bold uppercase tracking-wide text-slate-500">Societies</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {societies.map((s) => (
              <ListingCard key={s.id} entityType="society" title={s.name} description={s.bio} />
            ))}
          </div>
        </section>
        <Link to="/login" className="text-sm font-medium text-society-700 hover:underline">
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
