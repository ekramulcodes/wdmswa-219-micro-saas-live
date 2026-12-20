// ClientFlow Pro JS Logic (Classes 7–12)
export const PLANS = [
  { name: "Free", price: 0, clientLimit: 5 },
  { name: "Pro", price: 19, clientLimit: Infinity },
  { name: "Business", price: 49, clientLimit: Infinity }
];

export function filterClients(clients, query) {
  const q = query.trim().toLowerCase();
  return clients.filter(c => c.name.toLowerCase().includes(q) || c.status.toLowerCase().includes(q));
}

export function calculatePaidRevenue(invoices) {
  return invoices
    .filter(inv => inv.status === "Paid")
    .reduce((sum, inv) => sum + Number(inv.amount || 0), 0);
}
