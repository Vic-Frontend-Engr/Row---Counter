
let count = 0;
let countEl = document.getElementById("count-el"); // pass in an argument

function increment() {
    // count = count + 1;
    count += 1;
    countEl.innerText = count;
    console.log(count);
}

let saveEl = document.getElementById("save-el");
let saveCount = document.getElementById("save-btn");

 function save() {
    let countSaver = count + " " + "-";
    saveEl.innerText = saveEl.innerText + " " + countSaver;
    console.log(count);
    // SETTING THE COUNT BACK TO ZERO EVERYTIME WE HIT SAVE
    countEl.innerText = 0;
    count = 0;
}