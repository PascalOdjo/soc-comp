import {
  getStore,
  persist,
  uid,
} from './mockStore';

function notify(userId, title, body, href) {
  const store = getStore();
  store.notifications.unshift({
    id: uid('notif'),
    userId,
    title,
    body,
    href,
    read: false,
    createdAt: new Date().toISOString(),
  });
  persist();
}

export function getSession() {
  return getStore().session;
}

export function loginWithGoogleMock({ email, entityType }) {
  const store = getStore();
  const normalized = email.trim().toLowerCase();
  let profile =
    entityType === 'society'
      ? store.societies.find((s) => s.email === normalized)
      : store.companies.find((c) => c.email === normalized);

  if (!profile) {
    return { error: 'No account found. Register first with this work email.' };
  }

  const verification = profile.verificationStatus ?? 'verified';
  store.session = {
    entityType,
    entityId: profile.id,
    email: normalized,
    name: profile.name,
    verificationStatus: verification,
  };
  persist();
  return { session: store.session };
}

export function registerEntity(payload) {
  const store = getStore();
  const {
    entityType,
    name,
    email,
    gstNumber,
    hasGst,
    societyType,
  } = payload;
  const normalized = email.trim().toLowerCase();

  const exists =
    entityType === 'society'
      ? store.societies.some((s) => s.email === normalized)
      : store.companies.some((c) => c.email === normalized);

  if (exists) {
    return { error: 'An account with this email already exists.' };
  }

  const verificationStatus = 'pending';
  let profile;

  if (entityType === 'society') {
    profile = {
      id: uid('soc'),
      name,
      email: normalized,
      type: societyType || 'general',
      bio: '',
      verificationStatus,
      documentsSubmitted: true,
      createdAt: new Date().toISOString(),
    };
    store.societies.push(profile);
  } else {
    profile = {
      id: uid('comp'),
      name,
      email: normalized,
      gstNumber: hasGst ? gstNumber : null,
      bio: '',
      verificationStatus:
        hasGst && gstNumber ? 'pending_gst_api' : 'pending_manual',
      documentsSubmitted: !hasGst,
      createdAt: new Date().toISOString(),
    };
    store.companies.push(profile);
  }

  store.session = {
    entityType,
    entityId: profile.id,
    email: normalized,
    name: profile.name,
    verificationStatus: profile.verificationStatus,
  };

  notify(
    profile.id,
    'Verification submitted',
    'We will email you when your account is verified. You can browse limited pages until then.',
    '/pending-verification'
  );

  persist();
  return { session: store.session };
}

/** Dev helper: mark current user verified */
export function simulateVerificationApproved() {
  const store = getStore();
  if (!store.session) return;
  const { entityType, entityId } = store.session;
  if (entityType === 'society') {
    const s = store.societies.find((x) => x.id === entityId);
    if (s) s.verificationStatus = 'verified';
  } else {
    const c = store.companies.find((x) => x.id === entityId);
    if (c) c.verificationStatus = 'verified';
  }
  store.session.verificationStatus = 'verified';
  notify(
    entityId,
    'Account verified',
    'You now have full access to the platform.',
    '/dashboard'
  );
  persist();
}

export function logout() {
  const store = getStore();
  store.session = null;
  persist();
}

export function listSocieties() {
  return getStore().societies;
}

export function listCompanies() {
  return getStore().companies;
}

export function listEvents() {
  return getStore().events;
}

export function listTasks() {
  return getStore().tasks;
}

export function getSociety(id) {
  return getStore().societies.find((s) => s.id === id);
}

export function getCompany(id) {
  return getStore().companies.find((c) => c.id === id);
}

export function createEvent(societyId, data) {
  const store = getStore();
  const event = {
    id: uid('evt'),
    societyId,
    mediaId: null,
    content: data.content,
    startDate: data.startDate,
    endDate: data.endDate,
    createdAt: new Date().toISOString(),
  };
  store.events.unshift(event);
  persist();
  return event;
}

