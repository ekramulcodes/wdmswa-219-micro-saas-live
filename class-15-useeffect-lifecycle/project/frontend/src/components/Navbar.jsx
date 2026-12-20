import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar bg-base-100 shadow-sm px-6">
      <div className="flex-1">
        <Link to="/" className="text-xl font-bold text-primary">
          ClientFlow Pro
        </Link>
      </div>
      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <Link to="/dashboard" className="btn btn-ghost btn-sm">Dashboard</Link>
            <Link to="/clients" className="btn btn-ghost btn-sm">CRM & AI</Link>
            {(user.role === "admin" || user.role === "agency_owner") && (
              <>
                <Link to="/invoices" className="btn btn-ghost btn-sm">Invoices</Link>
                <Link to="/billing" className="btn btn-ghost btn-sm">
                  Plan: <span className="badge badge-primary uppercase">{user.plan}</span>
                </Link>
              </>
            )}
            <button onClick={logout} className="btn btn-outline btn-error btn-sm">Logout</button>
          </>
        ) : (
          <Link to="/login" className="btn btn-primary btn-sm">Sign In</Link>
        )}
      </div>
    </nav>
  );
}
