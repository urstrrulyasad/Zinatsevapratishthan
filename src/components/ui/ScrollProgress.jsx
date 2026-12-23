import { useEffect, useState } from 'react';

const ScrollProgress = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let ticking = false;
        const update = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;
            setProgress(ratio);
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                ticking = true;
                requestAnimationFrame(update);
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        update();
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div
            aria-hidden="true"
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                height: '2.5px',
                zIndex: 1200,
                pointerEvents: 'none',
                background: 'transparent',
            }}
        >
            <div
                style={{
                    height: '100%',
                    width: '100%',
                    background: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))',
                    transformOrigin: '0 50%',
                    transform: `scaleX(${progress})`,
                    transition: 'transform 80ms linear',
                }}
            />
        </div>
    );
};

export default ScrollProgress;
