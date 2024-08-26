import React, { ReactNode } from 'react';

interface EcardProps {
    className?: string;
    children: ReactNode;
}

const Ecard: React.FC<EcardProps> = ({ className = '', children }) => {
    return (
        <div className={`shadow-md ${className}`}>
            {children}
        </div>
    );
}

export default Ecard;