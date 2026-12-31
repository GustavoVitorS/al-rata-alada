"use strict";
const $ = (s) => document.querySelector(s);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const glyphs = "!?/<>#_+*^0198:";
const pick = () => glyphs[Math.floor(Math.random() * glyphs.length)];
const messages = {
  en: {
    trace: [
      ">> TRACEROUTE RATAALADA.COM",
      "  01  EAST-END   [•••]  12ms",
      "  02  NARROWS    [•••]  39ms",
      "  03  OLD-TOWER  [•••]  07ms",
      ">> PRIVATE CHANNEL OPEN_",
    ],
    intro: "What is it, what is it?",
    riddle: "It belongs to you but is used by other people.",
    demand: "what is it?",
    answer: "answer me!",
    send: "SEND",
    hint: "HINT",
    skip: "SKIP",
    again: "RECONNECT",
    audio: "SOUND",
    hints: [
      "You hear it when someone calls you.",
      "It appears next to your photo on an ID.",
    ],
    wrong: "Try again… if you can answer.",
    empty: "Type an answer first.",
    connected: "CONNECTED",
    boot: "CONNECTING",
    solved: "SOLVED",
    tries: "ATTEMPTS",
    title: "You knew it all along.",
    last: "There s still a long way to go to find out the truth.",
  },
  pt: {
    trace: [
      ">> TRACEROUTE RATAALADA.COM",
      "  01  EAST-END   [•••]  12ms",
      "  02  NARROWS    [•••]  39ms",
      "  03  OLD-TOWER  [•••]  07ms",
      ">> CANAL PRIVADO ABERTO_",
    ],
    intro: "O que é, o que é?",
    riddle: "Pertence a você, mas é usado por outras pessoas.",
    demand: "O que é?",
    answer: "Responda!",
    send: "ENVIAR",
    hint: "DICA",
    skip: "PULAR",
    again: "RECONECTAR",
    audio: "SOM",
    hints: [
      "Você escuta quando alguém chama você.",
      "Aparece ao lado da sua foto no RG.",
    ],
    wrong: "Tente de novo… se conseguir responder.",
    empty: "Digite uma resposta primeiro.",
    connected: "CONECTADO",
    boot: "CONECTANDO",
    solved: "RESOLVIDO",
    tries: "TENTATIVAS",
    title: "Você sabia desde o começo.",
    last: "Ainda falta muito para descobrir a verdade.",
  },
};
let lang = "en",
  stage = "boot",
  tries = 0,
  hint = 0,
  feedback = "",
  timer,
  animation;
let audio,
  sound = false;
const msg = () => messages[lang];
const bracket = (s) => "[ " + s + " ]";
function beep(freq = 640, duration = 0.035) {
  if (!sound || !audio) return;
  const osc = audio.createOscillator(),
    gain = audio.createGain(),
    now = audio.currentTime;
  osc.type = "triangle";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.042, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(now + duration);
}
function decode(line) {
  cancelAnimationFrame(animation);
  const title = $("h1");
  title.setAttribute("aria-label", line);
  if (reduced.matches) {
    title.textContent = line;
    return;
  }
  const start = performance.now();
  function draw(now) {
    const n = Math.floor((now - start) / 18);
    title.textContent = Array.from(line, (ch, i) =>
      i < n || ch === " " ? ch : pick(),
    ).join("");
    if (n < line.length) animation = requestAnimationFrame(draw);
  }
  animation = requestAnimationFrame(draw);
}
function controls() {
  const m = msg();
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  $("#lang").textContent = bracket(lang === "en" ? "PT-BR" : "EN");
  $("#sound").textContent = bracket(m.audio + (sound ? " ON" : " OFF"));
  $("#sound").setAttribute("aria-pressed", sound);
  $("#skip").textContent = bracket(m.skip);
  $("#status").textContent = m[stage];
  $("#counter").textContent = m.tries + " / " + String(tries).padStart(2, "0");
  $("#hint").textContent = bracket(m.hint + " " + ((hint % 2) + 1) + "/2");
  $("output").textContent =
    feedback === "hint" ? m.hints[hint - 1] : m[feedback] || "";
  $("output").className = feedback === "wrong" ? "error" : "";
}
function show() {
  clearTimeout(timer);
  if (stage === "boot") stage = "connected";
  const m = msg(),
    solved = stage === "solved";
  controls();
  $("#trace").textContent = m.trace.join("\n");
  $("#skip").hidden = true;
  $("article").hidden = false;
  $("#challenge").hidden = solved;
  $("#ending").hidden = !solved;
  $("#tag").textContent = solved ? "< ? >" : m.intro;
  decode(solved ? m.title : m.riddle);
  $("#demand").textContent = m.demand;
  $("#answer").placeholder = m.answer;
  $("#answer").setAttribute("aria-label", m.answer);
  $("#send").textContent = bracket(m.send);
  $("#last").textContent = m.last;
  $("#again").textContent = bracket(m.again);
}
function start() {
  clearTimeout(timer);
  cancelAnimationFrame(animation);
  stage = "boot";
  tries = hint = 0;
  feedback = "";
  $("#answer").value = "";
  $("article").hidden = true;
  $("#skip").hidden = false;
  controls();
  if (reduced.matches) return show();
  let n = 0;
  function step() {
    $("#trace").textContent = msg().trace.slice(0, ++n).join("\n");
    beep(240 + n * 80);
    timer = setTimeout(n === 5 ? show : step, 320);
  }
  step();
}
$("#skip").onclick = show;
$("#again").onclick = start;
$("#lang").onclick = () => {
  lang = lang === "en" ? "pt" : "en";
  show();
};
$("#sound").onclick = () => {
  if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)();
  audio.resume();
  sound = !sound;
  controls();
  beep();
};
$("#hint").onclick = () => {
  hint = (hint % 2) + 1;
  feedback = "hint";
  controls();
  beep(490);
};
$("#answer").oninput = () => {
  beep(400 + Math.random() * 200, 0.018);
};
const accepted = new Set([
  "name",
  "a name",
  "the name",
  "your name",
  "my name",
  "our name",
  "ones name",
  "your own name",
  "my own name",
  "nome",
  "o nome",
  "meu nome",
  "seu nome",
  "o meu nome",
  "o seu nome",
  "nosso nome",
  "teu nome",
  "o teu nome",
  "meu proprio nome",
  "seu proprio nome",
]);
$("form").onsubmit = (e) => {
  e.preventDefault();
  const input = $("#answer");
  const value = input.value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/^(?:it is |its |the answer is |a resposta e |e )/, "");
  if (!value) {
    feedback = "empty";
    controls();
    input.focus();
    return;
  }
  tries++;
  if (accepted.has(value)) {
    stage = "solved";
    feedback = "";
    input.value = "";
    input.blur();
    show();
    $("#again").focus({ preventScroll: true });
    beep(850, 0.25);
  } else {
    feedback = "wrong";
    controls();
    input.focus();
    input.select();
    beep(115, 0.22);
  }
};
start();

