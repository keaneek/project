function clickfunction() {
    document.getElementById("main-heading").innerHTML = "WOW YOU CLICKED THE BUTTON"
    count= count + 1;//
    counter.textContent = `Clicks: ${count}`;
}


let count = 0;
const button = document.getElementById("clickfunction");
const counter = document.getElementById("counter");


