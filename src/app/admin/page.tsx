import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { LogOut, ShieldCheck, Smartphone, ReceiptText, Users, ClipboardList } from "lucide-react";

export const dynamic = "force-dynamic";

type RechargeRequest = {
  id: string;
  mobile: string;
  operator: string;
  amount: number;
  status: string;
  created_at: string;
};

export default async function AdminPage() {
  const user = await requireAdmin();
  let requests: RechargeRequest[] = [];
  let total = 0;
  let loadError = "";

  try {
    // This privileged client is used only after the server-side admin email check.
    const admin = createAdminClient();
    const { data, error, count } = await admin
      .from("recharge_requests")
      .select("id,mobile,operator,amount,status,created_at", { count: "exact" })
      .order("created_at", { ascending: false })
      .limit(50);
    if (error) throw error;
    requests = (data ?? []) as RechargeRequest[];
    total = count ?? requests.length;
  } catch {
    loadError = "Requests list unavailable. Configure SUPABASE_SERVICE_ROLE_KEY in your hosting environment and confirm the database schema is installed.";
  }

  return <main className="admin-shell">
    <aside className="sidebar">
      <Link className="brand" href="/"><span className="brand-mark">S</span><span>SAINI <b>ADMIN</b></span></Link>
      <p className="side-label">WORKSPACE</p>
      <a className="side-active" href="/admin">Overview</a>
      <a href="#requests">Recharge requests</a>
      <a href="/">View website</a>
    </aside>
    <section className="admin-main">
      <header className="admin-top">
        <div><span className="eyebrow">ADMIN CONSOLE</span><h1>Welcome back</h1></div>
        <form action="/auth/signout" method="post"><button className="secondary"><LogOut size={16}/> Sign out</button></form>
      </header>
      <p className="muted">Signed in as {user.email}</p>
      <div className="admin-cards">
        <article><ReceiptText/><span>Recharge requests</span><b>{total}</b></article>
        <article><Users/><span>Customer accounts</span><b>—</b></article>
        <article><Smartphone/><span>Provider connection</span><b className="pending">Pending</b></article>
      </div>
      <section id="requests" className="request-panel">
        <div className="request-heading"><ClipboardList/><div><h2>Recent recharge requests</h2><p>Latest 50 requests</p></div></div>
        {loadError ? <p className="error">{loadError}</p> : requests.length === 0 ? <p className="muted">No recharge requests have been recorded yet.</p> :
          <div className="table-scroll"><table className="request-table">
            <thead><tr><th>Mobile</th><th>Operator</th><th>Amount</th><th>Status</th><th>Created</th></tr></thead>
            <tbody>{requests.map(item => <tr key={item.id}>
              <td>{item.mobile}</td><td>{item.operator}</td><td>₹{item.amount}</td>
              <td><span className="status-pill">{item.status}</span></td>
              <td>{new Date(item.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}</td>
            </tr>)}</tbody>
          </table></div>}
      </section>
      <div className="notice"><ShieldCheck/><div><b>Production checklist</b><p>Admin list uses a server-only Supabase service role key after checking the signed-in admin email. Keep that key secret. Recharge API onboarding and provider transaction adapter are still required before live transactions.</p></div></div>
    </section>
  </main>;
}
