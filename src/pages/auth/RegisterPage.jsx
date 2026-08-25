import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { isWorkEmail } from '../../utils/emailValidation';
import AuthLayout from '../../components/Layout/AuthLayout';
import Button from '../../components/ui/Button';

const inputClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-sm outline-none transition-shadow placeholder:text-slate-400 focus:border-society-600 focus:ring-2 focus:ring-society-100';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [entityType, setEntityType] = useState('society');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [societyType, setSocietyType] = useState('tech');
  const [hasGst, setHasGst] = useState(true);
  const [gstNumber, setGstNumber] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!isWorkEmail(email)) {
      setError('Register with a work or organization email only.');
      return;
    }
    if (entityType === 'company' && hasGst && !gstNumber.trim()) {
      setError('Enter your GST number for API verification.');
      return;
    }
    const result = register({
      entityType,
      name,
      email,
      hasGst,
      gstNumber: gstNumber.trim(),
      societyType,
    });
    if (result.error) {
      setError(result.error);
      return;
    }
    navigate('/pending-verification');
  }

  return (
    <AuthLayout>
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Create account</h1>
        <p className="mt-1 text-sm text-slate-500">
          Societies submit documents for manual review. Companies with GST are verified via API.
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="entityType" className="mb-1.5 block text-sm font-semibold text-slate-700">
              Account type
            </label>
            <select id="entityType" value={entityType} onChange={(e) => setEntityType(e.target.value)} className={inputClass}>
              <option value="society">Society</option>
              <option value="company">Company</option>
            </select>
          </div>
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-slate-700">
              Organization name
            </label>
            <input id="name" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} required />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-slate-700">
              Work email
            </label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} required />
          </div>
          {entityType === 'society' && (
            <>
              <div>
                <label htmlFor="societyType" className="mb-1.5 block text-sm font-semibold text-slate-700">
                  Society focus
                </label>
                <select id="societyType" value={societyType} onChange={(e) => setSocietyType(e.target.value)} className={inputClass}>
                  <option value="tech">Tech</option>
                  <option value="environment">Environment</option>
                  <option value="cultural">Cultural</option>
                  <option value="general">General</option>
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-700">Verification documents</label>
                <input type="file" multiple className="text-sm text-slate-600" />
                <p className="mt-1 text-xs text-slate-500">Upload registration or authorization documents (any format).</p>
              </div>
            </>
          )}
          {entityType === 'company' && (
            <>
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input type="checkbox" checked={hasGst} onChange={(e) => setHasGst(e.target.checked)} className="rounded" />
                We have a GST number
              </label>
              {hasGst ? (
                <div>
                  <label htmlFor="gst" className="mb-1.5 block text-sm font-semibold text-slate-700">GST number</label>
                  <input id="gst" value={gstNumber} onChange={(e) => setGstNumber(e.target.value)} placeholder="Verified via API after submit" className={inputClass} />
                </div>
              ) : (
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-700">Verification documents</label>
                  <input type="file" multiple className="text-sm text-slate-600" />
                </div>
              )}
            </>
          )}
          {error && <p className="text-sm text-red-600">{error}</p>}
          <Button type="submit" variant="primary" className="w-full">
            Submit for verification
          </Button>
          <Link to="/login" className="block text-center text-sm font-medium text-society-700 hover:underline">
            Already have an account?
          </Link>
        </form>
      </div>
    </AuthLayout>
  );
}
