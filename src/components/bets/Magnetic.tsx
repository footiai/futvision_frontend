'use client';

import React, { useState, useRef, ReactNode } from 'react';

interface MagneticProps {
    children: ReactNode;
}

const Magnetic: React.FC<MagneticProps> = ({ children }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
        if (ref.current) {
            const { clientX, clientY } = e;
            const { height, width, left, top } = ref.current.getBoundingClientRect();
            const middleX = clientX - (left + width / 2);
            const middleY = clientY - (top + height / 2);
            setPosition({ x: middleX * 0.1, y: middleY * 0.1 });
        }
    };

    const reset = () => {
        setPosition({ x: 0, y: 0 });
    };

    const { x, y } = position;

    return (
        <div
            ref={ref}
            onMouseMove={handleMouse}
            onMouseLeave={reset}
            style={{
                position: 'relative',
                transition: 'transform 0.1s linear',
                transform: `translate(${x}px, ${y}px)`,
            }}
        >
            {children}
        </div>
    );
};

export default Magnetic;