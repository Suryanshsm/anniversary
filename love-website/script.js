/* PASSWORD CHECK */

function checkPassword(){

let pass = document.getElementById("password").value;
let piano = document.getElementById("piano");

if(pass === "160325"){

if(piano){
piano.play();
}

localStorage.setItem("musicPlaying","true");

setTimeout(function(){

window.location.href = "welcome.html";

},1000);

}

else{

document.getElementById("error").innerText = "Wrong password ❤️ Try again";

}

}



/* CONTINUE MUSIC ON NEXT PAGES */

let piano = document.getElementById("piano");

if(piano && localStorage.getItem("musicPlaying") === "true"){
piano.play();
}



/* START JOURNEY BUTTON */

function startJourney(){

window.location.href = "counter.html";

}



/* LOVE COUNTER */

function updateCounter(){

let startDate = new Date("March 16, 2025 00:00:00");
let now = new Date();

let diff = now - startDate;

let days = Math.floor(diff / (1000 * 60 * 60 * 24));
let hours = Math.floor(diff / (1000 * 60 * 60));
let minutes = Math.floor(diff / (1000 * 60));

if(document.getElementById("days")){

document.getElementById("days").innerText = days;
document.getElementById("hours").innerText = hours;
document.getElementById("minutes").innerText = minutes;

}

}

setInterval(updateCounter,1000);

updateCounter();



/* NEXT STORY BUTTON */

function nextStory(){

window.location.href = "gallery.html";

}
```javascript
/* HEART GAME */

let score = 0;
let maxScore = 10;

function spawnHeart(){

let gameArea = document.getElementById("gameArea");

if(!gameArea) return;

let heart = document.createElement("div");
heart.className = "heart";

let random = Math.random();

if(random < 0.2){

heart.className = "photo";
heart.innerHTML = "<img src='images/bobo41.jpg' width='80'>";

}else if(random < 0.3){

heart.innerHTML = "💔";

}else{

heart.innerHTML = "❤️";

}

heart.style.left = Math.random()*90 + "%";

gameArea.appendChild(heart);

heart.onclick = function(){

if(heart.innerHTML === "💔"){

showPopup("Missed me 😜");

}else{

score++;

document.getElementById("score").innerText = score + " / 10 ❤️";

showPopup("I LOVE YOU ❤️");

}

heart.remove();

if(score >= maxScore){

setTimeout(function(){

window.location.href = "reward.html";

},1500);

}

};

setTimeout(()=>{heart.remove()},6000);

}

function showPopup(text){

let popup = document.getElementById("popup");

popup.innerText = text;

popup.style.display = "block";

setTimeout(()=>{

popup.style.display="none";

},800);

}

window.onload = function(){

if(document.getElementById("gameArea")){
setInterval(spawnHeart,1200);
}

};
```

function startGame(){
window.location.href = "game.html";
}
document.addEventListener("mousemove",function(e){

let heart=document.createElement("div");

heart.className="cursor-heart";
heart.innerText="❤️";

heart.style.left=e.clientX+"px";
heart.style.top=e.clientY+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},1000);

});
function shootingStar(){

let star=document.createElement("div");

star.className="shooting-star";

star.style.left=Math.random()*window.innerWidth+"px";
star.style.top=Math.random()*200+"px";

document.body.appendChild(star);

setTimeout(()=>{

star.remove();

},1000);

}

setInterval(shootingStar,4000);
