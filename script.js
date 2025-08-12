// Coffee Shop Website JavaScript
// Makes the hamburger menu work and adds smooth scrolling

document.addEventListener('DOMContentLoaded', function() {
    
    // Get DOM elements
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Mobile hamburger menu functionality
    hamburger.addEventListener('click', function() {
        // Toggle active class on hamburger
        hamburger.classList.toggle('active');
        
        // Toggle active class on nav menu
        navMenu.classList.toggle('active');
        
        // Animate hamburger bars
        const bars = document.querySelectorAll('.bar');
        bars.forEach((bar, index) => {
            if (hamburger.classList.contains('active')) {
                // Transform to X
                if (index === 0) bar.style.transform = 'rotate(45deg) translate(5px, 5px)';
                if (index === 1) bar.style.opacity = '0';
                if (index === 2) bar.style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                // Reset to hamburger
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            }
        });
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Close mobile menu
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Reset hamburger bars
            const bars = document.querySelectorAll('.bar');
            bars.forEach(bar => {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            });
        });
    });
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                // Calculate offset for fixed header
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                // Smooth scroll to target
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Reset hamburger bars
            const bars = document.querySelectorAll('.bar');
            bars.forEach(bar => {
                bar.style.transform = 'none';
                bar.style.opacity = '1';
            });
        }
    });
    
    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(248, 244, 240, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.backgroundColor = '#f8f4f0';
            header.style.backdropFilter = 'none';
        }
    });
    
    // Form handling for contact form
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name') || this.querySelector('input[type="text"]').value;
            const email = formData.get('email') || this.querySelector('input[type="email"]').value;
            const message = formData.get('message') || this.querySelector('textarea').value;
            
            // Simple validation
            if (!name || !email || !message) {
                showNotification('Please fill in all fields!', 'error');
                return;
            }
            
            // Simulate form submission (in real website, this would send to server)
            showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
            
            // Reset form
            this.reset();
        });
    }
    
    // Notification system
    function showNotification(message, type) {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <span class="notification-message">${message}</span>
                <button class="notification-close">&times;</button>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            max-width: 300px;
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
        
        // Close button functionality
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => notification.remove(), 300);
        });
    }
    
    // Add coffee-themed hover effects to menu items
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            // Add steam effect on hover
            const steam = document.createElement('div');
            steam.className = 'hover-steam';
            steam.style.cssText = `
                position: absolute;
                top: -20px;
                left: 50%;
                transform: translateX(-50%);
                width: 20px;
                height: 30px;
                pointer-events: none;
                z-index: 10;
            `;
            
            // Create steam wisps
            steam.innerHTML = `
                <div style="position: absolute; width: 4px; height: 12px; background: linear-gradient(to top, transparent, rgba(139, 69, 19, 0.4)); border-radius: 50px; left: 2px; animation: steam-rise 1.5s ease-out;"></div>
                <div style="position: absolute; width: 3px; height: 10px; background: linear-gradient(to top, transparent, rgba(139, 69, 19, 0.4)); border-radius: 50px; right: 2px; animation: steam-rise 1.5s ease-out 0.3s;"></div>
            `;
            
            this.appendChild(steam);
            
            // Remove steam after animation
            setTimeout(() => {
                if (steam.parentNode) {
                    steam.remove();
                }
            }, 1500);
        });
    });
    
    // Add parallax effect to hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const steamClouds = document.querySelectorAll('.steam-cloud');
        
        if (hero) {
            // Subtle parallax for steam clouds
            steamClouds.forEach((cloud, index) => {
                const speed = 0.5 + (index * 0.1);
                cloud.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
            });
        }
    });
    
    // Add coffee bean counter animation
    let coffeeCount = 0;
    const coffeeCounter = document.createElement('div');
    coffeeCounter.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: rgba(139, 69, 19, 0.9);
        color: white;
        padding: 10px 15px;
        border-radius: 25px;
        font-size: 14px;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    document.body.appendChild(coffeeCounter);
    
    // Count coffee interactions
    function incrementCoffeeCount() {
        coffeeCount++;
        coffeeCounter.textContent = `☕ ${coffeeCount} coffee moments created!`;
        coffeeCounter.style.opacity = '1';
        
        setTimeout(() => {
            coffeeCounter.style.opacity = '0';
        }, 3000);
    }
    
    // Trigger on various interactions
    document.addEventListener('click', incrementCoffeeCount);
    
    // Initialize the page
    console.log('☕ Brew & Bean website loaded successfully!');
    console.log('🚀 Mobile menu and smooth scrolling are now active!');
    
});
