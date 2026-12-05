var randomNumber1 = Math.floor(Math.random() * 6) + 1;
var randomNumber2 = Math.floor(Math.random() * 6) + 1;
// --- here i used ```var randomNumber1 = Math.floor(Math.random());``` for getting 1-6 number,
// --- but it still give me number only 0,1 so to deal with that challenge, i multiplied it with 6,
// --- but now it gives me numbers between 0-5, but dice does not have 0 so i added 1 in that,
// --- now new code becomes like this ```var randomNumber1 = Math.floor(Math.random()*6) + 1;``` and this will give me 1-6

// if (randomNumber1 === 1){
//     document.querySelector(".img1").setAttribute("src", "./assets/dice1.png");
// } else if (randomNumber1 === 2) {
//     document.querySelector(".img1").setAttribute("src", "./assets/dice2.png");
// }else if (randomNumber1 === 3) {
//     document.querySelector(".img1").setAttribute("src", "./assets/dice3.png");
// }else if (randomNumber1 === 4) {
//     document.querySelector(".img1").setAttribute("src", "./assets/dice4.png");
// }else if (randomNumber1 === 5) {
//     document.querySelector(".img1").setAttribute("src", "./assets/dice5.png");
// }else if (randomNumber1 === 6) {
//     document.querySelector(".img1").setAttribute("src", "./assets/dice6.png");
// }

// if (randomNumber2 === 1){
//     document.querySelector(".img2").setAttribute("src", "./assets/dice1.png");
// } else if (randomNumber2 === 2) {
//     document.querySelector(".img2").setAttribute("src", "./assets/dice2.png");
// }else if (randomNumber2 === 3) {
//     document.querySelector(".img2").setAttribute("src", "./assets/dice3.png");
// }else if (randomNumber2 === 4) {
//     document.querySelector(".img2").setAttribute("src", "./assets/dice4.png");
// }else if (randomNumber2 === 5) {
//     document.querySelector(".img2").setAttribute("src", "./assets/dice5.png");
// }else if (randomNumber2 === 6) {
//     document.querySelector(".img2").setAttribute("src", "./assets/dice6.png");
// }


// if (randomNumber1 > randomNumber2) {
//     document.querySelector("h1").innerHTML = "🚩 Player 1 Win";
// } else if(randomNumber1 < randomNumber2) {
//     document.querySelector("h1").innerHTML = "Player 2 Win 🚩";
// } else if(randomNumber1 === randomNumber2) {
//     document.querySelector("h1").innerHTML = "🚩 Draw 🚩";
// }



// --- Above code is also 'correct' but it is very lengthy and it is very time taking to write. So there is another way to run this code,

var randomDiceImages = "dice" + randomNumber1 + ".png"; // dice1.png to dice6.png

var randomImageSource = "./assets/" + randomDiceImages; //./assets/dice1.png to ./assets/dice6.png

var image1 = document.querySelectorAll("img")[0];

image1.setAttribute("src", randomImageSource);

// --- Here you can see that we have used lengthy code using if and else statements. But it would take a lot of time to manage and to maintain it. So we try to use less number of line of code, which is easier to manage in the future. 

var randomDiceImages = "./assets/dice" + randomNumber2 + ".png";

var image2 = document.querySelector(".img2");
image2.setAttribute("src", randomDiceImages);