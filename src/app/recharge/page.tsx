"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function RechargePage() {
  const [mobile, setMobile] = useState("");
  const [operator, setOperator] = useState("Jio");
  const [amount, setAmount] = useState("199");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setBusy(true);
    try {
      const response = await fetch("/api/recharge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, operator, amount: Number(amount) })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Request could not be submitted.");
      setMessage(data.message || "Request received.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  return <main className="auth-wrap">
    <section className="auth-card">
      <Link className="brand" href="/"><span className="brand-mark">S</span><span>SAINI <b>ALL RECHARGE</b></span></Link>
      <h1>Mobile Recharge</h1>
      <p>अपनी recharge details भरें। Live recharge अभी provider approval के बाद activate होगा।</p>
      <form onSubmit={submit}>
        <label>Mobile number
          <input inputMode="numeric" autoComplete="tel" maxLength={10} pattern="[6-9][0-9]{9}" required value={mobile} onChange={e => setMobile(e.target.value.replace(/\\D/g, "").slice(0, 10))} placeholder="10-digit mobile number" />
        </label>
        <label>Operator
          <select value={operator} onChange={e => setOperator(e.target.value)}>
            <option>Jio</option><option>Airtel</option><option>Vi</option><option>BSNL</option>
          </select>
        </label>
        <label>Amount (₹)
          <input type="number" min="10" max="10000" step="1" required value={amount} onChange={e => setAmount(e.target.value)} />
        </label>
        <button className="primary full" disabled={busy}>{busy ? "Please wait…" : "Continue"}</button>
      </form>
      {message && <p role="status" className="notice" style={{ marginTop: 18 }}>{message}</p>}
      <small>Submitting this form does not debit money. A live transaction is unavailable until an authorized recharge provider is integrated. Sign in is required to save a request.</small>
      <p style={{ marginTop: 20 }}><Link href="/">← Back to home</Link> · <Link href="/login">Partner login</Link></p>
    </section>
  </main>;
}