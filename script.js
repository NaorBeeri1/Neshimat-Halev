// Enhanced JavaScript for Neshimat Halev website

document.addEventListener('DOMContentLoaded', function() {
    // Mobile navigation toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }
    
    // Set active navigation based on current page
    setActiveNavigation();
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Scroll-triggered animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // Observe all elements with animate-on-scroll class
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    animatedElements.forEach(el => observer.observe(el));
    
    // Enhanced button hover effects
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.05)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Card hover effects with tilt
    const cards = document.querySelectorAll('.feature-card, .step, .testimonial-preview-card, .social-link');
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
    
    // GLOBAL TYPING ANIMATION SYSTEM
    let isAnimating = false;
    let currentAnimationTimeout = null;
    
    window.startTypingAnimation = function(text = null) {
        const heroTitle = document.querySelector('.hero-title');
        if (!heroTitle) return;
        
        // Clear any existing animation
        if (currentAnimationTimeout) {
            clearTimeout(currentAnimationTimeout);
        }
        
        // If no text provided, use current content
        const textToAnimate = text || heroTitle.textContent;
        if (!textToAnimate) return;
        
        // Clear the title and start animation
        heroTitle.textContent = '';
        heroTitle.style.opacity = '1';
        isAnimating = true;
        
        let i = 0;
        const typeWriter = () => {
            if (i < textToAnimate.length) {
                heroTitle.textContent += textToAnimate.charAt(i);
                i++;
                currentAnimationTimeout = setTimeout(typeWriter, 100);
            } else {
                isAnimating = false;
                currentAnimationTimeout = null;
            }
        };
        
        typeWriter();
    };
    
    // Floating particles effect
    createFloatingParticles();
    
    // Enhanced form interactions
    const formInputs = document.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
    });
    
    // Loading animation for buttons
    const actionButtons = document.querySelectorAll('.btn-primary');
    actionButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (!this.classList.contains('loading')) {
                this.classList.add('loading');
                this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> טוען...';
                
                // Simulate loading (remove in production)
                setTimeout(() => {
                    this.classList.remove('loading');
                    this.innerHTML = this.getAttribute('data-original-text') || this.innerHTML;
                }, 2000);
            }
        });
    });
    
    // Save original button text
    actionButtons.forEach(button => {
        button.setAttribute('data-original-text', button.innerHTML);
    });
    
    // Initialize admin functionality
    initializeAdminFunctionality();
    
    // Initialize FAQ functionality
    initializeFAQ();
    
    // Add global function to clear content and reset
    window.clearAllContent = function() {
        console.log('Clearing all content and resetting...');
        localStorage.removeItem('neshimatlev_content');
        sessionStorage.removeItem('preview_content');
        resetToDefaultContent();
        clearPlaceholderContent();
    };
    
    // Add global function to check current content
    window.checkCurrentContent = function() {
        console.log('Current localStorage content:', localStorage.getItem('neshimatlev_content'));
        console.log('Current sessionStorage content:', sessionStorage.getItem('preview_content'));
    };
    
    // Add global function to force content update
    window.forceContentUpdate = function() {
        console.log('Forcing content update...');
        loadDynamicContent();
    };
    
    // Add global function to manually update social media links
    window.updateSocialMediaNow = function() {
        console.log('Manually updating social media links...');
        const socialMedia = JSON.parse(localStorage.getItem('socialMedia') || '{}');
        if (Object.keys(socialMedia).length > 0) {
            updateSocialMediaLinks(socialMedia);
        } else {
            const defaultSocialMedia = {
                facebook: 'https://www.facebook.com/moti.belzer.7',
                instagram: 'https://www.instagram.com/moti.belzer.rebirthing?igsh=YTAxNjg0MXFhcWU2&utm_source=qr',
                youtube: 'https://www.youtube.com/@moti.belzer.rebirthing',
                whatsapp: '972509100688'
            };
            updateSocialMediaLinks(defaultSocialMedia);
        }
    };
    
    // Start typing animation for initial load (only if no admin content)
    setTimeout(() => {
        const hasAdminContent = localStorage.getItem('neshimatlev_content');
        if (!hasAdminContent) {
            startTypingAnimation();
        }
    }, 1000);
});

