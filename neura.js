// Initialize Lucide Icons
lucide.createIcons();

// Dynamic Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile Menu Toggle Logic
const btn = document.getElementById('mobile-menu-btn');
const menu = document.getElementById('mobile-menu');

if (btn && menu) {
    btn.onclick = () => {
        menu.classList.toggle('hidden');
    };

    // Close menu when clicking a link
    menu.querySelectorAll('a').forEach(link => {
        link.onclick = () => menu.classList.add('hidden');
    });
}

// --- NEURAL NETWORK BACKGROUND ANIMATION ---
const canvas = document.getElementById('neural-canvas');
const ctx = canvas.getContext('2d');

let width, height, particles = [];
const particleCount = 70;
const connectionDistance = 160;

/**
 * Handle Canvas Resizing
 */
function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener('resize', resize);
resize();

/**
 * Particle Object Definition
 */
class Particle {
    constructor() {
        this.init();
    }

    init() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        // Slow drifting speed
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 1.5 + 0.5;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce logic
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = '#06b6d4'; // AI Light Blue
        ctx.fill();
    }
}

// Create the particle array
for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
}

/**
 * Main Animation Loop
 */
function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p, i) => {
        p.update();
        p.draw();

        // Check distance to other particles to draw lines (Neural Network Effect)
        for (let j = i + 1; j < particles.length; j++) {
            const dx = p.x - particles[j].x;
            const dy = p.y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < connectionDistance) {
                ctx.beginPath();
                // Line opacity fades based on distance
                ctx.strokeStyle = `rgba(6, 182, 212, ${0.15 * (1 - dist / connectionDistance)})`;
                ctx.lineWidth = 0.8;
                ctx.moveTo(p.x, p.y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    });

    requestAnimationFrame(animate);
}

// Start Animation
animate();