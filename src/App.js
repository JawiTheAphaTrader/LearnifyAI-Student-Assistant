import { useState } from "react";

const FEATURES = [
  { id: 1, icon: "🎙", title: "Automatic Speech-to-Text", desc: "Transcribes lectures with speaker identification and timestamp mapping.", benefit: "Saves note-taking effort and ensures accuracy.", color: "#00f5d4", placeholder: "e.g. Quantum Mechanics lecture", prompt: "You are a lecture transcription AI. Produce a realistic 6-line transcript excerpt with speaker labels like [Prof. Smith 00:02:14] and timestamps for this topic:" },
  { id: 2, icon: "📄", title: "Summarization & Condensation", desc: "Converts lectures or long documents into structured, concise notes.", benefit: "Enables efficient review and comprehension.", color: "#a855f7", placeholder: "e.g. Photosynthesis and the Calvin Cycle", prompt: "You are a lecture summarizer. Produce a structured summary with bullet points under these headings: Core Concept, Key Points, and Takeaway. Topic:" },
  { id: 3, icon: "🧩", title: "Key-Point Extraction", desc: "Highlights main concepts, subtopics, and definitions.", benefit: "Helps in exam revision and concept linking.", color: "#38bdf8", placeholder: "e.g. The French Revolution", prompt: "Extract 5 key terms with one-line definitions. Format each as **Term**: definition. Topic:" },
  { id: 4, icon: "🧠", title: "Active Recall Tools", desc: "Generates flashcards, quizzes, and mind maps automatically.", benefit: "Reinforces memory through spaced repetition.", color: "#f43f5e", placeholder: "e.g. Derivatives and Integrals", prompt: "Generate 4 exam-ready flashcards. Format each as Q: [question] | A: [answer]. Make them challenging but clear. Topic:" },
  { id: 5, icon: "💬", title: "Ask-Me Q&A Interface", desc: "Students can query their notes in natural language.", benefit: "Turns static notes into an interactive tutor.", color: "#67e8f9", placeholder: "e.g. What is mitosis and how does it differ from meiosis?", prompt: "You are a friendly AI tutor embedded in a student's notes. Answer helpfully, clearly and conversationally as if referring to their study notes. Question:" },
  { id: 6, icon: "🧾", title: "Multimodal Reasoning", desc: "Understands visuals, equations, diagrams, and text.", benefit: "Perfect for STEM and visual-heavy courses.", color: "#fb923c", placeholder: "e.g. Newton's Second Law diagram", prompt: "You are a STEM AI assistant. Describe in detail how you would analyze a diagram or equation related to this topic, and what key insights you would extract from it:" },
  { id: 7, icon: "🌍", title: "Cross-Language Summarization", desc: "Translates and summarizes with contextual preservation.", benefit: "Ideal for bilingual or international students.", color: "#4ade80", placeholder: "e.g. Supply and Demand in Economics", prompt: "Summarize this topic academically in English first, then provide a concise summary in Arabic. Preserve key terminology. Topic:" },
  { id: 8, icon: "🪄", title: "Error Attribution / Confidence Labels", desc: "Flags uncertain or ambiguous interpretations.", benefit: "Improves trust and reduces misinformation.", color: "#f87171", placeholder: "e.g. Climate change feedback loops", prompt: "Produce 5 statements about this topic. Label each with [HIGH CONFIDENCE], [MEDIUM CONFIDENCE], or [UNCERTAIN - verify source] and briefly explain why. Topic:" },
  { id: 9, icon: "🔁", title: "Incremental Summarization", desc: "Tracks changes or new content across lectures.", benefit: "Supports progressive learning.", color: "#a5f3fc", placeholder: "e.g. Machine Learning fundamentals", prompt: "Simulate a progressive learning tracker. Show 'Lecture 1 Summary' with core concepts, then 'Lecture 2 New Additions' showing what's new or updated. Topic:" },
  { id: 10, icon: "📤", title: "Integrations", desc: "Exports to Notion, OneNote, Google Docs, and Canvas.", benefit: "Fits into existing student workflows.", color: "#fbbf24", placeholder: "e.g. World War II key events", prompt: "Show how structured notes on this topic would appear when exported to: (1) Notion as a page block, (2) Google Docs as an outline, (3) Canvas as a module entry. Topic:" },
];

