const SS = SpreadsheetApp.getActiveSpreadsheet();
const GEMINI_API_KEY = PropertiesService.getScriptProperties().getProperty("GEMINI_API_KEY");

function doPost(e) {
  try {
    const req = JSON.parse(e.postData.contents);
    const { action, payload } = req;

    switch (action) {
      case "LOGIN":
        return jsonResponse(handleLogin(payload));
      case "GET_STATS":
        return jsonResponse(getStats(payload.workspaceId));
      case "GET_CLIENTS":
        return jsonResponse({ success: true, clients: getRowsByWorkspace("Clients", payload.workspaceId) });
      case "ADD_CLIENT":
        return jsonResponse(addClient(payload));
      case "AI_FOLLOWUP":
        return jsonResponse(generateAiFollowup(payload.client));
      case "GET_INVOICES":
        return jsonResponse({ success: true, invoices: getRowsByWorkspace("Invoices", payload.workspaceId) });
      case "ADD_INVOICE":
        return jsonResponse(addInvoice(payload));
      case "MARK_INVOICE_PAID":
        return jsonResponse(markInvoicePaid(payload.id));
      case "UPDATE_PLAN":
        return jsonResponse(updatePlan(payload));
      case "SAVE_WEBHOOK":
        return jsonResponse(saveWebhook(payload));
      default:
        return jsonResponse({ success: false, message: "Unknown action" });
    }
  } catch (err) {
    return jsonResponse({ success: false, message: err.toString() });
  }
}

function handleLogin({ email, role }) {
  const sheet = SS.getSheetByName("Users");
  const rows = sheet.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][1] === email) {
      return {
        success: true,
        user: {
          id: rows[i][0],
          email: rows[i][1],
          name: rows[i][2],
          role: rows[i][3],
          plan: rows[i][4],
          workspaceId: rows[i][5],
          token: Utilities.base64Encode(email + ":" + Date.now())
        }
      };
    }
  }
  const newUser = ["USR-" + Date.now(), email, email.split("@")[0], role || "agency_owner", "free", "WS-" + Date.now()];
  sheet.appendRow(newUser);
  return {
    success: true,
    user: {
      id: newUser[0],
      email: newUser[1],
      name: newUser[2],
      role: newUser[3],
      plan: newUser[4],
      workspaceId: newUser[5],
      token: Utilities.base64Encode(email + ":" + Date.now())
    }
  };
}

function addClient({ workspaceId, name, email, status, notes }) {
  const sheet = SS.getSheetByName("Clients");
  const id = "CL-" + Date.now();
  sheet.appendRow([id, workspaceId, name, email, status, notes, new Date().toISOString()]);
  triggerWebhook(workspaceId, "client.created", { id, name, email, status });
  return { success: true, id };
}

function addInvoice({ workspaceId, clientName, amount }) {
  const sheet = SS.getSheetByName("Invoices");
  const id = "INV-" + Math.floor(1000 + Math.random() * 9000);
  sheet.appendRow([id, workspaceId, clientName, Number(amount), "Unpaid", new Date().toISOString()]);
  return { success: true, id };
}

function markInvoicePaid(id) {
  const sheet = SS.getSheetByName("Invoices");
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] === id) {
      sheet.getRange(i + 1, 5).setValue("Paid");
      triggerWebhook(data[i][1], "invoice.paid", { id, clientName: data[i][2], amount: data[i][3] });
      return { success: true };
    }
  }
  return { success: false, message: "Invoice not found" };
}

function generateAiFollowup(client) {
  const prompt = `Write a concise, persuasive B2B follow-up email to ${client.name} (${client.email}). Current status: ${client.status}. Notes: ${client.notes}.`;
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
  const res = UrlFetchApp.fetch(url, {
    method: "post",
    contentType: "application/json",
    payload: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
  });
  const json = JSON.parse(res.getContentText());
  const reply = json.candidates[0].content.parts[0].text;
  return { success: true, reply };
}

function saveWebhook({ workspaceId, webhookUrl }) {
  const sheet = SS.getSheetByName("Webhooks");
  sheet.appendRow([workspaceId, webhookUrl, new Date().toISOString()]);
  return { success: true };
}

function triggerWebhook(workspaceId, event, data) {
  const sheet = SS.getSheetByName("Webhooks");
  const rows = sheet.getDataRange().getValues();
  rows.forEach((row, idx) => {
    if (idx > 0 && row[0] === workspaceId && row[1]) {
      UrlFetchApp.fetch(row[1], {
        method: "post",
        contentType: "application/json",
        muteHttpExceptions: true,
        payload: JSON.stringify({ event, timestamp: new Date().toISOString(), data })
      });
    }
  });
}

function updatePlan({ email, plan }) {
  const sheet = SS.getSheetByName("Users");
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (data[i][1] === email) {
      sheet.getRange(i + 1, 5).setValue(plan);
      return { success: true };
    }
  }
  return { success: false, message: "User not found" };
}

function getStats(workspaceId) {
  const clients = getRowsByWorkspace("Clients", workspaceId);
  const invoices = getRowsByWorkspace("Invoices", workspaceId);
  const activeLeads = clients.filter((c) => c.status === "Lead").length;
  const revenue = invoices
    .filter((inv) => inv.status === "Paid")
    .reduce((sum, inv) => sum + Number(inv.amount || 0), 0);
  return { success: true, stats: { totalClients: clients.length, activeLeads, revenue } };
}

function getRowsByWorkspace(sheetName, workspaceId) {
  const sheet = SS.getSheetByName(sheetName);
  const [headers, ...rows] = sheet.getDataRange().getValues();
  return rows
    .filter((r) => r[1] === workspaceId)
    .map((r) => {
      const obj = {};
      headers.forEach((h, i) => (obj[h] = r[i]));
      return obj;
    });
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
