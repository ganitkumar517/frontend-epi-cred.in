'use client'
import React from 'react'
const Education_Icon = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/services/o3prfk1av8codagwzuej"
const Bank_AccountIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/services/sxf9hf0oggqs0fg8pjax"
const ScholarShipIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/services/qx9bsxsm2zqmzyc39sze"
const BlockAccountIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/services/hrf7zsuqzptriurnsqz8"
const GICIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/services/w17prfdokaf5czimddkd"
const Credit_CardIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/services/ry9sjinamhtse4meez5g"
const Forex_CardIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/services/ydqknsubkmgryr7xnry2"
const InsuranceIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/services/nmqvch2reaecltg5kq8p"
const Forex_TransfersIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/services/aiazajsnxifhagqeipbc"
const Flight_TicketIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/services/hbscyxhyspk91ttnybey"
const Sim_CardIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/services/kxg96wscm5ewsv1esylp"
import Image from 'next/image'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Heading from '../home/Heading'
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
const AbroadEducationLoanIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/services/ikfdijsvkausru9a87uq"
const RefinancingIcon = "https://res.cloudinary.com/dydvnnl6r/image/upload/f_auto,q_auto/v1/services/yvpo5tmxqwpmnw4r3sz6"
import { useRouter } from 'next/navigation'

