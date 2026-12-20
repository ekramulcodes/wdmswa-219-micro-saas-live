# Final Micro-SaaS Defense Rubric (100 Marks)
| Area | Marks | Criteria |
|---|---:|---|
| Live Deployment & Architecture | 15 | Frontend live on Vercel/Netlify + GAS backend connected |
| Multi-Tenant Database & CRUD | 20 | `workspaceId` isolation across Users, Clients, Invoices, Webhooks |
| Auth & Role-Based Access Control | 15 | Protected routes enforcing `agency_owner`, `team_member`, `admin` |
| Gemini AI Automation | 15 | Working server-side AI lead follow-up draft generation |
| Outbound Webhook Integration | 15 | Live JSON event trigger on `client.created` and `invoice.paid` |
| Subscription & Pricing Gating | 10 | Enforced Free plan quota + Pro/Business upgrade unlock |
| Code Defense & Viva | 10 | Student explains architecture, security, and business model |
