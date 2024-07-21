'use client'
import * as React from 'react';
import { Gauge, gaugeClasses } from '@mui/x-charts/Gauge';

const settings = {
    width: 200,
    height: 200,
    value: 60,
};

export default function ArcDesign() {
    return (
        <div style={{ position: 'relative', width: 200, height: 200 }}>
            <svg width="0" height="0" style={{ position: 'absolute' }}>
                <defs>
                    <linearGradient id="valueArcGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#943DAB" />
                        <stop offset="100%" stopColor="#4479CE" />
                    </linearGradient>
                </defs>
            </svg>
            <Gauge
                {...settings}
                cornerRadius="50%"
                sx={(theme) => ({
                    [`& .${gaugeClasses.valueText}`]: {
                        fontSize: 40,
                    },
                    [`& .${gaugeClasses.valueArc}`]: {
                        fill: 'url(#valueArcGradient)',
                    },
                    [`& .${gaugeClasses.referenceArc}`]: {
                        fill: theme.palette.text.disabled,
                    },
                })}
            />
        </div>
    );
}
