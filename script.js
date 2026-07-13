document.addEventListener('DOMContentLoaded', () => {
    
    // =========================================
    // 1. CUSTOM CURSOR GLOW
    // =========================================
    const cursor = document.querySelector('.cursor-glow');
    
    // Hanya aktifkan di desktop
    if(window.innerWidth > 992) {
        document.addEventListener('mousemove', (e) => {
            requestAnimationFrame(() => {
                cursor.style.left = e.clientX + 'px';
                cursor.style.top = e.clientY + 'px';
            });
        });

        const clickables = document.querySelectorAll('a, button, .magnetic-btn');
        clickables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursor.style.background = 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%)';
            });
            el.addEventListener('mouseleave', () => {
                cursor.style.transform = 'translate(-50%, -50%) scale(1)';
                cursor.style.background = 'radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)';
            });
        });
    }

    // =========================================
    // 2. TYPING EFFECT LOGIC & LOADING
    // =========================================
    const typingTextElement = document.getElementById('typing-text');
    const introSubtitle = document.getElementById('intro-subtitle');
    const enterBtn = document.getElementById('enter-btn'); // Dideklarasikan sekali di sini

    const textArray = ["Halo semua...", "Perkenalkan...", "Saya Gilang Fajar Ramdani."];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const currentText = textArray[textIndex];
        
        if (isDeleting) {
            typingTextElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingTextElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 40 : Math.random() * 50 + 80;

        if (!isDeleting && charIndex === currentText.length) {
            if (textIndex === textArray.length - 1) {
                setTimeout(() => {
                    introSubtitle.classList.remove('js-hidden');
                    introSubtitle.classList.add('js-show');
                    
                    setTimeout(() => {
                        enterBtn.classList.remove('js-hidden');
                        enterBtn.classList.add('js-show');
                    }, 400); 
                    
                }, 500); 
                return; 
            } else {
                typeSpeed = 1000; 
                isDeleting = true;
            }
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex++;
            typeSpeed = 400; 
        }

        setTimeout(typeEffect, typeSpeed);
    }

    // Menghilangkan loading setelah 2 detik dan memulai ketikan
    setTimeout(() => {
        const loadingState = document.getElementById('loading-state');
        const introContent = document.getElementById('intro-content');
        
        if(loadingState && introContent) {
            loadingState.style.display = 'none';
            introContent.classList.remove('hidden');
            typeEffect(); 
        }
    }, 2000); 

    // =========================================
    // 3. TRANSISI KE MAIN CONTENT
    // =========================================
    const openingScreen = document.getElementById('opening-screen');
    const mainContent = document.getElementById('main-content');
    const mainFooter = document.getElementById('main-footer');

    if(enterBtn) {
        enterBtn.addEventListener('click', () => {
            openingScreen.style.opacity = '0';
            setTimeout(() => {
                openingScreen.classList.add('hidden');
                mainContent.classList.remove('hidden');
                mainFooter.classList.remove('hidden');
                window.scrollTo(0, 0);
                triggerScrollReveal();
            }, 800);
        });
    }

    // =========================================
    // 4. SCROLL REVEAL ANIMATION 
    // =========================================
    const revealElements = document.querySelectorAll('.reveal');
    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); 
            }
        });
    }, revealOptions);

    function triggerScrollReveal() {
        revealElements.forEach(el => {
            revealOnScroll.observe(el);
        });
    }

    // =========================================
    // 5. MAGNETIC BUTTON EFFECT
    // =========================================
    const magneticButtons = document.querySelectorAll('.magnetic-btn');

    magneticButtons.forEach(btn => {
        btn.addEventListener('mousemove', function(e) {
            const position = btn.getBoundingClientRect();
            const x = e.pageX - position.left - position.width / 2;
            const y = e.pageY - position.top - position.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.5}px)`;
        });

        btn.addEventListener('mouseleave', function() {
            btn.style.transform = 'translate(0px, 0px)';
        });
    });

    // =========================================
    // 6. MOUSE PARALLAX PADA HERO VISUAL
    // =========================================
    const heroVisual = document.querySelector('.hero-visual');
    if(heroVisual && window.innerWidth > 992) {
        document.addEventListener('mousemove', (e) => {
            const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
            const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
            heroVisual.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        });
        
        document.addEventListener('mouseleave', () => {
            heroVisual.style.transform = `rotateY(0deg) rotateX(0deg)`;
            heroVisual.style.transition = `transform 0.5s ease`;
        });
        document.addEventListener('mouseenter', () => {
            heroVisual.style.transition = `none`;
        });
    }
});

document.querySelectorAll('.locked-item').forEach(item => {
    item.addEventListener('click', () => {
        const message = item.getAttribute('data-message');
        item.innerHTML = `<p style="text-align:center; padding:10px;">${message}</p>`;
        item.style.cursor = "default";
    });
});

