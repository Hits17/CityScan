'use client';

import { useEffect, useRef, useState, useImperativeHandle, forwardRef } from 'react';
import { useAppContext } from '@/lib/AppContext';
import styles from './CityCanvas.module.css';

interface Building {
    x: number;
    y: number;
    width: number;
    height: number;
    color: string;
    type: 'residential' | 'commercial' | 'industrial';
}

export type AnalysisMode = 'default' | 'solar' | 'wind';

export interface CityCanvasHandle {
    setMode: (mode: AnalysisMode) => void;
    exportPNG: () => void;
}

const CityCanvas = forwardRef<CityCanvasHandle>((_, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [mode, setMode] = useState<AnalysisMode>('default');
    const { settings } = useAppContext();

    useImperativeHandle(ref, () => ({
        setMode: (m: AnalysisMode) => setMode(m),
        exportPNG: () => {
            const canvas = canvasRef.current;
            if (!canvas) return;
            const dataUrl = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.href = dataUrl;
            link.download = `cityscan_${mode}_${Date.now()}.png`;
            link.click();
        },
    }));

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const resizeCanvas = () => {
            canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
            canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        const buildings: Building[] = [
            { x: 0, y: 0, width: 60, height: 180, color: '#a78bfa', type: 'commercial' },
            { x: 80, y: 20, width: 50, height: 120, color: '#38bdf8', type: 'residential' },
            { x: -70, y: -30, width: 70, height: 90, color: '#f472b6', type: 'commercial' },
            { x: 40, y: -80, width: 90, height: 60, color: '#2dd4bf', type: 'industrial' },
            { x: 150, y: 80, width: 40, height: 50, color: '#94a3b8', type: 'residential' },
            { x: -120, y: 60, width: 45, height: 75, color: '#94a3b8', type: 'residential' },
            { x: -40, y: 120, width: 100, height: 40, color: '#fbbf24', type: 'commercial' },
        ];

        let animationFrameId: number;
        let rotation = 45 * (Math.PI / 180);
        let time = 0;

        const particles: { x: number, y: number, vx: number, vy: number }[] = [];
        for (let i = 0; i < 30; i++) {
            particles.push({
                x: (Math.random() - 0.5) * 600,
                y: (Math.random() - 0.5) * 600,
                vx: (Math.random() - 0.5) * 1.5,
                vy: (Math.random() - 0.5) * 1.5
            });
        }

        const render = () => {
            if (!canvas || !ctx) return;
            time += 0.01;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const cx = canvas.width / 2;
            const cy = canvas.height / 2;

            const iso = (x: number, y: number, z: number) => {
                const isoX = (x - y) * Math.cos(rotation);
                const isoY = (x + y) * Math.sin(rotation) * 0.5 - z;
                return { x: cx + isoX, y: cy + isoY };
            };

            // Draw Grid (conditionally based on settings.showGrid)
            if (settings.showGrid) {
                ctx.strokeStyle = mode === 'solar' ? 'rgba(251, 191, 36, 0.1)' : 'rgba(255, 255, 255, 0.05)';
                ctx.lineWidth = 1;
                const gridSize = 40;
                const gridCount = 15;

                for (let i = -gridCount; i <= gridCount; i++) {
                    const p1 = iso(i * gridSize, -gridCount * gridSize, 0);
                    const p2 = iso(i * gridSize, gridCount * gridSize, 0);
                    ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
                    const p3 = iso(-gridCount * gridSize, i * gridSize, 0);
                    const p4 = iso(gridCount * gridSize, i * gridSize, 0);
                    ctx.beginPath(); ctx.moveTo(p3.x, p3.y); ctx.lineTo(p4.x, p4.y); ctx.stroke();
                }
            }

            // Wind Mode: Turbulence Lines
            if (mode === 'wind') {
                ctx.strokeStyle = 'rgba(56, 189, 248, 0.3)';
                ctx.lineWidth = 1;
                for (let i = 0; i < 5; i++) {
                    ctx.beginPath();
                    let start = iso(-300, -200 + i * 100, 10);
                    ctx.moveTo(start.x, start.y);
                    for (let j = 0; j < 20; j++) {
                        let px = -300 + j * 30;
                        let py = -200 + i * 100 + Math.sin(time + j * 0.5) * 20;
                        let p = iso(px, py, 10);
                        ctx.lineTo(p.x, p.y);
                    }
                    ctx.stroke();
                }
            }

            // Traffic
            ctx.fillStyle = mode === 'solar' ? '#f59e0b' : '#fbbf24';
            particles.forEach(p => {
                p.x += p.vx; p.y += p.vy;
                if (Math.abs(p.x) > 500) p.x *= -1;
                if (Math.abs(p.y) > 500) p.y *= -1;
                const pos = iso(p.x, p.y, 0);
                ctx.beginPath(); ctx.arc(pos.x, pos.y, 2, 0, Math.PI * 2); ctx.fill();
            });

            // Sort buildings back-to-front for proper layering
            const sortedBuildings = [...buildings].sort((a, b) => (a.x + a.y) - (b.x + b.y));

            sortedBuildings.forEach(b => {
                let h = b.height;
                let baseColor = b.color;

                // Solar mode: heatmap effect
                if (mode === 'solar') {
                    const heat = Math.sin(time + (b.x + b.y) * 0.01) * 0.5 + 0.5;
                    baseColor = `rgba(${251}, ${191}, ${36}, ${0.5 + heat * 0.5})`;
                }

                const bPts = [iso(b.x, b.y, 0), iso(b.x + b.width, b.y, 0), iso(b.x + b.width, b.y + b.width, 0), iso(b.x, b.y + b.width, 0)];
                const tPts = [iso(b.x, b.y, h), iso(b.x + b.width, b.y, h), iso(b.x + b.width, b.y + b.width, h), iso(b.x, b.y + b.width, h)];

                // Sides
                ctx.fillStyle = mode === 'solar' ? `rgba(245, 158, 11, 0.3)` : `rgba(255, 255, 255, 0.1)`;
                ctx.strokeStyle = baseColor;
                ctx.lineWidth = 1;

                // Left Face
                ctx.beginPath();
                ctx.moveTo(bPts[0].x, bPts[0].y); ctx.lineTo(bPts[3].x, bPts[3].y); ctx.lineTo(tPts[3].x, tPts[3].y); ctx.lineTo(tPts[0].x, tPts[0].y);
                ctx.closePath(); ctx.fill(); ctx.stroke();

                // Right Face
                ctx.beginPath();
                ctx.moveTo(bPts[3].x, bPts[3].y); ctx.lineTo(bPts[2].x, bPts[2].y); ctx.lineTo(tPts[2].x, tPts[2].y); ctx.lineTo(tPts[3].x, tPts[3].y);
                ctx.closePath(); ctx.fill(); ctx.stroke();

                // Roof
                ctx.fillStyle = baseColor;
                ctx.beginPath();
                ctx.moveTo(tPts[0].x, tPts[0].y); ctx.lineTo(tPts[1].x, tPts[1].y); ctx.lineTo(tPts[2].x, tPts[2].y); ctx.lineTo(tPts[3].x, tPts[3].y);
                ctx.closePath(); ctx.fill(); ctx.stroke();
            });

            rotation += 0.001 * (settings.animationSpeed || 1);
            animationFrameId = requestAnimationFrame(render);
        };

        render();
        return () => {
            window.removeEventListener('resize', resizeCanvas);
            cancelAnimationFrame(animationFrameId);
        };
    }, [mode]);

    return <canvas ref={canvasRef} className={styles.canvas} />;
});

CityCanvas.displayName = 'CityCanvas';
export default CityCanvas;
