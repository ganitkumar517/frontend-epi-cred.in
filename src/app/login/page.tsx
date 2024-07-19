'use client'
import React, { useState } from "react";
import "./styles.css";
import SignInForm from "./SignInForm";
import SignUpForm from "./SignUpForm";
import ColorModeToggle from "./ToggleButton";
import Image from "next/image";
import BannerImage from '../../../public/auth/bannerGirl.svg'
import Logo from '../../../public/auth/Logo&tagline.svg'

export default function Page() {
    const [type, setType] = useState("signUp");
    const containerClass =
        "container " + (type === "signUp" ? "right-panel-active" : "");
    return (
        <div className="App">
            <div className={containerClass} id="container">
                <SignInForm />
                <SignUpForm />
                <div className="overlay-container">
                    <div className="overlay">
                        <div className="overlay-panel overlay-left">
                            <Image src={Logo} width={200} height={80} alt="logo" />
                            <Image src={BannerImage} width={350} height={300} alt="bannerImage" />
                        </div>
                        <div className="overlay-panel overlay-right">
                            <Image src={Logo} width={200} height={80} alt="logo" />
                            <Image src={BannerImage} width={350} height={300} alt="bannerImage" />
                        </div>
                    </div>
                </div>
                <div className="absolute z-[500] bottom-20 left-[41.2%]">
                    <ColorModeToggle setType={setType} />
                </div>
            </div>
        </div>
    );
}
