"use client";

import React, { useState, useEffect } from "react";
import "@/app/blog/[blogId]/style.css";
import "./highlighterTags.css";
import dynamic from "next/dynamic";
// import { Button, Drawer, DrawerContent, Input, Select, SelectItem, Textarea } from "@heroui/react";
import ViewChanges from "./ViewChanges";
import { Box, Drawer, TextField } from "@mui/material";
// Heroicons for close button

const FroalaEditorComponent = dynamic(
    async () => {
        await import("froala-editor/css/froala_style.min.css");
        await import("froala-editor/css/froala_editor.pkgd.min.css");
        await import("froala-editor/js/plugins/image.min.js");
        await import("froala-editor/js/plugins/table.min.js");
        await import("froala-editor/js/plugins/emoticons.min.js");
        await import("froala-editor/js/plugins/link.min.js");
        await import("froala-editor/js/plugins/align.min.js");
        await import("froala-editor/js/plugins/lists.min.js");
        await import("froala-editor/js/plugins/colors.min.js");
        await import("froala-editor/js/plugins/video.min.js");
        await import("froala-editor/js/plugins/code_view.min.js");
        await import("froala-editor/js/plugins/fullscreen.min.js");
        await import("froala-editor/js/plugins/char_counter.min.js");
        await import("froala-editor/js/plugins/word_counter.min.js");
        await import("froala-editor/js/plugins/paragraph_format.min.js");
        await import("froala-editor/js/plugins/code_beautifier.min.js");
        return import("react-froala-wysiwyg");
    },
    {
        ssr: false,
        loading: () => <p>Loading editor...</p>,
    }
);

declare global {
    interface Window {
        FroalaEditor: {
            INSTANTS: any[];
        };
    }
}

interface ComponentConfig {
    name: string;
    value: string;
    htmlTemplate: (config: any) => string;
    configFields?: {
        label: string;
        type: "text" | "textarea" | "select" | "variantButtons" | "code";
        name: string;
        options?: string[];
        variantStyles?: { [key: string]: string }; // For variantButtons
        isArray?: boolean;
    }[];
    draggable?: boolean;
    defaultConfig?: any;
    styles?: string;
    isArray?: boolean;
}

interface Heading {
    tag: string;
    text: string;
    wordCount: number;
    level: number;
}

