import { useEffect, useRef, useState } from 'react';

const ScrollReveal = ({
    children,
    delay = 0,
    direction = 'up',
    distance = 24,
    duration = 680,
    className = '',
    style = {},
    threshold = 0.12,
}) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(() => {
        if (typeof window === 'undefined') return true;
        return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    });

    useEffect(() => {
        const el = ref.current;
        if (!el || visible) return;

        if (typeof IntersectionObserver === 'undefined') {
            const id = requestAnimationFrame(() => setVisible(true));
            return () => cancelAnimationFrame(id);
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisible(true);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold, rootMargin: '0px 0px -40px 0px' }
        );

        observer.observe(el);

        // Safety fallback so content is never stuck invisible on short viewports
        const fallback = setTimeout(() => setVisible(true), 1200 + delay);

        return () => {
            observer.disconnect();
            clearTimeout(fallback);
        };
    }, [delay, threshold, visible]);

    const getInitialTransform = () => {
        switch (direction) {
            case 'down':
                return `translate3d(0, -${distance}px, 0)`;
            case 'left':
                return `translate3d(${distance}px, 0, 0)`;
            case 'right':
                return `translate3d(-${distance}px, 0, 0)`;
            case 'scale':
                return 'scale(0.96)';
            case 'none':
                return 'none';
            case 'up':
            default:
                return `translate3d(0, ${distance}px, 0)`;
        }
    };

    return (
        <div
            ref={ref}
            className={className}
            style={{
                ...style,
                opacity: visible ? 1 : 0,
                transform: visible ? 'translate3d(0, 0, 0) scale(1)' : getInitialTransform(),
                transition: `opacity ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms`,
                willChange: visible ? 'auto' : 'opacity, transform',
            }}
        >
            {children}
        </div>
    );
};

export default ScrollReveal;
