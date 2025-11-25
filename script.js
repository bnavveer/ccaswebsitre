// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');
    const navbar = document.querySelector('.navbar');
    let currentSection = 'background';
    let lastScrollTop = 0;
    let scrollThreshold = 100;

    // Navigation button click handlers
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');
            
            // Update active button
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Scroll to section
            scrollToSection(targetSection);
        });
    });

    // Scroll to section function
    function scrollToSection(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const offset = 80; // Account for fixed navbar
            const sectionPosition = section.getBoundingClientRect().top + window.pageYOffset - offset;
            
            window.scrollTo({
                top: sectionPosition,
                behavior: 'smooth'
            });
        }
    }

    // Update active section based on scroll position
    function updateActiveSection() {
        const scrollPosition = window.pageYOffset + 200; // Offset for better UX
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // Update active nav button
                navButtons.forEach(btn => {
                    if (btn.getAttribute('data-section') === sectionId) {
                        btn.classList.add('active');
                        currentSection = sectionId;
                    } else {
                        btn.classList.remove('active');
                    }
                });
                
                // Add active class to section
                sections.forEach(s => s.classList.remove('active'));
                section.classList.add('active');
            }
        });
    }

    // Handle navbar visibility and styling on scroll
    function handleNavbarScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const heroHeight = document.querySelector('.hero').offsetHeight;
        
        // Add scrolled class when past hero section
        if (scrollTop > heroHeight * 0.3) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show navbar based on scroll direction
        if (scrollTop > scrollThreshold) {
            if (scrollTop > lastScrollTop) {
                // Scrolling down - hide navbar
                navbar.classList.add('hidden');
            } else {
                // Scrolling up - show navbar
                navbar.classList.remove('hidden');
            }
        } else {
            // At top of page - always show
            navbar.classList.remove('hidden');
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }

    // Throttle scroll events for better performance
    let ticking = false;
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                updateActiveSection();
                handleNavbarScroll();
                ticking = false;
            });
            ticking = true;
        }
    });
    
    // Initial navbar state
    handleNavbarScroll();

    // Initial section activation
    updateActiveSection();

    // Smooth scroll for hero scroll indicator
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', function() {
            const firstSection = document.getElementById('background');
            if (firstSection) {
                const offset = 80;
                const sectionPosition = firstSection.getBoundingClientRect().top + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: sectionPosition,
                    behavior: 'smooth'
                });
            }
        });
    }

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.stat-card, .solution-card, .timeline-item, .intro-box, .language-visualization');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Animated number counting function
    function animateNumber(element, target, duration = 2000) {
        const start = 0;
        const increment = target / (duration / 16); // 60fps
        let current = start;
        
        // Check if original text had "+" suffix
        const originalText = element.getAttribute('data-original') || '';
        const hasPlus = originalText.includes('+');
        const suffix = hasPlus ? '+' : '';
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format number with commas for large numbers
            let displayValue = Math.floor(current);
            if (target >= 1000) {
                displayValue = displayValue.toLocaleString();
            }
            
            element.textContent = displayValue + suffix;
        }, 16);
    }

    // Intersection Observer for counting animation
    const statsObserverOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const statNumber = entry.target.querySelector('.stat-number');
                if (statNumber && statNumber.hasAttribute('data-target')) {
                    const target = parseInt(statNumber.getAttribute('data-target'));
                    const original = statNumber.getAttribute('data-original') || '';
                    statNumber.setAttribute('data-original', original);
                    entry.target.classList.add('counted');
                    animateNumber(statNumber, target);
                }
            }
        });
    }, statsObserverOptions);

    // Observe stat cards for counting animation
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        statsObserver.observe(card);
    });
});

