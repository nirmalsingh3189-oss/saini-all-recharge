import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { LogOut, ShieldCheck, Smartphone, ReceiptText, Users } from "lucide-react";

export default async function AdminPage() {
  const user = await requireAdmin();
  const supabase = await createClient();
  const { count } = await supabase.from("recharge_requests").select("*", { count: "exact", head: true });
  return <main className="admin-shell"><aside className="sidebar"><Link className="brand" href="/"><span className="brand-mark">S</span><span>SAINI <b>ADMIN</b></span></Link><p className="side-label">WORKSPACE</p><a className="side-active" href="/admin">Overview</a><a href="/admin">Recharge requests</a><a href="/admin">Customers</a><a href="/">View website</a></aside><section className="admin-main"><header className="admin-top"><div><span className="eyebrow">ADMIN CONSOLE</span><h1>Welcome back</h1></div><form action="/auth/signout" method="post"><button className="secondary"><LogOut size={16}/> Sign out</button></form></header><p className="muted">Signed in as {user.email}</p><div className="admin-cards"><article><ReceiptText/><span>Recharge requests</span><b>{count ?? 0}</b></article><article><Users/><span>Customer accounts</span><b>—</b></article><article><Smartphone/><span>Provider connection</span><b className="pending">Pending</b></article></div><div className="notice"><ShieldCheck/><div><b>Production checklist</b><p>Connect Supabase, create approved admin accounts, configure Row Level Security, and complete recharge API partner onboarding before accepting live payments or transactions.</p></div></div></section></main>;
}