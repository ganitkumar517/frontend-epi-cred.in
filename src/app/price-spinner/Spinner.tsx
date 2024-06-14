'use client'
import React, { useState } from "react";
import WheelComponent from "./WheelComponent"
// import "react-wheel-of-prizes/dist/index.css";
import "./styles.css";
import Confetti from "react-confetti";

const Spinner: React.FC = () => {
    const [portal, setPortal] = useState(false);
    const [show, setShow] = useState<string | false>(false);

    const segments = [
        'Better luck next time',
        '10% subsidy on loan amount',
        'Noise cancellation earphones worth ₹2,999',
        'Jackpot',
        'Free visa assistance',
        'Better luck next time',
        '3 months Netflix subscription',
        'Sunglasses worth ₹2,999',
        'Free guidance Travel bag',
        '₹1000 off on Air tickets',
        'Amazon gift card worth ₹500',
        'Jackpot'
    ];

    const weelColors = () => {
        const arr: [string, string][] = [];
        const colors: [string, string][] = [
            ["#4459CC", "#FF5184"],
            ["#FFFFFF", "#FFFFFF"],
        ];
        segments.forEach(() => {
            const color = colors.shift()!;
            arr.push(color);
            colors.push(color);
        });
        return arr;
    };

    const segColors = weelColors();

    const onFinished = (winner: string) => {
        setPortal(false);
        setShow(winner);
    };

    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                paddingTop: "150px",
                paddingBottom: "150px",
            }}
        >
            {show && <Confetti width={1600} height={1019} />}
            <WheelComponent
                segments={segments}
                segColors={segColors}
                winningSegment={"8"}
                onFinished={onFinished}
                primaryColor="#1028A4"
                contrastColor={["white"]}
                textColor={["white", 'black']}
                buttonText="Play"
                isOnlyOnce={false}
            />

            {show && (
                <div className="box">
                    <div className="imageBox"></div>
                    <h2 className="titleWin">
                        CONGRATULATIONS!!! YOU HAVE WON {show} !!!
                    </h2>
                    <div className="closeContainer">
                        <button
                            className="closepankaj"
                            onClick={() => setShow(false)}
                        >
                            OK
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Spinner;
