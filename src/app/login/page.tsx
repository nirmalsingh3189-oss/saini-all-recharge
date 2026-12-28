"use client";
import { FormEvent, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email,setEmail] = useState(""); const [password,setPassword] = useState("");
  const [message,setMessage] = useState(""); const [busy,setBusy] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setMessage("");
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      window.location.href = "/admin";
    } catch (err) { setMessage(err instanceof Error ? err.message : "Login failed."); }
    finally { setBusy(false); }
  }
  return <main className="auth-wrap"><form className="auth-card" onSubmit={submit}><Link className="brand" href="/"><span className="brand-mark">S</span><span>SAINI <b>ALL RECHARGE</b></span></Link><h1>Admin sign in</h1><p>Authorized team members only.</p><label>Email<input type="email" required autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)}/></label><label>Password<input type="password" required autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)}/></label><button className="primary full" disabled={busy}>{busy ? "Signing in…" : "Sign in securely"}</button>{message && <p className="error" role="alert">{message}</p>}<small>Admin accounts must be created in Supabase and listed in ADMIN_EMAILS.</small></form></main>;
}