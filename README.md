# Soc-Comp

Platform frontend connecting **societies** and **companies** for events, campaigns, restricted messaging, contract negotiation, and escrow-style payments.

## Stack

- React 19 (Create React App)
- React Router 7
- Mock API persisted in `localStorage` ([`src/api/client.js`](src/api/client.js)) until a backend is available

## Run locally

```bash
npm install
npm start
```

## Demo accounts

| Role    | Email                         |
|---------|-------------------------------|
| Society | `contact@campusinnovators.edu` |
| Company | `partnerships@novabrands.co`   |

New registrations stay on **pending verification** with limited browse until you use **Dev: simulate approval email** on the pending page.

## Main flows (UI)

1. **Auth** — work-email validation; register with GST (companies) or documents (societies).
2. **Society** — home (AI suggestions), explore companies/tasks, apply to campaigns, post events, LinkedIn-style intro messages.
3. **Company** — home, explore societies/events, apply to events, post tasks, intro messages.
4. **Dashboard** — approve applications → opens messaging and collaboration record.
5. **Collaboration** — agree to work → terms (accept/reject/propose) → AI contract draft → escrow (mock) → deliverables UI (proof/revision/dispute hooks for backend).
6. **Messages** — content filter blocks email and phone numbers.

## Next integration steps

- Replace mock client with REST/GraphQL and Google OAuth.
- Wire GST verification API, file uploads, payment gateway, and scheduled jobs for deliverable timers/disputes.
