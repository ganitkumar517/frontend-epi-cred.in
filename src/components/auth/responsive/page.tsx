"use client";
import React, { useEffect, useState } from "react";
import SignInForm from "./SignInForm";
import SignUpForm from "./SignUpForm";
// import ColorModeToggle from "./ToggleButton";
import Image from "next/image";
import ColorModeToggle from "../ToggleButton";

export default function Page() {
    const [type, setType] = useState("signUp");
    const [showForgotPassword, setForgotPassword] = useState(false)

    useEffect(() => {
        if (typeof window !== "undefined") {
            const params = new URLSearchParams(window.location.search);
            const login = params.get("login");

            if (login === "true") {
                setType("signIn");
            } else {
                setType("signUp");
            }
        }
    }, [type]);
    // const containerClass =
    //   "container " + (type === "signUp" ? "right-panel-active" : "");
    return (
        <div className="h-screen md:h-full w-full flex justify-center  items-center absolute top-0 bottom-0 left-0 right-0"
            style={{
                backgroundImage: "url('/image/background-gradient.svg')",
                backgroundSize: 'contain'
            }}  >
            {type === 'signIn' ?
                <SignInForm showForgotPassword={showForgotPassword} setShowForgotPassword={setForgotPassword} />
                : type === 'signUp' ? <SignUpForm setType={setType} /> : ''
            }
            <div className="absolute z-[500] bottom-20 left-1/4 md:left-1/3 md:-translate-x-1 transform -translate-x-1/4">
                {!showForgotPassword && <ColorModeToggle type={type} setType={setType} />}
            </div>
        </div>
    );
}
