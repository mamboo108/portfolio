/**
 * Antony George Mampilly - Portfolio Dynamic Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
    initTypewriter();
    initMobileMenu();
    initScrollSpy();
    initContactForm();
    initConsoleEasterEgg();
});

/**
 * 1. Typewriter Effect
 */
function initTypewriter() {
    const textElement = document.querySelector('.typing-text');
    if (!textElement) return;

    const words = [
        "Computer Science & Business Systems Student",
        "Business Analytics Enthusiast",
        "AI Developer (RAG & NLP)",
        "SEO Specialist"
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            textElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting is faster
        } else {
            textElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 80;
        }

        if (!isDeleting && charIndex === currentWord.length) {
            // Pause at the end of the word
            typingSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 400; // Pause before typing next word
        }

        setTimeout(type, typingSpeed);
    }

    type();
}

/**
 * 2. Mobile Menu Toggle
 */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-links-container');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!menuBtn || !navMenu) return;

    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuBtn.contains(e.target) && !navMenu.contains(e.target)) {
            menuBtn.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

/**
 * 3. Active Navigation Indicator on Scroll (Scroll-Spy)
 */
function initScrollSpy() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!sections.length || !navLinks.length) return;

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // Offset

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === currentSectionId) {
                link.classList.add('active');
            }
        });
    });
}

/**
 * 4. Contact Form Handling
 */
function initContactForm() {
    const form = document.getElementById('portfolio-contact-form');
    const successBanner = document.getElementById('form-success-msg');

    if (!form || !successBanner) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameVal = document.getElementById('form-name').value;
        const emailVal = document.getElementById('form-email').value;
        const messageVal = document.getElementById('form-message').value;
        
        // Instantly hide the form and show success animation for optimal UX
        form.style.display = 'none';
        successBanner.classList.add('active');

        // Dispatch AJAX request to FormSubmit API in the background
        fetch("https://formsubmit.co/ajax/antonymampilly10@gmail.com", {
            method: "POST",
            headers: { 
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                name: nameVal,
                email: emailVal,
                message: messageVal,
                _subject: "New Portfolio Message from " + nameVal
            })
        })
        .then(response => response.json())
        .then(data => {
            console.log("FormSubmit response:", data);
        })
        .catch(err => {
            console.error("FormSubmit error:", err);
        });
        
        form.reset();
    });
}



/**
 * 6. F12 Console Easter Egg Logger
 */
function initConsoleEasterEgg() {
    console.log(
        "%c👋 WELCOME TO ANTONY GEORGE'S CONSOLE %c\n\nLooking for a developer who understands both Software Engineering and Business Systems?\nYou are in the right place! Press F12 to read this, so you must be a developer or technical recruiter.\n\n%cResume details, source codes, and direct contacts are listed below: %c\n\n📫 Email: antonymampilly10@gmail.com\n🔗 LinkedIn: linkedin.com/in/antony-george-mampilly-831996292\n🐙 GitHub: github.com/mamboo108\n",
        "background: #0d1326; color: #00f2fe; padding: 12px; font-size: 16px; font-family: monospace; font-weight: bold; border: 1px solid rgba(0, 242, 254, 0.3); border-radius: 4px;",
        "color: #cbd5e1; font-size: 13px; font-family: monospace;",
        "color: #9d4edd; font-weight: bold; font-family: monospace;",
        "color: #cbd5e1; font-size: 12px; font-family: monospace;"
    );
}
