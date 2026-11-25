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

const tl = document.getElementById("timeline");

if (tl) {
    const glow = document.getElementById("glow");
    const track = document.getElementById("track");
    const icons = [...tl.querySelectorAll(".t-icon")];
    const steps = [...tl.querySelectorAll(".t-item")];
    let len = 0;
    let ys = [];

    function build() {
        const pts = icons.map((ic, i) => ({
            x: steps[i].offsetLeft + ic.offsetLeft + ic.offsetWidth / 2,
            y: steps[i].offsetTop + ic.offsetTop + ic.offsetHeight / 2
        }));
        ys = pts.map(p => p.y);

        let d = `M ${pts[0].x} ${pts[0].y}`;
        let prev = pts[0];
        let dir = 1;

        pts.slice(1).forEach(p => {
            const h = p.y - prev.y;
            d += ` C ${p.x + 40 * dir} ${prev.y + h / 3}, ${p.x - 40 * dir} ${prev.y + (2 * h) / 3}, ${p.x} ${p.y}`;
            prev = p;
            dir *= -1;
        });

        track.setAttribute("d", d);
        glow.setAttribute("d", d);
        len = glow.getTotalLength();
        glow.style.strokeDasharray = len;
        update();
    }

    function update() {
        const reached = window.innerHeight * 0.65 - tl.getBoundingClientRect().top;
        const total = ys[ys.length - 1] - ys[0];
        const p = Math.min(1, Math.max(0, (reached - ys[0]) / total));

        glow.style.strokeDashoffset = len * (1 - p);
        icons.forEach((ic, i) => ic.classList.toggle("lit", reached >= ys[i]));
        steps.forEach(s => s.classList.toggle("show", s.getBoundingClientRect().top < window.innerHeight * 0.85));
    }

    window.addEventListener("load", build);
    window.addEventListener("resize", build);
    window.addEventListener("scroll", update);
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const name = form.querySelector("input").value.trim();
  note.textContent = "Thanks, " + (name || "friend") + "!";
  form.reset();
});

function countUp(el) {
  const end = parseInt(el.textContent);
  const plus = el.textContent.includes("+") ? "+" : "";
  let n = 0;
  const timer = setInterval(tick, 1200 / end);
  function tick() {
    n++;
    el.textContent = n + plus;
    if (n >= end) clearInterval(timer);
  }
}

const sections = document.querySelectorAll("section:not(.hero)");
sections.forEach(el => el.classList.add("reveal"));

function reveal(entries) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    const nums = entry.target.querySelectorAll(".stats b");
    nums.forEach(countUp);
    watcher.unobserve(entry.target);
  });
}

const watcher = new IntersectionObserver(reveal, {
  threshold: 0.15
});
sections.forEach(el => watcher.observe(el));

//Cursor
const dot = document.querySelector(".cursor");

if (dot && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.body.classList.add("cursor-on");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;

    window.addEventListener("mousemove", e => {
        x = e.clientX;
        y = e.clientY;
        dot.style.opacity = 1;
    });

    document.addEventListener("mouseleave", () => dot.style.opacity = 0);

    function follow() {
        cx += (x - cx) * 0.18;
        cy += (y - cy) * 0.18;
        dot.style.transform = `translate(${cx}px, ${cy}px)`;
        requestAnimationFrame(follow);
    }
    follow();

    document.addEventListener("mouseover", e => {
        dot.classList.toggle("big", !!e.target.closest("a, button, .project, .skill"));
    });
}