export function createTask(companyId, data) {
  const store = getStore();
  const task = {
    id: uid('task'),
    companyId,
    mediaId: null,
    content: data.content,
    startDate: data.startDate,
    endDate: data.endDate,
    validTill: data.validTill,
    createdAt: new Date().toISOString(),
  };
  store.tasks.unshift(task);
  persist();
  return task;
}

export function applyToTask(societyId, taskId) {
  const store = getStore();
  const task = store.tasks.find((t) => t.id === taskId);
  if (!task) return { error: 'Task not found' };

  const dup = store.applications.find(
    (a) => a.type === 'task' && a.applicantId === societyId && a.targetId === taskId
  );
  if (dup) return { error: 'Already applied to this task.' };

  const application = {
    id: uid('app'),
    type: 'task',
    applicantType: 'society',
    applicantId: societyId,
    targetId: taskId,
    ownerId: task.companyId,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  store.applications.push(application);

  notify(
    task.companyId,
    'New task application',
    'A society applied to your campaign. Review and approve to open messaging.',
    '/company/home'
  );

  persist();
  return { application };
}

export function applyToEvent(companyId, eventId) {
  const store = getStore();
  const event = store.events.find((e) => e.id === eventId);
  if (!event) return { error: 'Event not found' };

  const dup = store.applications.find(
    (a) =>
      a.type === 'event' &&
      a.applicantId === companyId &&
      a.targetId === eventId
  );
  if (dup) return { error: 'Already applied to this event.' };

  const application = {
    id: uid('app'),
    type: 'event',
    applicantType: 'company',
    applicantId: companyId,
    targetId: eventId,
    ownerId: event.societyId,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  store.applications.push(application);

  notify(
    event.societyId,
    'New event application',
    'A company applied to your event. Approve to start restricted messaging.',
    '/society/home'
  );

  persist();
  return { application };
}

export function listApplicationsForOwner(ownerId) {
  return getStore().applications.filter((a) => a.ownerId === ownerId);
}

export function approveApplication(applicationId) {
  const store = getStore();
  const app = store.applications.find((a) => a.id === applicationId);
  if (!app) return { error: 'Application not found' };

  app.status = 'approved';
  let societyId;
  let companyId;
  let taskId;
  let eventId;
  let source;

  if (app.type === 'task') {
    const task = store.tasks.find((t) => t.id === app.targetId);
    societyId = app.applicantId;
    companyId = task.companyId;
    taskId = task.id;
    source = 'task_application';
  } else {
    const event = store.events.find((e) => e.id === app.targetId);
    companyId = app.applicantId;
    societyId = event.societyId;
    eventId = event.id;
    source = 'event_application';
  }

  const collab = {
    id: uid('collab'),
    societyId,
    companyId,
    source,
    taskId: taskId ?? null,
    eventId: eventId ?? null,
    status: 'approved',
    agreeSociety: false,
    agreeCompany: false,
    terms: [],
    contractDraft: '',
    contractSocietyAccepted: false,
    contractCompanyAccepted: false,
    escrowPaid: false,
    signedAt: null,
    deliverables: [],
    createdAt: new Date().toISOString(),
  };
  store.collaborations.push(collab);

  const thread = ensureThread(societyId, companyId, collab.id);

  notify(
    societyId,
    'Application approved',
    'Messaging is now open. Agree to work together when ready.',
    `/collaborations/${collab.id}`
  );
  notify(
    companyId,
    'Application approved',
    'Messaging is now open. Agree to work together when ready.',
    `/collaborations/${collab.id}`
  );

  persist();
  return { collaboration: collab, thread };
}

function ensureThread(societyId, companyId, collaborationId) {
  const store = getStore();
  let thread = store.messageThreads.find(
    (t) => t.societyId === societyId && t.companyId === companyId
  );
  if (!thread) {
    thread = {
      id: uid('thread'),
      societyId,
      companyId,
      collaborationId,
      messages: [],
      restricted: true,
      createdAt: new Date().toISOString(),
    };
    store.messageThreads.push(thread);
  } else {
    thread.collaborationId = collaborationId;
    thread.restricted = true;
  }
  return thread;
}

export function sendLinkedInStyleMessage(fromSession, toEntityType, toEntityId, content) {
  const store = getStore();
  let societyId;
  let companyId;

  if (fromSession.entityType === 'society') {
    societyId = fromSession.entityId;
    companyId = toEntityId;
  } else {
    companyId = fromSession.entityId;
    societyId = toEntityId;
  }

  let thread = store.messageThreads.find(
    (t) => t.societyId === societyId && t.companyId === companyId
  );

  if (!thread) {
    thread = {
      id: uid('thread'),
      societyId,
      companyId,
      collaborationId: null,
      messages: [],
      restricted: true,
      createdAt: new Date().toISOString(),
    };
    store.messageThreads.push(thread);
    const notifyTarget =
      fromSession.entityType === 'society' ? companyId : societyId;
    notify(
      notifyTarget,
      'New connection message',
      'Someone sent you a restricted intro message.',
      '/messages'
    );
  }

  thread.messages.push({
    id: uid('msg'),
    senderType: fromSession.entityType,
    senderId: fromSession.entityId,
    content,
    createdAt: new Date().toISOString(),
  });

  persist();
  return { thread };
}

export function listThreadsForEntity(entityId) {
  const store = getStore();
  return store.messageThreads.filter(
    (t) => t.societyId === entityId || t.companyId === entityId
  );
}

export function getThread(threadId) {
  return getStore().messageThreads.find((t) => t.id === threadId);
}

export function sendThreadMessage(threadId, session, content) {
  const store = getStore();
  const thread = store.messageThreads.find((t) => t.id === threadId);
  if (!thread) return { error: 'Thread not found' };

  thread.messages.push({
    id: uid('msg'),
    senderType: session.entityType,
    senderId: session.entityId,
    content,
    createdAt: new Date().toISOString(),
  });
  persist();
  return { thread };
}

export function listCollaborationsForEntity(entityId, entityType) {
  const store = getStore();
  return store.collaborations.filter((c) =>
    entityType === 'society' ? c.societyId === entityId : c.companyId === entityId
  );
}

export function getCollaboration(id) {
  return getStore().collaborations.find((c) => c.id === id);
}

export function setAgreeToWork(collabId, session) {
  const collab = getCollaboration(collabId);
  if (!collab) return { error: 'Not found' };
  if (session.entityType === 'society') collab.agreeSociety = true;
  else collab.agreeCompany = true;

  if (collab.agreeSociety && collab.agreeCompany) {
    collab.status = 'terms_negotiation';
    if (collab.terms.length === 0) {
      collab.terms = [
        {
          id: uid('term'),
          text: 'Deliverables and milestones to be defined jointly.',
          societyAccepted: false,
          companyAccepted: false,
        },
        {
          id: uid('term'),
          text: 'Proof verification process as agreed in contract.',
          societyAccepted: false,
          companyAccepted: false,
        },
      ];
    }
  }
  persist();
  return { collaboration: collab };
}

export function updateTerm(collabId, termId, action, session, newText) {
  const collab = getCollaboration(collabId);
  if (!collab) return { error: 'Not found' };
  const term = collab.terms.find((t) => t.id === termId);
  if (!term) return { error: 'Term not found' };

  if (action === 'propose' && newText) {
    term.text = newText;
    term.societyAccepted = false;
    term.companyAccepted = false;
  } else if (action === 'accept') {
    if (session.entityType === 'society') term.societyAccepted = true;
    else term.companyAccepted = true;
  } else if (action === 'reject') {
    if (session.entityType === 'society') term.societyAccepted = false;
    else term.companyAccepted = false;
  }

  const allAccepted =
    collab.terms.length > 0 &&
    collab.terms.every((t) => t.societyAccepted && t.companyAccepted);

  if (allAccepted) {
    collab.status = 'contract_draft';
    collab.contractDraft = buildContractDraft(collab);
  }

  persist();
  return { collaboration: collab };
}

function buildContractDraft(collab) {
  const society = getSociety(collab.societyId);
  const company = getCompany(collab.companyId);
  const bullets = collab.terms.map((t, i) => `${i + 1}. ${t.text}`).join('\n');
  return `DRAFT COLLABORATION AGREEMENT (AI-assisted)

Between ${company?.name} ("Company") and ${society?.name} ("Society").

Terms agreed:
${bullets}

Escrow: Company shall fund full escrow before signing.
Validity: Project end date + 1.5 months.
Deliverables: Parties shall define count, amounts, and verification in the next step.

This draft may be edited via propose changes until both parties accept.`;
}

export function proposeContractChange(collabId, newDraft) {
  const collab = getCollaboration(collabId);
  if (!collab) return { error: 'Not found' };
  collab.contractDraft = newDraft;
  collab.contractSocietyAccepted = false;
  collab.contractCompanyAccepted = false;
  persist();
  return { collaboration: collab };
}

export function acceptContract(collabId, session) {
  const collab = getCollaboration(collabId);
  if (!collab) return { error: 'Not found' };
  if (session.entityType === 'society') collab.contractSocietyAccepted = true;
  else collab.contractCompanyAccepted = true;

  if (collab.contractSocietyAccepted && collab.contractCompanyAccepted) {
    collab.status = 'escrow_pending';
  }
  persist();
  return { collaboration: collab };
}

export function payEscrow(collabId) {
  const collab = getCollaboration(collabId);
  if (!collab) return { error: 'Not found' };
  collab.escrowPaid = true;
  collab.status = 'signed';
  collab.signedAt = new Date().toISOString();
  if (collab.deliverables.length === 0) {
    collab.deliverables = [
      {
        id: uid('del'),
        title: 'Deliverable 1',
        amount: 50000,
        deadline: '2026-12-01',
        verificationMethod: 'Document upload + company review',
        status: 'awaiting_upload',
        revisionCount: 0,
        uploads: [],
      },
    ];
  }
  collab.status = 'active';
  persist();
  return { collaboration: collab };
}

export function listNotifications(userId) {
  return getStore().notifications.filter((n) => n.userId === userId);
}

export function markNotificationRead(id) {
  const store = getStore();
  const n = store.notifications.find((x) => x.id === id);
  if (n) n.read = true;
  persist();
}

export function getAiSuggestions(session, interactions = []) {
  const store = getStore();
  if (session.entityType === 'society') {
    const tasks = store.tasks.slice(0, 4).map((t) => ({
      type: 'task',
      id: t.id,
      title: t.content.slice(0, 60) + '…',
      reason: 'Matches your society profile & past views',
    }));
    const companies = store.companies.slice(0, 3).map((c) => ({
      type: 'company',
      id: c.id,
      title: c.name,
      reason: interactions.length ? 'Based on your recent activity' : 'Popular with similar societies',
    }));
    return { tasks, companies };
  }
  const events = store.events.slice(0, 4).map((e) => ({
    type: 'event',
    id: e.id,
    title: e.content.slice(0, 60) + '…',
    reason: 'Suggested for your industry',
  }));
  const societies = store.societies.slice(0, 3).map((s) => ({
    type: 'society',
    id: s.id,
    title: s.name,
    reason: 'Aligned with your campaign history',
  }));
  return { events, societies };
}

export function startCollaborationFromThread(threadId, session) {
  const store = getStore();
  const thread = getThread(threadId);
  if (!thread) return { error: 'Thread not found' };

  let collab = store.collaborations.find(
    (c) =>
      c.societyId === thread.societyId &&
      c.companyId === thread.companyId &&
      !['completed', 'terminated'].includes(c.status)
  );

  if (!collab) {
    collab = {
      id: uid('collab'),
      societyId: thread.societyId,
      companyId: thread.companyId,
      source: 'linkedin_message',
      taskId: null,
      eventId: null,
      status: 'approved',
      agreeSociety: false,
      agreeCompany: false,
      terms: [],
      contractDraft: '',
      contractSocietyAccepted: false,
      contractCompanyAccepted: false,
      escrowPaid: false,
      signedAt: null,
      deliverables: [],
      createdAt: new Date().toISOString(),
    };
    store.collaborations.push(collab);
    thread.collaborationId = collab.id;
  }

  if (session.entityType === 'society') collab.agreeSociety = true;
  else collab.agreeCompany = true;

  if (collab.agreeSociety && collab.agreeCompany) {
    collab.status = 'terms_negotiation';
  }

  persist();
  return { collaboration: collab };
}
