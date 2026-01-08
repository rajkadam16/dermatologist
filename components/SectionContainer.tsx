import React from 'react';

interface SectionContainerProps {
    children: React.ReactNode;
    className?: string;
    id?: string;
    background?: 'white' | 'gray' | 'gradient';
}

export const SectionContainer: React.FC<SectionContainerProps> = ({
    children,
    className = '',
    id,
    background = 'white',
}) => {
    const backgrounds = {
        white: 'bg-white',
        gray: 'bg-[#F7F9FC]',
        gradient: 'bg-gradient-to-b from-[#E8F4F8] to-white',
    };

    return (
        <section id={id} className={`${backgrounds[background]} ${className}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {children}
            </div>
        </section>
    );
};
