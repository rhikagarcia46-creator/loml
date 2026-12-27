
function openSurprise() {
    document.getElementById("welcome")
        .classList.add("hidden");

    document.getElementById("main")
        .classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

const reasons = [
    "you make me smile without even trying.♡",
    "You make everything feel better.",
    "you understand me, even when I can't explain what I feel.",
    "You make my world more beautiful.",
    "being with you makes my days better.",
    "You're my favorite person.",
    "you make me feel loved and appreciated.",
    "I can laugh, be silly, and be comfortable without being judged",
    "Being with you is my favorite feeling.",
    "Simply because you're you. ❤️",
    "You make me feel appreciated."
];

let currentReason = 0;

function nextReason() {
    currentReason = (currentReason + 1) % reasons.length;

    document.getElementById("reason").textContent =
        reasons[currentReason];
}
