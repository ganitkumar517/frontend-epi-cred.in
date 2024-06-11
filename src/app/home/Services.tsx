import React from 'react'
import Education_Icon from '../../../public/services/Education-icon.svg'
import Bank_AccountIcon from '../../../public/services/Bank-acc-icon.svg'
import ScholarShipIcon from '../../../public/services/Scholarship-icon.svg'
import BlockAccountIcon from '../../../public/services/Block-acc-icon.svg'
import GICIcon from '../../../public/services/GIC-icon.svg'
import AdmissionIcon from '../../../public/services/Admission-icon.svg'
import Credit_CardIcon from '../../../public/services/Credit-card-icon.svg'
import AccomodationIcon from '../../../public/services/Accomdation.svg'
import Forex_CardIcon from '../../../public/services/Forex-card-icon.svg'
import InsuranceIcon from '../../../public/services/Insurance-icon.svg'
import Forex_TransfersIcon from '../../../public/services/Forex-transfer-icon.svg'
import Flight_TicketIcon from '../../../public/services/Flight-tickets.svg'
import Sim_CardIcon from '../../../public/services/Sim-card-icon.svg'
import Image from 'next/image'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import HighLighter from '../../../public/vectors/ServiceHighlight.svg'

export default function Services() {
    return (
        <div className='flex justify-center items-center flex-col py-28 px-32'>
            <div className='text-center mb-28 relative'>
                <span className='font-bold text-4xl'>
                    Our
                    <span className='text-primary-300 ml-2'>Services</span>
                </span>
                <Image src={HighLighter} className='absolute -right-5 -top-2' />
            </div>
            <div className='columns-4 space-y-6 space-x-0 w-[1192px]'>
                <div className='rounded-10 relative bg-primary-300 h-[600px] w-[280px] p-4'>
                    <div className='flex flex-col justify-between h-full w-full'>
                        <div className='flex justify-center items-center flex-col gap-10 pt-10'>
                            <Image src={Education_Icon} />
                            <p className='font-bold text-3xl text-white text-center'>Education Loan</p>
                        </div>
                        <div className='flex justify-end items-center pr-5 pb-4 cursor-pointer'>
                            <span className='text-[#E0E0E0] mr-2 font-bold'>Explore Loan Offers</span>
                            <ArrowForwardIcon className='text-white h-9 w-9' />
                        </div>
                    </div>
                </div>
                <div className='rounded-10 relative bg-[#FAD9FF] border border-[#ED8AFF] w-[280px] h-[300px] p-4'>
                    <div className='flex flex-col justify-between h-full w-full'>
                        <div className='flex justify-center items-center flex-col gap-10 pt-2'>
                            <Image src={GICIcon} />
                            <p className='font-bold text-xl text-black text-center'>Guaranteed Investment Certificate (Canada)</p>
                        </div>
                        <div className='flex justify-end items-center pr-5 pb-4 cursor-pointer text-primary-300 '>
                            <span className=' mr-2 font-bold'>Explore Options</span>
                            <ArrowForwardIcon className=' h-9 w-9' />
                        </div>
                    </div>
                </div>
                <div className='rounded-10 relative bg-[#E4F6D7] border border-[#61E35F] w-[280px] h-[300px] p-4'>
                    <div className='flex flex-col justify-between h-full w-full'>
                        <div className='flex justify-center items-center flex-col gap-10 pt-2'>
                            <Image src={Forex_CardIcon} />
                            <p className='font-bold text-2xl text-black text-center'>Forex Card</p>
                        </div>
                        <div className='flex justify-end items-center pr-5 pb-4 cursor-pointer text-primary-300'>
                            <span className=' mr-2 font-bold'>Explore Options</span>
                            <ArrowForwardIcon className=' h-9 w-9' />
                        </div>
                    </div>
                </div>
                <div className='rounded-10 relative bg-[#FAD9FF] border border-[#ED8AFF] w-[280px] h-[300px] p-4'>
                    <div className='flex flex-col justify-between h-full w-full'>
                        <div className='flex justify-center items-center flex-col gap-10 pt-4'>
                            <Image src={BlockAccountIcon} />
                            <p className='font-bold text-xl text-black text-center'>Block Account (Germany)</p>
                        </div>
                        <div className='flex justify-end items-center pr-5 pb-4 cursor-pointer text-primary-300'>
                            <span className=' mr-2 font-bold'>Explore Options</span>
                            <ArrowForwardIcon className=' h-9 w-9' />
                        </div>
                    </div>
                </div>
                <div className='rounded-10 relative bg-[#109E90] w-[280px] h-[600px] p-4'>
                    <div className='flex flex-col justify-between h-full w-full'>
                        <div className='flex justify-center items-center flex-col gap-10 pt-10'>
                            <Image src={AdmissionIcon} />
                            <p className='font-bold text-3xl text-white text-center'>Admission Abroad</p>
                        </div>
                        <div className='flex justify-end items-center pr-5 pb-4 cursor-pointer'>
                            <span className='text-[#E0E0E0] mr-2 font-bold'>Explore Universities</span>
                            <ArrowForwardIcon className='text-white h-9 w-9' />
                        </div>
                    </div>
                </div>
                <div className='rounded-10 relative bg-[#FAD9FF] border border-[#ED8AFF] w-[280px] h-[300px] p-4'>
                    <div className='flex flex-col justify-between h-full w-full'>
                        <div className='flex justify-center items-center flex-col gap-10 pt-2'>
                            <Image src={InsuranceIcon} />
                            <p className='font-bold text-2xl text-white text-center'>Insurance</p>
                        </div>
                        <div className='flex justify-end items-center pr-5 pb-4 cursor-pointer text-primary-300'>
                            <span className=' mr-2 font-bold'>Explore Options</span>
                            <ArrowForwardIcon className='h-9 w-9' />
                        </div>
                    </div>
                </div>
                <div className='rounded-10 relative bg-[#66C2FF] w-[280px] h-[600px] p-4'>
                    <div className='flex flex-col justify-between h-full w-full'>
                        <div className='flex justify-center items-center flex-col gap-10 pt-10'>
                            <Image src={ScholarShipIcon} />
                            <p className='font-bold text-3xl text-white text-center'>Scholarships</p>
                        </div>
                        <div className='flex justify-end items-center pr-5 pb-4 cursor-pointer'>
                            <span className='text-[#E0E0E0] mr-2 font-bold'>Apply Now</span>
                            <ArrowForwardIcon className='text-white h-9 w-9' />
                        </div>
                    </div>
                </div>
                <div className='rounded-10 relative bg-[#E4F6D7] border border-[#61E35F] w-[280px] h-[300px] p-4'>
                    <div className='flex flex-col justify-between h-full w-full'>
                        <div className='flex justify-center items-center flex-col gap-10 pt-2'>
                            <Image src={Credit_CardIcon} />
                            <p className='font-bold text-2xl text-black text-center'>Credit Card</p>
                        </div>
                        <div className='flex justify-end items-center pr-5 pb-4 cursor-pointer text-primary-300'>
                            <span className=' mr-2 font-bold'>Explore Options</span>
                            <ArrowForwardIcon className='h-9 w-9' />
                        </div>
                    </div>
                </div>
                <div className='rounded-10 relative bg-[#EBEDF0] border border-[#B8D5FF] w-[280px] h-[300px] p-4'>
                    <div className='flex flex-col justify-between h-full w-full'>
                        <div className='flex justify-center items-center flex-col gap-10 pt-2'>
                            <Image src={Forex_TransfersIcon} />
                            <p className='font-bold text-2xl text-black text-center'>Forex Transfers</p>
                        </div>
                        <div className='flex justify-end items-center pr-5 pb-4 cursor-pointer text-primary-300'>
                            <span className='mr-2 font-bold'>Explore Options</span>
                            <ArrowForwardIcon className=' h-9 w-9' />
                        </div>
                    </div>
                </div>
                <div className='rounded-10 relative bg-[#FAD9FF] border border-[#ED8AFF] w-[280px] h-[300px] p-4'>
                    <div className='flex flex-col justify-between h-full w-full'>
                        <div className='flex justify-center items-center flex-col gap-10 pt-4'>
                            <Image src={Bank_AccountIcon} />
                            <p className='font-bold text-xl text-white text-center'>Bank Account</p>
                        </div>
                        <div className='flex justify-end items-center pr-5 pb-4 cursor-pointer text-primary-300'>
                            <span className=' mr-2 font-bold'>Explore Options</span>
                            <ArrowForwardIcon className=' h-9 w-9' />
                        </div>
                    </div>
                </div>
                <div className='rounded-10 relative bg-[#F0B827] w-[280px] h-[600px] p-4'>
                    <div className='flex flex-col justify-between h-full w-full'>
                        <div className='flex justify-center items-center flex-col gap-10 pt-10'>
                            <Image src={AccomodationIcon} />
                            <p className='font-bold text-3xl text-white text-center'>Accomodations</p>
                        </div>
                        <div className='flex justify-end items-center pr-5 pb-4 cursor-pointer'>
                            <span className='text-[#E0E0E0] mr-2 font-bold'>Find Place</span>
                            <ArrowForwardIcon className='text-white h-9 w-9' />
                        </div>
                    </div>
                </div>
                <div className='rounded-10 relative bg-[#E4F6D7] border border-[#61E35F] w-[280px] h-[128px]'>
                    <div className='flex justify-between h-full w-full'>
                        <div className='flex justify-center flex-col gap-1 pl-4'>
                            <p className='font-bold text-base text-black text-start'>Flight Tickets</p>
                            <div className='flex justify-end items-center pr-5 pb-4 cursor-pointer text-primary-300'>
                                <span className=' mr-2 font-bold'>Book Now</span>
                                <ArrowForwardIcon className='h-9 w-9' />
                            </div>
                        </div>
                        <Image src={Flight_TicketIcon} />
                    </div>
                </div>
                <div className='rounded-10 relative bg-[#EBEDF0] border border-[#B8D5FF] w-[280px] h-[150px]'>
                    <div className='flex justify-between h-full w-full'>
                        <div className='flex justify-center flex-col gap-1 pl-4'>
                            <p className='font-bold text-base text-black text-start'>Sim Card</p>
                            <div className='flex justify-end items-center pr-5 pb-4 cursor-pointer text-primary-300'>
                                <span className=' mr-2 font-bold'>Apply Now</span>
                                <ArrowForwardIcon className=' h-9 w-9' />
                            </div>
                        </div>
                        <Image src={Sim_CardIcon} />
                    </div>
                </div>
            </div>

        </div>
    )
}