// JSON configuration for all components
const componentsConfig: ComponentConfig[] = [
    {
        name: "Button",
        value: "button",
        htmlTemplate: (config) => `
        <div class="flex ${config.alignStyles[config.alignment]}  my-6"><button class="${config.variationStyles[config.variation]} ${config.sizeStyles[config.size]} ${config.widthStyles[config.width]} ${config.customClass} text-center rounded-md transition-colors duration-300 m-2" onclick="window.location.href='${config.onClick}'">${config.text}</button></div><br/></br>`,
        configFields: [
            {
                label: "Variation",
                type: "variantButtons",
                name: "variation",
                options: ["primary", "secondary", "outline"],
                variantStyles: {
                    primary: "bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base font-bold",
                    secondary: "bg-gray-500 text-white hover:bg-gray-600",
                    outline: "bg-transparent border border-[#02347D] text-[#02347D] hover:bg-[#02347D] hover:text-white",
                },
            },
            { label: "Text", type: "text", name: "text" },
            {
                label: "Alignment",
                type: "select",
                name: "alignment",
                options: ["left", "center", "right"],
            },
            {
                label: "Width",
                type: "select",
                name: "width",
                options: ["auto", "half", "full"],
            },
            // {
            //     label: "Size",
            //     type: "select",
            //     name: "size",
            //     options: ["small", "medium", "large"],
            // },
            { label: "OnClick Action (URL)", type: "text", name: "onClick" },
            { label: "Custom Class", type: "text", name: "customClass" },
        ],
        defaultConfig: {
            variation: "primary",
            text: "Click Me",
            alignment: "left",
            width: "auto",
            size: "medium",
            onClick: "/login",
            customClass: "",
            variationStyles: {
                primary: "bg-custom-effect hover:scale-105 transition-custom rounded-lg text-white text-base font-bold",
                secondary: "bg-gray-500 text-white hover:bg-gray-600",
                outline: "bg-transparent border border-[#02347D] text-[#02347D] hover:bg-[#02347D] hover:text-white",
            },
            sizeStyles: {
                small: "px-3 py-1.5 text-sm",
                medium: "px-5 py-2.5 text-base",
                large: "px-7 py-3.5 text-lg",
            },
            widthStyles: { auto: "w-auto", half: "w-1/2", full: "w-full" },
            alignStyles: { left: "justify-start", center: "justify-center", right: "justify-end" },
        },
        draggable: true,
    },
    {
        name: "Template",
        value: "template",
        htmlTemplate: (config) => {
            const styleClasses = {
                cta: "flex flex-col lg:flex-row justify-between items-center gap-6 lg:gap-0 px-4 md:px-16 bg-primary-900 text-white rounded-3xl py-8 md:py-12",
                split: "flex flex-col md:flex-row gap-6 my-6 bg-gray-50 p-6 rounded-lg",
                card: "bg-white shadow-lg rounded-lg p-6 my-6",
                centered: "flex flex-col items-center justify-center h-[400px] bg-gray-100 my-6 rounded-lg",
                grid: "grid grid-cols-1 md:grid-cols-2 gap-6 my-6 p-6 bg-gray-50 rounded-lg",
                banner: "relative h-[300px] bg-gradient-to-r from-blue-600 to-purple-600 text-white my-6 rounded-lg",
                fullwidth: "w-full h-[350px] flex items-center justify-center bg-gray-200 my-6 rounded-lg",
            };

            const content = config.content?.map((item: any) => {
                const nestedComponent = componentsConfig.find((c) => c.value === item.type);
                return nestedComponent ? nestedComponent.htmlTemplate(item.config) : "";
            }).join("") || "";

            const templateContent = {
                bookCall: ` <div class="bg-white rounded-lg border-l-[3px] border-[#008] my-10 p-6 py-8 flex flex-col-reverse lg:flex-row justify-between items-center  w-full" 
                style="box-shadow: 0px 4px 32px 0px rgba(68, 121, 206, 0.25);"><div
                 class="flex-1 text-left max-w-[28rem] py-6"><div
                  class="flex flex-col gap-6"><p class="text-base lg:!text-xl font-bold text-[#000088] !my-0">Kickstart Your Study Abroad Adventure Today! </p><p 
                  class="text-xs lg:text-sm !my-0">Hop on a quick 15-minute call for free, personalized guidance to turn your dream university into reality. </p></div><button
                   onclick="window.location.href='${config.buttonOnClick}'" class="text-sm lg:text-base rounded-lg bg-custom-effect hover:scale-105 transition-custom font-bold text-white block max-w-64 w-full mx-auto lg:mx-0 py-2 !mt-8"> Book Your Call Now </button></div><div 
                   class="w-60 h-60"><img
                 src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1749713000/image_1_dhaa23.webp" alt="${config.imageAlt}" class="max-w-full h-auto" /></div></div><br/><br/>`,

                whatKindOfLoan: `
                   <div class="bg-white rounded-lg border-l-[3px] border-[#008] p-6 py-8 my-10 flex flex-col gap-6 lg:flex-row justify-between items-center  w-full" 
                   style="box-shadow: 0px 4px 32px 0px rgba(68, 121, 206, 0.25);"><div
                    class="flex-1 text-left max-w-[28rem] py-2"><div
                     class="flex flex-col gap-16"><div 
                     class="flex flex-col gap-6"><p
                      class="text-base lg:!text-xl font-bold text-[#000088] !my-0">📑 Find the Right Education Loan Type in 30 Seconds</p><p
                    class="text-xs lg:text-sm !my-0">Just choose your preference — we’ll match you with the best lenders. No confusion, only clarity.</p></div><div
                     class="text-xs lg:text-sm flex items-center gap-3 flex-wrap"><div
                      class="flex items-center gap-2"> <div class="flex items-center"><img
                       src="https://randomuser.me/api/portraits/women/65.jpg" alt="Riya" class="w-10 h-10 rounded-full object-cover border border-gray-300" /><img
                       src="https://randomuser.me/api/portraits/men/75.jpg" alt="Amit" class="w-10 h-10 rounded-full object-cover border border-gray-300 ml-[-20px]" /><img 
                       src="https://randomuser.me/api/portraits/women/45.jpg" alt="Sneha" class="w-10 h-10 rounded-full object-cover border border-gray-300 ml-[-20px]" /></div><p
                       class="text-sm font-bold !my-0">Trusted by 10K+ students</p></div></div></div></div><div
                       class="max-w-[316px] w-full min-h-[182px] px-4 py-6 rounded-2xl flex flex-col gap-8 border border-[#008]"
                       style="box-shadow: 0px 4px 32px 0px rgba(68, 121, 206, 0.25); background-image: linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(180deg, rgba(0,0,0,0.1) 1px, transparent 1px); background-size: 45px 45px;"><p
                        class="!my-0 text-[#008] !text-base font-bold">What kind of loan do you prefer?</p><div
                         class="flex gap-4 justify-between"><div
                         class="text-xs flex flex-col gap-2 p-3 rounded-xl border border-[#000] cursor-pointer max-w-[150px] w-full bg-white"><p
                          class="!my-0 !text-xs">I Want a</p><p class="!my-0 text-[#640075] !text-xs font-bold">Collateral Loan</p></div><div
                           class="text-xs flex flex-col gap-2 p-3 rounded-xl border border-[#000] max-w-[150px] w-full bg-white cursor-pointer"><p 
                           class="!my-0 !text-xs">I Want a</p><p
                            class="!my-0 text-[#640075] !text-xs font-bold">Non-Collateral Loan</p> </div></div></div></div><br /><br />`,

                checkEligibility: `
                   <div class="bg-white rounded-lg border-l-[3px] border-[#008] p-6 py-8 flex flex-col-reverse lg:flex-row justify-between items-center my-10 w-full"  
                   style="box-shadow: 0px 4px 32px 0px rgba(68, 121, 206, 0.25);"><div
                    class="flex-1 text-left max-w-[28rem] py-6"><div 
                    class="flex flex-col gap-6"><p class="text-base lg:!text-xl font-bold text-[#000088] !my-0">Right Loan. Less Stress. Sorted in 48 hrs*</p><div
                      class="text-xs lg:text-sm flex flex-col gap-2"><div
                        class="flex items-start lg:items-center gap-2"><img
                         src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1749909678/blog-text-editor-images/d56exnjjvdvuo3k2fchr.webp" alt="tick-icon" class="w-5 h-5 !m-0" />Get Personalized Expert Loan Guidance at Zero Cost</div><div
                        class="flex items-start lg:items-center gap-2"><img
                         src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1749909678/blog-text-editor-images/d56exnjjvdvuo3k2fchr.webp" alt="tick-icon" class="w-5 h-5 !m-0" />Instantly compare 15+ Lenders to Pick Your Best Match</div></div></div><button
                       onclick="window.location.href='${config.buttonOnClick}'" class="text-sm lg:text-base rounded-lg bg-custom-effect hover:scale-105 transition-custom font-bold text-white block max-w-64 w-full mx-auto lg:mx-0 py-2 !mt-8"> Check Your Eligibility Now </button></div><div
                         class="w-60 h-60"><img
                          src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1749713000/image_1_dhaa23.webp" alt="${config.imageAlt}" class="max-w-full h-auto !m-0" /></div></div><br/><br/>`,

                compareLenders: `
                    <div class="bg-white rounded-lg border-l-[3px] border-[#008] p-6 py-8 flex flex-col-reverse lg:flex-row justify-between items-center my-10 w-full" 
                    style="box-shadow: 0px 4px 32px 0px rgba(68, 121, 206, 0.25);"><div
                     class="flex-1 text-left max-w-[28rem] py-2"><div
                      class="flex flex-col gap-8"><div class="flex flex-col"><p
                       class="text-base lg:!text-xl font-bold text-[#000088] !my-0">💰 Get Your Ideal Education Loan Match in 5 Mins</p><p 
                       class="text-xs lg:text-sm !my-0">No more confusion — find the right loan based on your profile & goals.</p></div><div
                        class="text-xs lg:text-sm flex flex-col gap-2"><div
                         class="flex items-start lg:items-center gap-2"><img
                          src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1749909678/blog-text-editor-images/d56exnjjvdvuo3k2fchr.webp" alt="tick-icon"
                            class="w-5 h-5 !m-0" />Collateral or Non-Collateral Options</div><div
                           class="flex items-start lg:items-center gap-2"><img
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1749909678/blog-text-editor-images/d56exnjjvdvuo3k2fchr.webp" alt="tick-icon" 
                            class="w-5 h-5 !m-0" />Bank vs NBFC Comparison</div><div class="flex items-start lg:items-center gap-2"><img 
                            src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1749909678/blog-text-editor-images/d56exnjjvdvuo3k2fchr.webp" alt="tick-icon" 
                            class="w-5 h-5 !m-0" />Eligibility Check & Interest Rates</div></div></div><button
                             onclick="window.location.href='${config.buttonOnClick}'" class="text-sm lg:text-base rounded-lg bg-custom-effect hover:scale-105 transition-custom font-bold text-white block max-w-64 w-full mx-auto lg:mx-0 py-2 !mt-12">Compare 15+ Lenders</button></div><div class="w-[260px] h-auto"><img
                              src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1749720897/frame_1597884845_vcmy8b.webp" alt="${config.imageAlt}" 
                              class="max-w-full h-auto !m-0" /></div></div><br /><br />
                `,
                exploreLoansByCountry: `
                    <div class="bg-white rounded-2xl px-6 py-8 border-l-[3px] border-[#008] my-10 w-full text-center " 
                    style="box-shadow: 0px 4px 32px 0px rgba(68, 121, 206, 0.25);"><div
                     class="mb-4"><div class="text-base lg:text-2xl font-bold text-[#008] flex items-center justify-center gap-2">🌍 Explore Loans by Country</div><p
                      class="text-sm mt-4">Find the best education loan options based on where you’re headed. Country-specific guidance, lender options & faster approvals.</p></div><div
                       class="overflow-x-auto mt-12"><div class="flex gap-6 lg:gap-8 justify-normal lg:justify-center md:max-w-[380px] lg:max-w-full"><a href="/abroad-education-loan/us-student-loan"><div
                        class="flex flex-col items-center gap-3 w-14 shrink-0"><div class="w-16 h-16 p-2.5 rounded-full border bg-white flex items-center justify-center" style="box-shadow: 0px 4px 32px 0px #D3E4FF"><img
                         src="https://flagcdn.com/us.svg" alt="USA" class="w-12 h-12 !m-0"/></div><p
                         class="!text-[10px] font-bold " style="text-align: center !important;">Study in USA</p></div></a><a href="/abroad-education-loan/uk-education-loan"><div class="flex flex-col items-center gap-3 w-14 shrink-0"><div class="w-16 h-16 p-2.5 rounded-full border bg-white flex items-center justify-center" style="box-shadow: 0px 4px 32px 0px #D3E4FF"><img
                         src="https://flagcdn.com/gb.svg" alt="UK" class="w-12 h-12 !m-0"/></div><p
                         class="!text-[10px] font-bold " style="text-align: center !important;">Study in UK</p></div></a><a href="/abroad-education-loan/germany-education-loan"><div class="flex flex-col items-center gap-3 w-14 shrink-0"><div class="w-16 h-16 p-2.5 rounded-full border bg-white flex items-center justify-center" style="box-shadow: 0px 4px 32px 0px #D3E4FF"><img
                          src="https://flagcdn.com/de.svg" alt="Germany" class="w-12 h-5 !m-0"/></div><p
                          class="!text-[10px] font-bold " style="text-align: center !important;">Study in Germany</p></div></a><a href="/abroad-education-loan/australia-education-loan"><div class="flex flex-col items-center gap-3 w-14 shrink-0"><div class="w-16 h-16 p-2.5 rounded-full border bg-white flex items-center justify-center" style="box-shadow: 0px 4px 32px 0px #D3E4FF"><img
                        src="https://flagcdn.com/au.svg" alt="Australia" class="w-12 h-12 !m-0"/></div><p 
                        class="!text-[10px] font-bold " style="text-align: center !important;">Study in Australia</p> </div></a><a href="/abroad-education-loan/france-education-loan"><div class="flex flex-col items-center gap-3 w-14 shrink-0"><div class="w-16 h-16 p-2.5 rounded-full border bg-white flex items-center justify-center" style="box-shadow: 0px 4px 32px 0px #D3E4FF"><img
                        src="https://flagcdn.com/fr.svg" alt="France" class="w-11 h-5 !m-0 "/></div><p
                         class="!text-[10px] font-bold " style="text-align: center !important;">Study in France</p></div></a><a href="/abroad-education-loan/ireland-education-loan"><div class="flex flex-col items-center gap-3 w-14 shrink-0"><div class="w-16 h-16 p-2.5 rounded-full border bg-white flex items-center justify-center" style="box-shadow: 0px 4px 32px 0px #D3E4FF"><img
                         src="https://flagcdn.com/ie.svg" alt="Ireland" class="w-11 h-5 !m-0 "/></div><p 
                         class="!text-[10px] font-bold " style="text-align: center !important;">Study in Ireland</p></div></a><a href="/abroad-education-loan/canada-education-loan"><div class="flex flex-col items-center gap-3 w-14 shrink-0"><div class="w-16 h-16 p-2.5 rounded-full border bg-white flex items-center justify-center" style="box-shadow: 0px 4px 32px 0px #D3E4FF"><img
                          src="https://flagcdn.com/ca.svg" alt="Canada" class="w-12 h-12 !m-0"/></div><p 
                          class="!text-[10px] font-bold " style="text-align: center !important;">Study in Canada</p> </div></a><a href="/abroad-education-loan/new-zealand-education-loan"><div class="flex flex-col items-center gap-3 w-12 shrink-0"><div class="w-16 h-16 p-2.5 rounded-full border bg-white flex items-center justify-center" style="box-shadow: 0px 4px 32px 0px #D3E4FF"><img
                           src="https://flagcdn.com/nz.svg" alt="New Zealand" class="w-11 h-5 !m-0 "/></div><p
                            class="!text-[10px] font-bold " style="text-align: center !important;">Study in NZ</p></div></a></div></div><br/><br/>`,
                exploreLenders: `
                   <div class="bg-white rounded-2xl px-6 py-8 border-l-[3px] border-[#008] my-10 w-full text-center " 
                   style="box-shadow: 0px 4px 32px 0px rgba(68, 121, 206, 0.25)" > <div class="mb-4"><div
                    class="text-base lg:text-2xl font-bold text-[#008] flex items-center justify-center gap-2">🏦 Compare Top Lenders</div><p
                     class="text-sm mt-4">Explore loan options from leading lenders. Compare interest rates, processing time & eligibility in one place.</p></div><div
                      class="overflow-x-auto mt-12"> <div class="flex gap-6 lg:gap-8 justify-normal lg:justify-center md:max-w-[380px] lg:max-w-full"><a href="/education-loan/idfc-bank-education-loan"><div class="flex flex-col items-center gap-3 w-16 shrink-0"><img
                        src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489291/bank-logo/hczrrfxcgmcslmuxgwt4.svg" alt="idfc-bank-of-india-logo" class="w-16 h-16 p-2 rounded-full border bg-white" style="box-shadow: 0px 4px 32px 0px #D3E4FF" /><p
                         class="!text-[10px] font-bold " style="text-align: center !important;">IDFC Bank</p></div></a><a href="/education-loan/auxilo-education-loan"><div class="flex flex-col items-center gap-3 w-16 shrink-0"><img src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489291/bank-logo/yoi8mxxirehskpdt32y7.svg" alt="auxilo-finserv-logo" class="w-16 h-16 p-2 rounded-full border bg-white" style="box-shadow: 0px 4px 32px 0px #D3E4FF" /><p 
                         class="!text-[10px] font-bold " style="text-align: center !important;">Auxilo Finserv</p></div></a><a href="/education-loan/avanse-education-loan"><div class="flex flex-col items-center gap-3 w-16 shrink-0"><img 
                         src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489293/bank-logo/xm4xnrsa8hwtmbz46q7d.svg" alt="avanse-logo" class="w-16 h-16 p-2 rounded-full border bg-white" style="box-shadow: 0px 4px 32px 0px #D3E4FF" /><p 
                         class="!text-[10px] font-bold " style="text-align: center !important;">Avanse</p></div></a><a href="/education-loan/incred-education-loan"><div class="flex flex-col items-center gap-3 w-16 shrink-0"><img 
                         src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489293/bank-logo/xnlln8slwt2cyrhidao3.svg" alt="incred-bank-logo" class="w-16 h-16 p-2 rounded-full border bg-white" style="box-shadow: 0px 4px 32px 0px #D3E4FF" /><p 
                         class="!text-[10px] font-bold " style="text-align: center !important;">InCred Finance</p></div></a><a href="/education-loan/bank-of-baroda-education-loan"><div class="flex flex-col items-center gap-3 w-16 shrink-0"><img 
                         src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489296/bank-logo/majnyirqxrtpush8yz2f.svg" alt="bank-of-baroda-logo" class="w-16 h-16 p-2 rounded-full border bg-white" style="box-shadow: 0px 4px 32px 0px #D3E4FF" /><p
                        class="!text-[10px] font-bold " style="text-align: center !important;">Bank of Baroda</p></div></a><a href="/education-loan/hdfc-credila-education-loan"><div class="flex flex-col items-center gap-3 w-16 shrink-0"><img
                       src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489293/bank-logo/osjihiwool7ldji7q4oz.svg" alt="credila-logo" class="w-16 h-16 p-2 rounded-full border bg-white" style="box-shadow: 0px 4px 32px 0px #D3E4FF" /><p
                        class="!text-[10px] font-bold " style="text-align: center !important;">Credila</p></div></a><a href="/education-loan/icici-bank-study-loan"><div class="flex flex-col items-center gap-3 w-16 shrink-0"><img
                        src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489293/bank-logo/tjismsq2vlzgshhstzbx.svg" alt="icici-bank-logo" class="w-16 h-16 p-2 rounded-full border bg-white" style="box-shadow: 0px 4px 32px 0px #D3E4FF" /><p
                         class="!text-[10px] font-bold " style="text-align: center !important;">ICICI Bank</p></div></a><a href="/education-loan/prodigy-finance-education-loan"><div class="flex flex-col items-center gap-3 w-16 shrink-0"><img
                          src="https://res.cloudinary.com/dydvnnl6r/image/upload/v1731489294/bank-logo/epqu5pelmvivkuyz495h.svg" alt="prodigy-finance-logo" class="w-16 h-16 p-2 rounded-full border bg-white" style="box-shadow: 0px 4px 32px 0px #D3E4FF" /><p 
                          class="!text-[10px] font-bold " style="text-align: center !important;">Prodigy Finance</p></div></a></div></div><br/><br/>`,
                form: `<div class="w-full rounded-xl shadow-xl my-10"><p class="bg-blue-900 text-white !text-base lg:!text-xl font-semibold px-6 py-4 rounded-t-xl text-start">Looking for an Abroad Education Loan?</p><div class="bg-white p-6 rounded-b-xl space-y-6"><div class="flex flex-col lg:flex-row gap-4"><div class="flex flex-col flex-1"><label htmlFor="nameInput" class="font-medium mb-1">Name</label><input
                    type="text"
                    id="nameInput"
                    name="name"
                    onchange="window.formValues = window.formValues || {}; window.formValues.name = this.value.trim();"                   
                    placeholder="Enter your name"
                    class="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                /></div><div class="flex flex-col flex-1"><label htmlFor="mobileInput" class="font-medium mb-1">Mobile Number</label><input
                    type="tel"
                    id="mobileInput"
                    name="mobile"
                    onchange="window.formValues = window.formValues || {}; window.formValues.mobile = this.value.trim();"
                    placeholder="Mobile Number"
                    pattern="[0-9]{10}"
                    title="Enter a 10-digit mobile number"
                    class="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                /></div><div class="flex flex-col flex-1"><label htmlFor="emailInput" class="font-medium mb-1">Email</label><input
                    type="email"
                    id="emailInput"
                    name="email"
                    onchange="window.formValues = window.formValues || {}; window.formValues.email = this.value.trim();"
                    placeholder="Email"
                    oninput="this.value = this.value.replace(/[^a-zA-Z0-9@._-]/g, '')"
                    class="border border-gray-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
                /></div></div><p class="text-xs text-center text-gray-700 !mt-6">By continuing, I have read EpiCred’s <a href="/privacy-policy" class="text-blue-600 underline cursor-pointer">Privacy policy</a>.</p><button
                    type="button"
                    name="submit"
                    onclick="event.preventDefault(); const { name, mobile, email } = window.formValues || {}; console.log(name, mobile, email, 'this is form values'); if (!name || !mobile || !email) { alert('Please fill out all fields'); return; } const price = window.location.pathname.split('/').pop(); const leadBySource = window.location.href; fetch('https://api.epicred.in/api/v1/form/contact-form', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, number: mobile, email, targetCountry: '', price, leadBySource, onClickName: 'Submit Loan Form' }) }).then(res => { if (!res.ok) throw new Error('Network response was not ok'); return res.json(); }).then(data => { alert('Form submitted successfully'); window.location.href = '/success'; }).catch(err => { console.error('Submission error:', err); alert('Application already Submitted'); });"
                    class="mx-auto block max-w-72 w-full py-2 !mt-12 text-white rounded-lg bg-custom-effect hover:scale-105 transition-custom font-bold"
                >Submit</button></div></div><br/><br/>`,
            };

            return templateContent[config.variation as keyof typeof templateContent] || templateContent.bookCall;
        },
        configFields: [
            {
                label: "Template Variation",
                type: "select",
                name: "variation",
                options: ["bookCall", "form", "checkEligibility", "compareLenders", "whatKindOfLoan", "exploreLoansByCountry", "exploreLenders"],
            },
            // { label: "Heading", type: "text", name: "heading" },
            // { label: "Text", type: "textarea", name: "text" },
            { label: "Button on click", type: "text", name: "buttonOnClick" },
            { label: "imageAlt", type: "text", name: "imageAlt" },
            // { label: "Image URL", type: "text", name: "image" },
            // {
            //     label: "Grid Items",
            //     type: "textarea",
            //     name: "items",
            //     isArray: true,
            // },
            // {
            //     label: "Nested Components",
            //     type: "textarea",
            //     name: "content",
            //     isArray: true,
            // },
        ],
        defaultConfig: {
            variation: "bookCall",
            heading: "",
            text: "Are you preparing for IELTS? Why not get help from experts who have helped many students. Click here to prepare for your IELTS.",
            buttonText: "Start Your IELTS Prep Now",
            buttonOnClick: "https://www.google.com",
            imageAlt: "Study Abroad Illustration",
            items: [
                { title: "Item 1", text: "Description for item 1" },
                { title: "Item 2", text: "Description for item 2" },
            ],
            content: [],
        },
        draggable: true,
    },
    {
        name: "Container",
        value: "container",
        htmlTemplate: (config) => {
            const styleClasses: { [key: string]: string } = {
                section: "my-6",
                dashed: " my-6border border-dashed border-gray-300",
            };

            const content =
                config.style === "section"
                    ? `<h2>Section Heading</h2><p>Section paragraph content goes here.</p>`
                    : config.content;

            return `<div class="${styleClasses[config.style] || styleClasses.dashed}">${content}</div><br/><br/>`;
        },
        configFields: [
            {
                label: "Container Style",
                type: "select",
                name: "style",
                options: ["section", "dashed"],
            },
            { label: "Content", type: "textarea", name: "content" },
        ],
        defaultConfig: {
            style: "section",
            content: "", // content will be ignored if style === "section"
        },
        draggable: true,
    },
    {
        name: "FAQ",
        value: "faq",
        htmlTemplate: (config) => `
          <div class="my-6"><h2 class="text-[#3A3A3A] text-start py-10 lg:pb-6 md:pb-5 pb-4 !my-0 font-bold lg:text-2xl md:text-xl  text-base relative">Frequently Asked <span class="text-gradient lg:inline xl:inline md:inline"> Questions</span></h2><div class="space-y-8">${config.faqs.map((faq: { question: string; answer: string }, index: number) => `<div class="overflow-hidden rounded-md min-w-full ${index % 2 !== 0 ? 'bg-[#EDF4FF]' : 'bg-[#FDEFFF]'} transition-all duration-300"><h3 class="w-full text-left px-4 py-1 md:!text-sm !text-xs font-semibold flex justify-between items-center rounded-md">${faq.question}</h3><div class="transition-all duration-500 ease-in-out overflow-hidden max-h-full opacity-100 py-5 bg-white whitespace-pre-line px-4 border border-[#FDEFFF] border-t-0 rounded-md rounded-t-none md:!text-sm !text-xs text-justify">${faq.answer}</div></div>`).join("")}</div></div><br/>`,
        configFields: [
            {
                label: "FAQs",
                type: "textarea",
                name: "faqs",
                isArray: true,
            },
        ],
        defaultConfig: {
            faqs: [
                {
                    question: "What is the process for an education loan?",
                    answer:
                        "To get an education loan, the first step is to look for a lender. After filling out their application form and providing them with the necessary documents along with fulfilling the other preconditions, your loan will be approved and the amount will be given to you.",
                },
            ],
        },
        draggable: true,
    },
    {
        name: "Paragraph",
        value: "paragraph",
        htmlTemplate: (config) => `<p class="my-6">${config.text}</p><br/>`,
        styles: "p-2 bg-green-100 rounded-md cursor-grab my-16",
        configFields: [
            { label: "Paragraph Text", type: "text", name: "text" },
        ],
        defaultConfig: { text: "Paragraph Block" },
        draggable: true,
    },
    {
        name: "Heading",
        value: "heading",
        htmlTemplate: (config) => `<${config.tag}>${config.text}</${config.tag}><br/>`,
        configFields: [
            {
                label: "Heading Type",
                type: "variantButtons",
                name: "tag",
                options: ["h1", "h2", "h3", "h4", "h5", "h6"],
                variantStyles: {
                    h1: "text-3xl font-bold",
                    h2: "text-2xl font-semibold",
                    h3: "text-xl font-medium",
                    h4: "text-lg font-medium",
                    h5: "text-base font-medium",
                    h6: "text-sm font-medium",
                },
            },
            { label: "Text", type: "text", name: "text" },
        ],
        defaultConfig: { tag: "h1", text: "Heading Text" },
        draggable: true,
    },
    {
        name: "Code",
        value: "code",
        htmlTemplate: (config) => `<div class="flex justify-center w-full">${config.code}</div><br/><br/>`,
        configFields: [
            { label: "Language", type: "select", name: "language", options: ["javascript", "html", "css", "typescript", "python"] },
            { label: "Code", type: "code", name: "code" },
        ],
        defaultConfig: {
            language: "javascript",
            code: ``,
        },
        draggable: true,
    },

];

