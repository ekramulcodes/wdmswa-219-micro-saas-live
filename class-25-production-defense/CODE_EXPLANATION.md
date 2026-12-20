# Line-by-Line Code Explanation: `class-25-production-defense`

> This file was generated **without modifying any original project files** in this folder.

**Total code/config files explained:** 21

## File: `project/.gitignore`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `node_modules` | Configuration / ignore pattern: `node_modules`. |
| 2 | `dist` | Configuration / ignore pattern: `dist`. |
| 3 | `.env` | Configuration / ignore pattern: `.env`. |
| 4 | `.DS_Store` | Configuration / ignore pattern: `.DS_Store`. |
| 5 | `.vercel` | Configuration / ignore pattern: `.vercel`. |

## File: `project/backend/Code.gs`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `const SS = SpreadsheetApp.getActiveSpreadsheet();` | Declares variable/constant `SS`. |
| 2 | `const GEMINI_API_KEY = PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY");` | Declares variable/constant `GEMINI_API_KEY`. |
| 3 | `` | Blank line for readability and visual separation. |
| 4 | `function doPost(e) {` | Defines function `doPost`. |
| 5 | `  try {` | Starts a `try` block to safely execute code that might throw an error. |
| 6 | `    const req = JSON.parse(e.postData.contents);` | Declares variable/constant `req`. |
| 7 | `    const { action, payload } = req;` | Declares variable/constant `{`. |
| 8 | `` | Blank line for readability and visual separation. |
| 9 | `    switch (action) {` | JavaScript/JSX statement executing application logic or passing props. |
| 10 | `      case "LOGIN":` | JavaScript/JSX statement executing application logic or passing props. |
| 11 | `        return jsonResponse(handleLogin(payload));` | Returns a value from the current function. |
| 12 | `      case "GET_STATS":` | JavaScript/JSX statement executing application logic or passing props. |
| 13 | `        return jsonResponse(getStats(payload.workspaceId));` | Returns a value from the current function. |
| 14 | `      case "GET_CLIENTS":` | JavaScript/JSX statement executing application logic or passing props. |
| 15 | `        return jsonResponse({ success: true, clients: getRowsByWorkspace("Clients", payload.workspaceId) });` | Returns a value from the current function. |
| 16 | `      case "ADD_CLIENT":` | JavaScript/JSX statement executing application logic or passing props. |
| 17 | `        return jsonResponse(addClient(payload));` | Returns a value from the current function. |
| 18 | `      case "AI_FOLLOWUP":` | JavaScript/JSX statement executing application logic or passing props. |
| 19 | `        return jsonResponse(generateAiFollowup(payload.client));` | Returns a value from the current function. |
| 20 | `      case "GET_INVOICES":` | JavaScript/JSX statement executing application logic or passing props. |
| 21 | `        return jsonResponse({ success: true, invoices: getRowsByWorkspace("Invoices", payload.workspaceId) });` | Returns a value from the current function. |
| 22 | `      case "ADD_INVOICE":` | JavaScript/JSX statement executing application logic or passing props. |
| 23 | `        return jsonResponse(addInvoice(payload));` | Returns a value from the current function. |
| 24 | `      case "MARK_INVOICE_PAID":` | JavaScript/JSX statement executing application logic or passing props. |
| 25 | `        return jsonResponse(markInvoicePaid(payload.id));` | Returns a value from the current function. |
| 26 | `      case "UPDATE_PLAN":` | JavaScript/JSX statement executing application logic or passing props. |
| 27 | `        return jsonResponse(updatePlan(payload));` | Returns a value from the current function. |
| 28 | `      case "SAVE_WEBHOOK":` | JavaScript/JSX statement executing application logic or passing props. |
| 29 | `        return jsonResponse(saveWebhook(payload));` | Returns a value from the current function. |
| 30 | `      default:` | JavaScript/JSX statement executing application logic or passing props. |
| 31 | `        return jsonResponse({ success: false, message: "Unknown action" });` | Returns a value from the current function. |
| 32 | `    }` | Closes the preceding block, object, array, or function call. |
| 33 | `  } catch (err) {` | Catches and handles any error thrown in the `try` block. |
| 34 | `    return jsonResponse({ success: false, message: err.toString() });` | Returns a value from the current function. |
| 35 | `  }` | Closes the preceding block, object, array, or function call. |
| 36 | `}` | Closes the preceding block, object, array, or function call. |
| 37 | `` | Blank line for readability and visual separation. |
| 38 | `function handleLogin({ email, role }) {` | Defines function `handleLogin`. |
| 39 | `  const sheet = SS.getSheetByName("Users");` | Declares variable/constant `sheet`. |
| 40 | `  const rows = sheet.getDataRange().getValues();` | Declares variable/constant `rows`. |
| 41 | `  for (let i = 1; i < rows.length; i++) {` | JavaScript/JSX statement executing application logic or passing props. |
| 42 | `    if (rows[i][1] === email) {` | Conditional `if` branch checking a runtime condition. |
| 43 | `      return {` | Returns a value from the current function. |
| 44 | `        success: true,` | JavaScript/JSX statement executing application logic or passing props. |
| 45 | `        user: {` | JavaScript/JSX statement executing application logic or passing props. |
| 46 | `          id: rows[i][0],` | JavaScript/JSX statement executing application logic or passing props. |
| 47 | `          email: rows[i][1],` | JavaScript/JSX statement executing application logic or passing props. |
| 48 | `          name: rows[i][2],` | JavaScript/JSX statement executing application logic or passing props. |
| 49 | `          role: rows[i][3],` | JavaScript/JSX statement executing application logic or passing props. |
| 50 | `          plan: rows[i][4],` | JavaScript/JSX statement executing application logic or passing props. |
| 51 | `          workspaceId: rows[i][5],` | JavaScript/JSX statement executing application logic or passing props. |
| 52 | `          token: Utilities.base64Encode(email + ":" + Date.now())` | JavaScript/JSX statement executing application logic or passing props. |
| 53 | `        }` | Closes the preceding block, object, array, or function call. |
| 54 | `      };` | Closes the preceding block, object, array, or function call. |
| 55 | `    }` | Closes the preceding block, object, array, or function call. |
| 56 | `  }` | Closes the preceding block, object, array, or function call. |
| 57 | `  const newUser = ["USR-" + Date.now(), email, email.split("@")[0], role \|\| "agency_owner", "free", "WS-" + Date.now()];` | Declares variable/constant `newUser`. |
| 58 | `  sheet.appendRow(newUser);` | JavaScript/JSX statement executing application logic or passing props. |
| 59 | `  return {` | Returns a value from the current function. |
| 60 | `    success: true,` | JavaScript/JSX statement executing application logic or passing props. |
| 61 | `    user: {` | JavaScript/JSX statement executing application logic or passing props. |
| 62 | `      id: newUser[0],` | JavaScript/JSX statement executing application logic or passing props. |
| 63 | `      email: newUser[1],` | JavaScript/JSX statement executing application logic or passing props. |
| 64 | `      name: newUser[2],` | JavaScript/JSX statement executing application logic or passing props. |
| 65 | `      role: newUser[3],` | JavaScript/JSX statement executing application logic or passing props. |
| 66 | `      plan: newUser[4],` | JavaScript/JSX statement executing application logic or passing props. |
| 67 | `      workspaceId: newUser[5],` | JavaScript/JSX statement executing application logic or passing props. |
| 68 | `      token: Utilities.base64Encode(email + ":" + Date.now())` | JavaScript/JSX statement executing application logic or passing props. |
| 69 | `    }` | Closes the preceding block, object, array, or function call. |
| 70 | `  };` | Closes the preceding block, object, array, or function call. |
| 71 | `}` | Closes the preceding block, object, array, or function call. |
| 72 | `` | Blank line for readability and visual separation. |
| 73 | `function addClient({ workspaceId, name, email, status, notes }) {` | Defines function `addClient`. |
| 74 | `  const sheet = SS.getSheetByName("Clients");` | Declares variable/constant `sheet`. |
| 75 | `  const id = "CL-" + Date.now();` | Declares variable/constant `id`. |
| 76 | `  sheet.appendRow([id, workspaceId, name, email, status, notes, new Date().toISOString()]);` | JavaScript/JSX statement executing application logic or passing props. |
| 77 | `  triggerWebhook(workspaceId, "client.created", { id, name, email, status });` | JavaScript/JSX statement executing application logic or passing props. |
| 78 | `  return { success: true, id };` | Returns a value from the current function. |
| 79 | `}` | Closes the preceding block, object, array, or function call. |
| 80 | `` | Blank line for readability and visual separation. |
| 81 | `function addInvoice({ workspaceId, clientName, amount }) {` | Defines function `addInvoice`. |
| 82 | `  const sheet = SS.getSheetByName("Invoices");` | Declares variable/constant `sheet`. |
| 83 | `  const id = "INV-" + Math.floor(1000 + Math.random() * 9000);` | Declares variable/constant `id`. |
| 84 | `  sheet.appendRow([id, workspaceId, clientName, Number(amount), "Unpaid", new Date().toISOString()]);` | JavaScript/JSX statement executing application logic or passing props. |
| 85 | `  return { success: true, id };` | Returns a value from the current function. |
| 86 | `}` | Closes the preceding block, object, array, or function call. |
| 87 | `` | Blank line for readability and visual separation. |
| 88 | `function markInvoicePaid(id) {` | Defines function `markInvoicePaid`. |
| 89 | `  const sheet = SS.getSheetByName("Invoices");` | Declares variable/constant `sheet`. |
| 90 | `  const data = sheet.getDataRange().getValues();` | Declares variable/constant `data`. |
| 91 | `  for (let i = 1; i < data.length; i++) {` | JavaScript/JSX statement executing application logic or passing props. |
| 92 | `    if (data[i][0] === id) {` | Conditional `if` branch checking a runtime condition. |
| 93 | `      sheet.getRange(i + 1, 5).setValue("Paid");` | JavaScript/JSX statement executing application logic or passing props. |
| 94 | `      triggerWebhook(data[i][1], "invoice.paid", { id, clientName: data[i][2], amount: data[i][3] });` | JavaScript/JSX statement executing application logic or passing props. |
| 95 | `      return { success: true };` | Returns a value from the current function. |
| 96 | `    }` | Closes the preceding block, object, array, or function call. |
| 97 | `  }` | Closes the preceding block, object, array, or function call. |
| 98 | `  return { success: false, message: "Invoice not found" };` | Returns a value from the current function. |
| 99 | `}` | Closes the preceding block, object, array, or function call. |
| 100 | `` | Blank line for readability and visual separation. |
| 101 | `function generateAiFollowup(client) {` | Defines function `generateAiFollowup`. |
| 102 | `  const prompt = \`Write a concise, persuasive B2B follow-up email to ${client.name} (${client.email}). Current status: ${client.status}. Notes: ${client.notes}.\`;` | Declares variable/constant `prompt`. |
| 103 | `  const url = \`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}\`;` | Declares variable/constant `url`. |
| 104 | `  const res = UrlFetchApp.fetch(url, {` | Declares variable/constant `res`. |
| 105 | `    method: "post",` | JavaScript/JSX statement executing application logic or passing props. |
| 106 | `    contentType: "application/json",` | JavaScript/JSX statement executing application logic or passing props. |
| 107 | `    payload: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })` | JavaScript/JSX statement executing application logic or passing props. |
| 108 | `  });` | Closes the preceding block, object, array, or function call. |
| 109 | `  const json = JSON.parse(res.getContentText());` | Declares variable/constant `json`. |
| 110 | `  const reply = json.candidates[0].content.parts[0].text;` | Declares variable/constant `reply`. |
| 111 | `  return { success: true, reply };` | Returns a value from the current function. |
| 112 | `}` | Closes the preceding block, object, array, or function call. |
| 113 | `` | Blank line for readability and visual separation. |
| 114 | `function saveWebhook({ workspaceId, webhookUrl }) {` | Defines function `saveWebhook`. |
| 115 | `  const sheet = SS.getSheetByName("Webhooks");` | Declares variable/constant `sheet`. |
| 116 | `  sheet.appendRow([workspaceId, webhookUrl, new Date().toISOString()]);` | JavaScript/JSX statement executing application logic or passing props. |
| 117 | `  return { success: true };` | Returns a value from the current function. |
| 118 | `}` | Closes the preceding block, object, array, or function call. |
| 119 | `` | Blank line for readability and visual separation. |
| 120 | `function triggerWebhook(workspaceId, event, data) {` | Defines function `triggerWebhook`. |
| 121 | `  const sheet = SS.getSheetByName("Webhooks");` | Declares variable/constant `sheet`. |
| 122 | `  const rows = sheet.getDataRange().getValues();` | Declares variable/constant `rows`. |
| 123 | `  rows.forEach((row, idx) => {` | JavaScript/JSX statement executing application logic or passing props. |
| 124 | `    if (idx > 0 && row[0] === workspaceId && row[1]) {` | Conditional `if` branch checking a runtime condition. |
| 125 | `      UrlFetchApp.fetch(row[1], {` | JavaScript/JSX statement executing application logic or passing props. |
| 126 | `        method: "post",` | JavaScript/JSX statement executing application logic or passing props. |
| 127 | `        contentType: "application/json",` | JavaScript/JSX statement executing application logic or passing props. |
| 128 | `        muteHttpExceptions: true,` | JavaScript/JSX statement executing application logic or passing props. |
| 129 | `        payload: JSON.stringify({ event, timestamp: new Date().toISOString(), data })` | JavaScript/JSX statement executing application logic or passing props. |
| 130 | `      });` | Closes the preceding block, object, array, or function call. |
| 131 | `    }` | Closes the preceding block, object, array, or function call. |
| 132 | `  });` | Closes the preceding block, object, array, or function call. |
| 133 | `}` | Closes the preceding block, object, array, or function call. |
| 134 | `` | Blank line for readability and visual separation. |
| 135 | `function updatePlan({ email, plan }) {` | Defines function `updatePlan`. |
| 136 | `  const sheet = SS.getSheetByName("Users");` | Declares variable/constant `sheet`. |
| 137 | `  const data = sheet.getDataRange().getValues();` | Declares variable/constant `data`. |
| 138 | `  for (let i = 1; i < data.length; i++) {` | JavaScript/JSX statement executing application logic or passing props. |
| 139 | `    if (data[i][1] === email) {` | Conditional `if` branch checking a runtime condition. |
| 140 | `      sheet.getRange(i + 1, 5).setValue(plan);` | JavaScript/JSX statement executing application logic or passing props. |
| 141 | `      return { success: true };` | Returns a value from the current function. |
| 142 | `    }` | Closes the preceding block, object, array, or function call. |
| 143 | `  }` | Closes the preceding block, object, array, or function call. |
| 144 | `  return { success: false, message: "User not found" };` | Returns a value from the current function. |
| 145 | `}` | Closes the preceding block, object, array, or function call. |
| 146 | `` | Blank line for readability and visual separation. |
| 147 | `function getStats(workspaceId) {` | Defines function `getStats`. |
| 148 | `  const clients = getRowsByWorkspace("Clients", workspaceId);` | Declares variable/constant `clients`. |
| 149 | `  const invoices = getRowsByWorkspace("Invoices", workspaceId);` | Declares variable/constant `invoices`. |
| 150 | `  const activeLeads = clients.filter((c) => c.status === "Lead").length;` | Declares variable/constant `activeLeads`. |
| 151 | `  const revenue = invoices` | Declares variable/constant `revenue`. |
| 152 | `    .filter((inv) => inv.status === "Paid")` | JavaScript/JSX statement executing application logic or passing props. |
| 153 | `    .reduce((sum, inv) => sum + Number(inv.amount \|\| 0), 0);` | JavaScript/JSX statement executing application logic or passing props. |
| 154 | `  return { success: true, stats: { totalClients: clients.length, activeLeads, revenue } };` | Returns a value from the current function. |
| 155 | `}` | Closes the preceding block, object, array, or function call. |
| 156 | `` | Blank line for readability and visual separation. |
| 157 | `function getRowsByWorkspace(sheetName, workspaceId) {` | Defines function `getRowsByWorkspace`. |
| 158 | `  const sheet = SS.getSheetByName(sheetName);` | Declares variable/constant `sheet`. |
| 159 | `  const [headers, ...rows] = sheet.getDataRange().getValues();` | Declares variable/constant `[headers,`. |
| 160 | `  return rows` | Returns a value from the current function. |
| 161 | `    .filter((r) => r[1] === workspaceId)` | JavaScript/JSX statement executing application logic or passing props. |
| 162 | `    .map((r) => {` | JavaScript/JSX statement executing application logic or passing props. |
| 163 | `      const obj = {};` | Declares variable/constant `obj`. |
| 164 | `      headers.forEach((h, i) => (obj[h] = r[i]));` | JavaScript/JSX statement executing application logic or passing props. |
| 165 | `      return obj;` | Returns a value from the current function. |
| 166 | `    });` | Closes the preceding block, object, array, or function call. |
| 167 | `}` | Closes the preceding block, object, array, or function call. |
| 168 | `` | Blank line for readability and visual separation. |
| 169 | `function jsonResponse(obj) {` | Defines function `jsonResponse`. |
| 170 | `  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);` | Returns a value from the current function. |
| 171 | `}` | Closes the preceding block, object, array, or function call. |

