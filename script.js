// ===== SCROLL SUAVE =====
document.addEventListener('DOMContentLoaded', function() {
    // Scroll suave para enlaces internos
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;
            
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetElement.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Cerrar menú móvil si está abierto
            const mobileMenu = document.querySelector('.mobile-menu-btn');
            if (mobileMenu && mobileMenu.classList.contains('active')) {
                document.querySelector('.nav').classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });
    });
    
    // ===== CONTADORES ANIMADOS =====
    const counters = document.querySelectorAll('.counter-number');
    const speed = 200;
    
    const animateCounter = (counter) => {
        const target = +counter.getAttribute('data-target');
        const increment = target / speed;
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            
            if (current < target) {
                counter.textContent = Math.floor(current);
                setTimeout(updateCounter, 1);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    };
    
    // Observador para animar cuando el elemento es visible
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                animateCounter(counter);
                observer.unobserve(counter);
            }
        });
    }, {
        threshold: 0.5
    });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
    
    // ===== MENÚ MÓVIL =====
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            this.classList.toggle('active');
            nav.classList.toggle('active');
            
            if (this.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });
        
        // Cerrar menú al hacer clic en enlace
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenuBtn.classList.remove('active');
                nav.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }
    
    // ===== VALIDACIÓN DE FORMULARIO =====
    const form = document.getElementById('property-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validación básica
            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const interest = document.getElementById('interest');
            const privacy = document.getElementById('privacy');
            
            let isValid = true;
            
            // Reset errores
            clearErrors();
            
            // Validar campos
            if (!name.value.trim()) {
                showError(name, 'Por favor ingresa tu nombre');
                isValid = false;
            }
            
            if (!email.value.trim()) {
                showError(email, 'Por favor ingresa tu email');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                showError(email, 'Por favor ingresa un email válido');
                isValid = false;
            }
            
            if (!phone.value.trim()) {
                showError(phone, 'Por favor ingresa tu teléfono');
                isValid = false;
            }
            
            if (!interest.value) {
                showError(interest, 'Por favor selecciona tu interés');
                isValid = false;
            }
            
            if (!privacy.checked) {
                showError(privacy, 'Debes aceptar la política de privacidad');
                isValid = false;
            }
            
            if (isValid) {
                simulateFormSubmission();
            }
        });
        
        // Validación en tiempo real
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    }
    
    // ===== FUNCIONES DE AYUDA =====
    function showError(element, message) {
        const formGroup = element.closest('.form-group');
        if (formGroup) {
            let errorElement = formGroup.querySelector('.error-message');
            
            if (!errorElement) {
                errorElement = document.createElement('div');
                errorElement.className = 'error-message';
                errorElement.style.color = '#e53e3e';
                errorElement.style.fontSize = '0.875rem';
                errorElement.style.marginTop = '5px';
                formGroup.appendChild(errorElement);
            }
            
            errorElement.textContent = message;
            element.style.borderColor = '#e53e3e';
        }
    }
    
    function clearFieldError(element) {
        element.style.borderColor = '';
        const formGroup = element.closest('.form-group');
        if (formGroup) {
            const errorElement = formGroup.querySelector('.error-message');
            if (errorElement) {
                errorElement.remove();
            }
        }
    }
    
    function clearErrors() {
        const errors = document.querySelectorAll('.error-message');
        errors.forEach(error => error.remove());
        
        const inputs = document.querySelectorAll('input, select, textarea');
        inputs.forEach(input => input.style.borderColor = '');
    }
    
    function validateField(field) {
        clearFieldError(field);
        
        if (field.hasAttribute('required') && !field.value.trim()) {
            showError(field, 'Este campo es obligatorio');
            return false;
        }
        
        if (field.type === 'email' && field.value.trim()) {
            if (!isValidEmail(field.value)) {
                showError(field, 'Por favor ingresa un email válido');
                return false;
            }
        }
        
        return true;
    }
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function simulateFormSubmission() {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // Simular envío
        submitBtn.textContent = 'Enviando...';
        submitBtn.disabled = true;
        
        setTimeout(() => {
            // Mostrar mensaje de éxito
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.style.background = '#48bb78';
            successMessage.style.color = 'white';
            successMessage.style.padding = '20px';
            successMessage.style.borderRadius = '8px';
            successMessage.style.textAlign = 'center';
            successMessage.style.marginTop = '20px';
            successMessage.innerHTML = `
                <h3 style="margin-bottom: 10px;">¡Solicitud enviada con éxito!</h3>
                <p>Un asesor se contactará contigo en menos de 24 horas.</p>
            `;
            
            form.parentNode.insertBefore(successMessage, form);
            form.style.display = 'none';
            
            // Restaurar botón
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            
            // Desplazarse al mensaje de éxito
            successMessage.scrollIntoView({ behavior: 'smooth' });
        }, 1500);
    }
    
    // ===== EFECTO DE HEADER AL SCROLL =====
    const header = document.querySelector('.header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.padding = '0.5rem 0';
            header.style.boxShadow = 'var(--shadow-lg)';
        } else {
            header.style.padding = '1rem 0';
            header.style.boxShadow = 'var(--shadow-md)';
        }
    });
    
    // ===== ANIMACIÓN DE TARJETAS AL SCROLL =====
    const cards = document.querySelectorAll('.property-card, .differential-card, .testimonial-card');
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });
    
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        cardObserver.observe(card);
    });
});