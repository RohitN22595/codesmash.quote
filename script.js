/**
 * script.js — Random Quote Generator
 * -------------------------------------------------------
 * Beginner-friendly, well-commented vanilla JavaScript.
 * Features:
 *   • Displays a random quote from a built-in array
 *   • Prevents the same quote showing twice in a row
 *   • Smooth fade-out / fade-in animation on each change
 *   • Background gradient shifts to a new color every quote
 *   • Copy to clipboard with toast notification
 *   • Tweet / share on X (Twitter) with pre-filled text
 * -------------------------------------------------------
 */

// ──────────────────────────────────────────────────────────
// 1. QUOTE DATA
//    Each object has a `text` (the quote) and an `author`.
// ──────────────────────────────────────────────────────────
const quotes = [
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
  },
  {
    text: "Life is what happens when you're busy making other plans.",
    author: "John Lennon",
  },
  {
    text: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein",
  },
  {
    text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
  },
  {
    text: "You miss 100% of the shots you don't take.",
    author: "Wayne Gretzky",
  },
  {
    text: "Whether you think you can or you think you can't, you're right.",
    author: "Henry Ford",
  },
  {
    text: "I have not failed. I've just found 10,000 ways that won't work.",
    author: "Thomas Edison",
  },
  {
    text: "The best time to plant a tree was 20 years ago. The second best time is now.",
    author: "Chinese Proverb",
  },
  {
    text: "An unexamined life is not worth living.",
    author: "Socrates",
  },
  {
    text: "Spread love everywhere you go. Let no one ever come to you without leaving happier.",
    author: "Mother Teresa",
  },
  {
    text: "When you reach the end of your rope, tie a knot in it and hang on.",
    author: "Franklin D. Roosevelt",
  },
  {
    text: "Dream big and dare to fail.",
    author: "Norman Vaughan",
  },
  {
    text: "You only live once, but if you do it right, once is enough.",
    author: "Mae West",
  },
  {
    text: "It is during our darkest moments that we must focus to see the light.",
    author: "Aristotle",
  },
  {
    text: "The greatest glory in living lies not in never falling, but in rising every time we fall.",
    author: "Nelson Mandela",
  },
  {
    text: "Tell me and I forget. Teach me and I remember. Involve me and I learn.",
    author: "Benjamin Franklin",
  },
  {
    text: "Do not go where the path may lead, go instead where there is no path and leave a trail.",
    author: "Ralph Waldo Emerson",
  },
];

// ──────────────────────────────────────────────────────────
// 2. BACKGROUND GRADIENT THEMES
//    A pool of gradient pairs — one is picked randomly each
//    time a new quote is shown.
// ──────────────────────────────────────────────────────────
const gradients = [
  ["#0f0c29", "#302b63", "#24243e"],   // deep purple
  ["#1a1a2e", "#16213e", "#0f3460"],   // midnight blue
  ["#200122", "#6f0000"],              // dark crimson
  ["#093028", "#237a57"],              // emerald night
  ["#1f1c2c", "#928dab"],              // cool grey
  ["#360033", "#0b8793"],              // teal purple
  ["#16222a", "#3a6073"],              // ocean depth
  ["#0f2027", "#203a43", "#2c5364"],   // carbon blue
];

// ──────────────────────────────────────────────────────────
// 3. DOM REFERENCES
//    Grab the elements we'll update frequently.
// ──────────────────────────────────────────────────────────
const quoteText   = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");
const generateBtn = document.getElementById("generateBtn");
const copyBtn     = document.getElementById("copyBtn");
const tweetBtn    = document.getElementById("tweetBtn");
const toast       = document.getElementById("toast");

// ──────────────────────────────────────────────────────────
// 4. STATE
//    Track which quote index was last shown so we never
//    immediately repeat the same quote.
// ──────────────────────────────────────────────────────────
let lastIndex = -1;

// ──────────────────────────────────────────────────────────
// 5. HELPER — getRandomIndex
//    Returns a random index that is different from lastIndex.
// ──────────────────────────────────────────────────────────
function getRandomIndex() {
  let index;
  do {
    index = Math.floor(Math.random() * quotes.length);
  } while (index === lastIndex);  // keep trying until we get a new one
  return index;
}

// ──────────────────────────────────────────────────────────
// 6. HELPER — applyRandomGradient
//    Picks a gradient from the pool and sets it as the
//    body's background via inline CSS.
// ──────────────────────────────────────────────────────────
function applyRandomGradient() {
  const palette = gradients[Math.floor(Math.random() * gradients.length)];
  // Build the CSS gradient string from the colour array
  const gradient = `linear-gradient(135deg, ${palette.join(", ")})`;
  document.body.style.background = gradient;
}

// ──────────────────────────────────────────────────────────
// 7. CORE — showQuote
//    Fades out the current text, swaps it, then fades back in.
// ──────────────────────────────────────────────────────────
function showQuote() {
  // Step A: fade out
  quoteText.classList.add("fade-out");
  quoteAuthor.classList.add("fade-out");

  // Step B: wait for the CSS transition to finish (~450ms),
  //         then update content and fade back in
  setTimeout(() => {
    const index   = getRandomIndex();
    lastIndex     = index;
    const quote   = quotes[index];

    quoteText.textContent   = `"${quote.text}"`;
    quoteAuthor.textContent = `— ${quote.author}`;

    // Update the tweet link with the new quote
    const tweetText = encodeURIComponent(`"${quote.text}" — ${quote.author}`);
    tweetBtn.href   = `https://twitter.com/intent/tweet?text=${tweetText}`;

    // Remove fade-out so the CSS transition plays back in
    quoteText.classList.remove("fade-out");
    quoteAuthor.classList.remove("fade-out");

    // Change background colour for variety
    applyRandomGradient();
  }, 450); // must match --transition-med in CSS (0.45s)
}

// ──────────────────────────────────────────────────────────
// 8. FEATURE — Copy to Clipboard
//    Uses the modern Clipboard API with a graceful fallback.
// ──────────────────────────────────────────────────────────
function copyQuote() {
  const text = `${quoteText.textContent} ${quoteAuthor.textContent}`;

  if (navigator.clipboard && window.isSecureContext) {
    // Modern approach (HTTPS or localhost)
    navigator.clipboard.writeText(text).then(showToast);
  } else {
    // Legacy fallback using a hidden textarea
    const textarea    = document.createElement("textarea");
    textarea.value    = text;
    textarea.style.position = "fixed";   // prevent scrolling to bottom
    textarea.style.opacity  = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    showToast();
  }
}

// ──────────────────────────────────────────────────────────
// 9. HELPER — showToast
//    Briefly shows a "Copied!" confirmation message.
// ──────────────────────────────────────────────────────────
function showToast() {
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

// ──────────────────────────────────────────────────────────
// 10. EVENT LISTENERS
// ──────────────────────────────────────────────────────────
generateBtn.addEventListener("click", showQuote);
copyBtn.addEventListener("click", copyQuote);

// ──────────────────────────────────────────────────────────
// 11. INITIALISE — show a quote immediately on page load
// ──────────────────────────────────────────────────────────
showQuote();
