import Link from "next/link";
import { Smartphone, Tv, Wallet, ShieldCheck, Languages, Headphones } from "lucide-react";

const services = [
  { icon: Smartphone, title: "Mobile Recharge", sub: "Prepaid & postpaid" },
  { icon: Tv, title: "DTH Recharge", sub: "All major operators" },
  { icon: Wallet, title: "Bill Payments", sub: "Coming with approved partner" }
];
export default function Home() {
  return <main>
    <header className="topbar"><Link className="brand" href="/"><span className="brand-mark">S</span><span>SAINI <b>ALL RECHARGE</b></span></Link><nav><a href="#services">Services</a><a href="#about">About</a><Link className="nav-login" href="/login">Partner / Admin Login</Link></nav></header>
    <section className="hero"><div className="hero-copy"><span className="eyebrow">SIMPLE • SECURE • DIGITAL</span><h1>Recharge & digital services, <em>made simple.</em></h1><p>एक ही जगह पर मोबाइल रिचार्ज और डिजिटल सेवाओं का आसान अनुभव। Hindi और English दोनों में।</p><div className="hero-actions"><Link className="primary" href="/recharge">Start Recharge</Link><a className="secondary" href="#services">Explore Services</a><a className="secondary" href="tel:7973136201">Contact Us</a></div><div className="trust"><ShieldCheck size={18}/> Secure platform foundation</div></div><div className="hero-panel"><div className="panel-head"><span>SAINI WALLET</span><span className="live-dot">●</span></div><div className="panel-balance">Welcome</div><p className="muted">Your digital services dashboard</p><div className="panel-line"/><div className="panel-stats"><div><b>24/7</b><small>Online access</small></div><div><b>2</b><small>Languages</small></div></div><div className="panel-note">Recharge transactions activate after provider onboarding.</div></div></section>
    <section id="services" className="section"><div className="section-title"><span className="eyebrow">OUR SERVICES</span><h2>Everything in one place</h2><p>Choose a service to get started. Live transaction services are enabled only after authorized API setup.</p></div><div className="service-grid">{services.map(({icon: Icon,title,sub})=><article className="service-card" key={title}><div className="service-icon"><Icon size={24}/></div><h3>{title}</h3><p>{sub}</p><span className="service-arrow">→</span></article>)}</div></section>
    <section id="about" className="features"><div><span className="eyebrow">BUILT FOR TRUST</span><h2>A secure foundation for your business</h2><p>Responsive website, installable Android PWA, and an access-controlled admin workspace.</p></div><div className="feature-list"><div><ShieldCheck/><span><b>Security first</b><small>Authenticated admin access and server-side validation.</small></span></div><div><Languages/><span><b>Hindi + English</b><small>Designed for bilingual customer journeys.</small></span></div><div><Headphones/><span><b>Business support</b><small>Call 7973136201 for assistance.</small></span></div></div></section>
    <footer><b>SAINI ALL RECHARGE</b><span>© {new Date().getFullYear()} All rights reserved.</span><a href="mailto:nirmalsingh3189@gmail.com">nirmalsingh3189@gmail.com</a></footer>
  </main>;
}