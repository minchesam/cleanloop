import React, { useState, useEffect, useRef } from "react";
import {
  Droplet, Shirt, Sparkles, Truck, Clock, Building2, MapPin, Phone,
  MessageCircle, Mail, Lock, User as UserIcon, Check, ChevronRight,
  Package, CreditCard, Menu, X, Star, RefreshCw, Facebook, Instagram,
  Twitter, Send, ChevronDown, Plus, ShieldCheck, Home as HomeIcon,
  CalendarClock, MapPinned, ArrowRight
} from "lucide-react";

/* ------------------------------------------------------------------
   DESIGN TOKENS
   Palette: fresh white base, soft trustworthy blue as primary,
   warm apricot as the sparing "warmth" accent, mint as the
   "freshly cleaned / done" accent.
   Display face: Sora (rounded-geometric, friendly but professional)
   Body face: Inter
   Utility/mono face: IBM Plex Mono — used for order codes & ticket
   numbers, echoing a real dry-cleaner's claim ticket.
------------------------------------------------------------------- */

const Tokens = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap');

    .cl-root {
      --bg: #FBFCFE;
      --surface: #EFF5FC;
      --surface-2: #E3EDF9;
      --ink: #142433;
      --ink-soft: #52697C;
      --ink-faint: #8DA0AF;
      --primary: #2C6FD6;
      --primary-deep: #123A6E;
      --primary-soft: #DCEAFC;
      --accent-warm: #EFA25B;
      --accent-warm-soft: #FBEADA;
      --accent-mint: #35B695;
      --accent-mint-soft: #DAF3EC;
      --line: #D8E4F0;
      --white: #FFFFFF;
      font-family: 'Inter', sans-serif;
      background: var(--bg);
      color: var(--ink);
    }
    .cl-root .font-display { font-family: 'Sora', sans-serif; }
    .cl-root .font-mono { font-family: 'IBM Plex Mono', monospace; }

    .cl-btn-primary {
      background: var(--primary);
      color: #fff;
      transition: all .18s ease;
      box-shadow: 0 6px 16px -6px rgba(44,111,214,0.45);
    }
    .cl-btn-primary:hover { background: var(--primary-deep); transform: translateY(-1px); }

    .cl-btn-ghost {
      background: transparent;
      color: var(--primary-deep);
      border: 1.5px solid var(--line);
      transition: all .18s ease;
    }
    .cl-btn-ghost:hover { border-color: var(--primary); background: var(--primary-soft); }

    .cl-btn-warm {
      background: var(--accent-warm);
      color: #fff;
      transition: all .18s ease;
    }
    .cl-btn-warm:hover { filter: brightness(0.94); transform: translateY(-1px); }

    .cl-card {
      background: var(--white);
      border: 1px solid var(--line);
    }

    .cl-navlink {
      color: var(--ink-soft);
      position: relative;
      transition: color .15s ease;
    }
    .cl-navlink:hover { color: var(--primary-deep); }
    .cl-navlink.active { color: var(--primary-deep); }
    .cl-navlink.active::after {
      content: '';
      position: absolute;
      left: 0; right: 0; bottom: -8px;
      height: 2px;
      background: var(--accent-warm);
      border-radius: 2px;
    }

    /* Signature element: claim-tag / laundry ticket motif.
       A punched hole near the top + dashed tear line, used for
       order-status & pricing cards throughout the site. */
    .cl-tag {
      position: relative;
      background: var(--white);
      border: 1.5px dashed var(--line);
      border-radius: 14px;
    }
    .cl-tag::before {
      content: '';
      position: absolute;
      top: 18px; left: 50%;
      transform: translateX(-50%);
      width: 14px; height: 14px;
      border-radius: 50%;
      background: var(--bg);
      border: 1.5px dashed var(--line);
    }
    .cl-tag-left::before {
      left: 22px;
      transform: none;
    }

    .cl-scrollbar-hide::-webkit-scrollbar { display: none; }

    @keyframes cl-cycle {
      0%, 22% { opacity: 1; transform: translateY(0); }
      27%, 100% { opacity: 0; transform: translateY(-6px); }
    }
    .cl-status-step { animation: cl-cycle 8s infinite; }
    .cl-status-step:nth-child(2) { animation-delay: 2s; }
    .cl-status-step:nth-child(3) { animation-delay: 4s; }
    .cl-status-step:nth-child(4) { animation-delay: 6s; }

    @media (prefers-reduced-motion: reduce) {
      .cl-status-step { animation: none; opacity: 1; }
    }

    .cl-input {
      background: var(--white);
      border: 1.5px solid var(--line);
      color: var(--ink);
    }
    .cl-input:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px var(--primary-soft); }
    .cl-input::placeholder { color: var(--ink-faint); }

    a, button { font-family: inherit; }
    button:focus-visible, a:focus-visible, input:focus-visible {
      outline: 2px solid var(--primary);
      outline-offset: 2px;
    }
  `}</style>
);

/* ------------------------------------------------------------------
   SHARED BITS
------------------------------------------------------------------- */

const Logo = ({ onClick }) => (
  <button onClick={onClick} className="flex items-center gap-2 shrink-0">
    <span
      className="flex items-center justify-center rounded-xl"
      style={{ width: 36, height: 36, background: "var(--primary-soft)" }}
    >
      <RefreshCw size={18} strokeWidth={2.5} style={{ color: "var(--primary)" }} />
    </span>
    <span className="font-display font-bold text-lg tracking-tight" style={{ color: "var(--ink)" }}>
      Clean<span style={{ color: "var(--primary)" }}>Loop</span>
    </span>
  </button>
);

const NAV_ITEMS = [
  { key: "home", label: "Home" },
  { key: "services", label: "Services" },
  { key: "locations", label: "Locations" },
  { key: "about", label: "About" },
  { key: "contact", label: "Contact Us" },
];

const Header = ({ page, go }) => {
  const [open, setOpen] = useState(false);
  return (
    <header
      className="sticky top-0 z-40 w-full"
      style={{ background: "rgba(251,252,254,0.92)", backdropFilter: "blur(8px)", borderBottom: "1px solid var(--line)" }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-5 md:px-8 h-16">
        <Logo onClick={() => go("home")} />

        <nav className="hidden lg:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => go(item.key)}
              className={`cl-navlink font-medium text-[15px] ${page === item.key ? "active" : ""}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <button onClick={() => go("login")} className="px-4 py-2 rounded-full text-sm font-semibold cl-btn-ghost">
            Log In / Sign Up
          </button>
          <button onClick={() => go("services")} className="px-5 py-2 rounded-full text-sm font-semibold cl-btn-primary">
            Book a Wash
          </button>
        </div>

        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden px-5 pb-5 flex flex-col gap-1" style={{ borderTop: "1px solid var(--line)" }}>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => { go(item.key); setOpen(false); }}
              className="text-left py-2.5 font-medium"
              style={{ color: page === item.key ? "var(--primary-deep)" : "var(--ink-soft)" }}
            >
              {item.label}
            </button>
          ))}
          <div className="flex gap-3 mt-3">
            <button onClick={() => { go("login"); setOpen(false); }} className="flex-1 px-4 py-2.5 rounded-full text-sm font-semibold cl-btn-ghost">
              Log In
            </button>
            <button onClick={() => { go("services"); setOpen(false); }} className="flex-1 px-4 py-2.5 rounded-full text-sm font-semibold cl-btn-primary">
              Book a Wash
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

