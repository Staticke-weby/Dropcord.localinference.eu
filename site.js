// Úvodní scéna: šňůru jde vytáhnout a zapojit. Bez skriptu zůstane zapojená a text je celý.
document.documentElement.classList.remove("no-script");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const stage = document.querySelector(".stage");
if (stage) {
  const [prompt, answer, from, button] = [".prompt", ".answer", ".from", ".switch"].map((name) => stage.querySelector(name));
  const online = from.textContent;
  const talks = [
    [prompt.textContent, answer.textContent],
    ["Rename getData to something honest.", "It loads the invoices and also deletes the expired ones. I would split it into loadInvoices and removeExpired, then nobody deletes anything by reading."],
    ["Write a polite reminder about the unpaid invoice.", "Hello, just a quick note that invoice 2041 was due last Friday. If the payment is already on its way, please ignore this. Thank you!"],
  ];
  let turn = 0;
  let timer;
  const write = (words, count) => {
    answer.textContent = words.slice(0, count).join(" ");
    if (count < words.length) timer = setTimeout(write, 55 + Math.random() * 60, words, count + 1);
    else timer = setTimeout(next, 4200);
  };
  const start = () => {
    prompt.textContent = talks[turn][0];
    if (calm) answer.textContent = talks[turn][1];
    else write(talks[turn][1].split(" "), 0);
  };
  const next = () => { turn = (turn + 1) % talks.length; start(); };
  const plug = (on) => {
    clearTimeout(timer);
    stage.classList.toggle("off", !on);
    button.textContent = on ? "Pull the plug" : "Plug it in";
    from.textContent = on ? online : "No model connected";
    if (on) start();
  };
  button.addEventListener("click", () => plug(stage.classList.contains("off")));
  if (!calm) {
    // Scéna začne vytažená a sama se zapojí, aby bylo vidět, co šňůra dělá.
    plug(false);
    timer = setTimeout(plug, 900, true);
  }
}

// Co vidí propojovací server: pořád se měnící šifra.
const cipher = document.querySelector(".cipher");
if (cipher && !calm) {
  const signs = "0123456789abcdef";
  new IntersectionObserver(([entry]) => {
    clearInterval(cipher.timer);
    if (entry.isIntersecting) cipher.timer = setInterval(() => {
      cipher.textContent = cipher.textContent.replace(/[0-9a-f]/g, (sign) => Math.random() < .12 ? signs[Math.floor(Math.random() * 16)] : sign);
    }, 90);
  }).observe(cipher);
}
