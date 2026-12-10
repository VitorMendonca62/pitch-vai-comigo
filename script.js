/* ---------- Escala do palco 1920×1080 ---------- */
const stage = document.getElementById("stage");
function fit() {
  const s = Math.min(innerWidth / 1920, innerHeight / 1080);
  stage.style.transform = `translate(-50%, -50%) scale(${s})`;
}
addEventListener("resize", fit);
fit();

/* ---------- Navegação ---------- */
const slides = [...document.querySelectorAll(".slide")];
const bar = document.getElementById("bar");
const counter = document.getElementById("counter");
const topbar = document.getElementById("topbar");
const secLabel = document.getElementById("secLabel");
const hint = document.getElementById("hint");
let cur = 0;

const dois = (n) => String(n).padStart(2, "0");

function show(n, dir = 1) {
  n = Math.max(0, Math.min(slides.length - 1, n));
  if (n === cur && slides[n].classList.contains("active")) return;
  slides[cur].classList.remove("active", "back");
  cur = n;
  const s = slides[cur];
  s.classList.toggle("back", dir < 0);
  void s.offsetWidth; // reinicia as animações de entrada
  s.classList.add("active");

  const sec = s.dataset.sec;
  topbar.classList.toggle("hide", !sec);
  secLabel.textContent = sec || "";

  bar.style.width = ((cur + 1) / slides.length) * 100 + "%";
  counter.innerHTML = `<b>${dois(cur + 1)}</b> / ${dois(slides.length)}`;
  hint.style.opacity = cur === 0 ? 1 : 0;
  history.replaceState(null, "", "#" + (cur + 1));
}
const next = () => show(cur + 1, 1);
const prev = () => show(cur - 1, -1);

addEventListener("keydown", (e) => {
  if (["ArrowRight", "PageDown", " ", "Enter"].includes(e.key)) { e.preventDefault(); next(); }
  else if (["ArrowLeft", "PageUp", "Backspace"].includes(e.key)) { e.preventDefault(); prev(); }
  else if (e.key === "Home") show(0, -1);
  else if (e.key === "End") show(slides.length - 1, 1);
  else if (e.key.toLowerCase() === "f") {
    document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  }
});
/* clique esquerdo avança · clique direito volta */
addEventListener("click", (e) => { if (e.button === 0) next(); });
addEventListener("contextmenu", (e) => { e.preventDefault(); prev(); });

const inicio = parseInt(location.hash.slice(1), 10);
show(Number.isFinite(inicio) ? inicio - 1 : 0, 1);
if (!slides[cur].classList.contains("active")) slides[cur].classList.add("active");
