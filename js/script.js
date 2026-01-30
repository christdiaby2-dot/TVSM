// ============================================
// TVSM - JAVASCRIPT
// Interactions et fonctionnalités
// ============================================

// ============================================
// 1. NAVIGATION MOBILE (Menu Burger)
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const burgerMenu = document.getElementById('burgerMenu');
    const mobileNav = document.getElementById('mobileNav');

    if (burgerMenu && mobileNav) {
        burgerMenu.addEventListener('click', function() {
            mobileNav.classList.toggle('active');
            
            // Animation du burger
            const spans = burgerMenu.querySelectorAll('span');
            if (mobileNav.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
});

// ============================================
// 2. SLIDER HERO (Page d'accueil)
// ============================================
let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.slider-dot');

function showSlide(n) {
    if (!slides.length) return;
    
    // Reset toutes les slides
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    // Gérer les limites
    if (n >= slides.length) currentSlide = 0;
    if (n < 0) currentSlide = slides.length - 1;
    
    // Afficher la slide active
    slides[currentSlide].classList.add('active');
    if (dots[currentSlide]) {
        dots[currentSlide].classList.add('active');
    }
}

// Navigation des dots
if (dots.length) {
    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });
}

// Auto-slide toutes les 5 secondes
if (slides.length) {
    setInterval(() => {
        currentSlide++;
        showSlide(currentSlide);
    }, 5000);
}

// ============================================
// 3. GALERIE PHOTOS (Page détail)
// ============================================
const mainImage = document.getElementById('mainImage');
const thumbnails = document.querySelectorAll('.thumbnail');
const galleryPrev = document.querySelector('.gallery-prev');
const galleryNext = document.querySelector('.gallery-next');

if (thumbnails.length) {
    thumbnails.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', function() {
            // Changer l'image principale
            if (mainImage) {
                mainImage.src = this.src.replace('w=300', 'w=1200');
            }
            
            // Mettre à jour les thumbnails actifs
            thumbnails.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Navigation galerie
if (galleryPrev && galleryNext && thumbnails.length) {
    let currentImageIndex = 0;
    
    galleryNext.addEventListener('click', function() {
        currentImageIndex = (currentImageIndex + 1) % thumbnails.length;
        thumbnails[currentImageIndex].click();
    });
    
    galleryPrev.addEventListener('click', function() {
        currentImageIndex = (currentImageIndex - 1 + thumbnails.length) % thumbnails.length;
        thumbnails[currentImageIndex].click();
    });
}

// ============================================
// 4. BOUTONS FAVORIS
// ============================================
const favoriteButtons = document.querySelectorAll('.btn-favorite, .btn-favorite-detail');

favoriteButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        this.classList.toggle('active');
        
        const icon = this.querySelector('i');
        if (icon) {
            if (this.classList.contains('active')) {
                icon.className = 'fas fa-heart';
            } else {
                icon.className = 'far fa-heart';
            }
        }
    });
});

// ============================================
// 5. MENU FLOTTANT
// ============================================
const floatingBtn = document.getElementById('floatingBtn');
const floatingOptions = document.getElementById('floatingOptions');

if (floatingBtn && floatingOptions) {
    floatingBtn.addEventListener('click', function() {
        floatingOptions.classList.toggle('active');
    });
    
    // Fermer en cliquant ailleurs
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.floating-menu')) {
            floatingOptions.classList.remove('active');
        }
    });
}

// ============================================
// 6. UPLOAD DE PHOTOS (Page publier)
// ============================================
const photoUpload = document.getElementById('photoUpload');
const uploadZone = document.querySelector('.upload-zone');
const photoPreview = document.getElementById('photoPreview');

