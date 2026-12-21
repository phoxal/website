// The artwork is an abstract illustration, independent of the experimental data.
function createSculpture(stage) {
  let selected = 0,
    blend = 1,
    turn = 0,
    tilt = 0,
    toTurn = 0,
    toTilt = 0;
  const TAU = Math.PI * 2;
  const { sin, cos } = Math;

  // A continuous tube, sampled at the same locations through all five shapes.
  const rings = Array.from({ length: 260 }, (_, i) => (i / 260) * TAU);
  const bands = Array.from({ length: 50 }, (_, i) => [cos((i / 50) * TAU), sin((i / 50) * TAU)]);
  const layers = Array.from({ length: 96 }, () => []);
  const ink = layers.map((_, i) => {
    const x = i / layers.length;
    return "hsla(" + (237 - 52 * x * x) + ",91%," + (27 + 24 * x) + "%," + (0.21 + 0.76 * x) + ")";
  });
  const shapes = [
    [2, 3, 0.75, 0.22, 0.425, 0.183, 0.24],
    [1, 5, 0.75, 0.16, 0.27, 0.25, -0.38],
    [1, 2, 0.75, 0.17, 0.28, 0.249, 1.0],
    [2, 5, 0.72, 0.24, 0.31, 0.155, 0.05],
    [2, 3, 0.76, 0.19, 0.41, 0.204, -0.59],
  ];
  let morph = shapes[selected].slice();
  function draw(ctx, w, h, t, paused) {
    const r = Math.min(w, h) * 0.377;
    const cx = w * 0.5,
      cy = h * 0.5;
    turn += (toTurn - turn) * 0.08;
    tilt += (toTilt - tilt) * 0.08;
    // Interpolate corresponding cross sections to keep the curve closed.
    blend = paused ? 1 : Math.min(1, blend + 0.03);
    const smooth = blend * blend * (3 - 2 * blend);
    const target = shapes[selected];
    const sa = sin(0.23 + 0.23 * sin(t * 0.43) + tilt),
      ca = cos(0.23 + 0.23 * sin(t * 0.43) + tilt);
    const sb = sin(0.32 + 0.16 * sin(t * 0.31) + turn),
      cb = cos(0.32 + 0.16 * sin(t * 0.31) + turn);
    const spin = -0.38 + t * 0.113;
    const cs = cos(spin),
      sn = sin(spin);
    const width = r * 0.0064;
    const path = rings.map((u) => {
      let x = 0,
        y = 0,
        z = 0;
      for (const [which, k] of [
        [morph, 1 - smooth],
        [target, smooth],
      ]) {
        if (!k) continue;
        const [a, b, size, wave, depth, , phase] = which;
        const angle = a * u + phase;
        const d = size + wave * cos(b * u + t * 0.19);
        x += k * d * cos(angle);
        y += k * d * sin(angle);
        z += k * depth * sin(b * u + t * 0.19);
      }
      const x2 = x * cb - z * sb,
        z2 = x * sb + z * cb;
      const y2 = y * ca - z2 * sa;
      return [x2 * cs - y2 * sn, x2 * sn + y2 * cs, z2 * ca + y * sa];
    });
    const tube = morph[5] * (1 - smooth) + target[5] * smooth;
    const n = path.length;
    for (let i = 0; i < n; i++) {
      const [x, y, z] = path[i],
        a = path[(i + n - 1) % n],
        b = path[(i + 1) % n];
      const dx = b[0] - a[0],
        dy = b[1] - a[1],
        dz = b[2] - a[2];
      const flat = Math.hypot(dx, dy) || 1;
      const norm = Math.hypot(flat, dz);
      const ux = -dy / flat,
        uy = dx / flat,
        vx = (-uy * dz) / norm,
        vy = (ux * dz) / norm,
        vz = flat / norm;
      const phase = rings[i] * 3 + t * 0.53;
      const sp = sin(phase),
        cp = cos(phase);
      for (let j = 0; j < bands.length; j++) {
        const c = bands[j][0],
          s = bands[j][1];
        const rho = tube * (1 + 0.11 * cos((5 * j * TAU) / bands.length + 2 * rings[i] + t * 0.76));
        const p = (c * cp - s * sp) * rho,
          q = (c * sp + s * cp) * rho;
        const depth = z + q * vz;
        const x3 = x + ux * p + vx * q,
          y3 = y + uy * p + vy * q;
        const scale = r * (1 + depth * 0.12);
        const ix = Math.max(0, Math.min(95, Math.floor(43 + 37 * depth + (14 * q) / tube + 6 * x3)));
        layers[ix].push(cx + x3 * scale, cy + y3 * scale);
      }
    }
    for (let i = 0; i < layers.length; i++) {
      const layer = layers[i];
      if (!layer.length) continue;
      ctx.fillStyle = ink[i];
      ctx.beginPath();
      const dot = Math.max(0.45, width * (0.49 + i / 145));
      for (let j = 0; j < layer.length; j += 2) {
        ctx.moveTo(layer[j] + dot, layer[j + 1]);
        ctx.arc(layer[j], layer[j + 1], dot, 0, TAU);
      }
      ctx.fill();
      layer.length = 0;
    }
  }

  const redraw = animateArtwork(stage.querySelector("canvas"), draw);
  stage.onpointermove = (e) => {
    const box = stage.getBoundingClientRect();
    toTurn = ((e.clientX - box.left) / box.width - 0.5) * 1.3;
    toTilt = ((e.clientY - box.top) / box.height - 0.5) * 1.1;
  };
  stage.onpointerleave = () => {
    toTurn = 0;
    toTilt = 0;
  };

  return (next) => {
    if (next === selected) return;
    morph = shapes[selected];
    selected = next;
    blend = 0;
    redraw();
  };
}
