document.addEventListener('DOMContentLoaded', () => {
    
    // Core Engine Variable Declarations
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.page-section');
    const contactForm = document.getElementById('corporate-contact-form');

    // 1. Mobile Menu Action Handler
    mobileMenuBtn.addEventListener('click', () => {
        navLinksContainer.classList.toggle('mobile-active');
    });

    // 2. Tab Routing Optimization (Simulated Routing Interface)
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Clean active states across elements
            navLinks.forEach(el => el.classList.remove('active'));
            sections.forEach(sec => sec.classList.add('hidden'));

            // Setup new active target states
            link.classList.add('active');
            const targetId = link.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.classList.remove('hidden');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }

            // Close mobile sidebars smoothly if open
            navLinksContainer.classList.remove('mobile-active');
        });
    });

    // 3. CTA Router Bridge (Redirects home clicks dynamically to sections)
    document.querySelectorAll('.hero-cta a').forEach(ctaLink => {
        ctaLink.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = ctaLink.getAttribute('href').substring(1);
            const correspondingNav = document.querySelector(`.nav-item[href="#${targetId}"]`);
            if (correspondingNav) {
                correspondingNav.click();
            }
        });
    });

    // 4. Form Submission API Pipeline Interceptor
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            
            const repName = document.getElementById('client-name').value;
            
            // Validation Alert Trigger simulating processing systems
            alert(`Tender Logged successfully. Verification reference dispatched for: ${repName}. Arpit Enterprises will contact you within 24 business hours.`);
            contactForm.reset();
        });
    }
});
