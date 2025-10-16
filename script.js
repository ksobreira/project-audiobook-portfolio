const nameChapter = document.getElementById("chapter");
const audio = document.getElementById("audio-chapter");
const buttomPlayPause = document.getElementById("play-pause");
const buttomNextChapter = document.getElementById("forward");
const buttomBackChapter = document.getElementById("backward");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const qtd_chapters = 10;

let chapter = 1;
let playing = false;

function playingAudioBook(){
    audio.play();
    playing = true;
    buttomPlayPause.classList.add("playing");
}

function pauseAudioBook(){
    audio.pause();
    playing = false;
    buttomPlayPause.classList.remove("playing");
}

function playOrPause(){
    if(playing == true){
        pauseAudioBook();
    }
    else {
        playingAudioBook();
    }
}

function nextChapter() {
    pauseAudioBook();
    if (chapter < qtd_chapters) {
        chapter++;
    } else {
        chapter = 1;
    }
    audio.src = "/audios/" + chapter + ".mp3";
    nameChapter.innerText = "Capítulo " + chapter;
    resetProgress();
}

function backChapter() {
    pauseAudioBook();
    if (chapter === 1) {
        chapter = qtd_chapters;
    } else {
        chapter--;
    }
    audio.src = "/audios/" + chapter + ".mp3";
    nameChapter.innerText = "Capítulo " + chapter;
    resetProgress();
}

function resetProgress() {
    progress.style.width = "0%";
    currentTimeEl.textContent = "0:00";
    durationEl.textContent = "0:00";
}

audio.addEventListener("timeupdate", () => {
    if(audio.duration){
        const percent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = percent + "%";

        const min = Math.floor(audio.currentTime / 60);
        const sec = Math.floor(audio.currentTime % 60).toString().padStart(2,"0");
        currentTimeEl.textContent = `${min}:${sec}`;
    }
});

audio.addEventListener("loadedmetadata", () => {
    const min = Math.floor(audio.duration / 60);
    const sec = Math.floor(audio.duration % 60).toString().padStart(2,"0");
    durationEl.textContent = `${min}:${sec}`;
});

buttomPlayPause.addEventListener('click', playOrPause);
buttomBackChapter.addEventListener('click', backChapter);
buttomNextChapter.addEventListener('click', nextChapter);
audio.addEventListener("ended", nextChapter);
