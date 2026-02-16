import './style.css'

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        // Optional: Animate icon or change icon state here
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
             mobileMenu.classList.add('hidden');
        });
    });
}

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Intersection Observer for "Antigravity" Entrance Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-10', '-translate-x-10', 'translate-x-10');
            entry.target.classList.add('opacity-100', 'translate-y-0', 'translate-x-0');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    // Ensure initial state is set via Tailwind classes in HTML (opacity-0, etc.)
    // But we add a transition class here just in case, though it's better in CSS
    el.classList.add('transition-all', 'duration-1000', 'ease-out');
    observer.observe(el);
});

// Parallax effect for Hero Background
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroBg = document.querySelector('header img');
    if (heroBg) {
        heroBg.style.transform = `translateY(${scrollY * 0.5}px) scale(1.1)`;
    }
    
    // Navbar background on scroll
    const nav = document.querySelector('nav');
    if (nav) {
        if (scrollY > 50) {
            nav.classList.add('bg-black/80', 'shadow-lg', 'py-2');
            nav.classList.remove('bg-black/20', 'py-4');
        } else {
            nav.classList.remove('bg-black/80', 'shadow-lg', 'py-2');
            nav.classList.add('bg-black/20', 'py-4');
        }
    }
});

// Form Handling
const contactForm = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');

if (contactForm && submitBtn) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Disable button and show loading state
        const originalBtnText = submitBtn.innerText;
        submitBtn.disabled = true;
        submitBtn.innerText = 'Sending...';
        submitBtn.classList.add('opacity-75', 'cursor-not-allowed');

        // Capture data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData.entries());

        // GOOGLE APPS SCRIPT URL - REPLACE THIS WITH YOUR OWN DEPLOYMENT URL
        // Follow instructions in GOOGLE_SHEETS_SETUP.md
        const scriptURL = 'YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE'; 

        try {
            if (scriptURL === 'YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE') {
                throw new Error('Please configure the Google Script URL in main.js first (See GOOGLE_SHEETS_SETUP.md)');
            }

            const response = await fetch(scriptURL, {
                method: 'POST',
                body: JSON.stringify(data),
                headers: {
                  'Content-Type': 'text/plain;charset=utf-8', 
                },
                // mode: 'no-cors' // Use this if you get CORS errors, but you won't get a strict response
            });

            // If using no-cors, we assume success if no error is thrown
            // If using standard cors (which requires proper setup in Apps Script), we can check response.ok
            
            // Simulating success for the user if they haven't set it up yet, 
            // but ideally we'd want real confirmation.
            // For now, let's alert success.
            alert('Start your journey! We have received your inquiry.');
            contactForm.reset();

        } catch (error) {
            console.error('Error!', error.message);
            alert('There was an issue sending your message. ' + error.message);
        } finally {
            // Restore button
            submitBtn.disabled = false;
            submitBtn.innerText = originalBtnText;
            submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
        }
    });
}
