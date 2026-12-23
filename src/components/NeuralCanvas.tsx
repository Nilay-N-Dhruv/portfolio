
import { useEffect, useRef } from 'react';

interface NeuralNode {
  x: number;
  y: number;
  layer: number;
  radius: number;
  pulse: number;
}

interface SignalPulse {
  from: number;
  to: number;
  t: number;
  speed: number;
}

export function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', {
      alpha: true,
      desynchronized: true,
    });

    if (!ctx) return;

    const layerCounts = [4, 6, 6, 4];

    let nodes: NeuralNode[] = [];
    let edges: Array<[number, number]> = [];
    let pulses: SignalPulse[] = [];

    let width = 0;
    let height = 0;

    let mouseX = -999;
    let mouseY = -999;

    let rafId = 0;
    let lastPulseSpawn = 0;
    let running = true;

    function buildNetwork() {
      const rect = canvas.getBoundingClientRect();

      const parentRect =
        canvas.parentElement?.getBoundingClientRect();

      width = Math.max(
        rect.width,
        parentRect?.width ?? 0,
        1
      );

      height = Math.max(
        rect.height,
        parentRect?.height ?? 0,
        1
      );

      const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
      );

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      edges = [];

      const layerGroups: number[][] = [];

      const padX = width * 0.14;
      const padTop = height * 0.12;
      const usableH = height * 0.64;

      layerCounts.forEach((count, lIdx) => {
        const group: number[] = [];

        const x =
          padX +
          ((width - padX * 2) * lIdx) /
            (layerCounts.length - 1);

        for (let i = 0; i < count; i++) {
          const y =
            count === 1
              ? padTop + usableH / 2
              : padTop +
                (usableH * i) / (count - 1);

          group.push(nodes.length);

          nodes.push({
            x,
            y,
            layer: lIdx,
            radius: 6,
            pulse: 0,
          });
        }

        layerGroups.push(group);
      });

      for (
        let l = 0;
        l < layerGroups.length - 1;
        l++
      ) {
        for (const from of layerGroups[l]) {
          for (const to of layerGroups[l + 1]) {
            edges.push([from, to]);
          }
        }
      }
    }

    function spawnWave() {
      const firstLayer = edges.filter(
        ([from]) => nodes[from]?.layer === 0
      );

      for (
        let i = 0;
        i < Math.min(5, firstLayer.length);
        i++
      ) {
        const edge =
          firstLayer[
            Math.floor(Math.random() * firstLayer.length)
          ];

        if (edge) {
          pulses.push({
            from: edge[0],
            to: edge[1],
            t: 0,
            speed: 0.018 + Math.random() * 0.014,
          });
        }
      }
    }

    function draw(now: number) {
      if (!running) return;

      ctx.save();

      ctx.clearRect(0, 0, width, height);

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';

      // Subtle architectural dot grid
      ctx.fillStyle = 'rgba(26, 115, 232, 0.08)';

      for (let gx = 20; gx < width; gx += 32) {
        for (let gy = 20; gy < height; gy += 32) {
          ctx.beginPath();
          ctx.arc(gx, gy, 1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Continuous signal spawning
      if (now - lastPulseSpawn > 950) {
        lastPulseSpawn = now;

        const pick =
          edges[Math.floor(Math.random() * edges.length)];

        if (pick) {
          pulses.push({
            from: pick[0],
            to: pick[1],
            t: 0,
            speed: 0.015 + Math.random() * 0.012,
          });
        }
      }

      // Draw neural connections
      for (const [a, b] of edges) {
        const nA = nodes[a];
        const nB = nodes[b];

        const dA = Math.hypot(
          mouseX - nA.x,
          mouseY - nA.y
        );

        const dB = Math.hypot(
          mouseX - nB.x,
          mouseY - nB.y
        );

        const near = dA < 75 || dB < 75;

        ctx.strokeStyle = near
          ? 'rgba(26, 115, 232, 0.45)'
          : 'rgba(218, 220, 224, 0.85)';

        ctx.lineWidth = near ? 1.5 : 0.9;

        ctx.beginPath();
        ctx.moveTo(nA.x, nA.y);
        ctx.lineTo(nB.x, nB.y);
        ctx.stroke();
      }

      // Animate signal pulses
      const nextPulses: SignalPulse[] = [];

      for (const p of pulses) {
        p.t += p.speed;

        if (p.t >= 1) {
          const target = nodes[p.to];

          if (target) {
            target.pulse = 1;

            const outgoing = edges.filter(
              ([from]) => from === p.to
            );

            if (
              outgoing.length &&
              Math.random() < 0.65 &&
              nextPulses.length < 18
            ) {
              const chosen =
                outgoing[
                  Math.floor(
                    Math.random() * outgoing.length
                  )
                ];

              nextPulses.push({
                from: chosen[0],
                to: chosen[1],
                t: 0,
                speed: p.speed,
              });
            }
          }

          continue;
        }

        const nA = nodes[p.from];
        const nB = nodes[p.to];

        const px =
          nA.x + (nB.x - nA.x) * p.t;

        const py =
          nA.y + (nB.y - nA.y) * p.t;

        // Signal core
        ctx.fillStyle = 'rgba(26, 115, 232, 0.95)';

        ctx.beginPath();
        ctx.arc(px, py, 3.6, 0, Math.PI * 2);
        ctx.fill();

        // Signal glow
        ctx.fillStyle = 'rgba(66, 133, 244, 0.25)';

        ctx.beginPath();
        ctx.arc(px, py, 8, 0, Math.PI * 2);
        ctx.fill();

        nextPulses.push(p);
      }

      pulses = nextPulses;

      // Draw neural nodes
      for (const n of nodes) {
        n.pulse = Math.max(
          0,
          n.pulse - 0.035
        );

        const dist = Math.hypot(
          mouseX - n.x,
          mouseY - n.y
        );

        const hover = dist < 44;

        const r =
          n.radius +
          (hover ? 2.5 : 0) +
          n.pulse * 3;

        // Node glow
        if (n.pulse > 0.05 || hover) {
          ctx.fillStyle =
            `rgba(26, 115, 232, ${
              0.14 + n.pulse * 0.16
            })`;

          ctx.beginPath();
          ctx.arc(
            n.x,
            n.y,
            r + 6,
            0,
            Math.PI * 2
          );
          ctx.fill();
        }

        // Node body
        ctx.fillStyle =
          hover || n.pulse > 0.25
            ? '#1A73E8'
            : '#FFFFFF';

        ctx.strokeStyle = '#1A73E8';
        ctx.lineWidth = 2;

        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();

      // Keep animation running on desktop and mobile
      rafId = requestAnimationFrame(draw);
    }

    function resizeCanvas() {
      buildNetwork();

      // Restart drawing after dimensions change
      if (running) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(draw);
      }
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();

      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const onLeave = () => {
      mouseX = -999;
      mouseY = -999;
    };

    const onClick = () => {
      spawnWave();
    };

    buildNetwork();
    spawnWave();

    // Start continuous animation
    rafId = requestAnimationFrame(draw);

    // Watch canvas size changes
    const resizeObserver = new ResizeObserver(
      resizeCanvas
    );

    resizeObserver.observe(
      canvas.parentElement ?? canvas
    );

    window.addEventListener(
      'resize',
      resizeCanvas
    );

    canvas.addEventListener(
      'pointermove',
      onMove
    );

    canvas.addEventListener(
      'pointerleave',
      onLeave
    );

    canvas.addEventListener(
      'click',
      onClick
    );

    return () => {
      running = false;

      cancelAnimationFrame(rafId);

      resizeObserver.disconnect();

      window.removeEventListener(
        'resize',
        resizeCanvas
      );

      canvas.removeEventListener(
        'pointermove',
        onMove
      );

      canvas.removeEventListener(
        'pointerleave',
        onLeave
      );

      canvas.removeEventListener(
        'click',
        onClick
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block cursor-pointer"
      aria-label="Interactive neural network visualization — click to send a signal wave"
    />
  );
}
