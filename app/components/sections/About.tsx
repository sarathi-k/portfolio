"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Brain, Cpu, Shield, Rocket, Code2, Target } from "lucide-react";
import { useEffect, useState } from "react";
import Image from "next/image";

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    if (!inView) return;
    const step = target / 60;
    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      setCount(Math.floor(current));
      if (current >= target) clearInterval(timer);
    }, 25);
    return () => clearInterval(timer);
  }, [inView, target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

const stats = [
  { label: "AI Projects",       value: 12, suffix: "+", emoji: "🤖" },
  { label: "Years Coding",      value: 4,  suffix: "+", emoji: "⚡" },
  { label: "Technologies",      value: 30, suffix: "+", emoji: "🛠️" },
  { label: "Biometric Systems", value: 5,  suffix: "+", emoji: "🔬" },
];

const highlights = [
  { icon: Brain,  title: "AI & Machine Learning 🧠", desc: "Building intelligent systems with TensorFlow, PyTorch and cutting-edge ML frameworks." },
  { icon: Shield, title: "Biometric Systems 🔬",     desc: "Enterprise-grade biometric attendance and access control solutions at CAMS Biometrics." },
  { icon: Cpu,    title: "Deep Learning ⚡",          desc: "Computer vision, NLP, and neural architectures powering real-world applications." },
  { icon: Code2,  title: "Full Stack Dev 💻",         desc: "End-to-end development from desktop MFC/C++ applications to modern React web apps." },
  { icon: Rocket, title: "System Design 🚀",          desc: "Scalable, maintainable architectures for high-throughput production systems." },
  { icon: Target, title: "Flutter & Mobile 📱",       desc: "Cross-platform mobile applications with real-time communication features." },
];

function PhotoCard() {
  return (
    <motion.div
      className="relative flex justify-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      {/* Outer rotating ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 320, height: 320,
          border: "2px solid transparent",
          borderTopColor: "#00f5ff",
          borderRightColor: "#a855f7",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      />
      {/* Second rotating ring (counter) */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 350, height: 350,
          border: "1px solid transparent",
          borderBottomColor: "#f59e0b",
          borderLeftColor: "#ec4899",
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      />
      {/* Third slow ring */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 380, height: 380,
          border: "1px dashed rgba(168,85,247,0.25)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />

      {/* Pulse glow rings */}
      {[0, 1].map(i => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{ width: 280, height: 280, border: "1px solid rgba(0,245,255,0.3)" }}
          animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: i * 1.25, ease: "easeOut" }}
        />
      ))}

      {/* Photo frame */}
      <motion.div
        className="relative w-64 h-64 rounded-full overflow-hidden z-10"
        style={{
          border: "3px solid rgba(168,85,247,0.6)",
          boxShadow: "0 0 40px rgba(168,85,247,0.5), 0 0 80px rgba(0,245,255,0.2), inset 0 0 30px rgba(124,58,237,0.2)",
        }}
        animate={{ boxShadow: [
          "0 0 40px rgba(168,85,247,0.5), 0 0 80px rgba(0,245,255,0.2)",
          "0 0 60px rgba(168,85,247,0.8), 0 0 120px rgba(0,245,255,0.4)",
          "0 0 40px rgba(168,85,247,0.5), 0 0 80px rgba(0,245,255,0.2)",
        ]}}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        whileHover={{ scale: 1.05 }}
      >
        <Image
          src="/sarathi.jpg"
          alt="Sarathi Kumar K"
          fill
          className="object-cover object-top"
          priority
        />
        {/* Holographic overlay on hover */}
        <motion.div
          className="absolute inset-0 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-500"
          style={{
            background: "linear-gradient(135deg, rgba(0,245,255,0.15), rgba(168,85,247,0.15), rgba(245,158,11,0.1))",
          }}
        />
      </motion.div>

      {/* Orbiting emoji badges */}
      {[
        { emoji: "🤖", angle: 30,  label: "AI" },
        { emoji: "🧠", angle: 120, label: "ML" },
        { emoji: "🔬", angle: 210, label: "Biometrics" },
        { emoji: "💻", angle: 300, label: "Dev" },
      ].map(({ emoji, angle, label }, i) => {
        const rad = (angle * Math.PI) / 180;
        const r = 155;
        return (
          <motion.div
            key={label}
            className="absolute z-20 flex flex-col items-center"
            style={{
              left: `calc(50% + ${r * Math.cos(rad)}px)`,
              top:  `calc(50% + ${r * Math.sin(rad)}px)`,
              transform: "translate(-50%, -50%)",
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.15, type: "spring" }}
            whileHover={{ scale: 1.3 }}
          >
            <div className="w-11 h-11 rounded-full flex items-center justify-center text-lg"
              style={{
                background: "rgba(10,14,26,0.9)",
                border: "1px solid rgba(168,85,247,0.5)",
                boxShadow: "0 0 14px rgba(168,85,247,0.4)",
                backdropFilter: "blur(8px)",
              }}>
              {emoji}
            </div>
            <span className="text-[9px] font-mono text-purple-400/70 mt-0.5">{label}</span>
          </motion.div>
        );
      })}

      {/* Name tag below */}
      <motion.div
        className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap z-20"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
      >
        <div className="px-4 py-1.5 rounded-full font-mono text-xs font-bold"
          style={{
            background: "rgba(10,14,26,0.95)",
            border: "1px solid rgba(0,245,255,0.3)",
            color: "#00f5ff",
            boxShadow: "0 0 16px rgba(0,245,255,0.2)",
          }}>
          ✨ Sarathi Kumar K
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      <div className="ambient-blob blob-animate w-96 h-96 opacity-10 top-0 right-0"
        style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }} />

      <div ref={ref} className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="font-mono text-cyan-400/60 text-sm tracking-widest uppercase mb-3">
            &gt; system.profile 👤
          </p>
          <h2 className="text-4xl md:text-5xl font-black gradient-text">About Me</h2>
          <div className="w-24 h-px mx-auto mt-6"
            style={{ background: "linear-gradient(90deg, transparent, #00f5ff, transparent)" }} />
        </motion.div>

        {/* Photo + Bio row */}
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-16">
          {/* Animated Photo */}
          <motion.div
            className="flex-shrink-0"
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <PhotoCard />
          </motion.div>

          {/* Bio */}
          <motion.div
            className="space-y-6 flex-1"
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="glass p-8 hud-corner space-y-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 rounded-full bg-cyan-400" style={{ boxShadow: "0 0 8px #00f5ff" }} />
                <span className="font-mono text-xs text-cyan-400/60 tracking-widest uppercase">Profile.init()</span>
              </div>
              <p className="text-white/80 leading-relaxed">
                I&apos;m <span className="text-cyan-400 font-semibold">Sarathi Kumar K</span>, a Software Developer at{" "}
                <span className="text-cyan-400 font-semibold">CAMS Biometrics</span>, specializing in AI engineering,
                machine learning, and biometric systems development.
              </p>
              <p className="text-white/70 leading-relaxed">
                My journey spans the entire spectrum — from building enterprise{" "}
                <span className="text-blue-400">desktop applications in MFC/C++</span> to designing{" "}
                <span className="text-purple-400">deep learning pipelines</span> that power intelligent decision-making.
              </p>
              <p className="text-white/70 leading-relaxed">
                I&apos;m passionate about <span className="text-cyan-400">biometric security systems</span>, computer vision,
                and crafting scalable software architectures. I believe the intersection of{" "}
                <span className="text-blue-400">AI and biometrics</span> will define the future of secure identity.
              </p>
              <p className="text-white/70 leading-relaxed">
                Outside work, I explore cutting-edge ML research, contribute to AI projects,
                and build full-stack applications that merge aesthetics with performance.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="glass p-5 text-center relative overflow-hidden group"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <div className="absolute inset-0 holographic opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="text-2xl mb-1">{stat.emoji}</div>
                  <div className="text-3xl font-black gradient-text">
                    <CountUp target={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-white/50 text-xs font-mono mt-1 tracking-wide">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Highlights grid — full width below */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          {highlights.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              className="glass p-5 group cursor-default relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.08 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: "linear-gradient(135deg, rgba(0,245,255,0.05), rgba(168,85,247,0.05))" }} />
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                style={{ background: "rgba(0,245,255,0.1)", border: "1px solid rgba(0,245,255,0.2)" }}>
                <Icon size={20} className="text-cyan-400" />
              </div>
              <h3 className="font-semibold text-sm text-white mb-2">{title}</h3>
              <p className="text-xs text-white/50 leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