if (uploadZone && photoUpload) {
    uploadZone.addEventListener('click', function() {
        photoUpload.click();
    });
    
    photoUpload.addEventListener('change', function(e) {
        const files = e.target.files;
        
        if (photoPreview) {
            photoPreview.innerHTML = '';
            
            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    const div = document.createElement('div');
                    div.style.position = 'relative';
                    div.innerHTML = `
                        <img src="${e.target.result}" style="width: 100%; height: 100px; object-fit: cover; border-radius: 8px;">
                        <button style="position: absolute; top: 5px; right: 5px; background: white; border: none; border-radius: 50%; width: 25px; height: 25px; cursor: pointer;">×</button>
                    `;
                    
                    div.querySelector('button').addEventListener('click', function() {
                        div.remove();
                    });
                    
                    photoPreview.appendChild(div);
                };
                
                reader.readAsDataURL(file);
            }
        }
    });
}

// ============================================
// 7. FILTRES (Page Acheter/Louer)
// ============================================
const btnReset = document.querySelector('.btn-reset');

if (btnReset) {
    btnReset.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Reset tous les inputs
        const form = this.closest('form');
        if (form) {
            form.reset();
        }
    });
}

// ============================================
// 8. PARTAGE (Page détail)
// ============================================
const shareButtons = document.querySelectorAll('.share-btn');

shareButtons.forEach(button => {
    button.addEventListener('click', function() {
        const url = window.location.href;
        const title = document.querySelector('.detail-title')?.textContent || 'TVSM';
        
        if (this.classList.contains('facebook')) {
            window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
        } else if (this.classList.contains('whatsapp')) {
            window.open(`https://wa.me/?text=${encodeURIComponent(title + ' - ' + url)}`, '_blank');
        } else if (this.classList.contains('twitter')) {
            window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`, '_blank');
        } else if (this.classList.contains('copy')) {
            navigator.clipboard.writeText(url).then(() => {
                alert('Lien copié !');
            });
        }
    });
});

// ============================================
// 9. SMOOTH SCROLL
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ============================================
// 10. VALIDATION FORMULAIRE
// ============================================
const forms = document.querySelectorAll('form');

forms.forEach(form => {
    form.addEventListener('submit', function(e) {
        const requiredInputs = this.querySelectorAll('[required]');
        let isValid = true;
        
        requiredInputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#e74c3c';
                
                setTimeout(() => {
                    input.style.borderColor = '';
                }, 3000);
            }
        });
        
        if (!isValid) {
            e.preventDefault();
            alert('Veuillez remplir tous les champs obligatoires');
        }
    });
});

// ============================================
// 11. ANIMATION AU SCROLL
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer les cartes
document.querySelectorAll('.listing-card, .feature-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.5s ease';
    observer.observe(card);
});

// ============================================
// 12. FORMATAGE DES PRIX
// ============================================
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
}

// Appliquer aux éléments de prix
document.querySelectorAll('.listing-price, .detail-price').forEach(priceElement => {
    const text = priceElement.textContent;
    const numbers = text.match(/[\d\s]+/);
    if (numbers) {
        const cleanNumber = numbers[0].replace(/\s/g, '');
        if (!isNaN(cleanNumber)) {
            priceElement.textContent = formatPrice(cleanNumber);
            if (text.includes('/mois')) {
                priceElement.textContent += '/mois';
            }
        }
    }
});

// ============================================
// 13. MESSAGERIE - Auto-scroll
// ============================================
const chatMessages = document.querySelector('.chat-messages');
if (chatMessages) {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ============================================
// 14. PRÉVENTION FERMETURE FORMULAIRE
// ============================================
const publishForm = document.querySelector('.publish-form');
let formChanged = false;

if (publishForm) {
    publishForm.addEventListener('input', function() {
        formChanged = true;
    });
    
    window.addEventListener('beforeunload', function(e) {
        if (formChanged) {
            e.preventDefault();
            e.returnValue = '';
        }
    });
}

// ============================================
// 15. CONSOLE BRANDING
// ============================================
console.log('%c🏠 TVSM ', 'font-size: 30px; font-weight: bold; color: #1a4d7a;');
console.log('%cL\'immobilier en toute confiance', 'font-size: 14px; color: #3fad7f;');
console.log('%cDéveloppé pour la Côte d\'Ivoire 🇨🇮', 'font-size: 12px; color: #666;');


// ============================================
// FIN DU FICHIER JAVASCRIPT
// ============================================
