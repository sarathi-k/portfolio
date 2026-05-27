"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState } from "react";
import { Award, Cpu, Brain, Code2, Rocket } from "lucide-react";

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true });
  useEffect(() => {
    if (!inView) return;
    const step = target / 50;
    let curr = 0;
    const t = setInterval(() => {
      curr = Math.min(curr + step, target);
      setCount(Math.floor(curr));
      if (curr >= target) clearInterval(t);
    }, 30);
    return () => clearInterval(t);
  }, [inView, target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

const achievements = [
  {
    icon: Brain,
    title: "AI & Deep Learning Systems",
    desc: "Built end-to-end AI/ML solutions including heart disease prediction with transformers, expense tracking with NLP categorization, and face recognition systems.",
    color: "#7c3aed",
    metric: "5+",
    metricLabel: "AI Systems",
  },
  {
    icon: Cpu,
    title: "Enterprise Biometric Platforms",
    desc: "Developed production-grade biometric management software handling thousands of device enrollments and real-time attendance data at CAMS Biometrics.",
    color: "#00f5ff",
    metric: "5+",
    metricLabel: "Biometric Systems",
  },
  {
    icon: Code2,
    title: "Scalable Software Architecture",
    desc: "Designed multi-tier architectures for desktop and web applications ensuring high availability, maintainability, and performance at scale.",
    color: "#0066ff",
    metric: "10+",
    metricLabel: "Architectures",
  },
  {
    icon: Rocket,
    title: "Full Stack Delivery",
    desc: "End-to-end delivery of full stack applications — from database schema design to responsive frontend — across web, desktop, and mobile platforms.",
    color: "#00ff88",
    metric: "12+",
    metricLabel: "Projects Shipped",
  },
];

const metrics = [
  { label: "AI Projects", value: 12, suffix: "+" },
  { label: "Technologies Mastered", value: 30, suffix: "+" },
  { label: "Lines of Code", value: 50, suffix: "K+" },
  { label: "Years of Experience", value: 4, suffix: "+" },
];

export default function Achievements() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="achievements" className="relative py-32 overflow-hidden">
      <div className="ambient-blob blob-animate w-96 h-96 opacity-10 top-0 right-1/4"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }} />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-cyan-400/60 text-sm tracking-widest uppercase mb-3">&gt; achievements.log</p>
          <h2 className="text-4xl md:text-5xl font-black gradient-text">Achievements</h2>
          <div className="w-24 h-px mx-auto mt-6"
            style={{ background: "linear-gradient(90deg, transparent, #00f5ff, transparent)" }} />
        </motion.div>

        {/* Metrics bar */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              className="glass p-6 text-center relative overflow-hidden group"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.3 + i * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="absolute inset-0 holographic opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="text-4xl font-black gradient-text">
                <CountUp target={typeof m.value === "number" ? m.value : 0} suffix={m.suffix} />
              </div>
              <div className="text-xs text-white/40 font-mono mt-2 tracking-wide">{m.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Achievement cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {achievements.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                className="glass p-7 group relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.02 }}
              >
                <div className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ background: `linear-gradient(90deg, transparent, ${item.color}80, transparent)` }} />
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ background: `${item.color}15`, border: `1px solid ${item.color}25` }}>
                      <Icon size={24} style={{ color: item.color }} />
                    </div>
                    <div>
                      <div className="text-2xl font-black" style={{ color: item.color }}>{item.metric}</div>
                      <div className="text-xs font-mono text-white/40">{item.metricLabel}</div>
                    </div>
                  </div>
                  <Award size={18} className="text-white/20" />
                </div>
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-white/55 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
