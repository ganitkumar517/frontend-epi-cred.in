"use client";
import React, { useEffect, useState } from "react";
import "./styles.css";
import SignInForm from "./SignInForm";
import SignUpForm from "./SignUpForm";
import ColorModeToggle from "./ToggleButton";
import Image from "next/image";
import BannerImage from "../../../public/auth/bannerGirl.svg";
const Logo = "https://res.cloudinary.com/dydvnnl6r/image/upload/v1732881947/auth/igtiiz84zjjxb4ultcbi.svg";

export default function Auth() {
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
        <div className="auth-container">
            <div className={`container ${type === "signUp" ? "right-panel-active" : ""}`} id="container">
                <SignInForm showForgotPassword={showForgotPassword} setShowForgotPassword={setForgotPassword} />
                <SignUpForm setType={setType} />
                <div className="overlay-container">
                    <div className="overlay">
                        <div className="overlay-panel overlay-left">
                            <Image src={Logo} width={200} height={80} alt="logo" />
                            <Image
                                src={BannerImage}
                                width={350}
                                height={300}
                                alt="bannerImage"
                            />
                        </div>
                        <div className="overlay-panel overlay-right">
                            <Image src={Logo} width={200} height={80} alt="logo" />
                            <Image
                                src={BannerImage}
                                width={350}
                                height={300}
                                alt="bannerImage"
                            />
                        </div>
                    </div>
                </div>
                <div className="absolute z-[500] bottom-20 xl:left-[41.2%] lg:left-[37%]">
                    {!showForgotPassword && <ColorModeToggle type={type} setType={setType} />}

                </div>
            </div>
        </div>
    );
}
