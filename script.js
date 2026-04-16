document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initial State & UI Elements
    const loader = document.getElementById('loader');
    const progressBar = document.createElement('div');
    progressBar.id = 'progress-bar';
    document.body.prepend(progressBar);

    const backToTop = document.createElement('div');
    backToTop.className = 'back-to-top';
    backToTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    document.body.appendChild(backToTop);

    // 2. Loader Handler
    window.addEventListener('load', () => {
        setTimeout(() => {
            if (loader) {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
            }
        }, 800);
    });

    // 3. Scroll Events (Progress Bar & Back to Top)
    window.addEventListener('scroll', () => {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";

        if (winScroll > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 4. Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icons could be added here
        });
    }

    // 5. Dynamic Scroll Reveal
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => revealObserver.observe(el));

    // 6. Carousel (Services) - Optimized Loop
    const serviceSlides = document.querySelectorAll('.carousel-slide');
    let currentServiceSlide = 0;

    if (serviceSlides.length > 0) {
        setInterval(() => {
            serviceSlides[currentServiceSlide].classList.remove('active');
            currentServiceSlide = (currentServiceSlide + 1) % serviceSlides.length;
            serviceSlides[currentServiceSlide].classList.add('active');
        }, 3000);
    }

    // 7. Budget Simulation (Optimized)
    const serviceSelect = document.getElementById('service-select');
    const budgetResult = document.getElementById('budget-result');
    const budgetValue = budgetResult?.querySelector('span');

    if (serviceSelect && budgetResult) {
        serviceSelect.addEventListener('change', (e) => {
            const val = parseFloat(e.target.value);
            if (val > 0) {
                budgetValue.textContent = `R$ ${val.toFixed(2).replace('.', ',')}`;
                budgetResult.style.display = 'block';
                budgetResult.classList.add('fade-in');
            } else {
                budgetResult.style.display = 'none';
            }
        });
    }

    // 8. Smooth Scroll for all anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                if (navLinks?.classList.contains('active')) {
                    navLinks.classList.remove('active');
                }
                
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 9. WhatsApp Regional Menu
    const waFloatBtn = document.getElementById('wa-float-btn');
    const waMenu = document.getElementById('wa-menu');

    if (waFloatBtn && waMenu) {
        waFloatBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            waMenu.classList.toggle('active');
        });

        document.addEventListener('click', (e) => {
            if (!waMenu.contains(e.target) && !waFloatBtn.contains(e.target)) {
                waMenu.classList.remove('active');
            }
        });
    }
});
