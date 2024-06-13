'use client';
import React, { useState, useEffect, useRef } from 'react';

export default function RatingSection({ number, numberText, description }) {
    const [currentNumber, setCurrentNumber] = useState(0);
    const [symbol, setSymbol] = useState('');
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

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
        console.log(isFloat, "this is float")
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

    const calculation = number.includes('.') ? currentNumber.toFixed(1) + symbol : Math.floor(currentNumber) + (symbol.match(/[^\d]/) ? symbol : '');

    return (
        <div ref={sectionRef}>
            <div className='font-bold text-4xl'>
                <div className='rating'>
                    {calculation === "0" ? number : calculation}
                </div>
                <div>{numberText}</div>
            </div>
            <p className='text-xl mt-5'>{description}</p>
        </div>
    );
}