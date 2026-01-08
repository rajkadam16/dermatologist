import React from 'react';

interface ServiceCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => {
    return (
        <div className="group glass-card rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover-glow">
            <div className="mb-4 text-[#4A90E2] transform group-hover:scale-110 transition-transform duration-300">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-[#2D3748] mb-3">{title}</h3>
            <p className="text-[#4A5568] leading-relaxed">{description}</p>
        </div>
    );
};
