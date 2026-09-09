// ============ FOOTER YEAR ============
document.getElementById('year').textContent = new Date().getFullYear();

// ============ DARK MODE TOGGLE ============
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeToggle2 = document.getElementById('themeToggle2');

function setTheme(theme) {
    if (theme === 'dark') {
        root.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
    } else {
        root.removeAttribute('data-theme');
        themeToggle.textContent = '🌙';
    }
    localStorage.setItem('wanderly-theme', theme);
}

function toggleTheme() {
    const isDark = root.getAttribute('data-theme') === 'dark';
    setTheme(isDark ? 'light' : 'dark');
}

// Restore saved theme on load
const savedTheme = localStorage.getItem('wanderly-theme');
if (savedTheme) setTheme(savedTheme);

themeToggle.addEventListener('click', toggleTheme);
if (themeToggle2) themeToggle2.addEventListener('click', toggleTheme);

// ============ HERO "BOARDING PASS" TYPING EFFECT ============
const destTyped = document.getElementById('destTyped');
const heroDestinations = ['KYOTO', 'LISBON', 'CUSCO', 'MARRAKECH', 'REYKJAVIK'];
let destIndex = 0;
let charIndex = 0;
let typingForward = true;

function typeDestination() {
    const current = heroDestinations[destIndex];

    if (typingForward) {
        charIndex++;
        destTyped.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
            typingForward = false;
            setTimeout(typeDestination, 1200); // pause on full word
            return;
        }
    } else {
        charIndex--;
        destTyped.textContent = current.slice(0, charIndex) || '?';
        if (charIndex === 0) {
            typingForward = true;
            destIndex = (destIndex + 1) % heroDestinations.length;
        }
    }
    setTimeout(typeDestination, typingForward ? 120 : 60);
}

typeDestination();

// ============ TRIP PLANNER "SURPRISE ME" DEMO ============
const rollDestBtn = document.getElementById('rollDestBtn');
const demoText = document.getElementById('demoText');
const travelerCount = document.getElementById('travelerCount');

const surpriseDestinations = [
    { name: 'Kyoto, Japan', tip: 'Go in early spring for the cherry blossoms.' },
    { name: 'Lisbon, Portugal', tip: 'Ride Tram 28 at sunrise, before the crowds.' },
    { name: 'Cusco, Peru', tip: 'Spend 2 days acclimatizing before Machu Picchu.' },
    { name: 'Marrakech, Morocco', tip: 'Stay in a riad near the Jemaa el-Fnaa square.' },
    { name: 'Reykjavik, Iceland', tip: 'Chase the northern lights outside the city.' },
    { name: 'Hoi An, Vietnam', tip: 'Get a custom outfit tailored in a single day.' },
    { name: 'Cape Town, South Africa', tip: 'Take the cable car up Table Mountain at dawn.' },
    { name: 'Ubud, Bali', tip: 'Rent a scooter and explore the rice terraces.' }
];

let clickCount = 0;

function rollDestination() {
    clickCount++;
    const pick = surpriseDestinations[Math.floor(Math.random() * surpriseDestinations.length)];

    demoText.textContent = pick.name;
    demoText.classList.remove('pulse');
    void demoText.offsetWidth; // restart animation
    demoText.classList.add('pulse');

    // small hint under the number, reusing the existing hint paragraph
    const hint = document.querySelector('.demo-hint');
    if (hint) hint.textContent = pick.tip;

    // nudge the "travelers this year" counter for a sense of activity
    if (travelerCount) {
        const current = parseInt(travelerCount.textContent.replace(/,/g, ''), 10) || 0;
        travelerCount.textContent = (current + 1).toLocaleString('en-US');
    }
}

if (rollDestBtn) rollDestBtn.addEventListener('click', rollDestination);

// ============ TRIP LENGTH SLIDER ============
const daysInput = document.getElementById('days');
const daysValue = document.getElementById('daysValue');

if (daysInput && daysValue) {
    daysInput.addEventListener('input', () => {
        daysValue.textContent = daysInput.value;
    });
}

// ============ BOOKING FORM SUBMIT ============
const bookForm = document.getElementById('bookForm');
const formSuccess = document.getElementById('formSuccess');

if (bookForm) {
    bookForm.addEventListener('submit', (event) => {
        event.preventDefault();

        // Basic client-side check (HTML5 required/type handles most of this already)
        if (!bookForm.checkValidity()) {
            bookForm.reportValidity();
            return;
        }

        formSuccess.hidden = false;
        bookForm.reset();
        daysValue.textContent = daysInput.value; // reset slider label back to default

        // Scroll the success message into view on small screens
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
}
