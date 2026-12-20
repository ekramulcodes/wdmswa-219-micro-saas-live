import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("founder@agency.com");
  const [password, setPassword] = useState("123456");
  const [role, setRole] = useState("agency_owner");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await apiRequest("LOGIN", { email, password, role });
      login(res.user);
      toast.success(`Logged in as ${res.user.role}`);
      navigate("/dashboard");
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 card bg-base-100 shadow-lg p-8">
      <h2 className="text-2xl font-bold mb-6">Workspace Sign In</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          className="input input-bordered w-full"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Work Email"
          required
        />
        <input
          type="password"
          className="input input-bordered w-full"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <select
          className="select select-bordered w-full"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="agency_owner">Agency Owner (Full Access)</option>
          <option value="team_member">Team Member (CRM & Tasks Only)</option>
          <option value="admin">Platform Super Admin</option>
        </select>
        <button type="submit" className="btn btn-primary w-full">Access SaaS</button>
      </form>
    </div>
  );
}
