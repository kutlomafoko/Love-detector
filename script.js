
const sendLove = document.getElementById("sendLove");
const openMessages = document.getElementById("openMessages");
const closeMessages = document.getElementById("closeMessages");
const messagePanel = document.getElementById("messagePanel");
const confirmLove = document.getElementById("confirmLove");
const customMessage = document.getElementById("customMessage");
const toast = document.getElementById("toast");
const signalCount = document.getElementById("signalCount");

let selectedMessage = "";
let signalTotal = 0;

// Open message panel
openMessages.addEventListener("click", () => {
    messagePanel.classList.add("show");
    messagePanel.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
});

// Close message panel
closeMessages.addEventListener("click", () => {
    messagePanel.classList.remove("show");
});

// Select a message
document.querySelectorAll(".message-option").forEach(button => {
    button.addEventListener("click", () => {

        document.querySelectorAll(".message-option")
            .forEach(item => item.classList.remove("selected"));

        button.classList.add("selected");

        selectedMessage = button.dataset.message;
        customMessage.value = "";

    });
});

// Clear selection when writing a custom message
customMessage.addEventListener("input", () => {
    selectedMessage = "";

    document.querySelectorAll(".message-option")
        .forEach(item => item.classList.remove("selected"));
});

// Create floating hearts
function createHearts() {

    const symbols = ["♥", "♡", "💜", "✨"];

    for (let i = 0; i < 15; i++) {

        const heart = document.createElement("div");

        heart.className = "particle";
        heart.textContent = symbols[
            Math.floor(Math.random() * symbols.length)
        ];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = (40 + Math.random() * 60) + "vh";
        heart.style.fontSize = (12 + Math.random() * 20) + "px";
        heart.style.animationDuration = (4 + Math.random() * 4) + "s";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 8000);
    }
}

// Show small notification message
function showToast(message) {

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

// Send love preview
confirmLove.addEventListener("click", () => {

    const message = customMessage.value.trim() || selectedMessage;

    if (!message) {
        showToast("Choose or write a little love message first 💜");
        return;
    }

    signalTotal++;

    signalCount.textContent =
        signalTotal + " signals sent in this preview";

    createHearts();

    showToast("Your love message preview is ready! 💜");

    messagePanel.classList.remove("show");

    customMessage.value = "";
    selectedMessage = "";

    document.querySelectorAll(".message-option")
        .forEach(item => item.classList.remove("selected"));

    console.log("Demo message:", message);
});

// Heart button interaction
sendLove.addEventListener("click", () => {

    createHearts();

    showToast("A little love, from your heart 💜");

});

// Create background particles
function createBackgroundParticles() {

    const container = document.getElementById("particles");

    for (let i = 0; i < 18; i++) {

        const particle = document.createElement("div");

        particle.className = "particle";
        particle.textContent = "✦";

        particle.style.left = Math.random() * 100 + "%";
        particle.style.animationDelay = Math.random() * 8 + "s";
        particle.style.animationDuration =
            (7 + Math.random() * 8) + "s";

        container.appendChild(particle);
    }
}

createBackgroundParticles();

// Register service worker
if ("serviceWorker" in navigator) {

    window.addEventListener("load", async () => {

        try {
            await navigator.serviceWorker.register(
                "./service-worker.js"
            );

            console.log("HEARTBEAT service worker registered.");

        } catch (error) {
            console.error("Service worker registration failed:", error);
        }

    });

}
