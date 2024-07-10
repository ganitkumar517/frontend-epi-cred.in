'use client'
import React from 'react'
import Education_Icon from '../../../public/services/Education-icon.svg'
import Bank_AccountIcon from '../../../public/services/Bank-acc-icon.svg'
import ScholarShipIcon from '../../../public/services/Scholarship-icon.svg'
import BlockAccountIcon from '../../../public/services/Block-acc-icon.svg'
import GICIcon from '../../../public/services/GIC-icon.svg'
import AdmissionIcon from '../../../public/services/Admission-icon.svg'
import Credit_CardIcon from '../../../public/services/Credit-card-icon.svg'
import AccommodationIcon from '../../../public/services/Accomdation.svg'
import Forex_CardIcon from '../../../public/services/Forex-card-icon.svg'
import InsuranceIcon from '../../../public/services/Insurance-icon.svg'
import Forex_TransfersIcon from '../../../public/services/Forex-transfer-icon.svg'
import Flight_TicketIcon from '../../../public/services/Flight-tickets.svg'
import Sim_CardIcon from '../../../public/services/Sim-card-icon.svg'
import Image from 'next/image'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Heading from './Heading'

export default function Services() {
  return (
    <div className="flex justify-center items-center flex-col py-20 px-32" style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')" }}>
      <Heading startText='Our' endText='Services' />
      <div className="columns-4 space-y-6 space-x-0 w-[1192px] mt-16  wow animate__animated animate__fadeInUp">
        <div className="rounded-2xl cursor-default  wow animate__animated animate__fadeInUp relative h-[600px] w-[280px] pt-10 pb-7 px-6 hover:scale-105 transition-custom hover:shadow-large" style={{ background: 'linear-gradient(180deg, #B568C8 0%, #7D271B 100%)' }}>
          <div className="flex flex-col justify-between h-full w-full">
            <div className="flex justify-center items-center flex-col gap-12 pt-10">
              <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Education_Icon} />
              <p className="font-bold  wow animate__animated animate__fadeInUp text-3xl text-white w-[170px] text-center">
                Education Loan
              </p>
            </div>
            <div className="flex gap-3 items-center justify-start cursor-pointer" onClick={() => null}>
              <span className=" hover:underline wow animate__animated animate__fadeInUp text-[#E0E0E0] font-bold text-xs">
                Explore Loan Offers
              </span>
              <ArrowForwardIcon className="text-white h-9 w-9" />
            </div>
          </div>
        </div>
        <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative text-[#3A3A3A] bg-[#EBEDF0] border border-[#B8D5FF] w-[280px] h-[300px] px-6 pt-11 pb-6 hover:scale-105 transition-custom">
          <div className="flex flex-col justify-between h-full w-full">
            <div className="flex justify-center items-center flex-col gap-8">
              <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={GICIcon} />
              <p className="font-bold  wow animate__animated animate__fadeInUp text-xl text-center">
                Guaranteed Investment Certificate (Canada)
              </p>
            </div>
            <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D] " onClick={() => null}>
              <span className=" hover:underline wow animate__animated animate__fadeInUp font-bold text-xs">Explore Options</span>
              <ArrowForwardIcon className=" h-7 w-7" />
            </div>
          </div>
        </div>
        <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#E4F6D7] border border-[#61E35F] w-[280px] h-[300px] pt-10 pb-6 px-6 hover:scale-105 transition-custom">
          <div className="flex flex-col justify-between h-full w-full">
            <div className="flex justify-center items-center flex-col gap-6">
              <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Forex_CardIcon} />
              <p className="font-bold  wow animate__animated animate__fadeInUp text-2xl text-[#3A3A3A] text-center">
                Forex Card
              </p>
            </div>
            <div className="flex justify-start items-center cursor-pointer text-[#02347D]" onClick={() => null}>
              <span className=" hover:underline wow animate__animated animate__fadeInUp  mr-2 font-bold text-xs">Explore Options</span>
              <ArrowForwardIcon className=" h-7 w-7" />
            </div>
          </div>
        </div>
        <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#FAD9FF] border border-[#ED8AFF] w-[280px] h-[300px] pt-11 pb-6 px-6 hover:scale-105 transition-custom">
          <div className="flex flex-col justify-between h-full w-full">
            <div className="flex justify-center items-center flex-col gap-6">
              <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={BlockAccountIcon} />
              <p className="font-bold  wow animate__animated animate__fadeInUp text-xl w-[170px] text-[#3A3A3A] text-center">
                Block Account (Germany)
              </p>
            </div>
            <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
              <span className=" hover:underline wow animate__animated animate__fadeInUp font-bold text-xs">Explore Options</span>
              <ArrowForwardIcon className=" h-7 w-7" />
            </div>
          </div>
        </div>
        <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative w-[280px] h-[600px] pt-10 pb-7 px-6 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #109E90 0%, #063833 100%)' }}>
          <div className="flex flex-col justify-between h-full w-full">
            <div className="flex justify-center items-center flex-col gap-12">
              <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={AdmissionIcon} />
              <p className="font-bold  wow animate__animated animate__fadeInUp text-3xl text-white text-center w-[185px]">
                Admission Abroad
              </p>
            </div>
            <div className="flex justify-start items-center gap-3 cursor-pointer" onClick={() => null}>
              <span className=" hover:underline wow animate__animated animate__fadeInUp text-[#E0E0E0] font-bold text-xs">
                Explore Universities
              </span>
              <ArrowForwardIcon className="text-white h-9 w-9" />
            </div>
          </div>
        </div>
        <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#FAD9FF] border border-[#ED8AFF] w-[280px] h-[300px] pt-10 pb-7 px-6 hover:scale-105 transition-custom">
          <div className="flex flex-col justify-between h-full w-full">
            <div className="flex justify-center items-center flex-col gap-6">
              <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={InsuranceIcon} />
              <p className="font-bold  wow animate__animated animate__fadeInUp text-2xl text-[#3A3A3A] text-center">
                Insurance
              </p>
            </div>
            <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
              <span className=" hover:underline wow animate__animated animate__fadeInUp text-xs font-bold">Explore Options</span>
              <ArrowForwardIcon className="h-7 w-7" />
            </div>
          </div>
        </div>
        <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative w-[280px] h-[600px] pt-10 pb-7 px-6 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #66C2FF 0%, #3D7499 100%)' }}>
          <div className="flex flex-col justify-between h-full w-full">
            <div className="flex justify-center items-center flex-col gap-16">
              <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={ScholarShipIcon} />
              <p className="font-bold  wow animate__animated animate__fadeInUp text-3xl text-white text-center">
                Scholarships
              </p>
            </div>
            <div className="flex justify-start items-center gap-3 cursor-pointer" onClick={() => null}>
              <span className=" hover:underline wow animate__animated animate__fadeInUp text-[#E0E0E0] font-bold text-xs">Apply Now</span>
              <ArrowForwardIcon className="text-white h-9 w-9" />
            </div>
          </div>
        </div>
        <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#E4F6D7] border border-[#61E35F] w-[280px] h-[300px] pt-11 pb-7 px-6 hover:scale-105 transition-custom">
          <div className="flex flex-col justify-between h-full w-full">
            <div className="flex justify-center items-center flex-col gap-3">
              <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Credit_CardIcon} />
              <p className="font-bold  wow animate__animated animate__fadeInUp text-2xl text-[#3A3A3A] text-center">
                Credit Card
              </p>
            </div>
            <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
              <span className=" hover:underline wow animate__animated animate__fadeInUp font-bold text-xs">Explore Options</span>
              <ArrowForwardIcon className="h-7 w-7" />
            </div>
          </div>
        </div>
        <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#EBEDF0] border border-[#B8D5FF] w-[280px] h-[300px] pt-10 pb-7 px-6 hover:scale-105 transition-custom">
          <div className="flex flex-col justify-between h-full w-full">
            <div className="flex justify-center items-center flex-col gap-10">
              <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Forex_TransfersIcon} />
              <p className="font-bold  wow animate__animated animate__fadeInUp text-2xl text-[#3A3A3A] text-center">
                Forex Transfers
              </p>
            </div>
            <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
              <span className=" hover:underline wow animate__animated animate__fadeInUp font-bold text-xs">Explore Options</span>
              <ArrowForwardIcon className=" h-7 w-7" />
            </div>
          </div>
        </div>
        <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#EBEDF0] border border-[#B8D5FF] w-[280px] h-[300px] pt-11 pb-7 px-6 hover:scale-105 transition-custom">
          <div className="flex flex-col justify-between h-full w-full">
            <div className="flex justify-center items-center flex-col gap-12">
              <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Bank_AccountIcon} />
              <p className="font-bold  wow animate__animated animate__fadeInUp text-xl text-[#3A3A3A] text-center">
                Bank Account
              </p>
            </div>
            <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
              <span className=" hover:underline wow animate__animated animate__fadeInUp font-bold text-xs">Explore Options</span>
              <ArrowForwardIcon className=" h-7 w-7" />
            </div>
          </div>
        </div>
        <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative w-[280px] h-[600px] pt-10 pb-7 px-6 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #F0B827 0%, #8A6A16 100%)' }}>
          <div className="flex flex-col justify-between h-full w-full">
            <div className="flex justify-center items-center flex-col gap-16">
              <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={AccommodationIcon} />
              <p className="font-bold  wow animate__animated animate__fadeInUp text-3xl text-white text-center">
                Accommodations
              </p>
            </div>
            <div className="flex justify-start items-center gap-3 cursor-pointer" onClick={() => null}>
              <span className=" hover:underline wow animate__animated animate__fadeInUp text-[#E0E0E0] text-xs font-bold">
                Find Place
              </span>
              <ArrowForwardIcon className="text-white h-9 w-9" />
            </div>
          </div>
        </div>
        <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#E4F6D7] border border-[#61E35F] w-[280px] h-[128px] pl-6 pr-[10px] hover:scale-105 transition-custom">
          <div className="flex justify-between h-full w-full">
            <div className="flex justify-center pt-14 flex-col gap-6 pb-4">
              <p className="font-bold  wow animate__animated animate__fadeInUp text-base text-[#3A3A3A] text-start">
                Flight Tickets
              </p>
              <div className="flex gap-3 item-center cursor-pointer text-[#02347D]" onClick={() => null}>
                <span className=" hover:underline wow animate__animated animate__fadeInUp text-[10px] font-bold">Book Now</span>
                <ArrowForwardIcon className="h-4 w-4" />
              </div>
            </div>
            <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Flight_TicketIcon} />
          </div>
        </div>
        <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#F9D9FF] border border-[#ED8AFF] w-[280px] h-[148px] pl-6 pr-[10px] hover:scale-105 transition-custom">
          <div className="flex justify-between h-full w-full">
            <div className="flex justify-center pt-16 flex-col gap-6 pb-4">
              <p className="font-bold  wow animate__animated animate__fadeInUp text-base text-[#3A3A3A] text-start">
                Sim Card
              </p>
              <div className="flex items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                <span className=" hover:underline wow animate__animated animate__fadeInUp text-[10px] font-bold">Apply Now</span>
                <ArrowForwardIcon className=" h-4 w-4" />
              </div>
            </div>
            <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Sim_CardIcon} />
          </div>
        </div>
      </div>
    </div>
  );
}
