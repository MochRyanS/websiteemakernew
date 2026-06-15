import React from 'react';
import { useInView } from '../../hooks/useInView';

type AnimationType = 'fadeUp' | 'fadeIn' | 'scaleIn' | 'slideLeft' | 'slideRight';

interface MotionDivProps {
    children: React.ReactNode;
    animation?: AnimationType;
    delay?: number;
    duration?: number;
    className?: string;
}

export const MotionDiv = React.memo(function MotionDiv({
    children,
    animation = 'fadeUp',
    delay = 0,
    duration = 0.6,
    className = '',
}: MotionDivProps) {
    const { ref, isInView } = useInView({ threshold: 0.05, triggerOnce: true });

    return (
        <div
            ref={ref}
            className={`motion motion-${animation} ${isInView ? 'motion-visible' : ''} ${className}`}
            style={{ transitionDelay: `${delay}ms`, transitionDuration: `${duration}s` }}
        >
            {children}
        </div>
    );
});