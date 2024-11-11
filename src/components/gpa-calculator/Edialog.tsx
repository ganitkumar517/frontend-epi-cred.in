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

interface EdialogProps {
    children: React.ReactNode;
    value: number;
}

const Edialog: React.FC<EdialogProps> = ({ value, children }) => {
    const [open, setOpen] = React.useState<boolean>(false);
    const [displayedValue, setDisplayedValue] = React.useState<number>(0);
    const [showConfetti, setShowConfetti] = React.useState<boolean>(false);
    const router = useRouter();

    React.useEffect(() => {
        if (open) {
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
    }, [open, value]);

    const handleClickOpen = () => {
        setOpen(true);
        setShowConfetti(true);
        setTimeout(() => {
            setShowConfetti(false);
        }, 10000);
    };

    const handleClose = () => {
        setOpen(false);
        setShowConfetti(false);
    };

    return (
        <>
            {showConfetti && value > 2.5 && (
                <div className="fixed top-0 left-0 w-full h-full z-[100000] pointer-events-none">
                    <Confetti width={window.innerWidth} height={window.innerHeight} numberOfPieces={300} />
                </div>
            )}
            <div onClick={handleClickOpen}>
                {children}
            </div>
            <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
                className='!mt-16 !md:mt-0'
            >
                <DialogContent className='bg-primary-50'>
                    <DialogContentText id="alert-dialog-description">
                        <div className='flex sm:flex-row flex-col sm:gap-20'>
                            <div className='flex mb-10 md:hidden justify-end cursor-pointer' onClick={handleClose}>
                                <Image src={CrossIcon} alt="Close" />
                            </div>
                            <div className='w-full'>
                                <div className='sm:text-2xl text-xl text-center text-[#3A3A3A]'>Your calculated GPA is</div>
                                <div className='sm:relative h-[350px] md:h-[250px]'>
                                    <Image src={GpaRambo} alt="GPA Result" />
                                    <div className='text-center relative md:top-[-120px] top-[-140px] left-2'>
                                        <h2 className='font-bold text-[#3A3A3A] text-5xl'>{displayedValue.toFixed(2)}</h2>
                                        <p className='text-neutral-500 text-3xl'>out of 4</p>
                                    </div>
                                </div>
                                <div className='text-center'>
                                    <h2 className='font-bold text-[#3A3A3A] text-2xl'>{value < 2.5 ? "Don't Worry" : "Congratulations"}</h2>
                                    <p className='text-neutral-500 text-sm'>{value < 2.5 ? "Your average score will not be a hindrance in pursuit of education loan." : "You’ve a good score!"}</p>
                                </div>
                            </div>
                            <div>
                                <div className='hidden md:flex justify-end cursor-pointer' onClick={handleClose}>
                                    <Image src={CrossIcon} alt="Close" />
                                </div>
                                <div className='flex flex-col justify-between gap-10'>
                                    <div className='flex flex-col justify-center items-center gap-2'>
                                        <Image src={WinnerIcon} alt="Winner" />
                                        <p>You can check eligibility & get education loan at best interest rate.</p>
                                    </div>
                                    <div className='flex justify-center items-center' onClick={() => router.push('/check-eligibility')}>
                                        <DialogActions>
                                            <button className='bg-primary-300 p-3 rounded-lg'>Apply Now</button>
                                        </DialogActions>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </DialogContentText>
                </DialogContent>
            </Dialog>
        </>
    );
}

export default Edialog;