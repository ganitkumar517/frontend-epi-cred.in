'use client'
import React, { useEffect, useState, useRef } from "react";
import playSvg from '../../../../public/price-spinner/PlayIcon.svg';
import tagSvg from '../../../../public/price-spinner/TagNavigator.svg';
import Image from "next/image";

interface WheelComponentProps {
    segments: string[];
    segColors: [string, string][];
    winningSegment: string;
    onFinished: (segment: string) => void;
    primaryColor?: string;
    contrastColor?: string[];
    buttonText: string;
    isOnlyOnce: boolean;
    textColor?: string[];
}

const WheelComponent: React.FC<WheelComponentProps> = ({
    segments,
    segColors,
    winningSegment,
    onFinished,
    primaryColor,
    contrastColor,
    buttonText,
    isOnlyOnce,
    textColor,
}) => {
    let currentSegment = "";
    let isStarted = false;
    const [isFinished, setFinished] = useState(false);
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [canvasContext, setCanvasContext] = useState<CanvasRenderingContext2D | null>(null);
    let timerHandle: NodeJS.Timeout | undefined = undefined;
    const timerDelay = segments.length;
    let angleCurrent = 0;
    let angleDelta = 0;
    const size = 290;
    const setTime = 300;
    let maxSpeed = Math.PI / segments.length;
    const upTime = segments.length * 30;
    const downTime = segments.length * setTime;
    let spinStart = 0;
    let frames = 0;
    const centerX = 350;
    const centerY = 350;

    useEffect(() => {
        wheelInit();
        setTimeout(() => {
            window.scrollTo(0, 1);
        }, 0);
    }, []);

    const wheelInit = () => {
        initCanvas();
    };

    const initCanvas = () => {
        let canvas = canvasRef.current;
        if (!canvas) return;

        if (navigator.appVersion.indexOf("MSIE") !== -1) {
            canvas = document.createElement("canvas");
            canvas.setAttribute("width", String(1000));
            canvas.setAttribute("height", String(600));
            canvas.setAttribute("id", "canvas");
            document.getElementById("wheel")?.appendChild(canvas);
        }

        const context = canvas.getContext("2d");
        setCanvasContext(context);

        if (context) {
            wheelDraw(context);
        }
    };

    const spin = () => {
        if (isStarted && isOnlyOnce) return;

        isStarted = true;
        if (timerHandle === undefined) {
            spinStart = new Date().getTime();
            maxSpeed = Math.PI / segments.length;
            frames = 0;
            timerHandle = setInterval(onTimerTick, timerDelay);
        }
    };

    const onTimerTick = () => {
        frames++;
        draw();
        const duration = new Date().getTime() - spinStart;
        let progress = 0;
        let finished = false;
        if (duration < upTime) {
            progress = duration / upTime;
            angleDelta = maxSpeed * Math.sin((progress * Math.PI) / 2);
        } else {
            if (winningSegment) {
                if (currentSegment === winningSegment && frames > segments.length) {
                    progress = duration / upTime;
                    angleDelta =
                        maxSpeed * Math.sin((progress * Math.PI) / 2 + Math.PI / 2);
                    progress = 1;
                } else {
                    progress = duration / downTime;
                    angleDelta =
                        maxSpeed * Math.sin((progress * Math.PI) / 2 + Math.PI / 2);
                }
            } else {
                progress = duration / downTime;
                angleDelta =
                    maxSpeed * Math.sin((progress * Math.PI) / 2 + Math.PI / 2);
            }
            if (progress >= 1) finished = true;
        }
        angleCurrent += angleDelta;
        while (angleCurrent >= Math.PI * 2) angleCurrent -= Math.PI * 2;
        if (finished) {
            setFinished(true);
            onFinished(currentSegment);
            clearInterval(timerHandle);
            timerHandle = undefined;
            angleDelta = 0;
            setTimeout(() => {
                isStarted = false; // Reset isStarted after a short delay
            }, setTime);
        }
    };

    const wheelDraw = (ctx: CanvasRenderingContext2D) => {
        clear(ctx);
        drawWheel(ctx);
        drawNeedle(ctx);
    };

    const draw = () => {
        const ctx = canvasContext;
        if (!ctx) return;

        clear(ctx);
        drawWheel(ctx);
        drawNeedle(ctx);
    };

    const drawSegment = (ctx: CanvasRenderingContext2D, key: number, lastAngle: number, angle: number) => {
        const value = segments[key];
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, size, lastAngle, angle, false);
        ctx.lineTo(centerX, centerY);
        ctx.closePath();

        const gradient = ctx.createLinearGradient(centerX - size, centerY, centerX + size, centerY);
        gradient.addColorStop(0, segColors[key][0]);
        gradient.addColorStop(1, segColors[key][1]);

        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.stroke();
        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate((lastAngle + angle) / 2);
        ctx.fillStyle = segColors[key][0] === '#FFFFFF' ? 'black' : "white";
        ctx.font = "bold 16px 'Sarabun', sans-serif"; // Ensure Sarabun is used with a fallback
        ctx.fillText(value.substr(0, 25), size / 2 + 20, 0);
        ctx.restore();
    };

    const drawWheel = (ctx: CanvasRenderingContext2D) => {
        let lastAngle = angleCurrent;
        const len = segments.length;
        const PI2 = Math.PI * 2;
        ctx.lineWidth = 1;
        ctx.strokeStyle = primaryColor || "black";
        ctx.textBaseline = "middle";
        ctx.textAlign = "center";
        ctx.font = "1em proxima-nova";
        for (let i = 1; i <= len; i++) {
            const angle = PI2 * (i / len) + angleCurrent;
            drawSegment(ctx, i - 1, lastAngle, angle);
            lastAngle = angle;
        }

        ctx.beginPath();
        ctx.arc(centerX, centerY, 40, 0, PI2, false);
        ctx.closePath();
        ctx.fillStyle = "#4459CC";
        ctx.strokeStyle = "white";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(centerX, centerY, size, 0, PI2, false);
        ctx.closePath();
        ctx.lineWidth = 10;
        ctx.strokeStyle = "#FDC350";
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(centerX, centerY, size + 15, 0, PI2, false);
        ctx.closePath();
        ctx.lineWidth = 20;
        ctx.strokeStyle = "#1028A4";
        ctx.stroke();
    };

    const drawNeedle = (ctx: CanvasRenderingContext2D) => {
        const change = angleCurrent + Math.PI / 2;
        let i = segments.length - Math.floor((change / (Math.PI * 2)) * segments.length) - 1;
        if (i < 0) i = i + segments.length;
        currentSegment = segments[i];
    };

    const clear = (ctx: CanvasRenderingContext2D) => {
        ctx.clearRect(0, 0, 1000, 500);
    };

    return (
        <div style={{ position: 'relative', transform: 'rotate(-1.5deg)' }}>
            <Image
                src={tagSvg}
                alt="Tag"
                style={{
                    position: 'absolute',
                    right: "32.5%",
                    top: 43,
                    transform: 'translateY(-50%)'
                }}
                priority
            />
            <Image
                src={playSvg}
                alt="Tag"
                style={{
                    position: 'absolute',
                    left: '46%',
                    top: '50.5%',
                    transform: 'translateY(-50%)'
                }}
                className="cursor-pointer"
                onClick={spin}
                priority
            />
            <canvas
                ref={canvasRef}
                id="canvas"
                width="700"
                height="700"
            />
        </div>
    );
};

export default WheelComponent;
