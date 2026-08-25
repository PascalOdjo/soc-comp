import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import * as api from '../../api/client';
import PageHeader from '../../components/ui/PageHeader';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { cn } from '../../lib/cn';

const STEPS = ['approved', 'terms_negotiation', 'contract_draft', 'escrow_pending', 'active'];

const textareaClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-sm outline-none focus:border-society-600 focus:ring-2 focus:ring-society-100';

export default function CollaborationPage() {
  const { id } = useParams();
  const { session, refresh, tick } = useAuth();
  void tick;
  const collab = api.getCollaboration(id);
  const [contractEdit, setContractEdit] = useState('');

  useEffect(() => {
    if (collab?.contractDraft) setContractEdit(collab.contractDraft);
  }, [collab?.contractDraft, collab?.id]);

  if (!collab) return <p className="text-slate-600">Collaboration not found.</p>;

  const society = api.getSociety(collab.societyId);
  const company = api.getCompany(collab.companyId);
  const isParty = session.entityId === collab.societyId || session.entityId === collab.companyId;

  if (!isParty) return <p className="text-slate-600">You do not have access to this collaboration.</p>;

  const currentStepIndex = STEPS.indexOf(collab.status === 'signed' ? 'escrow_pending' : collab.status);

  return (
    <>
      <PageHeader title="Collaboration" description={`${company?.name} × ${society?.name}`} />

      <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="mb-4 font-semibold text-slate-900">Progress</h3>
        {STEPS.map((step, i) => {
          const isActive = collab.status === step;
          const isDone = i < currentStepIndex || (collab.status === 'signed' && step === 'escrow_pending');
          return (
            <div key={step} className="flex items-center gap-3 border-b border-slate-100 py-3 last:border-0">
              <div
                className={cn(
                  'h-2.5 w-2.5 shrink-0 rounded-full',
                  isDone && 'bg-emerald-500',
                  isActive && 'bg-society-700 ring-4 ring-society-100',
                  !isDone && !isActive && 'bg-slate-200'
                )}
              />
              <strong className="text-sm capitalize text-slate-800">{step.replace(/_/g, ' ')}</strong>
            </div>
          );
        })}
      </section>

      {(collab.status === 'approved' || collab.agreeSociety || collab.agreeCompany) && (
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900">Agree to work together</h2>
          <p className="mt-1 text-sm text-slate-500">
            Society: {collab.agreeSociety ? 'Yes' : 'Pending'} · Company:{' '}
            {collab.agreeCompany ? 'Yes' : 'Pending'}
          </p>
          {(!collab.agreeSociety || !collab.agreeCompany) && (
            <Button
              variant="primary"
              className="mt-4"
              onClick={() => {
                api.setAgreeToWork(collab.id, session);
                refresh();
              }}
            >
              I agree to work together
            </Button>
          )}
        </section>
      )}

      {collab.status === 'terms_negotiation' && (
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-semibold text-slate-900">Terms of agreement</h2>
          {collab.terms.map((term) => (
            <TermRow key={term.id} term={term} collabId={collab.id} session={session} onUpdate={refresh} />
          ))}
        </section>
      )}

      {['contract_draft', 'escrow_pending', 'active', 'signed'].includes(collab.status) && (
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="flex items-center gap-2 font-semibold text-slate-900">
            Contract draft{' '}
            <Badge variant="ai">
              <span className="inline-flex items-center gap-1">
                <Sparkles size={10} /> AI-assisted
              </span>
            </Badge>
          </h2>
          <textarea
            className={cn(textareaClass, 'mt-4 min-h-[220px]')}
            value={contractEdit || collab.contractDraft}
            onChange={(e) => setContractEdit(e.target.value)}
            disabled={collab.status !== 'contract_draft'}
          />
          {collab.status === 'contract_draft' && (
            <div className="mt-3 flex flex-wrap gap-2">
              <Button variant="secondary" onClick={() => { api.proposeContractChange(collab.id, contractEdit); refresh(); }}>
                Propose changes
              </Button>
              <Button variant="primary" onClick={() => { api.acceptContract(collab.id, session); refresh(); }}>
                Accept contract
              </Button>
            </div>
          )}
          <p className="mt-3 text-xs text-slate-500">
            Society accepted: {collab.contractSocietyAccepted ? 'Yes' : 'No'} · Company accepted:{' '}
            {collab.contractCompanyAccepted ? 'Yes' : 'No'}
          </p>
        </section>
      )}

      {collab.status === 'escrow_pending' && session.entityType === 'company' && (
        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900">Escrow payment</h2>
          <p className="mt-1 text-sm text-slate-600">
            Pay the platform in full before signing. Funds are released per deliverable after verification.
          </p>
          <Button variant="company" className="mt-4" onClick={() => { api.payEscrow(collab.id); refresh(); }}>
            Pay escrow (mock)
          </Button>
        </section>
      )}

      {collab.deliverables?.length > 0 && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900">Deliverables & proof</h2>
          <p className="mt-1 text-sm text-slate-500">
            Societies upload any format. Companies approve, reject (max 2 revisions), or dispute.
          </p>
          {collab.deliverables.map((d) => (
            <div key={d.id} className="mt-4 border-t border-slate-100 pt-4">
              <strong className="text-slate-900">{d.title}</strong>
              <span className="text-slate-600"> — ₹{d.amount.toLocaleString()}</span>
              <div className="mt-1 text-xs text-slate-500">
                Deadline: {d.deadline} · {d.verificationMethod}
              </div>
              <Badge variant="pending" className="mt-2">{d.status}</Badge>
              {session.entityType === 'society' && (
                <div className="mt-3">
                  <input type="file" multiple className="text-sm text-slate-600" />
                  <p className="mt-1 text-xs text-slate-500">3 days to upload after deadline (backend rule).</p>
                </div>
              )}
              {session.entityType === 'company' && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="primary" size="sm">Approve proof</Button>
                  <Button variant="secondary" size="sm">Request revision</Button>
                  <Button variant="secondary" size="sm">Raise dispute</Button>
                </div>
              )}
            </div>
          ))}
        </section>
      )}
    </>
  );
}

function TermRow({ term, collabId, session, onUpdate }) {
  const [edit, setEdit] = useState(term.text);

  return (
    <div className="mb-4 border-b border-slate-100 pb-4 last:mb-0 last:border-0">
      <textarea value={edit} onChange={(e) => setEdit(e.target.value)} className={textareaClass} />
      <p className="mt-2 text-xs text-slate-500">
        Society: {term.societyAccepted ? 'Accepted' : '—'} · Company:{' '}
        {term.companyAccepted ? 'Accepted' : '—'}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">
        <Button variant="primary" size="sm" onClick={() => { api.updateTerm(collabId, term.id, 'accept', session); onUpdate(); }}>
          Accept
        </Button>
        <Button variant="secondary" size="sm" onClick={() => { api.updateTerm(collabId, term.id, 'reject', session); onUpdate(); }}>
          Reject
        </Button>
        <Button variant="secondary" size="sm" onClick={() => { api.updateTerm(collabId, term.id, 'propose', session, edit); onUpdate(); }}>
          Propose modified terms
        </Button>
      </div>
    </div>
  );
}