// A locally drawn stencil turns the punctuation into a field of changing type.
const canvas = $("canvas"),
  g = canvas.getContext("2d");
const stamp = document.createElement("canvas");
stamp.width = 480;
stamp.height = 580;
const pen = stamp.getContext("2d");
pen.strokeStyle = "white";
pen.lineWidth = 69;
pen.beginPath();
pen.moveTo(115, 203);
pen.bezierCurveTo(128, 22, 407, 57, 355, 219);
pen.bezierCurveTo(340, 272, 233, 273, 229, 359);
pen.lineTo(228, 389);
pen.stroke();
pen.fillRect(191, 432, 69, 69);
const mask = pen.getImageData(0, 0, 480, 580).data;
const cells = [];
for (let y = 15; y < 570; y += 11)
  for (let x = 5; x < 475; x += 8) {
    const inside = mask[4 * (y * 480 + x) + 3] > 0;
    if (inside || Math.random() < 0.052)
      cells.push({ x, y, inside, ch: pick(), level: Math.random() });
  }
function symbol(now = 0) {
  g.clearRect(0, 0, 480, 580);
  g.save();
  g.translate(240, 290);
  g.strokeStyle = "#86ff80";
  for (let i = 0; i < 120; i++) {
    const a = (i * Math.PI) / 60;
    g.globalAlpha = i % 5 ? 0.27 : 0.67;
    g.beginPath();
    g.moveTo(213 * Math.cos(a), 213 * Math.sin(a));
    const r = i % 5 ? 216 : 225;
    g.lineTo(r * Math.cos(a), r * Math.sin(a));
    g.stroke();
  }
  g.globalAlpha = 0.28;
  g.setLineDash([4, 8]);
  g.lineDashOffset = now / 150;
  g.beginPath();
  g.arc(0, 0, 200, 0, Math.PI * 2);
  g.stroke();
  g.restore();
  g.font = "bold 13px monospace";
  g.fillStyle = "#9cff80";
  const scan = (now * 0.095) % 640;
  for (const d of cells) {
    if (Math.random() < 0.035) d.ch = pick();
    const lit = Math.abs(d.y - scan) < 15;
    g.globalAlpha = d.inside ? 0.42 + d.level * 0.58 : 0.06 + d.level * 0.21;
    if (lit) g.globalAlpha = Math.min(1, g.globalAlpha * 1.7);
    g.fillText(d.ch, d.x + (lit ? 4 : 0), d.y + 4);
  }
  g.globalAlpha = 1;
}
let artTimer;
function refresh() {
  clearInterval(artTimer);
  symbol();
  if (!reduced.matches && !document.hidden)
    artTimer = setInterval(() => symbol(performance.now()), 110);
}
reduced.onchange = () => {
  refresh();
  show();
};
document.onvisibilitychange = refresh;
refresh();
