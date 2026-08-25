import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import * as api from '../../api/client';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';

const inputClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-sm outline-none focus:border-company-600 focus:ring-2 focus:ring-company-100';

export default function PostTaskPage() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [validTill, setValidTill] = useState('');

  function submit(e) {
    e.preventDefault();
    api.createTask(session.entityId, { content, startDate, endDate, validTill });
    navigate('/company/home');
  }

  return (
    <>
      <PageHeader title="Post task / campaign" description="Create campaigns for societies to discover and apply to." />
      <form className="max-w-lg space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm" onSubmit={submit}>
        <div>
          <label htmlFor="content" className="mb-1.5 block text-sm font-semibold text-slate-700">Description</label>
          <textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} className={inputClass} required />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="start" className="mb-1.5 block text-sm font-semibold text-slate-700">Campaign start</label>
            <input id="start" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className={inputClass} required />
          </div>
          <div>
            <label htmlFor="end" className="mb-1.5 block text-sm font-semibold text-slate-700">Campaign end</label>
            <input id="end" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={inputClass} required />
          </div>
        </div>
        <div>
          <label htmlFor="valid" className="mb-1.5 block text-sm font-semibold text-slate-700">Applications valid till</label>
          <input id="valid" type="date" value={validTill} onChange={(e) => setValidTill(e.target.value)} className={inputClass} required />
        </div>
        <Button type="submit" variant="company">Publish campaign</Button>
      </form>
    </>
  );
}
