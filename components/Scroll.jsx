"use client";
import { useEffect, useRef } from "react";
import Lenis from "lenis";

// The flight path: a weaving descent that converges on the centre line at touchdown.
const pos = (t, W, H) => [W * (0.5 + 0.34 * Math.sin(t * Math.PI * 2.5) * (1 - t)), H * (0.14 + 0.72 * t)];
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

function scramble(el) {
  const t = el.dataset.final;
  let f = 0;
  const id = setInterval(() => {
    f++;
    el.textContent = [...t].map((c, i) => (c === " " || i < f / 1.2 ? c : GLYPHS[(Math.random() * 36) | 0])).join("");
    if (f > t.length * 1.2 + 2) { el.textContent = t; clearInterval(id); }
  }, 30);
}

export default function Scroll() {
  const plane = useRef(), trail = useRef(), alt = useRef();

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = calm ? null : new Lenis({ lerp: 0.085 });
    const root = document.documentElement;
    const $ = (s) => [...document.querySelectorAll(s)];

    const update = () => {
      const W = innerWidth, H = innerHeight, y = scrollY;
      const p = Math.min(1, Math.max(0, y / (root.scrollHeight - H)));
      root.style.setProperty("--p", p.toFixed(4));
      alt.current.textContent = Math.round(36000 * (1 - p)).toLocaleString("en-GB") + " ft";

      const [x, yy] = pos(p, W, H);
      const [ax, ay] = pos(Math.max(0, p - 0.004), W, H), [bx, by] = pos(Math.min(1, p + 0.004), W, H);
      const ang = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
      plane.current.style.transform = `translate(${x}px,${yy}px) rotate(${ang}deg)`;
      let d = "";
      for (let i = 0; i <= 60; i++) { const [a, b] = pos((p * i) / 60, W, H); d += (i ? "L" : "M") + a.toFixed(1) + " " + b.toFixed(1); }
      trail.current.setAttribute("d", d);

      const hp = Math.min(1, y / H);
      $("[data-depth]").forEach((el) => {
        const k = +el.dataset.depth;
        el.style.transform = `translateY(${-hp * k * 180}px) rotate(${hp * (k - 1) * 14}deg)`;
        el.style.opacity = 1 - hp * 0.95;
      });

      $("[data-par]").forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        el.style.transform = `translateY(${(r.top + r.height / 2 - H / 2) * +el.dataset.par}px)`;
      });

      const wrap = document.querySelector("[data-h]");
      if (wrap) {
        const r = wrap.getBoundingClientRect();
        const track = wrap.querySelector(".track");
        const prog = Math.min(1, Math.max(0, -r.top / (r.height - H)));
        track.style.transform = `translateX(${-prog * Math.max(0, track.scrollWidth - W)}px)`;
      }
    };

    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      if (e.target.dataset.final) scramble(e.target);
      io.unobserve(e.target);
    }), { threshold: 0.3 });
    $("[data-reveal],[data-final],.lights").forEach((el) => io.observe(el));

    const jump = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (a && lenis) { e.preventDefault(); lenis.scrollTo(a.getAttribute("href")); }
    };
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    if (lenis) id = requestAnimationFrame(raf);

    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    document.addEventListener("click", jump);
    update();
    return () => {
      cancelAnimationFrame(id); lenis?.destroy(); io.disconnect();
      removeEventListener("scroll", update); removeEventListener("resize", update);
      document.removeEventListener("click", jump);
    };
  }, []);

  return (
    <>
      <div className="sky" /><div className="dusk" /><div className="stars" />
      <svg className="trail" aria-hidden="true"><path ref={trail} /></svg>
      <svg className="plane" ref={plane} width="64" height="32" viewBox="-24 -16 64 32" aria-hidden="true">
        <path d="M30 0 L-14 -12 L-4 0 L-14 12Z" />
      </svg>
      <div className="alt" aria-hidden="true"><small>Altitude</small><b ref={alt}>36,000 ft</b></div>
    </>
  );
}
