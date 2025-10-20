// Main JavaScript for Studio Sadto Website

document.addEventListener("DOMContentLoaded", () => {
    // Photo Grid Generation for Services Page
    generatePhotoGrid();
    
    // Smooth scrolling for anchor links (if any exist on the page)
    initializeSmoothScrolling();
});

// Function to generate photo grid dynamically
function generatePhotoGrid() {
    const photoContainer = document.getElementById('photoStripsContainer');
    
    if (photoContainer) {
        const imageList = [
            'pics/photo1(7).jpg',
            'pics/photo1(2).jpg',
            'pics/photo1(3).jpg',
            'pics/photo1(4).jpg',
            'pics/photo1(5).jpg',
            'pics/photo1(6).jpg'
        ];
        
        // Create 6 photo strips
        for (let i = 0; i < 6; i++) {
            // Create column div
            const col = document.createElement('div');
            col.className = 'col-4';
            
            // Create photo strip div
            const photoStrip = document.createElement('div');
            photoStrip.className = 'photo-strip-grid';
            
            // Set background image
            photoStrip.style.backgroundImage = `url('${imageList[i]}')`;
            photoStrip.style.backgroundSize = 'cover';
            photoStrip.style.backgroundPosition = 'center';
            photoStrip.style.backgroundRepeat = 'no-repeat';
            
            // Append to DOM
            col.appendChild(photoStrip);
            photoContainer.appendChild(col);
        }
    }
}

// Function to handle smooth scrolling for anchor links
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');

    navLinks.forEach((link) => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const headerHeight = document.querySelector("header").offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;

                // Smooth scroll to section
                window.scrollTo({
                    top: targetPosition,
                    behavior: "smooth",
                });

                // Close mobile navbar if open
                const navbarCollapse = document.querySelector(".navbar-collapse");
                if (navbarCollapse && navbarCollapse.classList.contains("show")) {
                    const bsCollapse = new window.bootstrap.Collapse(navbarCollapse);
                    bsCollapse.hide();
                }
            }
        });
    });
}
