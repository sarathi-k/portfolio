"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Code2, Globe, Monitor, Fingerprint, Smartphone, Server, Eye, CheckCircle } from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "🌐 Freelance Website Building",
    desc: "Custom professional websites built from scratch — modern, fast, mobile-ready, and tailored to your business.",
    color: "#00f5ff",
    tags: ["React", "Next.js", "Tailwind"],
    highlight: true,
  },
  {
    icon: Brain,
    title: "🤖 AI Development",
    desc: "Custom AI solutions, intelligent automation, and machine learning pipelines tailored for your business needs.",
    color: "#7c3aed",
    tags: ["GPT Integration", "LLMs", "RAG Systems"],
    highlight: false,
  },
  {
    icon: Eye,
    title: "👁️ Computer Vision",
    desc: "Real-time object detection, face recognition, image classification, and video analytics systems.",
    color: "#00f5ff",
    tags: ["Face Recognition", "Object Detection", "OCR"],
    highlight: false,
  },
  {
    icon: Monitor,
    title: "🖥️ Desktop App Dev",
    desc: "High-performance Windows desktop applications using MFC, Win32, and Qt frameworks.",
    color: "#00ff88",
    tags: ["MFC", "Win32", "Qt"],
    highlight: false,
  },
  {
    icon: Fingerprint,
    title: "🔬 Biometric Systems",
    desc: "Enterprise biometric attendance, access control, and identity verification system development.",
    color: "#ff6b35",
    tags: ["Attendance", "Access Control", "SDK"],
    highlight: false,
  },
  {
    icon: Smartphone,
    title: "📱 Flutter Mobile Apps",
    desc: "Beautiful, performant cross-platform mobile apps for iOS and Android with real-time features.",
    color: "#00d4ff",
    tags: ["iOS", "Android", "Firebase"],
    highlight: false,
  },
  {
    icon: Server,
    title: "⚡ API Development",
    desc: "Robust REST APIs and microservices with authentication, caching, and monitoring.",
    color: "#a855f7",
    tags: ["REST API", "FastAPI", "Auth"],
    highlight: false,
  },
  {
    icon: Code2,
    title: "🧠 ML Engineering",
    desc: "End-to-end ML pipelines from data preprocessing and model training to deployment.",
    color: "#f59e0b",
    tags: ["Training", "MLOps", "Deployment"],
    highlight: false,
  },
];

