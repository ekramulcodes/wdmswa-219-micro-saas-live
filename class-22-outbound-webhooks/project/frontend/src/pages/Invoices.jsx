import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

export default function Invoices() {
  const { user } = useAuth();
  const [invoices, setInvoices] = useState([]);
  const [clientName, setClientName] = useState("");
  const [amount, setAmount] = useState("");

  const fetchInvoices = async () => {
    const res = await apiRequest("GET_INVOICES", { workspaceId: user.workspaceId }, user.token);
    setInvoices(res.invoices);
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const createInvoice = async (e) => {
    e.preventDefault();
    await apiRequest("ADD_INVOICE", { workspaceId: user.workspaceId, clientName, amount }, user.token);
    toast.success("Invoice generated!");
    setClientName("");
    setAmount("");
    fetchInvoices();
  };

  const markPaid = async (id) => {
    await apiRequest("MARK_INVOICE_PAID", { id }, user.token);
    toast.success("Payment recorded & webhook fired!");
    fetchInvoices();
  };

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      <form onSubmit={createInvoice} className="flex gap-4 bg-base-100 p-4 rounded-box shadow">
        <input
          className="input input-bordered flex-1"
          placeholder="Client Name"
          value={clientName}
          onChange={(e) => setClientName(e.target.value)}
          required
        />
        <input
          type="number"
          className="input input-bordered w-40"
          placeholder="Amount ($)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <button className="btn btn-primary">Create Invoice</button>
      </form>

      <div className="bg-base-100 rounded-box shadow overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Invoice ID</th>
              <th>Client</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td>#{inv.id}</td>
                <td>{inv.clientName}</td>
                <td>${inv.amount}</td>
                <td>
                  <span className={`badge ${inv.status === "Paid" ? "badge-success" : "badge-warning"}`}>
                    {inv.status}
                  </span>
                </td>
                <td>
                  {inv.status !== "Paid" && (
                    <button onClick={() => markPaid(inv.id)} className="btn btn-xs btn-success">
                      Mark Paid
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