export default function Page({ model, onModelChange }: { model: string, onModelChange: (content: string) => void }) {
    const [headings, setHeadings] = useState<{ tag: string; text: string; wordCount: number; level: number }[]>([]);
    const [showOutline, setShowOutline] = useState<boolean>(false);
    const [activeTab, setActiveTab] = useState<string>("button");
    const [componentConfigs, setComponentConfigs] = useState<{ [key: string]: any }>(
        Object.fromEntries(componentsConfig.map((comp) => [comp.value, comp.defaultConfig || {}]))
    );
    const [viewChanges, setViewChanges] = useState<boolean>(false);
    const [generatedHtml, setGeneratedHtml] = useState<{ [key: string]: string }>({});
    const [faqOpenStates, setFaqOpenStates] = useState<boolean[]>([true]); // Track open/closed state for FAQ accordions
    const [layout, setLayout] = useState<boolean>(false);
    const handleEditorOnChange = (content: string) => {
        onModelChange(content);
    };

    useEffect(() => {
        if (showOutline) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        // Cleanup on component unmount
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [showOutline]);

    useEffect(() => {
        const extractHeadings = () => {

            try {
                const parser = new DOMParser();
                const doc = parser.parseFromString(model, "text/html");
                const headingElements = doc.querySelectorAll("h1, h2, h3, h4, h5, h6");

                const extractedHeadings = Array.from(headingElements).map((heading) => {
                    const text = heading.textContent?.trim() || "";
                    const tag = heading.tagName.toUpperCase();
                    return {
                        tag,
                        text: text.length > 15 ? text.slice(0, 15) + "..." : text,
                        wordCount: text.split(/\s+/).filter((word) => word).length,
                        level: parseInt(tag.charAt(1)),
                    };
                });

                setHeadings(extractedHeadings);
            } catch (error) {
                console.error("Error extracting headings:", error);
            }
        };

        extractHeadings();
    }, [model]);


    useEffect(() => {
        const editorContainer = document.querySelector(".fr-wrapper");

        if (editorContainer) {
            editorContainer.addEventListener("dragover", (e) => e.preventDefault());

            editorContainer.addEventListener("drop", (e: any) => {
                e.preventDefault();
                const html = e.dataTransfer?.getData("text/html");
                if (html && window["FroalaEditor"]) {
                    const editor = window["FroalaEditor"].INSTANTS[0];
                    editor?.html.insert(html);
                }
            });
        }
    }, []);

    useEffect(() => {
        const handleDragOver = (e: DragEvent) => {
            const scrollMargin = 50;
            const scrollSpeed = 20;
            const { clientY } = e;

            const viewportHeight = window.innerHeight;

            if (clientY < scrollMargin) {
                // scroll up
                window.scrollBy(0, -scrollSpeed);
            } else if (clientY > viewportHeight - scrollMargin) {
                // scroll down
                window.scrollBy(0, scrollSpeed);
            }
        };

        window.addEventListener("dragover", handleDragOver);
        return () => window.removeEventListener("dragover", handleDragOver);
    }, []);

    const handleConfigChange = (componentValue: string, field: string, value: string, index?: number) => {
        setComponentConfigs((prev) => {
            if (index !== undefined && prev[componentValue][field]) {
                const updatedArray = [...prev[componentValue][field]];
                updatedArray[index] = { ...updatedArray[index], ...value as any };
                return {
                    ...prev,
                    [componentValue]: { ...prev[componentValue], [field]: updatedArray },
                };
            }
            return {
                ...prev,
                [componentValue]: { ...prev[componentValue], [field]: value },
            };
        });
    };
    const addFaqItem = () => {
        setComponentConfigs((prev) => ({
            ...prev,
            faq: {
                ...prev.faq,
                faqs: [...prev.faq.faqs, { question: "", answer: "" }],
            },
        }));
        setFaqOpenStates((prev) => [...prev.map(() => false), true]); // Close all, open new
    };

    const removeFaqItem = (index: number) => {
        setComponentConfigs((prev) => ({
            ...prev,
            faq: {
                ...prev.faq,
                faqs: prev.faq.faqs.filter((_: any, i: number) => i !== index),
            },
        }));
        setFaqOpenStates((prev) => prev.filter((_, i) => i !== index));
    };

    const toggleFaqAccordion = (index: number) => {
        setFaqOpenStates((prev) => prev.map((state, i) => (i === index ? !state : state)));
    };

    // Generate HTML for a component
    const generateHtml = (component: ComponentConfig) => {
        const config = componentConfigs[component.value];
        const html = component.htmlTemplate(config);
        setGeneratedHtml((prev) => ({ ...prev, [component.value]: html }));
    };

    const renderConfigFields = (component: ComponentConfig) => {
        if (!component.configFields) return null;
        const config = componentConfigs[component.value];
        console.log(component, 'this is component')
        const variationsWithButtonAndImage = ['bookCall', 'checkEligibility', 'compareLenders'];
        return (
            <div>
                {component.configFields.filter((field) => {
                    // Always show the variation field
                    if (field.name === 'variation') return true;
                    // Show buttonOnClick and imageAlt only for specific variations
                    if (field.name === 'buttonOnClick' || field.name === 'imageAlt') {
                        return variationsWithButtonAndImage.includes(config.variation);
                    }
                    // Include other fields (if any) for all variations
                    return true;
                }).map((field) => (
                    <div key={field.name} className="mb-4">
                        <label className="block text-sm font-medium text-gray-700">{field.label}</label>
                        {field.isArray && field.name === "faqs" ? (
                            <div>
                                {config[field.name].map((item: any, index: number) => (
                                    <div key={index} className="mb-2 border border-gray-200 rounded-md">
                                        <button
                                            type="button"
                                            className="w-full text-left px-4 py-2 bg-gray-100 hover:bg-gray-200 flex justify-between items-center"
                                            onClick={() => toggleFaqAccordion(index)}
                                        >
                                            <span>{item.question || `FAQ ${index + 1}`}</span>
                                            <span>{faqOpenStates[index] ? "▲" : "▼"}</span>
                                        </button>
                                        {faqOpenStates[index] && (
                                            <div className="p-4">
                                                <div className="mb-2">
                                                    <label className="block text-sm font-medium text-gray-700">Question {index + 1}</label>
                                                    <TextField
                                                        fullWidth
                                                        variant="outlined"
                                                        value={item.question}
                                                        onChange={(e) =>
                                                            handleConfigChange(component.value, field.name, { question: e.target.value, answer: item.answer } as any, index)
                                                        }
                                                        sx={{ mt: 1, "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
                                                    />
                                                </div>
                                                <div className="mb-2">
                                                    <label className="block text-sm font-medium text-gray-700">Answer {index + 1}</label>
                                                    <TextField
                                                        fullWidth
                                                        variant="outlined"
                                                        multiline
                                                        rows={4}
                                                        value={item.answer}
                                                        onChange={(e) =>
                                                            handleConfigChange(component.value, field.name, { question: item.question, answer: e.target.value } as any, index)
                                                        }
                                                        sx={{ mt: 1, "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
                                                    />
                                                </div>
                                                <button
                                                    type="button"
                                                    className="px-3 py-1 bg-red-500 text-white rounded-md"
                                                    onClick={() => removeFaqItem(index)}
                                                >
                                                    Remove FAQ
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                                <button
                                    type="button"
                                    className="px-4 py-2 bg-green-500 text-white rounded-md mb-4"
                                    onClick={addFaqItem}
                                >
                                    Add More FAQ
                                </button>
                            </div>
                        ) : field.type === "text" ? (
                            <TextField
                                fullWidth
                                variant="outlined"
                                value={config[field.name]}
                                onChange={(e) => handleConfigChange(component.value, field.name, e.target.value)}
                                sx={{ mt: 1, "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
                            />
                        ) : field.type === "textarea" ? (
                            <TextField
                                fullWidth
                                variant="outlined"
                                multiline
                                rows={4}
                                value={config[field.name]}
                                onChange={(e) => handleConfigChange(component.value, field.name, e.target.value)}
                                sx={{ mt: 1, "& .MuiOutlinedInput-root": { borderRadius: 4 } }}
                            />
                        ) : field.type === "select" ? (
                            <select
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm py-2 px-2"
                                value={config[field.name]}
                                onChange={(e) => handleConfigChange(component.value, field.name, e.target.value)}
                            >
                                {field.options?.map((option: string) => (
                                    <option key={option} value={option}>
                                        {option.charAt(0).toUpperCase() + option.slice(1)}
                                    </option>
                                ))}
                            </select>
                        ) : field.type === "variantButtons" && field.variantStyles ? (
                            <div className="flex gap-2 mt-2 flex-wrap">
                                {field.options?.map((option) => (
                                    <button
                                        type="button"
                                        key={option}
                                        className={`${field.variantStyles![option]} px-4 py-2 rounded-md ${config[field.name] === option ? "ring-2 ring-red-500" : ""
                                            }`}
                                        onClick={() => handleConfigChange(component.value, field.name, option)}
                                    >
                                        {option.toUpperCase()}
                                    </button>
                                ))}
                            </div>
                        ) : field.type === "code" ? (
                            <div className="mt-1">
                                <FroalaEditorComponent
                                    model={config[field.name]}
                                    onModelChange={(newValue: any) =>
                                        handleConfigChange(component.value, field.name, newValue)
                                    }
                                    config={{
                                        key: "gVG3C-8B2E2A5C4D4mD2A1C1hlC2B1A6C7D5rupD3C10A-16B-13C4E-11G4C-8D3D3B4cA3F-11SLJCKHXOSLMc1YGSGb1ZXHSe1CgHOWe1LE2A15A16A8C9C3E3C5B1C2==",
                                        placeholderText: "Start writing...",
                                        height: 260,
                                        fontFamily: {
                                            defaultSelection: 'Sarabun',
                                            options: ['Sarabun', 'Arial', 'Helvetica', 'Times New Roman'],
                                            custom: {
                                                'Sarabun': 'Sarabun, sans-serif'
                                            }
                                        },
                                        toolbarButtons: [
                                            'html'
                                        ],
                                        codeBeautifierOptions: {
                                            end_with_newline: true,
                                            indent_inner_html: true,
                                            extra_liners: "['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'pre', 'ul', 'ol', 'table', 'dl','div','a']",
                                            brace_style: 'expand',
                                            indent_char: ' ',
                                            indent_size: 2,
                                            wrap_line_length: 0
                                        },
                                        pastePlain: true,
                                        pasteDeniedAttrs: ['style', 'id'],
                                        pasteDeniedTags: [],
                                    }}
                                />
                                <button
                                    type="button"
                                    onClick={() => {
                                        const cleaned = config[field.name]
                                            .replace(/(<[^>]+)(id|class|style)="[^"]*"/gi, '$1') // remove id/class/style
                                            .replace(/<[^>]+>\s*<\/[^>]+>/g, ''); // remove empty tags
                                        handleConfigChange(component.value, field.name, cleaned);
                                    }}
                                    className="px-3 py-1 bg-yellow-500 text-white rounded-md"
                                >
                                    Clean Code
                                </button>

                            </div>
                        ) : null}
                    </div>
                ))}
                <button
                    type="button"
                    className="px-4 py-2 bg-[#02347D] text-white rounded-md"
                    onClick={() => generateHtml(component)}
                >
                    Generate {component.name}
                </button>
                {generatedHtml[component.value] && component.value === "faq" && (
                    <div className="mt-4">
                        <button
                            type="button"
                            draggable
                            onDragStart={(e) => {
                                setLayout(false);
                                e.dataTransfer.setData("text/html", generatedHtml[component.value])
                            }}
                            className="px-4 py-2 bg-indigo-500 text-white rounded-md cursor-grab hover:bg-indigo-600 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                        >
                            FAQ Drag
                        </button>
                    </div>
                )}
                {generatedHtml[component.value] && component.value !== "faq" && (
                    <div
                        draggable
                        onDragStart={(e) => {
                            setLayout(false);
                            e.dataTransfer.setData("text/html", generatedHtml[component.value])
                        }}
                        dangerouslySetInnerHTML={{ __html: generatedHtml[component.value] }}
                        className="mt-4 p-3 rounded-md cursor-grab border border-gray-200"
                    />
                )}
            </div>
        );
    };


    const outLine = () => {
        return (
            <div className="py-6 max-w-[600px]">
                <div className="tabs">
                    <div className="flex border-b border-gray-200 max-w-[500px] overflow-x-auto">
                        {componentsConfig.map((component) => (
                            <button
                                type="button"
                                key={component.value}
                                className={`px-4 py-2 font-semibold ${activeTab === component.value ? "border-b-2 border-[#02347D] text-[#02347D]" : "text-gray-500"
                                    }`}
                                onClick={() => setActiveTab(component.value)}
                            >
                                {component.name}
                            </button>
                        ))}
                    </div>
                    <div className="tab-content mt-4">
                        {componentsConfig.map(
                            (component) =>
                                activeTab === component.value && (
                                    <div key={component.value} className="p-4 bg-gray-50 rounded-lg">
                                        {component.configFields ? (
                                            renderConfigFields(component)
                                        ) : (
                                            <div
                                                draggable={component.draggable}
                                                onDragStart={(e) => {
                                                    setLayout(false);
                                                    e.dataTransfer.setData("text/html", component.htmlTemplate(componentConfigs[component.value]))
                                                }}
                                                className={component.styles}
                                            >
                                                {component.name}
                                            </div>
                                        )}
                                    </div>
                                )
                        )}
                    </div>
                </div>
            </div>
        )
    }

    const FroalaEditor = () => {
        return (
            <div className="w-full">
                <FroalaEditorComponent
                    model={model}
                    onModelChange={handleEditorOnChange}
                    config={{
                        key: "gVG3C-8B2E2A5C4D4mD2A1C1hlC2B1A6C7D5rupD3C10A-16B-13C4E-11G4C-8D3D3B4cA3F-11SLJCKHXOSLMc1YGSGb1ZXHSe1CgHOWe1LE2A15A16A8C9C3E3C5B1C2==",
                        placeholderText: "Start writing...",
                        height: 660,
                        charCounterCount: true,
                        wordCounterCount: true,
                        // spellcheck: true,
                        fontFamily: {
                            defaultSelection: 'Sarabun',
                            options: ['Sarabun', 'Arial', 'Helvetica', 'Times New Roman'],
                            custom: {
                                'Sarabun': 'Sarabun, sans-serif'
                            }
                        },
                        pluginsEnabled: [
                            "image",
                            "table",
                            "emoticons",
                            "link",
                            "align",
                            "lists",
                            "colors",
                            "video",
                            "codeView",
                            "fullscreen",
                            "charCounter",
                            "wordCounter",
                            "paragraphFormat",
                            "codeBeautifier",
                            // "spellChecker"
                        ],
                        toolbarButtons: [
                            "paragraphFormat",
                            "bold",
                            "italic",
                            "underline",
                            "strikeThrough",
                            "subscript",
                            "superscript",
                            "|",
                            "fontFamily",
                            "fontSize",
                            "color",
                            "align",
                            "formatOL",
                            "formatUL",
                            "outdent",
                            "indent",
                            "quote",
                            "-",
                            "insertLink",
                            "insertImage",
                            "insertVideo",
                            "insertTable",
                            // "emoticons",
                            "color",
                            "html",
                            // "spellChecker",
                            "undo",
                            "redo"
                        ],
                        paragraphFormat: {
                            N: 'Normal',
                            H1: 'Heading 1',
                            H2: 'Heading 2',
                            H3: 'Heading 3',
                            H4: 'Heading 4',
                            H5: 'Heading 5',
                            H6: 'Heading 6',
                        },
                        imageAllowedTypes: ["jpeg", "jpg", "png", "gif", "svg", "webp"],
                        imageUploadURL: "https://api.epicred.in/api/v1/blog/upload-image", // Your backend API
                        imageUploadMethod: "POST", // Ensures a POST request
                        imageUploadParams: {
                            dataBaseName: "blog-text-editor-images", // If using Cloudinary presets (optional)
                        },
                        codeBeautifierOptions: {
                            end_with_newline: true,
                            indent_inner_html: true,
                            extra_liners: "['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote', 'pre', 'ul', 'ol', 'table', 'dl','div','a']",
                            brace_style: 'expand',
                            indent_char: ' ',
                            indent_size: 2,
                            wrap_line_length: 0
                        },
                        pastePlain: false,
                        pasteDeniedAttrs: ['style'],
                        htmlAllowedAttrs: ['.*'],
                        allowedTags: ['form', 'input', 'label', 'button', 'script', 'svg', 'path', 'g', 'circle', 'rect', 'polyline', 'polygon', 'img'],
                        pasteDeniedTags: [],
                        htmlAllowComments: true,
                        events: {
                            'image.beforePasteUpload': function (img: any) {
                                const src = img.getAttribute('src');
                                const noUpload = img.getAttribute('data-froala-no-upload');
                                if (noUpload === 'true' || (src && src.includes('res.cloudinary.com'))) {
                                    return false;
                                }
                                return true;
                            },
                            'paste.beforeCleanup': function (html: any) {
                                if (html.includes('<svg') || html.includes('<img')) {
                                    console.log('Preserving SVG or img content:', html);
                                    return html;
                                }
                                return html;
                            },
                            'paste.after': function (this: any) {
                                const content = this.html.get();
                                if (content.includes('<svg') || content.includes('<img')) {
                                    console.log('SVG or img preserved after paste:', content);
                                    this.html.set(content);
                                }
                            }
                        },
                        // emoticonsStep: 8,
                        // emoticonsSet: [
                        //     {
                        //         id: 'formatting',
                        //         name: 'Formatting Icons',
                        //         code: '2702',
                        //         emoticons: [
                        //             { code: '2702', desc: 'Scissors' },
                        //             { code: '2712', desc: 'Black Nib' },
                        //             { code: '270F', desc: 'Pencil' },
                        //             { code: '2714', desc: 'Heavy Check Mark' },
                        //             { code: '2716', desc: 'Heavy Multiplication X' },
                        //             { code: '271D', desc: 'Latin Cross' },
                        //             { code: '2721', desc: 'Star of David' },
                        //             { code: '2728', desc: 'Sparkles' },
                        //             { code: '2733', desc: 'Eight Spoked Asterisk' },
                        //             { code: '2734', desc: 'Eight Pointed Black Star' },
                        //             { code: '2744', desc: 'Snowflake' },
                        //             { code: '2747', desc: 'Sparkle' },
                        //             { code: '274C', desc: 'Cross Mark' },
                        //             { code: '274E', desc: 'Negative Squared Cross Mark' },
                        //             { code: '2753', desc: 'Black Question Mark Ornament' },
                        //             { code: '2754', desc: 'White Question Mark Ornament' },
                        //             { code: '2755', desc: 'White Exclamation Mark Ornament' },
                        //             { code: '2757', desc: 'Heavy Exclamation Mark Symbol' },
                        //             { code: '2764', desc: 'Heavy Black Heart' }
                        //         ]
                        //     },
                        //     {
                        //         id: 'symbols',
                        //         name: 'Common Symbols',
                        //         code: '2600',
                        //         emoticons: [
                        //             { code: '2600', desc: 'Black Sun with Rays' },
                        //             { code: '2601', desc: 'Cloud' },
                        //             { code: '2602', desc: 'Umbrella' },
                        //             { code: '2603', desc: 'Snowman' },
                        //             { code: '2604', desc: 'Comet' },
                        //             { code: '2605', desc: 'Black Star' },
                        //             { code: '2606', desc: 'White Star' },
                        //             { code: '260E', desc: 'Black Telephone' },
                        //             { code: '260F', desc: 'White Telephone' },
                        //             { code: '2611', desc: 'Ballot Box with Check' },
                        //             { code: '2614', desc: 'Umbrella with Rain Drops' },
                        //             { code: '2615', desc: 'Hot Beverage' },
                        //             { code: '2618', desc: 'Shamrock' },
                        //             { code: '2763', desc: 'Heart Exclamation' },
                        //             { code: '261D', desc: 'White Up Pointing Index' },
                        //             { code: '261F', desc: 'White Down Pointing Index' },
                        //             { code: '261A', desc: 'Black Left Pointing Index' },
                        //             { code: '261B', desc: 'Black Right Pointing Index' }
                        //         ]
                        //     },
                        //     {
                        //         id: 'arrows',
                        //         name: 'Arrows & Navigation',
                        //         code: '2194',
                        //         emoticons: [
                        //             // { code: '2190', desc: 'Leftwards Arrow' },
                        //             // { code: '2191', desc: 'Upwards Arrow' },
                        //             // { code: '2192', desc: 'Rightwards Arrow' },
                        //             // { code: '2193', desc: 'Downwards Arrow' },
                        //             { code: '2194', desc: 'Left Right Arrow' },
                        //             { code: '2195', desc: 'Up Down Arrow' },
                        //             { code: '2196', desc: 'North West Arrow' },
                        //             { code: '2197', desc: 'North East Arrow' },
                        //             { code: '2198', desc: 'South East Arrow' },
                        //             { code: '2199', desc: 'South West Arrow' },
                        //             { code: '21A9', desc: 'Leftwards Arrow with Hook' },
                        //             { code: '21AA', desc: 'Rightwards Arrow with Hook' },
                        //             // { code: '21B1', desc: 'Upwards Arrow with Tip Rightwards' },
                        //             // { code: '21B3', desc: 'Downwards Arrow with Tip Rightwards' },
                        //             // { code: '21BA', desc: 'Anticlockwise Open Circle Arrow' },
                        //             // { code: '21BB', desc: 'Clockwise Open Circle Arrow' },
                        //             // { code: '27F5', desc: 'Long Leftwards Arrow' },
                        //             // { code: '27F6', desc: 'Long Rightwards Arrow' },
                        //             // { code: '27F7', desc: 'Long Left Right Arrow' },
                        //             // { code: '27F8', desc: 'Long Leftwards Double Arrow' },
                        //             // { code: '27F9', desc: 'Long Rightwards Double Arrow' },
                        //             // { code: '27FA', desc: 'Long Left Right Double Arrow' }
                        //         ]
                        //     },
                        //     {
                        //         id: 'blogging',
                        //         name: 'Blogging Essentials',
                        //         code: '1F4DD',
                        //         emoticons: [
                        //             { code: '270D', desc: 'Writing Hand' },
                        //             { code: '1F58A', desc: 'Pen' },
                        //             { code: '1F58B', desc: 'Fountain Pen' },
                        //             { code: '1F4DD', desc: 'Memo' },
                        //             { code: '1F4C4', desc: 'Document' },
                        //             { code: '1F4D1', desc: 'Bookmark Tabs' },
                        //             { code: '1F4DA', desc: 'Books' },
                        //             { code: '1F4A1', desc: 'Light Bulb' },
                        //             { code: '2139', desc: 'Information Source' },
                        //             { code: '2705', desc: 'Check Mark' },
                        //             { code: '1F6D1', desc: 'Stop Sign' },
                        //             { code: '1F4C8', desc: 'Chart Increasing' },
                        //             { code: '1F4C9', desc: 'Chart Decreasing' },
                        //             { code: '1F4CA', desc: 'Bar Chart' },
                        //             { code: '1F4CB', desc: 'Clipboard' },
                        //             { code: '1F9EE', desc: 'Abacus' },
                        //             { code: '23F0', desc: 'Alarm Clock' },
                        //             { code: '1F4C5', desc: 'Calendar' },
                        //             { code: '1F5D3', desc: 'Tear-Off Calendar' },
                        //             { code: '1F310', desc: 'Globe with Meridians' },
                        //             { code: '1F517', desc: 'Link' },
                        //             { code: '1F4CE', desc: 'Paperclip' },
                        //             { code: '1F4E7', desc: 'Email' },
                        //             { code: '1F914', desc: 'Thinking Face' },
                        //             { code: '1F9E0', desc: 'Brain' },
                        //             { code: '1F4AD', desc: 'Thought Balloon' },
                        //             { code: '1F50D', desc: 'Magnifying Glass' },
                        //             { code: '🎯', desc: 'Target' }
                        //         ]
                        //     }
                        // ]
                    }}
                />
            </div>
        )
    }

    return (
        <div className={`grid ${showOutline ? 'grid-cols-2' : 'grid-cols-1'} pr-8 gap-4`}>
            <div className="rounded-2xl p-8">
                <div className="mt-1" id="blog-detail">
                    <label className="text-[#02347D] font-bold" htmlFor="blog-content">Blog Content</label>
                    <div className="p-4 flex gap-4">
                        <button
                            type="button"
                            className="py-2 rounded-lg font-bold w-40 bg-blue-500 text-white"
                            onClick={() => setShowOutline(!showOutline)}
                        >
                            {showOutline ? "Hide Outline" : "Show Outline"}
                        </button>
                        <button type="button" onClick={() => setViewChanges(true)} className="py-2 rounded-lg font-bold w-40 bg-blue-500 text-white">
                            View Blog
                        </button>
                    </div>
                    {FroalaEditor()}
                </div>
            </div>

            <div className="fixed top-0 left-0 w-full h-full bg-white z-50" style={{ display: showOutline ? 'block' : 'none' }} id="outline-container">
                <div className="rounded-2xl p-8 h-screen overflow-y-auto">
                    <div className="mt-1" id="blog-detail">
                        <div className="flex justify-between items-center">
                            <label className="text-[#02347D] font-bold" htmlFor="blog-content">Blog Content</label>
                            <div className="p-4 flex gap-4">
                                <button type="button" onClick={() => setViewChanges(true)} className="py-2 rounded-lg font-bold w-40 bg-blue-500 text-white">
                                    View Blog
                                </button>
                                <button
                                    type="button"
                                    className="py-2 rounded-lg font-bold w-40 bg-blue-500 text-white"
                                    onClick={() => setShowOutline(!showOutline)}
                                >
                                    {showOutline ? "Hide Outline" : "Show Outline"}
                                </button>
                            </div>
                        </div>
                        <button type="button" onClick={() => setLayout(true)} className="py-2 mb-4 rounded-lg font-bold w-40 bg-blue-500 text-white">
                            Layout
                        </button>
                        <div className="flex items-start gap-4 ">
                            {FroalaEditor()}
                            <div className="mb-10 rounded-2xl p-4 w-1/3 h-screen" style={{ boxShadow: "0px 4px 32px 0px #4479CE29" }}>
                                <p className="text-2xl font-bold mb-4">Outline</p>
                                <div className="timeline-container h-full overflow-auto">
                                    {headings.length > 0 ? (
                                        <ul className="timeline ">
                                            {headings.map((heading, index) => (
                                                <li key={index} className="timeline-item">
                                                    <div
                                                        style={{ marginLeft: `${(heading.level - 1) * 20}px` }}
                                                        className="timeline-content flex justify-between items-center p-2 bg-gray-100 rounded-lg"
                                                    >
                                                        <div className="flex gap-4">
                                                            <span className="font-bold text-blue-600">
                                                                {heading.tag}
                                                            </span>
                                                            <span className="text-ellipsis overflow-hidden whitespace-nowrap max-w-xs">
                                                                {heading.text}
                                                            </span>
                                                        </div>
                                                        <span className="text-gray-600 text-sm">
                                                            ({heading.wordCount} words)
                                                        </span>
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p className="text-gray-500">No headings found.</p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <Drawer
                    anchor="right" // Default anchor; adjust if needed (e.g., 'left', 'top')
                    open={viewChanges}
                    onClose={() => setViewChanges(false)}
                >
                    <ViewChanges blog={model} setViewChanges={setViewChanges} />
                </Drawer>

                {/* Drawer for Layout */}
                <Drawer
                    anchor="right" // Default anchor; adjust if needed
                    open={layout}
                    onClose={() => setLayout(false)}
                >
                    {outLine()}
                </Drawer>
            </div>
        </div >
    );
}