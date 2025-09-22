"use client";

import { PopupButton } from "react-calendly";

export default function BecomePartner() {
    return (
        <div className="md:p-12 p-3" id="form">
            <div
                className="md:py-12 py-6 flex flex-col md:gap-12 gap-6 text-center rounded-2xl"
                style={{
                    background:
                        "linear-gradient(90deg, #F4F1FF 0%, #C1B0FF 100%)",
                }}
            >
                <div className="lg:text-5xl md:text-3xl text-base font-bold">
                    Let’s make education financing your next{" "}
                    <p
                        className="md:h-14 h-6"
                        style={{
                            background:
                                "linear-gradient(180deg, #6F00FF 0%, #36007C 100%)",
                            backgroundClip: "text",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                        }}
                    >
                        growth advantage
                    </p>
                </div>
                <div className="text-[10px] md:text-xl text-center flex flex-col gap-4">
                    <p>✅ Boost enrollments & revenue while supporting students</p>
                    <p>✅ Ensure timely fee payments with zero disruptions</p>
                </div>

                <PopupButton
                    url="https://calendly.com/simran-jakhar-epicred"
                    rootElement={document.body} // required
                    text="Become a Partner"
                    className="text-[#9747FF] md:text-xl text-xs md:py-3 md:px-8 px-6 py-2 bg-white rounded-xl max-w-60 mx-auto font-bold"
                />
            </div>
        </div>
    );
}
