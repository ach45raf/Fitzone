/* ===================================
   SITE FITNESS - SCRIPT PRINCIPAL
   =================================== */

// ===================================
// MENU MOBILE INTERACTIF
// ===================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle menu mobile
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fermer le menu quand on clique sur un lien
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Fermer le menu si on clique en dehors
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===================================
// SCROLL SMOOTH
// ===================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80; // 80px pour la navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ===================================
// ANIMATION AU SCROLL (AOS)
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, observerOptions);

// Observer tous les éléments avec data-aos
const elementsToAnimate = document.querySelectorAll('[data-aos]');
elementsToAnimate.forEach(element => {
    observer.observe(element);
});

// ===================================
// NAVBAR AU SCROLL
// ===================================
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Ajouter une ombre à la navbar au scroll
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.5)';
    } else {
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    }
    
    lastScroll = currentScroll;
});

// ===================================
// BOUTON RETOUR EN HAUT
// ===================================
const backToTopButton = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        backToTopButton.classList.add('show');
    } else {
        backToTopButton.classList.remove('show');
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// VALIDATION DU FORMULAIRE DE CONTACT
// ===================================
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const messageInput = document.getElementById('message');
const successMessage = document.getElementById('successMessage');

// Expressions régulières pour validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;

// Fonction pour afficher les erreurs
function showError(input, message) {
    const errorElement = document.getElementById(input.id + 'Error');
    errorElement.textContent = message;
    input.style.borderColor = '#e63946';
}

// Fonction pour effacer les erreurs
function clearError(input) {
    const errorElement = document.getElementById(input.id + 'Error');
    errorElement.textContent = '';
    input.style.borderColor = '#ddd';
}

// Fonction pour valider le nom
function validateName() {
    const nameValue = nameInput.value.trim();
    
    if (nameValue === '') {
        showError(nameInput, 'Le nom est requis');
        return false;
    }
    
    if (nameValue.length < 2) {
        showError(nameInput, 'Le nom doit contenir au moins 2 caractères');
        return false;
    }
    
    if (nameValue.length > 50) {
        showError(nameInput, 'Le nom ne peut pas dépasser 50 caractères');
        return false;
    }
    
    clearError(nameInput);
    return true;
}

// Fonction pour valider l'email
function validateEmail() {
    const emailValue = emailInput.value.trim();
    
    if (emailValue === '') {
        showError(emailInput, 'L\'email est requis');
        return false;
    }
    
    if (!emailRegex.test(emailValue)) {
        showError(emailInput, 'Veuillez entrer une adresse email valide');
        return false;
    }
    
    clearError(emailInput);
    return true;
}

// Fonction pour valider le téléphone (optionnel mais format si rempli)
function validatePhone() {
    const phoneValue = phoneInput.value.trim();
    
    // Si le champ est vide, c'est OK (optionnel)
    if (phoneValue === '') {
        clearError(phoneInput);
        return true;
    }
    
    // Si rempli, vérifier le format
    if (!phoneRegex.test(phoneValue)) {
        showError(phoneInput, 'Format invalide (ex: 06 12 34 56 78)');
        return false;
    }
    
    clearError(phoneInput);
    return true;
}

// Fonction pour valider le message
function validateMessage() {
    const messageValue = messageInput.value.trim();
    
    if (messageValue === '') {
        showError(messageInput, 'Le message est requis');
        return false;
    }
    
    if (messageValue.length < 10) {
        showError(messageInput, 'Le message doit contenir au moins 10 caractères');
        return false;
    }
    
    if (messageValue.length > 1000) {
        showError(messageInput, 'Le message ne peut pas dépasser 1000 caractères');
        return false;
    }
    
    clearError(messageInput);
    return true;
}

// Validation en temps réel
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
phoneInput.addEventListener('blur', validatePhone);
messageInput.addEventListener('blur', validateMessage);

// Validation à la soumission du formulaire
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Valider tous les champs
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isMessageValid = validateMessage();
    
    // Si tous les champs sont valides
    if (isNameValid && isEmailValid && isPhoneValid && isMessageValid) {
        // Afficher le message de succès
        successMessage.classList.add('show');
        
        // Réinitialiser le formulaire
        contactForm.reset();
        
        // Masquer le message de succès après 5 secondes
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 5000);
        
        // Dans un vrai projet, vous enverriez les données à un serveur ici
        console.log('Formulaire validé et soumis avec succès!');
        console.log({
            nom: nameInput.value,
            email: emailInput.value,
            telephone: phoneInput.value,
            message: messageInput.value
        });
    } else {
        // Faire défiler jusqu'au premier champ invalide
        const firstInvalidField = contactForm.querySelector('[style*="border-color: rgb(230, 57, 70)"]');
        if (firstInvalidField) {
            firstInvalidField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstInvalidField.focus();
        }
    }
});

// ===================================
// ANIMATION DES COMPTEURS (BONUS)
// ===================================
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 secondes
        const increment = target / (duration / 16); // 60 FPS
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    });
}

// Observer pour les compteurs
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            counterObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    counterObserver.observe(statsSection);
}

// ===================================
// EFFET PARALLAXE SUR LE HERO (BONUS)
// ===================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    
    if (hero && scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// ===================================
// PROTECTION CONTRE LE SPAM DU FORMULAIRE
// ===================================
let lastSubmitTime = 0;
const submitCooldown = 3000; // 3 secondes entre chaque soumission

contactForm.addEventListener('submit', (e) => {
    const currentTime = Date.now();
    
    if (currentTime - lastSubmitTime < submitCooldown) {
        e.preventDefault();
        alert('Veuillez attendre quelques secondes avant de soumettre à nouveau.');
        return;
    }
    
    lastSubmitTime = currentTime;
});

// ===================================
// HIGHLIGHT NAVIGATION ACTIVE
// ===================================
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.pageYOffset + 150;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightActiveSection);

// ===================================
// CHARGEMENT INITIAL
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('🏋️ Site Fitness chargé avec succès!');
    console.log('✓ Menu mobile fonctionnel');
    console.log('✓ Scroll smooth activé');
    console.log('✓ Animations au scroll prêtes');
    console.log('✓ Validation du formulaire active');
    
    // Ajouter une classe au body pour indiquer que JS est chargé
    document.body.classList.add('js-loaded');
    
    // Animation de chargement du hero
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        setTimeout(() => {
            heroContent.style.opacity = '1';
        }, 100);
    }
});

// ===================================
// GESTION DES ERREURS GLOBALES
// ===================================
window.addEventListener('error', (e) => {
    console.error('Erreur détectée:', e.message);
});

// Message de bienvenue dans la console
console.log('%c🏋️ FITZONE - Site Fitness', 'font-size: 20px; font-weight: bold; color: #e63946;');
console.log('%cSite développé avec HTML5, CSS3 et JavaScript vanilla', 'color: #6c757d;');
