import React from 'react'
 
export default function BackGroundGrid() {
    const gridStyle: React.CSSProperties = {
        backgroundImage: 'linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(180deg, rgba(0,0,0,0.1) 1px, transparent 1px)',
        backgroundSize: '65px 65px', // Adjust the size of the grid
        height: '100%', // Full height
        width: '100%', // Full width
        // animation: 'gridAnimation 10s linear infinite', // Added animation
        position: 'relative',
        opacity: '0.5' // Changed opacity from '0' to '1'
    };
 
    return (
        <div style={gridStyle}>
            <style>
                {`
                    @keyframes gridAnimation {
                        0% {
                            background-position: 0 0; /* Start position */
                        }
                        100% {
                            background-position: 65px 65px; /* End position */
                        }
                    }
                `}
            </style>
        </div>
    )
}
 