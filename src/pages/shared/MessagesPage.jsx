import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, Send } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import * as api from '../../api/client';
import { validateRestrictedMessage } from '../../utils/messageFilter';
import PageHeader from '../../components/ui/PageHeader';
import EmptyState from '../../components/ui/EmptyState';
import Button, { buttonClass } from '../../components/ui/Button';
import { cn } from '../../lib/cn';

const textareaClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm shadow-sm outline-none focus:border-society-600 focus:ring-2 focus:ring-society-100';

export default function MessagesPage() {
  const { session, refresh, tick } = useAuth();
  const threads = api.listThreadsForEntity(session.entityId);
  const [activeId, setActiveId] = useState(threads[0]?.id ?? '');

  void tick;
  const active = threads.find((t) => t.id === activeId);

  return (
    <>
      <PageHeader
        title="Messages"
        description="Restricted chat — emails and phone numbers are blocked until collaboration completes."
      />
      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <h3 className="mb-3 text-sm font-bold text-slate-900">Conversations</h3>
          {threads.length === 0 ? (
            <EmptyState
              icon={MessageSquare}
              title="No conversations"
              description="Send an intro message or get approved on an application."
            />
          ) : (
            <div className="space-y-1">
              {threads.map((t) => {
                const partnerId = session.entityType === 'society' ? t.companyId : t.societyId;
                const partner =
                  session.entityType === 'society'
                    ? api.getCompany(partnerId)
                    : api.getSociety(partnerId);
                const lastMsg = t.messages[t.messages.length - 1];
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={cn(
                      'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors',
                      t.id === activeId ? 'bg-slate-100' : 'hover:bg-slate-50'
                    )}
                    onClick={() => setActiveId(t.id)}
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-society-100 text-sm font-bold text-society-700">
                      {partner?.name?.charAt(0)?.toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-semibold">{partner?.name ?? 'Unknown'}</div>
                      {lastMsg && (
                        <div className="truncate text-xs text-slate-500">{lastMsg.content}</div>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
        <div className="flex min-h-[480px] flex-col rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          {active ? (
            <ThreadPanel thread={active} session={session} onSent={refresh} />
          ) : (
            <EmptyState title="Select a conversation" description="Choose a thread from the left." />
          )}
        </div>
      </div>
    </>
  );
}

function ThreadPanel({ thread, session, onSent }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  function send() {
    const check = validateRestrictedMessage(text);
    if (!check.ok) {
      setError(check.reason);
      return;
    }
    setError('');
    api.sendThreadMessage(thread.id, session, text);
    setText('');
    onSent();
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-sm font-bold text-slate-900">Restricted thread</h3>
        {thread.collaborationId && (
          <Link to={`/collaborations/${thread.collaborationId}`} className="text-sm font-medium text-society-700 hover:underline">
            View collaboration
          </Link>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-3 overflow-y-auto rounded-lg bg-slate-50 p-4">
        {thread.messages.length === 0 ? (
          <p className="m-auto text-center text-sm text-slate-500">No messages yet. Start the conversation.</p>
        ) : (
          thread.messages.map((m) => (
            <div
              key={m.id}
              className={cn(
                'max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed',
                m.senderId === session.entityId
                  ? 'ml-auto rounded-br-sm bg-slate-900 text-white'
                  : 'rounded-bl-sm border border-slate-200 bg-white text-slate-800'
              )}
            >
              {m.content}
            </div>
          ))
        )}
      </div>
      <div className="mt-4 border-t border-slate-100 pt-4">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Message (no email or phone numbers)"
          className={cn(textareaClass, 'mb-2 min-h-[80px]')}
        />
        {error && <p className="mb-2 text-sm text-red-600">{error}</p>}
        <div className="flex flex-wrap gap-2">
          <Button variant="primary" onClick={send}>
            <Send size={16} />
            Send
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              api.startCollaborationFromThread(thread.id, session);
              onSent();
            }}
          >
            Agree to work together
          </Button>
        </div>
      </div>
    </>
  );
}
