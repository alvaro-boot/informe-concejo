// Función para manejar pantalla completa
function toggleFullscreen() {
    const elem = document.documentElement;
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    
    try {
        if (!document.fullscreenElement && 
            !document.webkitFullscreenElement && 
            !document.mozFullScreenElement && 
            !document.msFullscreenElement) {
            // Entrar en pantalla completa
            if (elem.requestFullscreen) {
                elem.requestFullscreen().catch(err => {
                    console.log('Error al entrar en pantalla completa:', err);
                    alert('No se pudo activar el modo de pantalla completa. Por favor, inténtalo manualmente con F11.');
                });
            } else if (elem.webkitRequestFullscreen) {
                elem.webkitRequestFullscreen();
            } else if (elem.mozRequestFullScreen) {
                elem.mozRequestFullScreen();
            } else if (elem.msRequestFullscreen) {
                elem.msRequestFullscreen();
            }
        } else {
            // Salir de pantalla completa
            if (document.exitFullscreen) {
                document.exitFullscreen();
            } else if (document.webkitExitFullscreen) {
                document.webkitExitFullscreen();
            } else if (document.mozCancelFullScreen) {
                document.mozCancelFullScreen();
            } else if (document.msExitFullscreen) {
                document.msExitFullscreen();
            }
        }
    } catch (error) {
        console.error('Error en pantalla completa:', error);
        alert('Error al cambiar el modo de pantalla completa. Intenta usar F11.');
    }
}

// Detectar cambios en el estado de pantalla completa
function updateFullscreenIcon() {
    const fullscreenIcon = document.getElementById('fullscreenIcon');
    if (fullscreenIcon) {
        if (document.fullscreenElement || 
            document.webkitFullscreenElement || 
            document.mozFullScreenElement || 
            document.msFullscreenElement) {
            fullscreenIcon.textContent = '⛶';
        } else {
            fullscreenIcon.textContent = '⛶';
        }
    }
}

document.addEventListener('fullscreenchange', updateFullscreenIcon);
document.addEventListener('webkitfullscreenchange', updateFullscreenIcon);
document.addEventListener('mozfullscreenchange', updateFullscreenIcon);
document.addEventListener('MSFullscreenChange', updateFullscreenIcon);

// Navegación con teclado
document.addEventListener('DOMContentLoaded', function() {
    // Agregar event listeners para las teclas del teclado
    document.addEventListener('keydown', handleKeyPress);
    
    // Animar barras al cargar
    setTimeout(animateBars, 300);
    
    // Asegurar que el contenido se vea completo
    window.addEventListener('resize', function() {
        adjustSlideHeight();
    });
    
    adjustSlideHeight();
});

// Ajustar altura de las diapositivas
function adjustSlideHeight() {
    const slides = document.querySelectorAll('.fullscreen-slide');
    slides.forEach(slide => {
        const content = slide.querySelector('.slide-content');
        if (content) {
            const contentHeight = content.scrollHeight;
            const viewportHeight = window.innerHeight;
            if (contentHeight > viewportHeight * 0.85) {
                slide.style.height = 'auto';
                slide.style.minHeight = '90vh';
            }
        }
    });
}

// Función para manejar las teclas del teclado
function handleKeyPress(event) {
    // Solo si no estamos en un input o textarea
    if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
        return;
    }
    
    switch(event.key) {
        case 'F11':
            event.preventDefault();
            toggleFullscreen();
            break;
        case 'Escape':
            // Salir de pantalla completa si está activa
            if (document.fullscreenElement || 
                document.webkitFullscreenElement || 
                document.mozFullScreenElement || 
                document.msFullscreenElement) {
                toggleFullscreen();
            }
            break;
    }
}

// Función para animar las barras del gráfico
function animateBars() {
    const bars = document.querySelectorAll('.bar-fill');
    if (bars.length > 0) {
        bars.forEach((bar, index) => {
            const width = bar.style.width || getComputedStyle(bar).width;
            bar.style.width = '0%';
            setTimeout(() => {
                bar.style.transition = 'width 1.5s ease-out';
                bar.style.width = width;
            }, index * 200);
        });
    }
}

// Función para navegación táctil (swipe) en dispositivos móviles
let touchStartX = 0;
let touchEndX = 0;
let touchStartY = 0;
let touchEndY = 0;

document.addEventListener('touchstart', function(event) {
    touchStartX = event.changedTouches[0].screenX;
    touchStartY = event.changedTouches[0].screenY;
}, false);

document.addEventListener('touchend', function(event) {
    touchEndX = event.changedTouches[0].screenX;
    touchEndY = event.changedTouches[0].screenY;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50; // Mínimo de píxeles para considerar un swipe
    const diffX = touchStartX - touchEndX;
    const diffY = touchStartY - touchEndY;
    
    // Solo procesar swipe horizontal si es más pronunciado que el vertical
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > swipeThreshold) {
        if (diffX > 0) {
            // Swipe izquierda - siguiente diapositiva
            const nextBtn = document.querySelector('.next-btn');
            if (nextBtn && nextBtn.href) {
                window.location.href = nextBtn.href;
            }
        } else {
            // Swipe derecha - diapositiva anterior
            const prevBtn = document.querySelector('.prev-btn');
            if (prevBtn && prevBtn.href) {
                window.location.href = prevBtn.href;
            }
        }
    }
}

// Smooth scroll para elementos dentro de las diapositivas
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Efecto de hover mejorado para las tarjetas
document.querySelectorAll('.card, .tech-item, .slide-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s ease';
    });
});

// Prevenir problemas de scroll
document.addEventListener('wheel', function(e) {
    const slide = document.querySelector('.fullscreen-slide');
    if (slide) {
        const isAtTop = slide.scrollTop === 0;
        const isAtBottom = slide.scrollTop + slide.clientHeight >= slide.scrollHeight - 1;
        
        if ((isAtTop && e.deltaY < 0) || (isAtBottom && e.deltaY > 0)) {
            // Permitir scroll normal
        }
    }
}, { passive: true });
