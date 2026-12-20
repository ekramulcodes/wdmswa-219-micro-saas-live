import { useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

export default function SettingsBilling() {
  const { user, upgradePlan } = useAuth();
  const [webhookUrl, setWebhookUrl] = useState("");

  const handlePlanChange = async (plan) => {
    await apiRequest("UPDATE_PLAN", { email: user.email, plan }, user.token);
    upgradePlan(plan);
    toast.success(`Switched to ${plan.toUpperCase()} plan`);
  };

  const saveWebhook = async (e) => {
    e.preventDefault();
    await apiRequest("SAVE_WEBHOOK", { workspaceId: user.workspaceId, webhookUrl }, user.token);
    toast.success("Outbound Webhook URL saved!");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="card bg-base-100 shadow p-6">
        <h2 className="text-xl font-bold mb-4">Subscription Plan</h2>
        <div className="flex gap-4">
          {["free", "pro", "business"].map((plan) => (
            <button
              key={plan}
              onClick={() => handlePlanChange(plan)}
              className={`btn uppercase ${user.plan === plan ? "btn-primary" : "btn-outline"}`}
            >
              {plan}
            </button>
          ))}
        </div>
      </div>

      <div className="card bg-base-100 shadow p-6">
        <h2 className="text-xl font-bold mb-2">Outbound Webhook Integration (Zapier / Make / Slack)</h2>
        <p className="text-sm opacity-70 mb-4">
          Receives JSON payloads whenever a new lead is added or an invoice is marked Paid.
        </p>
        <form onSubmit={saveWebhook} className="flex gap-3">
          <input
            type="url"
            className="input input-bordered flex-1"
            placeholder="https://hooks.zapier.com/hooks/catch/..."
            value={webhookUrl}
            onChange={(e) => setWebhookUrl(e.target.value)}
            required
          />
          <button className="btn btn-secondary">Save Webhook</button>
        </form>
      </div>
    </div>
  );
}
