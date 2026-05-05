// Header Scroll Effect
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Reveal Animations on Scroll
const revealElements = document.querySelectorAll('.reveal');
const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;
    
    revealElements.forEach(el => {
        const elTop = el.getBoundingClientRect().top;
        if (elTop < triggerBottom) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll); // Initial check on load

// Mobile Menu Logic
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navLinks.classList.contains('mobile-active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });
}

// Mobile Menu Styles Injection (to keep CSS cleaner)
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-links.mobile-active {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background: white;
            padding: 2rem;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            gap: 1.5rem;
            text-align: center;
            border-bottom: 2px solid var(--primary-light);
            animation: slideDown 0.3s ease-out;
        }
        
        @keyframes slideDown {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
        }
    }
`;
document.head.appendChild(style);

// Smooth Page Transitions (Optional enhancement)
document.querySelectorAll('a').forEach(link => {
    if (link.hostname === window.location.hostname && !link.hash) {
        link.addEventListener('click', (e) => {
            // Optional: Add a transition overlay logic here
        });
    }
});

// Click Ripple Effect (Only for empty spaces)
document.addEventListener('click', (e) => {
    // Do not show ripple on interactive elements or content elements
    const isInteractive = e.target.closest('a, button, input, textarea, select, label, .btn, .mobile-menu-btn');
    const isContent = e.target.closest('h1, h2, h3, h4, p, img, i, .service-card, .footer-contact-item, form, li, span, .img-placeholder');
    
    if (isInteractive || isContent) return;
    
    const ripple = document.createElement('div');
    ripple.classList.add('click-ripple');
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    
    document.body.appendChild(ripple);
    
    // Remove element after animation finishes
    setTimeout(() => {
        ripple.remove();
    }, 1000);
});

// Text Reveal Animation for Headers
const animateHeaders = () => {
    const headers = document.querySelectorAll('.hero-logo, .hero-text, .page-header h1, .page-header p');
    
    headers.forEach(header => {
        let charIndex = 0;
        let isAtStartOfLine = true;
        
        const processNode = (node) => {
            if (node.nodeType === Node.TEXT_NODE) {
                let text = node.textContent;
                
                // If we're at the start of a line (or start of element), trim leading whitespace
                if (isAtStartOfLine) {
                    text = text.trimStart();
                    if (text.length > 0) isAtStartOfLine = false;
                }
                
                const fragment = document.createDocumentFragment();
                const words = text.split(/(\s+)/);
                
                words.forEach(word => {
                    if (word.trim().length === 0) {
                        // Internal whitespace
                        if (charIndex > 0 && word.length > 0) {
                            const span = document.createElement('span');
                            span.classList.add('char');
                            span.innerHTML = '&nbsp;';
                            fragment.appendChild(span);
                            charIndex++;
                        }
                    } else {
                        isAtStartOfLine = false;
                        const wordSpan = document.createElement('span');
                        wordSpan.style.display = 'inline-block';
                        wordSpan.style.whiteSpace = 'nowrap';
                        
                        [...word].forEach(char => {
                            const span = document.createElement('span');
                            span.classList.add('char');
                            span.innerHTML = char;
                            span.style.transitionDelay = `${charIndex * 0.013}s`;
                            wordSpan.appendChild(span);
                            charIndex++;
                        });
                        fragment.appendChild(wordSpan);
                    }
                });
                
                return fragment;
            } else if (node.nodeType === Node.ELEMENT_NODE) {
                if (node.tagName === 'BR') {
                    isAtStartOfLine = true;
                    return node.cloneNode();
                }
                
                const newNode = node.cloneNode(false); 
                Array.from(node.childNodes).forEach(child => {
                    const processed = processNode(child);
                    if (processed) newNode.appendChild(processed);
                });
                return newNode;
            }
            return node.cloneNode(true);
        };
        
        const originalContent = Array.from(header.childNodes);
        header.innerHTML = '';
        
        originalContent.forEach(node => {
            const processed = processNode(node);
            if (processed) header.appendChild(processed);
        });
        
        // Trigger animation
        setTimeout(() => {
            header.querySelectorAll('.char').forEach(char => char.classList.add('active'));
        }, 100);
    });
};

window.addEventListener('load', animateHeaders);
