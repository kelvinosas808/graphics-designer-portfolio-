// Projects Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    const projectCards = document.querySelectorAll('.project-card');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const closeBtn = document.getElementById('closeBtn');

    // Open lightbox when clicking on project card
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            const imageSrc = this.dataset.image;
            const imageAlt = this.querySelector('.project-title').textContent;
            
            lightboxImage.src = imageSrc;
            lightboxImage.alt = imageAlt;
            
            // Add active class with slight delay for smooth animation
            requestAnimationFrame(() => {
                lightbox.classList.add('active');
            });
            
            // Prevent body scroll when lightbox is open
            document.body.style.overflow = 'hidden';
        });
    });

    // Close lightbox functions
    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        // Clear image src after animation completes
        setTimeout(() => {
            if (!lightbox.classList.contains('active')) {
                lightboxImage.src = '';
            }
        }, 300);
    }

    // Close lightbox when clicking close button
    closeBtn.addEventListener('click', closeLightbox);

    // Close lightbox when clicking outside the image
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Close lightbox with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });

   

    // Preload images for better performance
    const imageUrls = Array.from(projectCards).map(card => card.dataset.image);
    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
});