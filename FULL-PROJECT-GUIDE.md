# ClientFlow Pro – Full Project Build Guide (Classes 1–25)

**One file, start to finish.** Builds the complete **ClientFlow Pro: AI-Powered Business & Client Management SaaS** from `class-25-production-defense/project`.

| | |
|---|---|
| **Final result** | Multi-tenant Micro-SaaS with Marketing/Pricing page, Role-Based Auth, Client CRM, Gemini AI Follow-up Assistant, Invoicing, Outbound Webhooks, and Subscription Plan Gating |
| **Frontend Tech** | React 19 · Vite · Tailwind CSS v4 · DaisyUI v5 · React Router v7 · React Hot Toast |
| **Backend Tech** | Google Apps Script REST API · Google Sheets Multi-Tenant DB · Gemini 2.5 Flash API · Webhooks |

## Architecture Summary
1. `frontend/src/main.jsx` — Mounts `<BrowserRouter>`, `<AuthProvider>`, and `<Toaster />`.
2. `frontend/src/context/AuthContext.jsx` — Manages `user`, `login()`, `logout()`, and `upgradePlan()` synced with `localStorage`.
3. `frontend/src/services/api.js` — Centralized POST wrapper sending `{ action, token, payload }` to `VITE_GAS_WEB_APP_URL`.
4. `frontend/src/components/ProtectedRoute.jsx` — Guards authenticated routes and checks `allowedRoles`.
5. `frontend/src/pages/ClientsCRM.jsx` — Full CRUD + search filter + Free-tier 5-client limit + Gemini AI reply generator.
6. `frontend/src/pages/Invoices.jsx` — Invoice creation and `Mark Paid` webhook trigger.
7. `frontend/src/pages/SettingsBilling.jsx` — Live plan switcher (`free`, `pro`, `business`) and outbound webhook URL config.
8. `backend/Code.gs` — Serverless JSON API with tenant isolation, Gemini API call, and `triggerWebhook()`.
