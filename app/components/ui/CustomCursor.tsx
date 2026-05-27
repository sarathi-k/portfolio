"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const mainRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const main = mainRef.current;
    const trail = trailRef.current;
    if (!main || !trail) return;

    let mx = -100, my = -100;
    let tx = -100, ty = -100;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      main.style.left = mx - 5 + "px";
      main.style.top = my - 5 + "px";
    };

    const animate = () => {
      tx += (mx - tx) * 0.15;
      ty += (my - ty) * 0.15;
      trail.style.left = tx - 15 + "px";
      trail.style.top = ty - 15 + "px";
      requestAnimationFrame(animate);
    };

    const onEnter = () => {
      main.style.transform = "scale(2)";
      trail.style.transform = "scale(1.5)";
      trail.style.borderColor = "rgba(0,245,255,0.8)";
    };
    const onLeave = () => {
      main.style.transform = "scale(1)";
      trail.style.transform = "scale(1)";
      trail.style.borderColor = "rgba(0,245,255,0.4)";
    };

    window.addEventListener("mousemove", onMove);
    document.querySelectorAll("a,button,input,textarea,[data-cursor]").forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });
    animate();

    return () => {
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      <div ref={mainRef} className="cursor-main" />
      <div ref={trailRef} className="cursor-trail" />
    </>
  );
}
