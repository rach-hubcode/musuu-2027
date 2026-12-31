/* =========================================================
   MUSUU'S NEW YEAR 2027 GIFT — PERSONALIZE THIS FILE
   Replace the sample notes below with your own words.
   ========================================================= */
const PERSONAL = {
  name: "Musuu",
  notes: {
    note1: "Hey you. Just a small reminder that you make more things better than you realise. I hope something makes you smile today — and if not, here's one from me. ♡",
    note2: "Take a breath, my Musuu. You don't have to figure everything out at once. I'm cheering for you, always. One little step at a time, okay?",
    note3: "No special occasion, no big reason. I just wanted you to know that you're one of my favourite parts of life. That's it. That's the note. ♡"
  },
  traits: {
    smile: { title: "That smile of yours", text: "Your smile has this quiet little superpower: it can make a normal moment feel like the best part of the day. I hope you keep finding reasons to wear it." },
    laugh: { title: "Your laugh", text: "Your laugh is genuinely one of my favourite sounds. I hope 2027 gives you a hundred new reasons to laugh until your cheeks hurt." },
    hair: { title: "Your pretty hair", text: "One of those details that makes you unmistakably you. Even the smallest things about you have a way of staying in my mind." },
    personality: { title: "Your personality", text: "I love that you're your own person — with your own way of seeing things, your own energy, and all the little sides that make you special." },
    habits: { title: "Your little habits", text: "The tiny expressions, the random things you do, the details you probably don't even notice. Those are the things that make knowing you feel lovely." },
    height: { title: "Smol Musuu™", text: "A little pocket-sized sunshine. Small in height, absolutely huge in the amount of space you take up in my heart. Sorry, the smol allegations are staying. ♡" },
    everything: { title: "Simply, you.", text: "It's not one single thing. It's the whole combination — your smile, your laugh, your thoughts, your kindness, your quirks, and all the bits that make you Jasmin." }
  }
};

const $ = (selector, parent = document) => parent.querySelector(selector);
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
const intro = $("#intro");
const modal = $("#modal");
let toastTimer;

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

$("#enterBtn").addEventListener("click", () => {
  intro.classList.add("leaving");
  setTimeout(() => intro.remove(), 1100);
  document.body.classList.add("entered");
});

$("#menuToggle").addEventListener("click", () => $("#mainNav").classList.toggle("open"));
$$('#mainNav a').forEach(link => link.addEventListener("click", () => $("#mainNav").classList.remove("open")));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
$$(".reveal").forEach(el => observer.observe(el));