// Set active navigation based on current page
function setActiveNavigation() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// Initialize admin functionality
function initializeAdminFunctionality() {
    // Load dynamic content
    loadDynamicContent();
    
    // Listen for messages from admin panel
    window.addEventListener('message', function(event) {
        if (event.data.type === 'REFRESH_LOGOS') {
            console.log('Refreshing logos on main site...');
            refreshLogos();
        }
        
        if (event.data.type === 'APPLY_COLORS') {
            console.log('Applying colors to main site...');
            applyColorsToMainSite(event.data.colors);
        }
        
        if (event.data.type === 'REFRESH_COLORS') {
            console.log('Refreshing colors on main site...');
            refreshColors();
        }
        
        if (event.data.type === 'RESET_ALL_CONTENT') {
            console.log('Resetting all content on main site...');
            resetToDefaultContent();
        }
        
        if (event.data.type === 'UPDATE_SOCIAL_MEDIA') {
            console.log('Updating social media links...');
            updateSocialMediaLinks(event.data.socialMedia);
        }
        
        if (event.data.type === 'UPDATE_CONTENT') {
            console.log('Updating content from admin...');
            applyDynamicContent(event.data.content);
        }
        
        if (event.data.type === 'UPDATE_ABOUT_PHOTO') {
            console.log('Updating about photo...');
            updateAboutPhoto(event.data.photoData);
        }
    });
    
    // Listen for storage changes
    window.addEventListener('storage', function(e) {
        if (e.key === 'neshimatlev_content') {
            console.log('Content updated from admin panel, reloading...');
            loadDynamicContent();
        }
        
        if (e.key === 'siteColors') {
            console.log('Colors updated from admin panel, reloading...');
            const savedColors = JSON.parse(localStorage.getItem('siteColors') || '{}');
            if (Object.keys(savedColors).length > 0) {
                console.log('Applying updated colors:', savedColors);
                applyColorsToMainSite(savedColors);
            }
        }
    });
}

// Load dynamic content
function loadDynamicContent() {
    console.log('Loading dynamic content...');
    
    // Check if we're in preview mode
    const urlParams = new URLSearchParams(window.location.search);
    const isPreview = urlParams.get('preview') === 'true';
    
    let content;
    
    if (isPreview) {
        // Preview mode - get from session storage
        content = sessionStorage.getItem('preview_content');
        if (content) {
            try {
                const parsedContent = JSON.parse(content);
                applyDynamicContent(parsedContent);
                console.log('Preview content loaded from session storage');
            } catch (error) {
                console.error('Error parsing preview content:', error);
            }
        }
    } else {
        // Production mode - load from localStorage
        content = localStorage.getItem('neshimatlev_content');
        if (content) {
            try {
                const parsedContent = JSON.parse(content);
                applyDynamicContent(parsedContent);
                console.log('Content loaded from localStorage:', parsedContent);
            } catch (error) {
                console.error('Error parsing localStorage content:', error);
            }
        } else {
            console.log('No saved content found in localStorage');
            // Reset to default content if nothing is saved
            resetToDefaultContent();
        }
    }
    
    // Clear any placeholder content
    clearPlaceholderContent();
    
    // Load social media links after a short delay to ensure DOM is ready
    setTimeout(() => {
        const socialMedia = JSON.parse(localStorage.getItem('socialMedia') || '{}');
        console.log('Found social media data:', socialMedia);
        
        if (Object.keys(socialMedia).length > 0) {
            updateSocialMediaLinks(socialMedia);
            console.log('Social media links loaded from localStorage:', socialMedia);
        } else {
            // Set default social media links if none are saved
            const defaultSocialMedia = {
                facebook: 'https://www.facebook.com/moti.belzer.7',
                instagram: 'https://www.instagram.com/moti.belzer.rebirthing?igsh=YTAxNjg0MXFhcWU2&utm_source=qr',
                youtube: 'https://www.youtube.com/@moti.belzer.rebirthing',
                whatsapp: '972509100688'
            };
            updateSocialMediaLinks(defaultSocialMedia);
            console.log('Default social media links applied');
        }
    }, 500); // Increased delay to ensure DOM is fully loaded
    
    // Load saved colors
    loadSavedColors();
}