function rgb(h) {
  const r = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(h);
  return r ? `${parseInt(r[1], 16)},${parseInt(r[2], 16)},${parseInt(r[3], 16)}` : "255,255,255";
}

function ParticleBg() {
  const particles = Array.from({ length: 55 }, (_, i) => ({
    x: (i * 47.3 + 13) % 100,
    size: (i % 4) * 1.2 + 0.8,
    dur: (i % 5) + 7,
    delay: i * 0.22,
  }));
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      <div style={{ position: "absolute", top: "8%", left: "-5%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle,rgba(123,47,255,0.18) 0%,transparent 70%)", animation: "orb 8s ease-in-out infinite" }} />
      <div style={{ position: "absolute", bottom: "15%", right: "-8%", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle,rgba(0,245,212,0.10) 0%,transparent 70%)", animation: "orb 11s ease-in-out infinite reverse" }} />
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle,rgba(168,85,247,0.06) 0%,transparent 65%)" }} />
      {Array.from({ length: 100 }, (_, i) => ({ x: (i * 37.3 + 5) % 100, y: (i * 61.7 + 11) % 100, s: (i % 3) * 0.7 + 0.4, d: (i % 4) + 2, dl: i * 0.09 })).map((s, i) => (
        <div key={"star" + i} style={{ position: "absolute", width: s.s, height: s.s, borderRadius: "50%", background: "#fff", top: `${s.y}%`, left: `${s.x}%`, animation: `twinkle ${s.d}s ${s.dl}s ease-in-out infinite` }} />
      ))}
      {particles.map((p, i) => (
        <div key={"p" + i} style={{
          position: "absolute", bottom: 0, left: `${p.x}%`,
          width: p.size, height: p.size, borderRadius: "50%",
          background: i % 3 === 0 ? "rgba(0,245,212,0.7)" : i % 3 === 1 ? "rgba(168,85,247,0.6)" : "rgba(255,255,255,0.3)",
          animation: `particleDrift ${p.dur + 4}s ${p.delay}s linear infinite`,
          boxShadow: i % 3 === 0 ? `0 0 ${p.size * 3}px rgba(0,245,212,0.9)` : `0 0 ${p.size * 3}px rgba(168,85,247,0.7)`,
        }} />
      ))}
    </div>
  );
}

