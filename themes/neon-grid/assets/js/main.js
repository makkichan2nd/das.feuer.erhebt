/**
 * Neon Grid Theme - Main JavaScript
 * Features: Grid Earth Animation, Mobile Menu, Interactive Effects
 */

(function() {
    'use strict';

    // ============================================
    // Grid Earth Animation
    // ============================================
    
    class GridEarth {
        constructor(canvasId, config) {
            this.canvas = document.getElementById(canvasId);
            if (!this.canvas) return;
            
            this.ctx = this.canvas.getContext('2d');
            this.config = config || {};
            
            this.colors = {
                grid: this.config.colors?.gridColor || 'rgba(0, 212, 255, 0.4)',
                glow: this.config.colors?.glowColor || 'rgba(45, 27, 78, 0.8)',
                particle: this.config.colors?.neonBlue || '#00d4ff'
            };
            
            this.rotationSpeed = this.config.gridEarth?.rotationSpeed || 0.5;
            this.particleCount = this.config.gridEarth?.particleCount || 100;
            
            this.rotation = { x: 0, y: 0 };
            this.particles = [];
            this.mouse = { x: 0, y: 0 };
            this.targetRotation = { x: 0, y: 0 };
            
            this.init();
        }
        
        init() {
            this.resize();
            this.createParticles();
            this.bindEvents();
            this.animate();
        }
        
        resize() {
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
            this.centerX = this.canvas.width / 2;
            this.centerY = this.canvas.height / 2;
            this.radius = Math.min(this.canvas.width, this.canvas.height) * 0.35;
        }
        
        createParticles() {
            this.particles = [];
            for (let i = 0; i < this.particleCount; i++) {
                this.particles.push({
                    theta: Math.random() * Math.PI * 2,
                    phi: Math.acos(2 * Math.random() - 1),
                    size: Math.random() * 2 + 1,
                    speed: Math.random() * 0.02 + 0.01,
                    opacity: Math.random() * 0.5 + 0.5
                });
            }
        }
        
        bindEvents() {
            window.addEventListener('resize', () => this.resize());
            
            document.addEventListener('mousemove', (e) => {
                this.mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
                this.mouse.y = (e.clientY / window.innerHeight - 0.5) * 2;
            });
        }
        
        // Convert spherical coordinates to 3D Cartesian
        sphericalToCartesian(theta, phi, radius) {
            const x = radius * Math.sin(phi) * Math.cos(theta);
            const y = radius * Math.sin(phi) * Math.sin(theta);
            const z = radius * Math.cos(phi);
            return { x, y, z };
        }
        
        // Rotate point around X and Y axes
        rotatePoint(point, rotationX, rotationY) {
            // Rotate around Y axis
            let x = point.x * Math.cos(rotationY) - point.z * Math.sin(rotationY);
            let z = point.x * Math.sin(rotationY) + point.z * Math.cos(rotationY);
            let y = point.y;
            
            // Rotate around X axis
            const newY = y * Math.cos(rotationX) - z * Math.sin(rotationX);
            const newZ = y * Math.sin(rotationX) + z * Math.cos(rotationX);
            
            return { x, y: newY, z: newZ };
        }
        
        // Project 3D point to 2D screen
        project(point) {
            const perspective = 1000;
            const scale = perspective / (perspective + point.z);
            return {
                x: this.centerX + point.x * scale,
                y: this.centerY + point.y * scale,
                scale: scale,
                z: point.z
            };
        }
        
        drawGrid() {
            const lines = 12; // Number of latitude and longitude lines
            
            this.ctx.strokeStyle = this.colors.grid;
            this.ctx.lineWidth = 1;
            
            // Draw latitude lines
            for (let i = 1; i < lines; i++) {
                const phi = (i / lines) * Math.PI;
                this.ctx.beginPath();
                
                for (let j = 0; j <= 60; j++) {
                    const theta = (j / 60) * Math.PI * 2;
                    const point = this.sphericalToCartesian(theta, phi, this.radius);
                    const rotated = this.rotatePoint(point, this.rotation.x, this.rotation.y);
                    const projected = this.project(rotated);
                    
                    if (j === 0) {
                        this.ctx.moveTo(projected.x, projected.y);
                    } else {
                        this.ctx.lineTo(projected.x, projected.y);
                    }
                }
                
                this.ctx.stroke();
            }
            
            // Draw longitude lines
            for (let i = 0; i < lines; i++) {
                const theta = (i / lines) * Math.PI * 2;
                this.ctx.beginPath();
                
                for (let j = 0; j <= 60; j++) {
                    const phi = (j / 60) * Math.PI;
                    const point = this.sphericalToCartesian(theta, phi, this.radius);
                    const rotated = this.rotatePoint(point, this.rotation.x, this.rotation.y);
                    const projected = this.project(rotated);
                    
                    if (j === 0) {
                        this.ctx.moveTo(projected.x, projected.y);
                    } else {
                        this.ctx.lineTo(projected.x, projected.y);
                    }
                }
                
                this.ctx.stroke();
            }
            
            // Draw equator with glow
            this.ctx.strokeStyle = this.colors.particle;
            this.ctx.lineWidth = 2;
            this.ctx.shadowColor = this.colors.particle;
            this.ctx.shadowBlur = 10;
            this.ctx.beginPath();
            
            for (let j = 0; j <= 60; j++) {
                const theta = (j / 60) * Math.PI * 2;
                const point = this.sphericalToCartesian(theta, Math.PI / 2, this.radius);
                const rotated = this.rotatePoint(point, this.rotation.x, this.rotation.y);
                const projected = this.project(rotated);
                
                if (j === 0) {
                    this.ctx.moveTo(projected.x, projected.y);
                } else {
                    this.ctx.lineTo(projected.x, projected.y);
                }
            }
            
            this.ctx.stroke();
            this.ctx.shadowBlur = 0;
        }
        
        drawParticles() {
            this.particles.forEach(particle => {
                // Update particle position
                particle.theta += particle.speed * this.rotationSpeed;
                
                const point = this.sphericalToCartesian(particle.theta, particle.phi, this.radius);
                const rotated = this.rotatePoint(point, this.rotation.x, this.rotation.y);
                const projected = this.project(rotated);
                
                // Only draw particles on the front side of the sphere
                if (rotated.z > 0) {
                    const alpha = particle.opacity * projected.scale;
                    
                    this.ctx.beginPath();
                    this.ctx.arc(projected.x, projected.y, particle.size * projected.scale, 0, Math.PI * 2);
                    this.ctx.fillStyle = this.colors.particle;
                    this.ctx.globalAlpha = alpha;
                    this.ctx.fill();
                    
                    // Add glow effect
                    this.ctx.shadowColor = this.colors.particle;
                    this.ctx.shadowBlur = 15;
                    this.ctx.fill();
                    this.ctx.shadowBlur = 0;
                    this.ctx.globalAlpha = 1;
                }
            });
        }
        
        drawGlow() {
            // Draw inner glow
            const gradient = this.ctx.createRadialGradient(
                this.centerX, this.centerY, 0,
                this.centerX, this.centerY, this.radius * 1.2
            );
            gradient.addColorStop(0, this.colors.glow);
            gradient.addColorStop(0.5, 'rgba(45, 27, 78, 0.3)');
            gradient.addColorStop(1, 'transparent');
            
            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(this.centerX, this.centerY, this.radius * 1.2, 0, Math.PI * 2);
            this.ctx.fill();
        }
        
        animate() {
            // Clear canvas
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            
            // Update rotation based on mouse position
            this.targetRotation.y += 0.002 * this.rotationSpeed;
            this.targetRotation.x = this.mouse.y * 0.3;
            
            // Smooth rotation
            this.rotation.x += (this.targetRotation.x - this.rotation.x) * 0.05;
            this.rotation.y += (this.targetRotation.y - this.rotation.y) * 0.05;
            
            // Draw elements
            this.drawGlow();
            this.drawGrid();
            this.drawParticles();
            
            requestAnimationFrame(() => this.animate());
        }
    }

    // ============================================
    // Mobile Menu Toggle
    // ============================================
    
    class MobileMenu {
        constructor() {
            this.toggle = document.querySelector('.mobile-menu-toggle');
            this.nav = document.querySelector('.site-nav');
            
            if (this.toggle && this.nav) {
                this.init();
            }
        }
        
        init() {
            this.toggle.addEventListener('click', () => {
                this.toggle.classList.toggle('active');
                this.nav.classList.toggle('active');
            });
            
            // Close menu when clicking a link
            const links = this.nav.querySelectorAll('.site-nav-link');
            links.forEach(link => {
                link.addEventListener('click', () => {
                    this.toggle.classList.remove('active');
                    this.nav.classList.remove('active');
                });
            });
            
            // Close menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!this.nav.contains(e.target) && !this.toggle.contains(e.target)) {
                    this.toggle.classList.remove('active');
                    this.nav.classList.remove('active');
                }
            });
        }
    }

    // ============================================
    // Smooth Scroll
    // ============================================
    
    class SmoothScroll {
        constructor() {
            this.init();
        }
        
        init() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', (e) => {
                    const href = anchor.getAttribute('href');
                    if (href === '#') return;
                    
                    const target = document.querySelector(href);
                    if (target) {
                        e.preventDefault();
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });
        }
    }

    // ============================================
    // Card Hover Effects
    // ============================================
    
    class CardEffects {
        constructor() {
            this.cards = document.querySelectorAll('.card');
            this.init();
        }
        
        init() {
            this.cards.forEach(card => {
                card.addEventListener('mousemove', (e) => {
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;
                    
                    const centerX = rect.width / 2;
                    const centerY = rect.height / 2;
                    
                    const rotateX = (y - centerY) / 20;
                    const rotateY = (centerX - x) / 20;
                    
                    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
                });
                
                card.addEventListener('mouseleave', () => {
                    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
                });
            });
        }
    }

    // ============================================
    // Typing Effect for Hero Title
    // ============================================
    
    class TypingEffect {
        constructor(element, text, speed = 100) {
            this.element = element;
            this.text = text;
            this.speed = speed;
            this.index = 0;
            this.init();
        }
        
        init() {
            if (!this.element) return;
            
            this.element.textContent = '';
            this.type();
        }
        
        type() {
            if (this.index < this.text.length) {
                this.element.textContent += this.text.charAt(this.index);
                this.index++;
                setTimeout(() => this.type(), this.speed);
            }
        }
    }

    // ============================================
    // Parallax Effect
    // ============================================
    
    class ParallaxEffect {
        constructor() {
            this.elements = document.querySelectorAll('[data-parallax]');
            this.init();
        }
        
        init() {
            if (this.elements.length === 0) return;
            
            window.addEventListener('scroll', () => {
                const scrollY = window.scrollY;
                
                this.elements.forEach(element => {
                    const speed = parseFloat(element.dataset.parallax) || 0.5;
                    const offset = scrollY * speed;
                    element.style.transform = `translateY(${offset}px)`;
                });
            });
        }
    }

    // ============================================
    // Initialize Everything
    // ============================================
    
    document.addEventListener('DOMContentLoaded', () => {
        // Initialize Grid Earth
        if (window.themeConfig?.gridEarth?.enabled !== false) {
            new GridEarth('grid-earth', window.themeConfig);
        }
        
        // Initialize Mobile Menu
        new MobileMenu();
        
        // Initialize Smooth Scroll
        new SmoothScroll();
        
        // Initialize Card Effects
        new CardEffects();
        
        // Initialize Parallax Effect
        new ParallaxEffect();
        
        // Add loading animation
        document.body.classList.add('loaded');
    });

})();
