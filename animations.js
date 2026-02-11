const loveBtn = document.getElementById("loveBtn");
const nextBtn = document.getElementById("nextBtn");

loveBtn.addEventListener("click", () => {
    loveBtn.textContent = "¡Te amoooo!💗💗";
    loveBtn.disabled = true;

    showMessage();
    startHearts();

    nextBtn.classList.remove("hidden");
});

nextBtn.addEventListener("click", () => {
    window.location.href = "sorpresa.html";
});

function showMessage() {
    const message = document.createElement("p");
    message.textContent = "Eres mi persona favorita en este mundo y el amor de TODAS mis vidas.💗";
    message.classList.add("surprise-message");

    document.querySelector(".card-body").appendChild(message);
}

function createHeart() {
    const heart = document.createElement("span");
    heart.textContent = "💗";
    heart.classList.add("heart");

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = 2 + Math.random() * 3 + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}
function createFlower() {
    const flower = document.createElement("span");

    
    const flowers = ["💐", "🌸", "🌷", "🌹"];
    flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];

    flower.classList.add("flower");

    flower.style.left = Math.random() * 100 + "vw";
    flower.style.fontSize = 24 + Math.random() * 20 + "px";
    flower.style.animationDuration = 7 + Math.random() * 4 + "s";

    document.body.appendChild(flower);

    setTimeout(() => {
        flower.remove();
    }, 11000);
}

function startHearts() {
    setInterval(() => {
        for (let i = 0; i < 4; i++) {
            createHeart();
        }
    }, 200);

    setInterval(() => {
        createFlower();
    }, 1500);
}