function Card({ f, open, toggle }) {
  const [inp, setInp] = useState("");
  const [out, setOut] = useState("");
  const [load, setLoad] = useState(false);
  const [err, setErr] = useState("");

  async function run() {
    if (!inp.trim()) return;
    setLoad(true); setOut(""); setErr("");
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: f.prompt, input: inp }),
      });
      const data = await res.json();
      if (data.error) {
        setErr("⚠️ " + data.error);
      } else {
        setOut(data.result);
      }
    } catch (e) {
      setErr("⚠️ Network error. Please try again.");
    }
    setLoad(false);
  }

  return (
    <div onClick={toggle} style={{ border: `1px solid ${open ? f.color + "99" : "rgba(255,255,255,0.07)"}`, borderRadius: 16, padding: "20px 22px", cursor: "pointer", background: open ? `linear-gradient(135deg,rgba(${rgb(f.color)},0.12),rgba(0,0,0,0.55))` : "rgba(255,255,255,0.03)", backdropFilter: "blur(14px)", transition: "all 0.3s", marginBottom: 10, boxShadow: open ? `0 0 24px rgba(${rgb(f.color)},0.12)` : "none" }}>
      <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
        <div style={{ fontSize: 26, minWidth: 50, height: 50, display: "flex", alignItems: "center", justifyContent: "center", background: `rgba(${rgb(f.color)},0.15)`, borderRadius: 12, border: `1px solid ${f.color}44`, flexShrink: 0 }}>{f.icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: open ? f.color : "#fff", transition: "color 0.3s" }}>{f.title}</h3>
            <span style={{ color: f.color, fontSize: 13, display: "inline-block", transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.3s" }}>▼</span>
          </div>
          <p style={{ margin: "5px 0 7px", fontSize: 13, color: "#888", lineHeight: 1.6 }}>{f.desc}</p>
          <span style={{ padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: `rgba(${rgb(f.color)},0.12)`, color: f.color }}>✓ {f.benefit}</span>
        </div>
      </div>
      {open && (
        <div style={{ marginTop: 16 }} onClick={e => e.stopPropagation()}>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              value={inp}
              onChange={e => setInp(e.target.value)}
              onKeyDown={e => e.key === "Enter" && run()}
              placeholder={f.placeholder}
              style={{ flex: 1, padding: "10px 14px", borderRadius: 10, border: `1px solid ${f.color}55`, background: "rgba(255,255,255,0.06)", color: "#fff", fontSize: 13.5, outline: "none" }}
            />
            <button
              onClick={run}
              disabled={load || !inp.trim()}
              style={{ padding: "10px 20px", borderRadius: 10, border: "none", background: load ? "#2a2a2a" : f.color, color: "#000", fontWeight: 700, fontSize: 13, cursor: load ? "not-allowed" : "pointer", transition: "all 0.2s", minWidth: 80 }}
            >
              {load ? "⏳" : "Try →"}
            </button>
          </div>
          {err && (
            <div style={{ marginTop: 10, background: "rgba(255,80,80,0.1)", border: "1px solid rgba(255,80,80,0.3)", borderRadius: 10, padding: "12px 14px", fontSize: 13, color: "#f87171" }}>
              {err}
            </div>
          )}
          {out && (
            <div style={{ marginTop: 12, background: "rgba(0,0,0,0.55)", border: `1px solid ${f.color}33`, borderRadius: 10, padding: "14px 16px", fontSize: 13.5, color: "#ddd", whiteSpace: "pre-wrap", lineHeight: 1.8, maxHeight: 280, overflowY: "auto" }}>
              {out}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(null);
  const [tab, setTab] = useState("features");
  const toggle = id => setOpen(open === id ? null : id);

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg,#040010 0%,#0e001f 30%,#06001a 60%,#000810 100%)", color: "#fff", fontFamily: "'Segoe UI',system-ui,sans-serif", position: "relative", overflowX: "hidden" }}>
      <style>{`
        @keyframes twinkle { 0%,100%{opacity:.04} 50%{opacity:.9} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
        @keyframes gradShift { 0%{background-position:0 50%} 50%{background-position:100% 50%} 100%{background-position:0 50%} }
        @keyframes orb { 0%,100%{transform:scale(1) translate(0,0)} 50%{transform:scale(1.08) translate(15px,-10px)} }
        @keyframes particleDrift { 0%{transform:translateY(0);opacity:0} 10%{opacity:1} 90%{opacity:0.5} 100%{transform:translateY(-110vh);opacity:0} }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-thumb { background: #7b2fff55; border-radius: 4px; }
        input::placeholder { color: #555; }
      `}</style>

      <ParticleBg />

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(4,0,16,0.9)", backdropFilter: "blur(22px)", borderBottom: "1px solid rgba(123,47,255,0.2)", padding: "13px 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "linear-gradient(135deg,#7b2fff,#00f5d4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, boxShadow: "0 0 16px rgba(123,47,255,0.5)" }}>🧠</div>
          <span style={{ fontWeight: 800, fontSize: 17 }}>Learnify<span style={{ color: "#00f5d4" }}>AI</span><sup style={{ fontSize: 9, color: "#666" }}>™</sup></span>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          {["features", "about"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ padding: "7px 18px", borderRadius: 20, border: "1px solid rgba(255,255,255,0.1)", background: tab === t ? "linear-gradient(135deg,#7b2fff,#00f5d4)" : "rgba(255,255,255,0.04)", color: tab === t ? "#000" : "#888", fontWeight: 700, fontSize: 12.5, cursor: "pointer", textTransform: "capitalize", transition: "all 0.25s" }}>{t}</button>
          ))}
        </div>
      </nav>

      <div style={{ position: "relative", zIndex: 1 }}>
        {/* HERO */}
        <div style={{ textAlign: "center", padding: "72px 20px 52px", maxWidth: 780, margin: "0 auto" }}>
          <div style={{ width: 112, height: 112, borderRadius: 28, margin: "0 auto 24px", background: "linear-gradient(135deg,#180030,#2d0060)", border: "2px solid rgba(123,47,255,0.5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 52, animation: "float 4s ease-in-out infinite", boxShadow: "0 0 60px rgba(123,47,255,0.3),0 0 120px rgba(0,245,212,0.08)" }}>🧠</div>
          <div style={{ display: "inline-block", padding: "4px 16px", borderRadius: 20, marginBottom: 16, background: "rgba(0,245,212,0.08)", border: "1px solid rgba(0,245,212,0.25)", color: "#00f5d4", fontSize: 10.5, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>AI-Powered Learning Platform</div>
          <h1 style={{ fontSize: "clamp(32px,5.5vw,60px)", fontWeight: 900, margin: "0 0 16px", background: "linear-gradient(135deg,#fff 0%,#00f5d4 45%,#a855f7 100%)", backgroundSize: "200% 200%", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", animation: "gradShift 5s ease infinite", lineHeight: 1.1 }}>
            LearnifyAI™<br />Student Assistant
          </h1>
          <p style={{ fontSize: 17, color: "#777", lineHeight: 1.8, maxWidth: 520, margin: "0 auto 34px" }}>
            Transform how you study with AI-powered transcription, summarization, flashcards, and intelligent tutoring — all in one platform.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", marginBottom: 52 }}>
            <button onClick={() => setTab("features")} style={{ padding: "13px 30px", borderRadius: 50, border: "none", background: "linear-gradient(135deg,#7b2fff,#00f5d4)", color: "#000", fontWeight: 800, fontSize: 14.5, cursor: "pointer", boxShadow: "0 8px 32px rgba(123,47,255,0.4)", transition: "all 0.2s" }}>🚀 Explore Features</button>
            <button onClick={() => setTab("about")} style={{ padding: "13px 30px", borderRadius: 50, border: "1px solid rgba(255,255,255,0.14)", background: "rgba(255,255,255,0.04)", color: "#bbb", fontWeight: 600, fontSize: 14.5, cursor: "pointer", transition: "all 0.2s" }}>Learn More</button>
          </div>
          <div style={{ display: "flex", gap: 40, justifyContent: "center", flexWrap: "wrap" }}>
            {[["10+", "AI Capabilities"], ["99%", "Accuracy Rate"], ["50+", "Languages"], ["4", "Integrations"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ fontSize: 26, fontWeight: 900, color: "#00f5d4" }}>{n}</div>
                <div style={{ fontSize: 11.5, color: "#444", marginTop: 3 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* FEATURES TAB */}
        {tab === "features" && (
          <div style={{ maxWidth: 840, margin: "0 auto", padding: "0 20px 80px" }}>
            <div style={{ textAlign: "center", marginBottom: 30 }}>
              <h2 style={{ fontSize: 25, fontWeight: 800, margin: "0 0 8px", background: "linear-gradient(90deg,#fff,#a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>All 10 Capabilities</h2>
              <p style={{ color: "#555", fontSize: 13.5 }}>Click any feature to expand and try a live AI demo ✨</p>
            </div>
            {FEATURES.map(f => <Card key={f.id} f={f} open={open === f.id} toggle={() => toggle(f.id)} />)}
          </div>
        )}

        {/* ABOUT TAB */}
        {tab === "about" && (
          <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 20px 80px" }}>
            <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 20, padding: "40px 36px", textAlign: "center" }}>
              <div style={{ fontSize: 54, marginBottom: 16 }}>🌌</div>
              <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 14 }}>About LearnifyAI™</h2>
              <p style={{ color: "#888", lineHeight: 1.9, fontSize: 14.5, marginBottom: 32 }}>
                LearnifyAI™ is a next-generation student assistant that harnesses advanced AI to transform how learners engage with educational content. From real-time transcription to multilingual summarization, our platform delivers 10 powerful AI capabilities designed to maximize efficiency, comprehension, and long-term retention.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, textAlign: "left" }}>
                {[["🎯", "Built for Students", "Grounded in learning science principles."], ["🔒", "Privacy First", "Your notes stay private and secure."], ["⚡", "Real-time AI", "State-of-the-art language models."], ["🌐", "Works Everywhere", "Browser-based, zero installation."]].map(([ic, ti, de]) => (
                  <div key={ti} style={{ background: "rgba(123,47,255,0.07)", border: "1px solid rgba(123,47,255,0.18)", borderRadius: 14, padding: "16px 18px" }}>
                    <div style={{ fontSize: 22, marginBottom: 7 }}>{ic}</div>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{ti}</div>
                    <div style={{ color: "#666", fontSize: 12.5 }}>{de}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div style={{ textAlign: "center", padding: "22px", borderTop: "1px solid rgba(255,255,255,0.05)", color: "#333", fontSize: 12 }}>
          © 2025 LearnifyAI™ · Student Assistant · Powered by Claude AI
        </div>
      </div>
    </div>
  );
}