/* ── Two freelance projects I built ── */
const freelanceProjects = [
  {
    emoji: "🚗",
    title: "Car Washing Management System",
    desc: "A full-featured web platform for a car wash business — online booking, service packages, staff scheduling, payment tracking, and customer history dashboard.",
    color: "#00f5ff",
    tags: ["Booking System", "Dashboard", "Payments", "Admin Panel"],
    features: [
      "Online appointment booking",
      "Service package management",
      "Customer loyalty tracking",
      "Staff & shift management",
      "Revenue analytics dashboard",
    ],
    tech: "React · FastAPI · PostgreSQL · Tailwind",
    status: "✅ Delivered",
  },
  {
    emoji: "🏫",
    title: "School Management System",
    desc: "Complete school ERP — student enrollment, attendance tracking, exam results, fee management, teacher profiles, and parent communication portal.",
    color: "#a855f7",
    tags: ["ERP", "Attendance", "Results", "Fee Management"],
    features: [
      "Student enrollment & profiles",
      "Attendance & leave tracking",
      "Exam results & report cards",
      "Fee collection & receipts",
      "Parent-teacher communication",
    ],
    tech: "React · Django · MySQL · REST API",
    status: "✅ Delivered",
  },
];

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="services" className="relative py-32 overflow-hidden">
      <div className="ambient-blob blob-animate w-[500px] h-[500px] opacity-10 top-1/2 left-1/2 -translate-x-1/2"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }} />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-cyan-400/60 text-sm tracking-widest uppercase mb-3">
            &gt; services.offered 🚀
          </p>
          <h2 className="text-4xl md:text-5xl font-black gradient-text">What I Do</h2>
          <p className="text-white/40 mt-3 text-sm max-w-xl mx-auto">
            From AI systems to beautiful websites — I build things that work and look great 💎
          </p>
          <div className="w-24 h-px mx-auto mt-6"
            style={{ background: "linear-gradient(90deg, transparent, #00f5ff, transparent)" }} />
        </motion.div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-24">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                className={`group glass p-6 rounded-2xl relative overflow-hidden cursor-default ${service.highlight ? "lg:col-span-2" : ""}`}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.07, duration: 0.6 }}
                whileHover={{ scale: 1.03, y: -4 }}
                style={service.highlight ? {
                  border: `1px solid ${service.color}40`,
                  boxShadow: `0 0 30px ${service.color}15`,
                } : {}}
              >
                {service.highlight && (
                  <div className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold"
                    style={{ background: `${service.color}20`, border: `1px solid ${service.color}50`, color: service.color }}>
                    ⭐ Featured
                  </div>
                )}

                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${service.color}12, transparent 70%)` }} />
                <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${service.color}80, transparent)` }} />

                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 group-hover:scale-110"
                  style={{ background: `${service.color}15`, border: `1px solid ${service.color}25` }}>
                  <Icon size={22} style={{ color: service.color, filter: `drop-shadow(0 0 6px ${service.color}80)` }} />
                </div>

                <h3 className="font-bold text-sm text-white mb-2">{service.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed mb-4">{service.desc}</p>

                <div className="flex flex-wrap gap-1.5">
                  {service.tags.map(tag => (
                    <span key={tag} className="text-xs px-2 py-0.5 rounded-md font-mono"
                      style={{ background: `${service.color}10`, border: `1px solid ${service.color}20`, color: `${service.color}cc` }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ── FREELANCE PROJECTS SECTION ── */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
        >
          <p className="font-mono text-purple-400/60 text-xs tracking-widest uppercase mb-2">
            &gt; freelance.projects
          </p>
          <h3 className="text-2xl md:text-3xl font-black gradient-text-gold">
            🏗️ Websites I Built
          </h3>
          <p className="text-white/40 text-sm mt-2">
            Real projects delivered for real clients — on time & on budget
          </p>
          <div className="w-20 h-px mx-auto mt-5"
            style={{ background: "linear-gradient(90deg, transparent, #f59e0b, transparent)" }} />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {freelanceProjects.map((project, i) => (
            <motion.div
              key={project.title}
              className="glass rounded-2xl overflow-hidden hud-corner relative group"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 + i * 0.15, duration: 0.7 }}
              whileHover={{ scale: 1.02, y: -4 }}
              style={{ border: `1px solid ${project.color}25` }}
            >
              {/* Top glow bar */}
              <div className="h-1" style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }} />

              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
                style={{ background: `radial-gradient(circle at 50% 0%, ${project.color}10, transparent 60%)` }} />

              <div className="p-7">
                {/* Header */}
                <div className="flex items-start gap-4 mb-5">
                  <motion.div
                    className="text-4xl flex-shrink-0"
                    animate={{ rotate: [0, -8, 8, 0] }}
                    transition={{ duration: 3, repeat: Infinity, delay: i * 1.5 }}
                  >
                    {project.emoji}
                  </motion.div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-black text-lg text-white">{project.title}</h4>
                      <span className="text-xs font-mono px-2 py-0.5 rounded-full"
                        style={{ background: "rgba(34,197,94,0.12)", border: "1px solid rgba(34,197,94,0.3)", color: "#22c55e" }}>
                        {project.status}
                      </span>
                    </div>
                    <p className="text-xs text-white/50 mt-1">{project.tech}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-white/65 leading-relaxed mb-5">{project.desc}</p>

                {/* Features */}
                <div className="space-y-2 mb-5">
                  {project.features.map((f, fi) => (
                    <motion.div
                      key={f}
                      className="flex items-center gap-2 text-xs text-white/60"
                      initial={{ opacity: 0, x: -10 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.8 + fi * 0.06 }}
                    >
                      <CheckCircle size={12} style={{ color: project.color, flexShrink: 0 }} />
                      {f}
                    </motion.div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs px-2.5 py-1 rounded-full font-mono"
                      style={{ background: `${project.color}12`, border: `1px solid ${project.color}25`, color: project.color }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-14"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.9 }}
        >
          <p className="text-white/40 text-sm mb-4 font-mono">
            💬 Need a website? Let&apos;s build something amazing together!
          </p>
          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-bold text-sm"
            style={{ background: "linear-gradient(135deg, #00f5ff, #0066ff)", color: "#0a0e1a" }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 35px rgba(0,245,255,0.5)" }}
            whileTap={{ scale: 0.95 }}
          >
            🚀 Start a Project
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
