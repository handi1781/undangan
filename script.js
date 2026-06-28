// Countdown

const weddingDate = new Date("December 20, 2026 08:00:00").getTime();

setInterval(function(){

let now = new Date().getTime();

let distance = weddingDate - now;

let days = Math.floor(distance / (1000*60*60*24));

let hours = Math.floor((distance % (1000*60*60*24))/(1000*60*60));

let minutes = Math.floor((distance % (1000*60*60))/(1000*60));

let seconds = Math.floor((distance % (1000*60))/1000);

document.getElementById("days").innerHTML=days;

document.getElementById("hours").innerHTML=hours;

document.getElementById("minutes").innerHTML=minutes;

document.getElementById("seconds").innerHTML=seconds;

},1000);

// Ambil parameter "to" dari URL
const params = new URLSearchParams(window.location.search);
const guestName = params.get("to");

if (guestName) {
    document.getElementById("guestName").textContent =
        decodeURIComponent(guestName.replace(/\+/g, " "));
}

// Musik

function playMusic(){

document.getElementById("music").play();

document.querySelector(".countdown").scrollIntoView({

behavior:"smooth"

});

}