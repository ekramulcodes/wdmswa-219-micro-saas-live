# Line-by-Line Code Explanation: `class-09-financial-calculations`

> This file was generated **without modifying any original project files** in this folder.

**Total code/config files explained:** 4

## File: `project/public/assets/images/favicon.svg`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1b5ef5"/><text x="32" y="43" font-family="Arial, sans-serif" font-size="26" font-weight="700" text-anchor="middle" fill="#fff">CF</text></svg>` | Root `<svg>` element defining the vector graphic canvas and viewBox. |

## File: `project/public/assets/js/api.js`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `const API_URL = import.meta.env.VITE_GAS_WEB_APP_URL;` | Declares variable/constant `API_URL`. |
| 2 | `` | Blank line for readability and visual separation. |
| 3 | `export async function apiRequest(action, payload = {}, token = "") {` | Exports this binding so other files can import it. |
| 4 | `  const response = await fetch(API_URL, {` | Declares variable/constant `response`. |
| 5 | `    method: "POST",` | JavaScript/JSX statement executing application logic or passing props. |
| 6 | `    headers: { "Content-Type": "text/plain;charset=utf-8" },` | JavaScript/JSX statement executing application logic or passing props. |
| 7 | `    body: JSON.stringify({ action, token, payload }),` | JavaScript/JSX statement executing application logic or passing props. |
| 8 | `  });` | Closes the preceding block, object, array, or function call. |
| 9 | `  const data = await response.json();` | Declares variable/constant `data`. |
| 10 | `  if (!data.success) throw new Error(data.message \|\| "API Request Failed");` | Conditional `if` branch checking a runtime condition. |
| 11 | `  return data;` | Returns a value from the current function. |
| 12 | `}` | Closes the preceding block, object, array, or function call. |

## File: `project/public/assets/js/crm-logic.js`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `// ClientFlow Pro JS Logic (Classes 7–12)` | Single-line comment: ClientFlow Pro JS Logic (Classes 7–12). |
| 2 | `export const PLANS = [` | Exports this binding so other files can import it. |
| 3 | `  { name: "Free", price: 0, clientLimit: 5 },` | JavaScript/JSX statement executing application logic or passing props. |
| 4 | `  { name: "Pro", price: 19, clientLimit: Infinity },` | JavaScript/JSX statement executing application logic or passing props. |
| 5 | `  { name: "Business", price: 49, clientLimit: Infinity }` | JavaScript/JSX statement executing application logic or passing props. |
| 6 | `];` | Closes the preceding block, object, array, or function call. |
| 7 | `` | Blank line for readability and visual separation. |
| 8 | `export function filterClients(clients, query) {` | Exports this binding so other files can import it. |
| 9 | `  const q = query.trim().toLowerCase();` | Declares variable/constant `q`. |
| 10 | `  return clients.filter(c => c.name.toLowerCase().includes(q) \|\| c.status.toLowerCase().includes(q));` | Returns a value from the current function. |
| 11 | `}` | Closes the preceding block, object, array, or function call. |
| 12 | `` | Blank line for readability and visual separation. |
| 13 | `export function calculatePaidRevenue(invoices) {` | Exports this binding so other files can import it. |
| 14 | `  return invoices` | Returns a value from the current function. |
| 15 | `    .filter(inv => inv.status === "Paid")` | JavaScript/JSX statement executing application logic or passing props. |
| 16 | `    .reduce((sum, inv) => sum + Number(inv.amount \|\| 0), 0);` | JavaScript/JSX statement executing application logic or passing props. |
| 17 | `}` | Closes the preceding block, object, array, or function call. |

