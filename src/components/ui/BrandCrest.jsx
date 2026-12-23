const BrandCrest = ({ size = 46, variant = 'dark', className = '' }) => {
    const navy = variant === 'light' ? '#e2e8f0' : '#263b52';
    const navyDeep = variant === 'light' ? '#cbd5e1' : '#1b2b3d';
    const gold = variant === 'light' ? '#e6c675' : '#9c7a35';
    const goldLight = variant === 'light' ? '#f5e1a4' : '#c6a253';

    return (
        <svg
            width={size}
            height={size}
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={className}
            style={{ flexShrink: 0, display: 'block' }}
        >
            {/* Graduation cap (Education) */}
            <path d="M32 6L12 15.5L32 25L52 15.5L32 6Z" fill={goldLight} />
            <path d="M32 6L12 15.5L32 25V6Z" fill={gold} />
            <path d="M21 20.5V27.5C21 29.8 25.9 32 32 32C38.1 32 43 29.8 43 27.5V20.5L32 25.8L21 20.5Z" fill={gold} opacity="0.92" />
            <path d="M49 17V26" stroke={gold} strokeWidth="2" strokeLinecap="round" />
            <circle cx="49" cy="27.5" r="2" fill={goldLight} />

            {/* Left medical cross / care symbol */}
            <path d="M16.5 29V41M13 33.5H20" stroke={gold} strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="16.5" cy="28" r="1.6" fill={goldLight} />

            {/* Right botanical leaf / wellness symbol */}
            <path d="M47 41V30" stroke={gold} strokeWidth="1.9" strokeLinecap="round" />
            <path d="M47 34C49.8 32.5 52 30 52 27.5C49.4 27.8 47.4 30 47 34Z" fill={goldLight} />
            <path d="M47 37C44.2 35.5 42.2 33.2 42 30.8C44.6 31 46.5 33.2 47 37Z" fill={gold} />

            {/* Center heart emblem (Compassion) */}
            <path
                d="M32 46.5C32 46.5 23.5 41.2 23.5 36.2C23.5 33.8 25.4 32 27.6 32C29.4 32 31 33 32 34.4C33 33 34.6 32 36.4 32C38.6 32 40.5 33.8 40.5 36.2C40.5 41.2 32 46.5 32 46.5Z"
                fill={navy}
            />

            {/* Cupped supportive hands (Seva) */}
            <path
                d="M9 36C10.5 44.5 16.5 52 28.5 55.8C23.5 52 17.8 46.5 15.2 40.5C13.8 37.3 11.4 35.8 9 36Z"
                fill={navyDeep}
            />
            <path
                d="M55 36C53.5 44.5 47.5 52 35.5 55.8C40.5 52 46.2 46.5 48.8 40.5C50.2 37.3 52.6 35.8 55 36Z"
                fill={navyDeep}
            />
            <path
                d="M14 49C18.2 54.4 24.8 57.5 32 58C39.2 57.5 45.8 54.4 50 49C44.5 52.4 38.4 53.6 32 53.8C25.6 53.6 19.5 52.4 14 49Z"
                fill={navy}
            />
        </svg>
    );
};

export default BrandCrest;
