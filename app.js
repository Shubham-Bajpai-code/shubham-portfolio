// Portfolio Interactive Features
document.addEventListener('DOMContentLoaded', function() {
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    const heroCtaButton = document.querySelector('.hero-cta');
    
    // Add click handlers for navigation
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Hero CTA button scroll to experience section
    if (heroCtaButton) {
        heroCtaButton.addEventListener('click', function() {
            const experienceSection = document.querySelector('#experience');
            if (experienceSection) {
                const offsetTop = experienceSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Initialize counter values with correct data
    const counterData = {
        0: { target: 70, symbol: '%' },    // Reduction in processing time
        1: { target: 10, symbol: '+' },    // Platform integrations  
        2: { target: 50, symbol: '%' },    // Faster upload times
        3: { target: 1.5, symbol: '', suffix: 'M' }  // Million data points
    };
    
    // Set initial counter values
    const metricNumbers = document.querySelectorAll('.metric-number');
    metricNumbers.forEach((counter, index) => {
        const data = counterData[index];
        if (data) {
            counter.dataset.target = data.target;
            if (data.suffix) {
                counter.parentNode.querySelector('.metric-symbol').textContent = data.suffix;
            } else {
                counter.parentNode.querySelector('.metric-symbol').textContent = data.symbol;
            }
        }
    });
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    let countersAnimated = false;
    let skillsAnimated = false;
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Trigger counter animations for achievement cards (only once)
                if (entry.target.classList.contains('achievements') && !countersAnimated) {
                    animateCounters();
                    countersAnimated = true;
                }
                
                // Animate skill cubes (only once)
                if (entry.target.classList.contains('skills') && !skillsAnimated) {
                    animateSkillCubes();
                    skillsAnimated = true;
                }
            }
        });
    }, observerOptions);
    
    // Observe sections for animations
    const sectionsToObserve = document.querySelectorAll('section');
    sectionsToObserve.forEach(section => {
        observer.observe(section);
    });
    
    // Counter animation for achievement metrics
    function animateCounters() {
        const counters = document.querySelectorAll('.metric-number');
        
        counters.forEach((counter, index) => {
            const data = counterData[index];
            if (!data) return;
            
            const target = data.target;
            const duration = 2000; // 2 seconds
            const start = performance.now();
            const startValue = 0;
            
            function updateCounter(currentTime) {
                const elapsed = currentTime - start;
                const progress = Math.min(elapsed / duration, 1);
                
                // Easing function for smooth animation
                const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                const currentValue = startValue + (target - startValue) * easeOutQuart;
                
                // Format the number based on target
                if (target === 1.5) {
                    counter.textContent = currentValue.toFixed(1);
                } else {
                    counter.textContent = Math.floor(currentValue);
                }
                
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            }
            
            requestAnimationFrame(updateCounter);
        });
    }
    
    // Animate skill cubes with staggered delay
    function animateSkillCubes() {
        const skillCubes = document.querySelectorAll('.skill-cube');
        
        skillCubes.forEach((cube, index) => {
            setTimeout(() => {
                cube.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
                cube.style.opacity = '1';
            }, index * 100);
        });
    }
    
    // Enhanced 3D tilt effect for cards
    function add3DTiltEffect(elements) {
        elements.forEach(element => {
            element.addEventListener('mousemove', function(e) {
                const rect = element.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 8; // Reduced intensity
                const rotateY = (centerX - x) / 8;
                
                element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(15px) scale(1.02)`;
            });
            
            element.addEventListener('mouseleave', function() {
                element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0) scale(1)';
            });
        });
    }
    
    // Apply 3D tilt effect to experience cards
    const experienceCards = document.querySelectorAll('.card-3d');
    add3DTiltEffect(experienceCards);
    
    // Apply 3D tilt effect to skill icons
    const skillIcons = document.querySelectorAll('.skill-icon-3d');
    add3DTiltEffect(skillIcons);
    
    // Apply 3D tilt effect to contact form
    const contactForm = document.querySelector('.form-3d');
    if (contactForm) {
        add3DTiltEffect([contactForm]);
    }
    
    // Enhanced hover effects for skill cubes with random rotation
    const skillCubes = document.querySelectorAll('.skill-cube');
    skillCubes.forEach(cube => {
        cube.addEventListener('mouseenter', function() {
            // Add random rotation for more dynamic effect
            const randomRotateX = (Math.random() - 0.5) * 40;
            const randomRotateY = (Math.random() - 0.5) * 40;
            
            this.style.transform = `rotateX(${randomRotateX}deg) rotateY(${randomRotateY}deg) translateZ(15px) scale(1.1)`;
        });
        
        cube.addEventListener('mouseleave', function() {
            this.style.transform = 'rotateX(0) rotateY(0) translateZ(0) scale(1)';
        });
    });
    
    // Parallax scrolling effect for background shapes
    function handleParallaxScroll() {
        const scrolled = window.pageYOffset;
        const shapes = document.querySelectorAll('.geometric-shape');
        
        shapes.forEach((shape, index) => {
            const speed = 0.5 + (index * 0.1);
            const yPos = -(scrolled * speed);
            const rotation = scrolled * 0.1;
            shape.style.transform = `translateY(${yPos}px) rotate(${rotation}deg)`;
        });
        
        // Parallax for floating particles
        const particles = document.querySelectorAll('.particle');
        particles.forEach((particle, index) => {
            const speed = 0.3 + (index * 0.05);
            const yPos = -(scrolled * speed);
            particle.style.transform = `translateY(${yPos}px)`;
        });
    }
    
    // Throttled scroll handler for performance
    let ticking = false;
    function updateParallax() {
        handleParallaxScroll();
        updateActiveNavLink();
        updateNavbarBackground();
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
    
    // Active navigation link highlighting
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 120; // Account for navbar height
        
        sections.forEach(section => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${id}"]`);
            
            if (scrollPos >= top && scrollPos < bottom) {
                // Remove active class from all nav links
                navLinks.forEach(link => link.classList.remove('active'));
                // Add active class to current nav link
                if (navLink) {
                    navLink.classList.add('active');
                }
            }
        });
    }
    
    // Navbar background opacity on scroll
    const navbar = document.querySelector('.navbar');
    function updateNavbarBackground() {
        const scrolled = window.scrollY;
        const opacity = Math.min(scrolled / 100, 1);
        navbar.style.background = `rgba(var(--color-slate-900-rgb), ${0.7 + opacity * 0.25})`;
    }
    
    // Contact form handling with validation
    const contactFormElement = document.querySelector('.contact-form');
    if (contactFormElement) {
        contactFormElement.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const nameInput = this.querySelector('input[type="text"]');
            const emailInput = this.querySelector('input[type="email"]');
            const messageInput = this.querySelector('textarea');
            
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const message = messageInput.value.trim();
            
            // Simple form validation
            if (!name || !email || !message) {
                showNotification('Please fill in all fields', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate form submission with loading state
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;
            
            setTimeout(() => {
                showNotification('Message sent successfully! I\'ll get back to you soon.', 'success');
                this.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }
    
    // Notification system
    function showNotification(message, type = 'success') {
        // Remove existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.textContent = message;
        
        // Style the notification
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? 'var(--color-success)' : 'var(--color-error)'};
            color: var(--color-btn-primary-text);
            padding: var(--space-16) var(--space-24);
            border-radius: var(--radius-base);
            box-shadow: var(--shadow-lg);
            z-index: 9999;
            transform: translateX(400px);
            transition: transform var(--duration-normal) var(--ease-standard);
            max-width: 300px;
            font-size: var(--font-size-sm);
            line-height: 1.4;
        `;
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 4 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }
    
    // Enhanced typing effect for hero subtitle
    function typeWriter(element, text, speed = 50) {
        let i = 0;
        element.textContent = '';
        element.style.borderRight = '2px solid var(--color-primary)';
        
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            } else {
                // Remove cursor after typing is complete
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        }
        
        type();
    }
    
    // Initialize typing effect after page load
    setTimeout(() => {
        const heroSubtitle = document.querySelector('.hero-subtitle');
        if (heroSubtitle) {
            const originalText = heroSubtitle.textContent;
            typeWriter(heroSubtitle, originalText, 80);
        }
    }, 1500);
    
    // Interactive skill visualization with tooltips
    const skillIconsData = {
        python: { color: '#3776ab', description: 'High-performance data processing & automation' },
        aws: { color: '#ff9900', description: 'Cloud infrastructure & scalable solutions' },
        data: { color: '#1f77b4', description: 'Big data analytics & pipeline architecture' },
        web: { color: '#61dafb', description: 'Full-stack web development & APIs' }
    };
    
    const skillIcons3D = document.querySelectorAll('.skill-icon-3d');
    skillIcons3D.forEach(icon => {
        const skill = icon.dataset.skill;
        const data = skillIconsData[skill];
        
        if (data) {
            icon.addEventListener('mouseenter', function() {
                // Create tooltip
                const tooltip = document.createElement('div');
                tooltip.className = 'skill-tooltip';
                tooltip.textContent = data.description;
                tooltip.style.cssText = `
                    position: absolute;
                    top: -50px;
                    left: 50%;
                    transform: translateX(-50%);
                    background: var(--color-charcoal-800);
                    color: var(--color-text);
                    padding: var(--space-8) var(--space-12);
                    border-radius: var(--radius-sm);
                    font-size: var(--font-size-sm);
                    white-space: nowrap;
                    z-index: 100;
                    opacity: 0;
                    transition: opacity var(--duration-fast) var(--ease-standard);
                    box-shadow: var(--shadow-md);
                    max-width: 200px;
                    white-space: normal;
                    text-align: center;
                `;
                
                this.style.position = 'relative';
                this.appendChild(tooltip);
                
                setTimeout(() => {
                    tooltip.style.opacity = '1';
                }, 50);
            });
            
            icon.addEventListener('mouseleave', function() {
                const tooltip = this.querySelector('.skill-tooltip');
                if (tooltip) {
                    tooltip.remove();
                }
            });
        }
    });
    
    // Performance optimization: Intersection observer for heavy animations
    const heavyAnimationObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Start particle animations only when visible
                const particles = entry.target.querySelectorAll('.particle');
                particles.forEach(particle => {
                    particle.style.animationPlayState = 'running';
                });
            } else {
                // Pause particle animations when not visible for performance
                const particles = entry.target.querySelectorAll('.particle');
                particles.forEach(particle => {
                    particle.style.animationPlayState = 'paused';
                });
            }
        });
    }, { threshold: 0.1 });
    
    // Observe hero section for particle animation control
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        heavyAnimationObserver.observe(heroSection);
    }
    
    // Initialize social links to ensure they work properly
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Ensure the links work properly
            const href = this.getAttribute('href');
            if (href && (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('http'))) {
                // Let the default behavior handle the link
                return true;
            }
        });
    });
    
    // Add loading animation for initial page load
    function initializeLoadingAnimation() {
        const elements = document.querySelectorAll('.hero-name, .hero-subtitle, .hero-actions');
        elements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = 'all 0.8s ease-out';
            
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, 500 + (index * 200));
        });
    }
    
    // Initialize page animations
    initializeLoadingAnimation();
    
    // Add CSS for slide-in animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
        section.animate-in {
            animation: slideInUp 0.8s ease-out;
        }
        
        .hero-subtitle {
            border-right: 2px solid transparent;
        }
        
        .notification {
            font-family: var(--font-family-base);
        }
    `;
    document.head.appendChild(style);
    
    console.log('Portfolio initialized successfully! 🚀');
    console.log('All interactive features are now active.');
});