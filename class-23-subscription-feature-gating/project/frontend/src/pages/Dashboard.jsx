import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState({ totalClients: 0, activeLeads: 0, revenue: 0 });

  useEffect(() => {
    apiRequest("GET_STATS", { workspaceId: user.workspaceId }, user.token)
      .then((res) => setStats(res.stats))
      .catch(() => {});
  }, [user]);

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold">Welcome, {user.name}</h1>
          <p className="opacity-70">Role: {user.role} | Workspace: {user.workspaceId}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="stat bg-base-100 rounded-box shadow">
          <div className="stat-title">Total Clients</div>
          <div className="stat-value text-primary">{stats.totalClients}</div>
        </div>
        <div className="stat bg-base-100 rounded-box shadow">
          <div className="stat-title">Open Leads</div>
          <div className="stat-value text-secondary">{stats.activeLeads}</div>
        </div>
        <div className="stat bg-base-100 rounded-box shadow">
          <div className="stat-title">Paid Revenue</div>
          <div className="stat-value text-success">${stats.revenue}</div>
        </div>
      </div>
    </div>
  );
}
