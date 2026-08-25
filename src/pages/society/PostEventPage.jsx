import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import * as api from '../../api/client';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';

const inputClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-sm outline-none focus:border-society-600 focus:ring-2 focus:ring-society-100';

export default function PostEventPage() {
  const { session } = useAuth();
  const navigate = useNavigate();
  const [content, setContent] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  function submit(e) {
    e.preventDefault();
    api.createEvent(session.entityId, { content, startDate, endDate });
    navigate('/society/home');
  }

  return (
    <>
      <PageHeader title="Post event" description="Share upcoming events companies can discover and apply to." />
      <form className="max-w-lg space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm" onSubmit={submit}>
        <div>
          <label htmlFor="content" className="mb-1.5 block text-sm font-semibold text-slate-700">Description</label>
          <textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} className={inputClass} required />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="start" className="mb-1.5 block text-sm font-semibold text-slate-700">Start date</label>
            <input id="start" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className={inputClass} required />
          </div>
          <div>
            <label htmlFor="end" className="mb-1.5 block text-sm font-semibold text-slate-700">End date</label>
            <input id="end" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className={inputClass} required />
          </div>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-slate-700">Media</label>
          <input type="file" accept="image/*,video/*" className="text-sm text-slate-600" />
        </div>
        <Button type="submit" variant="society">Publish event</Button>
      </form>
    </>
  );
}