// Load and apply saved colors
function loadSavedColors() {
    console.log('Main site: Loading saved colors...');
    
    // Safari-compatible color loading
    let savedColors = {};
    
    try {
        const storedColors = localStorage.getItem('siteColors');
        console.log('Main site: Raw localStorage value:', storedColors);
        
        if (storedColors) {
            savedColors = JSON.parse(storedColors);
        }
    } catch (error) {
        console.error('Main site: localStorage failed, trying sessionStorage:', error);
        
        try {
            const sessionColors = sessionStorage.getItem('siteColors');
            if (sessionColors) {
                savedColors = JSON.parse(sessionColors);
                console.log('Main site: Using sessionStorage fallback:', savedColors);
            }
        } catch (sessionError) {
            console.error('Main site: SessionStorage also failed:', sessionError);
        }
    }
    
    console.log('Main site: Checking for saved colors:', savedColors);
    if (Object.keys(savedColors).length > 0) {
        console.log('Main site: Applying saved colors:', savedColors);
        applyColorsToMainSite(savedColors);
        console.log('Main site: Saved colors applied successfully');
    } else {
        console.log('Main site: No saved colors found, using defaults');
    }
}

// Force refresh colors (can be called from admin panel)
function refreshColors() {
    console.log('Force refreshing colors...');
    loadSavedColors();
}

// NEW: Completely rebuild content application system
function applyDynamicContent(content) {
    console.log('Applying dynamic content:', content);
    
    if (!content) {
        console.warn('No content provided to applyDynamicContent');
        return;
    }
    
    // COMPLETELY CLEAR ALL CONTENT FIRST
    completelyClearAllContent();
    
    try {
        // Hero section - COMPLETE REPLACEMENT
        if (content.hero) {
            console.log('Applying hero content:', content.hero);
            
            // Get elements
            const heroTitle = document.querySelector('.hero-title');
            const heroSubtitle = document.querySelector('.hero-subtitle');
            const heroEmotionalIntro = document.querySelector('.hero-emotional-intro');
            const heroTagline = document.querySelector('.hero-tagline');
            const primaryBtn = document.querySelector('.hero-buttons .btn-primary');
            const secondaryBtn = document.querySelector('.hero-buttons .btn-secondary');
            
            // COMPLETE REPLACEMENT - NO APPENDING
            if (heroTitle && content.hero.title) {
                heroTitle.innerHTML = '';
                console.log('COMPLETELY REPLACED hero title with:', content.hero.title);
                
                // Use the global typing animation system
                startTypingAnimation(content.hero.title);
            }
            
            if (heroSubtitle && content.hero.subtitle) {
                heroSubtitle.innerHTML = '';
                heroSubtitle.textContent = content.hero.subtitle;
                console.log('COMPLETELY REPLACED hero subtitle with:', content.hero.subtitle);
            }
            
            if (heroEmotionalIntro && content.hero.emotionalIntro) {
                heroEmotionalIntro.innerHTML = '';
                const paragraphs = content.hero.emotionalIntro.split('\n').filter(line => line.trim());
                paragraphs.forEach(line => {
                    const p = document.createElement('p');
                    p.textContent = line;
                    heroEmotionalIntro.appendChild(p);
                });
                console.log('COMPLETELY REPLACED emotional intro');
            }
            
            if (heroTagline && content.hero.tagline) {
                heroTagline.innerHTML = '';
                heroTagline.textContent = content.hero.tagline;
                console.log('COMPLETELY REPLACED hero tagline with:', content.hero.tagline);
            }
            
            if (primaryBtn && content.hero.primaryBtnText) {
                primaryBtn.innerHTML = '';
                primaryBtn.textContent = content.hero.primaryBtnText;
                console.log('COMPLETELY REPLACED primary button with:', content.hero.primaryBtnText);
            }
            
            if (secondaryBtn && content.hero.secondaryBtnText) {
                secondaryBtn.innerHTML = '';
                secondaryBtn.textContent = content.hero.secondaryBtnText;
                console.log('COMPLETELY REPLACED secondary button with:', content.hero.secondaryBtnText);
            }
        }
        
        // Features section
        if (content.features) {
            const featureCards = document.querySelectorAll('.feature-card');
            if (featureCards.length >= 3 && content.features.length >= 3) {
                content.features.forEach((feature, index) => {
                    if (featureCards[index]) {
                        const emoji = featureCards[index].querySelector('.emoji');
                        const title = featureCards[index].querySelector('h3');
                        const description = featureCards[index].querySelector('p');
                        
                        if (emoji && feature.icon) emoji.textContent = feature.icon;
                        if (title && feature.title) title.textContent = feature.title;
                        if (description && feature.description) description.textContent = feature.description;
                    }
                });
            }
        }
        
        // Process steps
        if (content.process) {
            const stepCards = document.querySelectorAll('.step');
            if (stepCards.length >= 3 && content.process.length >= 3) {
                content.process.forEach((step, index) => {
                    if (stepCards[index]) {
                        const number = stepCards[index].querySelector('.step-number');
                        const title = stepCards[index].querySelector('h3');
                        const description = stepCards[index].querySelector('p');
                        
                        if (number && step.number) number.textContent = step.number;
                        if (title && step.title) title.textContent = step.title;
                        if (description && step.description) description.textContent = step.description;
                    }
                });
            }
        }
        
        // Testimonials
        if (content.testimonials) {
            const testimonialCards = document.querySelectorAll('.testimonial-preview-card');
            content.testimonials.forEach((testimonial, index) => {
                if (testimonialCards[index]) {
                    const blockquote = testimonialCards[index].querySelector('blockquote');
                    const cite = testimonialCards[index].querySelector('cite');
                    
                    if (blockquote && testimonial.text) blockquote.textContent = testimonial.text;
                    if (cite && testimonial.author) cite.textContent = `— ${testimonial.author}`;
                }
            });
        }
        
    } catch (error) {
        console.error('Error applying dynamic content:', error);
    }
}

