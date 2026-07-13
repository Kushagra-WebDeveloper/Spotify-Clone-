let currentSong = new Audio();

const songs = [];
const client_id = "746336de";


// ---------------- SIDEBAR ----------------

function toggleSidebar() {
    document.getElementById("mobileMenu").style.width = "260px";
}

function closetoggleSidebar() {
    document.getElementById("mobileMenu").style.width = "0px";
}

function main_left_open() {
    document.querySelector(".main_left").classList.add("add1");
}

function main_left_close() {
    document.querySelector(".main_left").classList.remove("add1");
}


// ---------------- PLAY / PAUSE ----------------

function playPause() {

    const playBtn = document.querySelector(".play-btn");

    if (currentSong.paused) {
        currentSong.play();
        playBtn.innerHTML = "⏸";
    }
    else {
        currentSong.pause();
        playBtn.innerHTML = "▶";
    }
}



// ---------------- GET SONGS FROM API ----------------

async function getSongs() {

    for (let num = 0; num < 1000; num += 200) {

        let response = await fetch(
            `https://api.jamendo.com/v3.0/tracks/?client_id=${client_id}&limit=200&offset=${num}`
        );

        let data = await response.json();

        songs.push(...data.results);
    }

    console.log("Songs loaded:", songs.length);
}



// ---------------- PLAY MUSIC ----------------

function playMusic(song) {


    currentSong.src = song.audio;

    currentSong.play();


    document.querySelector(".song-info h5").innerHTML = song.name;

    document.querySelector(".song-info p").innerHTML = song.artist_name;


    const seekBarPic = document.querySelector(".song-info img");

    seekBarPic.src = song.album_image;



    const playBtn = document.querySelector(".play-btn");

    playBtn.innerHTML = "⏸";
}



// ---------------- RENDER SONGS ----------------

async function renderSongs() {


    const songsLi = document
        .querySelector(".main_left_box2")
        .getElementsByTagName("ul")[0];


    let batchSize = 50;


    for (let i = 0; i < songs.length; i += batchSize) {


        let fragment = document.createDocumentFragment();


        let batch = songs.slice(i, i + batchSize);



        for (const song of batch) {


            let li = document.createElement("li");

            li.className = "display";


            li.innerHTML = `

                <img src="${song.album_image}">

                <div class="info display">

                    <div>${song.name}</div>

                    <div>${song.artist_name}</div>

                </div>

                <img src="svgs/play.svg">

            `;



            li.addEventListener("click", () => {

                playMusic(song);

            });



            fragment.appendChild(li);

        }



        songsLi.appendChild(fragment);



        // give browser time
        await new Promise(resolve => setTimeout(resolve, 200));

    }

}

// ---------------- RENDER CARDS ----------------

// ---------------- RENDER CARDS ----------------

function renderCards() {

    const cardsContainer = document.querySelector("#cardsContainer");

    let batch = songs.slice(0,50);
    for (const song of batch) {


        let card = document.createElement("div");

        card.className = "box2_box";


        card.innerHTML = `

            <div class="box2_box_1">

                <img src="${song.album_image}" alt="">

            </div>


            <div class="box2_box_2">


                <div class="text-wrapper">

                    <span class="commonSpan">

                        <marquee 
                        behavior="alternate"
                        direction="left"
                        loop="2">

                            ${song.name}

                        </marquee>

                    </span>

                </div>



                <div class="text-wrapper">

                    <span class="commonSpan">

                        <marquee 
                        behavior="alternate"
                        direction="left"
                        loop="2">

                            ${song.artist_name}

                        </marquee>

                    </span>

                </div>


            </div>

        `;


        // card click -> play song
        card.addEventListener("click",()=>{

            playMusic(song);

        });


        cardsContainer.appendChild(card);


    }

}


// ---------------- PLAYER CONTROLS ----------------


function setupPlayer() {


    const currentTime = document.querySelector("#currentTime");

    const duration = document.querySelector("#duration");

    const progress = document.querySelector(".progress");

    const progressBar = document.querySelector(".progress-bar");



    currentSong.addEventListener("loadedmetadata", () => {


        let min = Math.floor(currentSong.duration / 60);

        let sec = Math.floor(currentSong.duration % 60);


        duration.innerHTML =
            `${min}:${sec < 10 ? "0" + sec : sec}`;

    });





    currentSong.addEventListener("timeupdate", () => {


        let percentage =
            (currentSong.currentTime / currentSong.duration) * 100;


        progress.style.width = percentage + "%";



        let min =
            Math.floor(currentSong.currentTime / 60);


        let sec =
            Math.floor(currentSong.currentTime % 60);



        currentTime.innerHTML =
            `${min}:${sec < 10 ? "0" + sec : sec}`;


    });





    progressBar.addEventListener("click", (e) => {


        let width = progressBar.clientWidth;


        let clickX = e.offsetX;


        currentSong.currentTime =
            (clickX / width) * currentSong.duration;


    });

}



// ---------------- MAIN ----------------


async function main() {

    await getSongs();

    setupPlayer();

    renderCards();

    renderSongs();

}




main();