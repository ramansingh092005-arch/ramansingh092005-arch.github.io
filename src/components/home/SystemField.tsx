'use client';

import { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/lib/hooks';

export type ClusterId = 'nyayika' | 'aaspaas' | 'nagarvaani';

const CLUSTERS: { id: ClusterId; label: string; cx: number; cy: number; r: number; color: [number, number, number]; n: number }[] = [
  { id: 'nyayika', label: '01 · legal', cx: 0.46, cy: 0.28, r: 0.16, color: [222, 186, 112], n: 13 },
  { id: 'aaspaas', label: '02 · commerce', cx: 0.76, cy: 0.46, r: 0.15, color: [244, 165, 60], n: 14 },
  { id: 'nagarvaani', label: '03 · civic', cx: 0.5, cy: 0.74, r: 0.15, color: [127, 212, 230], n: 13 },
];

type Node = { x: number; y: number; ox: number; oy: number; vx: number; vy: number; c: number; r: number; hub: boolean; phase: number };
type Edge = { a: number; b: number; cross: boolean };
type Packet = { e: number; t: number; speed: number; dir: 1 | -1 };

/** Deterministic PRNG so the layout is identical on every visit. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

/**
 * The hero's living diagram: three clusters of services, one per product, exchanging packets.
 * Nodes drift and ease away from the pointer; `focus` brightens one cluster (driven by the work index).
 */
export function SystemField({ focus, className }: { focus: ClusterId | null; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const focusRef = useRef<ClusterId | null>(focus);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    focusRef.current = focus;
  }, [focus]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, dpr = 1, raf = 0, running = true, visible = true;
    const pointer = { x: -9999, y: -9999, active: false };
    const nodes: Node[] = [];
    const edges: Edge[] = [];
    const packets: Packet[] = [];
    const glow = [0, 0, 0];

    const build = () => {
      nodes.length = 0;
      edges.length = 0;
      packets.length = 0;
      const rand = rng(7);
      const s = Math.min(w, h * 1.25);
      CLUSTERS.forEach((cl, ci) => {
        const start = nodes.length;
        const cx = cl.cx * w, cy = cl.cy * h;
        nodes.push({ x: cx, y: cy, ox: cx, oy: cy, vx: 0, vy: 0, c: ci, r: 3.2, hub: true, phase: rand() * 6.28 });
        for (let i = 1; i < cl.n; i++) {
          const a = (i / (cl.n - 1)) * Math.PI * 2 + rand() * 0.5;
          const d = (0.35 + rand() * 0.65) * cl.r * s;
          const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.82;
          nodes.push({ x, y, ox: x, oy: y, vx: 0, vy: 0, c: ci, r: 1.2 + rand() * 1.4, hub: false, phase: rand() * 6.28 });
        }
        // Each node links to its nearest neighbour inside the cluster and to the hub (sparsely).
        for (let i = start + 1; i < nodes.length; i++) {
          let best = -1, bd = Infinity;
          for (let j = start; j < nodes.length; j++) {
            if (j === i) continue;
            const dd = (nodes[i].ox - nodes[j].ox) ** 2 + (nodes[i].oy - nodes[j].oy) ** 2;
            if (dd < bd) { bd = dd; best = j; }
          }
          edges.push({ a: i, b: best, cross: false });
          if (rand() < 0.45) edges.push({ a: i, b: start, cross: false });
        }
      });
      // Hubs talk to each other: the shared ideas between the products.
      const hubs = nodes.map((n, i) => (n.hub ? i : -1)).filter((i) => i >= 0);
      edges.push({ a: hubs[0], b: hubs[1], cross: true }, { a: hubs[1], b: hubs[2], cross: true }, { a: hubs[2], b: hubs[0], cross: true });
      for (let i = 0; i < 26; i++) packets.push({ e: Math.floor(rand() * edges.length), t: rand(), speed: 0.0025 + rand() * 0.004, dir: rand() > 0.5 ? 1 : -1 });
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      if (reduced) draw(0);
    };

    const fg = () => getComputedStyle(document.documentElement).getPropertyValue('--page-fg').trim() || '#ece8e0';
    let fgColor = fg();

    const draw = (time: number) => {
      const f = focusRef.current;
      CLUSTERS.forEach((cl, i) => {
        const target = f === null ? 0.5 : f === cl.id ? 1 : 0.12;
        glow[i] += (target - glow[i]) * 0.08;
      });
      ctx.clearRect(0, 0, w, h);

      // physics: spring to origin, drift, and ease away from the pointer
      for (const n of nodes) {
        const drift = reduced ? 0 : 6;
        const tx = n.ox + Math.sin(time * 0.0004 + n.phase) * drift;
        const ty = n.oy + Math.cos(time * 0.00035 + n.phase) * drift;
        n.vx += (tx - n.x) * 0.02;
        n.vy += (ty - n.y) * 0.02;
        if (pointer.active) {
          const dx = n.x - pointer.x, dy = n.y - pointer.y, d2 = dx * dx + dy * dy, R = 130;
          if (d2 < R * R) {
            const d = Math.sqrt(d2) || 1, k = (1 - d / R) * 2.2;
            n.vx += (dx / d) * k;
            n.vy += (dy / d) * k;
          }
        }
        n.vx *= 0.82;
        n.vy *= 0.82;
        n.x += n.vx;
        n.y += n.vy;
      }

      // edges
      for (const e of edges) {
        const a = nodes[e.a], b = nodes[e.b];
        if (e.cross) {
          ctx.strokeStyle = fgColor;
          ctx.globalAlpha = 0.1;
          ctx.setLineDash([2, 6]);
        } else {
          const [r, g, bl] = CLUSTERS[a.c].color;
          ctx.strokeStyle = `rgb(${r},${g},${bl})`;
          ctx.globalAlpha = 0.08 + glow[a.c] * 0.32;
          ctx.setLineDash([]);
        }
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // packets
      for (const p of packets) {
        const e = edges[p.e], a = nodes[e.a], b = nodes[e.b];
        if (!reduced) p.t += p.speed * p.dir;
        if (p.t > 1 || p.t < 0) {
          p.e = Math.floor(Math.random() * edges.length);
          p.t = p.dir > 0 ? 0 : 1;
        }
        const x = a.x + (b.x - a.x) * p.t, y = a.y + (b.y - a.y) * p.t;
        const c = e.cross ? null : CLUSTERS[a.c].color;
        ctx.globalAlpha = e.cross ? 0.55 : 0.25 + glow[a.c] * 0.75;
        ctx.fillStyle = c ? `rgb(${c[0]},${c[1]},${c[2]})` : fgColor;
        ctx.fillRect(x - 1.25, y - 1.25, 2.5, 2.5);
      }

      // nodes
      for (const n of nodes) {
        const [r, g, b] = CLUSTERS[n.c].color;
        const gl = glow[n.c];
        ctx.globalAlpha = n.hub ? 0.5 + gl * 0.5 : 0.25 + gl * 0.6;
        ctx.fillStyle = n.hub ? `rgb(${r},${g},${b})` : fgColor;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r + (n.hub ? gl * 2 : 0), 0, Math.PI * 2);
        ctx.fill();
        if (n.hub) {
          ctx.globalAlpha = 0.15 + gl * 0.35;
          ctx.strokeStyle = `rgb(${r},${g},${b})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 10 + gl * 8 + Math.sin(time * 0.002 + n.phase) * (reduced ? 0 : 1.5), 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // cluster labels (desktop only: on phones they collide with the headline, and the index names the clusters)
      if (w >= 768) {
      ctx.font = '500 10.5px ui-monospace, "JetBrains Mono", monospace';
      CLUSTERS.forEach((cl, i) => {
        const hub = nodes.find((n) => n.hub && n.c === i);
        if (!hub) return;
        ctx.globalAlpha = 0.3 + glow[i] * 0.7;
        ctx.fillStyle = fgColor;
        ctx.fillText(cl.label.toUpperCase(), hub.x + 18, hub.y - 14);
      });
      ctx.globalAlpha = 1;
      }
    };

    const loop = (t: number) => {
      if (running && visible) draw(t);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = pointer.x > -50 && pointer.y > -50 && pointer.x < w + 50 && pointer.y < h + 50;
    };
    const onTheme = new MutationObserver(() => (fgColor = fg()));
    onTheme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    if (!reduced) {
      window.addEventListener('pointermove', onMove, { passive: true });
      raf = requestAnimationFrame(loop);
    } else {
      // Static frame, but still respond to focus changes.
      const id = setInterval(() => draw(0), 60);
      return () => {
        clearInterval(id);
        ro.disconnect();
        io.disconnect();
        onTheme.disconnect();
      };
    }
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      ro.disconnect();
      io.disconnect();
      onTheme.disconnect();
    };
  }, [reduced]);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
