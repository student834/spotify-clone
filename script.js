const songs = [

    {
     id: 1,
        songName: "Bairan",
        artist: "Banjaare",
        cover: "assets/img.1.jpg",
       File: "songs/1.mp3"
    },
   {
    id: 2,
        songName: "Sheesha-Aakhya Mai Aakh Gali JO Bairan",
        artist: "Mitta Ror, Swara Verma",
        cover: "assets/img.2.jpg",
        File: "songs/2.mp3"
    },

    {
      id: 3,
        songName: "EK Din Title Track",
        artist: "Arijit Singh, Amir Khan",
        cover: "assets/img.3.jpg",
        File: "songs/3.mp3"  
    },
     
      {
      id: 4,
        songName: "Pavazha Malli",
        artist: "Sai Abhyankkar,Shruti Hassan,Vivek Siva",
        cover: "assets/img.4.jpg",
        File: "songs/4.mp3"  
    },

     {
      id: 5,
        songName: "Tabaahi - From Toxixc",
        artist: "Vishal Mishra , Raj Shekhar",
        cover: "assets/img.5.jpg",
        File: "songs/5.mp3"  
    },

    {
        id: 5,
        songName: "Bairi",
        artist: "Virat, Pradeep Solanki, Heena",
        cover: "assets/img.6.jpg",
        File: "songs/6.mp3"
    },

    {
        id: 6,
        songName: "Aaya Sher Aaya",
        artist: "Sai Abhyankkar, Shruti Hassan",
        cover: "assets/img.7.jpg",
        File: "songs/7.mp3"
    },

    {
        id: 7,
        songName: "Rai Rai Raa Raa",
        artist: "Hema Chandra, Shravana",
        cover: "assets/img.8.jpg",
        File: "songs/8.mp3"
    },

    {
        id: 8,
        songName: "Tateeree",
        artist: "Badshah(Aditya Pratik Singh Sisodia)",
        cover: "assets/img.9.jpg",
        File: "songs/9.mp3"
    },

    {
        id: 9,
        songName: "Tu Na Samjhe",
        artist: "Hello Raja , Maxx Turnner",
        cover: "assets/img.10.jpg",
        File: "songs/10.mp3"
    },

    {
        id: 10,
        songName: "Endhayya Sammi",
        artist: "Shweta Mohan , Ajay Gogavale",
        cover: "assets/img.11.jpg",
        File: "songs/11.mp3"
    },

    {
        id: 11,
        songName: "Kaattuchembakam",
        artist: "Jakes Bejoy, Vishal Mishra, and Aavani Malhar",
        cover: "assets/img.12.jpg",
        File: "songs/12.mp3"
    },

    {
        id: 12,
        songName: "Aurra 10/10",
        artist: "Hiphop Tamizha",
        cover: "assets/img.13.jpg",
        File: "songs/13.mp3"
    },

    {
        id: 13,
        songName: "Ram Ji Aake Bhala Karenge",
        artist: "Armaan Malik, Dev Arijit, and Kumaar",
        cover: "assets/img.14.jpg",
        File: "songs/14.mp3"
    },

    {
        id: 14,
        songName: "Rubaroo",
        artist: "Faheem Abdullah, Chinmayi Sripada, Bheems Ceciroleo, and Ritesh Rajwada",
        cover: "assets/img.15.jpg",
        File: "songs/15.mp3"
    },

    {
        id: 15,
        songName: "Ganga Ke Kinare",
        artist: "Bunny, Sagar",
        cover: "assets/img.16.jpg",
        File: "songs/16.mp3"
    },

    {
        id: 16, 
        songName: "Iss Tarah",
        artist: "Sonu Nigam",
        cover: "assets/img.17.jpg",
        File: "sons/17.mp3"
    },
];



const audioPlayer = new Audio();
let currentPlayingCard = null;
let currentSongIndex = -1;

const masterPlay = document.getElementById('masterPlay');
const playerImg = document.getElementById('player-img');
const playerTitle = document.getElementById('player-title');
const playerArtist = document.getElementById('player-artist');


const progressBar = document.querySelector('.progress-bar');
const currentTimeEl = document.querySelector('.curr_time');
const totTimeEl = document.querySelector('.tot_time');
const volumeBar = document.querySelector('.volume-bar');


document.querySelectorAll('.card').forEach((card, index) => {
    card.addEventListener('click', (e) => {
   const song = songs[index];
   currentSongIndex = index;

   playerImg.src = song.cover;
   playerTitle.textContent = song.songName;
   playerArtist.textContent = song.artist;

   audioPlayer.src = song.File;
   audioPlayer.load();
   audioPlayer.play();

   if (currentPlayingCard) {
    currentPlayingCard.querySelector('.play-btn-green i').classlist.replace('fa-circle-pause',
        'fa-circle-play');
    }
  card.querySelector('.play-btn-green i').classList.replace('fa-circle-play', 'fa-circle-pause');
  currentPlayingCard = card;
  masterPlay.classList.replace('fa-circle-play', 'fa-circle-pause');

    });
});

masterPlay.addEventListener('click', () => {
    if (audioPlayer.paused){
        audioPlayer.play();
        masterPlay.classList.replace('fa-circle-play', 'fa-circle-pause');

    } else{
        audioPlayer.pause();
        masterPlay.classList.replace('fa-circle-pause', 'fa-circle-play');
    }
});

audioPlayer.addEventListener('timeupdate', () => {
 if (audioPlayer.duration) {
    const progress = (audioPlayer.currentTime /audioPlayer.duration) * 100;
    progressBar.value = progress;
    progressBar.style.background = `linear-gradiant(to right, #1db954 ${progress}%, #444444 ${progress}%)`;
     currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
    totTimeEl.textContent = formatTime(audioPlayer.duration);
 }
});

progressBar.addEventListener('input', () => {
    if (audioPlayer.duration) {
        audioPlayer.currentTime = (progressBar.value / 100) * audioPlayer.duration;
    }
});

volumeBar.addEventListener('input', () => {
    const val = volumeBar.value;
    audioPlayer.volume = val / 100;
    volumeBar.style.background = `linear-gradient(to right, #4caf50 ${val}%, #444444 ${val}%)`;
});

document.querySelector('.fa-forward-step').parentElement.addEventListener('click', () => {
    audioPlayer.currentTime += 10;
});

document.querySelector('.fa-backward-step').parentElement.addEventListener('click', () => {
    audioPlayer.currentTime -= 10;
});

function formatTime(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min} : ${sec < 10 ? '0' : ''}${sec}`;

}

audioPlayer.addEventListener('ended', () => {
    console.log("Song Finished");

});

audioPlayer.addEventListener('play', () => {
    masterPlay.classList.replace('fa-circle-play', 'fa-circle-pause');
});
audioPlayer.addEventListener('pause', () => {
    masterPlay.classList.replace('fa-circle-pause', 'fa-circle-play');
});