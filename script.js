
const song = document.getElementById("birthdaySong");

const scenes = [
  "envelopeScene",
  "teddyScene",
  "cakeScene",
  "wishScene",
  "memoryScene",
  "finalScene"
];

function showScene(index) {
  document.querySelectorAll(".scene").forEach(scene => {
    scene.classList.remove("active");
  });

  document.getElementById(scenes[index]).classList.add("active");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Stars
const starContainer = document.getElementById("stars");

for (let i = 0; i < 60; i++) {
  const star = document.createElement("span");

  star.style.left = Math.random() * 100 + "%";
  star.style.top = Math.random() * 100 + "%";
  star.style.animationDelay = Math.random() * 3 + "s";

  starContainer.appendChild(star);
}

// Open letter
document.getElementById("openLetter").addEventListener("click", () => {
  document.querySelector(".envelope").classList.add("open");

  song.volume = 0.65;
  song.play().catch(() => {
    console.log("Music could not start.");
  });

  setTimeout(() => showScene(1), 1400);
});

// Teddy
document.getElementById("teddyNext").addEventListener("click", () => {
  showScene(2);
});

// Cake cutting
document.getElementById("cutCake").addEventListener("click", () => {
  document.querySelector(".cake-area").classList.add("cut");

  document.getElementById("flame").style.display = "none";

  document.getElementById("cakeMessage").textContent =
    "Yay! Your special cake is cut! 🎉";

  document.getElementById("cutCake").classList.add("hidden");
  document.getElementById("wishNext").classList.remove("hidden");

  // Confetti
  for (let i = 0; i < 35; i++) {
    const confetti = document.createElement("div");

    confetti.textContent = ["✨", "💖", "🎉", "💕"][
      Math.floor(Math.random() * 4)
    ];

    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-30px";
    confetti.style.fontSize = "22px";
    confetti.style.zIndex = "20";
    confetti.style.pointerEvents = "none";
    confetti.style.transition = "transform 3s, opacity 3s";

    document.body.appendChild(confetti);

    requestAnimationFrame(() => {
      confetti.style.transform =
        `translateY(${window.innerHeight + 50}px) rotate(500deg)`;
      confetti.style.opacity = "0";
    });

    setTimeout(() => confetti.remove(), 3200);
  }
});

// Wish
document.getElementById("wishNext").addEventListener("click", () => {
  showScene(3);
});

document.getElementById("wishButton").addEventListener("click", () => {
  showScene(4);
});

// Memories
document.getElementById("finalNext").addEventListener("click", () => {
  showScene(5);
});

// Replay
document.getElementById("replay").addEventListener("click", () => {
  document.querySelector(".envelope").classList.remove("open");

  document.querySelector(".cake-area").classList.remove("cut");

  document.getElementById("flame").style.display = "block";

  document.getElementById("cakeMessage").textContent =
    "Make this moment yours ❤️";

  document.getElementById("cutCake").classList.remove("hidden");
  document.getElementById("wishNext").classList.add("hidden");

  song.pause();
  song.currentTime = 0;

  showScene(0);
});
      
