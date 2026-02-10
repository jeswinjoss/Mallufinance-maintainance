/**
 * Mallu Finance Maintenance Page Script
 * Theme: Professional White & Gold Finance Animation
 */

const canvas = document.getElementById('finance-bg');
const ctx = canvas.getContext('2d');

let width, height;
let lines = [];

// Resize and handle High DPI displays
function resize() {
    const dpr = window.devicePixelRatio || 1;
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';

    initLines();
}

class FinanceWave {
    constructor(yBase, color, speed, amplitude, frequency) {
        this.yBase = yBase;
        this.color = color;
        this.speed = speed;
        this.amplitude = amplitude;
        this.frequency = frequency;
        this.offset = Math.random() * 100;
        this.points = [];
        // Create points with narrower spacing for smoother curves
        for (let x = 0; x <= width + 100; x += 25) {
            this.points.push({ x: x, y: this.yBase });
        }
    }

    update(time) {
        this.points.forEach((point, index) => {
            // Complex wave composed of multiple sine waves to simulate organic market movement
            const wave1 = Math.sin((point.x * this.frequency) + (time * this.speed) + this.offset);
            const wave2 = Math.cos((point.x * this.frequency * 0.5) - (time * this.speed * 0.5));
            
            // Apply movement
            point.y = this.yBase + (wave1 * this.amplitude) + (wave2 * this.amplitude * 0.5);
        });
    }

    draw(ctx) {
        ctx.beginPath();
        ctx.moveTo(this.points[0].x, this.points[0].y);

        // Cubic Bezier interpolation for ultra-smooth lines
        for (let i = 0; i < this.points.length - 1; i++) {
            const p0 = this.points[i];
            const p1 = this.points[i + 1];
            const cpX = (p0.x + p1.x) / 2;
            const cpY = (p0.y + p1.y) / 2;
            ctx.quadraticCurveTo(p0.x, p0.y, cpX, cpY);
        }

        // Close the shape to fill the bottom area
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();

        ctx.fillStyle = this.color;
        ctx.fill();

        // Draw the top stroke
        ctx.beginPath();
        ctx.moveTo(this.points[0].x, this.points[0].y);
        for (let i = 0; i < this.points.length - 1; i++) {
            const p0 = this.points[i];
            const p1 = this.points[i + 1];
            const cpX = (p0.x + p1.x) / 2;
            const cpY = (p0.y + p1.y) / 2;
            ctx.quadraticCurveTo(p0.x, p0.y, cpX, cpY);
        }
        
        // Make stroke slightly darker/more opaque than the fill for definition
        ctx.lineWidth = 1.5;
        // Extract RGB and increase Alpha for stroke
        let strokeColor = this.color.replace(/[^,]+(?=\))/, '0.3'); 
        ctx.strokeStyle = strokeColor;
        ctx.stroke();
    }
}

function initLines() {
    lines = [];
    // Theme: White Background friendly colors (Gold/Amber/Slate)
    
    // 1. Back Layer (Subtle Slate/Gold mix)
    lines.push(new FinanceWave(height * 0.85, 'rgba(203, 213, 225, 0.2)', 0.0005, 40, 0.005));
    
    // 2. Middle Layer (Soft Amber)
    lines.push(new FinanceWave(height * 0.8, 'rgba(251, 191, 36, 0.1)', 0.0008, 35, 0.008));
    
    // 3. Front Layer (Primary Gold Brand Color)
    lines.push(new FinanceWave(height * 0.9, 'rgba(245, 158, 11, 0.15)', 0.001, 25, 0.01));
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