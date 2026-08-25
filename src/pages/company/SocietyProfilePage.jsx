import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Send } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import * as api from '../../api/client';
import { validateRestrictedMessage } from '../../utils/messageFilter';
import ProfileHero from '../../components/ui/ProfileHero';
import Button from '../../components/ui/Button';
import { cn } from '../../lib/cn';

const textareaClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-sm outline-none focus:border-company-600 focus:ring-2 focus:ring-company-100 min-h-[100px]';

export default function SocietyProfilePage() {
  const { id } = useParams();
  const { session, refresh } = useAuth();
  const society = api.getSociety(id);
  const [intro, setIntro] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  if (!society) return <p className="text-slate-600">Society not found.</p>;

  function sendIntro() {
    const check = validateRestrictedMessage(intro);
    if (!check.ok) {
      setError(check.reason);
      return;
    }
    api.sendLinkedInStyleMessage(session, 'society', id, intro);
    setSent(true);
    setIntro('');
    refresh();
  }

  return (
    <>
      <ProfileHero
        entityType="society"
        name={society.name}
        bio={society.bio}
        meta={society.type ? `Focus: ${society.type}` : null}
      />
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="font-semibold text-slate-900">Send one intro message</h3>
        <p className="mt-1 text-sm text-slate-500">
          One message to start — the society gets notified and can reply.
        </p>
        <textarea
          value={intro}
          onChange={(e) => setIntro(e.target.value)}
          placeholder="Introduce your company (no contact details)"
          className={cn(textareaClass, 'mt-4')}
        />
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        {sent && <p className="mt-2 text-sm text-emerald-600">Message sent successfully.</p>}
        <Button variant="company" className="mt-4" onClick={sendIntro}>
          <Send size={16} />
          Send message
        </Button>
      </div>
    </>
  );
}
