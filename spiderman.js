// let smallImages = document.getElementsByClassName("old Image");
// for(let i=0; i<smallImages.length; i++){
//     smallImages[i].src = "spider man.jpeg";
//     console.dir(`value of image no. ${i} is changed.`);
// }

// console.dir(document.querySelectorAll("h1"));
// console.dir(document.querySelector("#description"));
// console.dir(document.querySelector(".oldImg"));
// console.dir(document.querySelector("div a"));
// console.dir(document.querySelectorAll("div a"));

let links = document.querySelectorAll(".box a");
for(link of links){
    link.style.color = "green";
}
// for(let i=0; i<links.length; i++){
//     links[i].style.color = "yellow";
// }
