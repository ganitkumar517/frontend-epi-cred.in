'use client'
import * as React from 'react';
import { Gauge, gaugeClasses } from '@mui/x-charts/Gauge';



const segments = [
    { start: 0, end: 20, color: '#FF0000' }, // 0-20% Red
    { start: 21, end: 40, color: '#DA00FF' }, // 20-40% Orange
    { start: 41, end: 60, color: '#00FF00' }, // 40-60% Yellow
    { start: 61, end: 80, color: '#FFFF00' }, // 60-80% Green
    { start: 81, end: 99, color: '#0000FF' }, // 80-100% Blue
];

export default function ArcDesign({ value = 100 }: { value: number }) {
    const [currentValue, setCurrentValue] = React.useState(0);

    const settings = {
        width: 200,
        height: 200,
        value: currentValue,
        minValue: 0,
        maxValue: 100,
    };
    React.useEffect(() => {
        let startValue = 0;
        const endValue = value;
        const duration = 3000;
        const increment = endValue / (duration / 10);

        const timer = setInterval(() => {
            startValue += increment;
            if (startValue >= endValue) {
                startValue = endValue;
                clearInterval(timer);
            }
            setCurrentValue(Math.round(startValue));
        }, 10);

        return () => clearInterval(timer);
    }, []);

    const circumference = 2 * Math.PI * 98;
    const progress = settings.value / settings.maxValue;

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
            <svg
                width="200"
                height="200"
                style={{ position: 'absolute', top: 0, left: 0 }}
            >
                {segments.map((segment, index) => {
                    const segmentLength = (segment.end - segment.start) / 100 * circumference;
                    const segmentProgress = Math.min(Math.max(progress * 100 - segment.start, 0), segment.end - segment.start) / 100 * circumference;
                    return (
                        <circle
                            key={index}
                            cx="100"
                            cy="100"
                            r="98"
                            stroke={segment.color}
                            strokeWidth="4"
                            fill="none"
                            strokeDasharray={`${segmentProgress} ${circumference - segmentProgress}`}
                            strokeDashoffset={-circumference * (segment.start / 100)}
                            transform="rotate(-90 100 100)"
                        />
                    );
                })}
            </svg>
            <Gauge
                {...settings}
                // cornerRadius="50%"
                className='gauge'
                text={
                    ({ value }) => `${currentValue}%`
                }
                sx={(theme) => ({
                    [`& .${gaugeClasses.valueText}`]: {
                        fontSize: 40,
                    },
                    [`& .${gaugeClasses.valueText} text`]: {
                        fill: "#02347D",
                        fontWeight: "700",
                    },
                    [`& .${gaugeClasses.valueArc}`]: {
                        fill: 'url(#valueArcGradient)',
                    },
                    [`& .${gaugeClasses.referenceArc}`]: {
                        // fill: theme.palette.text.disabled,
                        fill: "#ffffff"
                    },
                })}

            />
        </div>
    );
}
