# Final Exam — Answer Key (Instructor Only)
1. Every row in `Clients`, `Invoices`, and `Webhooks` stores `workspaceId` in column B (`r[1]`). `getRowsByWorkspace` filters rows where `r[1] === workspaceId`, preventing cross-tenant reads.
2. Google Apps Script Web Apps do not handle HTTP `OPTIONS` preflight requests. Sending `text/plain` makes it a "simple request" in CORS, allowing `doPost(e)` to parse `e.postData.contents` directly.
3. `if (user.plan === "free" && clients.length >= 5) { return toast.error("Free plan limit reached..."); }`
4. `<Route path="/billing" element={<ProtectedRoute allowedRoles={["admin", "agency_owner"]}>...</ProtectedRoute>} />` checks `allowedRoles.includes(user.role)` and redirects unauthorized roles to `/dashboard`.
5. `ClientsCRM` checks `user.plan !== "free"` -> calls `apiRequest("AI_FOLLOWUP", { client })` -> `Code.gs` `doPost` dispatches to `generateAiFollowup` -> reads `GEMINI_API_KEY` from `PropertiesService` -> calls `gemini-2.5-flash` via `UrlFetchApp.fetch` -> returns `{ success: true, reply }` -> renders in `aiDraft` state.
6. `Invoices.jsx` calls `MARK_INVOICE_PAID` -> `Code.gs` updates status cell to `"Paid"` -> calls `triggerWebhook(workspaceId, "invoice.paid", payload)` -> `UrlFetchApp.fetch` POSTs JSON `{ event, timestamp, data }` to every registered webhook URL for that workspace.
