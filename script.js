// toggle icon navbar with accessibility improvements
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

function toggleMenu(explicitState) {
    if (!menuIcon || !navbar) return;
    const isOpen = typeof explicitState === 'boolean' ? explicitState : !navbar.classList.contains('active');
    navbar.classList.toggle('active', isOpen);
    menuIcon.classList.toggle('bx-x', isOpen);
    menuIcon.setAttribute('aria-expanded', String(isOpen));
}

if (menuIcon) {
    menuIcon.addEventListener('click', () => toggleMenu());
    menuIcon.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleMenu();
        }
    });
}

// close navbar when clicking nav links (mobile)
const navLinks = document.querySelectorAll('header nav a');
navLinks.forEach(link => {
    link.addEventListener('click', () => toggleMenu(false));
});

// scroll sections active link + sticky header
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', () => {
    const top = window.scrollY;
    sections.forEach(sec => {
        const offset = sec.offsetTop - 100;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if (top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
            });
            const activeLink = document.querySelector('header nav a[href*=' + id + ']');
            if (activeLink) activeLink.classList.add('active');
        }
    });

    const header = document.querySelector('header');
    if (header) header.classList.toggle('sticky', window.scrollY > 100);

    // auto close navbar on scroll
    toggleMenu(false);
});

// back to top smooth scroll
const backToTop = document.querySelector('.footer-iconTop a');
if (backToTop) {
    backToTop.addEventListener('click', (e) => {
        const home = document.querySelector('#home');
        if (home) {
            e.preventDefault();
            home.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
}

// reveal on scroll (simple)
const revealSelectors = [
    '.home-content',
    '.about .about-img',
    '.about .about-contents',
    '.education .education-content',
    '.skills .skills-content',
    '.contact form'
];

const revealElements = document.querySelectorAll(revealSelectors.join(','));
revealElements.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => io.observe(el));

