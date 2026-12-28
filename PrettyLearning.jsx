import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

/* Requires: react, framer-motion, tailwindcss. Usage: import PrettyLearning from "./PrettyLearning"; */

const G = "bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500";
const card = "rounded-2xl border border-white/60 bg-white/70 backdrop-blur-xl shadow-xl shadow-violet-200/40";
const pill = "rounded-full px-3 py-1 text-xs font-semibold";
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const TUTORS = [
  { id: 1, name: "Sofia Alvarez", subject: "Spanish", lang: "Spanish", price: 18, rating: 4.97, lessons: 3240, avail: "Weekdays", emoji: "👩🏽‍🏫", tags: ["Conversation", "DELE Prep"], bio: "Madrid-born coach who makes you speak from minute one." },
  { id: 2, name: "James Whitfield", subject: "Business", lang: "English", price: 32, rating: 4.95, lessons: 5120, avail: "Evenings", emoji: "👨🏼‍💼", tags: ["Business English", "IELTS Expert"], bio: "Ex-consultant. Meetings, emails and negotiation, done fluently." },
  { id: 3, name: "Priya Nair", subject: "Tech English", lang: "Hindi", price: 14, rating: 4.92, lessons: 1860, avail: "Weekends", emoji: "👩🏾‍💻", tags: ["Tech English", "Interviews"], bio: "Software lead who preps you for stand-ups and tech interviews." },
  { id: 4, name: "Emma Clarke", subject: "English", lang: "English", price: 22, rating: 4.98, lessons: 4390, avail: "Weekdays", emoji: "👩🏼‍🎓", tags: ["Pronunciation", "TOEFL"], bio: "Accent and clarity specialist, patient with every level." },
];
const SLOTS = ["09:00", "11:30", "14:00", "16:30", "19:00", "20:30"];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function Logo() {
  return (
    <div className="flex items-center gap-2 font-extrabold text-lg">
      <motion.span animate={{ boxShadow: ["0 0 8px #c026d3", "0 0 22px #ec4899", "0 0 8px #c026d3"] }} transition={{ repeat: Infinity, duration: 2.4 }}
        className={`grid h-9 w-9 place-items-center rounded-xl ${G} text-white`}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M4 18V6l8 6 8-6v12" /></svg>
      </motion.span>
      Pretty Learning
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [["Find Tutors", "tutors"], ["AI Companion", "ai"], ["Fluently Feedback", "fluency"], ["Pricing", "pricing"], ["Reviews", "reviews"]];
  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-white/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Logo />
        <nav className="hidden gap-6 text-sm font-medium text-slate-600 lg:flex">
          {links.map(([t, id]) => <button key={id} onClick={() => go(id)} className="transition hover:text-fuchsia-600">{t}</button>)}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <button className="text-sm font-semibold text-slate-700 hover:text-fuchsia-600">Log In</button>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} onClick={() => go("onboarding")}
            className={`${G} rounded-full px-5 py-2 text-sm font-bold text-white shadow-lg shadow-fuchsia-400/50`}>Get Started Free</motion.button>
        </div>
        <button aria-label="Menu" onClick={() => setOpen(!open)} className="rounded-lg p-2 text-2xl lg:hidden">{open ? "✕" : "☰"}</button>
      </div>
      {open && (
        <div className="space-y-1 border-t bg-white px-4 pb-4 lg:hidden">
          {links.map(([t, id]) => <button key={id} onClick={() => { go(id); setOpen(false); }} className="block w-full py-2 text-left font-medium">{t}</button>)}
          <button onClick={() => go("onboarding")} className={`${G} mt-2 w-full rounded-full py-2 font-bold text-white`}>Get Started Free</button>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const badges = [["🎓", "50,000+ active learners", "top-6 left-0"], ["📈", "98% fluency boost rate", "top-1/2 right-0"], ["⚡", "Instant AI correction", "bottom-4 left-6"]];
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:pt-24">
      {["-left-24 top-10 bg-violet-400", "right-0 top-0 bg-pink-400", "bottom-0 left-1/3 bg-teal-300"].map((c, i) => (
        <motion.div key={i} animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0.6, 0.35] }} transition={{ repeat: Infinity, duration: 6 + i * 2 }}
          className={`pointer-events-none absolute h-80 w-80 rounded-full blur-3xl ${c}`} />
      ))}
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <span className={`${pill} bg-violet-100 text-violet-700`}>✨ Human warmth + AI precision</span>
          <h1 className="mt-5 text-4xl font-black leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Master Any Language with Expert Human Tutors +{" "}
            <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">24/7 AI Precision.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-slate-600">Combine the warmth of live 1-on-1 human coaching with instant, AI-driven fluency feedback.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <motion.button whileHover={{ scale: 1.05 }} onClick={() => go("tutors")} className={`${G} rounded-2xl px-6 py-3 font-bold text-white shadow-xl shadow-fuchsia-400/40`}>Find Your Tutor</motion.button>
            <motion.button whileHover={{ scale: 1.05 }} onClick={() => go("ai")} className="rounded-2xl border-2 border-violet-300 bg-white/70 px-6 py-3 font-bold text-violet-700 backdrop-blur hover:bg-violet-50">🎙️ Try AI Voice Practice</motion.button>
          </div>
        </div>
        <div className="relative mx-auto h-80 w-full max-w-md">
          <motion.div animate={{ rotate: [0, 3, -3, 0] }} transition={{ repeat: Infinity, duration: 8 }} className={`absolute inset-6 rounded-[2.5rem] ${G} opacity-90`} />
          <div className="absolute inset-0 grid place-items-center text-8xl">🌍</div>
          {badges.map(([e, t, pos], i) => (
            <motion.div key={t} animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 3 + i, delay: i * 0.5 }}
              className={`${card} absolute ${pos} flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-800`}>{e} {t}</motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Title({ children, sub }) {
  return <div className="mb-10 text-center"><h2 className="text-3xl font-black text-slate-900 sm:text-4xl">{children}</h2>{sub && <p className="mx-auto mt-3 max-w-2xl text-slate-600">{sub}</p>}</div>;
}

function Paths() {
  const [k, setK] = useState("hybrid");
  const P = {
    human: { t: "Live 1-on-1 Human Classes", c: "from-violet-500 to-indigo-500", f: ["Real conversation with certified tutors", "Cultural nuance and motivation", "Custom lesson plans", "Flexible booking"] },
    ai: { t: "24/7 Interactive AI Practice", c: "from-teal-500 to-emerald-500", f: ["Practice any time, zero judgment", "Instant grammar and pronunciation feedback", "Paths based on your interests", "Unlimited repetition"] },
    hybrid: { t: "Hybrid Master Plan", c: "from-fuchsia-500 to-pink-500", f: ["Weekly human lesson plus daily AI drills", "AI flags weak spots, tutor fixes them", "Shared progress dashboard", "Fastest results"] },
  };
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <Title sub="Pick how you like to learn. Switch any time.">Choose Your Path: Human + AI Synergy</Title>
      <div className="mx-auto mb-8 flex max-w-xl rounded-full bg-white/80 p-1 shadow-inner">
        {Object.entries(P).map(([id, p]) => (
          <button key={id} onClick={() => setK(id)} className={`relative flex-1 rounded-full py-2 text-xs font-bold sm:text-sm ${k === id ? "text-white" : "text-slate-600"}`}>
            {k === id && <motion.span layoutId="path" className={`absolute inset-0 rounded-full bg-gradient-to-r ${p.c}`} />}
            <span className="relative">{id === "human" ? "Human" : id === "ai" ? "AI" : "Hybrid"}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={k} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className={`mx-auto max-w-2xl rounded-2xl bg-gradient-to-br ${P[k].c} p-8 text-white shadow-2xl`}>
          <h3 className="text-2xl font-black">{P[k].t}</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">{P[k].f.map((x) => <li key={x} className="rounded-xl bg-white/20 p-3 text-sm font-medium backdrop-blur">✓ {x}</li>)}</ul>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

function BookModal({ tutor, onClose }) {
  const [day, setDay] = useState(1);
  const [slot, setSlot] = useState(null);
  const [done, setDone] = useState(false);
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-50 grid place-items-center bg-slate-900/60 p-4 backdrop-blur-sm">
      <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        {done ? (
          <div className="py-8 text-center"><div className="text-6xl">🎉</div><h3 className="mt-3 text-xl font-black">Trial booked!</h3>
            <p className="text-slate-600">{tutor.name} · {DAYS[day]} at {slot}</p>
            <button onClick={onClose} className={`${G} mt-6 rounded-full px-6 py-2 font-bold text-white`}>Done</button></div>
        ) : (<>
          <div className="flex items-center justify-between"><h3 className="text-xl font-black">Book with {tutor.name}</h3><button aria-label="Close" onClick={onClose} className="text-xl">✕</button></div>
          <div className="mt-4 grid grid-cols-7 gap-1">{DAYS.map((d, i) => (
            <button key={d} onClick={() => { setDay(i); setSlot(null); }} className={`rounded-xl py-2 text-xs font-bold ${day === i ? `${G} text-white` : "bg-violet-50 text-violet-700"}`}>{d}</button>))}</div>
          <div className="mt-4 grid grid-cols-3 gap-2">{SLOTS.map((s, i) => {
            const taken = (i + day) % 4 === 0;
            return <button key={s} disabled={taken} onClick={() => setSlot(s)} className={`rounded-xl border py-2 text-sm font-semibold transition ${taken ? "bg-slate-100 text-slate-300 line-through" : slot === s ? "border-fuchsia-500 bg-fuchsia-50 text-fuchsia-700" : "hover:border-violet-400"}`}>{s}</button>;
          })}</div>
          <button disabled={!slot} onClick={() => setDone(true)} className={`${G} mt-5 w-full rounded-2xl py-3 font-bold text-white disabled:opacity-40`}>Confirm trial lesson</button>
        </>)}
      </motion.div>
    </motion.div>
  );
}

function Tutors() {
  const [q, setQ] = useState("");
  const [f, setF] = useState({ subject: "All", price: "All", avail: "All", lang: "All" });
  const [book, setBook] = useState(null);
  const opts = { subject: ["All", "English", "Spanish", "Tech English", "Business"], price: ["All", "Under ₹1500", "₹1500+"], avail: ["All", "Weekdays", "Evenings", "Weekends"], lang: ["All", "English", "Spanish", "Hindi"] };
  const list = useMemo(() => TUTORS.filter((t) =>
    (f.subject === "All" || t.subject === f.subject) && (f.avail === "All" || t.avail === f.avail) && (f.lang === "All" || t.lang === f.lang) &&
    (f.price === "All" || (f.price === "Under ₹1500" ? t.price * 83 < 1500 : t.price * 83 >= 1500)) &&
    (t.name + t.tags.join(" ") + t.bio).toLowerCase().includes(q.toLowerCase())), [q, f]);
  const active = Object.entries(f).filter(([, v]) => v !== "All");
  return (
    <section id="tutors" className="mx-auto max-w-6xl px-4 py-16">
      <Title sub="Verified tutors, free trial lesson, cancel any time.">Featured Human Tutors</Title>
      <div className={`${card} p-4`}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="🔍 Search by name, skill or exam…" className="w-full rounded-xl border border-violet-100 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-fuchsia-400" />
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {Object.entries(opts).map(([k, o]) => (
            <label key={k} className="text-xs font-semibold capitalize text-slate-500">{k === "lang" ? "Native language" : k === "avail" ? "Availability" : k}
              <select value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="mt-1 w-full rounded-xl border border-violet-100 bg-white px-3 py-2 text-sm text-slate-800">{o.map((x) => <option key={x}>{x}</option>)}</select></label>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">{active.map(([k, v]) => (
          <button key={k} onClick={() => setF({ ...f, [k]: "All" })} className={`${pill} bg-violet-100 text-violet-700 hover:bg-pink-100`}>{v} ✕</button>))}</div>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <AnimatePresence>{list.map((t) => (
          <motion.article layout key={t.id} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} whileHover={{ y: -6 }} className={`${card} p-5`}>
            <div className="flex gap-4">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-violet-200 to-pink-200 text-4xl">{t.emoji}</div>
              <div className="flex-1">
                <h3 className="flex items-center gap-1 font-black">{t.name} <span title="Verified" className="grid h-5 w-5 place-items-center rounded-full bg-teal-500 text-[10px] text-white">✓</span></h3>
                <p className="text-sm text-slate-500">⭐ {t.rating} · {t.lessons.toLocaleString()} lessons</p>
              </div>
              <div className="text-right"><div className="text-xl font-black text-violet-700">₹{t.price * 83}</div><div className="text-xs text-slate-500">per hour</div></div>
            </div>
            <p className="mt-3 text-sm text-slate-600">{t.bio}</p>
            <div className="mt-3 flex flex-wrap gap-2">{t.tags.map((x, i) => <span key={x} className={`${pill} ${i ? "bg-teal-100 text-teal-700" : "bg-pink-100 text-pink-700"}`}>{x}</span>)}</div>
            <button onClick={() => setBook(t)} className={`${G} mt-4 w-full rounded-xl py-2.5 font-bold text-white transition hover:shadow-lg hover:shadow-fuchsia-300`}>Book Trial Lesson</button>
          </motion.article>))}</AnimatePresence>
        {!list.length && <p className="col-span-full py-10 text-center text-slate-500">No tutors match. Remove a filter to see more.</p>}
      </div>
      <AnimatePresence>{book && <BookModal tutor={book} onClose={() => setBook(null)} />}</AnimatePresence>
    </section>
  );
}

function Coach() {
  const [msgs, setMsgs] = useState([{ me: false, t: "Hi! I'm Pretty, your AI coach. Tell me about your day in English." }]);
  const [v, setV] = useState("");
  const [fb, setFb] = useState({ g: 95, a: "Excellent", s: "Try: “I had a really productive day.”" });
  const feats = [["📝", "Real-time grammar"], ["🎯", "Pronunciation scoring"], ["🧭", "Personal learning path"], ["🫶", "Zero-judgment mode"]];
  const send = (e) => {
    e.preventDefault();
    const text = v.trim(); if (!text) return;
    let fix = text, note = "Great sentence!";
    const rules = [[/\bi\b/g, "I", "Capitalise “I”."], [/\bhave went\b/gi, "have gone", "Use the past participle “gone”."], [/\bdont\b/gi, "don't", "Add an apostrophe."], [/\bmore better\b/gi, "better", "“Better” is already comparative."], [/\bhe go\b/gi, "he goes", "Add -s after he/she/it."]];
    const hits = rules.filter(([r]) => r.test(text));
    rules.forEach(([r, s]) => (fix = fix.replace(r, s)));
    if (hits.length) note = hits[0][2];
    const g = Math.max(60, 98 - hits.length * 12);
    setMsgs((m) => [...m, { me: true, t: text }, { me: false, t: hits.length ? `Almost! Better: “${fix}” — ${note}` : "Perfect grammar! Want a tougher follow-up question?" }]);
    setFb({ g, a: text.split(" ").length > 6 ? "Excellent" : "Good", s: hits.length ? `Try: “${fix}”` : "Add a detail: “…because it was so relaxing.”" });
    setV("");
  };
  return (
    <section id="ai" className="bg-gradient-to-br from-teal-50 via-white to-emerald-50 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <Title sub="Practice anytime. Corrections appear the moment you hit send.">Meet Your 24/7 Pretty AI Coach</Title>
        <div className="grid items-start gap-8 lg:grid-cols-2">
          <div className="grid gap-4 sm:grid-cols-2">{feats.map(([e, t]) => (
            <motion.div key={t} whileHover={{ scale: 1.04 }} className={`${card} p-5`}><div className="text-3xl">{e}</div><h3 className="mt-2 font-bold">{t}</h3></motion.div>))}</div>
          <div className={`${card} overflow-hidden`}>
            <div className="bg-gradient-to-r from-teal-500 to-emerald-500 px-4 py-3 font-bold text-white">🤖 Pretty AI · online</div>
            <div className="h-64 space-y-2 overflow-y-auto p-4">{msgs.map((m, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${m.me ? "ml-auto bg-violet-600 text-white" : "bg-slate-100"}`}>{m.t}</motion.div>))}</div>
            <div className="flex flex-wrap gap-2 border-t px-4 py-2">
              <span className={`${pill} bg-emerald-100 text-emerald-700`}>Grammar: {fb.g}%</span>
              <span className={`${pill} bg-violet-100 text-violet-700`}>Accent: {fb.a}</span>
              <span className={`${pill} bg-pink-100 text-pink-700`}>{fb.s}</span>
            </div>
            <form onSubmit={send} className="flex gap-2 border-t p-3">
              <input value={v} onChange={(e) => setV(e.target.value)} placeholder="Try: i have went to market yesterday" className="flex-1 rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-400" />
              <button className="rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 px-4 font-bold text-white">Send</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Meter({ label, value, unit, color }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm font-semibold text-white/90"><span>{label}</span><span>{value}{unit}</span></div>
      <div className="h-3 overflow-hidden rounded-full bg-white/15"><motion.div animate={{ width: `${Math.min(value, 100)}%` }} transition={{ type: "spring", stiffness: 60 }} className={`h-full rounded-full ${color}`} /></div>
    </div>
  );
}

function Fluency() {
  const [live, setLive] = useState(true);
  const [s, setS] = useState({ pitch: 62, speed: 140, vocab: 74, filler: 3 });
  const [bars, setBars] = useState(Array(28).fill(20));
  const [fix, setFix] = useState(0);
  useEffect(() => {
    if (!live) { setBars(Array(28).fill(8)); return; }
    const id = setInterval(() => {
      setBars(Array.from({ length: 28 }, () => 12 + Math.random() * 88));
      setS((p) => ({ pitch: clamp(p.pitch + rnd(6), 40, 90), speed: clamp(p.speed + rnd(10), 110, 170), vocab: clamp(p.vocab + rnd(3), 60, 92), filler: clamp(p.filler + (Math.random() > 0.6 ? rnd(2) : 0), 0, 8) }));
    }, 450);
    return () => clearInterval(id);
  }, [live]);
  const C = [["um, I am agree with this plan", "I agree with this plan."], ["She don't like coffee", "She doesn't like coffee."], ["I'm waiting since two hours", "I've been waiting for two hours."]];
  const score = Math.round(s.vocab * 0.5 + (100 - s.filler * 6) * 0.3 + (100 - Math.abs(s.speed - 140)) * 0.2);
  return (
    <section id="fluency" className="mx-auto max-w-6xl px-4 py-16">
      <Title sub="See your speaking as you speak: pace, pitch, vocabulary and filler words.">Instant Fluency Engine</Title>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-700 p-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <div><div className="text-5xl font-black text-white">{score}%</div><div className="text-sm text-white/70">Fluency score</div></div>
            <button onClick={() => setLive(!live)} className="rounded-full bg-white/20 px-4 py-2 text-sm font-bold text-white hover:bg-white/30">{live ? "⏸ Pause" : "🎙️ Start demo"}</button>
          </div>
          <div className="my-5 flex h-20 items-center gap-1" aria-hidden>{bars.map((h, i) => <motion.span key={i} animate={{ height: `${h}%` }} className="w-full rounded-full bg-gradient-to-t from-pink-400 to-teal-300" />)}</div>
          <div className="space-y-4">
            <Meter label="Pitch variety" value={s.pitch} unit="%" color="bg-pink-400" />
            <Meter label="Pace" value={s.speed} unit=" wpm" color="bg-teal-300" />
            <Meter label="Vocabulary level" value={s.vocab} unit="%" color="bg-yellow-300" />
            <Meter label="Filler words" value={s.filler * 12} unit="" color="bg-orange-400" />
          </div>
          <p className="mt-4 text-xs text-white/60">Simulated demo data.</p>
        </div>
        <div className={`${card} p-6`}>
          <h3 className="text-lg font-black">Instant corrections</h3>
          <div className="mt-4 flex gap-2">{C.map((_, i) => <button key={i} onClick={() => setFix(i)} className={`${pill} ${fix === i ? `${G} text-white` : "bg-violet-100 text-violet-700"}`}>Example {i + 1}</button>)}</div>
          <AnimatePresence mode="wait"><motion.div key={fix} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-rose-50 p-4"><div className="text-xs font-bold text-rose-500">What you said</div><p className="mt-2 font-medium">{C[fix][0]}</p></div>
            <div className="rounded-2xl bg-emerald-50 p-4"><div className="text-xs font-bold text-emerald-600">Better way to say it</div><p className="mt-2 font-medium">{C[fix][1]}</p></div>
          </motion.div></AnimatePresence>
        </div>
      </div>
    </section>
  );
}
const rnd = (n) => Math.round((Math.random() - 0.5) * 2 * n);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

function Onboarding() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState({ goal: null, level: null, mins: null });
  const goals = ["💼 Career", "✈️ Travel", "🎓 Exams", "💬 Daily talk"], levels = ["Beginner", "Intermediate", "Advanced"], mins = ["5m", "15m", "30m"];
  const steps = [["Choose your goal", goals, "goal"], ["Your level and daily time", null, null], ["Your curriculum", null, null]];
  const ready = step === 0 ? a.goal : step === 1 ? a.level && a.mins : true;
  const weeks = a.mins === "5m" ? 16 : a.mins === "15m" ? 8 : 5;
  const Opt = ({ k, v }) => <button onClick={() => setA({ ...a, [k]: v })} className={`rounded-2xl border-2 px-4 py-3 font-bold transition ${a[k] === v ? "border-fuchsia-500 bg-fuchsia-50 text-fuchsia-700" : "border-violet-100 bg-white hover:border-violet-300"}`}>{v}</button>;
  return (
    <section id="onboarding" className="bg-gradient-to-br from-violet-100 via-pink-50 to-white px-4 py-16">
      <div className="mx-auto max-w-2xl">
        <Title sub="Three quick steps to a plan built around you.">Find Your Starting Point</Title>
        <div className={`${card} p-6`}>
          <div className="mb-6 flex gap-2">{steps.map((s, i) => <div key={i} className="h-2 flex-1 rounded-full bg-violet-100"><motion.div animate={{ width: i <= step ? "100%" : "0%" }} className={`h-full rounded-full ${G}`} /></div>)}</div>
          <h3 className="mb-4 text-xl font-black">Step {step + 1}: {steps[step][0]}</h3>
          <AnimatePresence mode="wait"><motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}>
            {step === 0 && <div className="grid grid-cols-2 gap-3">{goals.map((g) => <Opt key={g} k="goal" v={g} />)}</div>}
            {step === 1 && <><div className="grid grid-cols-3 gap-3">{levels.map((g) => <Opt key={g} k="level" v={g} />)}</div><p className="my-3 text-sm font-semibold text-slate-500">Daily commitment</p><div className="grid grid-cols-3 gap-3">{mins.map((g) => <Opt key={g} k="mins" v={g} />)}</div></>}
            {step === 2 && <div className="space-y-3">
              <div className="rounded-2xl bg-gradient-to-r from-violet-500 to-pink-500 p-5 text-white"><div className="text-sm opacity-80">Your path</div><div className="text-xl font-black">{a.goal} · {a.level}</div><div className="mt-1 text-sm">{a.mins} a day → ready in about {weeks} weeks</div></div>
              {["Week 1: Core phrases and pronunciation", "Weeks 2–3: Guided AI conversations", `Weeks 4+: Live tutor sessions for ${a.goal.slice(3).toLowerCase()}`].map((x) => <div key={x} className="rounded-xl bg-white p-3 text-sm font-medium shadow-sm">✓ {x}</div>)}</div>}
          </motion.div></AnimatePresence>
          <div className="mt-6 flex justify-between">
            <button disabled={!step} onClick={() => setStep(step - 1)} className="rounded-full px-5 py-2 font-semibold text-slate-500 disabled:opacity-30">Back</button>
            {step < 2 ? <button disabled={!ready} onClick={() => setStep(step + 1)} className={`${G} rounded-full px-6 py-2 font-bold text-white disabled:opacity-40`}>Next</button>
              : <button onClick={() => { setStep(0); setA({ goal: null, level: null, mins: null }); }} className={`${G} rounded-full px-6 py-2 font-bold text-white`}>Start free</button>}
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  const R = [["Ananya R.", "🧑🏽", "IELTS 6.0 → 7.5", 38, 82, "The AI caught my tense mistakes at midnight, and my tutor polished them on Saturday."], ["Lucas M.", "👨🏻", "A2 → B2 Spanish", 30, 78, "Seeing filler words counted live changed how I speak in meetings."], ["Mei Chen", "👩🏻", "Beginner → Intermediate", 22, 70, "Fifteen minutes a day felt easy. Three months later I held a full interview."]];
  return (
    <section id="reviews" className="mx-auto max-w-6xl px-4 py-16">
      <Title>Learners who got there</Title>
      <div className="grid gap-6 md:grid-cols-3">{R.map(([n, e, tag, b, af, q]) => (
        <motion.div key={n} whileHover={{ y: -6 }} className={`${card} p-6`}>
          <div className="text-yellow-400">★★★★★</div>
          <p className="mt-3 text-sm text-slate-700">“{q}”</p>
          <div className="mt-4 space-y-1 text-xs font-semibold text-slate-500">
            <div>Before <div className="h-2 rounded-full bg-slate-200"><div style={{ width: `${b}%` }} className="h-full rounded-full bg-slate-400" /></div></div>
            <div>After <div className="h-2 rounded-full bg-slate-200"><motion.div initial={{ width: 0 }} whileInView={{ width: `${af}%` }} viewport={{ once: true }} className={`h-full rounded-full ${G}`} /></div></div>
          </div>
          <div className="mt-4 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-violet-200 to-pink-200 text-2xl ring-2 ring-fuchsia-400">{e}</span>
            <div><div className="font-bold">{n}</div><span className={`${pill} bg-emerald-100 text-emerald-700`}>{tag}</span></div></div>
        </motion.div>))}</div>
    </section>
  );
}

function Pricing() {
  const [yearly, setYearly] = useState(false);
  const plans = [
    { n: "Human Tutor Credits", p: 1499, d: "5 live lessons / month", f: ["Verified 1-on-1 tutors", "Free trial lesson", "Reschedule anytime"], c: "from-violet-500 to-indigo-500" },
    { n: "Unlimited AI Tutor", p: 399, d: "Practice without limits", f: ["24/7 AI coach", "Pronunciation and grammar feedback", "Personal learning path"], c: "from-teal-500 to-emerald-500" },
    { n: "Ultimate Hybrid Bundle", p: 1799, d: "Best value", f: ["Everything in both plans", "Tutor sees your AI progress", "Priority booking"], c: "from-fuchsia-500 to-pink-500", hot: true },
  ];
  return (
    <section id="pricing" className="bg-gradient-to-b from-white to-violet-50 px-4 py-16">
      <div className="mx-auto max-w-6xl">
        <Title>Simple pricing</Title>
        <div className="mb-10 flex items-center justify-center gap-3 text-sm font-semibold">
          <span className={!yearly ? "text-violet-700" : "text-slate-400"}>Monthly</span>
          <button role="switch" aria-checked={yearly} aria-label="Yearly billing" onClick={() => setYearly(!yearly)} className={`h-7 w-14 rounded-full p-1 ${yearly ? "bg-fuchsia-500" : "bg-slate-300"}`}><motion.span layout className={`block h-5 w-5 rounded-full bg-white ${yearly ? "ml-auto" : ""}`} /></button>
          <span className={yearly ? "text-violet-700" : "text-slate-400"}>Yearly <span className={`${pill} bg-emerald-100 text-emerald-700`}>Save 20%</span></span>
        </div>
        <div className="grid gap-6 md:grid-cols-3">{plans.map((p) => (
          <motion.div key={p.n} whileHover={{ y: -8 }} className={`relative rounded-2xl bg-white p-6 shadow-xl ${p.hot ? "ring-4 ring-fuchsia-400" : ""}`}>
            {p.hot && <span className={`${G} absolute -top-3 left-6 rounded-full px-3 py-1 text-xs font-bold text-white`}>Most popular</span>}
            <div className={`h-2 w-16 rounded-full bg-gradient-to-r ${p.c}`} />
            <h3 className="mt-4 text-lg font-black">{p.n}</h3>
            <div className="mt-2 text-4xl font-black">₹{Math.round(p.p * (yearly ? 0.8 : 1)).toLocaleString()}<span className="text-sm font-medium text-slate-500">/mo</span></div>
            <p className="text-sm text-slate-500">{p.d}</p>
            <ul className="my-5 space-y-2 text-sm">{p.f.map((x) => <li key={x}>✓ {x}</li>)}</ul>
            <button onClick={() => go("onboarding")} className={`w-full rounded-xl bg-gradient-to-r ${p.c} py-3 font-bold text-white transition hover:scale-[1.02]`}>Choose plan</button>
          </motion.div>))}</div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = { Learn: ["Find Tutors", "AI Companion", "Pricing"], Company: ["About", "Careers", "Contact"], Legal: ["Privacy Policy", "Terms", "Cookies"] };
  return (
    <footer className="bg-slate-900 px-4 py-14 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div><div className="text-white"><Logo /></div><p className="mt-3 text-sm">Human warmth. AI precision. Fluency that lasts.</p>
          <div className="mt-4 flex gap-3 text-sm font-bold">{["IG", "YT", "X", "in"].map((s) => <a key={s} href="#" aria-label={s} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 transition hover:bg-fuchsia-500">{s}</a>)}</div></div>
        {Object.entries(cols).map(([h, l]) => <div key={h}><h4 className="mb-3 font-bold text-white">{h}</h4>{l.map((x) => <a key={x} href="#" className="block py-1 text-sm hover:text-pink-400">{x}</a>)}</div>)}
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-sm">
        <span>© 2026 Pretty Learning</span>
        <label className="flex items-center gap-2">🌐 <select className="rounded-lg bg-white/10 px-3 py-1.5"><option>English</option><option>हिन्दी</option><option>Español</option><option>Français</option></select></label>
      </div>
    </footer>
  );
}

export default function PrettyLearning() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-50 via-white to-pink-50 font-sans text-slate-900 antialiased [scroll-behavior:smooth]">
      <Nav /><Hero /><Paths /><Tutors /><Coach /><Fluency /><Onboarding /><Reviews /><Pricing /><Footer />
    </div>
  );
}
