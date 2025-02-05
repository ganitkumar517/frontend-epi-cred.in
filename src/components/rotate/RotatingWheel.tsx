"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const RotatingWheel: React.FC = () => {
  const wheelRef = useRef<HTMLDivElement>(null);
  const imagesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    if (!wheelRef.current || imagesRef.current.length === 0) return;

    const wheel = wheelRef.current;
    const images = imagesRef.current;
    const radius = wheel.offsetWidth / 4; // Controls circle size
    const total = images.length;
    const slice = (2 * Math.PI) / total; // Full-circle layout

    // Position images in a full circle
    images.forEach((item, i) => {
      const angle = slice * i; // Spread in full circle
      const x = radius * Math.cos(angle);
      const y = radius * Math.sin(angle);

      gsap.set(item, {
        x,
        y,
        rotation: (angle * 180) / Math.PI + 90, // Adjust rotation to match the curve
      });
    });

    // Animate rotation on scroll
    gsap.to(wheel, {
      rotate: -180, // Rotates clockwise
      ease: "none",
      scrollTrigger: {
        trigger: wheel,
        start: "top center",
        end: "+=300%",
        scrub: 1,
        pin: true,
        onEnterBack: () => {
          // When scrolling back into view, reveal the semicircle
          gsap.to(wheel, {
            clipPath: "ellipse(50% 100% at 50% 100%)", // Show top semicircle
          });
        },
        onLeave: () => {
          // When scrolling out of view, clip the wheel
          gsap.to(wheel, {
            clipPath: "ellipse(50% 50% at 50% 100%)", // Hide bottom half
          });
        },
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div className="relative w-full h-[350vh] flex items-center justify-center">
      {/* Clip the bottom half to show only the top semicircle */}
      <div className="absolute top-0 left-0 w-full  bg-transparent">
        <h1 className="text-5xl">Animation Scroll</h1>
    <div className="">
        <div
          ref={wheelRef}
          className="relative w-screen h-[150vh] flex items-center justify-center overflow-hidden mx-auto"
          style={{
            clipPath: "ellipse(50% 50% at 50% 100%)",
          }}
        >
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              ref={(el) => el && (imagesRef.current[i] = el)}
              className="w-[200px] h-[200px] fixed "
            >
              <Image
                src={`/country-image/Australia.svg`}
                alt={`Wheel Image ${i}`}
                width={100}
                height={100}
                className="pointer-events-none rounded-lg w-[200px] h-[200px]"
              />
            </div>
          ))}
          
        </div>
        <Image
            src={`/icons/globe.svg`}
            alt="globe"
            width={780}
            height={270}
            className="pointer-events-none rounded-lg rotate-0 sticky bottom-0 mx-auto  "
          />

       
        </div>
      </div>
      
    </div>
  );
};

export default RotatingWheel;
