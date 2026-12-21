const article = document.querySelector("article");
const ideas = [
  [
    "Our North Star",
    "One brain.<br>One continuous <br><em>life.</em>",
    article.querySelector("p").innerHTML,
  ],
  [
    "Experience",
    "A lifetime of <br><em>knowledge.</em>",
    "Imagine a robot that can transfer what it learned years ago to a task it has never attempted. Each new experience gives it another way to use what it knows.",
  ],
  [
    "Sleep",
    "A mind at <br><em>rest.</em>",
    "During sleep, a robot could revisit today’s experiences alongside older memories, strengthening what it knows and finding new connections.",
  ],
  [
    "Curiosity",
    "Even when <br>nobody is <br><em>teaching.</em>",
    "A robot that can predict what will happen next can also notice when it’s wrong. Could that surprise guide what it explores, even when nobody is teaching it?",
  ],
  [
    "Self-education",
    "Learning <br><em>how to learn.</em>",
    "Our ambition is a robot that helps shape its own education. In time it could decide what to practise, where to seek guidance and which questions to ask.",
  ],
];
const buttons = [...document.querySelectorAll(".chapters button")];
const stage = document.querySelector(".sculpture");
const controls = document.querySelector(".controls");
const changeForm = createSculpture(stage);
const slider = document.querySelector(".vision");
let selected = 0;

function select(index) {
  const next = (index + ideas.length) % ideas.length;
  if (next === selected) return;
  selected = next;
  const [label, headline, description] = ideas[selected];
  buttons.forEach((button, i) => button.setAttribute("aria-pressed", i === selected));
  controls.dataset.page = buttons[selected].querySelector(".name").textContent;
  article.querySelector("#label").textContent = label;
  article.querySelector("h1").innerHTML = headline;
  article.querySelector("p").innerHTML = description;
  article.getAnimations().forEach((animation) => animation.cancel());
  if (!document.body.classList.contains("paused")) {
    article.animate(
      [
        { opacity: 0.1, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 480, easing: "ease-out" },
    );
  }
  changeForm(selected);
}

buttons.forEach((button, index) => (button.onclick = () => select(index)));
document.querySelectorAll(".arrows button").forEach((button, index) => {
  button.onclick = () => select(selected + (index ? 1 : -1));
});
document.querySelector(".brand").onclick = () => select(0);
document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  if (slider.getBoundingClientRect().bottom < innerHeight * 0.5) return;
  event.preventDefault();
  select(selected + (event.key === "ArrowRight" ? 1 : -1));
  if (buttons.includes(event.target)) buttons[selected].focus({ preventScroll: true });
});

// Extend the sculpture's dot pattern into a ribbon as the reader scrolls.
const ribbon = document.querySelector(".ribbon canvas");
const ribbonInk = ribbon.getContext("2d");
function renderRibbon() {
  const box = ribbon.getBoundingClientRect();
  if (box.bottom < 0 || box.top > innerHeight || !box.width) return;
  const w = box.width,
    h = box.height,
    ratio = Math.min(2, devicePixelRatio || 1);
  if (ribbon.width !== Math.round(w * ratio) || ribbon.height !== Math.round(h * ratio)) {
    ribbon.width = Math.round(w * ratio);
    ribbon.height = Math.round(h * ratio);
  }
  const phase = document.body.classList.contains("paused") ? 0 : (box.top / innerHeight - 0.47) * 2.4;
  const ctx = ribbonInk;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, w, h);
  const step = Math.max(3, w / 156);
  const radius = step * 0.22;
  for (let j = 0; j < 26; j++) {
    const v = j / 25;
    ctx.fillStyle = "hsla(" + (226 - 26 * v) + ",83%,52%," + (0.76 - 0.47 * v) + ")";
    ctx.beginPath();
    for (let x = step; x < w; x += step) {
      const t = x / w;
      const wave = Math.sin(t * 8.6 + v * 3 + phase) * 0.28 + Math.cos(t * 5 - v * 4 + phase) * 0.17;
      const y = h * (0.5 + wave * Math.sin(Math.PI * t) + (v - 0.5) * 0.095);
      ctx.moveTo(x + radius, y);
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
    }
    ctx.fill();
  }
}
new ResizeObserver(renderRibbon).observe(ribbon);
addEventListener("scroll", renderRibbon, { passive: true });
document.addEventListener("motionchange", renderRibbon);
renderRibbon();
