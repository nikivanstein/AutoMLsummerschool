// Draws the decorative network graphic behind the banner text.
(function () {
  const canvas = document.getElementById("network");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const colors = { green: "#1fa36b", teal: "#5bb8d6", pink: "#b58ac9", line: "rgba(200,180,240,0.35)" };

  // Seeded RNG so the picture is the same on every load.
  function rng(seed) {
    return function () {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
  }

  function draw() {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const r = rng(2027);

    // Dashed rings.
    const rings = [
      [0.25 * w, 0.48 * h, 0.24 * h, colors.green],
      [0.72 * w, 0.42 * h, 0.36 * h, colors.teal],
      [0.72 * w, 0.42 * h, 0.27 * h, colors.pink],
    ];
    ctx.lineWidth = 1.5;
    rings.forEach(([x, y, rad, c], i) => {
      ctx.strokeStyle = c;
      ctx.globalAlpha = 0.55;
      ctx.setLineDash(i % 2 ? [] : [6, 6]);
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Dotted arc band.
    ctx.globalAlpha = 0.8;
    for (let t = 0; t < 1; t += 0.006) {
      const a = Math.PI * (1.05 + t * 0.9);
      const x = 0.5 * w + Math.cos(a) * 0.55 * w;
      const y = 1.25 * h + Math.sin(a) * 1.1 * h;
      for (let k = 0; k < 3; k++) {
        if (r() < 0.6) {
          ctx.fillStyle = r() < 0.5 ? colors.green : colors.pink;
          ctx.fillRect(x + (r() - 0.5) * 30, y + k * 7 + (r() - 0.5) * 6, 3.5, 3.5);
        }
      }
    }

    // Network clusters.
    function cluster(cx, cy, spread, n, color) {
      const nodes = [];
      for (let i = 0; i < n; i++) {
        nodes.push([cx + (r() - 0.5) * spread * 2, cy + (r() - 0.5) * spread * 1.4]);
      }
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.7;
      ctx.lineWidth = 1.3;
      nodes.forEach((a, i) => {
        nodes.slice(i + 1).forEach((b) => {
          if (Math.hypot(a[0] - b[0], a[1] - b[1]) < spread * 0.85) {
            ctx.beginPath();
            ctx.moveTo(a[0], a[1]);
            ctx.lineTo(b[0], b[1]);
            ctx.stroke();
          }
        });
      });
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.95;
      nodes.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 3 + r() * 4, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    cluster(0.83 * w, 0.12 * h, 180, 14, colors.green);
    cluster(0.88 * w, 0.92 * h, 160, 12, colors.green);
    cluster(0.72 * w, 0.45 * h, 90, 8, colors.pink);
    cluster(0.1 * w, 0.85 * h, 110, 7, colors.teal);

    // Thin horizontal lines on the left.
    ctx.strokeStyle = colors.line;
    ctx.globalAlpha = 1;
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      const y = 0.42 * h + i * 11;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(0.16 * w, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  draw();
  let timer;
  window.addEventListener("resize", () => {
    clearTimeout(timer);
    timer = setTimeout(draw, 100);
  });
})();
