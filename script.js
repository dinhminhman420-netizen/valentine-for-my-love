let messageIndex = 0;
const messages = [
  "No 😐",
  "Are you sure?",
  "Really sure?",
  "Think again 😢",
  "Pleaseee 🥺",
  "Don't do this to me 😭"
];

function handleNoClick() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");
  const note = document.getElementById("note");

  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  if (note) note.textContent = "Huhu… choose Yes đi mà 🧸💖";

  const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = `${currentSize * 1.25}px`;
}

function handleYesClick() {
  bounceBear();
  heartBurst();
  confettiBurst();          // bùng icon bay từ dưới lên
  openModal();
  modalIconBurst();         // ✅ bùng icon quanh popup (mới)
}

/* ---------- Popup controls ---------- */
function openModal() {
  const modal = document.getElementById("modal");
  if (!modal) return;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  const modal = document.getElementById("modal");
  if (!modal) return;
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

function goToLovePage() {
  window.location.href = "love.html";
}

/* ---------- Cute effects ---------- */
function bounceBear() {
  const bear = document.querySelector(".bear");
  if (!bear) return;
  bear.classList.remove("bounce");
  void bear.offsetWidth; // restart animation
  bear.classList.add("bounce");
}

/* Tim bay (dùng class .heart trong CSS) */
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "💖" : "💗";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (18 + Math.random() * 18) + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 4000);
}

function heartBurst() {
  for (let i = 0; i < 26; i++) setTimeout(createHeart, i * 45);
}

/* Icon bay từ dưới lên (confetti kiểu emoji) */
function confettiBurst() {
  const emojis = ["✨","💖","💗","🌸","🫶","🥰"];
  const count = 28;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("div");
    piece.className = "heart"; // reuse fly animation
    piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];

    piece.style.left = (Math.random() * 100) + "vw";
    piece.style.fontSize = (16 + Math.random() * 22) + "px";
    piece.style.bottom = (10 + Math.random() * 20) + "px";

    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 4000);
  }
}

/* ✅ Bùng icon quanh popup (giống hồi nãy bạn thích) */
function modalIconBurst() {
  const modalBox = document.querySelector(".modal-box");
  if (!modalBox) return;

  const rect = modalBox.getBoundingClientRect();
  const icons = ["🧸","💖","💗","✨","🌸","🫶","🥰","💌"];
  const count = 32;

  for (let i = 0; i < count; i++) {
    const el = document.createElement("div");
    el.className = "heart"; // dùng sẵn animation fly
    el.textContent = icons[Math.floor(Math.random() * icons.length)];

    // xuất phát quanh popup (random gần popup)
    const x = rect.left + rect.width / 2 + (Math.random() * 220 - 110);
    el.style.left = x + "px";

    // xuất phát ở khoảng giữa popup (để bùng ra đẹp)
    const startBottom = window.innerHeight - (rect.top + rect.height / 2);
    el.style.bottom = (startBottom + (Math.random() * 40 - 20)) + "px";

    el.style.fontSize = (18 + Math.random() * 18) + "px";

    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }
}

/* Tim bay liên tục (nhẹ cho điện thoại) */
setInterval(() => createHeart(), 650);
