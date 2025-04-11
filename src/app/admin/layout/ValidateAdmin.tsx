'use client'
import React, { useState, useEffect } from 'react';
import LogIn from '../layout/LogIn';

interface ValidationAdminProps {
    children: React.ReactNode;
}

export default function ValidationAdmin({ children }: ValidationAdminProps) {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const storedLoginStatus = localStorage.getItem('isAdminLoggedIn');
        if (storedLoginStatus === 'false' || !storedLoginStatus) {
            setIsLoggedIn(false);
        } else {
            setIsLoggedIn(true);
        }
    }, []);

    return (
        <div>
            {!isLoggedIn ? (
                <LogIn />
            ) : (
                children
            )}
        </div>
    );
}
