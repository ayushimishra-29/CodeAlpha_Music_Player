const songs = [{
        title: "Night Lo-fi",
        artist: "Lo-fi Dreams",
        src: "songs/song1.mp3",
        cover: "images/cover1.jpg"
    },
    {
        title: "Moonlight Piano",
        artist: "Calm Notes",
        src: "songs/song2.mp3",
        cover: "images/cover2.jpg"
    },
    {
        title: "Coastal Drift",
        artist: "Ocean Echoes",
        src: "songs/song3.mp3",
        cover: "images/cover3.jpg"
    }
];

const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const songTitle = document.getElementById("song-title");
const songArtist = document.getElementById("song-artist");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const playlistItems = document.querySelectorAll(".playlist-item");
const coverWrapper = document.querySelector(".cover-wrapper");

let currentSongIndex = 0;
let isPlaying = false;

/* ---------------- LOAD SONG ---------------- */
function loadSong(index) {
    const song = songs[index];

    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    cover.src = song.cover;
    audio.src = song.src;

    updateActivePlaylist(index);
}

/* ---------------- PLAY SONG ---------------- */
function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.textContent = "⏸";
    coverWrapper.classList.add("playing");
}

/* ---------------- PAUSE SONG ---------------- */
function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = "▶";
    coverWrapper.classList.remove("playing");
}

/* ---------------- PLAY/PAUSE BUTTON ---------------- */
playBtn.addEventListener("click", () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

/* ---------------- NEXT SONG ---------------- */
function nextSong() {
    currentSongIndex++;
    if (currentSongIndex >= songs.length) {
        currentSongIndex = 0;
    }
    loadSong(currentSongIndex);
    playSong();
}

nextBtn.addEventListener("click", nextSong);

/* ---------------- PREVIOUS SONG ---------------- */
function prevSong() {
    currentSongIndex--;
    if (currentSongIndex < 0) {
        currentSongIndex = songs.length - 1;
    }
    loadSong(currentSongIndex);
    playSong();
}

prevBtn.addEventListener("click", prevSong);

/* ---------------- UPDATE PROGRESS BAR ---------------- */
audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progress.value = progressPercent;

        currentTimeEl.textContent = formatTime(audio.currentTime);
        durationEl.textContent = formatTime(audio.duration);
    }
});

/* ---------------- SEEK SONG USING PROGRESS BAR ---------------- */
progress.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime = (progress.value / 100) * audio.duration;
    }
});

/* ---------------- FORMAT TIME ---------------- */
function formatTime(time) {
    const minutes = Math.floor(time / 60);
    let seconds = Math.floor(time % 60);

    if (seconds < 10) {
        seconds = "0" + seconds;
    }

    return `${minutes}:${seconds}`;
}

/* ---------------- PLAYLIST CLICK ---------------- */
playlistItems.forEach((item) => {
    item.addEventListener("click", () => {
        const index = Number(item.getAttribute("data-index"));
        currentSongIndex = index;
        loadSong(currentSongIndex);
        playSong();
    });
});

/* ---------------- UPDATE ACTIVE PLAYLIST ITEM ---------------- */
function updateActivePlaylist(index) {
    playlistItems.forEach((item) => item.classList.remove("active"));
    playlistItems[index].classList.add("active");
}

/* ---------------- AUTO PLAY NEXT SONG ---------------- */
audio.addEventListener("ended", nextSong);

/* ---------------- INITIAL LOAD ---------------- */
loadSong(currentSongIndex);