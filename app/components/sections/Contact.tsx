"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState, useRef, FormEvent } from "react";
import { Send, GitFork, Link, Mail, Phone, CheckCircle, AlertCircle, Loader } from "lucide-react";
const Github = GitFork;
const Linkedin = Link;

const socials = [
  { icon: Github, label: "GitHub", value: "github.com/sarathikumar", href: "https://github.com", color: "#fff" },
  { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/sarathikumar", href: "https://linkedin.com", color: "#0066ff" },
  { icon: Mail, label: "Email", value: "sarathikumar.k21@gmail.com", href: "mailto:sarathikumar.k21@gmail.com", color: "#00f5ff" },
  { icon: Phone, label: "Phone", value: "Available on request", href: "#", color: "#00ff88" },
];

type Status = "idle" | "sending" | "success" | "error";

export default function Contact() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Valid email is required";
    if (!form.message.trim() || form.message.trim().length < 10) errs.message = "Message must be at least 10 characters";
    return errs;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setStatus("sending");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
      });
      if (!res.ok) throw new Error("Server error");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section id="contact" className="relative py-32 overflow-hidden">
      <div className="ambient-blob blob-animate w-96 h-96 opacity-10 bottom-0 left-0"
        style={{ background: "radial-gradient(circle, #00f5ff, transparent)" }} />
      <div className="ambient-blob blob-animate w-80 h-80 opacity-10 top-0 right-0"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent)", animationDelay: "3s" }} />

      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-cyan-400/60 text-sm tracking-widest uppercase mb-3">&gt; contact.init()</p>
          <h2 className="text-4xl md:text-5xl font-black gradient-text">Get In Touch</h2>
          <p className="text-white/50 mt-4 max-w-xl mx-auto">
            Have a project in mind or want to collaborate? Let&apos;s build something extraordinary together.
          </p>
          <div className="w-24 h-px mx-auto mt-6"
            style={{ background: "linear-gradient(90deg, transparent, #00f5ff, transparent)" }} />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Social cards */}
          <motion.div
            className="space-y-5"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold text-white/80 mb-6">Connect with me</h3>
            {socials.map(({ icon: Icon, label, value, href, color }, i) => (
              <motion.a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center gap-4 glass p-4 rounded-xl group hover:scale-[1.02] transition-transform"
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
                style={{ borderColor: "rgba(255,255,255,0.06)" }}
                whileHover={{ borderColor: `${color}40` }}
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300"
                  style={{ background: `${color}12`, border: `1px solid ${color}25` }}>
                  <Icon size={18} style={{ color }} />
                </div>
                <div>
                  <p className="text-xs font-mono text-white/40 uppercase tracking-wider">{label}</p>
                  <p className="text-sm text-white/80 group-hover:text-white transition-colors">{value}</p>
                </div>
              </motion.a>
            ))}

            {/* Status card */}
            <motion.div
              className="glass p-5 rounded-xl mt-6"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 8px #00ff88" }} />
                <span className="text-sm font-semibold text-emerald-400">Available for Projects</span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed">
                Currently open to freelance projects, collaborations, and full-time opportunities in AI, ML, biometrics, and full-stack development.
              </p>
            </motion.div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <form ref={formRef} onSubmit={handleSubmit} className="glass p-8 rounded-2xl hud-corner space-y-5">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-cyan-400" style={{ boxShadow: "0 0 8px #00f5ff" }} />
                <span className="font-mono text-xs text-cyan-400/60 tracking-widest uppercase">Send Message</span>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-mono text-white/40 mb-2 uppercase tracking-wider">Your Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/20 outline-none transition-all duration-300"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: errors.name ? "1px solid #ff4466" : "1px solid rgba(0,245,255,0.1)",
                  }}
                  onFocus={e => (e.target.style.border = "1px solid rgba(0,245,255,0.4)", e.target.style.boxShadow = "0 0 15px rgba(0,245,255,0.1)")}
                  onBlur={e => (e.target.style.border = errors.name ? "1px solid #ff4466" : "1px solid rgba(0,245,255,0.1)", e.target.style.boxShadow = "none")}
                />
                {errors.name && <p className="text-xs text-red-400 mt-1 font-mono">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-mono text-white/40 mb-2 uppercase tracking-wider">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/20 outline-none transition-all duration-300"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: errors.email ? "1px solid #ff4466" : "1px solid rgba(0,245,255,0.1)",
                  }}
                  onFocus={e => (e.target.style.border = "1px solid rgba(0,245,255,0.4)", e.target.style.boxShadow = "0 0 15px rgba(0,245,255,0.1)")}
                  onBlur={e => (e.target.style.border = errors.email ? "1px solid #ff4466" : "1px solid rgba(0,245,255,0.1)", e.target.style.boxShadow = "none")}
                />
                {errors.email && <p className="text-xs text-red-400 mt-1 font-mono">{errors.email}</p>}
              </div>

              {/* Message */}
              <div>
                <label className="block text-xs font-mono text-white/40 mb-2 uppercase tracking-wider">Message</label>
                <textarea
                  rows={5}
                  value={form.message}
                  onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project..."
                  className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-white/20 outline-none transition-all duration-300 resize-none"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: errors.message ? "1px solid #ff4466" : "1px solid rgba(0,245,255,0.1)",
                  }}
                  onFocus={e => (e.target.style.border = "1px solid rgba(0,245,255,0.4)", e.target.style.boxShadow = "0 0 15px rgba(0,245,255,0.1)")}
                  onBlur={e => (e.target.style.border = errors.message ? "1px solid #ff4466" : "1px solid rgba(0,245,255,0.1)", e.target.style.boxShadow = "none")}
                />
                {errors.message && <p className="text-xs text-red-400 mt-1 font-mono">{errors.message}</p>}
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-3.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300"
                style={{
                  background: status === "success"
                    ? "linear-gradient(135deg, #00ff88, #00cc66)"
                    : status === "error"
                    ? "linear-gradient(135deg, #ff4466, #cc2244)"
                    : "linear-gradient(135deg, #00f5ff, #0066ff)",
                  color: "#0a0e1a",
                  opacity: status === "sending" ? 0.7 : 1,
                }}
                whileHover={status === "idle" ? { scale: 1.02, boxShadow: "0 0 25px rgba(0,245,255,0.4)" } : {}}
                whileTap={status === "idle" ? { scale: 0.98 } : {}}
              >
                {status === "sending" && <Loader size={16} className="animate-spin" />}
                {status === "success" && <CheckCircle size={16} />}
                {status === "error" && <AlertCircle size={16} />}
                {status === "idle" && <Send size={16} />}
                {status === "idle" && "Send Message"}
                {status === "sending" && "Sending..."}
                {status === "success" && "Message Sent!"}
                {status === "error" && "Failed — Try Again"}
              </motion.button>

              <p className="text-xs text-white/25 text-center font-mono">
                Message will be delivered to sarathikumar.k21@gmail.com
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
