import * as React from 'react';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import GpaRambo from '../../../public/image/GpaResultRambo.svg';
import Image from 'next/image';
import CrossIcon from '../../../public/image/Cross-icon.svg';
import WinnerIcon from '../../../public/image/winner.svg';
import { useRouter } from "next/navigation";
import Confetti from 'react-confetti';
import CloseIcon from '@mui/icons-material/Close';
import ProgressGauge from './ProgressGauge'

interface EdialogProps {
    value: number;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

const ResultDialog: React.FC<EdialogProps> = ({ value, isOpen, setIsOpen }) => {
    const [displayedValue, setDisplayedValue] = React.useState<number>(0);
    const [showConfetti, setShowConfetti] = React.useState<boolean>(false);
    const router = useRouter();



    React.useEffect(() => {
        if (isOpen) {
            let counter = 0;
            const interval = setInterval(() => {
                if (counter < value) {
                    counter += 0.2;
                    setDisplayedValue(Math.min(counter, value));
                } else {
                    clearInterval(interval);
                }
            }, 50);
            return () => clearInterval(interval);
        }
    }, [isOpen, value]);

    const handleClose = () => {
        setIsOpen(false);
        setShowConfetti(false);
    };

    return (
        <>
            {showConfetti && value > 6 && (
                <div className="fixed top-0 left-0 w-full h-full z-[100000] pointer-events-none">
                    <Confetti width={window.innerWidth} height={window.innerHeight} numberOfPieces={300} />
                </div>
            )}
            <Dialog
                open={isOpen}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                className='!mt-16 !md:mt-0'
            >
                <DialogContent style={{ background: 'linear-gradient(180deg, #390342 0%, #021339 100%)' }}>
                    <DialogContentText id="alert-dialog-description">
                        <div className='flex sm:flex-row flex-col sm:gap-20'>
                            <div className='flex mb-10 md:hidden justify-end cursor-pointer'>
                                <div className='cursor-pointer p-1 bg-white text-black rounded-lg' onClick={handleClose}>
                                    <CloseIcon />
                                </div>
                            </div>
                            <div className='w-full'>
                                <div className='sm:text-2xl text-xl text-center text-white'>Your loan eligibility score is </div>
                                <div className='sm:relative h-[350px] md:h-[250px] flex justify-center items-center'>
                                    {/* <Image src={GpaRambo} alt="GPA Result" />
                                    <div className='text-center relative md:top-[-120px] xs:top-[-140px] top-[-100px] left-2'>
                                        <h2 className='font-bold text-[#3A3A3A] sm:text-5xl text-3xl'>{displayedValue.toFixed(2)}</h2>
                                        <p className='text-neutral-500 sm:text-3xl text-xl'>out of 10</p>
                                    </div> */}
                                    <ProgressGauge value={value * 10} />
                                </div>

                            </div>
                            <div>
                                <div className='hidden md:flex justify-end '>
                                    <div className='cursor-pointer p-1 bg-white text-black rounded-lg' onClick={handleClose}>
                                        <CloseIcon />
                                    </div>
                                </div>
                                <div className='flex flex-col justify-between py-10 gap-10'>
                                    <div className='flex flex-col justify-center items-center gap-2'>
                                        <div className='text-center'>
                                            <h2 className='font-bold text-white text-2xl'>{value < 6 ? "Don't Worry" : "Congrats!"}</h2>
                                            <p className='text-white text-sm'>{value < 6 ? "Your average score will not be a hinderance in pursuit of education loan." : "You can get education loan at best interest rate."}</p>
                                        </div>
                                    </div>
                                    <div className='flex justify-center items-center' onClick={() => router.push('/success')}>
                                        <DialogActions>
                                            <button
                                                className="shin bg-custom-effect max-w-[400px] p-3 px-9 rounded-10  text-white font-bold hover:scale-105 transition-custom"
                                            >
                                                Apply Now
                                            </button>
                                        </DialogActions>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='text-white px-4 text-justify py-6'>
                            <p>{value < 6 ? "You are conditionally eligible for an education loan. Your application meets most criteria, but some areas, such as marks or collateral, may need improvement. Consider enhancing these aspects or providing additional documentation for better loan terms." : "Congratulations! You meet the eligibility criteria for an education loan. Your strong academic background, secured loan type, and co-applicant profile increase your chances of receiving a favorable loan offer. You can proceed with your loan application."}</p>
                        </div>
                    </DialogContentText>
                </DialogContent>
            </Dialog>
        </>
    );
}

export default ResultDialog;