function openModal(eyebrow, title, text) {
  $("#modalEyebrow").textContent = eyebrow;
  $("#modalTitle").textContent = title;
  $("#modalText").textContent = text;
  modal.hidden = false;
  $("#modalClose").focus();
}
function closeModal() { modal.hidden = true; }
$("#modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

$$(".trait-card").forEach(card => card.addEventListener("click", () => {
  const item = PERSONAL.traits[card.dataset.trait];
  if (item) openModal("A LITTLE THING I LOVE", item.title, item.text);
}));
$$(".envelope-card").forEach(card => card.addEventListener("click", () => {
  const text = PERSONAL.notes[card.dataset.note];
  openModal("SEALED WITH A LITTLE LOVE", card.querySelector("b").textContent, text);
}));

// Nepal time countdown: Nepal is UTC+05:45. This fixed ISO timestamp
// remains correct regardless of the visitor's device timezone.
const newYearNepal = new Date("2027-01-01T00:00:00+05:45").getTime();
function updateCountdown() {
  const diff = newYearNepal - Date.now();
  if (diff <= 0) {
    ["days","hours","minutes","seconds"].forEach(id => $("#" + id).textContent = "00");
    $("#countdownMessage").textContent = "Happy New Year, Musuu! 2027 is here. ✨";
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000) % 24;
  const minutes = Math.floor(diff / 60000) % 60;
  const seconds = Math.floor(diff / 1000) % 60;
  $("#days").textContent = String(days).padStart(2,"0");
  $("#hours").textContent = String(hours).padStart(2,"0");
  $("#minutes").textContent = String(minutes).padStart(2,"0");
  $("#seconds").textContent = String(seconds).padStart(2,"0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

$("#blowBtn").addEventListener("click", blowCandles);
function blowCandles() {
  $("#cakeScene").classList.add("blown");
  $("#micStatus").textContent = "Wish made. I hope it comes true. ♡";
  showToast("Candles out — make that wish, Musuu ✨");
}
let audioStream = null;
$("#micBtn").addEventListener("click", async () => {
  if (!navigator.mediaDevices?.getUserMedia) {
    $("#micStatus").textContent = "Microphone isn't available here — use the candle button instead.";
    return;
  }
  try {
    $("#micStatus").textContent = "Listening... give the candles a little blow.";
    audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const context = new AudioCtx();
    const source = context.createMediaStreamSource(audioStream);
    const analyser = context.createAnalyser();
    analyser.fftSize = 256;
    source.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);
    let attempts = 0;
    const listen = () => {
      analyser.getByteFrequencyData(data);
      const volume = data.reduce((a,b) => a+b, 0) / data.length;
      if (volume > 34) {
        audioStream.getTracks().forEach(track => track.stop());
        context.close();
        blowCandles();
      } else if (++attempts < 150) {
        requestAnimationFrame(listen);
      } else {
        audioStream.getTracks().forEach(track => track.stop());
        context.close();
        $("#micStatus").textContent = "Didn't catch a blow — tap the button instead. ♡";
      }
    };
    listen();
  } catch (err) {
    $("#micStatus").textContent = "Mic permission was unavailable — tap the candle button instead.";
  }
});

$("#wishBtn").addEventListener("click", () => {
  $("#wishReveal").classList.toggle("show");
  $("#wishBtn").textContent = $("#wishReveal").classList.contains("show") ? "Keep this wish close ♡" : "Reveal your wish ↗";
});
$("#secretTrigger").addEventListener("click", () => {
  openModal("A SECRET JUST FOR YOU", "Psst, Musuu…", "If you made it all the way here, you deserve another sunflower. 🌻 And one more reminder: you are loved, appreciated, and very, very special to me. Happy 2027, Jasmin. ♡");
});

$("#letterEnvelope").addEventListener("click", () => {
  const paper = $("#letterPaper");
  const opened = paper.classList.toggle("open");
  $("#letterEnvelope").setAttribute("aria-expanded", String(opened));
  paper.setAttribute("aria-hidden", String(!opened));
  $("#letterEnvelope").classList.toggle("opened", opened);
  $("#letterEnvelope .letter-open-hint").textContent = opened ? "your letter is open ♡" : "tap to open ♡";
  if (opened) setTimeout(() => paper.scrollIntoView({behavior:"smooth", block:"center"}), 120);
});

// Tiny star field, intentionally light-weight and responsive.
const canvas = $("#sky");
const ctx = canvas.getContext("2d");
let stars = [];
function resizeSky() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  canvas.style.width = innerWidth + "px"; canvas.style.height = innerHeight + "px";
  ctx.setTransform(dpr,0,0,dpr,0,0);
  stars = Array.from({length: Math.min(100, Math.floor(innerWidth/12))}, () => ({
    x: Math.random()*innerWidth, y: Math.random()*innerHeight,
    r: Math.random()*1.4+.25, phase: Math.random()*Math.PI*2, speed: .008+Math.random()*.018
  }));
}
function drawStars() {
  ctx.clearRect(0,0,innerWidth,innerHeight);
  const t = performance.now() / 1000;
  for (const s of stars) {
    const alpha = .25 + (Math.sin(t*s.speed*35+s.phase)+1)*.3;
    ctx.fillStyle = `rgba(225,235,255,${alpha})`;
    ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2); ctx.fill();
  }
  requestAnimationFrame(drawStars);
}
window.addEventListener("resize", resizeSky);
resizeSky(); drawStars();
