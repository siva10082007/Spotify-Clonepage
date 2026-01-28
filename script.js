// ===== SELECT ELEMENTS =====
const playBtn = document.getElementById("playBtn");
const audio = document.getElementById("audio");
const songTitle = document.querySelector(".song");
const artistName = document.querySelector(".artist");
const recentCards = document.querySelectorAll(".recent-card");
const pills = document.querySelectorAll(".pill");

let isPlaying = false;

// ===== PLAY / PAUSE BUTTON =====
playBtn.addEventListener("click", () => {
  if (isPlaying) {
    audio.pause();
    playBtn.textContent = "▶";
  } else {
    audio.play();
    playBtn.textContent = "⏸";
  }
  isPlaying = !isPlaying;
});

// ===== LOAD SONG WHEN CLICKING A CARD =====
recentCards.forEach(card => {
  card.addEventListener("click", () => {
    const title = card.querySelector("span").textContent;

    // Fake demo song (royalty-free sample)
    audio.src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

    songTitle.textContent = title;
    artistName.textContent = "Sample Artist";

    audio.play();
    playBtn.textContent = "⏸";
    isPlaying = true;
  });
});

// ===== FILTER PILL ACTIVE STATE =====
pills.forEach(pill => {
  pill.addEventListener("click", () => {
    pills.forEach(p => p.classList.remove("active"));
    pill.classList.add("active");
  });
});

// ===== AUTO CHANGE BUTTON WHEN SONG ENDS =====
audio.addEventListener("ended", () => {
  playBtn.textContent = "▶";
  isPlaying = false;
});