export default function OurServices() {
    const router = useRouter()
    const HandleOnClick = ({ children, route }: { children: any, route: string }) => {

        const onClickToggle = () => {
            router.push(`/services/${route.split(' ').join('-').toLowerCase()}`)
        }
        return <div onClick={onClickToggle} className='cursor-pointer'>{children}</div>
    }
    return (
        <div className="flex justify-center items-center flex-col py-20 md:px-10 lg:px-20 px-4"  >
            <Heading startText='Our' endText='Services' />
            <div className='hidden xl:block lg:hidden md:hidden'>
                <div className="columns-4 space-y-6 space-x-0 w-[1192px] mt-16  relative overflow-visible">
                    <HandleOnClick route="Abroad Education Loan">
                        <div className="rounded-2xl relative h-[600px] w-[280px] pt-10 pb-7 px-6 hover:scale-105 transform-gpu will-change-transform transition-custom" style={{ background: 'linear-gradient(180deg, #B568C8 0%, #7D271B 100%)' }}>
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-center items-center flex-col gap-12 pt-10">
                                    <Image className='!w-auto !h-auto' width={200} height={200} alt='Abroad Education Loan icons' src={AbroadEducationLoanIcon} />
                                    <p className="font-bold   text-3xl text-white w-[170px] text-center">
                                        Abroad Education Loan
                                    </p>
                                </div>
                                <div className="flex gap-3 items-center justify-start cursor-pointer" onClick={() => null}>
                                    <span className=" hover:underline  text-[#E0E0E0] font-bold text-xs">
                                        Explore Loan Offers
                                    </span>
                                    <ArrowForwardIcon className="text-white h-9 w-9" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="GIC">
                        <div className="rounded-2xl   transform-gpu will-change-transform  relative text-[#3A3A3A] bg-[#EBEDF0] border border-[#B8D5FF] w-[280px] h-[300px] px-6 pt-11 pb-6 hover:scale-105 transition-custom">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-center items-center flex-col gap-8">
                                    <Image className='!w-auto !h-auto' width={200} height={200} alt='Guaranteed Investment Certificate (Canada) icons' src={GICIcon} />
                                    <p className="font-bold   text-xl text-center">
                                        Guaranteed Investment Certificate (Canada)
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D] " onClick={() => null}>
                                    <span className=" hover:underline  font-bold text-xs">Explore Options</span>
                                    <ArrowForwardIcon className=" h-7 w-7" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Forex Card">
                        <div className="rounded-2xl   transform-gpu will-change-transform  relative bg-[#E4F6D7] border border-[#61E35F] w-[280px] h-[300px] pt-10 pb-6 px-6 hover:scale-105 transition-custom">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-center items-center flex-col gap-6">
                                    <Image width={150} height={120} alt=' Forex Card icons' src={Forex_CardIcon} />
                                    <p className="font-bold   text-2xl text-[#3A3A3A] text-center">
                                        Forex Card
                                    </p>
                                </div>
                                <div className="flex justify-start items-center cursor-pointer text-[#02347D]" onClick={() => null}>
                                    <span className=" hover:underline   mr-2 font-bold text-xs">Explore Options</span>
                                    <ArrowForwardIcon className=" h-7 w-7" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Block Account">
                        <div className="rounded-2xl  transform-gpu will-change-transform   relative bg-[#FAD9FF] border border-[#ED8AFF] w-[280px] h-[300px] pt-11 pb-6 px-6 hover:scale-105 transition-custom">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-center items-center flex-col gap-6">
                                    <Image className='!w-auto !h-auto' width={200} height={200} alt='Block Account (Germany) icons' src={BlockAccountIcon} />
                                    <p className="font-bold   text-xl w-[170px] text-[#3A3A3A] text-center">
                                        Block Account (Germany)
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                                    <span className=" hover:underline  font-bold text-xs">Explore Options</span>
                                    <ArrowForwardIcon className=" h-7 w-7" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Domestic Education Loan">
                        <div className="rounded-2xl   transform-gpu will-change-transform  relative w-[280px] h-[600px] pt-10 pb-7 px-6 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #109E90 0%, #063833 100%)' }}>
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-center items-center flex-col gap-12">
                                    <Image className='!w-auto !h-auto' width={200} height={200} alt='Domestic Education Loan icons' src={Education_Icon} />
                                    <p className="font-bold  text-3xl text-white text-center w-[185px]">
                                        Domestic Education Loan
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer" onClick={() => null}>
                                    <span className=" hover:underline  text-[#E0E0E0] font-bold text-xs">
                                        Explore Universities
                                    </span>
                                    <ArrowForwardIcon className="text-white h-9 w-9" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Health Insurance">
                        <div className="rounded-2xl   transform-gpu will-change-transform  relative bg-[#FAD9FF] border border-[#ED8AFF] w-[280px] h-[300px] pt-10 pb-7 px-6 hover:scale-105 transition-custom">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-center items-center flex-col gap-6">
                                    <Image className='!w-auto !h-auto' width={200} height={200} alt='Health Insurance icons' src={InsuranceIcon} />
                                    <p className="font-bold   text-2xl text-[#3A3A3A] text-center">
                                        Health Insurance
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                                    <span className=" hover:underline  text-xs font-bold">Explore Options</span>
                                    <ArrowForwardIcon className="h-7 w-7" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Scholarships">
                        <div className="rounded-2xl   transform-gpu will-change-transform  relative w-[280px] h-[600px] pt-10 pb-7 px-6 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #66C2FF 0%, #3D7499 100%)' }}>
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-center items-center flex-col gap-16">
                                    <Image className='!w-auto !h-auto' width={200} height={200} alt='Scholarships icons' src={ScholarShipIcon} />
                                    <p className="font-bold  h-20 text-3xl text-white text-center">
                                        Scholarships
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer" onClick={() => null}>
                                    <span className=" hover:underline  text-[#E0E0E0] font-bold text-xs">Apply Now</span>
                                    <ArrowForwardIcon className="text-white h-9 w-9" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Credit Card">
                        <div className="rounded-2xl  transform-gpu will-change-transform   relative bg-[#E4F6D7] border border-[#61E35F] w-[280px] h-[300px] pt-11 pb-7 px-6 hover:scale-105 transition-custom">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-center items-center flex-col gap-3">
                                    <Image className='!w-auto !h-auto' width={200} height={200} alt=' Credit Card icons' src={Credit_CardIcon} />
                                    <p className="font-bold   text-2xl text-[#3A3A3A] text-center">
                                        Credit Card
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                                    <span className=" hover:underline  font-bold text-xs">Explore Options</span>
                                    <ArrowForwardIcon className="h-7 w-7" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Travel Insurance">
                        <div className="rounded-2xl  transform-gpu will-change-transform   relative bg-[#EBEDF0] border border-[#B8D5FF] w-[280px] h-[300px] pt-10 pb-7 px-6 hover:scale-105 transition-custom">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-center items-center flex-col gap-10">
                                    <Image className='!w-auto !h-auto' width={200} height={200} alt='Travel Insurance icons' src={Forex_TransfersIcon} />
                                    <p className="font-bold   text-2xl text-[#3A3A3A] text-center">
                                        Travel Insurance
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                                    <span className=" hover:underline  font-bold text-xs">Explore Options</span>
                                    <ArrowForwardIcon className=" h-7 w-7" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Bank Account">
                        <div className="rounded-2xl   transform-gpu will-change-transform  relative bg-[#EBEDF0] border border-[#B8D5FF] w-[280px] h-[300px] pt-11 pb-7 px-6 hover:scale-105 transition-custom">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-center items-center flex-col gap-12">
                                    <Image className='!w-auto !h-auto' width={200} height={200} alt='Bank Account icons' src={Bank_AccountIcon} />
                                    <p className="font-bold   text-xl text-[#3A3A3A] text-center">
                                        Bank Account
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                                    <span className=" hover:underline  font-bold text-xs">Explore Options</span>
                                    <ArrowForwardIcon className=" h-7 w-7" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Refinancing">
                        <div className="rounded-2xl   transform-gpu will-change-transform  relative w-[280px] h-[600px] pt-10 pb-7 px-6 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #F0B827 0%, #8A6A16 100%)' }}>
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-center items-center flex-col gap-16">
                                    <Image className='!w-auto !h-auto  pt-28' width={200} height={200} alt='Refinancing icons' src={RefinancingIcon} />
                                    <p className="font-bold   text-3xl text-white text-center">
                                        Refinancing
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer" onClick={() => null}>
                                    <span className=" hover:underline  text-[#E0E0E0] text-xs font-bold">
                                        Find Place
                                    </span>
                                    <ArrowForwardIcon className="text-white h-9 w-9" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Flight Tickets">
                        <div className="rounded-2xl  transform-gpu will-change-transform   relative bg-[#E4F6D7] border border-[#61E35F] w-[280px] h-[128px] pl-6 pr-[10px] hover:scale-105 transition-custom">
                            <div className="flex justify-between h-full w-full">
                                <div className="flex justify-center pt-14 flex-col gap-6 pb-4">
                                    <p className="font-bold   text-base text-[#3A3A3A] text-start">
                                        Flight Tickets
                                    </p>
                                    <div className="flex gap-3 item-center cursor-pointer text-[#02347D]" onClick={() => null}>
                                        <span className=" hover:underline  text-xs font-bold">Book Now</span>
                                        <ArrowForwardIcon className="h-4 w-4" />
                                    </div>
                                </div>
                                <Image className='!w-auto !h-auto' width={200} height={200} alt='Flight Tickets icons' src={Flight_TicketIcon} />
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Sim Card">
                        <div className="rounded-2xl  transform-gpu will-change-transform   relative bg-[#F9D9FF] border border-[#ED8AFF] w-[280px] h-[148px] pl-6 pr-[10px] hover:scale-105 transition-custom">
                            <div className="flex justify-between h-full w-full">
                                <div className="flex justify-center pt-16 flex-col gap-6 pb-4">
                                    <p className="font-bold   text-base text-[#3A3A3A] text-start">
                                        Sim Card
                                    </p>
                                    <div className="flex items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                                        <span className=" hover:underline  text-xs font-bold">Apply Now</span>
                                        <ArrowForwardIcon className=" h-4 w-4" />
                                    </div>
                                </div>
                                <Image className='py-6' width={90} height={90} alt='Sim Card icons' src={Sim_CardIcon} />
                            </div>
                        </div>
                    </ HandleOnClick>
                </div>
            </div>
            <div className='xl:hidden lg:hidden md:hidden !text-sm scale-[85%]'>
                <div className="grid grid-cols-2 gap-5  ">
                    <HandleOnClick route="Abroad Education Loan">
                        <div className="rounded-2xl  transform-gpu will-change-transform transition-custom  relative h-[200px] max-w-[180px] py-6 px-10 hover:scale-105  " style={{ background: 'linear-gradient(180deg, #B568C8 0%, #7D271B 100%)' }}>
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center h-full flex-col gap-7">
                                    <Image className=' ' width={80} height={80} alt='Abroad Education Loan icons' src={AbroadEducationLoanIcon} />
                                    <p className="font-bold   text-white w-[170px] text-center">
                                        Abroad Education Loan
                                    </p>
                                </div>

                            </div>
                            <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-white" />

                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Scholarships">
                        <div className="rounded-2xl  transform-gpu will-change-transform transition-custom   relative max-w-[180px] h-[200px] py-6 px-10 hover:scale-105 " style={{ background: 'linear-gradient(180deg, #66C2FF 0%, #3D7499 100%)' }}>
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center h-full flex-col gap-7">
                                    <Image className=' ' width={80} height={80} alt='Scholarships icons' src={ScholarShipIcon} />
                                    <p className="font-bold   text-white text-center">
                                        Scholarships
                                    </p>
                                </div>
                            </div>
                            <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-white" />
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Block Account">
                        <div className="rounded-2xl   transform-gpu will-change-transform transition-custom  relative bg-[#FAD9FF] border border-[#ED8AFF] max-w-[180px] h-[200px] py-6 px-10 hover:scale-105 ">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center h-full flex-col gap-7">
                                    <Image className=' ' width={80} height={80} alt='Block Account (Germany) icons' src={BlockAccountIcon} />
                                    <p className="font-bold    text-[#3A3A3A] text-center">
                                        Block Account (Germany)
                                    </p>
                                </div>
                            </div>
                            <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Bank Account">
                        <div className="rounded-2xl  transform-gpu will-change-transform transition-custom   relative bg-[#EBEDF0] border border-[#B8D5FF] max-w-[180px] h-[200px] py-6 px-10 hover:scale-105 ">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center h-full flex-col gap-7">
                                    <Image className=' ' width={80} height={80} alt='Bank Account icons' src={Bank_AccountIcon} />
                                    <p className="font-bold   text-[#3A3A3A] text-center">
                                        Bank Account
                                    </p>
                                </div>
                            </div>
                            <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="GIC">
                        <div className="rounded-2xl  transform-gpu will-change-transform transition-custom   relative text-[#3A3A3A] bg-[#EBEDF0] border border-[#B8D5FF] max-w-[180px] h-[200px] px-10 py-6 hover:scale-105 ">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center h-full flex-col gap-7">
                                    <Image className=' ' width={80} height={80} alt='GIC (Canada) icons' src={GICIcon} />
                                    <p className="font-bold   text-center">
                                        GIC (Canada)
                                    </p>
                                </div>
                            </div>
                            <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Credit Card">
                        <div className="rounded-2xl  transform-gpu will-change-transform transition-custom   relative bg-[#E4F6D7] border border-[#61E35F] max-w-[180px] h-[200px] py-6 px-10 hover:scale-105 ">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center h-full flex-col gap-7">
                                    <Image className=' ' width={80} height={80} alt='Credit Card icons' src={Credit_CardIcon} />
                                    <p className="font-bold   text-[#3A3A3A] text-center">
                                        Credit Card
                                    </p>
                                </div>
                            </div>
                            <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Forex Card">
                        <div className="rounded-2xl  transform-gpu will-change-transform transition-custom   relative bg-[#E4F6D7] border border-[#61E35F] max-w-[180px] h-[200px] py-6 px-10 hover:scale-105 ">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center h-full flex-col gap-7">
                                    <Image className=' ' width={80} height={80} alt='Forex Card icons' src={Forex_CardIcon} />
                                    <p className="font-bold   text-[#3A3A3A] text-center">
                                        Forex Card
                                    </p>
                                </div>
                            </div>
                            <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Health Insurance">
                        <div className="rounded-2xl   transform-gpu will-change-transform transition-custom  relative bg-[#FAD9FF] border border-[#ED8AFF] max-w-[180px] h-[200px] py-6 px-10 hover:scale-105 ">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center h-full flex-col gap-7">
                                    <Image className=' ' width={80} height={80} alt='Health Insurance icons' src={InsuranceIcon} />
                                    <p className="font-bold   text-[#3A3A3A] text-center">
                                        Health Insurance
                                    </p>
                                </div>
                            </div>
                            <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Travel Insurance">
                        <div className="rounded-2xl   transform-gpu will-change-transform transition-custom  relative bg-[#EBEDF0] border border-[#B8D5FF] max-w-[180px] h-[200px] py-6 px-10 hover:scale-105 ">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center h-full flex-col gap-7">
                                    <Image className=' ' width={80} height={80} alt=' Travel Insurance icons' src={Forex_TransfersIcon} />
                                    <p className="font-bold   text-[#3A3A3A] w-[170px] text-center">
                                        Travel Insurance
                                    </p>
                                </div>
                            </div>
                            <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Sim Card">
                        <div className="rounded-2xl   transform-gpu will-change-transform transition-custom  relative  bg-[#F9D9FF] border border-[#ED8AFF] max-w-[180px] h-[200px] py-6 px-10 hover:scale-105 ">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center h-full flex-col gap-7">
                                    <Image className=' ' width={80} height={80} alt='Sim Card icons' src={Sim_CardIcon} />
                                    <p className="font-bold   text-[#3A3A3A] text-center">
                                        Sim Card
                                    </p>
                                </div>
                            </div>
                            <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Domestic Education Loan">
                        <div className="rounded-2xl  transform-gpu will-change-transform transition-custom   relative max-w-[180px] h-[200px] py-6 px-10 hover:scale-105" style={{ background: 'linear-gradient(180deg, #109E90 0%, #063833 100%)' }}>
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center h-full flex-col gap-7">
                                    <Image className='w-20 h-20' width={80} height={80} alt='Domestic Education Loan icons' src={Education_Icon} />
                                    <p className="font-bold px-4  text-white text-center w-[185px]">
                                        Domestic Education Loan
                                    </p>
                                </div>
                            </div>
                            <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-white" />
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Refinancing">
                        <div className="rounded-2xl   transform-gpu will-change-transform transition-custom  relative max-w-[180px] h-[200px] py-6 px-10 hover:scale-105 " style={{ background: 'linear-gradient(180deg, #F0B827 0%, #8A6A16 100%)' }}>
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center h-full flex-col gap-7">
                                    <Image className='  pt-10' width={80} height={80} alt='Refinancing icons' src={RefinancingIcon} />
                                    <p className="font-bold   text-white text-center">
                                        Refinancing
                                    </p>
                                </div>
                            </div>
                            <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-white" />
                        </div>
                    </ HandleOnClick>
                </div>
                <HandleOnClick route="Flight Tickets">
                    <div className=" mt-4 rounded-2xl   transform-gpu will-change-transform transition-custom  relative bg-[#E4F6D7] border border-[#61E35F] w-full h-[100px] py-6 px-10 hover:scale-105 ">
                        <div className="flex justify-between flex-row-reverse items-center h-full w-full">
                            <p className="font-bold   text-[#3A3A3A] text-start">
                                Flight Tickets
                            </p>
                            <Image className=' ' width={80} height={80} alt=' Flight Tickets icons' src={Flight_TicketIcon} />
                        </div>
                        <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
                    </div>
                </ HandleOnClick>
            </div>
            <div className='hidden md:block lg:block xl:hidden !text-lg mt-11'>
                <div className="columns-4 space-y-4 space-x-0 w-[670px] mt-16  relative overflow-visible">
                    <HandleOnClick route="Abroad Education Loan">
                        <div className="rounded-2xl  transform-gpu will-change-transform  relative h-[337px] w-[157px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom " style={{ background: 'linear-gradient(180deg, #B568C8 0%, #7D271B 100%)' }}>
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center flex-col gap-7 ">
                                    <Image className='  w-28 h-28' width={112} height={112} alt='Abroad Education Loan icons' src={AbroadEducationLoanIcon} />
                                    <p className="font-bold px-4  text-white w-[170px] text-center">
                                        Abroad Education Loan
                                    </p>
                                </div>
                                <div className="flex gap-3 items-center justify-start cursor-pointer" onClick={() => null}>
                                    <span className=" hover:underline  text-[#E0E0E0] font-bold text-[8px]">
                                        Explore Loan Offers
                                    </span>
                                    <ArrowForwardIcon className="text-white h-5 w-5" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="GIC">
                        <div className="rounded-2xl    transform-gpu will-change-transform  relative text-[#3A3A3A] bg-[#EBEDF0] border border-[#B8D5FF] w-[157px] h-[168px] px-3 pt-6 pb-2.5 hover:scale-105 transition-custom">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center flex-col gap-3 ">
                                    <Image className='  w-[73px] h-14' width={112} height={112} alt='Guaranteed Investment Certificate (Canada) icons' src={GICIcon} />
                                    <p className="font-bold   text-center text-xs">
                                        Guaranteed Investment Certificate (Canada)
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D] " onClick={() => null}>
                                    <span className=" hover:underline  font-bold text-[8px]">Explore Options</span>
                                    <ArrowForwardIcon className=" h-3 w-3" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Forex Card">
                        <div className="rounded-2xl    transform-gpu will-change-transform  relative bg-[#E4F6D7] border border-[#61E35F] w-[157px] h-[168px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center flex-col gap-3 ">
                                    <Image className='  w-20 h-[67px]' width={112} height={112} alt=' Forex Card icons' src={Forex_CardIcon} />
                                    <p className="font-bold text-xs  text-[#3A3A3A] text-center">
                                        Forex Card
                                    </p>
                                </div>
                                <div className="flex justify-start items-center cursor-pointer text-[#02347D]" onClick={() => null}>
                                    <span className=" hover:underline   mr-2 font-bold text-[8px]">Explore Options</span>
                                    <ArrowForwardIcon className=" h-3 w-3" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Block Account">
                        <div className="rounded-2xl    transform-gpu will-change-transform  relative bg-[#FAD9FF] border border-[#ED8AFF] w-[157px] h-[168px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center flex-col gap-3 ">
                                    <Image className='  w-14 h-14' width={112} height={112} alt='Block Account (Germany) icons' src={BlockAccountIcon} />
                                    <p className="font-bold   w-24 text-[#3A3A3A] text-center text-xs">
                                        Block Account (Germany)
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                                    <span className=" hover:underline  font-bold text-[8px]">Explore Options</span>
                                    <ArrowForwardIcon className=" h-3 w-3" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Domestic Education Loan">
                        <div className="rounded-2xl    transform-gpu will-change-transform  relative w-[157px] h-[337px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #109E90 0%, #063833 100%)' }}>
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center flex-col gap-7 ">
                                    <Image className='  w-28 h-28' width={112} height={112} alt='Domestic Education Loan icons' src={Education_Icon} />
                                    <p className="font-bold  px-4 text-white text-center w-[185px]">
                                        Domestic Education Loan
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer" onClick={() => null}>
                                    <span className=" hover:underline  text-[#E0E0E0] font-bold text-[8px]">
                                        Explore Universities
                                    </span>
                                    <ArrowForwardIcon className="text-white h-5 w-5" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Health Insurance">
                        <div className="rounded-2xl    transform-gpu will-change-transform  relative bg-[#FAD9FF] border border-[#ED8AFF] w-[157px] h-[168px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center flex-col gap-3 ">
                                    <Image className='  w-[67px] h-[67px]' width={112} height={112} alt='Health Insurance icons' src={InsuranceIcon} />
                                    <p className="font-bold text-xs  text-[#3A3A3A] text-center">
                                        Health Insurance
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                                    <span className=" hover:underline  text-[8px] font-bold">Explore Options</span>
                                    <ArrowForwardIcon className="h-3 w-3" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Scholarships">
                        <div className="rounded-2xl    transform-gpu will-change-transform  relative w-[157px] h-[337px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #66C2FF 0%, #3D7499 100%)' }}>
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center flex-col gap-7 ">
                                    <Image className='  w-28 h-28' width={112} height={112} alt='Scholarships icons' src={ScholarShipIcon} />
                                    <p className="font-bold   text-white text-center">
                                        Scholarships
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer" onClick={() => null}>
                                    <span className=" hover:underline  text-[#E0E0E0] font-bold text-[8px]">Apply Now</span>
                                    <ArrowForwardIcon className="text-white h-5 w-5" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Credit Card">
                        <div className="rounded-2xl   transform-gpu will-change-transform   relative bg-[#E4F6D7] border border-[#61E35F] w-[157px] h-[168px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center flex-col gap-3 ">
                                    <Image className='  w-20 h-14' width={112} height={112} alt='Credit Card icons' src={Credit_CardIcon} />
                                    <p className="font-bold text-xs  text-[#3A3A3A] text-center">
                                        Credit Card
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                                    <span className=" hover:underline  font-bold text-[8px]">Explore Options</span>
                                    <ArrowForwardIcon className="h-3 w-3" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Travel Insurance">
                        <div className="rounded-2xl   transform-gpu will-change-transform   relative bg-[#EBEDF0] border border-[#B8D5FF] w-[157px] h-[168px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center flex-col gap-3">
                                    <Image className='  w-[67px] h-[67px]' width={112} height={112} alt='Travel Insurance icons' src={Forex_TransfersIcon} />
                                    <p className="font-bold  text-xs text-[#3A3A3A] text-center">
                                        Travel Insurance
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                                    <span className=" hover:underline  font-bold text-[8px]">Explore Options</span>
                                    <ArrowForwardIcon className=" h-3 w-3" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Bank Account">
                        <div className="rounded-2xl   transform-gpu will-change-transform   relative bg-[#EBEDF0] border border-[#B8D5FF] w-[157px] h-[168px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom">
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center flex-col gap-3">
                                    <Image className='  w-14 h-14' width={112} height={112} alt='Bank Account icons' src={Bank_AccountIcon} />
                                    <p className="font-bold text-xs  text-[#3A3A3A] text-center">
                                        Bank Account
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                                    <span className=" hover:underline  font-bold text-[8px]">Explore Options</span>
                                    <ArrowForwardIcon className=" h-3 w-3" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Refinancing">
                        <div className="rounded-2xl     transform-gpu will-change-transform relative w-[157px] h-[337px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #F0B827 0%, #8A6A16 100%)' }}>
                            <div className="flex flex-col justify-between h-full w-full">
                                <div className="flex justify-between items-center flex-col gap-7 ">
                                    <Image className='  mt-10' width={200} height={76} alt='Refinancing icons' src={RefinancingIcon} />
                                    <p className="font-bold   text-white text-center">
                                        Refinancing
                                    </p>
                                </div>
                                <div className="flex justify-start items-center gap-3 cursor-pointer" onClick={() => null}>
                                    <span className=" hover:underline  text-[#E0E0E0] text-[8px] font-bold">
                                        Find Place
                                    </span>
                                    <ArrowForwardIcon className="text-white h-5 w-5" />
                                </div>
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Flight Tickets">
                        <div className="rounded-2xl    transform-gpu will-change-transform  relative bg-[#E4F6D7] border border-[#61E35F] w-[157px] h-[72px] pl-3 pr-1 hover:scale-105 transition-custom">
                            <div className="flex justify-between items-center h-full w-full">
                                <div className="flex justify-evenly items-start flex-col ">
                                    <p className="font-bold   text-[10px] text-[#3A3A3A] text-start">
                                        Flight Tickets
                                    </p>
                                    <div className="flex gap-3 item-center cursor-pointer text-[#02347D]" onClick={() => null}>
                                        <span className=" hover:underline  text-[8px] whitespace-nowrap font-bold">Book Now</span>
                                        <ArrowForwardIcon className="h-3 w-3" />
                                    </div>
                                </div>
                                <Image className='  w-[67px] h-[67px]' width={112} height={112} alt=' Flight Tickets icons' src={Flight_TicketIcon} />
                            </div>
                        </div>
                    </ HandleOnClick>
                    <HandleOnClick route="Sim Card">
                        <div className="rounded-2xl   transform-gpu will-change-transform   relative bg-[#F9D9FF] border border-[#ED8AFF] w-[157px] h-[84px] pl-3 pr-1 hover:scale-105 transition-custom">
                            <div className="flex justify-between items-center h-full w-full">
                                <div className="flex justify-evenly items-start flex-col  ">
                                    <p className="font-bold   text-[10px] text-[#3A3A3A] text-start">
                                        Sim Card
                                    </p>
                                    <div className="flex items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                                        <span className=" hover:underline  text-[8px] font-bold">Apply Now</span>
                                        <ArrowForwardIcon className=" h-3 w-3" />
                                    </div>
                                </div>
                                <Image className='  w-12 h-12' width={112} height={112} alt='Sim Card icons' src={Sim_CardIcon} />
                            </div>
                        </div>
                    </ HandleOnClick>
                </div>
            </div>
        </div>
    );
}
