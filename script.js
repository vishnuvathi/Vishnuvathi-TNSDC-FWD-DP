// Dynamic Text Animation for hero section
const dynamicText = document.getElementById("dynamic-text");
const phrases = [
  "Ethical Hacker",
  "Python Programmer",
  "Kali Linux User",
  "Passionate Coder",
  "Digital Guardian",
];

let phraseIndex = 0;
let charIndex = 0;
let typingSpeed = 100;
let deletingSpeed = 50;
let delayBetweenPhrases = 2000;

function typePhrase() {
  if (charIndex < phrases[phraseIndex].length) {
    dynamicText.textContent += phrases[phraseIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typePhrase, typingSpeed);
  } else {
    setTimeout(deletePhrase, delayBetweenPhrases);
  }
}

function deletePhrase() {
  if (charIndex > 0) {
    dynamicText.textContent = phrases[phraseIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(deletePhrase, deletingSpeed);
  } else {
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(typePhrase, typingSpeed);
  }
}

// Start the animation
document.addEventListener("DOMContentLoaded", () => {
  typePhrase();
});