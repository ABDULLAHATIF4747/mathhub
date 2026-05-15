document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Hamburger Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle hamburger icon between ☰ and ✕
            if (navLinks.classList.contains('active')) {
                hamburger.innerHTML = '✕';
            } else {
                hamburger.innerHTML = '☰';
            }
        });
    }

    // Hero Carousel Logic
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        let currentSlide = 0;
        const slideInterval = 6000; // 6 seconds

        const nextSlide = () => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        };

        setInterval(nextSlide, slideInterval);
    }
});

// Channel Accordion Toggle Function
function toggleChannel(element) {
    // Check if element is an event or the element itself (for inline onclick compatibility)
    const header = element.currentTarget || element;
    const group = header.closest('.channel-group');
    group.classList.toggle('active');
}

// Tab Switching Function
function switchTab(btn, targetId) {
    const contentArea = btn.closest('.channel-content');
    
    // Deactivate all buttons and contents in this group
    contentArea.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    contentArea.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    
    // Activate target
    btn.classList.add('active');
    document.getElementById(targetId).classList.add('active');
}
