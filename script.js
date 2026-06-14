// =============================
// MATRIX RAIN EFFECT
// =============================

const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const letters =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*";

const fontSize = 16;
let columns = Math.floor(canvas.width / fontSize);

const drops = [];

for(let i = 0; i < columns; i++){
    drops[i] = 1;
}

function drawMatrix(){

    ctx.fillStyle = "rgba(0,0,0,0.05)";
    ctx.fillRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.fillStyle = "#00ff88";
    ctx.font = fontSize + "px monospace";

    for(let i = 0; i < drops.length; i++){

        const text =
        letters[Math.floor(
            Math.random() * letters.length
        )];

        ctx.fillText(
            text,
            i * fontSize,
            drops[i] * fontSize
        );

        if(
            drops[i] * fontSize >
            canvas.height &&
            Math.random() > 0.975
        ){
            drops[i] = 0;
        }

        drops[i]++;
    }
}

setInterval(drawMatrix, 35);

// =============================
// WINDOW RESIZE
// =============================

window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    columns = Math.floor(canvas.width / fontSize);
    drops.length = 0;

    for (let i = 0; i < columns; i++) {
        drops[i] = 1;
    }

});

// =============================
// CUSTOM CURSOR
// =============================

const cursor =
document.querySelector(".cursor");

document.addEventListener(
    "mousemove",
    (e) => {

        cursor.style.left =
        e.clientX + "px";

        cursor.style.top =
        e.clientY + "px";

    }
);

// =============================
// CURSOR HOVER EFFECT
// =============================

const hoverElements =
document.querySelectorAll(
    "a, button, .skill-card, .project-card"
);

hoverElements.forEach((item)=>{

    item.addEventListener(
        "mouseenter",
        ()=>{

            cursor.style.width =
            "40px";

            cursor.style.height =
            "40px";

            cursor.style.boxShadow =
            "0 0 20px #00ff88";

        }
    );

    item.addEventListener(
        "mouseleave",
        ()=>{

            cursor.style.width =
            "20px";

            cursor.style.height =
            "20px";

            cursor.style.boxShadow =
            "none";

        }
    );

});

// =============================
// SCROLL REVEAL
// =============================

const sections =
document.querySelectorAll(
    "section"
);

const reveal = () => {

    sections.forEach((section)=>{

        const top =
        section.getBoundingClientRect().top;

        const trigger =
        window.innerHeight - 100;

        if(top < trigger){

            section.style.opacity = "1";
            section.style.transform =
            "translateY(0)";
        }

    });

};

sections.forEach((section)=>{

    section.style.opacity = "0";
    section.style.transform =
    "translateY(50px)";
    section.style.transition =
    "all 1s ease";

});

window.addEventListener(
    "scroll",
    reveal
);

reveal();

// =============================
// TERMINAL LOADING EFFECT
// =============================

window.addEventListener(
    "load",
    ()=>{

        document.body.style.opacity = "0";

        setTimeout(()=>{

            document.body.style.transition =
            "opacity 1s ease";

            document.body.style.opacity = "1";

        },300);

    }
);

// =============================
// SMOOTH NAVIGATION
// =============================

document.querySelectorAll(
    'a[href^="#"]'
).forEach(anchor => {

    anchor.addEventListener(
        "click",
        function(e){

            e.preventDefault();

            const target =
            document.querySelector(
                this.getAttribute("href")
            );

            target.scrollIntoView({
                behavior:"smooth"
            });

        }
    );

});

console.log(
"%cACCESS GRANTED",
"color:#00ff88;font-size:24px;"
);window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const newColumns = Math.floor(canvas.width / fontSize);
    drops.length = 0;
    for (let i = 0; i < newColumns; i++) {
        drops[i] = 1;
    }
});