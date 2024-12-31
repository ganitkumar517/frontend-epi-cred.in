'use client'
import React, { useState } from "react";
import WheelComponent from "./WheelComponent"
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import "./styles.css";
import Confetti from "react-confetti";
import { Button } from "@mui/material";
import ClaimFormDialog from "../ClaimFormDialog";

const Spinner: React.FC = () => {
    const [portal, setPortal] = useState(false);
    const [show, setShow] = useState<string | false>(false);
    const [dialogOpen, setDialogOpen] = useState<boolean | false>(false);

    const claimPrice = () => {
        setShow(false)
        setDialogOpen(true)
    }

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
            }}
        >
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
            <ClaimFormDialog isShow={dialogOpen} />
            <Dialog
                open={!!show}
                onClose={() => setShow(false)}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                className="z-[100002]"
            >
                <DialogContent className='' sx={{ height: 300, width: 600 }} >
                    <DialogContentText id="alert-dialog-description" className="h-full">
                        <div className="text-center flex justify-between flex-col h-full">
                            {show === 'Better luck next time' ? (
                                <h2 className="font-bold text-lg text-black">
                                    Better luck next time! Don't give up, keep trying!
                                </h2>
                            ) : (
                                <h2 className="font-bold text-lg text-black">
                                    CONGRATULATIONS!!! YOU HAVE WON!!!
                                </h2>
                            )}
                            <p className="text-xl font-bold text-black text-center">{show}</p>
                            <div className="">
                                {show && show === 'Better luck next time' ? (
                                    <button
                                        className='bg-custom-effect text-white py-3 px-6 w-full rounded-lg font-bold' color="primary"
                                        onClick={() => setShow(false)}
                                    >
                                        OK
                                    </button>
                                ) : (
                                    <button
                                        className='bg-custom-effect text-white py-3 px-6 w-full rounded-lg font-bold  hover:scale-105 transition-custom' color="primary"
                                        onClick={claimPrice}
                                    >
                                        Claim
                                    </button>
                                )}
                            </div>
                        </div>
                    </DialogContentText>
                </DialogContent>
            </Dialog>
            {show && show !== 'Better luck next time' && (
                <div className="fixed top-0 left-0 w-full h-full z-[100003] pointer-events-none">
                    <Confetti width={window.innerWidth} height={window.innerHeight} numberOfPieces={300} />
                </div>
            )}
        </div>
    );
};

export default Spinner;