// NEW: Completely clear all content
function completelyClearAllContent() {
    console.log('COMPLETELY CLEARING ALL CONTENT...');
    
    const elements = [
        '.hero-title',
        '.hero-subtitle', 
        '.hero-emotional-intro',
        '.hero-tagline',
        '.hero-buttons .btn-primary',
        '.hero-buttons .btn-secondary'
    ];
    
    elements.forEach(selector => {
        const element = document.querySelector(selector);
        if (element) {
            element.innerHTML = '';
            element.textContent = '';
            console.log(`Cleared: ${selector}`);
        }
    });
}

// Clear placeholder content
function clearPlaceholderContent() {
    console.log('Clearing placeholder content...');
    
    // Clear placeholder text from hero title
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle && heroTitle.textContent.includes('hjjkgj')) {
        heroTitle.textContent = heroTitle.textContent.replace('hjjkgj', '');
    }
    
    // Clear placeholder text from emotional intro
    const heroEmotionalIntro = document.querySelector('.hero-emotional-intro');
    if (heroEmotionalIntro) {
        const paragraphs = heroEmotionalIntro.querySelectorAll('p');
        paragraphs.forEach(p => {
            if (p.textContent.includes('dffdgdfgdfgd') || p.textContent.includes('placeholder')) {
                p.remove();
            }
        });
    }
    
    // Clear placeholder text from subtitle
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle && heroSubtitle.textContent.includes('placeholder')) {
        heroSubtitle.textContent = heroSubtitle.textContent.replace(/placeholder.*$/, '');
    }
    
    // Remove any empty emotional intro sections
    if (heroEmotionalIntro && heroEmotionalIntro.children.length === 0) {
        heroEmotionalIntro.style.display = 'none';
    }
}

