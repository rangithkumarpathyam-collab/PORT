document.addEventListener('DOMContentLoaded', () => {

    // ===========================
    // Scroll Reveal Animation
    // ===========================
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                entry.target.classList.remove('hidden');

                // Animate progress bars when skills section is visible
                entry.target.querySelectorAll('.progress[data-width]').forEach(bar => {
                    requestAnimationFrame(() => {
                        bar.style.width = bar.getAttribute('data-width');
                    });
                });
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.hidden').forEach(el => observer.observe(el));

    // ===========================
    // Navbar Scroll Effect
    // ===========================
    const navbar = document.querySelector('.glass-nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.style.background = 'rgba(8, 8, 8, 0.92)';
            navbar.style.boxShadow = '0 1px 0 rgba(255,255,255,0.06)';
        } else {
            navbar.style.background = 'rgba(8, 8, 8, 0.75)';
            navbar.style.boxShadow = 'none';
        }
    });

    // ===========================
    // Active Nav Link on Scroll
    // ===========================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(a => {
            a.style.color = '';
            if (a.getAttribute('href') === `#${current}`) {
                a.style.color = 'var(--text)';
            }
        });
    });

    // ===========================
    // Mobile Menu Toggle
    // ===========================
    const hamburger = document.querySelector('.hamburger');
    const navLinksEl = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            const isOpen = navLinksEl.classList.contains('mobile-open');
            if (isOpen) {
                navLinksEl.classList.remove('mobile-open');
                Object.assign(navLinksEl.style, { display: '' });
            } else {
                navLinksEl.classList.add('mobile-open');
                Object.assign(navLinksEl.style, {
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'absolute',
                    top: '70px',
                    left: '0',
                    width: '100%',
                    background: 'rgba(8,8,8,0.97)',
                    padding: '1.5rem 5%',
                    gap: '1.2rem',
                    borderBottom: '1px solid rgba(255,255,255,0.06)'
                });
            }
        });
    }

    // ===========================
    // Smooth Scroll Anchor Links
    // ===========================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                if (navLinksEl.classList.contains('mobile-open')) {
                    navLinksEl.classList.remove('mobile-open');
                    navLinksEl.style.display = '';
                }
            }
        });
    });

    // ===========================
    // Cursor Glow Effect (subtle)
    // ===========================
    const glow = document.createElement('div');
    Object.assign(glow.style, {
        position: 'fixed',
        width: '320px',
        height: '320px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(200,242,48,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: '0',
        transition: 'transform 0.1s',
        transform: 'translate(-50%, -50%)',
        top: '0', left: '0'
    });
    document.body.appendChild(glow);

    window.addEventListener('mousemove', e => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
    });
});

// ===========================
// Form Submit Handler
// ===========================
function handleFormSubmit(form) {
    const btn = form.querySelector('.submit-btn');
    btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
    btn.style.background = '#2ecc71';
    btn.style.color = '#fff';
    btn.disabled = true;
    setTimeout(() => {
        btn.innerHTML = 'Send Message <i class="fas fa-paper-plane"></i>';
        btn.style.background = '';
        btn.style.color = '';
        btn.disabled = false;
        form.reset();
    }, 3000);
}
