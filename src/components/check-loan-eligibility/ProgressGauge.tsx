'use client'
import * as React from 'react';
import { Gauge, gaugeClasses } from '@mui/x-charts/Gauge';

const segments = [
    { start: 0, end: 21, gradientId: 'redGradient', colors: ['#E86654', '#82392F'] },
    { start: 21, end: 44, gradientId: 'orangeGradient', colors: ['#F3C44C', '#8D722C'] },
    { start: 43, end: 66, gradientId: 'blueGradient', colors: ['#4479CE', '#223D68'] },
    { start: 66, end: 100, gradientId: 'greenGradient', colors: ['#61E35F', '#357D34'] },
];

export default function ArcDesign({ value = 100 }: { value: number }) {
    const [currentValue, setCurrentValue] = React.useState(0);

    const settings = {
        width: 190,
        height: 190,
        value: currentValue,
        // minValue: 0,
        // maxValue: 100,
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
    }, [value]);

    const circumference = 2 * Math.PI * 98;
    const progress = settings.value / 100;

    // Generate a unique ID for the gradient
    const gradientId = React.useId();

    return (
        <div style={{ position: 'relative', width: 190, height: 190 }}>
            <svg width="190" height="190" style={{ position: 'absolute', top: 0, left: 0 }}>
                <defs>
                    <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#943DAB" />
                        <stop offset="100%" stopColor="#4479CE" />
                    </linearGradient>
                    {segments.map((segment) => (
                        <linearGradient
                            key={segment.gradientId}
                            id={segment.gradientId}
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="0%"
                        >
                            <stop offset="0%" stopColor={segment.colors[0]} />
                            <stop offset="100%" stopColor={segment.colors[1]} />
                        </linearGradient>
                    ))}
                </defs>
                {segments.map((segment, index) => {
                    const segmentLength = ((segment.end - segment.start) / 100) * circumference;
                    const segmentProgress = Math.min(
                        Math.max(progress * 100 - segment.start, 0),
                        segment.end - segment.start
                    ) / 100 * circumference;
                    return (
                        <circle
                            key={index}
                            cx="95"
                            cy="95"
                            r="85"
                            stroke={`url(#${segment.gradientId})`}
                            strokeWidth="18"
                            fill="none"
                            strokeDasharray={`${segmentProgress} ${circumference - segmentProgress}`}
                            strokeDashoffset={-circumference * (segment.start / 100)}
                            transform="rotate(-90 95 95)"
                        />
                    );
                })}
            </svg>
            <Gauge
                aria-label={`Progress is ${currentValue}%`}
                {...settings}
                className='gauge'
                text={({ value }) => `${currentValue / 10}\nout of 10`}
                sx={(theme) => ({
                    [`& .${gaugeClasses.valueText}`]: {
                        fontSize: 40,
                    },
                    [`& .${gaugeClasses.valueText} text`]: {
                        fill: "#ffffff",
                        fontWeight: "700",
                        fontSize: '28px',
                        lineHeight: '2'
                    },
                    [`& .${gaugeClasses.valueArc}`]: {
                        fill: "transparent",
                    },
                    [`& .${gaugeClasses.referenceArc}`]: {
                        fill: "transparent"
                    },
                    [`& .MuiGauge-valueText`]: {
                        '& text tspan:first-of-type': {
                            fontWeight: 'bold',

                        },
                        '& text tspan:last-of-type': {
                            fontWeight: '400',
                            fontSize: '20px',
                            marginTop: '6px'
                        },
                        '& text tspan': {
                            dy: '6px',
                        },
                    }
                })}
            />
        </div>
    );
}