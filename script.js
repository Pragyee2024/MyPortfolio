const header = document.querySelector(".header");
const burger = document.querySelector(".burger");
const links = document.querySelector(".links");
const word = document.querySelector(".w");
const form = document.querySelector(".contact-form");
const note = document.querySelector(".note");


const WORDS = ["Web Developer", "Computer Engineer", "Curious Builder"];

let index = 0;
function swap() {
    word.innerHTML = WORDS[index];
    word.classList.remove("out");
}

function nextWord() {
    index = (index + 1) % WORDS.length;
    word.classList.add("out");
    setTimeout(swap, 300);
}

setInterval(nextWord, 2200);

function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", onScroll);
onScroll();

if (burger) {
    burger.addEventListener("click", () => {
        links.classList.toggle("open");
    });

    links.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => links.classList.remove("open"));
    });
}