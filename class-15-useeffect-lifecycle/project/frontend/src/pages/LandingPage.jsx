import { Link } from "react-router-dom";

export default function LandingPage() {
  const plans = [
    { name: "Free", price: "$0", limit: "Up to 5 Clients • Basic CRM", features: ["Client Directory", "1 Workspace", "Manual Follow-ups"] },
    { name: "Pro", price: "$19/mo", limit: "Unlimited Clients • AI Replies", features: ["Gemini AI Lead Replies", "Automated Invoices", "Webhook Triggers"] },
    { name: "Business", price: "$49/mo", limit: "Multi-User Team • Admin Controls", features: ["Unlimited Team Roles", "Custom Webhooks", "Priority Analytics"] }
  ];

  return (
    <div className="max-w-6xl mx-auto px-6 py-16">
      <section className="text-center max-w-3xl mx-auto mb-16">
        <span className="badge badge-secondary mb-3">AI-Powered Agency & Freelancer OS</span>
        <h1 className="text-5xl font-extrabold mb-4">Close Leads Faster & Automate Client Operations</h1>
        <p className="text-lg opacity-80 mb-8">
          Manage leads, projects, invoices, webhooks, and AI follow-ups from one unified workspace.
        </p>
        <Link to="/login" className="btn btn-primary btn-lg">Launch Workspace</Link>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {plans.map((p) => (
          <div key={p.name} className="card bg-base-100 shadow-md border border-base-300">
            <div className="card-body">
              <h2 className="card-title text-2xl">{p.name}</h2>
              <p className="text-3xl font-bold text-primary my-2">{p.price}</p>
              <p className="text-sm opacity-70 mb-4">{p.limit}</p>
              <ul className="space-y-2 mb-6">
                {p.features.map((f) => <li key={f}>✓ {f}</li>)}
              </ul>
              <Link to="/login" className="btn btn-outline btn-primary w-full">Choose {p.name}</Link>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
