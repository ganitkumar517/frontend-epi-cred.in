'use client'
import EducationLoanDialog from '@/components/common/forms/counselling/EducationLoanDialog';
import { usePathname, useRouter } from 'next/navigation';
import React, { useEffect, useState, useRef } from 'react'

export default function DialogForm({ children }: { children: any }) {
    const [isDialogOpen, setDialogOpen] = useState(false);
    const pathName = usePathname();
    const [hasFormHash, setHasFormHash] = useState(false);
    const reopenTimerRef = useRef<NodeJS.Timeout | null>(null);
    const [showOneTime, setShowOneTime] = useState(false);
    const router = useRouter();
    // ⏳ 2 min reopen logic
    const startReopenTimer = () => {
        if (reopenTimerRef.current) clearTimeout(reopenTimerRef.current);
        reopenTimerRef.current = setTimeout(() => {
            setDialogOpen(true);
            localStorage.removeItem("leadFormStatus")
        }, 2 * 60 * 1000); // 2 minutes
    };

    const handleApplyForm = (formSubmitted: boolean) => {
        localStorage.setItem("leadFormStatus", "submitted");
        setDialogOpen(false);
        startReopenTimer();
        router.push("/education-loan#form");
        setTimeout(() => {
            router.push("/education-loan#form");
        }, 500);

    };

    const handleFormClose = (formSubmitted: boolean) => {
        setDialogOpen(false);
        startReopenTimer();
    };

    useEffect(() => {
        const leadFormExist = typeof window !== "undefined" ? localStorage.getItem("leadForm") : null;
        const applyButtonClicked = typeof window !== "undefined" ? localStorage.getItem("leadFormStatus") : null;
        if (applyButtonClicked && !leadFormExist) {
            startReopenTimer();
        }
        if (leadFormExist) {
            localStorage.removeItem("leadFormStatus")
        }
    }, [])

    useEffect(() => {
        const leadFormExist = typeof window !== "undefined" ? localStorage.getItem("leadForm") : null;
        const applyButtonClicked = typeof window !== "undefined" ? localStorage.getItem("leadFormStatus") : null;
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

        if (!leadFormExist && !isExcludedRoute && !showOneTime && !hasFormHash && !applyButtonClicked) {
            const timer = setTimeout(() => {
                setDialogOpen(true);
                setShowOneTime(true)
            }, 20000);

            return () => clearTimeout(timer);
        }
    }, [pathName, hasFormHash, showOneTime]);

    return (
        <>
            {children}
            <EducationLoanDialog
                isShow={isDialogOpen}
                onClose={handleFormClose}
                startReopenTimer={handleApplyForm}
            />
        </>
    )
}
