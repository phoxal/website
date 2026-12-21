// A single preference controls all artwork on the page.
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
const motionControls = [...document.querySelectorAll(".motion")];
function setPaused(paused) {
  document.body.classList.toggle("paused", paused);
  const label = paused ? "Play motion" : "Pause motion";
  for (const button of motionControls) {
    button.setAttribute("aria-label", label);
    button.title = label;
  }
  document.dispatchEvent(new CustomEvent("motionchange", { detail: paused }));
}
for (const button of motionControls)
  button.onclick = () => setPaused(!document.body.classList.contains("paused"));
motionPreference.onchange = () => setPaused(motionPreference.matches);
setPaused(motionPreference.matches);

// Animate only when the artwork is in view. Reduced motion starts with a still frame.
function animateArtwork(canvas, paint) {
  const ctx = canvas.getContext("2d");
  let paused = motionPreference.matches,
    visible = false,
    frame = 0,
    last = 0,
    elapsed = 0;
  let width, height;
  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    paint(ctx, width, height, elapsed, paused);
  };
  function tick(now) {
    if (now - last >= 1000 / 42) {
      elapsed += Math.min(60, now - last) / 1000;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    if (visible && !paused && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  function resize() {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(2, devicePixelRatio || 1);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    draw();
  }
  document.addEventListener("motionchange", (event) => {
    paused = event.detail;
    update();
    draw();
  });
  document.addEventListener("visibilitychange", update);
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(canvas);
  resize();
  update();
  return draw;
}