## File: `project/frontend/.env.example`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `VITE_GAS_WEB_APP_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec` | Environment variable `VITE_GAS_WEB_APP_URL` configuration entry. |

## File: `project/frontend/index.html`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `<!doctype html>` | Declares this document as HTML5 so browsers render it in standards mode. |
| 2 | `<html lang="en" data-theme="corporate">` | Root HTML element wrapping the entire page document and setting language/attributes. |
| 3 | `  <head>` | Opens the `<head>` section containing metadata, page title, and linked assets. |
| 4 | `    <meta charset="UTF-8" />` | Sets UTF-8 character encoding so all text and symbols render correctly. |
| 5 | `    <meta name="viewport" content="width=device-width, initial-scale=1.0" />` | Makes the layout responsive on mobile and tablet screens. |
| 6 | `    <title>ClientFlow Pro — AI-Powered Business & Client Management SaaS</title>` | Sets the browser tab title for this page. |
| 7 | `    <meta name="description" content="Multi-user Micro-SaaS for freelancers and agencies to manage clients, leads, invoices, webhooks, and AI follow-ups." />` | Defines page metadata for browsers or search engines. |
| 8 | `    <link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml" />` | Links an external resource (stylesheet, favicon, or font) to this page. |
| 9 | `  </head>` | Closes the `<head>` section. |
| 10 | `  <body>` | Opens the visible `<body>` content area of the page. |
| 11 | `    <div id="root"></div>` | Generic container `<div>` used for layout/grouping/styling. |
| 12 | `    <script type="module" src="/src/main.jsx"></script>` | Loads or executes JavaScript code for this page. |
| 13 | `  </body>` | Closes the `<body>` section. |
| 14 | `</html>` | Closes the root HTML element. |

## File: `project/frontend/package.json`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `{` | JSON structural brace/bracket delimiting an object or array. |
| 2 | `  "name": "clientflow-pro",` | JSON key `"name"` configured with value `"clientflow-pro"`. |
| 3 | `  "private": true,` | JSON key `"private"` configured with value `true`. |
| 4 | `  "version": "1.0.0",` | JSON key `"version"` configured with value `"1.0.0"`. |
| 5 | `  "type": "module",` | JSON key `"type"` configured with value `"module"`. |
| 6 | `  "scripts": {` | JSON key `"scripts"` configured with value `{`. |
| 7 | `    "dev": "vite",` | JSON key `"dev"` configured with value `"vite"`. |
| 8 | `    "build": "vite build"` | JSON key `"build"` configured with value `"vite build"`. |
| 9 | `  },` | JSON structural brace/bracket delimiting an object or array. |
| 10 | `  "dependencies": {` | JSON key `"dependencies"` configured with value `{`. |
| 11 | `    "lucide-react": "^0.460.0",` | JSON key `"lucide-react"` configured with value `"^0.460.0"`. |
| 12 | `    "react": "^19.0.0",` | JSON key `"react"` configured with value `"^19.0.0"`. |
| 13 | `    "react-dom": "^19.0.0",` | JSON key `"react-dom"` configured with value `"^19.0.0"`. |
| 14 | `    "react-hot-toast": "^2.4.1",` | JSON key `"react-hot-toast"` configured with value `"^2.4.1"`. |
| 15 | `    "react-router-dom": "^7.0.0"` | JSON key `"react-router-dom"` configured with value `"^7.0.0"`. |
| 16 | `  },` | JSON structural brace/bracket delimiting an object or array. |
| 17 | `  "devDependencies": {` | JSON key `"devDependencies"` configured with value `{`. |
| 18 | `    "@tailwindcss/vite": "^4.0.0",` | JSON key `"@tailwindcss/vite"` configured with value `"^4.0.0"`. |
| 19 | `    "daisyui": "^5.0.0",` | JSON key `"daisyui"` configured with value `"^5.0.0"`. |
| 20 | `    "tailwindcss": "^4.0.0",` | JSON key `"tailwindcss"` configured with value `"^4.0.0"`. |
| 21 | `    "vite": "^6.0.0"` | JSON key `"vite"` configured with value `"^6.0.0"`. |
| 22 | `  }` | JSON structural brace/bracket delimiting an object or array. |
| 23 | `}` | JSON structural brace/bracket delimiting an object or array. |

