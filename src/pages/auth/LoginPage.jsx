import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { isWorkEmail } from '../../utils/emailValidation';
import AuthLayout from '../../components/Layout/AuthLayout';
import Button from '../../components/ui/Button';

const inputClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-sm outline-none transition-shadow placeholder:text-slate-400 focus:border-society-600 focus:ring-2 focus:ring-society-100';

export default function LoginPage() {
  const { loginWithGoogleMock } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [entityType, setEntityType] = useState('society');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!isWorkEmail(email)) {
      setError('Use your Google work or organization email (not personal Gmail).');
      return;
    }
    const result = loginWithGoogleMock({ email, entityType });
    if (result.error) {
      setError(result.error);
      return;
    }
    const verified = result.session.verificationStatus === 'verified';
    navigate(
      verified
        ? result.session.entityType === 'company'
          ? '/company/home'
          : '/society/home'
        : '/pending-verification'
    );
  }

  return (
    <AuthLayout>
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Sign in</h1>
        <p className="mt-1 text-sm text-slate-500">
          Continue with your Google work email. Personal Gmail addresses are not allowed.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="entityType" className="mb-1.5 block text-sm font-semibold text-slate-700">
              I am a
            </label>
            <select
              id="entityType"
              value={entityType}
              onChange={(e) => setEntityType(e.target.value)}
              className={inputClass}
            >
              <option value="society">Society</option>
              <option value="company">Company</option>
            </select>
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-700">
              Work email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@organization.com"
              className={inputClass}
              required
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit" variant="primary" className="w-full">
            Continue with Google
          </Button>
          <p className="text-xs text-slate-500">
            Demo: <code className="rounded bg-slate-100 px-1">contact@campusinnovators.edu</code>{' '}
            (society) or{' '}
            <code className="rounded bg-slate-100 px-1">partnerships@novabrands.co</code> (company).
          </p>
          <Link to="/register" className="block text-center text-sm font-medium text-society-700 hover:underline">
            Create an account
          </Link>
        </form>
      </div>
    </AuthLayout>
  );
}
