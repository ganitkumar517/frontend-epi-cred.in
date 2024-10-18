import React, { useEffect, useState } from 'react';
import LeftConnecter from '../../../public/vectors/left-connectors-benefits.svg'
import RightConnecter from '../../../public/vectors/right-connectors-benefits.svg'
import CheckCircle from '../../../public/vectors/check-circle.svg'
import Image from 'next/image';

interface TextItemProps {
    text: string;
    position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'left' | 'right';
    index: number;
    list: any;
}
interface CircularLayoutProps {
    benefits: string[]; // List of benefits to be displayed
    bankName: string;   // Name of the bank
}
const TextItem: React.FC<TextItemProps> = ({ text, position, index, list }) => {
    const positionClasses = {
        'top-left': 'absolute top-1/4 left-0',
        'top-right': 'absolute top-1/4 right-0',
        'bottom-left': 'absolute bottom-1/4 left-0',
        'bottom-right': 'absolute bottom-1/4 right-0',
        'left': 'absolute -left-[10%] top-1/2 -translate-y-1/2',
        'right': 'absolute right-0 top-1/2 -translate-y-1/2',
    };

    return (
        <div className={`${positionClasses[position]} z-10`} style={{ boxShadow: list.includes(index) ? '0px 4px 32px 0px #4DFF0C29' : '' }}>
            <div className={` flex items-center text-start  max-w-[210px] p-4 pr-6 ${list.includes(index) ? "bg-custom-effect" : "bg-white"} border  rounded-2xl w-64 h-16`}>
                <p className={`text-xs ${list.includes(index) ? "text-white" : "text-gray-600"} leading-tight w-32`}>{text}</p>
                <div className="absolute -right-[10%] top-0 bottom-0">
                    <Image src={CheckCircle} alt='check-circle-icon' className=' w-16 h-16' />
                </div>
            </div>
        </div>
    );
};

const TextItemMobile: React.FC<TextItemProps> = ({ text, index, list }) => {


    return (
        <div className={`z-10`} style={{ boxShadow: list.includes(index) ? '0px 4px 32px 0px #4DFF0C29' : '' }}>
            <div className={`relative flex items-center text-start  max-w-full p-4 pr-6 ${list.includes(index) ? "bg-custom-effect" : "bg-white"} border  rounded-2xl w-full h-16`}>
                <p className={`text-xs ${list.includes(index) ? "text-white" : "text-gray-600"} leading-tight w-32`}>{text}</p>
                <div className="absolute -right-[5%] top-0 bottom-0">
                    <Image src={CheckCircle} alt='check-circle-icon' className=' w-16 h-16' />
                </div>
            </div>
        </div>
    );
};

const TextItemSecondMobile: React.FC<TextItemProps> = ({ text, position, index, list }) => {


    return (
        <div className={`z-10`} style={{ boxShadow: list.includes(index) ? '0px 4px 32px 0px #4DFF0C29' : '' }}>
            <div className={`relative flex items-center justify-end text-end max-w-full p-4 pl-8 ${list.includes(index) ? "bg-custom-effect text-white" : "bg-white"} border rounded-2xl w-full h-16`}>
                <div className="absolute -left-[5%] bottom-0 top-0">
                    <Image src={CheckCircle} alt='check-circle-icon' className='h-16 w-16' />
                </div>
                <p className={`text-xs max-w-[9.5rem]  ${list.includes(index) ? "text-white" : "text-gray-600"} leading-tight`}>{text}</p>
            </div>
        </div>
    );
};
const TextItemSecond: React.FC<TextItemProps> = ({ text, position, index, list }) => {
    const positionClasses = {
        'top-left': 'absolute top-1/4 left-0',
        'top-right': 'absolute top-1/4 right-0',
        'bottom-left': 'absolute bottom-1/4 left-0',
        'bottom-right': 'absolute bottom-1/4 right-0',
        'left': 'absolute left-0 top-1/2 -translate-y-1/2',
        'right': 'absolute -right-[10%] top-1/2 -translate-y-1/2',
    };

    return (
        <div className={`${positionClasses[position]} z-10`} style={{ boxShadow: list.includes(index) ? '0px 4px 32px 0px #4DFF0C29' : '' }}>
            <div className={`relative flex items-center justify-end text-end max-w-[210px] p-4 pl-8 ${list.includes(index) ? "bg-custom-effect text-white" : "bg-white"} border rounded-2xl w-64 h-16`}>
                <div className="absolute -left-[10%] bottom-0 top-0">
                    <Image src={CheckCircle} alt='check-circle-icon' className='h-16 w-16' />
                </div>
                <p className={`text-xs max-w-[9.5rem]  ${list.includes(index) ? "text-white" : "text-gray-600"} leading-tight`}>{text}</p>
            </div>
        </div>
    );
};
const CircularLayout: React.FC<CircularLayoutProps> = ({ benefits, bankName }) => {
    const [numbers, setNumbers] = useState<number[]>([]);

    const handleClick = () => {
        let count = 1;
        const tempNumbers: number[] = [];

        const interval = setInterval(() => {
            if (count <= 6) {
                tempNumbers.push(count);
                setNumbers([...tempNumbers]);
                count++;
            } else {
                clearInterval(interval);
                setTimeout(() => setNumbers([]), 1000);
            }
        }, 1000);
    };
    console.log(numbers, "this js")

    return (
        <div>
            <div className='w-full text-center py-10'>
                <h1 className='md:text-3xl text-2xl font-bold text-gradient text-gradient '>Benefits of {bankName}</h1>
            </div>
            <div className="hidden relative mx-auto md:w-[600px] xl:w-[900px] lg:w-[800px] h-[600px] md:flex items-center justify-center">
                <div className="absolute inset-0  " />
                <TextItem text={benefits[0]} list={numbers} index={6} position="top-left" />
                <TextItem text={benefits[1]} list={numbers} index={5} position="left" />
                <TextItem text={benefits[2]} list={numbers} index={4} position="bottom-left" />
                <Image src={LeftConnecter} alt='left-connecter' className='absolute left-[10%] top-[30%] h-64 w-72' />
                <TextItemSecond text={benefits[3]} list={numbers} index={1} position="top-right" />
                <TextItemSecond text={benefits[4]} list={numbers} index={2} position="right" />
                <TextItemSecond text={benefits[5]} list={numbers} index={3} position="bottom-right" />
                <Image src={RightConnecter} alt='right-connecter' className='absolute right-[10%] top-[30%] h-64 w-72' />
                <button className="relative z-10 cursor-pointer hover:scale-110 max-w-64 min-w-40 bg-white text-[#02347D] px-8 py-4 rounded-xl font-bold shadow-md hover:shadow-lg transition-shadow" style={{ boxShadow: "0px 2.12px 16.97px 0px #DA00FF29" }} onClick={handleClick} disabled={numbers.length !== 0}>
                    {bankName}
                </button>
            </div>
            <div className='md:hidden flex flex-col gap-6 mx-10'>
                <TextItemMobile text={benefits[0]} list={numbers} index={6} position="top-left" />
                <TextItemSecondMobile text={benefits[1]} list={numbers} index={1} position="top-right" />
                <TextItemMobile text={benefits[2]} list={numbers} index={5} position="left" />
                <TextItemSecondMobile text={benefits[3]} list={numbers} index={2} position="right" />
                <TextItemMobile text={benefits[4]} list={numbers} index={4} position="bottom-left" />
                <TextItemSecondMobile text={benefits[5]} list={numbers} index={3} position="bottom-right" />
            </div>
        </div>
    );
};

export default CircularLayout;