"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Code2, Globe, Monitor, Fingerprint, Smartphone, Server, Eye } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "AI Development",
    desc: "Custom AI solutions, intelligent automation, and machine learning pipelines tailored for your business needs.",
    color: "#7c3aed",
    tags: ["GPT Integration", "LLMs", "RAG Systems"],
  },
  {
    icon: Eye,
    title: "Computer Vision Solutions",
    desc: "Real-time object detection, face recognition, image classification, and video analytics systems.",
    color: "#00f5ff",
    tags: ["Face Recognition", "Object Detection", "OCR"],
  },
  {
    icon: Globe,
    title: "Full Stack Development",
    desc: "Modern, scalable web applications using React, Next.js, FastAPI, and cloud infrastructure.",
    color: "#0066ff",
    tags: ["React", "Next.js", "FastAPI"],
  },
  {
    icon: Monitor,
    title: "Desktop Application Dev",
    desc: "High-performance Windows desktop applications using MFC, Win32, and Qt frameworks.",
    color: "#00ff88",
    tags: ["MFC", "Win32", "Qt"],
  },
  {
    icon: Fingerprint,
    title: "Biometric System Dev",
    desc: "Enterprise biometric attendance, access control, and identity verification system development.",
    color: "#ff6b35",
    tags: ["Attendance", "Access Control", "SDK"],
  },
  {
    icon: Smartphone,
    title: "Flutter App Development",
    desc: "Beautiful, performant cross-platform mobile apps for iOS and Android with real-time features.",
    color: "#00d4ff",
    tags: ["iOS", "Android", "Firebase"],
  },
  {
    icon: Server,
    title: "API Development",
    desc: "Robust, well-documented REST APIs and microservices with authentication, caching, and monitoring.",
    color: "#a855f7",
    tags: ["REST API", "FastAPI", "Auth"],
  },
  {
    icon: Code2,
    title: "ML Engineering",
    desc: "End-to-end ML pipelines from data preprocessing and model training to deployment and monitoring.",
    color: "#f59e0b",
    tags: ["Training", "MLOps", "Deployment"],
  },
];

export default function Services() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 });

  return (
    <section id="services" className="relative py-32 overflow-hidden">
      <div className="ambient-blob blob-animate w-96 h-96 opacity-10 top-1/2 left-1/2 -translate-x-1/2"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }} />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-cyan-400/60 text-sm tracking-widest uppercase mb-3">&gt; services.offered</p>
          <h2 className="text-4xl md:text-5xl font-black gradient-text">What I Do</h2>
          <div className="w-24 h-px mx-auto mt-6"
            style={{ background: "linear-gradient(90deg, transparent, #00f5ff, transparent)" }} />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                className="group glass p-6 rounded-2xl relative overflow-hidden cursor-default"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                whileHover={{ scale: 1.04, y: -4 }}
              >
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${service.color}15, transparent 70%)` }} />
                <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${service.color}80, transparent)` }} />

                {/* Icon */}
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
      </div>
    </section>
  );
}
