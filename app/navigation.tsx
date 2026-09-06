"use client";
import { useEffect, useState } from "react";
const links = [["profile", "Profile"], ["research", "Research"], ["data-training", "Data & Training"], ["speaking", "Speaking"], ["recognition", "Recognition"], ["writing", "Writing"], ["career-coaching", "Career Coaching"], ["work-with-me", "Work With Me"]];
export default function Navigation() {
  const [active, setActive] = useState("profile");
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: "-15% 0px -65% 0px", threshold: 0 });
    links.forEach(([id]) => { const section = document.getElementById(id); if (section) observer.observe(section); });
    return () => observer.disconnect();
  }, []);
  return <nav className="navigation" aria-label="Main navigation"><div className="container nav-inner">{links.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setActive(id)}>{label}</a>)}</div></nav>;
}