// Reset to default content
function resetToDefaultContent() {
    console.log('Resetting to default content...');
    
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const heroEmotionalIntro = document.querySelector('.hero-emotional-intro');
    const heroTagline = document.querySelector('.hero-tagline');
    const primaryBtn = document.querySelector('.hero-buttons .btn-primary');
    const secondaryBtn = document.querySelector('.hero-buttons .btn-secondary');
    
    // Reset hero title
    if (heroTitle) {
        heroTitle.textContent = 'הזמן שלך לחזור לעצמך';
    }
    
    // Reset hero subtitle
    if (heroSubtitle) {
        heroSubtitle.textContent = 'תהליך רגשי עדין ומדויק לשחרור פחדים, עומס פנימי ורגשות כלואים – דרך נשימה מודעת, ליווי אישי ועבודה עם הלב.';
    }
    
    // Reset emotional intro
    if (heroEmotionalIntro) {
        heroEmotionalIntro.innerHTML = `
            <p>לפעמים אתה כבר לא יודע מה לא בסדר, אתה פשוט מרגיש שהכול נהיה כבד.</p>
            <p>פחות אנרגיה, פחות שקט, פחות שמחה.</p>
            <p>הראש רץ, הלב סגור, והגוף, כאילו שוכח איך לנשום עמוק.</p>
            <p>אם זה מרגיש לך מוכר, זה לא סתם.</p>
            <p><strong>יש סיבה. ויש דרך אחרת.</strong></p>
        `;
        heroEmotionalIntro.style.display = 'block';
    }
    
    // Reset hero tagline
    if (heroTagline) {
        heroTagline.textContent = 'זה לא טיפול, זו חוויה של ריפוי מבפנים, אחת ולתמיד.';
    }
    
    // Reset buttons
    if (primaryBtn) {
        primaryBtn.textContent = '🎯 לבדוק אם זה מתאים לי';
    }
    if (secondaryBtn) {
        secondaryBtn.textContent = '🔍 לחץ כאן לבדוק אם זה מתאים לך';
    }
}

// Refresh logos
function refreshLogos() {
    const mainLogoImage = document.getElementById('main-logo-image');
    const headerLogoImage = document.getElementById('header-logo-image');
    
    if (mainLogoImage) {
        mainLogoImage.src = 'uploads/logo.png?t=' + Date.now();
        mainLogoImage.style.display = 'block';
        
        const fallback = mainLogoImage.nextElementSibling;
        if (fallback && fallback.classList.contains('logo-fallback')) {
            fallback.style.display = 'none';
        }
    }
    
    if (headerLogoImage) {
        headerLogoImage.src = 'uploads/logo-small.png?t=' + Date.now();
        headerLogoImage.style.display = 'block';
        
        const fallback = headerLogoImage.nextElementSibling;
        if (fallback && fallback.classList.contains('logo-fallback-small')) {
            fallback.style.display = 'none';
        }
    }
}

// Apply colors to main site
function applyColorsToMainSite(colors) {
    console.log('applyColorsToMainSite called with:', colors);
    
    const style = document.createElement('style');
    style.id = 'dynamic-colors';
    style.textContent = `
        :root {
            --primary-color: ${colors.primary};
            --secondary-color: ${colors.secondary};
            --accent-color: ${colors.accent};
            --bg-primary: ${colors.bgPrimary || '#667eea'};
            --bg-secondary: ${colors.bgSecondary || '#764ba2'};
            --bg-tertiary: ${colors.bgTertiary || '#f093fb'};
        }
        
        .btn-primary {
            background: linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%) !important;
        }
        
        .btn-primary:hover {
            box-shadow: 0 6px 20px ${colors.primary}40 !important;
        }
        
        .btn-secondary {
            color: ${colors.primary} !important;
            border-color: ${colors.primary} !important;
        }
        
        .btn-secondary:hover {
            background: ${colors.primary} !important;
        }
        
        .nav-menu a:hover,
        .nav-menu a.active {
            color: ${colors.primary} !important;
        }
        
        .logo h1 {
            color: ${colors.primary} !important;
        }
        
        .hero-tagline {
            color: ${colors.primary} !important;
        }
        
        .feature-card h3,
        .step h3 {
            color: ${colors.primary} !important;
        }
        
        .hero-emotional-intro {
            border-color: ${colors.accent} !important;
        }
        
        .logo-fallback i:last-child {
            color: ${colors.accent} !important;
        }
        
        .main-logo-placeholder {
            box-shadow: 0 10px 30px ${colors.primary}20, 0 0 20px ${colors.accent}10 !important;
        }
        
        .logo-placeholder,
        .logo-fallback,
        .logo-fallback-small {
            background: linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%) !important;
        }
        
        /* Hero Background Gradient */
        .hero {
            background: linear-gradient(135deg, ${colors.bgPrimary || '#667eea'} 0%, ${colors.bgSecondary || '#764ba2'} 50%, ${colors.bgTertiary || '#f093fb'} 100%) !important;
        }
    `;
    
    // Remove existing dynamic styles
    const existingStyle = document.getElementById('dynamic-colors');
    if (existingStyle) {
        existingStyle.remove();
    }
    
    document.head.appendChild(style);
}

