const songs = [
    {
        title: "Creep",
        artist: "Radiohead",
        cover: "https://upload.wikimedia.org/wikipedia/en/5/55/Radioheadthebends.png",
        src: "radiohead-creep.mp3"
    },
    {
        title: "Exit Music (For a Film)",
        artist: "Radiohead",
        cover: "https://i.scdn.co/image/ab67616d0000b273e36490452cad52c3e2c0b6e8",
        src: "radiohead-exitmusic.mp3"
    },
    {
        title: "Let Down",
        artist: "Radiohead",
        cover: "https://berisikradio.id/wp-content/uploads/2019/02/Radiohead.jpg",
        src: "radiohead-letdown.mp3"
    }
];

let currentIndex = 0;
const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const progress = document.getElementById("progress");

const currentTitle = document.getElementById("current-title");
const currentArtist = document.getElementById("current-artist");
const currentCover = document.getElementById("current-cover");

// Render playlist
const playlistEl = document.getElementById("playlist");
songs.forEach((song, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
        <img src="${song.cover}" alt="">
        <p>${song.title}</p>
        <small>${song.artist}</small>
    `;
    card.addEventListener("click", () => {
        currentIndex = index;
        loadSong();
        playSong();
    });
    playlistEl.appendChild(card);
});

// Load song
function loadSong() {
    const song = songs[currentIndex];
    currentTitle.textContent = song.title;
    currentArtist.textContent = song.artist;
    currentCover.src = song.cover;
    audio.src = song.src;
}
loadSong();

// Play / Pause
function playSong() {
    audio.play();
    playBtn.textContent = "⏸";
}
function pauseSong() {
    audio.pause();
    playBtn.textContent = "▶";
}

playBtn.addEventListener("click", () => {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
});

// Next / Prev
nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % songs.length;
    loadSong();
    playSong();
});

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    loadSong();
    playSong();
});

// Progress bar update
audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        progress.value = (audio.currentTime / audio.duration) * 100;
    }
});

progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});
