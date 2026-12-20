# LESSON – Line-by-Line Code Explanation (Classes 1–25)

Every file in `class-25-production-defense/project` explained line by line for students:

## 1. `frontend/src/services/api.js`
- `const API_URL = import.meta.env.VITE_GAS_WEB_APP_URL;` — Reads the deployed Google Apps Script Web App URL from environment variables.
- `headers: { "Content-Type": "text/plain;charset=utf-8" }` — Sends JSON as plain text so browsers do not fail on CORS `OPTIONS` preflight requests against Google Apps Script.
- `if (!data.success) throw new Error(...)` — Converts backend error responses into thrown errors caught by UI `try/catch` blocks.

## 2. `frontend/src/components/ProtectedRoute.jsx`
- `if (!user) return <Navigate to="/login" replace />;` — Redirects unauthenticated visitors to `/login`.
- `if (allowedRoles.length > 0 && !allowedRoles.includes(user.role))` — Enforces role-based access control (`agency_owner`, `team_member`, `admin`).

## 3. `frontend/src/pages/ClientsCRM.jsx`
- `if (user.plan === "free" && clients.length >= 5)` — Enforces SaaS subscription usage limits on the Free tier.
- `if (user.plan === "free") return toast.error(...)` — Gates the Gemini AI assistant behind paid `pro` and `business` plans.

## 4. `backend/Code.gs`
- `PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY")` — Reads the secret Gemini API key securely on the server.
- `rows.filter((r) => r[1] === workspaceId)` — Guarantees strict multi-tenant data isolation per workspace.
- `triggerWebhook(workspaceId, "invoice.paid", ...)` — Dispatches real-time JSON events to external tools (Zapier, Make, Slack).
