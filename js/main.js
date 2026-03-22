// Vivayzio Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Navigation Toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
        
        // Close mobile menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
    
    // Smooth Scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                // Account for sticky navbar height
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Self-Assessment Modal
    const modal = document.getElementById('self-assessment');
    const assessmentTriggers = document.querySelectorAll('a[href="#self-assessment"]');
    const closeBtn = document.querySelector('.close');
    const assessmentForm = document.getElementById('assessment-form');
    const resultsDiv = document.getElementById('assessment-results');
    const resultsContent = document.getElementById('results-content');
    
    // Open modal
    assessmentTriggers.forEach(trigger => {
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
    });
    
    // Close modal
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
    
    // Handle form submission
    if (assessmentForm) {
        assessmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Calculate score
            const formData = new FormData(assessmentForm);
            let totalScore = 0;
            
            for (let i = 1; i <= 6; i++) {
                const answer = formData.get(`q${i}`);
                if (answer) {
                    totalScore += parseInt(answer);
                }
            }
            
            // Show results based on score
            let resultHTML = '';
            
            if (totalScore >= 18) {
                resultHTML = `
                    <h3>Your Score: ${totalScore}/24</h3>
                    <div style="background: rgba(255, 138, 101, 0.2); padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h4>Your symptoms are consistent with moderate to severe CSIS.</h4>
                        <p>You may be a candidate for VIVAYZIO<sup>®</sup>. Print this assessment and share it with your doctor at your next visit.</p>
                        <button onclick="window.print()" class="cta-secondary" style="margin-top: 15px;">Print Results</button>
                        <a href="hcp.html" class="cta-primary" style="margin-top: 15px; margin-left: 10px;">Find a Doctor</a>
                    </div>
                `;
            } else if (totalScore >= 12) {
                resultHTML = `
                    <h3>Your Score: ${totalScore}/24</h3>
                    <div style="background: rgba(100, 181, 246, 0.2); padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h4>Your symptoms suggest mild to moderate sleep inertia.</h4>
                        <p>While you may not meet the threshold for CSIS, you should discuss your symptoms with your healthcare provider.</p>
                        <a href="#" class="cta-secondary" style="margin-top: 15px;">Learn More About CSIS</a>
                    </div>
                `;
            } else {
                resultHTML = `
                    <h3>Your Score: ${totalScore}/24</h3>
                    <div style="background: rgba(129, 199, 132, 0.2); padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h4>Your symptoms are within the normal range.</h4>
                        <p>Most people experience some grogginess upon waking. If your symptoms worsen, talk to your doctor.</p>
                        <a href="about-csis.html" class="cta-secondary" style="margin-top: 15px;">Learn About CSIS</a>
                    </div>
                `;
            }
            
            resultsContent.innerHTML = resultHTML;
            assessmentForm.style.display = 'none';
            resultsDiv.style.display = 'block';
        });
    }
    
    // Add "active" class to current navigation item based on current page
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || (currentPage === '' && linkHref === 'index.html')) {
            link.classList.add('active');
        }
    });
    
    // Lazy loading for image placeholders (simulate real images)
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loaded');
            }
        });
    });
    
    const imageElements = document.querySelectorAll('.image-placeholder');
    imageElements.forEach(img => imageObserver.observe(img));
    
    // Animate stats when they come into view
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-number');
                statNumbers.forEach(stat => {
                    const finalValue = stat.textContent;
                    stat.textContent = '0';
                    animateNumber(stat, finalValue, 2000);
                });
                statsObserver.unobserve(entry.target);
            }
        });
    });
    
    const statsSection = document.querySelector('.stats-grid');
    if (statsSection) {
        statsObserver.observe(statsSection);
    }
    
    // Number animation function
    function animateNumber(element, finalValue, duration) {
        const isPercentage = finalValue.includes('%');
        const isMultiplier = finalValue.includes('x');
        const numericValue = parseFloat(finalValue);
        
        if (isNaN(numericValue)) return;
        
        let startTime = null;
        
        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            
            const currentValue = Math.floor(numericValue * progress);
            
            if (isPercentage) {
                element.textContent = currentValue + '%';
            } else if (isMultiplier) {
                element.textContent = (numericValue * progress).toFixed(1) + 'x';
            } else {
                element.textContent = currentValue;
            }
            
            if (progress < 1) {
                requestAnimationFrame(animation);
            } else {
                element.textContent = finalValue;
            }
        }
        
        requestAnimationFrame(animation);
    }
    
    // Form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            const requiredFields = form.querySelectorAll('[required]');
            let isValid = true;
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.style.borderColor = '#ff4444';
                } else {
                    field.style.borderColor = '';
                }
            });
            
            if (!isValid) {
                e.preventDefault();
                alert('Please fill in all required fields.');
            }
        });
    });
    
    // Accessibility improvements
    // Add keyboard navigation for custom elements
    const interactiveElements = document.querySelectorAll('.cta-primary, .cta-secondary, .nav-link');
    
    interactiveElements.forEach(element => {
        element.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                element.click();
            }
        });
    });
    
    // Ensure proper focus management for modal
    const focusableElements = modal?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements?.length) {
        const firstFocusableElement = focusableElements[0];
        const lastFocusableElement = focusableElements[focusableElements.length - 1];
        
        modal.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusableElement) {
                        lastFocusableElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusableElement) {
                        firstFocusableElement.focus();
                        e.preventDefault();
                    }
                }
            }
            
            if (e.key === 'Escape') {
                modal.style.display = 'none';
                document.body.style.overflow = 'auto';
            }
        });
    }
    
    // Track page views for analytics (placeholder)
    if (typeof gtag !== 'undefined') {
        gtag('config', 'GA_TRACKING_ID', {
            page_title: document.title,
            page_location: window.location.href
        });
    }
    
    console.log('Vivayzio website initialized successfully');
});

// Utility function to format phone numbers
function formatPhone(input) {
    const value = input.value.replace(/\D/g, '');
    const formattedValue = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
    input.value = formattedValue;
}

// Utility function to validate email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}