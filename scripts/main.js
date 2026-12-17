document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const navLinksLi = document.querySelectorAll('.nav-links li');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            // Toggle Nav
            navLinks.classList.toggle('nav-active');
            
            // Burger Animation
            hamburger.classList.toggle('toggle');
        });

        // Close menu when a link is clicked
        navLinksLi.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('nav-active');
                hamburger.classList.remove('toggle');
            });
        });
    }

    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => observer.observe(el));
    
    // Scroll to Top Button Logic
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => smoothScrollTo(0));
    }

    // Smooth scroll with easing (anchor links + scroll-to-top)
    let scrollRaf = null;
    function smoothScrollTo(targetY, duration = 700) {
        if (scrollRaf) cancelAnimationFrame(scrollRaf);
        const startY = window.scrollY;
        const maxY = document.documentElement.scrollHeight - window.innerHeight;
        const endY = Math.max(0, Math.min(targetY, maxY));
        const distance = endY - startY;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || Math.abs(distance) < 2) {
            window.scrollTo({ top: endY, behavior: 'instant' });
            return;
        }
        const easeInOutCubic = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const startTime = performance.now();
        const step = now => {
            const progress = Math.min((now - startTime) / duration, 1);
            window.scrollTo({ top: startY + distance * easeInOutCubic(progress), behavior: 'instant' });
            scrollRaf = progress < 1 ? requestAnimationFrame(step) : null;
        };
        scrollRaf = requestAnimationFrame(step);
        // Stop if the user scrolls manually
        const cancel = () => { if (scrollRaf) cancelAnimationFrame(scrollRaf); scrollRaf = null; };
        ['wheel', 'touchstart', 'keydown'].forEach(ev =>
            window.addEventListener(ev, cancel, { once: true, passive: true }));
    }

    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const id = link.getAttribute('href');
            if (id.length < 2) return;
            const target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            smoothScrollTo(target.getBoundingClientRect().top + window.scrollY);
            history.pushState(null, '', id);
        });
    });
});

// Private repos are not visible to the public API: update this number by hand.
const PRIVATE_REPO_COUNT = 4;
// Languages of the private repos (repo count per language, CSS excluded): update by hand too.
const PRIVATE_REPO_LANGS = { 'Python': 2, 'HTML': 1 };

// GitHub Stats (public API, no token)
document.addEventListener('DOMContentLoaded', async () => {
    const box = document.getElementById('ghStats');
    if (!box) return;
    try {
        const res = await fetch('https://api.github.com/users/YunusNakkas/repos?per_page=100&type=owner&sort=pushed');
        if (!res.ok) throw new Error(res.status);
        const repos = await res.json();
        if (!repos.length) return;

        const counts = {};
        repos.forEach(r => { if (r.language && r.language !== 'CSS') counts[r.language] = (counts[r.language] || 0) + 1; });
        Object.entries(PRIVATE_REPO_LANGS).forEach(([l, n]) => { counts[l] = (counts[l] || 0) + n; });
        const langs = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        const total = langs.reduce((sum, l) => sum + l[1], 0);
        const colors = {
            'Python': '#3776AB', 'C#': '#9B4F96', 'Jupyter Notebook': '#DA5B0B', 'JavaScript': '#F1E05A',
            'HTML': '#E34F26', 'CSS': '#563D7C', 'Dart': '#00B4AB'
        };
        const fallback = ['#58a6ff', '#a371f7', '#3fb950', '#d29922', '#f778ba'];

        document.getElementById('ghRepos').textContent = repos.length;
        document.getElementById('ghPrivate').textContent = PRIVATE_REPO_COUNT;
        document.getElementById('ghLangs').textContent = langs.length;
        const days = Math.floor((Date.now() - new Date(repos[0].pushed_at)) / 86400000);
        document.getElementById('ghUpdated').textContent = days <= 0 ? 'Bugün' : days + ' gün önce';

        const bar = document.getElementById('ghLangBar');
        const list = document.getElementById('ghLangList');
        langs.forEach(([name, n], i) => {
            const color = colors[name] || fallback[i % fallback.length];
            const pct = Math.round(n / total * 100);
            bar.insertAdjacentHTML('beforeend', `<div style="width:${n / total * 100}%;background:${color}"></div>`);
            const li = document.createElement('li');
            const dot = document.createElement('i');
            dot.style.background = color;
            li.append(dot, `${name} ${pct}%`);
            list.appendChild(li);
        });
        box.hidden = false;
    } catch (e) {
        // API unreachable or rate limited: keep the block hidden
    }
});
