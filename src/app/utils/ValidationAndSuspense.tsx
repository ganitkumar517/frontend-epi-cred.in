'use client'
import React, { Suspense, useEffect } from 'react'
import { BrowserRouter, Route, Routes, useNavigate } from 'react-router-dom'

function ValidationAndSuspense({ children, path }: { children: any, path: string }) {
    function Validate() {
        // const navigate = useNavigate();
        // useEffect(() => {
        //     if (localStorage.getItem('token')) {
        //         navigate('/dashboard')
        //     } else {
        //         navigate('/')
        //         location.reload();
        //     }
        // }, [localStorage.getItem('token')])

        return children;
    }

    return (
        <Suspense
            fallback={
                <div className="absolute top-1/2 left-1/2">
                    <div
                        className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                        role="status"
                    >
                        <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
                            Loading...
                        </span>
                    </div>
                </div>
            }
        >
            <BrowserRouter basename="/">
                <Routes>
                    <Route
                        key={path}
                        path={path}
                        element={<Validate />}
                    />
                </Routes>
            </BrowserRouter>
        </Suspense>
    );
};

export default ValidationAndSuspense;