const Footer = ({ go }) => (
  <footer style={{ background: "var(--primary-deep)", color: "#CFE0F5" }}>
    <div className="max-w-6xl mx-auto px-5 md:px-8 py-14 grid grid-cols-2 md:grid-cols-5 gap-8">
      <div className="col-span-2">
        <div className="flex items-center gap-2 mb-3">
          <span className="flex items-center justify-center rounded-xl" style={{ width: 32, height: 32, background: "rgba(255,255,255,0.12)" }}>
            <RefreshCw size={16} style={{ color: "#fff" }} />
          </span>
          <span className="font-display font-bold text-lg text-white">CleanLoop</span>
        </div>
        <p className="text-sm max-w-xs" style={{ color: "#AFC7E3" }}>
          Pickup, wash, press, and delivery — handled with care, tracked in real time, and back on your shelf in a day or two.
        </p>
        <div className="flex gap-3 mt-5">
          {[Facebook, Instagram, Twitter].map((Icon, i) => (
            <a key={i} href="#" className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.1)" }}>
              <Icon size={16} color="#fff" />
            </a>
          ))}
        </div>
      </div>

      <div>
        <p className="font-semibold text-white mb-3 text-sm">Quick Links</p>
        <ul className="space-y-2 text-sm">
          {["home", "services", "locations", "about"].map((k) => (
            <li key={k}>
              <button onClick={() => go(k)} className="hover:text-white capitalize" style={{ color: "#AFC7E3" }}>
                {k}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="font-semibold text-white mb-3 text-sm">Legal</p>
        <ul className="space-y-2 text-sm" style={{ color: "#AFC7E3" }}>
          <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
          <li><a href="#" className="hover:text-white">Terms of Service</a></li>
          <li><a href="#" className="hover:text-white">Refund Policy</a></li>
        </ul>
      </div>

      <div>
        <p className="font-semibold text-white mb-3 text-sm">Stay Fresh</p>
        <p className="text-sm mb-3" style={{ color: "#AFC7E3" }}>Offers &amp; care tips, once a month.</p>
        <div className="flex rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
          <input placeholder="Email address" className="flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-[#8CAAD1] outline-none" />
          <button className="px-3 flex items-center justify-center" style={{ background: "var(--accent-warm)" }}>
            <Send size={15} color="#fff" />
          </button>
        </div>
      </div>
    </div>
    <div className="border-t px-5 md:px-8 py-5 text-xs flex flex-col sm:flex-row justify-between gap-2" style={{ borderColor: "rgba(255,255,255,0.12)", color: "#8CAAD1" }}>
      <span>© 2026 CleanLoop Laundry Co. All rights reserved.</span>
      <span>Made for fresher mornings, every day of the week.</span>
    </div>
  </footer>
);

const SectionEyebrow = ({ children }) => (
  <div className="flex items-center gap-2 mb-3">
    <span style={{ width: 20, height: 2, background: "var(--accent-warm)", borderRadius: 2 }} />
    <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: "var(--primary)" }}>
      {children}
    </span>
  </div>
);

/* ------------------------------------------------------------------
   HOME PAGE
------------------------------------------------------------------- */

