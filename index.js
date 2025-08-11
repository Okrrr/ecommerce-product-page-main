let quantity = 0;
let currentImageIndex = 0;
const images = [
    "./images/image-product-1.jpg",
    "./images/image-product-2.jpg",
    "./images/image-product-3.jpg",
    "./images/image-product-4.jpg"
];

function changeQuantity(change) {
    quantity = Math.max(0, quantity + change);
    document.getElementById('quantity').textContent = quantity;
}

document.addEventListener('DOMContentLoaded', function() {
    const mainImage = document.getElementById('mainImageElement');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const closeLightbox = document.querySelector('.close-lightbox');
    const prevBtn = document.querySelector('.lightbox-prev');
    const nextBtn = document.querySelector('.lightbox-next');
    const thumbnails = document.querySelectorAll('.thumbnail');

    // Main image click opens lightbox
    mainImage.addEventListener('click', function() {
        lightbox.style.display = "block";
        lightboxImage.src = this.src;
        currentImageIndex = images.indexOf(this.src);
    });

    // Close lightbox
    closeLightbox.addEventListener('click', function() {
        lightbox.style.display = "none";
    });

    // Previous image
    prevBtn.addEventListener('click', function() {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateLightboxImage();
    });

    // Next image
    nextBtn.addEventListener('click', function() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateLightboxImage();
    });

    function updateLightboxImage() {
        lightboxImage.style.opacity = '0.7';
        setTimeout(() => {
            lightboxImage.src = images[currentImageIndex];
            lightboxImage.style.opacity = '1';
        }, 150);
    }

    // Close when clicking outside image
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.style.display = "none";
        }
    });

    // Thumbnail functionality
    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', function() {
            // Update active thumbnail
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Get the large image URL
            const mainImageUrl = this.getAttribute('data-main-image');
            if (mainImageUrl && mainImage) {
                // Smooth transition
                mainImage.style.opacity = '0.7';
                setTimeout(() => {
                    mainImage.src = mainImageUrl;
                    mainImage.style.opacity = '1';
                    // Update current image index
                    currentImageIndex = images.indexOf(mainImageUrl);
                }, 150);
            }
        });
    });

    // Hover effects for thumbnails
    thumbnails.forEach(thumb => {
        thumb.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'scale(1.05)';
                this.style.transition = 'transform 0.2s ease';
            }
        });

        thumb.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'scale(1)';
            }
        });
    });

    // Activate first thumbnail by default
    if (thumbnails.length > 0) {
        thumbnails[0].classList.add('active');
    }
});