// Update social media links
function updateSocialMediaLinks(socialMedia) {
    console.log('Updating social media links with:', socialMedia);
    
    function formatUrl(url) {
        if (!url) return null;
        if (url.startsWith('http://') || url.startsWith('https://')) {
            return url;
        }
        return `https://${url}`;
    }
    
    console.log('Looking for social media elements...');
    
    const facebookLink = document.querySelector('.social-link.facebook');
    console.log('Facebook link element found:', !!facebookLink);
    if (facebookLink) {
        if (socialMedia.facebook) {
            const formattedUrl = formatUrl(socialMedia.facebook);
            facebookLink.href = formattedUrl;
            facebookLink.style.display = 'flex';
            console.log('Updated Facebook link to:', formattedUrl);
        } else {
            facebookLink.style.display = 'none';
        }
    }
    
    const instagramLink = document.querySelector('.social-link.instagram');
    if (instagramLink) {
        if (socialMedia.instagram) {
            const formattedUrl = formatUrl(socialMedia.instagram);
            instagramLink.href = formattedUrl;
            instagramLink.style.display = 'flex';
        } else {
            instagramLink.style.display = 'none';
        }
    }
    
    const youtubeLink = document.querySelector('.social-link.youtube');
    if (youtubeLink) {
        if (socialMedia.youtube) {
            const formattedUrl = formatUrl(socialMedia.youtube);
            youtubeLink.href = formattedUrl;
            youtubeLink.style.display = 'flex';
        } else {
            youtubeLink.style.display = 'none';
        }
    }
    
    const whatsappLink = document.querySelector('.social-link.whatsapp');
    if (whatsappLink) {
        if (socialMedia.whatsapp) {
            const whatsappUrl = `https://wa.me/${socialMedia.whatsapp}`;
            whatsappLink.href = whatsappUrl;
            whatsappLink.style.display = 'flex';
        } else {
            whatsappLink.style.display = 'none';
        }
    }
    
    const socialMediaSection = document.querySelector('.social-media');
    if (socialMediaSection) {
        const hasAnyLinks = socialMedia.facebook || socialMedia.instagram || socialMedia.youtube || socialMedia.whatsapp;
        socialMediaSection.style.display = hasAnyLinks ? 'block' : 'none';
    }
}

// Create floating particles effect
function createFloatingParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'floating-particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float-particle ${Math.random() * 10 + 10}s linear infinite;
            z-index: 1;
        `;
        hero.appendChild(particle);
    }
}

// Add CSS for floating particles and enhanced effects
const style = document.createElement('style');
style.textContent = `
    @keyframes float-particle {
        0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
        }
    }
    
    .btn.loading {
        pointer-events: none;
        opacity: 0.8;
    }
    
    .form-group.focused label {
        color: #00d4aa;
        transform: translateY(-20px) scale(0.8);
    }
    
    .form-group.focused input,
    .form-group.focused textarea {
        border-color: #00d4aa;
        box-shadow: 0 0 0 3px rgba(0, 212, 170, 0.1);
    }
    
    .text-center {
        text-align: center;
    }
    
    /* Enhanced hover effects for social links */
    .social-link:hover {
        transform: translateY(-10px) scale(1.05) rotate(2deg);
    }
    
    /* Pulse animation for CTA buttons */
    .cta-section .btn-primary {
        animation: pulse-glow 2s ease-in-out infinite;
    }
    
    @keyframes pulse-glow {
        0%, 100% {
            box-shadow: 0 8px 25px rgba(255, 107, 107, 0.4);
        }
        50% {
            box-shadow: 0 8px 25px rgba(255, 107, 107, 0.6), 0 0 20px rgba(255, 107, 107, 0.3);
        }
    }
    
    /* Enhanced focus states */
    .btn:focus,
    .social-link:focus {
        outline: none;
        box-shadow: 0 0 0 3px rgba(0, 212, 170, 0.3);
    }
    
    /* Smooth transitions for all interactive elements */
    * {
        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    
    /* Enhanced accessibility */
    @media (prefers-reduced-motion: reduce) {
        * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
        }
    }
