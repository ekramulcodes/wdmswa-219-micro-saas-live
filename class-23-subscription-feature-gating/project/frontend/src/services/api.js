const API_URL = import.meta.env.VITE_GAS_WEB_APP_URL;

export async function apiRequest(action, payload = {}, token = "") {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ action, token, payload }),
  });
  const data = await response.json();
  if (!data.success) throw new Error(data.message || "API Request Failed");
  return data;
}
