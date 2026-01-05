const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const playlistEl = document.getElementById("playlist");

const songs = [
  {
    title: "Sample Song 1",
    artist: "Artist One",
    src: "songs/song1.mp3"
  },
  {
    title: "Sample Song 2",
    artist: "Artist Two",
    src: "songs/song2.mp3"
  }
];

let currentIndex = 0;

/* Load Song */
function loadSong(index) {
  const song = songs[index];
  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;
  highlightPlaylist();
}

/* Play / Pause */
function togglePlay() {
  audio.paused ? audio.play() : audio.pause();
}

/* Next / Previous */
function nextSong() {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
  audio.play();
}

function prevSong() {
  currentIndex =
    (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  audio.play();
}

/* Progress */
audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
  updateTime();
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

/* Volume */
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

/* Time */
audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100 || 0;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

function formatTime(time) {
  if (isNaN(time)) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

/* Playlist */
function createPlaylist() {
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = song.title;
    li.onclick = () => {
      currentIndex = index;
      loadSong(index);
      audio.play();
    };
    playlistEl.appendChild(li);
  });
}

function highlightPlaylist() {
  [...playlistEl.children].forEach((li, index) => {
    li.classList.toggle("active", index === currentIndex);
  });
}

/* Autoplay */
audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audio.duration);
});

/* Init */
createPlaylist();
loadSong(currentIndex);
volume.value = 0.7;
audio.volume = 0.7;


const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  themeBtn.textContent = document.body.classList.contains("dark")
    ? "☀️ Light Mode"
    : "🌙 Dark Mode";
});
