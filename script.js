function openLove(){

page1.style.display="none";

page2.style.display="block";

}



function nextPage(){

page2.style.display="none";

page3.style.display="block";

}





function playMusic(){

music.play();

}





let noBtn =
document.getElementById("noBtn");


noBtn.onmouseover=function(){

noBtn.style.position="absolute";

noBtn.style.left =
Math.random()*70+"%";


noBtn.style.top =
Math.random()*70+"%";

}






function openGift(){


document.querySelector(".giftBox")
.style.display="none";


document.getElementById("surprise")
.style.display="block";


}






let startDate =
new Date("2026-06-16 00:00:00");



function updateCounter(){


let  now = new Date();

let diff=now-startDate;



let days=
Math.floor(diff/(1000*60*60*24));



daysElement.innerHTML=
days+" Hari";

}



setInterval(updateCounter,1000);




let daysElement =
document.getElementById("days");






let text=

"Hari ini, besok, dan nanti... semoga aku masih jadi orang yang kamu pilih 🤍";



let i=0;



function typing(){


if(i<text.length){

typingText.innerHTML+=text[i];

i++;

setTimeout(typing,60);

}

}


setTimeout(typing,1000);








window.onload=function(){


setTimeout(()=>{


loading.style.display="none";


},3000);


}
const playBtn = document.getElementById("playBtn");
const audio = document.getElementById("myAudio");

playBtn.addEventListener("click", function() {
    audio.play();
    // Opsional: Sembunyikan tombol setelah diklik jika ingin langsung hilang
    playBtn.style.display = "none"; 
});