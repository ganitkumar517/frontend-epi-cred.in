'use client';
import React, { useState, useEffect } from "react";
import WheelComponent from "./WheelComponent";
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import Confetti from "react-confetti";
import ClaimFormDialog from "../ClaimFormDialog";
import Image from "next/image";

const Spinner = ({ setShowConfetti }: { setShowConfetti: any }) => {
    const [prize, setPrize] = useState<string | null>(null);
    const [showPrizeDialog, setShowPrizeDialog] = useState<boolean>(false);
    const [formDialogOpen, setFormDialogOpen] = useState<boolean>(false);
    const [canSpin, setCanSpin] = useState<boolean>(true);

    useEffect(() => {
        const storedPrize = localStorage.getItem("prize");
        const storedDate = localStorage.getItem("spinDate");

        if (storedPrize && storedDate) {
            const spinDate = new Date(storedDate);
            const currentDate = new Date();
            const diffInDays = (currentDate.getTime() - spinDate.getTime()) / (1000 * 60 * 60 * 24);

            if (diffInDays < 2) {
                setPrize(storedPrize);
                setCanSpin(false);
            }
        }
    }, []);

    const handleSpinFinish = (winner: string) => {
        setPrize(winner);
        setShowPrizeDialog(true);
        setCanSpin(false);
        localStorage.setItem("prize", winner);
        localStorage.setItem("spinDate", new Date().toISOString());
    };

    const handleClaimClick = () => {
        setShowPrizeDialog(false);
        setFormDialogOpen(true);
    };

    const handleFormClose = (formSubmitted: boolean) => {
        setFormDialogOpen(false);

        // If form is submitted, clear localStorage and reset state
        if (formSubmitted) {
            localStorage.removeItem("prize");
            localStorage.removeItem("spinDate");
            setPrize(null);
            setCanSpin(true);
        }
    };

    const segments = [
        'Better luck next time',
        'Spotify subscription',
        'Earphones',
        'Free Loan guidance',
        'Free Visa assistance',
        'Smart Watch',
        'Netflix subscription',
        'Sunglasses',
        'Travel bag',
        '₹1000 off on Air tickets',
        'Amazon gift card',
        'Study Table',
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

    useEffect(() => {

        setShowConfetti(showPrizeDialog && prize !== 'Better luck next time' && !formDialogOpen)

    }, [showPrizeDialog, formDialogOpen])
    return (
        <div className="flex flex-col items-center">
            {canSpin ? (
                <div className="my-[-150px] sm:my-0">
                    <WheelComponent
                        segments={segments}
                        segColors={segColors}
                        winningSegment={"8"}
                        onFinished={handleSpinFinish}
                        primaryColor="#1028A4"
                        contrastColor={["white"]}
                        textColor={["white", "black"]}
                        buttonText="Spin"
                        isOnlyOnce={false}
                    />

                </div>
            ) : (
                <div className="scale-150 md:scale-100 mb-6 flex justify-center items-center  mt-4 my-[-130px] sm:my-0 ">
                    {prize === 'Better luck next time' ? (
                        <div className="flex flex-col gap-4 items-center text-lg font-bold text-black">
                            <Image src='/category/better-luck.svg' width={300} height={300} alt="betterluck" />
                            <p>Better luck next time! You can try again now.</p>
                            <button
                                className="mt-4 bg-custom-effect text-white py-2 px-4 rounded-lg font-semibold hover:scale-105 transition-custom"
                                onClick={() => setCanSpin(true)}
                            >
                                Spin Again
                            </button>
                        </div>
                    ) : (
                        <div className="flex flex-col gap-4 items-center text-lg font-bold text-black">
                            <Image src='/category/reward.svg' width={300} height={300} alt="reward" />
                            <p>You won: {prize}</p>
                            <button
                                className="bg-custom-effect text-white py-3 px-6 w-full rounded-lg font-bold hover:scale-105 transition-custom"
                                onClick={handleClaimClick}
                            >
                                Claim
                            </button>
                        </div>
                    )}
                </div>
            )}

            <Dialog
                open={showPrizeDialog}
                onClose={() => setShowPrizeDialog(false)}
                aria-labelledby="prize-dialog-title"
                aria-describedby="prize-dialog-description"
            >
                <DialogContent>
                    <DialogContentText id="prize-dialog-description">
                        <div className="text-center">
                            {prize === 'Better luck next time' ? (
                                <div>
                                    <h2 className="font-bold text-lg text-black py-3">
                                        Better luck next time! Don't give up, keep trying!
                                    </h2>
                                    <button
                                        className="mt-4 bg-custom-effect text-white py-2 px-4 rounded-lg font-semibold hover:scale-105 transition-custom"
                                        onClick={() => setShowPrizeDialog(false)}
                                    >
                                        Close
                                    </button>
                                </div>
                            ) : (
                                <div className="">
                                    <h2 className="font-bold text-lg text-black py-2">
                                        CONGRATULATIONS!!! YOU HAVE WON!!!
                                    </h2>
                                    <p className="text-lg py-2">You won: {prize}</p>
                                    <button
                                        className="bg-custom-effect text-white py-3 px-6 w-full rounded-lg font-bold hover:scale-105 transition-custom"
                                        onClick={handleClaimClick}
                                    >
                                        Claim
                                    </button>
                                </div>
                            )}
                        </div>
                    </DialogContentText>
                </DialogContent>
            </Dialog>

            {/* Claim Form Dialog */}
            <ClaimFormDialog
                isShow={formDialogOpen}
                onClose={handleFormClose}
                prize={prize || undefined}
                leadBySource="spin-wheel"
            />

        </div>
    );
};

export default Spinner;