const StatusTag = () => {
  const steps = [
    { label: "Picked Up", icon: Package, code: "TCK-2291" },
    { label: "In Washing", icon: Droplet, code: "TCK-2291" },
    { label: "Pressing", icon: Sparkles, code: "TCK-2291" },
    { label: "Out for Delivery", icon: Truck, code: "TCK-2291" },
  ];
  return (
    <div className="relative w-full max-w-sm mx-auto">
      <div className="cl-tag shadow-xl p-6 pt-9" style={{ boxShadow: "0 30px 60px -20px rgba(20,55,90,0.25)" }}>
        <div className="flex items-center justify-between mb-5">
          <span className="font-mono text-xs font-semibold" style={{ color: "var(--ink-faint)" }}>#TCK-2291</span>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full" style={{ background: "var(--accent-mint-soft)", color: "var(--accent-mint)" }}>
            LIVE
          </span>
        </div>
        <div className="relative h-40">
          {steps.map((s, i) => (
            <div key={i} className="cl-status-step absolute inset-x-0 flex items-center gap-4">
              <span className="w-12 h-12 rounded-full flex items-center justify-center shrink-0" style={{ background: "var(--primary-soft)" }}>
                <s.icon size={20} style={{ color: "var(--primary)" }} />
              </span>
              <div>
                <p className="font-display font-semibold" style={{ color: "var(--ink)" }}>{s.label}</p>
                <p className="text-xs" style={{ color: "var(--ink-faint)" }}>2 shirts · 1 bedding set</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 flex items-center justify-between" style={{ borderTop: "1px dashed var(--line)" }}>
          <span className="text-xs" style={{ color: "var(--ink-faint)" }}>Estimated delivery</span>
          <span className="text-sm font-semibold" style={{ color: "var(--ink)" }}>Tomorrow, 6:00 PM</span>
        </div>
      </div>
    </div>
  );
};

const HomePage = ({ go }) => {
  const steps = [
    { n: "01", title: "Schedule a Pickup", desc: "Pick a time that works — book online in under a minute.", icon: CalendarClock },
    { n: "02", title: "We Wash & Fold", desc: "Sorted, treated, and cleaned by trained laundry pros.", icon: Droplet },
    { n: "03", title: "Doorstep Delivery", desc: "Fresh, folded, and back at your door on schedule.", icon: Truck },
  ];

  const services = [
    { icon: Shirt, title: "Wash & Fold", price: "From $1.80/lb" },
    { icon: Sparkles, title: "Dry Cleaning", price: "From $6.50/item" },
    { icon: Clock, title: "Express 24-Hour", price: "From $9.00/item" },
  ];

  return (
    <>
      {/* HERO */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 pt-14 md:pt-20 pb-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <SectionEyebrow>Pickup · Wash · Deliver</SectionEyebrow>
          <h1 className="font-display font-bold leading-[1.08] text-4xl md:text-5xl" style={{ color: "var(--ink)" }}>
            Fresh, clean laundry <span style={{ color: "var(--primary)" }}>delivered</span> to your doorstep.
          </h1>
          <p className="mt-5 text-lg max-w-md" style={{ color: "var(--ink-soft)" }}>
            Book a pickup in a minute, track every step in real time, and get freshly washed, folded, or pressed clothes back — usually within 24–48 hours.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <button onClick={() => go("services")} className="px-6 py-3.5 rounded-full font-semibold cl-btn-primary flex items-center gap-2">
              Schedule a Pickup <ArrowRight size={17} />
            </button>
            <button onClick={() => go("services")} className="px-6 py-3.5 rounded-full font-semibold cl-btn-ghost">
              See Pricing
            </button>
          </div>
          <div className="flex items-center gap-6 mt-9">
            <div className="flex items-center gap-1.5">
              <Star size={16} fill="var(--accent-warm)" style={{ color: "var(--accent-warm)" }} />
              <span className="text-sm font-semibold">4.9/5</span>
              <span className="text-sm" style={{ color: "var(--ink-faint)" }}>(12,400+ orders)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck size={16} style={{ color: "var(--accent-mint)" }} />
              <span className="text-sm" style={{ color: "var(--ink-faint)" }}>Satisfaction guaranteed</span>
            </div>
          </div>
        </div>
        <StatusTag />
      </section>

      {/* TRUST STRIP */}
      <section style={{ background: "var(--surface)", borderTop: "1px solid var(--line)", borderBottom: "1px solid var(--line)" }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-6 flex flex-wrap justify-around gap-6 text-center">
          {[
            ["180k+", "Orders delivered"],
            ["24", "Cities served"],
            ["< 2%", "Reported damage rate"],
            ["24 hr", "Express turnaround"],
          ].map(([n, l]) => (
            <div key={l}>
              <p className="font-display font-bold text-2xl" style={{ color: "var(--primary-deep)" }}>{n}</p>
              <p className="text-xs" style={{ color: "var(--ink-soft)" }}>{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3-STEP PROCESS */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-20">
        <div className="text-center max-w-xl mx-auto mb-14">
          <SectionEyebrow>How it works</SectionEyebrow>
          <h2 className="font-display font-bold text-3xl" style={{ color: "var(--ink)" }}>Three steps to fresher laundry</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((s, i) => (
            <div key={i} className="cl-card rounded-2xl p-7 relative">
              <span className="font-mono text-xs font-semibold absolute top-6 right-7" style={{ color: "var(--ink-faint)" }}>{s.n}</span>
              <span className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: "var(--primary-soft)" }}>
                <s.icon size={22} style={{ color: "var(--primary)" }} />
              </span>
              <h3 className="font-display font-semibold text-lg mb-1.5">{s.title}</h3>
              <p className="text-sm" style={{ color: "var(--ink-soft)" }}>{s.desc}</p>
              {i < steps.length - 1 && (
                <ChevronRight size={18} className="hidden md:block absolute -right-9 top-1/2 -translate-y-1/2" style={{ color: "var(--line)" }} />
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES TEASER */}
      <section style={{ background: "var(--surface)" }}>
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-20">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <SectionEyebrow>Services</SectionEyebrow>
              <h2 className="font-display font-bold text-3xl">Whatever the load, we've got it</h2>
            </div>
            <button onClick={() => go("services")} className="text-sm font-semibold flex items-center gap-1" style={{ color: "var(--primary-deep)" }}>
              View all services <ChevronRight size={16} />
            </button>
          </div>
          <div className="grid sm:grid-cols-3 gap-5">
            {services.map((s, i) => (
              <div key={i} className="cl-card rounded-2xl p-6">
                <span className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: "var(--accent-warm-soft)" }}>
                  <s.icon size={20} style={{ color: "var(--accent-warm)" }} />
                </span>
                <h3 className="font-display font-semibold mb-1">{s.title}</h3>
                <p className="text-sm" style={{ color: "var(--ink-soft)" }}>{s.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-20">
        <div className="rounded-3xl px-8 py-14 text-center" style={{ background: "var(--primary-deep)" }}>
          <h2 className="font-display font-bold text-3xl text-white max-w-lg mx-auto">Your first pickup is free of hassle — and free of charge on us.</h2>
          <p className="mt-3 text-sm" style={{ color: "#AFC7E3" }}>New customers get 20% off their first order.</p>
          <button onClick={() => go("services")} className="mt-7 px-7 py-3.5 rounded-full font-semibold cl-btn-warm">
            Book a Wash Now
          </button>
        </div>
      </section>
    </>
  );
};

/* ------------------------------------------------------------------
   LOGIN / SIGN UP PAGE
------------------------------------------------------------------- */

const LoginPage = ({ go }) => {
  const [mode, setMode] = useState("login");
  const [showReset, setShowReset] = useState(false);

  return (
    <section className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-20 grid lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden cl-card">
      <div className="hidden lg:flex flex-col justify-between p-12" style={{ background: "var(--primary-deep)" }}>
        <div className="flex items-center gap-2">
          <span className="flex items-center justify-center rounded-xl" style={{ width: 32, height: 32, background: "rgba(255,255,255,0.12)" }}>
            <RefreshCw size={16} color="#fff" />
          </span>
          <span className="font-display font-bold text-lg text-white">CleanLoop</span>
        </div>
        <div>
          <StatusTag />
        </div>
        <p className="text-sm" style={{ color: "#AFC7E3" }}>
          "Track every load in real time — I always know exactly when my laundry's coming home."
        </p>
      </div>

      <div className="p-8 md:p-12">
        {!showReset ? (
          <>
            <div className="flex gap-1 p-1 rounded-full mb-8 w-fit" style={{ background: "var(--surface)" }}>
              {["login", "signup"].map((m) => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className="px-5 py-2 rounded-full text-sm font-semibold transition"
                  style={mode === m ? { background: "var(--white)", color: "var(--primary-deep)", boxShadow: "0 2px 6px rgba(0,0,0,0.06)" } : { color: "var(--ink-faint)" }}
                >
                  {m === "login" ? "Log In" : "Sign Up"}
                </button>
              ))}
            </div>

            <h1 className="font-display font-bold text-2xl mb-1">
              {mode === "login" ? "Welcome back" : "Create your account"}
            </h1>
            <p className="text-sm mb-7" style={{ color: "var(--ink-soft)" }}>
              {mode === "login" ? "Log in to track orders and manage pickups." : "Join CleanLoop for effortless laundry days."}
            </p>

            <div className="flex gap-3 mb-6">
              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl cl-btn-ghost text-sm font-medium">
                <svg width="16" height="16" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.63h6.48a5.54 5.54 0 0 1-2.4 3.63v3h3.87c2.27-2.09 3.57-5.17 3.57-8.81z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.07 7.93-2.92l-3.87-3c-1.08.72-2.46 1.15-4.06 1.15-3.13 0-5.78-2.11-6.72-4.95H1.29v3.1A12 12 0 0 0 12 24z"/><path fill="#FBBC05" d="M5.28 14.28A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.28v-3.1H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.99-3.1z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.94 1.19 15.24 0 12 0 7.31 0 3.26 2.69 1.29 6.62l3.99 3.1c.94-2.84 3.59-4.97 6.72-4.97z"/></svg>
                Google
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl cl-btn-ghost text-sm font-medium">
                <svg width="15" height="15" viewBox="0 0 384 512" fill="currentColor" style={{ color: "var(--ink)" }}><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27-32.2 24.6-61.5 23.8-72-23.9 1.4-51.6 16.5-67.1 34.9-17.1 19.4-27.2 43.5-25 70.4 25.4 2 48.6-11 68.3-33.3z"/></svg>
                Apple
              </button>
            </div>
            <div className="flex items-center gap-3 mb-6">
              <span className="flex-1 h-px" style={{ background: "var(--line)" }} />
              <span className="text-xs" style={{ color: "var(--ink-faint)" }}>or continue with email</span>
              <span className="flex-1 h-px" style={{ background: "var(--line)" }} />
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              {mode === "signup" && (
                <div className="relative">
                  <UserIcon size={17} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--ink-faint)" }} />
                  <input placeholder="Full name" className="cl-input w-full rounded-xl pl-11 pr-4 py-3 text-sm" />
                </div>
              )}
              <div className="relative">
                <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--ink-faint)" }} />
                <input type="email" placeholder="Email address" className="cl-input w-full rounded-xl pl-11 pr-4 py-3 text-sm" />
              </div>
              <div className="relative">
                <Lock size={17} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--ink-faint)" }} />
                <input type="password" placeholder="Password" className="cl-input w-full rounded-xl pl-11 pr-4 py-3 text-sm" />
              </div>

              {mode === "login" && (
                <div className="flex justify-end">
                  <button type="button" onClick={() => setShowReset(true)} className="text-xs font-semibold" style={{ color: "var(--primary)" }}>
                    Forgot password?
                  </button>
                </div>
              )}

              <button onClick={() => go("dashboard")} className="w-full py-3.5 rounded-xl font-semibold cl-btn-primary mt-2">
                {mode === "login" ? "Log In" : "Create Account"}
              </button>
            </form>

            <p className="text-xs text-center mt-6" style={{ color: "var(--ink-faint)" }}>
              By continuing you agree to CleanLoop's Terms of Service and Privacy Policy.
            </p>
          </>
        ) : (
          <div className="max-w-sm">
            <button onClick={() => setShowReset(false)} className="text-xs font-semibold mb-6" style={{ color: "var(--primary)" }}>
              ← Back to log in
            </button>
            <h1 className="font-display font-bold text-2xl mb-1">Reset your password</h1>
            <p className="text-sm mb-7" style={{ color: "var(--ink-soft)" }}>
              Enter the email on your account and we'll send a secure reset link.
            </p>
            <div className="relative mb-5">
              <Mail size={17} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "var(--ink-faint)" }} />
              <input type="email" placeholder="Email address" className="cl-input w-full rounded-xl pl-11 pr-4 py-3 text-sm" />
            </div>
            <button className="w-full py-3.5 rounded-xl font-semibold cl-btn-primary">Send Reset Link</button>
          </div>
        )}
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------
   SERVICES PAGE
------------------------------------------------------------------- */

const SERVICE_LIST = [
  {
    icon: Shirt, title: "Wash & Fold", price: "$1.80", unit: "/ lb", tagline: "Everyday laundry, sorted, cleaned and neatly folded.",
    features: ["Separated by color & fabric", "Eco-friendly detergent", "48-hour turnaround"],
  },
  {
    icon: Sparkles, title: "Dry Cleaning", price: "$6.50", unit: "/ item", tagline: "Delicate and formal wear, professionally dry cleaned.",
    features: ["Stain treatment included", "Suits, dresses & silks", "48-hour turnaround"],
  },
  {
    icon: RefreshCw, title: "Ironing & Pressing", price: "$3.20", unit: "/ item", tagline: "Crisp, wrinkle-free finishing for shirts and linens.",
    features: ["Hand-finished pressing", "Hung or folded on request", "24-hour turnaround"],
  },
  {
    icon: Clock, title: "Express 24-Hour", price: "$9.00", unit: "/ item", tagline: "Need it fast? Same-day pickup, next-day delivery.",
    features: ["Priority queue", "Any garment type", "Delivered within 24 hrs"],
  },
  {
    icon: Building2, title: "Commercial & Bulk", price: "Custom", unit: "quote", tagline: "Ongoing laundry for hotels, gyms, and offices.",
    features: ["Volume pricing", "Scheduled recurring pickup", "Dedicated account manager"],
  },
];

const ServicesPage = ({ go }) => (
  <section className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-20">
    <div className="text-center max-w-xl mx-auto mb-14">
      <SectionEyebrow>Pricing & Services</SectionEyebrow>
      <h1 className="font-display font-bold text-4xl mb-3">Simple pricing, honest care</h1>
      <p style={{ color: "var(--ink-soft)" }}>Pick a service, set your schedule, and we'll handle the rest — pricing is per pound or per item, with no hidden fees.</p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {SERVICE_LIST.map((s, i) => (
        <div key={i} className="cl-tag cl-tag-left p-7 pt-9 flex flex-col">
          <span className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ background: "var(--primary-soft)" }}>
            <s.icon size={22} style={{ color: "var(--primary)" }} />
          </span>
          <h3 className="font-display font-semibold text-xl mb-1.5">{s.title}</h3>
          <p className="text-sm mb-5" style={{ color: "var(--ink-soft)" }}>{s.tagline}</p>

          <div className="flex items-baseline gap-1 mb-5">
            <span className="font-display font-bold text-3xl" style={{ color: "var(--primary-deep)" }}>{s.price}</span>
            <span className="text-sm" style={{ color: "var(--ink-faint)" }}>{s.unit}</span>
          </div>

          <ul className="space-y-2.5 mb-7 flex-1">
            {s.features.map((f, j) => (
              <li key={j} className="flex items-start gap-2 text-sm" style={{ color: "var(--ink-soft)" }}>
                <Check size={15} className="mt-0.5 shrink-0" style={{ color: "var(--accent-mint)" }} />
                {f}
              </li>
            ))}
          </ul>

          <button onClick={() => go("login")} className="w-full py-3 rounded-xl font-semibold text-sm cl-btn-primary">
            Book This Service
          </button>
        </div>
      ))}

      <div className="rounded-2xl p-7 flex flex-col justify-center items-start" style={{ background: "var(--surface)" }}>
        <SectionEyebrow>Not sure what you need?</SectionEyebrow>
        <h3 className="font-display font-semibold text-xl mb-2">Talk to our team</h3>
        <p className="text-sm mb-5" style={{ color: "var(--ink-soft)" }}>We'll help you pick the right plan for your household or business.</p>
        <button onClick={() => go("contact")} className="px-5 py-2.5 rounded-full font-semibold text-sm cl-btn-ghost">
          Contact Us
        </button>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------
   DASHBOARD PAGE
------------------------------------------------------------------- */

const STATUS_STEPS = ["Picked Up", "In Washing", "Out for Delivery", "Delivered"];

const DashboardPage = () => {
  const [tab, setTab] = useState("current");
  const currentStatusIndex = 1;

  const history = [
    { id: "TCK-2288", date: "Jul 18, 2026", service: "Wash & Fold", total: "$24.60", status: "Delivered" },
    { id: "TCK-2276", date: "Jul 10, 2026", service: "Dry Cleaning", total: "$38.00", status: "Delivered" },
    { id: "TCK-2260", date: "Jul 2, 2026", service: "Express 24-Hour", total: "$54.00", status: "Delivered" },
  ];

  const addresses = [
    { label: "Home", detail: "42 Cinnamon Gardens Rd, Colombo 07" },
    { label: "Office", detail: "Level 4, Orion Tower, Colombo 03" },
  ];

  const payments = [
    { label: "Visa •••• 4432", detail: "Expires 08/28" },
    { label: "Mastercard •••• 1187", detail: "Expires 03/27" },
  ];

  return (
    <section className="max-w-6xl mx-auto px-5 md:px-8 py-14">
      <div className="flex items-center justify-between mb-10 flex-wrap gap-4">
        <div>
          <p className="text-sm" style={{ color: "var(--ink-soft)" }}>Welcome back,</p>
          <h1 className="font-display font-bold text-3xl">Nadeesha Perera</h1>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-full" style={{ background: "var(--accent-mint-soft)" }}>
          <ShieldCheck size={16} style={{ color: "var(--accent-mint)" }} />
          <span className="text-sm font-semibold" style={{ color: "var(--accent-mint)" }}>Member since 2024</span>
        </div>
      </div>

      <div className="flex gap-1 p-1 rounded-full mb-8 w-fit overflow-x-auto cl-scrollbar-hide" style={{ background: "var(--surface)" }}>
        {[
          { k: "current", l: "Current Order" },
          { k: "history", l: "Order History" },
          { k: "addresses", l: "Addresses" },
          { k: "payments", l: "Payment Methods" },
        ].map((t) => (
          <button
            key={t.k}
            onClick={() => setTab(t.k)}
            className="px-5 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition"
            style={tab === t.k ? { background: "var(--white)", color: "var(--primary-deep)", boxShadow: "0 2px 6px rgba(0,0,0,0.06)" } : { color: "var(--ink-faint)" }}
          >
            {t.l}
          </button>
        ))}
      </div>

      {tab === "current" && (
        <div className="cl-card rounded-2xl p-8">
          <div className="flex items-center justify-between mb-8 flex-wrap gap-3">
            <div>
              <span className="font-mono text-xs font-semibold" style={{ color: "var(--ink-faint)" }}>#TCK-2291</span>
              <h3 className="font-display font-semibold text-xl mt-1">Wash & Fold · 2 shirts, 1 bedding set</h3>
            </div>
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full" style={{ background: "var(--primary-soft)", color: "var(--primary-deep)" }}>
              Arriving tomorrow, 6:00 PM
            </span>
          </div>

          <div className="flex items-center justify-between relative mb-2">
            <div className="absolute top-5 left-5 right-5 h-0.5" style={{ background: "var(--line)" }} />
            <div
              className="absolute top-5 left-5 h-0.5 transition-all"
              style={{ background: "var(--primary)", width: `${(currentStatusIndex / (STATUS_STEPS.length - 1)) * 88}%` }}
            />
            {STATUS_STEPS.map((label, i) => (
              <div key={label} className="relative z-10 flex flex-col items-center gap-2 flex-1">
                <span
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold border-2"
                  style={
                    i <= currentStatusIndex
                      ? { background: "var(--primary)", borderColor: "var(--primary)", color: "#fff" }
                      : { background: "var(--white)", borderColor: "var(--line)", color: "var(--ink-faint)" }
                  }
                >
                  {i < currentStatusIndex ? <Check size={16} /> : i + 1}
                </span>
                <span className="text-xs text-center font-medium max-w-[80px]" style={{ color: i <= currentStatusIndex ? "var(--ink)" : "var(--ink-faint)" }}>
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "history" && (
        <div className="cl-card rounded-2xl overflow-hidden">
          <div className="grid grid-cols-4 px-6 py-3 text-xs font-semibold uppercase tracking-wide" style={{ background: "var(--surface)", color: "var(--ink-faint)" }}>
            <span>Order</span><span>Service</span><span>Total</span><span>Status</span>
          </div>
          {history.map((h) => (
            <div key={h.id} className="grid grid-cols-4 px-6 py-4 text-sm items-center" style={{ borderTop: "1px solid var(--line)" }}>
              <div>
                <p className="font-mono font-semibold text-xs">{h.id}</p>
                <p style={{ color: "var(--ink-faint)" }} className="text-xs">{h.date}</p>
              </div>
              <span>{h.service}</span>
              <span className="font-semibold">{h.total}</span>
              <span className="w-fit px-2.5 py-1 rounded-full text-xs font-semibold" style={{ background: "var(--accent-mint-soft)", color: "var(--accent-mint)" }}>
                {h.status}
              </span>
            </div>
          ))}
        </div>
      )}

      {tab === "addresses" && (
        <div className="grid sm:grid-cols-2 gap-5">
          {addresses.map((a, i) => (
            <div key={i} className="cl-card rounded-2xl p-6 flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--primary-soft)" }}>
                <MapPinned size={19} style={{ color: "var(--primary)" }} />
              </span>
              <div>
                <p className="font-display font-semibold">{a.label}</p>
                <p className="text-sm" style={{ color: "var(--ink-soft)" }}>{a.detail}</p>
              </div>
            </div>
          ))}
          <button className="cl-card rounded-2xl p-6 flex items-center justify-center gap-2 font-semibold text-sm" style={{ color: "var(--primary)", borderStyle: "dashed" }}>
            <Plus size={16} /> Add New Address
          </button>
        </div>
      )}

      {tab === "payments" && (
        <div className="grid sm:grid-cols-2 gap-5">
          {payments.map((p, i) => (
            <div key={i} className="cl-card rounded-2xl p-6 flex items-start gap-4">
              <span className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--accent-warm-soft)" }}>
                <CreditCard size={19} style={{ color: "var(--accent-warm)" }} />
              </span>
              <div>
                <p className="font-display font-semibold">{p.label}</p>
                <p className="text-sm" style={{ color: "var(--ink-soft)" }}>{p.detail}</p>
              </div>
            </div>
          ))}
          <button className="cl-card rounded-2xl p-6 flex items-center justify-center gap-2 font-semibold text-sm" style={{ color: "var(--primary)", borderStyle: "dashed" }}>
            <Plus size={16} /> Add Payment Method
          </button>
        </div>
      )}
    </section>
  );
};

/* ------------------------------------------------------------------
   LOCATIONS PAGE
------------------------------------------------------------------- */

const REGIONS = [
  { city: "Colombo", zones: "Colombo 1–15, Dehiwala, Mount Lavinia", hub: "Colombo Central Hub", eta: "Same-day pickup" },
  { city: "Kandy", zones: "Kandy City, Peradeniya, Katugastota", hub: "Kandy Hill Hub", eta: "Next-day pickup" },
  { city: "Galle", zones: "Galle Fort, Unawatuna, Karapitiya", hub: "Galle Coastal Hub", eta: "Next-day pickup" },
  { city: "Negombo", zones: "Negombo, Ja-Ela, Katunayake", hub: "Negombo North Hub", eta: "Same-day pickup" },
];

const LocationsPage = ({ go }) => (
  <section className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-20">
    <div className="text-center max-w-xl mx-auto mb-14">
      <SectionEyebrow>Coverage</SectionEyebrow>
      <h1 className="font-display font-bold text-4xl mb-3">Where CleanLoop operates</h1>
      <p style={{ color: "var(--ink-soft)" }}>Four hubs, growing every quarter. Don't see your area yet? Join the waitlist below.</p>
    </div>

    <div className="grid lg:grid-cols-5 gap-6 mb-14">
      {/* abstract map panel */}
      <div className="lg:col-span-3 rounded-3xl relative overflow-hidden min-h-[360px]" style={{ background: "var(--surface)" }}>
        <svg viewBox="0 0 400 360" className="w-full h-full absolute inset-0">
          <path d="M40 40 L120 30 L200 60 L260 40 L340 70 L360 140 L320 200 L340 280 L270 320 L190 300 L120 330 L50 290 L30 200 L60 120 Z"
            fill="var(--primary-soft)" stroke="var(--line)" strokeWidth="2" />
          {[
            [150, 130], [230, 90], [110, 230], [290, 190],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="7" fill="var(--primary)" />
              <circle cx={x} cy={y} r="13" fill="var(--primary)" opacity="0.25" />
            </g>
          ))}
        </svg>
        <div className="absolute bottom-5 left-5 right-5 flex items-center gap-2 px-4 py-3 rounded-xl" style={{ background: "var(--white)", border: "1px solid var(--line)" }}>
          <MapPin size={16} style={{ color: "var(--primary)" }} />
          <span className="text-sm font-medium">4 active hubs across the island — tap a region to see coverage</span>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-4">
        {REGIONS.map((r, i) => (
          <div key={i} className="cl-card rounded-2xl p-5 flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: "var(--primary-soft)" }}>
                <Building2 size={17} style={{ color: "var(--primary)" }} />
              </span>
              <div>
                <p className="font-display font-semibold">{r.city}</p>
                <p className="text-xs" style={{ color: "var(--ink-soft)" }}>{r.zones}</p>
              </div>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full whitespace-nowrap" style={{ background: "var(--accent-mint-soft)", color: "var(--accent-mint)" }}>
              {r.eta}
            </span>
          </div>
        ))}
      </div>
    </div>

    <div className="rounded-3xl px-8 py-10 text-center" style={{ background: "var(--primary-deep)" }}>
      <h2 className="font-display font-bold text-2xl text-white mb-2">Not in one of our zones yet?</h2>
      <p className="text-sm mb-6" style={{ color: "#AFC7E3" }}>Tell us your area and we'll notify you the moment we launch there.</p>
      <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <input placeholder="Your city or postcode" className="cl-input flex-1 rounded-full px-5 py-3 text-sm" />
        <button onClick={() => go("contact")} className="px-6 py-3 rounded-full font-semibold cl-btn-warm whitespace-nowrap">Join Waitlist</button>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------
   CONTACT PAGE
------------------------------------------------------------------- */

const ContactPage = () => (
  <section className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-20">
    <div className="text-center max-w-xl mx-auto mb-14">
      <SectionEyebrow>We're here to help</SectionEyebrow>
      <h1 className="font-display font-bold text-4xl mb-3">Get in touch</h1>
      <p style={{ color: "var(--ink-soft)" }}>Questions about an order, a service, or a partnership? Reach us however's easiest.</p>
    </div>

    <div className="grid lg:grid-cols-5 gap-8">
      <div className="lg:col-span-3 cl-card rounded-2xl p-8">
        <h3 className="font-display font-semibold text-xl mb-6">Send us a message</h3>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid sm:grid-cols-2 gap-4">
            <input placeholder="Full name" className="cl-input rounded-xl px-4 py-3 text-sm" />
            <input type="email" placeholder="Email address" className="cl-input rounded-xl px-4 py-3 text-sm" />
          </div>
          <textarea placeholder="How can we help?" rows={5} className="cl-input w-full rounded-xl px-4 py-3 text-sm resize-none" />
          <button className="px-7 py-3 rounded-full font-semibold cl-btn-primary">Send Message</button>
        </form>
      </div>

      <div className="lg:col-span-2 space-y-4">
        <div className="cl-card rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <Phone size={17} style={{ color: "var(--primary)" }} />
            <p className="font-display font-semibold">Call Support</p>
          </div>
          <p className="text-sm" style={{ color: "var(--ink-soft)" }}>+94 11 234 5678</p>
        </div>

        <button className="w-full cl-card rounded-2xl p-6 text-left flex items-center gap-3" style={{ background: "var(--accent-mint-soft)", borderColor: "transparent" }}>
          <MessageCircle size={19} style={{ color: "var(--accent-mint)" }} />
          <div>
            <p className="font-display font-semibold" style={{ color: "var(--accent-mint)" }}>Chat on WhatsApp</p>
            <p className="text-xs" style={{ color: "var(--ink-soft)" }}>Usually replies within minutes</p>
          </div>
        </button>

        <div className="cl-card rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <Clock size={17} style={{ color: "var(--primary)" }} />
            <p className="font-display font-semibold">Operating Hours</p>
          </div>
          <p className="text-sm" style={{ color: "var(--ink-soft)" }}>Mon – Sat: 7:00 AM – 9:00 PM</p>
          <p className="text-sm" style={{ color: "var(--ink-soft)" }}>Sunday: 8:00 AM – 6:00 PM</p>
        </div>

        <div className="cl-card rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-2">
            <MapPin size={17} style={{ color: "var(--primary)" }} />
            <p className="font-display font-semibold">Head Office</p>
          </div>
          <p className="text-sm" style={{ color: "var(--ink-soft)" }}>42 Cinnamon Gardens Rd, Colombo 07, Sri Lanka</p>
        </div>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------
   ABOUT PAGE (supporting nav item)
------------------------------------------------------------------- */

const AboutPage = ({ go }) => (
  <section className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-20">
    <div className="max-w-2xl mb-14">
      <SectionEyebrow>Our story</SectionEyebrow>
      <h1 className="font-display font-bold text-4xl mb-4">Laundry day, reimagined</h1>
      <p style={{ color: "var(--ink-soft)" }}>
        CleanLoop started with a simple frustration: laundry took up an entire weekend afternoon. We built a service that gives that time back — real people handling your clothes with care, real-time tracking so you're never left wondering, and a promise that's simple to keep: fresh clothes, back on schedule, every time.
      </p>
    </div>
    <div className="grid sm:grid-cols-3 gap-6">
      {[
        ["Care first", "Every garment is sorted and treated by hand before it ever touches a machine."],
        ["Real transparency", "Track pickup, wash, and delivery status the moment it changes — no guessing."],
        ["Community hubs", "Local hubs mean faster turnaround and lower delivery miles per order."],
      ].map(([t, d], i) => (
        <div key={i} className="cl-card rounded-2xl p-6">
          <h3 className="font-display font-semibold mb-2">{t}</h3>
          <p className="text-sm" style={{ color: "var(--ink-soft)" }}>{d}</p>
        </div>
      ))}
    </div>
    <div className="mt-14 text-center">
      <button onClick={() => go("services")} className="px-6 py-3 rounded-full font-semibold cl-btn-primary">Explore Services</button>
    </div>
  </section>
);

/* ------------------------------------------------------------------
   APP SHELL
------------------------------------------------------------------- */

export default function App() {
  const [page, setPage] = useState("home");

  const go = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPage = () => {
    switch (page) {
      case "login": return <LoginPage go={go} />;
      case "services": return <ServicesPage go={go} />;
      case "dashboard": return <DashboardPage />;
      case "locations": return <LocationsPage go={go} />;
      case "contact": return <ContactPage />;
      case "about": return <AboutPage go={go} />;
      default: return <HomePage go={go} />;
    }
  };

  return (
    <div className="cl-root min-h-screen flex flex-col">
      <Tokens />
      <Header page={page} go={go} />
      <main className="flex-1">{renderPage()}</main>
      {page !== "dashboard" && (
        <div className="max-w-6xl mx-auto w-full px-5 md:px-8">
          <button
            onClick={() => go("dashboard")}
            className="fixed bottom-6 right-6 z-30 flex items-center gap-2 px-5 py-3 rounded-full font-semibold text-sm shadow-lg cl-btn-primary"
          >
            <HomeIcon size={16} /> View Dashboard
          </button>
        </div>
      )}
      <Footer go={go} />
    </div>
  );
}
