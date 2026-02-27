// DATE: Jan 31, 6:01 AM
const startDate = new Date("2026-01-31T06:01:00");

function updateCounter() {
  const now = new Date();
  let diff = now - startDate;

  let seconds = Math.floor(diff / 1000);
  let minutes = Math.floor(seconds / 60);
  let hours = Math.floor(minutes / 60);
  let days = Math.floor(hours / 24);
  let months = Math.floor(days / 30);

  days %= 30;
  hours %= 24;
  minutes %= 60;
  seconds %= 60;

  document.getElementById("counter").innerHTML =
    `${months} Months, ${days} Days, ${hours} Hours, ${minutes} Minutes, ${seconds} Seconds`;
}
setInterval(updateCounter, 1000);

// TYPEWRITER
function typeText(element, text, speed=40) {
  let i = 0;
  element.innerHTML = "";
  let interval = setInterval(() => {
    element.innerHTML += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(interval);
  }, speed);
}

// LYRICS

const audio = document.getElementById("music");
const lyricsDiv = document.getElementById("lyrics");

// RESTORE MUSIC TIME
let savedTime = localStorage.getItem("musicTime");
if (savedTime) {
  audio.currentTime = savedTime;
}

// SAVE MUSIC TIME
audio.addEventListener("timeupdate", () => {
  localStorage.setItem("musicTime", audio.currentTime);
});

// LYRICS HIGHLIGHT
audio.addEventListener("timeupdate", () => {
  let current = audio.currentTime;
  lyricsDiv.innerHTML = "";

  lyrics.forEach(line => {
    let span = document.createElement("div");
    span.textContent = line.text;

    if (current >= line.time && current < line.time + 5) {
      span.classList.add("highlight");
    }

    lyricsDiv.appendChild(span);
  });
});

const heartsContainer = document.querySelector(".hearts");

if (heartsContainer) {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    heartsContainer.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 6000);
  }, 500);
}