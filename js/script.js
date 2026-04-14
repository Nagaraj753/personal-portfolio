document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       Set Current Year in Footer
       ========================================================================== */
    document.getElementById('year').textContent = new Date().getFullYear();

    /* ==========================================================================
       Theme Toggle Logic
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggleBtn.querySelector('i');

    // Check local storage for theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        updateThemeIcon(savedTheme);
    } else {
        // Default to dark theme
        htmlElement.setAttribute('data-theme', 'dark');
        updateThemeIcon('dark');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });

    function updateThemeIcon(theme) {
        if (theme === 'dark') {
            themeIcon.className = 'fa-solid fa-sun'; // Show sun when dark to allow toggle to light
        } else {
            themeIcon.className = 'fa-solid fa-moon'; // Show moon when light to allow toggle to dark
        }
    }

    /* ==========================================================================
       Mobile Navigation Menu
       ========================================================================== */
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');

    menuToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        // Animate hamburger to X (optional enhancement)
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinksContainer.classList.contains('active')) {
                navLinksContainer.classList.remove('active');
            }
        });
    });

    /* ==========================================================================
       Navbar Scroll Effect & Active Link Highlighting
       ========================================================================== */
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Navbar Scrolled State
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Link Highlighting
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       Typing Effect
       ========================================================================== */
    const typingTextElement = document.querySelector('.typing-text');
    const words = ["a Developer", "a Problem Solver", "a Web Designer", "an Innovator"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
        if (!typingTextElement) return;

        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Faster when deleting
        } else {
            typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Slower when typing
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingSpeed = 1500; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingSpeed = 500; // Pause before new word
        }

        setTimeout(type, typingSpeed);
    }

    // Start typing effect
    setTimeout(type, 1000);

    /* ==========================================================================
       Scroll To Top & Progress Bar
       ========================================================================== */
    const scrollTopBtn = document.getElementById('scroll-top');
    const scrollProgress = document.getElementById('scroll-progress');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }

        if (scrollProgress) {
            const scrollPx = document.documentElement.scrollTop || document.body.scrollTop;
            const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (scrollPx / winHeightPx) * 100;
            scrollProgress.style.width = scrolled + "%";
        }
    });

    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ==========================================================================
       Project Filtering
       ========================================================================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(fBtn => fBtn.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'flex';
                    // Small timeout to allow display:flex to apply before animating opacity
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300); // Wait for transition to finish
                }
            });
        });
    });

    /* ==========================================================================
       Scroll Animations (Intersection Observer)
       ========================================================================== */
    const observerOptions = {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                
                // If it's a progress bar container, animate the progress
                if (entry.target.classList.contains('skill-category')) {
                    const progressBars = entry.target.querySelectorAll('.progress');
                    progressBars.forEach(bar => {
                        const targetWidth = bar.getAttribute('data-width');
                        bar.style.width = targetWidth;
                    });
                }

                // Optional: Stop observing once animated to play only once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-right');
    animatedElements.forEach(el => observer.observe(el));

    // Handle form submission (Prevent default for demonstration)
    const contactForm = document.getElementById('contactForm');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Just for demonstration
            const btn = contactForm.querySelector('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'Sent! <i class="fa-solid fa-check"></i>';
            btn.style.backgroundColor = '#10b981'; // Success color
            
            setTimeout(() => {
                contactForm.reset();
                btn.innerHTML = originalText;
                btn.style.backgroundColor = ''; // Reset
            }, 3000);
        });
    }

    // Preloader Logic
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.classList.add('fade-out');
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }
    });

    /* ==========================================================================
       3D Mouse Tracking Logic
       ========================================================================== */
    function init3DTracking(elements, strength) {
        elements.forEach(el => {
            const innerElement = el.querySelector('.hero-image') || el;
            
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = ((y - centerY) / centerY) * -strength;
                const rotateY = ((x - centerX) / centerX) * strength;
                
                innerElement.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
                innerElement.style.transition = `transform 0.1s ease-out`;
                
                // If it's a glass reflection, we can shift its background subtly
                const glass = el.querySelector('.glass-reflection');
                if (glass) {
                    glass.style.background = `linear-gradient(${105 + (rotateX * 2)}deg, transparent 40%, rgba(255, 255, 255, 0.4) 45%, rgba(255, 255, 255, 0.1) 50%, transparent 54%)`;
                }
            });
            
            el.addEventListener('mouseleave', () => {
                innerElement.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
                innerElement.style.transition = `transform 0.5s ease`;
                const glass = el.querySelector('.glass-reflection');
                if (glass) {
                    glass.style.background = `linear-gradient(105deg, transparent 40%, rgba(255, 255, 255, 0.4) 45%, rgba(255, 255, 255, 0.1) 50%, transparent 54%)`;
                }
            });
        });
    }

    const heroContainer = document.querySelectorAll('.hero-image-wrapper');
    init3DTracking(heroContainer, 18);
    
    const projectCards3D = document.querySelectorAll('.project-card');
    init3DTracking(projectCards3D, 12);

    /* ==========================================================================
       Color Customizer Panel Logic
       ========================================================================== */
    const colorThemes = [
        // 10 Base / Solid Colors
        { name: 'Blue', val: '#3b82f6', hover: '#2563eb', glow: 'rgba(59, 130, 246, 0.4)' },
        { name: 'Purple', val: '#8b5cf6', hover: '#7c3aed', glow: 'rgba(139, 92, 246, 0.4)' },
        { name: 'Pink', val: '#ec4899', hover: '#db2777', glow: 'rgba(236, 72, 153, 0.4)' },
        { name: 'Red', val: '#ef4444', hover: '#dc2626', glow: 'rgba(239, 68, 68, 0.4)' },
        { name: 'Orange', val: '#f97316', hover: '#ea580c', glow: 'rgba(249, 115, 22, 0.4)' },
        { name: 'Yellow', val: '#eab308', hover: '#ca8a04', glow: 'rgba(234, 179, 8, 0.4)' },
        { name: 'Green', val: '#22c55e', hover: '#16a34a', glow: 'rgba(34, 197, 94, 0.4)' },
        { name: 'Cyan', val: '#06b6d4', hover: '#0891b2', glow: 'rgba(6, 182, 212, 0.4)' },
        { name: 'Neon Green', val: '#39ff14', hover: '#32cc11', glow: 'rgba(57, 255, 20, 0.6)' },
        { name: 'Dark Glass', val: '#ffffff', hover: '#cccccc', glow: 'rgba(255,255,255,0.2)' },
        
        // 15 Premium 3-Color Gradients
        { name: 'Cyber Space', val: 'linear-gradient(45deg, #12c2e9, #c471ed, #f64f59)', hover: 'linear-gradient(45deg, #f64f59, #c471ed, #12c2e9)', glow: 'rgba(196, 113, 237, 0.5)' },
        { name: 'Cosmic Fusion', val: 'linear-gradient(45deg, #ff0099, #493240, #8a2387)', hover: 'linear-gradient(45deg, #8a2387, #493240, #ff0099)', glow: 'rgba(255, 0, 153, 0.5)' },
        { name: 'Northern Magic', val: 'linear-gradient(45deg, #43c6ac, #191654, #8a2387)', hover: 'linear-gradient(45deg, #8a2387, #191654, #43c6ac)', glow: 'rgba(67, 198, 172, 0.5)' },
        { name: 'Luminous Ocean', val: 'linear-gradient(45deg, #11998e, #38ef7d, #0072ff)', hover: 'linear-gradient(45deg, #0072ff, #38ef7d, #11998e)', glow: 'rgba(56, 239, 125, 0.5)' },
        { name: 'Dragon Fire', val: 'linear-gradient(45deg, #ed213a, #93291e, #ffb199)', hover: 'linear-gradient(45deg, #ffb199, #93291e, #ed213a)', glow: 'rgba(237, 33, 58, 0.5)' },
        { name: 'Mystic Purple', val: 'linear-gradient(45deg, #834d9b, #d04ed6, #1cb5e0)', hover: 'linear-gradient(45deg, #1cb5e0, #d04ed6, #834d9b)', glow: 'rgba(208, 78, 214, 0.5)' },
        { name: 'Wild Apple', val: 'linear-gradient(45deg, #dce35b, #45b649, #11998e)', hover: 'linear-gradient(45deg, #11998e, #45b649, #dce35b)', glow: 'rgba(69, 182, 73, 0.5)' },
        { name: 'Sweet Morning', val: 'linear-gradient(45deg, #ff5f6d, #ffc371, #5fc3e4)', hover: 'linear-gradient(45deg, #5fc3e4, #ffc371, #ff5f6d)', glow: 'rgba(255, 195, 113, 0.5)' },
        { name: 'Tropical Wave', val: 'linear-gradient(45deg, #0cebeb, #20e3b2, #29ffc6)', hover: 'linear-gradient(45deg, #29ffc6, #20e3b2, #0cebeb)', glow: 'rgba(32, 227, 178, 0.5)' },
        { name: 'Ruby Glow', val: 'linear-gradient(45deg, #ff0844, #ffb199, #f2709c)', hover: 'linear-gradient(45deg, #f2709c, #ffb199, #ff0844)', glow: 'rgba(255, 8, 68, 0.5)' },
        { name: 'Golden Dream', val: 'linear-gradient(45deg, #f12711, #f5af19, #f83600)', hover: 'linear-gradient(45deg, #f83600, #f5af19, #f12711)', glow: 'rgba(245, 175, 25, 0.5)' },
        { name: 'Night Sky', val: 'linear-gradient(45deg, #1e1366, #2a0845, #6441a5)', hover: 'linear-gradient(45deg, #6441a5, #2a0845, #1e1366)', glow: 'rgba(100, 65, 165, 0.5)' },
        { name: 'Royal Orchid', val: 'linear-gradient(45deg, #8e2de2, #4a00e0, #c31432)', hover: 'linear-gradient(45deg, #c31432, #4a00e0, #8e2de2)', glow: 'rgba(142, 45, 226, 0.5)' },
        { name: 'Synthwave', val: 'linear-gradient(45deg, #ff9a9e, #fecfef, #f6416c)', hover: 'linear-gradient(45deg, #f6416c, #fecfef, #ff9a9e)', glow: 'rgba(246, 65, 108, 0.5)' },
        { name: 'Crimson Tide', val: 'linear-gradient(45deg, #642b73, #c6426e, #f37335)', hover: 'linear-gradient(45deg, #f37335, #c6426e, #642b73)', glow: 'rgba(198, 66, 110, 0.5)' }
    ];

    const colorToggleBtn = document.getElementById('color-toggle');
    const themePanel = document.getElementById('theme-panel');
    const closeThemePanel = document.getElementById('close-theme-panel');
    const themeGrid = document.getElementById('theme-grid');
    
    // Toggle Panel
    if(colorToggleBtn) {
        colorToggleBtn.addEventListener('click', () => {
            themePanel.classList.add('active');
        });
    }
    if(closeThemePanel) {
        closeThemePanel.addEventListener('click', () => {
            themePanel.classList.remove('active');
        });
    }

    // Apply color logic
    function applyColorTheme(themeObj, index) {
        document.documentElement.style.setProperty('--accent-primary', themeObj.val);
        document.documentElement.style.setProperty('--accent-hover', themeObj.hover);
        document.documentElement.style.setProperty('--accent-glow', themeObj.glow);
        localStorage.setItem('colorThemeIndex', index);
        
        // Update active class
        document.querySelectorAll('.color-swatch').forEach(el => el.classList.remove('active'));
        const activeSwatch = document.querySelector(`.color-swatch[data-index="${index}"]`);
        if(activeSwatch) activeSwatch.classList.add('active');
    }

    // Render swatches
    if(themeGrid) {
        colorThemes.forEach((theme, index) => {
            const swatch = document.createElement('div');
            swatch.className = 'color-swatch';
            swatch.title = theme.name;
            swatch.dataset.index = index;
            swatch.style.background = theme.val;
            
            swatch.addEventListener('click', () => {
                applyColorTheme(theme, index);
            });
            
            themeGrid.appendChild(swatch);
        });
    }

    // Load saved color theme
    const savedColorIndex = localStorage.getItem('colorThemeIndex');
    if (savedColorIndex !== null && colorThemes[savedColorIndex]) {
        applyColorTheme(colorThemes[savedColorIndex], savedColorIndex);
    } else {
        // Setup initial active swatch based on default (index 0)
        const defaultSwatch = document.querySelector(`.color-swatch[data-index="0"]`);
        if(defaultSwatch) defaultSwatch.classList.add('active');
    }

});
