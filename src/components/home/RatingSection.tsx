'use client';
import React, { useState, useEffect } from 'react';

interface RatingSectionProps {
    number: string;
    numberText: string;
    description: string;
    sectionRef: React.RefObject<HTMLDivElement>;
}

const RatingSection: React.FC<RatingSectionProps> = ({ number, numberText, description, sectionRef }) => {
    const [currentNumber, setCurrentNumber] = useState<number>(0);
    const [symbol, setSymbol] = useState<string>('');
    const [isVisible, setIsVisible] = useState<boolean>(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    useEffect(() => {
        if (!isVisible) return;

        let start = 0;
        const lastChar = number.slice(-1);
        setSymbol(lastChar);
        const isFloat = number.includes('.');
        const end = isFloat ? parseFloat(number) : parseInt(number);
        if (start === end) return;

        const duration = 2000;
        const steps = Math.floor(duration / 30);
        const incrementValue = (end - start) / steps;

        let current = start;
        const timer = setInterval(() => {
            current += incrementValue;
            setCurrentNumber(current);
            if (current >= end) {
                clearInterval(timer);
                setCurrentNumber(end);
            }
        }, 30);

        return () => clearInterval(timer);
    }, [isVisible, number]);

    const calculation = number.includes('.')
        ? currentNumber.toFixed(1) + symbol
        : Math.floor(currentNumber) + (symbol.match(/[^\d]/) ? symbol : '');

    return (
        <div>
            <div className='font-bold xl:text-2xl lg:text-2xl text-2xl'>
                <div className='rating xl:text-4xl lg:text-4xl text-3xl'>
                    {calculation === "0" ? number : calculation}
                </div>
                <div className='lg:text-3xl md:text-2xl text-2xl'>{numberText}</div>
            </div>
            <span className='xl:text-base lg:text-base text-sm mt-5'>{description}</span>
        </div>
    );
}

export default RatingSection;
