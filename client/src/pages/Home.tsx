import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleDot,
  Code2,
  Database,
  Github,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MousePointer2,
  Move,
  Orbit,
  Plus,
  Send,
  Sparkles,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import {
  highlights,
  journey,
  navItems,
  projects,
  skills,
  socialPlaceholders,
  formatDailyDate,
  getDailyQuote,
} from "@/lib/portfolio";

type ContactState = "idle" | "sending" | "success" | "error";

type FieldPoint = { x: number; y: number };

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function SectionLabel({ children }: { children: string }) {
  return <div className="section-label"><span className="section-label-index">{children.slice(0, 2)}</span><span>{children.slice(2)}</span></div>;
}

function IconForSkill({ index }: { index: number }) {
  const icons = [Terminal, Zap, Code2, Layers3, Github, Database];
  const Icon = icons[index] ?? CircleDot;
  return <Icon size={18} strokeWidth={1.7} />;
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState(0);
  const [fieldPoint, setFieldPoint] = useState<FieldPoint>({ x: 50, y: 50 });
  const [fieldEnabled, setFieldEnabled] = useState(true);
  const [contactState, setContactState] = useState<ContactState>("idle");
  const [contactError, setContactError] = useState("");
  const [quoteDate, setQuoteDate] = useState(() => new Date());
  const [dailyQuote, setDailyQuote] = useState(() => getDailyQuote());
  const [quotePulse, setQuotePulse] = useState(false);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const cursorRingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = navItems.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible?.target.id) setActiveSection(visible.target.id);
    }, { rootMargin: "-28% 0px -55% 0px", threshold: [0.08, 0.2, 0.5] });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>(".editorial-section"));
    sections.forEach((section) => section.classList.add("motion-ready"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("motion-in");
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    let currentX = -100;
    let currentY = -100;
    let targetX = -100;
    let targetY = -100;
    const onPointerMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    const onPointerOver = (event: PointerEvent) => document.body.classList.toggle("cursor-hover", Boolean((event.target as HTMLElement).closest("[data-cursor-hover]")));
    const render = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      if (cursorDotRef.current) cursorDotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      if (cursorRingRef.current) cursorRingRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      frame = requestAnimationFrame(render);
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerover", onPointerOver, { passive: true });
    frame = requestAnimationFrame(render);
    return () => { window.cancelAnimationFrame(frame); window.removeEventListener("pointermove", onPointerMove); window.removeEventListener("pointerover", onPointerOver); };
  }, []);

  useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      document.documentElement.style.setProperty("--scroll-progress", `${Math.min(1, Math.max(0, progress)) * 100}%`);
      document.documentElement.style.setProperty("--scroll-y", `${window.scrollY}px`);
      document.documentElement.style.setProperty("--hero-drift", `${Math.min(1, Math.max(0, progress)) * 100}`);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateProgress);
        ticking = true;
      }
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      const target = event.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      setFieldPoint({ x: ((event.clientX - rect.left) / rect.width) * 100, y: ((event.clientY - rect.top) / rect.height) * 100 });
    };
    const field = document.querySelector(".hero-field");
    field?.addEventListener("pointermove", onMove as EventListener, { passive: true });
    return () => field?.removeEventListener("pointermove", onMove as EventListener);
  }, []);

  useEffect(() => {
    const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-tilt]"));
    const cleanups = panels.map((panel) => {
      const onMove = (event: PointerEvent) => {
        const rect = panel.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        panel.style.setProperty("--tilt-x", `${(y * -7).toFixed(2)}deg`);
        panel.style.setProperty("--tilt-y", `${(x * 8).toFixed(2)}deg`);
        panel.style.setProperty("--glow-x", `${(x + 0.5) * 100}%`);
        panel.style.setProperty("--glow-y", `${(y + 0.5) * 100}%`);
        panel.classList.add("tilt-active");
      };
      const reset = () => {
        panel.style.setProperty("--tilt-x", "0deg");
        panel.style.setProperty("--tilt-y", "0deg");
        panel.classList.remove("tilt-active");
      };
      panel.addEventListener("pointermove", onMove, { passive: true });
      panel.addEventListener("pointerleave", reset, { passive: true });
      return () => {
        panel.removeEventListener("pointermove", onMove);
        panel.removeEventListener("pointerleave", reset);
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  useEffect(() => {
    const midnightWatcher = window.setInterval(() => {
      const now = new Date();
      const nextQuote = getDailyQuote(now);
      if (nextQuote !== dailyQuote) {
        setQuoteDate(now); setDailyQuote(nextQuote); setQuotePulse(false); window.requestAnimationFrame(() => setQuotePulse(true));
      }
    }, 60_000);
    return () => window.clearInterval(midnightWatcher);
  }, [dailyQuote]);

  const handleContact = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setContactState("sending"); setContactError("");
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: formData.get("name"), email: formData.get("email"), message: formData.get("message"), website: formData.get("website") }) });
      const result = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) throw new Error(result.error || "The message could not be delivered right now.");
      setContactState("success"); toast.success("Message sent.");
    } catch (error) {
      setContactState("error"); setContactError(error instanceof Error ? error.message : "The message could not be delivered right now."); toast.error("Message not sent — please try again.");
    }
  };

  const replaySignal = () => { setQuotePulse(false); window.requestAnimationFrame(() => setQuotePulse(true)); toast("Signal replayed — the field is listening."); };

  return (
    <div className="editorial-shell">
      <div className="editorial-noise" aria-hidden="true" />
      <div className="scroll-progress" aria-hidden="true"><span /></div>
      <div className="cursor-dot" ref={cursorDotRef} aria-hidden="true" />
      <div className="cursor-ring" ref={cursorRingRef} aria-hidden="true"><span /></div>

      <header className="editorial-topbar">
        <button className="editorial-mark" onClick={() => scrollToSection("home")} data-cursor-hover aria-label="Go to home"><span>SC / 01</span><strong>EJAJULLA<br />KHAN</strong></button>
        <nav className={`editorial-nav ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
          {navItems.map((item, index) => <a key={item.id} href={`#${item.id}`} className={activeSection === item.id ? "active" : ""} onClick={() => setMenuOpen(false)} data-cursor-hover><span>{String(index + 1).padStart(2, "0")}</span>{item.label}</a>)}
        </nav>
        <div className="topbar-status"><span className="status-dot" /> AVAILABLE FOR SELECT WORK <b>00 — 26</b></div>
        <button className="editorial-menu" onClick={() => setMenuOpen((open) => !open)} aria-label="Toggle navigation" aria-expanded={menuOpen} data-cursor-hover>{menuOpen ? <X size={18} /> : <Menu size={18} />}</button>
      </header>

      <main>
        <section id="home" className="editorial-section editorial-hero">
          <div className="hero-meta-row"><span>LOADING EXPERIENCE <b>100%</b></span><span>INDIA / 2026 / DIGITAL BUILDER</span></div>
          <div className="editorial-hero-grid">
            <div className="hero-editorial-copy">
              <div className="field-kicker"><span>01</span><i /> AIML / CREATIVE TECHNOLOGIST</div>
              <h1>I build<br /><em>strange</em><br />beautiful things<span className="hero-period">.</span></h1>
              <p>An experimental portfolio by <strong>Ejajulla Khan</strong> — exploring software, visual systems, and interactive web experiences that reward a second look.</p>
              <div className="hero-buttons"><button className="editorial-button" onClick={() => scrollToSection("projects")} data-cursor-hover>Explore the work <ArrowUpRight size={16} /></button><button className="editorial-text-button" onClick={() => scrollToSection("about")} data-cursor-hover>Read the field notes <ArrowRight size={15} /></button></div>
            </div>
            <div className={`hero-field ${fieldEnabled ? "field-ambient-on" : "field-ambient-off"}`} style={{ "--field-x": `${fieldPoint.x}%`, "--field-y": `${fieldPoint.y}%` } as React.CSSProperties} data-cursor-hover data-tilt>
              <div className="field-label field-label-top">INTERACTIVE / DATA FIELD <Move size={13} /></div>
              <div className="field-grid-lines" /><div className="field-scanline" /><div className="field-orbit field-orbit-one" /><div className="field-orbit field-orbit-two" /><div className="field-cross" /><div className="field-core"><span>EK</span><small>FIELD / 001</small></div><div className="field-satellite field-satellite-one" /><div className="field-satellite field-satellite-two" /><div className="field-visual-wrap" aria-hidden="true"><img className="field-visual" src="/assets/editorial-sculpture.jpg" alt="" /></div>
              <div className="field-readout"><span>X / {Math.round(fieldPoint.x * 6.3)}</span><span>Y / {Math.round(fieldPoint.y * 4.15)}</span><span>STATE / {fieldEnabled ? "LISTENING" : "AMBIENT"}</span></div>
              <button className={`field-toggle ${fieldEnabled ? "on" : ""}`} onClick={() => setFieldEnabled((enabled) => !enabled)} data-cursor-hover><span className="status-dot" /> Ambient {fieldEnabled ? "on" : "off"}</button>
            </div>
          </div>
          <div className="hero-footer-row"><span>SCROLL TO MOVE THROUGH THE FIELD <ArrowDown size={14} /></span><span>01 / 06 <b>HOME</b></span></div>
        </section>

        <section id="about" className="editorial-section manifesto-section">
          <div className="section-topline"><SectionLabel>02 MANIFESTO / FIELD NOTES</SectionLabel><span>01 — 06</span></div>
          <div className="manifesto-grid"><div><p className="eyebrow-line">THE PRACTICE IS THE PRODUCT</p><h2>Learning is<br /><em>the medium.</em></h2></div><div className="manifesto-copy"><p className="manifesto-lede">I care about the half-second before the interface responds — the strange little pull that makes you keep exploring, and the quiet logic beneath the spectacle.</p><p>My work sits somewhere between systems and sensation: small tools, expressive frontends, visual experiments, and the details that make technology feel human.</p><button className="editorial-text-button" onClick={() => scrollToSection("skills")} data-cursor-hover>Move through the signals <ArrowDown size={15} /></button></div></div>
          <div className="manifesto-stats">{highlights.map((item, index) => <div className="manifesto-stat" key={item.label}><span>0{index + 1}</span><b>{item.label}</b><p>{item.value}</p></div>)}</div>
        </section>

        <section id="skills" className="editorial-section atlas-section">
          <div className="section-topline"><SectionLabel>03 VISUAL ATLAS / SIGNALS</SectionLabel><span>AIML / WEB / DESIGN</span></div>
          <div className="atlas-heading"><h2>Ideas,<br /><em>made visible.</em></h2><p>Tools are only the starting point. The interesting part is how they become a system, a surface, or a moment worth remembering.</p></div>
          <div className="atlas-grid">{skills.slice(0, 3).map((skill, index) => <button key={skill.name} className={`atlas-card atlas-card-${index + 1} ${activeSkill === index ? "selected" : ""}`} onClick={() => setActiveSkill(index)} data-cursor-hover data-tilt><span className="atlas-index">A{index + 1}</span><span className="atlas-icon"><IconForSkill index={index} /></span><span className="atlas-card-title">{skill.name}</span><span className="atlas-card-meta">{skill.category} / 0{index + 1}</span><span className="atlas-card-copy">{skill.detail}</span><ArrowUpRight className="atlas-arrow" size={17} /></button>)}</div>
          <div className="atlas-detail"><div className="atlas-detail-label">ACTIVE SIGNAL / 0{activeSkill + 1}</div><div className="atlas-detail-main"><span className="atlas-detail-icon"><IconForSkill index={activeSkill} /></span><div><h3>{skills[activeSkill].name}</h3><p>{skills[activeSkill].detail}</p></div><span className="atlas-detail-state">INTERACTIVE<br />FIELD READY</span></div></div>
        </section>

        <section id="projects" className="editorial-section projects-editorial-section">
          <div className="section-topline"><SectionLabel>04 SELECTED WORK / HORIZONTAL</SectionLabel><span>{projects.length.toString().padStart(2, "0")} WORLDS</span></div>
          <div className="projects-heading-editorial"><h2>Projects in<br /><em>progress.</em></h2><p>Three editable worlds. Replace the signal with the work that deserves the second look.</p></div>
          <div className="editorial-project-list">{projects.map((project, index) => <article key={project.index} className={`editorial-project project-tone-${index + 1}`} data-cursor-hover data-tilt><div className="project-number">{project.index}</div><div className="project-art"><span className="project-art-glow" /><span className="project-art-shape" /><span className="project-art-label">{project.technologies.join(" / ")}</span></div><div className="project-editorial-copy"><span className="project-kicker">{project.eyebrow}</span><h3>{project.title}</h3><p>{project.description}</p><div className="project-tags">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div><button className="editorial-text-button" onClick={() => toast(project.note)} data-cursor-hover>Open project signal <ArrowUpRight size={15} /></button></div></article>)}</div>
        </section>

        <section className="editorial-section model-section">
          <div className="section-topline"><SectionLabel>05 MODEL DECK / INTERACTION LAYER</SectionLabel><span>HOVER TO INSPECT</span></div>
          <div className="model-heading"><h2>Open the<br /><em>black box.</em></h2><p>Move across the stack. Each surface exposes a little more of the system.</p></div>
          <div className="model-deck"><div className="model-list">{skills.map((skill, index) => <button className={activeSkill === index ? "active" : ""} key={skill.name} onMouseEnter={() => setActiveSkill(index)} onClick={() => setActiveSkill(index)} data-cursor-hover><span>M-{String(index + 1).padStart(2, "0")}</span><strong>{skill.name}</strong><small>{skill.category} / SIGNAL</small><ArrowRight size={15} /></button>)}</div><div className="model-stage" data-tilt><div className="model-stage-rings"><span /><span /><span /></div><div className="model-stage-core"><span>{skills[activeSkill].icon}</span><small>ACTIVE MODEL</small></div><div className="model-stage-readout"><b>M-{String(activeSkill + 1).padStart(2, "0")} / LIVE</b><span>{skills[activeSkill].detail}</span></div></div></div>
        </section>

        <section id="journey" className="editorial-section journey-editorial-section">
          <div className="section-topline"><SectionLabel>06 EDUCATION / TIMELINE</SectionLabel><span>SCROLL ACTIVATED</span></div>
          <div className="journey-heading"><h2>Still<br /><em>becoming.</em></h2><p>A living timeline instead of a static list. Every marker is a chapter waiting for your real story.</p></div>
          <div className="editorial-timeline">{journey.map((item, index) => <div className={`editorial-timeline-item ${index % 2 ? "reverse" : ""}`} key={item.marker}><div className="timeline-marker"><span>{item.marker}</span></div><div className="timeline-card" data-tilt><span>CHAPTER / {item.marker}</span><strong>{item.title}</strong><p>{item.text}</p><button className="timeline-add" onClick={() => toast("Replace this chapter with your real story.")} data-cursor-hover><Plus size={14} /></button></div></div>)}</div>
        </section>

        <section id="contact" className="editorial-section contact-editorial-section">
          <div className="section-topline"><SectionLabel>07 CONTACT / OPEN CHANNEL</SectionLabel><span>PERSONAL CONTACT</span></div>
          <div className="contact-editorial-grid"><div className="contact-editorial-copy"><h2>Say hello<br /><em>when it feels right.</em></h2><p>Start a conversation about a project, an experiment, or an impossible little idea.</p><div className="social-row">{socialPlaceholders.map((social) => <button key={social.label} className="editorial-social" onClick={() => toast(`Add your ${social.label} URL in Home.tsx.`)} data-cursor-hover><span>{social.short === "GH" ? <Github size={16} /> : social.short === "in" ? <Linkedin size={16} /> : <Mail size={16} />}</span>{social.label}<ArrowUpRight size={14} /></button>)}</div></div><form className="editorial-contact-form" data-tilt onSubmit={handleContact} aria-busy={contactState === "sending"}><div className="form-heading"><span>TRANSMISSION FORM</span><b><span className="status-dot" /> SECURE / RESEND</b></div>{contactState === "success" ? <div className="editorial-form-success" aria-live="polite"><div className="success-mark"><Check size={22} /></div><h3>Message sent.</h3><p>Thank you for reaching out. Your signal is on its way.</p><button type="button" className="editorial-text-button" onClick={() => setContactState("idle")} data-cursor-hover>Send another <ArrowRight size={15} /></button></div> : <><label className="contact-trap" aria-hidden="true"><span>Website</span><input tabIndex={-1} autoComplete="off" name="website" /></label><label><span>Your name</span><input required name="name" autoComplete="name" placeholder="How should I call you?" /></label><label><span>Your email</span><input required type="email" name="email" autoComplete="email" placeholder="name@signal.com" /></label><label><span>Message</span><textarea required name="message" rows={4} maxLength={5000} placeholder="Tell me what you’re imagining..." /></label>{contactState === "error" && <p className="form-error" role="alert">{contactError}</p>}<button className="editorial-button" type="submit" disabled={contactState === "sending"} data-cursor-hover>{contactState === "sending" ? "Sending signal..." : "Start a conversation"}{contactState === "sending" ? <span className="form-spinner" /> : <Send size={15} />}</button><small>Your message is sent securely and never exposed in the browser.</small></>}</form></div>
        </section>

        <section id="daily-signal" className={`editorial-section quote-editorial-section ${quotePulse ? "signal-burst" : ""}`}><div className="section-topline"><SectionLabel>08 DAILY SIGNAL / ONE THOUGHT</SectionLabel><span>{formatDailyDate(quoteDate)}</span></div><div className="quote-editorial-mark"><Sparkles size={18} /></div><blockquote>“{dailyQuote}”</blockquote><div className="quote-editorial-footer"><span>KEEP THE SIGNAL / LOSE THE NOISE</span><button onClick={replaySignal} data-cursor-hover>Replay signal <ArrowUpRight size={14} /></button></div></section>

        <section id="outro" className="editorial-section editorial-outro"><span>09 / END OF CURRENT TRANSMISSION</span><h2>EJAJULLA<br /><em>KHAN.</em></h2><p>Until the next idea.</p><button className="editorial-text-button" onClick={() => scrollToSection("home")} data-cursor-hover>Top / scroll <ArrowUpRight size={15} /></button></section>
      </main>

      <footer className="editorial-footer"><span>SC / 01 — EJAJULLA KHAN</span><span>BUILT WITH CURIOSITY / 2026</span><button onClick={() => scrollToSection("home")} data-cursor-hover>BACK TO TOP <ArrowUpRight size={14} /></button></footer>
    </div>
  );
}
