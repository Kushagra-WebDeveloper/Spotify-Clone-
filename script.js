console.log("Working Properly");
let currentSong = new Audio();
function toggleSidebar() {
    document.getElementById("mobileMenu").style.width="260px";
}

function closetoggleSidebar() {
    document.getElementById("mobileMenu").style.width="0px";
}

function main_left_open(){
    let anotherElement = document.querySelector(".main_left");
    anotherElement.classList.add("add1")
}

function main_left_close(){
    let anotherElement = document.querySelector(".main_left");
    anotherElement.classList.remove("add1")
}

function playPause(){
    const playBtn = document.querySelector(".play-btn");
    if(currentSong.paused){
        currentSong.play()
        playBtn.innerHTML = "▶";
    }   
    else{
        currentSong.pause()
        playBtn.innerHTML = "⏸";
        console.log(currentSong.currentTime)
        // document.querySelector(#currentTime).innerHTML = `${currentSong.currentTime}`
    }
}

async function getSongs(){
    let api = await fetch('http://127.0.0.1:3000/SONGS');
    let response = await api.text();    
    // console.log(response);
    
    let songs=[]
    let songName=[]

    let div = document.createElement("div");
    div.innerHTML = response;
    let aList = div.getElementsByTagName("a")
    console.log(aList)

    for (let index = 0; index < aList.length; index++) {
        const element = aList[index];
        if(element.href.endsWith(".mp3")){
            songs.push(element.href)
            songName.push(element.innerHTML)
        }
    }
    
    return [songs,songName];
}   

async function main(){
    // Get the list of all song
    let [songs,songName] = await getSongs()
    // console.log(songs)
    // console.log(songName)

    // accessing and inserting songs to thw playlist
    const songsUL = document.querySelector(".main_left_box2").getElementsByTagName("ul")[0];

    for (const s of songName) {
        let li = document.createElement("li");
        li.className = "display"
        li.innerHTML = `<img src="svgs/music.svg" alt="">
                            <div class="info display">
                                <div>${s}</div>
                                <div>Song Artist</div>
                            </div>
                            <img src="svgs/play.svg" alt="">`;
        songsUL.appendChild(li);
    }

    Array.from(document.querySelector(".main_left_box2").getElementsByTagName("li")).forEach(e=>{
        e.addEventListener("click",element=>{
            let loc = e.querySelector(".info").firstElementChild.innerHTML
            console.log(loc)
            console.log("/SONGS/"+loc)
            currentSong.src = "/SONGS/" + loc
            currentSong.play();
            const playBtn = document.querySelector(".play-btn");
            playBtn.innerHTML = "▶";
    

            musicHeading = document.querySelector(".song-info h5")
            musicHeading.innerHTML = loc

            currentSong.addEventListener("loadedmetadata", () => {
                setTime = document.querySelector("#duration")
                setTime.innerHTML = ((currentSong.duration/100).toFixed(2));
            });

            const currentTime = document.querySelector("#currentTime");
            const progress = document.querySelector(".progress");
            const progressBar = document.querySelector(".progress-bar");
            const duration = document.querySelector("#duration");

            currentSong.addEventListener("timeupdate", () => {
                let percentage = (currentSong.currentTime / currentSong.duration) * 100;
                progress.style.width = percentage + "%";


                let min = Math.floor(currentSong.currentTime / 60);
                let sec = Math.floor(currentSong.currentTime % 60);

                currentTime.innerHTML = `${min}:${sec < 10 ? "0" + sec : sec}`;
            });
            
            progressBar.addEventListener("click", (e) => {
                let width = progressBar.clientWidth;
                let clickX = e.offsetX;
                let duration = currentSong.duration;
                currentSong.currentTime = (clickX / width) * duration;

            });



        })
    })
    

}

main()

// function toggleSidebar() {
//     document.getElementById("mobileMenu").classList.toggle("active");
// }

