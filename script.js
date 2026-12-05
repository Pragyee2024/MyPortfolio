const header = document.querySelector(".header");
const burger = document.querySelector(".burger");
const links = document.querySelector(".links");
const word = document.querySelector(".w");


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
        cx += (x - cx) * 0.1;
        cy += (y - cy) * 0.1;
        dot.style.transform = `translate(${cx}px, ${cy}px)`;
        requestAnimationFrame(follow);
    }
    follow();

    document.addEventListener("mouseover", e => {
        dot.classList.toggle("big", !!e.target.closest("a, button, .project, .skill"));
    });
}

const modal = document.getElementById("modal");

if (modal) {
    const mImg = document.getElementById("m-img");
    const mTitle = document.getElementById("m-title");
    const mMeta = document.getElementById("m-meta");
    const mText = document.getElementById("m-text");
    const mTags = document.getElementById("m-tags");
    const mGithub = document.getElementById("m-github");
    const mLive = document.getElementById("m-live");

    function openModal(card) {
        const img = card.querySelector("img");
        mImg.src = img.src;
        mImg.alt = img.alt;
        mTitle.textContent = card.querySelector("h3").textContent;
        mText.textContent = card.querySelector(".more").textContent;
        mTags.innerHTML = card.querySelector(".tags").innerHTML;

        const meta = card.dataset.meta;
        mMeta.textContent = meta || "";
        mMeta.hidden = !meta;

        const gh = card.dataset.github;
        const live = card.dataset.live;
        mGithub.href = gh || "#";
        mGithub.hidden = !gh;
        mLive.href = live || "#";
        mLive.hidden = !live;

        modal.classList.add("open");
        document.body.style.overflow = "hidden";
    }

    function closeModal() {
        modal.classList.remove("open");
        document.body.style.overflow = "";
    }

    document.querySelectorAll(".project").forEach(card => {
        card.addEventListener("click", () => openModal(card));
        card.addEventListener("keydown", e => {
            if (e.key === "Enter") openModal(card);
        });
    });

    modal.addEventListener("click", e => {
        if (e.target === modal || e.target.closest(".modal-close")) closeModal();
    });

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") closeModal();
    });
}

//Theme
const themeBtn = document.getElementById("theme-toggle");

if (themeBtn) {
    const root = document.documentElement;

    function syncIcon() {
        themeBtn.textContent = root.dataset.theme === "dark" ? "☀" : "☾";
    }
    syncIcon();

    themeBtn.addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        localStorage.setItem("theme", root.dataset.theme);
        syncIcon();
    });
}