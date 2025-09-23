'use client'
import CounsellingDialog from '@/components/common/forms/counselling/CounsellingDialog';
import EducationLoanDialog from '@/components/common/forms/counselling/EducationLoanDialog';
import { usePathname, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'

export default function DialogForm({ children }: { children: any }) {
    const [isDialogOpen, setDialogOpen] = useState(false);
    const searchParams = useSearchParams();
    const pathName = usePathname();
    const [showOneTime, setShowOneTime] = useState(false);
    const [hasFormHash, setHasFormHash] = useState(false);

    const handleFormClose = () => {
        setDialogOpen(false);
        setShowOneTime(true);
    };

    const handleButtonClicked = () => {
        setDialogOpen(true);
    };


    // Check hash in Next.js (client-side only)
    useEffect(() => {
        // Handler to update hash state
        const checkHash = () => {
            if (typeof window !== "undefined") {
                setHasFormHash(window.location.hash === "#form");
            }
        };

        checkHash(); // Initial check

        window.addEventListener("hashchange", checkHash);

        return () => {
            window.removeEventListener("hashchange", checkHash);
        };
    }, []);

    useEffect(() => {
        const leadFormExist = typeof window !== "undefined" ? localStorage.getItem("leadForm") : null;
        const excludedRoutes = [
            "/auth",
            "/verify",
            "/dashboard",
            "/profile",
            "/success",
            "/education-loan-eligibility-checker",
            "/dont-do-this",
            "abroad-study-loan",
            "/admin/leads",
            "/admin",
            "/admin/agent",
            "/skill-loans"
        ];

        const isExcludedRoute = excludedRoutes.some(route => pathName.includes(route));

        if (!leadFormExist && !isExcludedRoute && !showOneTime && !hasFormHash) {
            const timer = setTimeout(() => {
                handleButtonClicked();
            }, 20000);

            return () => clearTimeout(timer);
        }
    }, [pathName, hasFormHash, showOneTime]);
    return (
        <>
            {children}
            <EducationLoanDialog isShow={isDialogOpen} onClose={handleFormClose} />
            {/* <CounsellingDialog isShow={isDialogOpen} onClose={handleFormClose} prize='Explore Best Loan Offers' onClickName='Pop Up Form' /> */}
        </>
    )
}
