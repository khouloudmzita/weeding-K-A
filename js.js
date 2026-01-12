// Countdown
const weddingDate = new Date("June 7, 2026 20:00:00").getTime();
const countdownEl = document.getElementById("countdown");

setInterval(() => {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((distance / (1000 * 60)) % 60);

  countdownEl.innerHTML = `${days} days · ${hours} hours · ${minutes} minutes`;
}, 1000);

// RSVP
function confirmAttendance() {
  document.getElementById("rsvp").innerText =
    "Thank you for confirming 💍 We can't wait to see you!";
}
