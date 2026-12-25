document.documentElement.classList.add('js-ready');

// Sticky nav shadow
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (!navbar) return;
    navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Scroll reveal
const reveals = Array.from(document.querySelectorAll('.reveal'));

function revealInViewport() {
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    reveals.forEach((el) => {
        if (el.classList.contains('visible')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= windowHeight * 0.95) {
            el.classList.add('visible');
        }
    });
}

function revealAll() {
    reveals.forEach((el) => el.classList.add('visible'));
}

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '0px 0px 40px 0px'
    });

    reveals.forEach((el) => observer.observe(el));
}

// Saat klik link anchor (misal #projects, #about, #contact), tampilkan elemennya langsung
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', () => {
        setTimeout(() => {
            revealInViewport();
            // Jika melompat ke bagian tertentu, pastikan section target dan isinya terlihat
            const targetId = anchor.getAttribute('href').slice(1);
            const targetEl = targetId ? document.getElementById(targetId) : null;
            if (targetEl) {
                targetEl.querySelectorAll('.reveal').forEach((child) => child.classList.add('visible'));
                if (targetEl.classList.contains('reveal')) {
                    targetEl.classList.add('visible');
                }
            }
        }, 80);
    });
});

window.addEventListener('scroll', revealInViewport, { passive: true });
window.addEventListener('resize', revealInViewport, { passive: true });
window.addEventListener('hashchange', revealInViewport);
window.addEventListener('load', () => {
    revealInViewport();
    // Jaga-jaga jika ada bagian yang terlewat setelah scroll jauh
    setTimeout(revealAll, 1500);
});

revealInViewport();