// Mobile Menu Toggle
        const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
        const navContent = document.querySelector('.nav-content');
        const body = document.body;

        mobileMenuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            navContent.classList.toggle('active');
            body.style.overflow = navContent.classList.contains('active') ? 'hidden' : '';
        });

        document.addEventListener('click', function(e) {
            if (!e.target.closest('nav') && navContent.classList.contains('active')) {
                mobileMenuToggle.classList.remove('active');
                navContent.classList.remove('active');
                body.style.overflow = '';
            }
        });

        document.querySelectorAll('.nav-content a').forEach(link => {
            link.addEventListener('click', function() {
                mobileMenuToggle.classList.remove('active');
                navContent.classList.remove('active');
                body.style.overflow = '';
            });
        });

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

        document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nameInput = this.querySelector('input[type="text"]');
            const emailInput = this.querySelector('input[type="email"]');
            
            if (nameInput.value && emailInput.value) {
                alert('Thank you for signing up! Check your email for your 15% discount code.');
                this.reset();
            } else {
                alert('Please fill in all fields.');
            }
        });

        let cartCount = 0;
        const cartElement = document.querySelector('.cart');

        document.querySelectorAll('.product-card, .kit-card').forEach(card => {
            card.addEventListener('click', function(e) {
                if (e.target.tagName === 'A') return;
                
                cartCount++;
                cartElement.innerHTML = `<i class="fas fa-shopping-bag"></i> CART (${cartCount})`;
                
                cartElement.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    cartElement.style.transform = 'scale(1)';
                }, 200);
                
                showNotification('Item added to cart!');
            });
        });

        document.querySelectorAll('.color-dot').forEach(dot => {
            dot.addEventListener('click', function(e) {
                e.stopPropagation();
                
                document.querySelectorAll('.color-dot').forEach(d => {
                    d.style.border = 'none';
                    d.style.transform = 'scale(1)';
                    d.style.boxShadow = 'none';
                });
                
                this.style.border = '3px solid #ff6b35';
                this.style.transform = 'scale(1.15)';
                this.style.boxShadow = '0 10px 30px rgba(255, 107, 53, 0.5)';
                
                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position: absolute;
                    width: 100%;
                    height: 100%;
                    border-radius: 50%;
                    background: rgba(255, 107, 53, 0.3);
                    top: 0;
                    left: 0;
                    animation: rippleEffect 0.6s ease-out;
                    pointer-events: none;
                `;
                
                this.style.position = 'relative';
                this.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
            });
        });

        const nav = document.getElementById('main-nav');
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                nav.classList.add('nav-scrolled');
            } else {
                nav.classList.remove('nav-scrolled');
            }
        });

        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                }
            });
        }, observerOptions);

        document.addEventListener('DOMContentLoaded', function() {
            const sections = document.querySelectorAll('.product-card, .kit-card, .category-card');
            
            sections.forEach(section => {
                section.style.opacity = '0';
                section.style.transform = 'translateY(30px)';
                section.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                observer.observe(section);
            });
            
            const heroContent = document.querySelector('.hero-content');
            const heroImage = document.querySelector('.hero-image');
            
            if (heroContent && heroImage) {
                heroContent.style.opacity = '0';
                heroContent.style.transform = 'translateX(-50px)';
                heroImage.style.opacity = '0';
                heroImage.style.transform = 'translateX(50px)';
                
                setTimeout(() => {
                    heroContent.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
                    heroImage.style.transition = 'all 1s cubic-bezier(0.4, 0, 0.2, 1)';
                    heroContent.style.opacity = '1';
                    heroContent.style.transform = 'translateX(0)';
                    heroImage.style.opacity = '1';
                    heroImage.style.transform = 'translateX(0)';
                }, 100);
            }
        });

        function showNotification(message) {
            const notification = document.createElement('div');
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: #ff6b35;
                color: white;
                padding: 15px 25px;
                border-radius: 30px;
                font-weight: bold;
                font-size: 14px;
                z-index: 1000;
                animation: slideIn 0.3s ease;
                box-shadow: 0 5px 20px rgba(0,0,0,0.2);
            `;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.style.animation = 'slideOut 0.3s ease';
                setTimeout(() => {
                    notification.remove();
                }, 300);
            }, 3000);
        }

        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', function() {
                const categoryLabel = this.querySelector('.category-title').textContent.toLowerCase();
                showNotification(`Opening ${categoryLabel} products...`);
            });
        });

        const scrollBtn = document.querySelector('.scroll-top-btn');
        
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                scrollBtn.style.display = 'flex';
            } else {
                scrollBtn.style.display = 'none';
            }
        });
        
        scrollBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        console.log('LUXE LIPS website loaded successfully!');