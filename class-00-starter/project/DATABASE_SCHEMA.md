# Google Sheets Multi-Tenant Schema
Create 4 tabs in your Google Sheet:
1. `Users`: `id | email | name | role | plan | workspaceId`
2. `Clients`: `id | workspaceId | name | email | status | notes | createdAt`
3. `Invoices`: `id | workspaceId | clientName | amount | status | createdAt`
4. `Webhooks`: `workspaceId | webhookUrl | createdAt`
