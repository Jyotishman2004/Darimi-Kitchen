/* ============================================================
   Darimi Kitchen — JavaScript
   Toggle menu, mobile nav, scroll animations, responsive title
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ─── Responsive Hero Title ───
    const heroTitle = document.getElementById('heroTitle');


    // ─── Toggle Full Menu (Expand / Collapse) ───
    const toggleBtn = document.getElementById('toggleMenuBtn');
    const toggleText = document.getElementById('toggleMenuText');
    const menuIcon = document.getElementById('menuIcon');
    const fullMenu = document.getElementById('fullMenu');
    let isMenuOpen = false;

    if (toggleBtn && fullMenu) {
        toggleBtn.addEventListener('click', () => {
            isMenuOpen = !isMenuOpen;
            fullMenu.classList.toggle('open', isMenuOpen);
            toggleBtn.classList.toggle('is-open', isMenuOpen);
            toggleText.textContent = isMenuOpen ? 'Collapse Menu' : 'View Full Menu';
        });
    }


    // ─── Mobile Menu Toggle ───
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenuIcon = document.getElementById('mobileMenuIcon');
    const mobileMenu = document.getElementById('mobileMenu');
    let isMobileMenuOpen = false;

    if (mobileMenuToggle && mobileMenu) {
        mobileMenuToggle.addEventListener('click', () => {
            isMobileMenuOpen = !isMobileMenuOpen;
            mobileMenu.classList.toggle('open', isMobileMenuOpen);
            mobileMenuIcon.textContent = isMobileMenuOpen ? 'close' : 'menu';
        });

        // Close mobile menu when a link is clicked
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                isMobileMenuOpen = false;
                mobileMenu.classList.remove('open');
                mobileMenuIcon.textContent = 'menu';
            });
        });
    }


    // ─── Scroll-triggered Animations (IntersectionObserver) ───
    const animatedElements = document.querySelectorAll('.animate-in');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -40px 0px'
        });

        animatedElements.forEach(el => {
            // Pause animation until element is in view
            el.style.animationPlayState = 'paused';
            observer.observe(el);
        });
    } else {
        // Fallback: just show everything
        animatedElements.forEach(el => {
            el.style.opacity = '1';
        });
    }


    // ─── Active Nav Link Highlight on Scroll (Scrollspy) ───
    const navSections = [
        document.getElementById('home'),
        document.getElementById('menu'),
        document.getElementById('testimonials'),
        document.getElementById('location')
    ].filter(Boolean);

    const navLinks = document.querySelectorAll('.header__nav-link');

    function highlightNav() {
        // Check if user has scrolled near the bottom of the page
        const isNearBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 90);
        
        if (isNearBottom) {
            navLinks.forEach(link => {
                link.classList.remove('header__nav-link--active');
                if (link.getAttribute('href') === '#location') {
                    link.classList.add('header__nav-link--active');
                }
            });
            return;
        }

        const scrollY = window.scrollY + 140; // sticky header + lookahead buffer

        navSections.forEach(section => {
            const rect = section.getBoundingClientRect();
            const sectionTop = rect.top + window.scrollY;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('header__nav-link--active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('header__nav-link--active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNav, { passive: true });
    highlightNav();


    // ─── Smooth Scroll for Anchor Links (with header offset) ───
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || !targetId) return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                const header = document.getElementById('header');
                const headerHeight = header ? header.offsetHeight : 70;
                const elementPosition = targetEl.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = Math.max(0, elementPosition - headerHeight - 12);

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });

                // Update active state immediately on click
                if (this.classList.contains('header__nav-link')) {
                    navLinks.forEach(l => l.classList.remove('header__nav-link--active'));
                    this.classList.add('header__nav-link--active');
                }
            }
        });
    });

});
