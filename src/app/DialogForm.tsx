'use client'
import EducationLoanDialog from '@/components/common/forms/counselling/EducationLoanDialog';
import { usePathname } from 'next/navigation';
import React, { useEffect, useState, useRef } from 'react'

export default function DialogForm({ children }: { children: any }) {
    const [isDialogOpen, setDialogOpen] = useState(false);
    const pathName = usePathname();
    const [hasFormHash, setHasFormHash] = useState(false);
    const reopenTimerRef = useRef<NodeJS.Timeout | null>(null);

    // ⏳ 2 min reopen logic
    const startReopenTimer = () => {
        if (reopenTimerRef.current) clearTimeout(reopenTimerRef.current);

        reopenTimerRef.current = setTimeout(() => {
            const status = localStorage.getItem("leadFormStatus");
            if (status === "closed" || status === "pending") {
                setDialogOpen(true);
            }
        }, 5000);
    };

    // ❌ when popup closed
    const handleFormClose = (formSubmitted: boolean) => {
        setDialogOpen(false);
        if (formSubmitted) {
            localStorage.setItem("leadFormStatus", "submitted"); // never reopen
        } else {
            localStorage.setItem("leadFormStatus", "closed"); // reopen in 2 mins
            startReopenTimer();
        }
    };

    // hash check
    useEffect(() => {
        const checkHash = () => {
            if (typeof window !== "undefined") {
                setHasFormHash(window.location.hash === "#form");
            }
        };
        checkHash();
        window.addEventListener("hashchange", checkHash);
        return () => window.removeEventListener("hashchange", checkHash);
    }, []);

    // initial 20s popup (only if no previous action)
    useEffect(() => {
        const status = localStorage.getItem("leadFormStatus");
        const excludedRoutes = [
            "/auth", "/verify", "/dashboard", "/profile",
            "/success", "/education-loan-eligibility-checker",
            "/dont-do-this", "abroad-study-loan", "/admin/leads",
            "/admin", "/admin/agent", "/skill-loans"
        ];

        const isExcludedRoute = excludedRoutes.some(route => pathName.includes(route));

        if (!status && !isExcludedRoute && !hasFormHash) {
            const timer = setTimeout(() => {
                setDialogOpen(true);
            }, 20000);

            return () => clearTimeout(timer);
        }
    }, [pathName, hasFormHash]);

    return (
        <>
            {children}
            <EducationLoanDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                startReopenTimer={startReopenTimer}
            />
        </>
    )
}
