"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Briefcase, Code2, Cpu, Monitor, BarChart3, Wifi } from "lucide-react";

const experiences = [
  {
    role: "Software Developer",
    company: "CAMS Biometrics",
    period: "Current",
    type: "Full-time",
    color: "#00f5ff",
    icon: Briefcase,
    responsibilities: [
      {
        icon: Cpu,
        title: "Biometric System Development",
        desc: "Engineered enterprise biometric attendance and access control systems integrating multiple fingerprint/face recognition device SDKs.",
      },
      {
        icon: Monitor,
        title: "Desktop Application Engineering",
        desc: "Built high-performance C++/MFC desktop applications for biometric device management with real-time device communication.",
      },
      {
        icon: Code2,
        title: "Device Integration",
        desc: "Developed robust device communication protocols for real-time synchronization across large deployments of biometric hardware.",
      },
      {
        icon: BarChart3,
        title: "Attendance Management Systems",
        desc: "Designed and implemented end-to-end attendance tracking systems with advanced analytics, scheduling, and reporting features.",
      },
      {
        icon: Wifi,
        title: "Real-time Device Communication",
        desc: "Built low-latency communication layers handling simultaneous connections from hundreds of biometric devices.",
      },
    ],
  },
];

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="relative py-32 overflow-hidden">
      <div className="ambient-blob blob-animate w-80 h-80 opacity-10 top-1/4 right-0"
        style={{ background: "radial-gradient(circle, #0066ff, transparent)" }} />

      <div ref={ref} className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-cyan-400/60 text-sm tracking-widest uppercase mb-3">&gt; career.timeline</p>
          <h2 className="text-4xl md:text-5xl font-black gradient-text">Experience</h2>
          <div className="w-24 h-px mx-auto mt-6"
            style={{ background: "linear-gradient(90deg, transparent, #00f5ff, transparent)" }} />
        </motion.div>

        {experiences.map((exp) => {
          const Icon = exp.icon;
          return (
            <motion.div
              key={exp.company}
              className="relative"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Vertical line */}
              <div className="absolute left-6 top-16 bottom-0 w-px"
                style={{ background: "linear-gradient(to bottom, #00f5ff40, transparent)" }} />

              {/* Company header */}
              <div className="flex items-start gap-4 mb-8">
                <div className="relative z-10 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${exp.color}18`, border: `2px solid ${exp.color}40`, boxShadow: `0 0 20px ${exp.color}30` }}>
                  <Icon size={20} style={{ color: exp.color }} />
                </div>
                <div className="glass p-5 flex-1 hud-corner">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                      <p className="gradient-text font-semibold">{exp.company}</p>
                    </div>
                    <div className="text-right">
                      <span className="px-3 py-1 rounded-full text-xs font-mono"
                        style={{ background: `${exp.color}15`, border: `1px solid ${exp.color}30`, color: exp.color }}>
                        {exp.period}
                      </span>
                      <p className="text-xs text-white/40 font-mono mt-1">{exp.type}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Responsibilities */}
              <div className="ml-16 space-y-4">
                {exp.responsibilities.map((item, i) => {
                  const ItemIcon = item.icon;
                  return (
                    <motion.div
                      key={item.title}
                      className="glass p-5 group relative overflow-hidden"
                      initial={{ opacity: 0, x: 20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                    >
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{ background: `linear-gradient(135deg, ${exp.color}05, transparent)` }} />
                      {/* Timeline dot */}
                      <div className="absolute -left-10 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
                        style={{ background: exp.color, boxShadow: `0 0 8px ${exp.color}` }} />
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: `${exp.color}10`, border: `1px solid ${exp.color}20` }}>
                          <ItemIcon size={16} style={{ color: exp.color }} />
                        </div>
                        <div>
                          <h4 className="font-semibold text-sm text-white mb-1">{item.title}</h4>
                          <p className="text-xs text-white/55 leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