## File: `project/frontend/public/assets/images/favicon.svg`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1b5ef5"/><text x="32" y="43" font-family="Arial, sans-serif" font-size="26" font-weight="700" text-anchor="middle" fill="#fff">CF</text></svg>` | Root `<svg>` element defining the vector graphic canvas and viewBox. |

## File: `project/frontend/src/App.jsx`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `import { Routes, Route } from "react-router-dom";` | Imports module/dependencies: `import { Routes, Route } from "react-router-dom";`. |
| 2 | `import Navbar from "./components/Navbar";` | Imports module/dependencies: `import Navbar from "./components/Navbar";`. |
| 3 | `import ProtectedRoute from "./components/ProtectedRoute";` | Imports module/dependencies: `import ProtectedRoute from "./components/ProtectedRoute";`. |
| 4 | `import LandingPage from "./pages/LandingPage";` | Imports module/dependencies: `import LandingPage from "./pages/LandingPage";`. |
| 5 | `import Login from "./pages/Login";` | Imports module/dependencies: `import Login from "./pages/Login";`. |
| 6 | `import Dashboard from "./pages/Dashboard";` | Imports module/dependencies: `import Dashboard from "./pages/Dashboard";`. |
| 7 | `import ClientsCRM from "./pages/ClientsCRM";` | Imports module/dependencies: `import ClientsCRM from "./pages/ClientsCRM";`. |
| 8 | `import Invoices from "./pages/Invoices";` | Imports module/dependencies: `import Invoices from "./pages/Invoices";`. |
| 9 | `import SettingsBilling from "./pages/SettingsBilling";` | Imports module/dependencies: `import SettingsBilling from "./pages/SettingsBilling";`. |
| 10 | `` | Blank line for readability and visual separation. |
| 11 | `export default function App() {` | Exports this component/object as the module's default export. |
| 12 | `  return (` | Begins returning the JSX UI markup rendered by this React component. |
| 13 | `    <div className="min-h-screen bg-base-200 text-base-content">` | JSX element describing part of the UI structure and Tailwind styling. |
| 14 | `      <Navbar />` | JSX element describing part of the UI structure and Tailwind styling. |
| 15 | `      <Routes>` | JSX element describing part of the UI structure and Tailwind styling. |
| 16 | `        <Route path="/" element={<LandingPage />} />` | JSX element describing part of the UI structure and Tailwind styling. |
| 17 | `        <Route path="/login" element={<Login />} />` | JSX element describing part of the UI structure and Tailwind styling. |
| 18 | `        <Route` | JSX element describing part of the UI structure and Tailwind styling. |
| 19 | `          path="/dashboard"` | JavaScript/JSX statement executing application logic or passing props. |
| 20 | `          element={` | JavaScript/JSX statement executing application logic or passing props. |
| 21 | `            <ProtectedRoute>` | JSX element describing part of the UI structure and Tailwind styling. |
| 22 | `              <Dashboard />` | JSX element describing part of the UI structure and Tailwind styling. |
| 23 | `            </ProtectedRoute>` | JSX element describing part of the UI structure and Tailwind styling. |
| 24 | `          }` | Closes the preceding block, object, array, or function call. |
| 25 | `        />` | JavaScript/JSX statement executing application logic or passing props. |
| 26 | `        <Route` | JSX element describing part of the UI structure and Tailwind styling. |
| 27 | `          path="/clients"` | JavaScript/JSX statement executing application logic or passing props. |
| 28 | `          element={` | JavaScript/JSX statement executing application logic or passing props. |
| 29 | `            <ProtectedRoute>` | JSX element describing part of the UI structure and Tailwind styling. |
| 30 | `              <ClientsCRM />` | JSX element describing part of the UI structure and Tailwind styling. |
| 31 | `            </ProtectedRoute>` | JSX element describing part of the UI structure and Tailwind styling. |
| 32 | `          }` | Closes the preceding block, object, array, or function call. |
| 33 | `        />` | JavaScript/JSX statement executing application logic or passing props. |
| 34 | `        <Route` | JSX element describing part of the UI structure and Tailwind styling. |
| 35 | `          path="/invoices"` | JavaScript/JSX statement executing application logic or passing props. |
| 36 | `          element={` | JavaScript/JSX statement executing application logic or passing props. |
| 37 | `            <ProtectedRoute allowedRoles={["admin", "agency_owner"]}>` | JSX element describing part of the UI structure and Tailwind styling. |
| 38 | `              <Invoices />` | JSX element describing part of the UI structure and Tailwind styling. |
| 39 | `            </ProtectedRoute>` | JSX element describing part of the UI structure and Tailwind styling. |
| 40 | `          }` | Closes the preceding block, object, array, or function call. |
| 41 | `        />` | JavaScript/JSX statement executing application logic or passing props. |
| 42 | `        <Route` | JSX element describing part of the UI structure and Tailwind styling. |
| 43 | `          path="/billing"` | JavaScript/JSX statement executing application logic or passing props. |
| 44 | `          element={` | JavaScript/JSX statement executing application logic or passing props. |
| 45 | `            <ProtectedRoute allowedRoles={["admin", "agency_owner"]}>` | JSX element describing part of the UI structure and Tailwind styling. |
| 46 | `              <SettingsBilling />` | JSX element describing part of the UI structure and Tailwind styling. |
| 47 | `            </ProtectedRoute>` | JSX element describing part of the UI structure and Tailwind styling. |
| 48 | `          }` | Closes the preceding block, object, array, or function call. |
| 49 | `        />` | JavaScript/JSX statement executing application logic or passing props. |
| 50 | `      </Routes>` | JSX element describing part of the UI structure and Tailwind styling. |
| 51 | `    </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 52 | `  );` | Closes the preceding block, object, array, or function call. |
| 53 | `}` | Closes the preceding block, object, array, or function call. |

## File: `project/frontend/src/components/Navbar.jsx`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `import { Link } from "react-router-dom";` | Imports module/dependencies: `import { Link } from "react-router-dom";`. |
| 2 | `import { useAuth } from "../context/AuthContext";` | Imports module/dependencies: `import { useAuth } from "../context/AuthContext";`. |
| 3 | `` | Blank line for readability and visual separation. |
| 4 | `export default function Navbar() {` | Exports this component/object as the module's default export. |
| 5 | `  const { user, logout } = useAuth();` | Declares variable/constant `{`. |
| 6 | `` | Blank line for readability and visual separation. |
| 7 | `  return (` | Begins returning the JSX UI markup rendered by this React component. |
| 8 | `    <nav className="navbar bg-base-100 shadow-sm px-6">` | JSX element describing part of the UI structure and Tailwind styling. |
| 9 | `      <div className="flex-1">` | JSX element describing part of the UI structure and Tailwind styling. |
| 10 | `        <Link to="/" className="text-xl font-bold text-primary">` | JSX element describing part of the UI structure and Tailwind styling. |
| 11 | `          ClientFlow Pro` | JavaScript/JSX statement executing application logic or passing props. |
| 12 | `        </Link>` | JSX element describing part of the UI structure and Tailwind styling. |
| 13 | `      </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 14 | `      <div className="flex gap-4 items-center">` | JSX element describing part of the UI structure and Tailwind styling. |
| 15 | `        {user ? (` | JavaScript/JSX statement executing application logic or passing props. |
| 16 | `          <>` | JSX element describing part of the UI structure and Tailwind styling. |
| 17 | `            <Link to="/dashboard" className="btn btn-ghost btn-sm">Dashboard</Link>` | JSX element describing part of the UI structure and Tailwind styling. |
| 18 | `            <Link to="/clients" className="btn btn-ghost btn-sm">CRM & AI</Link>` | JSX element describing part of the UI structure and Tailwind styling. |
| 19 | `            {(user.role === "admin" \|\| user.role === "agency_owner") && (` | JavaScript/JSX statement executing application logic or passing props. |
| 20 | `              <>` | JSX element describing part of the UI structure and Tailwind styling. |
| 21 | `                <Link to="/invoices" className="btn btn-ghost btn-sm">Invoices</Link>` | JSX element describing part of the UI structure and Tailwind styling. |
| 22 | `                <Link to="/billing" className="btn btn-ghost btn-sm">` | JSX element describing part of the UI structure and Tailwind styling. |
| 23 | `                  Plan: <span className="badge badge-primary uppercase">{user.plan}</span>` | JavaScript/JSX statement executing application logic or passing props. |
| 24 | `                </Link>` | JSX element describing part of the UI structure and Tailwind styling. |
| 25 | `              </>` | JSX element describing part of the UI structure and Tailwind styling. |
| 26 | `            )}` | JavaScript/JSX statement executing application logic or passing props. |
| 27 | `            <button onClick={logout} className="btn btn-outline btn-error btn-sm">Logout</button>` | JSX element describing part of the UI structure and Tailwind styling. |
| 28 | `          </>` | JSX element describing part of the UI structure and Tailwind styling. |
| 29 | `        ) : (` | JavaScript/JSX statement executing application logic or passing props. |
| 30 | `          <Link to="/login" className="btn btn-primary btn-sm">Sign In</Link>` | JSX element describing part of the UI structure and Tailwind styling. |
| 31 | `        )}` | JavaScript/JSX statement executing application logic or passing props. |
| 32 | `      </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 33 | `    </nav>` | JSX element describing part of the UI structure and Tailwind styling. |
| 34 | `  );` | Closes the preceding block, object, array, or function call. |
| 35 | `}` | Closes the preceding block, object, array, or function call. |

## File: `project/frontend/src/components/ProtectedRoute.jsx`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `import { Navigate } from "react-router-dom";` | Imports module/dependencies: `import { Navigate } from "react-router-dom";`. |
| 2 | `import { useAuth } from "../context/AuthContext";` | Imports module/dependencies: `import { useAuth } from "../context/AuthContext";`. |
| 3 | `` | Blank line for readability and visual separation. |
| 4 | `export default function ProtectedRoute({ children, allowedRoles = [] }) {` | Exports this component/object as the module's default export. |
| 5 | `  const { user, loading } = useAuth();` | Declares variable/constant `{`. |
| 6 | `` | Blank line for readability and visual separation. |
| 7 | `  if (loading) return <div className="p-10 text-center">Loading workspace...</div>;` | Conditional `if` branch checking a runtime condition. |
| 8 | `  if (!user) return <Navigate to="/login" replace />;` | Conditional `if` branch checking a runtime condition. |
| 9 | `  if (allowedRoles.length > 0 && !allowedRoles.includes(user.role)) {` | Conditional `if` branch checking a runtime condition. |
| 10 | `    return <Navigate to="/dashboard" replace />;` | Returns a value from the current function. |
| 11 | `  }` | Closes the preceding block, object, array, or function call. |
| 12 | `` | Blank line for readability and visual separation. |
| 13 | `  return children;` | Returns a value from the current function. |
| 14 | `}` | Closes the preceding block, object, array, or function call. |

## File: `project/frontend/src/context/AuthContext.jsx`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `import { createContext, useContext, useState, useEffect } from "react";` | Imports module/dependencies: `import { createContext, useContext, useState, useEffect } from "react";`. |
| 2 | `` | Blank line for readability and visual separation. |
| 3 | `const AuthContext = createContext();` | Declares variable/constant `AuthContext`. |
| 4 | `` | Blank line for readability and visual separation. |
| 5 | `export const AuthProvider = ({ children }) => {` | Exports this binding so other files can import it. |
| 6 | `  const [user, setUser] = useState(null);` | Declares a React state variable and its setter function using `useState`. |
| 7 | `  const [loading, setLoading] = useState(true);` | Declares a React state variable and its setter function using `useState`. |
| 8 | `` | Blank line for readability and visual separation. |
| 9 | `  useEffect(() => {` | Runs a React side-effect (e.g., data fetching or syncing) on mount/dependency change. |
| 10 | `    const savedUser = localStorage.getItem("cf_user");` | Declares variable/constant `savedUser`. |
| 11 | `    if (savedUser) setUser(JSON.parse(savedUser));` | Conditional `if` branch checking a runtime condition. |
| 12 | `    setLoading(false);` | JavaScript/JSX statement executing application logic or passing props. |
| 13 | `  }, []);` | JavaScript/JSX statement executing application logic or passing props. |
| 14 | `` | Blank line for readability and visual separation. |
| 15 | `  const login = (userData) => {` | Declares variable/constant `login`. |
| 16 | `    localStorage.setItem("cf_user", JSON.stringify(userData));` | JavaScript/JSX statement executing application logic or passing props. |
| 17 | `    setUser(userData);` | JavaScript/JSX statement executing application logic or passing props. |
| 18 | `  };` | Closes the preceding block, object, array, or function call. |
| 19 | `` | Blank line for readability and visual separation. |
| 20 | `  const logout = () => {` | Declares variable/constant `logout`. |
| 21 | `    localStorage.removeItem("cf_user");` | JavaScript/JSX statement executing application logic or passing props. |
| 22 | `    setUser(null);` | JavaScript/JSX statement executing application logic or passing props. |
| 23 | `  };` | Closes the preceding block, object, array, or function call. |
| 24 | `` | Blank line for readability and visual separation. |
| 25 | `  const upgradePlan = (newPlan) => {` | Declares variable/constant `upgradePlan`. |
| 26 | `    const updated = { ...user, plan: newPlan };` | Declares variable/constant `updated`. |
| 27 | `    localStorage.setItem("cf_user", JSON.stringify(updated));` | JavaScript/JSX statement executing application logic or passing props. |
| 28 | `    setUser(updated);` | JavaScript/JSX statement executing application logic or passing props. |
| 29 | `  };` | Closes the preceding block, object, array, or function call. |
| 30 | `` | Blank line for readability and visual separation. |
| 31 | `  return (` | Begins returning the JSX UI markup rendered by this React component. |
| 32 | `    <AuthContext.Provider value={{ user, login, logout, upgradePlan, loading }}>` | JSX element describing part of the UI structure and Tailwind styling. |
| 33 | `      {children}` | JavaScript/JSX statement executing application logic or passing props. |
| 34 | `    </AuthContext.Provider>` | JSX element describing part of the UI structure and Tailwind styling. |
| 35 | `  );` | Closes the preceding block, object, array, or function call. |
| 36 | `};` | Closes the preceding block, object, array, or function call. |
| 37 | `` | Blank line for readability and visual separation. |
| 38 | `export const useAuth = () => useContext(AuthContext);` | Exports this binding so other files can import it. |

## File: `project/frontend/src/index.css`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `@import "tailwindcss";` | CSS `@import` rule loading an external stylesheet or Tailwind. |
| 2 | `@plugin "daisyui";` | CSS rule or selector definition. |

## File: `project/frontend/src/main.jsx`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `import ReactDOM from "react-dom/client";` | Imports module/dependencies: `import ReactDOM from "react-dom/client";`. |
| 2 | `import { BrowserRouter } from "react-router-dom";` | Imports module/dependencies: `import { BrowserRouter } from "react-router-dom";`. |
| 3 | `import { Toaster } from "react-hot-toast";` | Imports module/dependencies: `import { Toaster } from "react-hot-toast";`. |
| 4 | `import App from "./App";` | Imports module/dependencies: `import App from "./App";`. |
| 5 | `import { AuthProvider } from "./context/AuthContext";` | Imports module/dependencies: `import { AuthProvider } from "./context/AuthContext";`. |
| 6 | `import "./index.css";` | Imports module/dependencies: `import "./index.css";`. |
| 7 | `` | Blank line for readability and visual separation. |
| 8 | `ReactDOM.createRoot(document.getElementById("root")).render(` | JavaScript/JSX statement executing application logic or passing props. |
| 9 | `  <BrowserRouter>` | JSX element describing part of the UI structure and Tailwind styling. |
| 10 | `    <AuthProvider>` | JSX element describing part of the UI structure and Tailwind styling. |
| 11 | `      <Toaster position="top-right" />` | JSX element describing part of the UI structure and Tailwind styling. |
| 12 | `      <App />` | JSX element describing part of the UI structure and Tailwind styling. |
| 13 | `    </AuthProvider>` | JSX element describing part of the UI structure and Tailwind styling. |
| 14 | `  </BrowserRouter>` | JSX element describing part of the UI structure and Tailwind styling. |
| 15 | `);` | Closes the preceding block, object, array, or function call. |

## File: `project/frontend/src/pages/ClientsCRM.jsx`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `import { useEffect, useState } from "react";` | Imports module/dependencies: `import { useEffect, useState } from "react";`. |
| 2 | `import toast from "react-hot-toast";` | Imports module/dependencies: `import toast from "react-hot-toast";`. |
| 3 | `import { useAuth } from "../context/AuthContext";` | Imports module/dependencies: `import { useAuth } from "../context/AuthContext";`. |
| 4 | `import { apiRequest } from "../services/api";` | Imports module/dependencies: `import { apiRequest } from "../services/api";`. |
| 5 | `` | Blank line for readability and visual separation. |
| 6 | `export default function ClientsCRM() {` | Exports this component/object as the module's default export. |
| 7 | `  const { user } = useAuth();` | Declares variable/constant `{`. |
| 8 | `  const [clients, setClients] = useState([]);` | Declares a React state variable and its setter function using `useState`. |
| 9 | `  const [search, setSearch] = useState("");` | Declares a React state variable and its setter function using `useState`. |
| 10 | `  const [form, setForm] = useState({ name: "", email: "", status: "Lead", notes: "" });` | Declares a React state variable and its setter function using `useState`. |
| 11 | `  const [aiDraft, setAiDraft] = useState("");` | Declares a React state variable and its setter function using `useState`. |
| 12 | `  const [generating, setGenerating] = useState(false);` | Declares a React state variable and its setter function using `useState`. |
| 13 | `` | Blank line for readability and visual separation. |
| 14 | `  const loadClients = async () => {` | Declares variable/constant `loadClients`. |
| 15 | `    const res = await apiRequest("GET_CLIENTS", { workspaceId: user.workspaceId }, user.token);` | Declares variable/constant `res`. |
| 16 | `    setClients(res.clients);` | JavaScript/JSX statement executing application logic or passing props. |
| 17 | `  };` | Closes the preceding block, object, array, or function call. |
| 18 | `` | Blank line for readability and visual separation. |
| 19 | `  useEffect(() => {` | Runs a React side-effect (e.g., data fetching or syncing) on mount/dependency change. |
| 20 | `    loadClients();` | JavaScript/JSX statement executing application logic or passing props. |
| 21 | `  }, []);` | JavaScript/JSX statement executing application logic or passing props. |
| 22 | `` | Blank line for readability and visual separation. |
| 23 | `  const handleAddClient = async (e) => {` | Declares variable/constant `handleAddClient`. |
| 24 | `    e.preventDefault();` | JavaScript/JSX statement executing application logic or passing props. |
| 25 | `    if (user.plan === "free" && clients.length >= 5) {` | Conditional `if` branch checking a runtime condition. |
| 26 | `      return toast.error("Free plan limit reached (5 clients). Upgrade to Pro!");` | Returns a value from the current function. |
| 27 | `    }` | Closes the preceding block, object, array, or function call. |
| 28 | `    try {` | Starts a `try` block to safely execute code that might throw an error. |
| 29 | `      await apiRequest("ADD_CLIENT", { ...form, workspaceId: user.workspaceId }, user.token);` | JavaScript/JSX statement executing application logic or passing props. |
| 30 | `      toast.success("Client added & webhook triggered!");` | JavaScript/JSX statement executing application logic or passing props. |
| 31 | `      setForm({ name: "", email: "", status: "Lead", notes: "" });` | JavaScript/JSX statement executing application logic or passing props. |
| 32 | `      loadClients();` | JavaScript/JSX statement executing application logic or passing props. |
| 33 | `    } catch (err) {` | Catches and handles any error thrown in the `try` block. |
| 34 | `      toast.error(err.message);` | JavaScript/JSX statement executing application logic or passing props. |
| 35 | `    }` | Closes the preceding block, object, array, or function call. |
| 36 | `  };` | Closes the preceding block, object, array, or function call. |
| 37 | `` | Blank line for readability and visual separation. |
| 38 | `  const handleGenerateAI = async (client) => {` | Declares variable/constant `handleGenerateAI`. |
| 39 | `    if (user.plan === "free") {` | Conditional `if` branch checking a runtime condition. |
| 40 | `      return toast.error("AI Assistant requires Pro or Business plan.");` | Returns a value from the current function. |
| 41 | `    }` | Closes the preceding block, object, array, or function call. |
| 42 | `    setGenerating(true);` | JavaScript/JSX statement executing application logic or passing props. |
| 43 | `    try {` | Starts a `try` block to safely execute code that might throw an error. |
| 44 | `      const res = await apiRequest("AI_FOLLOWUP", { client }, user.token);` | Declares variable/constant `res`. |
| 45 | `      setAiDraft(res.reply);` | JavaScript/JSX statement executing application logic or passing props. |
| 46 | `      toast.success("AI reply drafted!");` | JavaScript/JSX statement executing application logic or passing props. |
| 47 | `    } catch (err) {` | Catches and handles any error thrown in the `try` block. |
| 48 | `      toast.error(err.message);` | JavaScript/JSX statement executing application logic or passing props. |
| 49 | `    } finally {` | JavaScript/JSX statement executing application logic or passing props. |
| 50 | `      setGenerating(false);` | JavaScript/JSX statement executing application logic or passing props. |
| 51 | `    }` | Closes the preceding block, object, array, or function call. |
| 52 | `  };` | Closes the preceding block, object, array, or function call. |
| 53 | `` | Blank line for readability and visual separation. |
| 54 | `  const filtered = clients.filter((c) =>` | Declares variable/constant `filtered`. |
| 55 | `    c.name.toLowerCase().includes(search.toLowerCase()) \|\|` | JavaScript/JSX statement executing application logic or passing props. |
| 56 | `    c.status.toLowerCase().includes(search.toLowerCase())` | JavaScript/JSX statement executing application logic or passing props. |
| 57 | `  );` | Closes the preceding block, object, array, or function call. |
| 58 | `` | Blank line for readability and visual separation. |
| 59 | `  return (` | Begins returning the JSX UI markup rendered by this React component. |
| 60 | `    <div className="max-w-6xl mx-auto p-6 grid lg:grid-cols-3 gap-6">` | JSX element describing part of the UI structure and Tailwind styling. |
| 61 | `      <div className="card bg-base-100 shadow p-6 h-fit">` | JSX element describing part of the UI structure and Tailwind styling. |
| 62 | `        <h2 className="text-xl font-bold mb-4">Add New Lead / Client</h2>` | JSX element describing part of the UI structure and Tailwind styling. |
| 63 | `        <form onSubmit={handleAddClient} className="space-y-3">` | JSX element describing part of the UI structure and Tailwind styling. |
| 64 | `          <input` | JSX element describing part of the UI structure and Tailwind styling. |
| 65 | `            className="input input-bordered w-full"` | JavaScript/JSX statement executing application logic or passing props. |
| 66 | `            placeholder="Client / Company Name"` | JavaScript/JSX statement executing application logic or passing props. |
| 67 | `            value={form.name}` | JavaScript/JSX statement executing application logic or passing props. |
| 68 | `            onChange={(e) => setForm({ ...form, name: e.target.value })}` | JavaScript/JSX statement executing application logic or passing props. |
| 69 | `            required` | JavaScript/JSX statement executing application logic or passing props. |
| 70 | `          />` | JavaScript/JSX statement executing application logic or passing props. |
| 71 | `          <input` | JSX element describing part of the UI structure and Tailwind styling. |
| 72 | `            className="input input-bordered w-full"` | JavaScript/JSX statement executing application logic or passing props. |
| 73 | `            placeholder="Email Address"` | JavaScript/JSX statement executing application logic or passing props. |
| 74 | `            value={form.email}` | JavaScript/JSX statement executing application logic or passing props. |
| 75 | `            onChange={(e) => setForm({ ...form, email: e.target.value })}` | JavaScript/JSX statement executing application logic or passing props. |
| 76 | `            required` | JavaScript/JSX statement executing application logic or passing props. |
| 77 | `          />` | JavaScript/JSX statement executing application logic or passing props. |
| 78 | `          <select` | JSX element describing part of the UI structure and Tailwind styling. |
| 79 | `            className="select select-bordered w-full"` | JavaScript/JSX statement executing application logic or passing props. |
| 80 | `            value={form.status}` | JavaScript/JSX statement executing application logic or passing props. |
| 81 | `            onChange={(e) => setForm({ ...form, status: e.target.value })}` | JavaScript/JSX statement executing application logic or passing props. |
| 82 | `          >` | JavaScript/JSX statement executing application logic or passing props. |
| 83 | `            <option value="Lead">Lead</option>` | JSX element describing part of the UI structure and Tailwind styling. |
| 84 | `            <option value="Proposal Sent">Proposal Sent</option>` | JSX element describing part of the UI structure and Tailwind styling. |
| 85 | `            <option value="Active Client">Active Client</option>` | JSX element describing part of the UI structure and Tailwind styling. |
| 86 | `          </select>` | JSX element describing part of the UI structure and Tailwind styling. |
| 87 | `          <textarea` | JSX element describing part of the UI structure and Tailwind styling. |
| 88 | `            className="textarea textarea-bordered w-full"` | JavaScript/JSX statement executing application logic or passing props. |
| 89 | `            placeholder="Project requirements or inquiry notes..."` | JavaScript/JSX statement executing application logic or passing props. |
| 90 | `            value={form.notes}` | JavaScript/JSX statement executing application logic or passing props. |
| 91 | `            onChange={(e) => setForm({ ...form, notes: e.target.value })}` | JavaScript/JSX statement executing application logic or passing props. |
| 92 | `          />` | JavaScript/JSX statement executing application logic or passing props. |
| 93 | `          <button className="btn btn-primary w-full">Save Client</button>` | JSX element describing part of the UI structure and Tailwind styling. |
| 94 | `        </form>` | JSX element describing part of the UI structure and Tailwind styling. |
| 95 | `      </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 96 | `` | Blank line for readability and visual separation. |
| 97 | `      <div className="lg:col-span-2 space-y-6">` | JSX element describing part of the UI structure and Tailwind styling. |
| 98 | `        <input` | JSX element describing part of the UI structure and Tailwind styling. |
| 99 | `          className="input input-bordered w-full bg-base-100"` | JavaScript/JSX statement executing application logic or passing props. |
| 100 | `          placeholder="Search clients by name or pipeline status..."` | JavaScript/JSX statement executing application logic or passing props. |
| 101 | `          value={search}` | JavaScript/JSX statement executing application logic or passing props. |
| 102 | `          onChange={(e) => setSearch(e.target.value)}` | JavaScript/JSX statement executing application logic or passing props. |
| 103 | `        />` | JavaScript/JSX statement executing application logic or passing props. |
| 104 | `` | Blank line for readability and visual separation. |
| 105 | `        {aiDraft && (` | JavaScript/JSX statement executing application logic or passing props. |
| 106 | `          <div className="alert bg-base-100 border-primary shadow">` | JSX element describing part of the UI structure and Tailwind styling. |
| 107 | `            <div className="w-full">` | JSX element describing part of the UI structure and Tailwind styling. |
| 108 | `              <div className="flex justify-between items-center mb-2">` | JSX element describing part of the UI structure and Tailwind styling. |
| 109 | `                <span className="font-bold text-primary">AI Suggested Follow-Up</span>` | JSX element describing part of the UI structure and Tailwind styling. |
| 110 | `                <button className="btn btn-xs" onClick={() => navigator.clipboard.writeText(aiDraft)}>` | JSX element describing part of the UI structure and Tailwind styling. |
| 111 | `                  Copy` | JavaScript/JSX statement executing application logic or passing props. |
| 112 | `                </button>` | JSX element describing part of the UI structure and Tailwind styling. |
| 113 | `              </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 114 | `              <p className="whitespace-pre-line text-sm">{aiDraft}</p>` | JSX element describing part of the UI structure and Tailwind styling. |
| 115 | `            </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 116 | `          </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 117 | `        )}` | JavaScript/JSX statement executing application logic or passing props. |
| 118 | `` | Blank line for readability and visual separation. |
| 119 | `        <div className="overflow-x-auto bg-base-100 rounded-box shadow">` | JSX element describing part of the UI structure and Tailwind styling. |
| 120 | `          <table className="table">` | JSX element describing part of the UI structure and Tailwind styling. |
| 121 | `            <thead>` | JSX element describing part of the UI structure and Tailwind styling. |
| 122 | `              <tr>` | JSX element describing part of the UI structure and Tailwind styling. |
| 123 | `                <th>Client</th>` | JSX element describing part of the UI structure and Tailwind styling. |
| 124 | `                <th>Status</th>` | JSX element describing part of the UI structure and Tailwind styling. |
| 125 | `                <th>Notes</th>` | JSX element describing part of the UI structure and Tailwind styling. |
| 126 | `                <th>Actions</th>` | JSX element describing part of the UI structure and Tailwind styling. |
| 127 | `              </tr>` | JSX element describing part of the UI structure and Tailwind styling. |
| 128 | `            </thead>` | JSX element describing part of the UI structure and Tailwind styling. |
| 129 | `            <tbody>` | JSX element describing part of the UI structure and Tailwind styling. |
| 130 | `              {filtered.map((client) => (` | JavaScript/JSX statement executing application logic or passing props. |
| 131 | `                <tr key={client.id}>` | JSX element describing part of the UI structure and Tailwind styling. |
| 132 | `                  <td>` | JSX element describing part of the UI structure and Tailwind styling. |
| 133 | `                    <div className="font-bold">{client.name}</div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 134 | `                    <div className="text-xs opacity-60">{client.email}</div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 135 | `                  </td>` | JSX element describing part of the UI structure and Tailwind styling. |
| 136 | `                  <td><span className="badge badge-outline">{client.status}</span></td>` | JSX element describing part of the UI structure and Tailwind styling. |
| 137 | `                  <td className="max-w-xs truncate">{client.notes}</td>` | JSX element describing part of the UI structure and Tailwind styling. |
| 138 | `                  <td>` | JSX element describing part of the UI structure and Tailwind styling. |
| 139 | `                    <button` | JSX element describing part of the UI structure and Tailwind styling. |
| 140 | `                      disabled={generating}` | JavaScript/JSX statement executing application logic or passing props. |
| 141 | `                      onClick={() => handleGenerateAI(client)}` | JavaScript/JSX statement executing application logic or passing props. |
| 142 | `                      className="btn btn-xs btn-secondary"` | JavaScript/JSX statement executing application logic or passing props. |
| 143 | `                    >` | JavaScript/JSX statement executing application logic or passing props. |
| 144 | `                      {generating ? "Thinking..." : "AI Draft"}` | JavaScript/JSX statement executing application logic or passing props. |
| 145 | `                    </button>` | JSX element describing part of the UI structure and Tailwind styling. |
| 146 | `                  </td>` | JSX element describing part of the UI structure and Tailwind styling. |
| 147 | `                </tr>` | JSX element describing part of the UI structure and Tailwind styling. |
| 148 | `              ))}` | JavaScript/JSX statement executing application logic or passing props. |
| 149 | `            </tbody>` | JSX element describing part of the UI structure and Tailwind styling. |
| 150 | `          </table>` | JSX element describing part of the UI structure and Tailwind styling. |
| 151 | `        </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 152 | `      </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 153 | `    </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 154 | `  );` | Closes the preceding block, object, array, or function call. |
| 155 | `}` | Closes the preceding block, object, array, or function call. |

## File: `project/frontend/src/pages/Dashboard.jsx`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `import { useEffect, useState } from "react";` | Imports module/dependencies: `import { useEffect, useState } from "react";`. |
| 2 | `import { useAuth } from "../context/AuthContext";` | Imports module/dependencies: `import { useAuth } from "../context/AuthContext";`. |
| 3 | `import { apiRequest } from "../services/api";` | Imports module/dependencies: `import { apiRequest } from "../services/api";`. |
| 4 | `` | Blank line for readability and visual separation. |
| 5 | `export default function Dashboard() {` | Exports this component/object as the module's default export. |
| 6 | `  const { user } = useAuth();` | Declares variable/constant `{`. |
| 7 | `  const [stats, setStats] = useState({ totalClients: 0, activeLeads: 0, revenue: 0 });` | Declares a React state variable and its setter function using `useState`. |
| 8 | `` | Blank line for readability and visual separation. |
| 9 | `  useEffect(() => {` | Runs a React side-effect (e.g., data fetching or syncing) on mount/dependency change. |
| 10 | `    apiRequest("GET_STATS", { workspaceId: user.workspaceId }, user.token)` | JavaScript/JSX statement executing application logic or passing props. |
| 11 | `      .then((res) => setStats(res.stats))` | JavaScript/JSX statement executing application logic or passing props. |
| 12 | `      .catch(() => {});` | JavaScript/JSX statement executing application logic or passing props. |
| 13 | `  }, [user]);` | JavaScript/JSX statement executing application logic or passing props. |
| 14 | `` | Blank line for readability and visual separation. |
| 15 | `  return (` | Begins returning the JSX UI markup rendered by this React component. |
| 16 | `    <div className="max-w-6xl mx-auto p-6">` | JSX element describing part of the UI structure and Tailwind styling. |
| 17 | `      <div className="flex justify-between items-center mb-8">` | JSX element describing part of the UI structure and Tailwind styling. |
| 18 | `        <div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 19 | `          <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>` | JSX element describing part of the UI structure and Tailwind styling. |
| 20 | `          <p className="opacity-70">Role: {user.role} \| Workspace: {user.workspaceId}</p>` | JSX element describing part of the UI structure and Tailwind styling. |
| 21 | `        </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 22 | `      </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 23 | `` | Blank line for readability and visual separation. |
| 24 | `      <div className="grid md:grid-cols-3 gap-6">` | JSX element describing part of the UI structure and Tailwind styling. |
| 25 | `        <div className="stat bg-base-100 rounded-box shadow">` | JSX element describing part of the UI structure and Tailwind styling. |
| 26 | `          <div className="stat-title">Total Clients</div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 27 | `          <div className="stat-value text-primary">{stats.totalClients}</div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 28 | `        </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 29 | `        <div className="stat bg-base-100 rounded-box shadow">` | JSX element describing part of the UI structure and Tailwind styling. |
| 30 | `          <div className="stat-title">Open Leads</div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 31 | `          <div className="stat-value text-secondary">{stats.activeLeads}</div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 32 | `        </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 33 | `        <div className="stat bg-base-100 rounded-box shadow">` | JSX element describing part of the UI structure and Tailwind styling. |
| 34 | `          <div className="stat-title">Paid Revenue</div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 35 | `          <div className="stat-value text-success">${stats.revenue}</div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 36 | `        </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 37 | `      </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 38 | `    </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 39 | `  );` | Closes the preceding block, object, array, or function call. |
| 40 | `}` | Closes the preceding block, object, array, or function call. |

## File: `project/frontend/src/pages/Invoices.jsx`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `import { useState, useEffect } from "react";` | Imports module/dependencies: `import { useState, useEffect } from "react";`. |
| 2 | `import toast from "react-hot-toast";` | Imports module/dependencies: `import toast from "react-hot-toast";`. |
| 3 | `import { useAuth } from "../context/AuthContext";` | Imports module/dependencies: `import { useAuth } from "../context/AuthContext";`. |
| 4 | `import { apiRequest } from "../services/api";` | Imports module/dependencies: `import { apiRequest } from "../services/api";`. |
| 5 | `` | Blank line for readability and visual separation. |
| 6 | `export default function Invoices() {` | Exports this component/object as the module's default export. |
| 7 | `  const { user } = useAuth();` | Declares variable/constant `{`. |
| 8 | `  const [invoices, setInvoices] = useState([]);` | Declares a React state variable and its setter function using `useState`. |
| 9 | `  const [clientName, setClientName] = useState("");` | Declares a React state variable and its setter function using `useState`. |
| 10 | `  const [amount, setAmount] = useState("");` | Declares a React state variable and its setter function using `useState`. |
| 11 | `` | Blank line for readability and visual separation. |
| 12 | `  const fetchInvoices = async () => {` | Declares variable/constant `fetchInvoices`. |
| 13 | `    const res = await apiRequest("GET_INVOICES", { workspaceId: user.workspaceId }, user.token);` | Declares variable/constant `res`. |
| 14 | `    setInvoices(res.invoices);` | JavaScript/JSX statement executing application logic or passing props. |
| 15 | `  };` | Closes the preceding block, object, array, or function call. |
| 16 | `` | Blank line for readability and visual separation. |
| 17 | `  useEffect(() => {` | Runs a React side-effect (e.g., data fetching or syncing) on mount/dependency change. |
| 18 | `    fetchInvoices();` | JavaScript/JSX statement executing application logic or passing props. |
| 19 | `  }, []);` | JavaScript/JSX statement executing application logic or passing props. |
| 20 | `` | Blank line for readability and visual separation. |
| 21 | `  const createInvoice = async (e) => {` | Declares variable/constant `createInvoice`. |
| 22 | `    e.preventDefault();` | JavaScript/JSX statement executing application logic or passing props. |
| 23 | `    await apiRequest("ADD_INVOICE", { workspaceId: user.workspaceId, clientName, amount }, user.token);` | JavaScript/JSX statement executing application logic or passing props. |
| 24 | `    toast.success("Invoice generated!");` | JavaScript/JSX statement executing application logic or passing props. |
| 25 | `    setClientName("");` | JavaScript/JSX statement executing application logic or passing props. |
| 26 | `    setAmount("");` | JavaScript/JSX statement executing application logic or passing props. |
| 27 | `    fetchInvoices();` | JavaScript/JSX statement executing application logic or passing props. |
| 28 | `  };` | Closes the preceding block, object, array, or function call. |
| 29 | `` | Blank line for readability and visual separation. |
| 30 | `  const markPaid = async (id) => {` | Declares variable/constant `markPaid`. |
| 31 | `    await apiRequest("MARK_INVOICE_PAID", { id }, user.token);` | JavaScript/JSX statement executing application logic or passing props. |
| 32 | `    toast.success("Payment recorded & webhook fired!");` | JavaScript/JSX statement executing application logic or passing props. |
| 33 | `    fetchInvoices();` | JavaScript/JSX statement executing application logic or passing props. |
| 34 | `  };` | Closes the preceding block, object, array, or function call. |
| 35 | `` | Blank line for readability and visual separation. |
| 36 | `  return (` | Begins returning the JSX UI markup rendered by this React component. |
| 37 | `    <div className="max-w-5xl mx-auto p-6 space-y-6">` | JSX element describing part of the UI structure and Tailwind styling. |
| 38 | `      <form onSubmit={createInvoice} className="flex gap-4 bg-base-100 p-4 rounded-box shadow">` | JSX element describing part of the UI structure and Tailwind styling. |
| 39 | `        <input` | JSX element describing part of the UI structure and Tailwind styling. |
| 40 | `          className="input input-bordered flex-1"` | JavaScript/JSX statement executing application logic or passing props. |
| 41 | `          placeholder="Client Name"` | JavaScript/JSX statement executing application logic or passing props. |
| 42 | `          value={clientName}` | JavaScript/JSX statement executing application logic or passing props. |
| 43 | `          onChange={(e) => setClientName(e.target.value)}` | JavaScript/JSX statement executing application logic or passing props. |
| 44 | `          required` | JavaScript/JSX statement executing application logic or passing props. |
| 45 | `        />` | JavaScript/JSX statement executing application logic or passing props. |
| 46 | `        <input` | JSX element describing part of the UI structure and Tailwind styling. |
| 47 | `          type="number"` | JavaScript/JSX statement executing application logic or passing props. |
| 48 | `          className="input input-bordered w-40"` | JavaScript/JSX statement executing application logic or passing props. |
| 49 | `          placeholder="Amount ($)"` | JavaScript/JSX statement executing application logic or passing props. |
| 50 | `          value={amount}` | JavaScript/JSX statement executing application logic or passing props. |
| 51 | `          onChange={(e) => setAmount(e.target.value)}` | JavaScript/JSX statement executing application logic or passing props. |
| 52 | `          required` | JavaScript/JSX statement executing application logic or passing props. |
| 53 | `        />` | JavaScript/JSX statement executing application logic or passing props. |
| 54 | `        <button className="btn btn-primary">Create Invoice</button>` | JSX element describing part of the UI structure and Tailwind styling. |
| 55 | `      </form>` | JSX element describing part of the UI structure and Tailwind styling. |
| 56 | `` | Blank line for readability and visual separation. |
| 57 | `      <div className="bg-base-100 rounded-box shadow overflow-x-auto">` | JSX element describing part of the UI structure and Tailwind styling. |
| 58 | `        <table className="table">` | JSX element describing part of the UI structure and Tailwind styling. |
| 59 | `          <thead>` | JSX element describing part of the UI structure and Tailwind styling. |
| 60 | `            <tr>` | JSX element describing part of the UI structure and Tailwind styling. |
| 61 | `              <th>Invoice ID</th>` | JSX element describing part of the UI structure and Tailwind styling. |
| 62 | `              <th>Client</th>` | JSX element describing part of the UI structure and Tailwind styling. |
| 63 | `              <th>Amount</th>` | JSX element describing part of the UI structure and Tailwind styling. |
| 64 | `              <th>Status</th>` | JSX element describing part of the UI structure and Tailwind styling. |
| 65 | `              <th>Action</th>` | JSX element describing part of the UI structure and Tailwind styling. |
| 66 | `            </tr>` | JSX element describing part of the UI structure and Tailwind styling. |
| 67 | `          </thead>` | JSX element describing part of the UI structure and Tailwind styling. |
| 68 | `          <tbody>` | JSX element describing part of the UI structure and Tailwind styling. |
| 69 | `            {invoices.map((inv) => (` | JavaScript/JSX statement executing application logic or passing props. |
| 70 | `              <tr key={inv.id}>` | JSX element describing part of the UI structure and Tailwind styling. |
| 71 | `                <td>#{inv.id}</td>` | JSX element describing part of the UI structure and Tailwind styling. |
| 72 | `                <td>{inv.clientName}</td>` | JSX element describing part of the UI structure and Tailwind styling. |
| 73 | `                <td>${inv.amount}</td>` | JSX element describing part of the UI structure and Tailwind styling. |
| 74 | `                <td>` | JSX element describing part of the UI structure and Tailwind styling. |
| 75 | `                  <span className={\`badge ${inv.status === "Paid" ? "badge-success" : "badge-warning"}\`}>` | JSX element describing part of the UI structure and Tailwind styling. |
| 76 | `                    {inv.status}` | JavaScript/JSX statement executing application logic or passing props. |
| 77 | `                  </span>` | JSX element describing part of the UI structure and Tailwind styling. |
| 78 | `                </td>` | JSX element describing part of the UI structure and Tailwind styling. |
| 79 | `                <td>` | JSX element describing part of the UI structure and Tailwind styling. |
| 80 | `                  {inv.status !== "Paid" && (` | JavaScript/JSX statement executing application logic or passing props. |
| 81 | `                    <button onClick={() => markPaid(inv.id)} className="btn btn-xs btn-success">` | JSX element describing part of the UI structure and Tailwind styling. |
| 82 | `                      Mark Paid` | JavaScript/JSX statement executing application logic or passing props. |
| 83 | `                    </button>` | JSX element describing part of the UI structure and Tailwind styling. |
| 84 | `                  )}` | JavaScript/JSX statement executing application logic or passing props. |
| 85 | `                </td>` | JSX element describing part of the UI structure and Tailwind styling. |
| 86 | `              </tr>` | JSX element describing part of the UI structure and Tailwind styling. |
| 87 | `            ))}` | JavaScript/JSX statement executing application logic or passing props. |
| 88 | `          </tbody>` | JSX element describing part of the UI structure and Tailwind styling. |
| 89 | `        </table>` | JSX element describing part of the UI structure and Tailwind styling. |
| 90 | `      </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 91 | `    </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 92 | `  );` | Closes the preceding block, object, array, or function call. |
| 93 | `}` | Closes the preceding block, object, array, or function call. |

## File: `project/frontend/src/pages/LandingPage.jsx`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `import { Link } from "react-router-dom";` | Imports module/dependencies: `import { Link } from "react-router-dom";`. |
| 2 | `` | Blank line for readability and visual separation. |
| 3 | `export default function LandingPage() {` | Exports this component/object as the module's default export. |
| 4 | `  const plans = [` | Declares variable/constant `plans`. |
| 5 | `    { name: "Free", price: "$0", limit: "Up to 5 Clients • Basic CRM", features: ["Client Directory", "1 Workspace", "Manual Follow-ups"] },` | JavaScript/JSX statement executing application logic or passing props. |
| 6 | `    { name: "Pro", price: "$19/mo", limit: "Unlimited Clients • AI Replies", features: ["Gemini AI Lead Replies", "Automated Invoices", "Webhook Triggers"] },` | JavaScript/JSX statement executing application logic or passing props. |
| 7 | `    { name: "Business", price: "$49/mo", limit: "Multi-User Team • Admin Controls", features: ["Unlimited Team Roles", "Custom Webhooks", "Priority Analytics"] }` | JavaScript/JSX statement executing application logic or passing props. |
| 8 | `  ];` | Closes the preceding block, object, array, or function call. |
| 9 | `` | Blank line for readability and visual separation. |
| 10 | `  return (` | Begins returning the JSX UI markup rendered by this React component. |
| 11 | `    <div className="max-w-6xl mx-auto px-6 py-16">` | JSX element describing part of the UI structure and Tailwind styling. |
| 12 | `      <section className="text-center max-w-3xl mx-auto mb-16">` | JSX element describing part of the UI structure and Tailwind styling. |
| 13 | `        <span className="badge badge-secondary mb-3">AI-Powered Agency & Freelancer OS</span>` | JSX element describing part of the UI structure and Tailwind styling. |
| 14 | `        <h1 className="text-5xl font-extrabold mb-4">Close Leads Faster & Automate Client Operations</h1>` | JSX element describing part of the UI structure and Tailwind styling. |
| 15 | `        <p className="text-lg opacity-80 mb-8">` | JSX element describing part of the UI structure and Tailwind styling. |
| 16 | `          Manage leads, projects, invoices, webhooks, and AI follow-ups from one unified workspace.` | JavaScript/JSX statement executing application logic or passing props. |
| 17 | `        </p>` | JSX element describing part of the UI structure and Tailwind styling. |
| 18 | `        <Link to="/login" className="btn btn-primary btn-lg">Launch Workspace</Link>` | JSX element describing part of the UI structure and Tailwind styling. |
| 19 | `      </section>` | JSX element describing part of the UI structure and Tailwind styling. |
| 20 | `` | Blank line for readability and visual separation. |
| 21 | `      <section className="grid md:grid-cols-3 gap-6">` | JSX element describing part of the UI structure and Tailwind styling. |
| 22 | `        {plans.map((p) => (` | JavaScript/JSX statement executing application logic or passing props. |
| 23 | `          <div key={p.name} className="card bg-base-100 shadow-md border border-base-300">` | JSX element describing part of the UI structure and Tailwind styling. |
| 24 | `            <div className="card-body">` | JSX element describing part of the UI structure and Tailwind styling. |
| 25 | `              <h2 className="card-title text-2xl">{p.name}</h2>` | JSX element describing part of the UI structure and Tailwind styling. |
| 26 | `              <p className="text-3xl font-bold text-primary my-2">{p.price}</p>` | JSX element describing part of the UI structure and Tailwind styling. |
| 27 | `              <p className="text-sm opacity-70 mb-4">{p.limit}</p>` | JSX element describing part of the UI structure and Tailwind styling. |
| 28 | `              <ul className="space-y-2 mb-6">` | JSX element describing part of the UI structure and Tailwind styling. |
| 29 | `                {p.features.map((f) => <li key={f}>✓ {f}</li>)}` | JavaScript/JSX statement executing application logic or passing props. |
| 30 | `              </ul>` | JSX element describing part of the UI structure and Tailwind styling. |
| 31 | `              <Link to="/login" className="btn btn-outline btn-primary w-full">Choose {p.name}</Link>` | JSX element describing part of the UI structure and Tailwind styling. |
| 32 | `            </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 33 | `          </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 34 | `        ))}` | JavaScript/JSX statement executing application logic or passing props. |
| 35 | `      </section>` | JSX element describing part of the UI structure and Tailwind styling. |
| 36 | `    </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 37 | `  );` | Closes the preceding block, object, array, or function call. |
| 38 | `}` | Closes the preceding block, object, array, or function call. |

## File: `project/frontend/src/pages/Login.jsx`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `import { useState } from "react";` | Imports module/dependencies: `import { useState } from "react";`. |
| 2 | `import { useNavigate } from "react-router-dom";` | Imports module/dependencies: `import { useNavigate } from "react-router-dom";`. |
| 3 | `import toast from "react-hot-toast";` | Imports module/dependencies: `import toast from "react-hot-toast";`. |
| 4 | `import { useAuth } from "../context/AuthContext";` | Imports module/dependencies: `import { useAuth } from "../context/AuthContext";`. |
| 5 | `import { apiRequest } from "../services/api";` | Imports module/dependencies: `import { apiRequest } from "../services/api";`. |
| 6 | `` | Blank line for readability and visual separation. |
| 7 | `export default function Login() {` | Exports this component/object as the module's default export. |
| 8 | `  const [email, setEmail] = useState("founder@agency.com");` | Declares a React state variable and its setter function using `useState`. |
| 9 | `  const [password, setPassword] = useState("123456");` | Declares a React state variable and its setter function using `useState`. |
| 10 | `  const [role, setRole] = useState("agency_owner");` | Declares a React state variable and its setter function using `useState`. |
| 11 | `  const { login } = useAuth();` | Declares variable/constant `{`. |
| 12 | `  const navigate = useNavigate();` | Declares variable/constant `navigate`. |
| 13 | `` | Blank line for readability and visual separation. |
| 14 | `  const handleSubmit = async (e) => {` | Declares variable/constant `handleSubmit`. |
| 15 | `    e.preventDefault();` | JavaScript/JSX statement executing application logic or passing props. |
| 16 | `    try {` | Starts a `try` block to safely execute code that might throw an error. |
| 17 | `      const res = await apiRequest("LOGIN", { email, password, role });` | Declares variable/constant `res`. |
| 18 | `      login(res.user);` | JavaScript/JSX statement executing application logic or passing props. |
| 19 | `      toast.success(\`Logged in as ${res.user.role}\`);` | JavaScript/JSX statement executing application logic or passing props. |
| 20 | `      navigate("/dashboard");` | JavaScript/JSX statement executing application logic or passing props. |
| 21 | `    } catch (err) {` | Catches and handles any error thrown in the `try` block. |
| 22 | `      toast.error(err.message);` | JavaScript/JSX statement executing application logic or passing props. |
| 23 | `    }` | Closes the preceding block, object, array, or function call. |
| 24 | `  };` | Closes the preceding block, object, array, or function call. |
| 25 | `` | Blank line for readability and visual separation. |
| 26 | `  return (` | Begins returning the JSX UI markup rendered by this React component. |
| 27 | `    <div className="max-w-md mx-auto mt-16 card bg-base-100 shadow-lg p-8">` | JSX element describing part of the UI structure and Tailwind styling. |
| 28 | `      <h2 className="text-2xl font-bold mb-6">Workspace Sign In</h2>` | JSX element describing part of the UI structure and Tailwind styling. |
| 29 | `      <form onSubmit={handleSubmit} className="space-y-4">` | JSX element describing part of the UI structure and Tailwind styling. |
| 30 | `        <input` | JSX element describing part of the UI structure and Tailwind styling. |
| 31 | `          type="email"` | JavaScript/JSX statement executing application logic or passing props. |
| 32 | `          className="input input-bordered w-full"` | JavaScript/JSX statement executing application logic or passing props. |
| 33 | `          value={email}` | JavaScript/JSX statement executing application logic or passing props. |
| 34 | `          onChange={(e) => setEmail(e.target.value)}` | JavaScript/JSX statement executing application logic or passing props. |
| 35 | `          placeholder="Work Email"` | JavaScript/JSX statement executing application logic or passing props. |
| 36 | `          required` | JavaScript/JSX statement executing application logic or passing props. |
| 37 | `        />` | JavaScript/JSX statement executing application logic or passing props. |
| 38 | `        <input` | JSX element describing part of the UI structure and Tailwind styling. |
| 39 | `          type="password"` | JavaScript/JSX statement executing application logic or passing props. |
| 40 | `          className="input input-bordered w-full"` | JavaScript/JSX statement executing application logic or passing props. |
| 41 | `          value={password}` | JavaScript/JSX statement executing application logic or passing props. |
| 42 | `          onChange={(e) => setPassword(e.target.value)}` | JavaScript/JSX statement executing application logic or passing props. |
| 43 | `          placeholder="Password"` | JavaScript/JSX statement executing application logic or passing props. |
| 44 | `          required` | JavaScript/JSX statement executing application logic or passing props. |
| 45 | `        />` | JavaScript/JSX statement executing application logic or passing props. |
| 46 | `        <select` | JSX element describing part of the UI structure and Tailwind styling. |
| 47 | `          className="select select-bordered w-full"` | JavaScript/JSX statement executing application logic or passing props. |
| 48 | `          value={role}` | JavaScript/JSX statement executing application logic or passing props. |
| 49 | `          onChange={(e) => setRole(e.target.value)}` | JavaScript/JSX statement executing application logic or passing props. |
| 50 | `        >` | JavaScript/JSX statement executing application logic or passing props. |
| 51 | `          <option value="agency_owner">Agency Owner (Full Access)</option>` | JSX element describing part of the UI structure and Tailwind styling. |
| 52 | `          <option value="team_member">Team Member (CRM & Tasks Only)</option>` | JSX element describing part of the UI structure and Tailwind styling. |
| 53 | `          <option value="admin">Platform Super Admin</option>` | JSX element describing part of the UI structure and Tailwind styling. |
| 54 | `        </select>` | JSX element describing part of the UI structure and Tailwind styling. |
| 55 | `        <button type="submit" className="btn btn-primary w-full">Access SaaS</button>` | JSX element describing part of the UI structure and Tailwind styling. |
| 56 | `      </form>` | JSX element describing part of the UI structure and Tailwind styling. |
| 57 | `    </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 58 | `  );` | Closes the preceding block, object, array, or function call. |
| 59 | `}` | Closes the preceding block, object, array, or function call. |

## File: `project/frontend/src/pages/SettingsBilling.jsx`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `import { useState } from "react";` | Imports module/dependencies: `import { useState } from "react";`. |
| 2 | `import toast from "react-hot-toast";` | Imports module/dependencies: `import toast from "react-hot-toast";`. |
| 3 | `import { useAuth } from "../context/AuthContext";` | Imports module/dependencies: `import { useAuth } from "../context/AuthContext";`. |
| 4 | `import { apiRequest } from "../services/api";` | Imports module/dependencies: `import { apiRequest } from "../services/api";`. |
| 5 | `` | Blank line for readability and visual separation. |
| 6 | `export default function SettingsBilling() {` | Exports this component/object as the module's default export. |
| 7 | `  const { user, upgradePlan } = useAuth();` | Declares variable/constant `{`. |
| 8 | `  const [webhookUrl, setWebhookUrl] = useState("");` | Declares a React state variable and its setter function using `useState`. |
| 9 | `` | Blank line for readability and visual separation. |
| 10 | `  const handlePlanChange = async (plan) => {` | Declares variable/constant `handlePlanChange`. |
| 11 | `    await apiRequest("UPDATE_PLAN", { email: user.email, plan }, user.token);` | JavaScript/JSX statement executing application logic or passing props. |
| 12 | `    upgradePlan(plan);` | JavaScript/JSX statement executing application logic or passing props. |
| 13 | `    toast.success(\`Switched to ${plan.toUpperCase()} plan\`);` | JavaScript/JSX statement executing application logic or passing props. |
| 14 | `  };` | Closes the preceding block, object, array, or function call. |
| 15 | `` | Blank line for readability and visual separation. |
| 16 | `  const saveWebhook = async (e) => {` | Declares variable/constant `saveWebhook`. |
| 17 | `    e.preventDefault();` | JavaScript/JSX statement executing application logic or passing props. |
| 18 | `    await apiRequest("SAVE_WEBHOOK", { workspaceId: user.workspaceId, webhookUrl }, user.token);` | JavaScript/JSX statement executing application logic or passing props. |
| 19 | `    toast.success("Outbound Webhook URL saved!");` | JavaScript/JSX statement executing application logic or passing props. |
| 20 | `  };` | Closes the preceding block, object, array, or function call. |
| 21 | `` | Blank line for readability and visual separation. |
| 22 | `  return (` | Begins returning the JSX UI markup rendered by this React component. |
| 23 | `    <div className="max-w-4xl mx-auto p-6 space-y-8">` | JSX element describing part of the UI structure and Tailwind styling. |
| 24 | `      <div className="card bg-base-100 shadow p-6">` | JSX element describing part of the UI structure and Tailwind styling. |
| 25 | `        <h2 className="text-xl font-bold mb-4">Subscription Plan</h2>` | JSX element describing part of the UI structure and Tailwind styling. |
| 26 | `        <div className="flex gap-4">` | JSX element describing part of the UI structure and Tailwind styling. |
| 27 | `          {["free", "pro", "business"].map((plan) => (` | JavaScript/JSX statement executing application logic or passing props. |
| 28 | `            <button` | JSX element describing part of the UI structure and Tailwind styling. |
| 29 | `              key={plan}` | JavaScript/JSX statement executing application logic or passing props. |
| 30 | `              onClick={() => handlePlanChange(plan)}` | JavaScript/JSX statement executing application logic or passing props. |
| 31 | `              className={\`btn uppercase ${user.plan === plan ? "btn-primary" : "btn-outline"}\`}` | JavaScript/JSX statement executing application logic or passing props. |
| 32 | `            >` | JavaScript/JSX statement executing application logic or passing props. |
| 33 | `              {plan}` | JavaScript/JSX statement executing application logic or passing props. |
| 34 | `            </button>` | JSX element describing part of the UI structure and Tailwind styling. |
| 35 | `          ))}` | JavaScript/JSX statement executing application logic or passing props. |
| 36 | `        </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 37 | `      </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 38 | `` | Blank line for readability and visual separation. |
| 39 | `      <div className="card bg-base-100 shadow p-6">` | JSX element describing part of the UI structure and Tailwind styling. |
| 40 | `        <h2 className="text-xl font-bold mb-2">Outbound Webhook Integration (Zapier / Make / Slack)</h2>` | JSX element describing part of the UI structure and Tailwind styling. |
| 41 | `        <p className="text-sm opacity-70 mb-4">` | JSX element describing part of the UI structure and Tailwind styling. |
| 42 | `          Receives JSON payloads whenever a new lead is added or an invoice is marked Paid.` | JavaScript/JSX statement executing application logic or passing props. |
| 43 | `        </p>` | JSX element describing part of the UI structure and Tailwind styling. |
| 44 | `        <form onSubmit={saveWebhook} className="flex gap-3">` | JSX element describing part of the UI structure and Tailwind styling. |
| 45 | `          <input` | JSX element describing part of the UI structure and Tailwind styling. |
| 46 | `            type="url"` | JavaScript/JSX statement executing application logic or passing props. |
| 47 | `            className="input input-bordered flex-1"` | JavaScript/JSX statement executing application logic or passing props. |
| 48 | `            placeholder="https://hooks.zapier.com/hooks/catch/..."` | JavaScript/JSX statement executing application logic or passing props. |
| 49 | `            value={webhookUrl}` | JavaScript/JSX statement executing application logic or passing props. |
| 50 | `            onChange={(e) => setWebhookUrl(e.target.value)}` | JavaScript/JSX statement executing application logic or passing props. |
| 51 | `            required` | JavaScript/JSX statement executing application logic or passing props. |
| 52 | `          />` | JavaScript/JSX statement executing application logic or passing props. |
| 53 | `          <button className="btn btn-secondary">Save Webhook</button>` | JSX element describing part of the UI structure and Tailwind styling. |
| 54 | `        </form>` | JSX element describing part of the UI structure and Tailwind styling. |
| 55 | `      </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 56 | `    </div>` | JSX element describing part of the UI structure and Tailwind styling. |
| 57 | `  );` | Closes the preceding block, object, array, or function call. |
| 58 | `}` | Closes the preceding block, object, array, or function call. |

## File: `project/frontend/src/services/api.js`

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

## File: `project/frontend/vite.config.js`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `import { defineConfig } from "vite";` | Imports module/dependencies: `import { defineConfig } from "vite";`. |
| 2 | `import react from "@vitejs/plugin-react";` | Imports module/dependencies: `import react from "@vitejs/plugin-react";`. |
| 3 | `import tailwindcss from "@tailwindcss/vite";` | Imports module/dependencies: `import tailwindcss from "@tailwindcss/vite";`. |
| 4 | `` | Blank line for readability and visual separation. |
| 5 | `export default defineConfig({` | Exports this component/object as the module's default export. |
| 6 | `  plugins: [react(), tailwindcss()],` | JavaScript/JSX statement executing application logic or passing props. |
| 7 | `});` | Closes the preceding block, object, array, or function call. |

## File: `project/vercel.json`

| Line | Code | Explanation |
|---:|---|---|
| 1 | `{` | JSON structural brace/bracket delimiting an object or array. |
| 2 | `  "buildCommand": "cd frontend && npm install && npm run build",` | JSON key `"buildCommand"` configured with value `"cd frontend && npm install && npm run build"`. |
| 3 | `  "outputDirectory": "frontend/dist",` | JSON key `"outputDirectory"` configured with value `"frontend/dist"`. |
| 4 | `  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]` | JSON key `"rewrites"` configured with value `[{ "source": "/(.*)", "destination": "/index.html" }]`. |
| 5 | `}` | JSON structural brace/bracket delimiting an object or array. |

