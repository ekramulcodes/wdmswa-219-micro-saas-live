import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

export default function ClientsCRM() {
  const { user } = useAuth();
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ name: "", email: "", status: "Lead", notes: "" });
  const [aiDraft, setAiDraft] = useState("");
  const [generating, setGenerating] = useState(false);

  const loadClients = async () => {
    const res = await apiRequest("GET_CLIENTS", { workspaceId: user.workspaceId }, user.token);
    setClients(res.clients);
  };

  useEffect(() => {
    loadClients();
  }, []);

  const handleAddClient = async (e) => {
    e.preventDefault();
    if (user.plan === "free" && clients.length >= 5) {
      return toast.error("Free plan limit reached (5 clients). Upgrade to Pro!");
    }
    try {
      await apiRequest("ADD_CLIENT", { ...form, workspaceId: user.workspaceId }, user.token);
      toast.success("Client added & webhook triggered!");
      setForm({ name: "", email: "", status: "Lead", notes: "" });
      loadClients();
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleGenerateAI = async (client) => {
    if (user.plan === "free") {
      return toast.error("AI Assistant requires Pro or Business plan.");
    }
    setGenerating(true);
    try {
      const res = await apiRequest("AI_FOLLOWUP", { client }, user.token);
      setAiDraft(res.reply);
      toast.success("AI reply drafted!");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setGenerating(false);
    }
  };

  const filtered = clients.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.status.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto p-6 grid lg:grid-cols-3 gap-6">
      <div className="card bg-base-100 shadow p-6 h-fit">
        <h2 className="text-xl font-bold mb-4">Add New Lead / Client</h2>
        <form onSubmit={handleAddClient} className="space-y-3">
          <input
            className="input input-bordered w-full"
            placeholder="Client / Company Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            className="input input-bordered w-full"
            placeholder="Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <select
            className="select select-bordered w-full"
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="Lead">Lead</option>
            <option value="Proposal Sent">Proposal Sent</option>
            <option value="Active Client">Active Client</option>
          </select>
          <textarea
            className="textarea textarea-bordered w-full"
            placeholder="Project requirements or inquiry notes..."
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
          <button className="btn btn-primary w-full">Save Client</button>
        </form>
      </div>

      <div className="lg:col-span-2 space-y-6">
        <input
          className="input input-bordered w-full bg-base-100"
          placeholder="Search clients by name or pipeline status..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {aiDraft && (
          <div className="alert bg-base-100 border-primary shadow">
            <div className="w-full">
              <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-primary">AI Suggested Follow-Up</span>
                <button className="btn btn-xs" onClick={() => navigator.clipboard.writeText(aiDraft)}>
                  Copy
                </button>
              </div>
              <p className="whitespace-pre-line text-sm">{aiDraft}</p>
            </div>
          </div>
        )}

        <div className="overflow-x-auto bg-base-100 rounded-box shadow">
          <table className="table">
            <thead>
              <tr>
                <th>Client</th>
                <th>Status</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((client) => (
                <tr key={client.id}>
                  <td>
                    <div className="font-bold">{client.name}</div>
                    <div className="text-xs opacity-60">{client.email}</div>
                  </td>
                  <td><span className="badge badge-outline">{client.status}</span></td>
                  <td className="max-w-xs truncate">{client.notes}</td>
                  <td>
                    <button
                      disabled={generating}
                      onClick={() => handleGenerateAI(client)}
                      className="btn btn-xs btn-secondary"
                    >
                      {generating ? "Thinking..." : "AI Draft"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