`;
document.head.appendChild(style);

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Global function to test color functionality
window.testColorSaving = function() {
    console.log('=== Testing Color Saving ===');
    
    // Test 1: Check current localStorage
    const currentColors = localStorage.getItem('siteColors');
    console.log('Current localStorage siteColors:', currentColors);
    
    // Test 2: Try to save test colors
    const testColors = {
        primary: '#ff0000',
        secondary: '#00ff00',
        accent: '#0000ff',
        bgPrimary: '#ff6b6b',
        bgSecondary: '#ee5a24',
        bgTertiary: '#ff8e53'
    };
    
    console.log('Saving test colors:', testColors);
    localStorage.setItem('siteColors', JSON.stringify(testColors));
    
    // Test 3: Verify save
    const savedColors = localStorage.getItem('siteColors');
    console.log('Verified saved colors:', savedColors);
    
    // Test 4: Apply colors
    console.log('Applying test colors...');
    applyColorsToMainSite(testColors);
    
    console.log('=== Color Test Complete ===');
    return testColors;
};

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(function() {
    // Scroll-based animations and effects
}, 16)); // ~60fps

// FAQ Functionality
function initializeFAQ() {
    console.log('Initializing FAQ functionality...');
    
    const faqItems = document.querySelectorAll('.faq-item');
    console.log('Found FAQ items:', faqItems.length);
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        const icon = item.querySelector('.faq-question i');
        
        if (question && answer) {
            question.addEventListener('click', function() {
                console.log('FAQ question clicked');
                
                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                        const otherAnswer = otherItem.querySelector('.faq-answer');
                        const otherIcon = otherItem.querySelector('.faq-question i');
                        if (otherAnswer) {
                            otherAnswer.style.maxHeight = '0';
                        }
                        if (otherIcon) {
                            otherIcon.style.transform = 'rotate(0deg)';
                        }
                    }
                });
                
                // Toggle current item
                const isActive = item.classList.contains('active');
                
                if (isActive) {
                    // Close
                    item.classList.remove('active');
                    answer.style.maxHeight = '0';
                    if (icon) {
                        icon.style.transform = 'rotate(0deg)';
                    }
                } else {
                    // Open
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    if (icon) {
                        icon.style.transform = 'rotate(180deg)';
                    }
                }
            });
            
            // Set initial state
            answer.style.maxHeight = '0';
            answer.style.overflow = 'hidden';
            answer.style.transition = 'max-height 0.3s ease';
            
            if (icon) {
                icon.style.transition = 'transform 0.3s ease';
            }
        }
    });
    
    console.log(`FAQ functionality initialized for ${faqItems.length} items`);
}

// About Photo Management
function updateAboutPhoto(photoData) {
    console.log('updateAboutPhoto called with:', photoData);
    
    if (photoData) {
        localStorage.setItem('aboutPhoto', photoData);
    } else {
        localStorage.removeItem('aboutPhoto');
    }
    
    // Update the photo on the about page if we're on it
    const profilePhoto = document.getElementById('profilePhoto');
    if (profilePhoto) {
        if (photoData) {
            profilePhoto.innerHTML = `<img src="${photoData}" alt="תמונת פרופיל" style="width: 100%; height: 100%; object-fit: cover; border-radius: 50%;">`;
        } else {
            profilePhoto.innerHTML = '<i class="fas fa-user-circle"></i>';
        }
        console.log('About photo updated on current page');
    } else {
        console.log('Profile photo element not found on current page');
    }
}

// Notification system for questionnaire and other forms
function showNotification(message, type = 'success') {
    // Remove any existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 10000;
        max-width: 400px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        transform: translateX(100%);
        transition: transform 0.3s ease;
        font-family: inherit;
    `;
    
    // Set background color based on type
    switch (type) {
        case 'success':
            notification.style.backgroundColor = '#00d4aa';
            break;
        case 'error':
            notification.style.backgroundColor = '#e53e3e';
            break;
        case 'warning':
            notification.style.backgroundColor = '#d69e2e';
            break;
        case 'info':
            notification.style.backgroundColor = '#3182ce';
            break;
        default:
            notification.style.backgroundColor = '#00d4aa';
    }
    
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
    
    // Allow manual close on click
    notification.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    });
    
    // Add cursor pointer for clickable notification
    notification.style.cursor = 'pointer';
} 