## File: `project/public/index.html`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `<!DOCTYPE html>` | Declares this document as HTML5 so browsers render it in standards mode. |
| 2 | `<html lang="en">` | Root HTML element wrapping the entire page document and setting language/attributes. |
| 3 | `<head>` | Opens the `<head>` section containing metadata, page title, and linked assets. |
| 4 | `  <meta charset="UTF-8">` | Sets UTF-8 character encoding so all text and symbols render correctly. |
| 5 | `  <meta name="viewport" content="width=device-width, initial-scale=1.0">` | Makes the layout responsive on mobile and tablet screens. |
| 6 | `  <title>ClientFlow Pro — AI-Powered Business & Client Management SaaS</title>` | Sets the browser tab title for this page. |
| 7 | `  <script src="https://cdn.tailwindcss.com"></script>` | Loads or executes JavaScript code for this page. |
| 8 | `  <link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">` | Links an external resource (stylesheet, favicon, or font) to this page. |
| 9 | `</head>` | Closes the `<head>` section. |
| 10 | `<body class="bg-slate-50 text-slate-800 antialiased">` | Opens the visible `<body>` content area of the page. |
| 11 | `  <header class="bg-white border-b border-slate-200 sticky top-0 z-50">` | Semantic `<header>` landmark for the top navigation or branding area. |
| 12 | `    <nav class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">` | Semantic `<nav>` landmark grouping navigation links. |
| 13 | `      <a href="index.html" class="text-xl font-bold text-blue-600">ClientFlow Pro</a>` | Anchor hyperlink (`<a>`) linking to another page or URL. |
| 14 | `      <div class="flex items-center gap-6">` | Generic container `<div>` used for layout/grouping/styling. |
| 15 | `        <a href="#features" class="text-sm font-medium hover:text-blue-600">Features</a>` | Anchor hyperlink (`<a>`) linking to another page or URL. |
| 16 | `        <a href="#pricing" class="text-sm font-medium hover:text-blue-600">Pricing</a>` | Anchor hyperlink (`<a>`) linking to another page or URL. |
| 17 | `        <a href="login.html" class="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition">Sign In</a>` | Anchor hyperlink (`<a>`) linking to another page or URL. |
| 18 | `      </div>` | Closes the `<div>` container. |
| 19 | `    </nav>` | Closes the `<nav>` element. |
| 20 | `  </header>` | Closes the `<header>` element. |
| 21 | `` | Blank line for readability and visual separation. |
| 22 | `  <main class="max-w-6xl mx-auto px-6 py-16">` | Semantic `<main>` landmark wrapping the primary content of the page. |
| 23 | `    <section class="text-center max-w-3xl mx-auto mb-20">` | Semantic `<section>` grouping related content. |
| 24 | `      <span class="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold mb-4">AI-Powered Agency & Freelancer OS</span>` | HTML markup element or text content contributing to the page structure. |
| 25 | `      <h1 class="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Close Leads Faster & Automate Client Operations</h1>` | Heading element defining document hierarchy and section title. |
| 26 | `      <p class="text-lg text-slate-600 mb-8">Manage leads, projects, invoices, webhooks, and AI follow-ups from one unified workspace.</p>` | Paragraph element (`<p>`) displaying body text. |
| 27 | `      <a href="login.html" class="inline-block px-8 py-4 rounded-xl bg-blue-600 text-white font-semibold shadow-lg hover:bg-blue-700 transition">Launch Workspace</a>` | Anchor hyperlink (`<a>`) linking to another page or URL. |
| 28 | `    </section>` | Closes the `<section>` element. |
| 29 | `` | Blank line for readability and visual separation. |
| 30 | `    <section id="pricing" class="grid md:grid-cols-3 gap-6">` | Semantic `<section>` grouping related content. |
| 31 | `      <article class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:-translate-y-1 transition">` | HTML markup element or text content contributing to the page structure. |
| 32 | `        <h2 class="text-2xl font-bold">Free</h2>` | Heading element defining document hierarchy and section title. |
| 33 | `        <p class="text-3xl font-extrabold text-blue-600 my-3">$0</p>` | Paragraph element (`<p>`) displaying body text. |
| 34 | `        <p class="text-sm text-slate-500 mb-6">Up to 5 Clients • Basic CRM</p>` | Paragraph element (`<p>`) displaying body text. |
| 35 | `        <ul class="space-y-2 text-sm mb-8">` | List container element. |
| 36 | `          <li>✓ Client Directory</li>` | Individual list item element. |
| 37 | `          <li>✓ 1 Workspace</li>` | Individual list item element. |
| 38 | `          <li>✓ Manual Follow-ups</li>` | Individual list item element. |
| 39 | `        </ul>` | HTML markup element or text content contributing to the page structure. |
| 40 | `        <a href="login.html" class="block text-center py-2.5 rounded-lg border border-blue-600 text-blue-600 font-semibold hover:bg-blue-50">Choose Free</a>` | Anchor hyperlink (`<a>`) linking to another page or URL. |
| 41 | `      </article>` | HTML markup element or text content contributing to the page structure. |
| 42 | `` | Blank line for readability and visual separation. |
| 43 | `      <article class="bg-white p-8 rounded-2xl border-2 border-blue-600 shadow-md hover:-translate-y-1 transition">` | HTML markup element or text content contributing to the page structure. |
| 44 | `        <span class="text-xs font-bold uppercase text-blue-600">Most Popular</span>` | HTML markup element or text content contributing to the page structure. |
| 45 | `        <h2 class="text-2xl font-bold">Pro</h2>` | Heading element defining document hierarchy and section title. |
| 46 | `        <p class="text-3xl font-extrabold text-blue-600 my-3">$19/mo</p>` | Paragraph element (`<p>`) displaying body text. |
| 47 | `        <p class="text-sm text-slate-500 mb-6">Unlimited Clients • AI Replies</p>` | Paragraph element (`<p>`) displaying body text. |
| 48 | `        <ul class="space-y-2 text-sm mb-8">` | List container element. |
| 49 | `          <li>✓ Gemini AI Lead Replies</li>` | Individual list item element. |
| 50 | `          <li>✓ Automated Invoices</li>` | Individual list item element. |
| 51 | `          <li>✓ Webhook Triggers</li>` | Individual list item element. |
| 52 | `        </ul>` | HTML markup element or text content contributing to the page structure. |
| 53 | `        <a href="login.html" class="block text-center py-2.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700">Choose Pro</a>` | Anchor hyperlink (`<a>`) linking to another page or URL. |
| 54 | `      </article>` | HTML markup element or text content contributing to the page structure. |
| 55 | `` | Blank line for readability and visual separation. |
| 56 | `      <article class="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm hover:-translate-y-1 transition">` | HTML markup element or text content contributing to the page structure. |
| 57 | `        <h2 class="text-2xl font-bold">Business</h2>` | Heading element defining document hierarchy and section title. |
| 58 | `        <p class="text-3xl font-extrabold text-blue-600 my-3">$49/mo</p>` | Paragraph element (`<p>`) displaying body text. |
| 59 | `        <p class="text-sm text-slate-500 mb-6">Multi-User Team • Admin Controls</p>` | Paragraph element (`<p>`) displaying body text. |
| 60 | `        <ul class="space-y-2 text-sm mb-8">` | List container element. |
| 61 | `          <li>✓ Unlimited Team Roles</li>` | Individual list item element. |
| 62 | `          <li>✓ Custom Webhooks</li>` | Individual list item element. |
| 63 | `          <li>✓ Priority Analytics</li>` | Individual list item element. |
| 64 | `        </ul>` | HTML markup element or text content contributing to the page structure. |
| 65 | `        <a href="login.html" class="block text-center py-2.5 rounded-lg border border-blue-600 text-blue-600 font-semibold hover:bg-blue-50">Choose Business</a>` | Anchor hyperlink (`<a>`) linking to another page or URL. |
| 66 | `      </article>` | HTML markup element or text content contributing to the page structure. |
| 67 | `    </section>` | Closes the `<section>` element. |
| 68 | `  </main>` | Closes the `<main>` element. |
| 69 | `</body>` | Closes the `<body>` section. |
| 70 | `</html>` | Closes the root HTML element. |

