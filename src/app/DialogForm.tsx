'use client'
import dynamic from 'next/dynamic';
import { usePathname, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'
const ClaimFormDialog = dynamic(() => import("@/components/explore-more/ClaimFormDialog"));

export default function DialogForm({ children }: { children: any }) {
    const [isDialogOpen, setDialogOpen] = useState(false);
    const searchParams = useSearchParams();
    const pathName = usePathname();
    const [showOneTime, setShowOneTime] = useState(false);

    const handleFormClose = () => {
        setDialogOpen(false);
        setShowOneTime(true);
    };

    const handleButtonClicked = () => {
        setDialogOpen(true);
    };

    const isContactQueryPresent = searchParams.get("contact") === "true";

    useEffect(() => {
        const leadFormExist = localStorage.getItem("leadForm");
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
            "/admin/agent"
        ];

        const isExcludedRoute = excludedRoutes.some(route => pathName.includes(route));


        if (!leadFormExist && !isExcludedRoute && !isContactQueryPresent && !showOneTime) {
            const timer = setTimeout(() => {
                handleButtonClicked();
            }, 20000);

            return () => clearTimeout(timer);
        }
    }, [isContactQueryPresent, pathName]);

    return (
        <>
            {children}
            <ClaimFormDialog isShow={isDialogOpen} onClose={handleFormClose} prize='Explore Best Loan Offers' onClickName='Pop Up Form' leadBySource={typeof window !== "undefined" ? window.location.href : "website other pages"} />
        </>
    )
}
