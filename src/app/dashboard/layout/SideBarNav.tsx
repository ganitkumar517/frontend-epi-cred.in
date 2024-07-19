'use client'
import React, { useState } from 'react'
import { sideBarRoute } from './sidebarRoute';

export default function SideBarNav() {
    const [userRole, setUserRole] = useState('User');
    return (
        <div>
            <div className="space-y-1 mt-10">
                {sideBarRoute
                    .filter(({ roles }) => roles.includes(userRole))
                    .map((route, idx) => (
                        <button
                            key={idx}
                            onClick={() => {
                                window.location.href = route.path;
                            }}
                        >
                            {route.name}
                        </button>
                    ))}
            </div>
        </div>
    )
}
