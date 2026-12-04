"use strict";
function RainbowParticles() {
    const canvasRef = useRef(null);
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas)
            return;
        const ctx = canvas.getContext('2d');
        if (!ctx)
            return;
        const colors = [
            'rgba(255, 77, 109, 0.85)',
            'rgba(255, 190, 11, 0.85)',
            'rgba(56, 176, 0, 0.85)',
            'rgba(0, 187, 249, 0.85)',
            'rgba(155, 93, 229, 0.85)',
        ];
        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);
        const handleResize = () => {
            if (!canvas)
                return;
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };
        const particles = Array.from({ length: 55 }, (_, i) => ({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: i % 5 === 0 ? Math.random() * 2.2 + 1.4 : Math.random() * 1.4 + 0.6,
            speedY: Math.random() * 0.8 + 0.35,
            driftX: (Math.random() - 0.5) * 0.45,
            color: colors[i % colors.length],
            isStar: i % 7 === 0,
        }));
        let animId;
        const render = () => {
            ctx.clearRect(0, 0, width, height);
            for (const p of particles) {
                p.y += p.speedY;
                p.x += p.driftX;
                if (p.y > height + 10) {
                    p.y = -10;
                    p.x = Math.random() * width;
                }
                if (p.x > width + 10)
                    p.x = -10;
                if (p.x < -10)
                    p.x = width + 10;
                ctx.save();
                ctx.fillStyle = p.color;
                ctx.shadowColor = p.color;
                ctx.shadowBlur = p.isStar ? 10 : 5;
                if (p.isStar) {
                    ctx.translate(p.x, p.y);
                    ctx.beginPath();
                    for (let s = 0; s < 5; s++) {
                        const outerAngle = (s * Math.PI * 2) / 5 - Math.PI / 2;
                        const innerAngle = outerAngle + Math.PI / 5;
                        ctx.lineTo(Math.cos(outerAngle) * p.radius * 2.1, Math.sin(outerAngle) * p.radius * 2.1);
                        ctx.lineTo(Math.cos(innerAngle) * p.radius * 0.9, Math.sin(innerAngle) * p.radius * 0.9);
                    }
                    ctx.closePath();
                    ctx.fill();
                }
                else {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                    ctx.fill();
                }
                ctx.restore();
            }
            animId = requestAnimationFrame(render);
        };
        render();
        window.addEventListener('resize', handleResize);
        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', handleResize);
        };
    }, []);
    return (React.createElement("canvas", { ref: canvasRef, "aria-hidden": "true", className: "pointer-events-none fixed inset-0 z-20 h-full w-full" }));
}
