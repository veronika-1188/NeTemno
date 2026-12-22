
document.querySelectorAll('.fest__card-slider').forEach(slider => {
    const track = slider.querySelector('.slider-track');
    const btnPrev = slider.querySelector('.slider-nav--prev');
    const btnNext = slider.querySelector('.slider-nav--next');
    const slides = slider.querySelectorAll('.slider-slide');
    
    let currentIndex = 0;
    
    function goToSlide(index) {
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        slides[index].scrollIntoView({
            behavior: 'smooth',
            block: 'nearest',
            inline: 'center'
        });
        
        currentIndex = index;
    }
    
    btnPrev.addEventListener('click', () => goToSlide(currentIndex - 1));
    btnNext.addEventListener('click', () => goToSlide(currentIndex + 1));
    
    track.addEventListener('scroll', () => {
        const slideWidth = slides[0].offsetWidth;
        const newIndex = Math.round(track.scrollLeft / slideWidth);
        if (newIndex !== currentIndex) {
            currentIndex = newIndex;
        }
    });
});


const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox.querySelector('.lightbox-image');
const lightboxCaption = lightbox.querySelector('.lightbox-caption');
const lightboxCounter = lightbox.querySelector('.lightbox-counter');
const btnLightboxPrev = lightbox.querySelector('.lightbox-nav--prev');
const btnLightboxNext = lightbox.querySelector('.lightbox-nav--next');
const btnLightboxClose = lightbox.querySelector('.lightbox-close');

let currentGallery = []; 
let currentLightboxIndex = 0;

document.querySelectorAll('.slider-slide img').forEach(img => {
    img.addEventListener('click', () => {
        const slider = img.closest('.fest__card-slider');
        const images = slider.querySelectorAll('.slider-slide img');
        
        currentGallery = Array.from(images).map(i => ({
            src: i.src,
            author: i.dataset.author || '',
            title: i.dataset.title || ''
        }));
        
        currentLightboxIndex = Array.from(images).indexOf(img);
        
        showLightboxImage();
        lightbox.hidden = false;
        document.body.style.overflow = 'hidden'; 
    });
});

function showLightboxImage() {
    const data = currentGallery[currentLightboxIndex];
    
    lightboxImage.src = data.src;
    lightboxImage.alt = data.title;
    
    if (data.author && data.title) {
        lightboxCaption.textContent = `${data.author} — ${data.title}`;
    } else {
        lightboxCaption.textContent = data.author || data.title || '';
    }
    
    lightboxCounter.textContent = `${currentLightboxIndex + 1} / ${currentGallery.length}`;
    
    preloadAdjacent();
}

function preloadAdjacent() {
    const prevIndex = (currentLightboxIndex - 1 + currentGallery.length) % currentGallery.length;
    const nextIndex = (currentLightboxIndex + 1) % currentGallery.length;
    
    new Image().src = currentGallery[prevIndex].src;
    new Image().src = currentGallery[nextIndex].src;
}

btnLightboxPrev.addEventListener('click', () => {
    currentLightboxIndex = (currentLightboxIndex - 1 + currentGallery.length) % currentGallery.length;
    showLightboxImage();
});

btnLightboxNext.addEventListener('click', () => {
    currentLightboxIndex = (currentLightboxIndex + 1) % currentGallery.length;
    showLightboxImage();
});

function closeLightbox() {
    lightbox.hidden = true;
    lightboxImage.src = ''; 
    document.body.style.overflow = '';
}

btnLightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target.classList.contains('lightbox-stage')) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (lightbox.hidden) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') btnLightboxPrev.click();
    if (e.key === 'ArrowRight') btnLightboxNext.click();
});