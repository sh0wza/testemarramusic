"use client";
import { useEffect, useRef, useState } from "react";

interface CounterProps {
  from: number;
  to: number;
  duration: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export default function Counter({
  from,
  to,
  duration,
  prefix = "",
  suffix = "",
  label,
}: CounterProps) {
  const [value, setValue] = useState(from);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const steps = 60;
    const increment = (to - from) / steps;
    const interval = duration / steps;
    let current = from;
    const timer = setInterval(() => {
      current += increment;
      if (current >= to) {
        setValue(to);
        clearInterval(timer);
      } else {
        setValue(Math.round(current));
      }
    }, interval);
    return () => clearInterval(timer);
  }, [started, from, to, duration]);

  return (
    <div ref={ref} className="flex flex-col items-start gap-1">
      <div
        className="text-5xl md:text-6xl font-bold text-black leading-none"
        style={{ fontFamily: "var(--font-monument)" }}
      >
        {prefix}
        {value.toLocaleString("pt-BR")}
        {suffix}
      </div>
      <div
        className="text-sm font-semibold text-black leading-tight"
        style={{ fontFamily: "var(--font-montserrat)" }}
        dangerouslySetInnerHTML={{ __html: label }}
      />
    </div>
  );
}
