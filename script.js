/**
 * Mallu Finance Maintenance Page Script
 * Handles Background Canvas Animation
 */

// --- Financial Background Animation (Canvas) ---
const canvas = document.getElementById('finance-bg');
const ctx = canvas.getContext('2d');

let width, height;
let lines = [];

function resize() {
    // Device Pixel Ratio optimization for sharper rendering on mobile/retina screens
    const dpr = window.devicePixelRatio || 1;
    
    width = window.innerWidth;
    height = window.innerHeight;
    
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    
    // Scale context to match DPR
    ctx.scale(dpr, dpr);
    
    // Set CSS size to match logical pixels
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    
    initLines();
}

class FinanceLine {
    constructor(yBase, color, speed, amplitude) {
        this.yBase = yBase;
        this.color = color;
        this.speed = speed;
        this.amplitude = amplitude;
        this.offset = Math.random() * 100;
        this.points = [];
        // Create points across the screen
        for (let x = 0; x <= width + 50; x += 50) {
            this.points.push({ x: x, y: this.yBase });
        }
    }

    update(time) {
        // Move points to simulate a graph
        this.points.forEach((point, index) => {
            // Use sine waves to simulate market fluctuations
            const wave1 = Math.sin((point.x * 0.01) + (time * this.speed) + this.offset);
            const wave2 = Math.cos((point.x * 0.02) - (time * this.speed * 0.5));
            point.y = this.yBase + (wave1 * this.amplitude) + (wave2 * this.amplitude * 0.5);
        });
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.moveTo(this.points[0].x, this.points[0].y);
        
        // Smooth bezier curves between points
        for (let i = 0; i < this.points.length - 1; i++) {
            const p0 = this.points[i];
            const p1 = this.points[i + 1];
            const cp = { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 };
            ctx.quadraticCurveTo(p0.x, p0.y, cp.x, cp.y);
        }
        
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();
        
        ctx.fillStyle = this.color;
        ctx.fill();
        
        // Draw the top line thicker for emphasis
        ctx.beginPath();
        ctx.moveTo(this.points[0].x, this.points[0].y);
         for (let i = 0; i < this.points.length - 1; i++) {
            const p0 = this.points[i];
            const p1 = this.points[i + 1];
            const cp = { x: (p0.x + p1.x) / 2, y: (p0.y + p1.y) / 2 };
            ctx.quadraticCurveTo(p0.x, p0.y, cp.x, cp.y);
        }
        ctx.lineWidth = 2;
        // Increase opacity for the stroke dynamically using Regex to replace the alpha channel
        // This ensures the stroke is visible against the white background
        ctx.strokeStyle = this.color.replace(/[^,]+(?=\))/, '0.4'); 
        ctx.stroke();
    }
}

function initLines() {
    lines = [];
    // Add layers of waves
    // Theme: Premium Amber/Gold on White Background
    
    // Deep Amber - Bottom Layer
    lines.push(new FinanceLine(height * 0.8, 'rgba(217, 119, 6, 0.08)', 0.002, 30));
    // Bright Gold - Middle Layer
    lines.push(new FinanceLine(height * 0.75, 'rgba(245, 158, 11, 0.08)', 0.003, 50));
    // Soft Yellow - Top Layer
    lines.push(new FinanceLine(height * 0.9, 'rgba(251, 191, 36, 0.1)', 0.001, 20));
}

function animate() {
    ctx.clearRect(0, 0, width, height);
    const time = Date.now();

    lines.forEach(line => {
        line.update(time);
        line.draw(ctx);
    });

    requestAnimationFrame(animate);
}

window.addEventListener('resize', resize);
resize();
animate();