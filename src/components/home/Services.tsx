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
import ArrowOutwardIcon from '@mui/icons-material/ArrowOutward';
import ContactFormDialog from '../common/ContactFormDialog'
import AbroadEducationLoanIcon from '../../../public/services/abroad-education-loan.svg'
import RefinancingIcon from '../../../public/services/refinancing-icon.svg'

export default function Services() {
  return (
    <div className="flex justify-center items-center flex-col py-20 xl:px-32 lg:px-32" style={{ backgroundImage: "url('/image/HowItWorkBackground.svg')", backgroundSize: 'contain' }}>
      <Heading startText='Our' endText='Services' />
      <div className='hidden xl:block lg:hidden md:hidden'>
        <div className="columns-4 space-y-6 space-x-0 w-[1192px] mt-16  wow animate__animated animate__fadeInUp">
          <ContactFormDialog>
            <div className="rounded-2xl cursor-default  wow animate__animated animate__fadeInUp relative h-[600px] w-[280px] pt-10 pb-7 px-6 hover:scale-105 transition-custom hover:shadow-large" style={{ background: 'linear-gradient(180deg, #B568C8 0%, #7D271B 100%)' }}>
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-center items-center flex-col gap-12 pt-10">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={AbroadEducationLoanIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-3xl text-white w-[170px] text-center">
                    Abroad Education Loan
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
          </ContactFormDialog>
          <ContactFormDialog>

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
          </ContactFormDialog>
          <ContactFormDialog>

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
          </ContactFormDialog>
          <ContactFormDialog>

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
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative w-[280px] h-[600px] pt-10 pb-7 px-6 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #109E90 0%, #063833 100%)' }}>
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-center items-center flex-col gap-12">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Education_Icon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-3xl text-white text-center w-[185px]">
                    Domestic Education Loan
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
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#FAD9FF] border border-[#ED8AFF] w-[280px] h-[300px] pt-10 pb-7 px-6 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-center items-center flex-col gap-6">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={InsuranceIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-2xl text-[#3A3A3A] text-center">
                    Health Insurance
                  </p>
                </div>
                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                  <span className=" hover:underline wow animate__animated animate__fadeInUp text-xs font-bold">Explore Options</span>
                  <ArrowForwardIcon className="h-7 w-7" />
                </div>
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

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
          </ContactFormDialog>
          <ContactFormDialog>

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
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#EBEDF0] border border-[#B8D5FF] w-[280px] h-[300px] pt-10 pb-7 px-6 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-center items-center flex-col gap-10">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Forex_TransfersIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-2xl text-[#3A3A3A] text-center">
                    Travel Insurance
                  </p>
                </div>
                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                  <span className=" hover:underline wow animate__animated animate__fadeInUp font-bold text-xs">Explore Options</span>
                  <ArrowForwardIcon className=" h-7 w-7" />
                </div>
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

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
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative w-[280px] h-[600px] pt-10 pb-7 px-6 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #F0B827 0%, #8A6A16 100%)' }}>
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-center items-center flex-col gap-16">
                  <Image className=' wow animate__animated animate__fadeInUp pt-28' alt='serviceIcons' src={RefinancingIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-3xl text-white text-center">
                    Refinancing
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
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#E4F6D7] border border-[#61E35F] w-[280px] h-[128px] pl-6 pr-[10px] hover:scale-105 transition-custom">
              <div className="flex justify-between h-full w-full">
                <div className="flex justify-center pt-14 flex-col gap-6 pb-4">
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-base text-[#3A3A3A] text-start">
                    Flight Tickets
                  </p>
                  <div className="flex gap-3 item-center cursor-pointer text-[#02347D]" onClick={() => null}>
                    <span className=" hover:underline wow animate__animated animate__fadeInUp text-xs font-bold">Book Now</span>
                    <ArrowForwardIcon className="h-4 w-4" />
                  </div>
                </div>
                <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Flight_TicketIcon} />
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#F9D9FF] border border-[#ED8AFF] w-[280px] h-[148px] pl-6 pr-[10px] hover:scale-105 transition-custom">
              <div className="flex justify-between h-full w-full">
                <div className="flex justify-center pt-16 flex-col gap-6 pb-4">
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-base text-[#3A3A3A] text-start">
                    Sim Card
                  </p>
                  <div className="flex items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                    <span className=" hover:underline wow animate__animated animate__fadeInUp text-xs font-bold">Apply Now</span>
                    <ArrowForwardIcon className=" h-4 w-4" />
                  </div>
                </div>
                <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Sim_CardIcon} />
              </div>
            </div>
          </ContactFormDialog>

        </div>
      </div>
      <div className='xl:hidden lg:hidden md:hidden !text-sm scale-[85%]'>
        <div className="grid grid-cols-2 gap-4  wow animate__animated animate__fadeInUp">
          <ContactFormDialog>
            <div className="rounded-2xl cursor-default  wow animate__animated animate__fadeInUp relative h-[200px] w-[180px] py-6 px-10 hover:scale-105 transition-custom hover:shadow-large" style={{ background: 'linear-gradient(180deg, #B568C8 0%, #7D271B 100%)' }}>
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center h-full flex-col gap-7">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={AbroadEducationLoanIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-white w-[170px] text-center">
                    Abroad Education Loan
                  </p>
                </div>

              </div>
              <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-white" />

            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative w-[180px] h-[200px] py-6 px-10 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #66C2FF 0%, #3D7499 100%)' }}>
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center h-full flex-col gap-7">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={ScholarShipIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-white text-center">
                    Scholarships
                  </p>
                </div>
              </div>
              <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-white" />
            </div>
          </ContactFormDialog>

          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#FAD9FF] border border-[#ED8AFF] w-[180px] h-[200px] py-6 px-10 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center h-full flex-col gap-7">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={BlockAccountIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp  text-[#3A3A3A] text-center">
                    Block Account (Germany)
                  </p>
                </div>
              </div>
              <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#EBEDF0] border border-[#B8D5FF] w-[180px] h-[200px] py-6 px-10 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center h-full flex-col gap-7">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Bank_AccountIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-[#3A3A3A] text-center">
                    Bank Account
                  </p>
                </div>
              </div>
              <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative text-[#3A3A3A] bg-[#EBEDF0] border border-[#B8D5FF] w-[180px] h-[200px] px-10 py-6 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center h-full flex-col gap-7">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={GICIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-center">
                    GIC (Canada)
                  </p>
                </div>
              </div>
              <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#E4F6D7] border border-[#61E35F] w-[180px] h-[200px] py-6 px-10 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center h-full flex-col gap-7">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Credit_CardIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-[#3A3A3A] text-center">
                    Credit Card
                  </p>
                </div>
              </div>
              <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#E4F6D7] border border-[#61E35F] w-[180px] h-[200px] py-6 px-10 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center h-full flex-col gap-7">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Forex_CardIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-[#3A3A3A] text-center">
                    Forex Card
                  </p>
                </div>
              </div>
              <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#FAD9FF] border border-[#ED8AFF] w-[180px] h-[200px] py-6 px-10 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center h-full flex-col gap-7">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={InsuranceIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-[#3A3A3A] text-center">
                    Health Insurance
                  </p>
                </div>
              </div>
              <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#EBEDF0] border border-[#B8D5FF] w-[180px] h-[200px] py-6 px-10 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center h-full flex-col gap-7">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Forex_TransfersIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-[#3A3A3A] w-[170px] text-center">
                    Travel Insurance
                  </p>
                </div>
              </div>
              <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative  bg-[#F9D9FF] border border-[#ED8AFF] w-[180px] h-[200px] py-6 px-10 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center h-full flex-col gap-7">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Sim_CardIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-[#3A3A3A] text-center">
                    Sim Card
                  </p>
                </div>
              </div>
              <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative w-[180px] h-[200px] py-6 px-10 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #109E90 0%, #063833 100%)' }}>
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center h-full flex-col gap-7">
                  <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Education_Icon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-white text-center w-[185px]">
                    Domestic Education Loan
                  </p>
                </div>
              </div>
              <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-white" />
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative w-[180px] h-[200px] py-6 px-10 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #F0B827 0%, #8A6A16 100%)' }}>
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center h-full flex-col gap-7">
                  <Image className=' wow animate__animated animate__fadeInUp pt-6' alt='serviceIcons' src={RefinancingIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-white text-center">
                    Refinancing
                  </p>
                </div>
              </div>
              <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-white" />
            </div>
          </ContactFormDialog>


        </div>
        <ContactFormDialog>
          <div className=" mt-4 rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#E4F6D7] border border-[#61E35F] w-full h-[100px] py-6 px-10 hover:scale-105 transition-custom">
            <div className="flex justify-between flex-row-reverse items-center h-full w-full">
              <p className="font-bold  wow animate__animated animate__fadeInUp text-[#3A3A3A] text-start">
                Flight Tickets
              </p>
              <Image className=' wow animate__animated animate__fadeInUp' alt='serviceIcons' src={Flight_TicketIcon} />
            </div>
            <ArrowOutwardIcon className="w-5 h-5 absolute top-2 right-2 text-[#3A3A3A]" />
          </div>
        </ContactFormDialog>

      </div>
      <div className='hidden md:block lg:block xl:hidden !text-lg mt-11'>
        <div className="columns-4 space-y-4 space-x-0 w-[670px] mt-16  wow animate__animated animate__fadeInUp">
          <ContactFormDialog>
            <div className="rounded-2xl cursor-default  wow animate__animated animate__fadeInUp relative h-[337px] w-[157px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom hover:shadow-large" style={{ background: 'linear-gradient(180deg, #B568C8 0%, #7D271B 100%)' }}>
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center flex-col gap-7 ">
                  <Image className=' wow animate__animated animate__fadeInUp w-28 h-28' alt='serviceIcons' src={AbroadEducationLoanIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-white w-[170px] text-center">
                    Abroad Education Loan
                  </p>
                </div>
                <div className="flex gap-3 items-center justify-start cursor-pointer" onClick={() => null}>
                  <span className=" hover:underline wow animate__animated animate__fadeInUp text-[#E0E0E0] font-bold text-[8px]">
                    Explore Loan Offers
                  </span>
                  <ArrowForwardIcon className="text-white h-5 w-5" />
                </div>
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative text-[#3A3A3A] bg-[#EBEDF0] border border-[#B8D5FF] w-[157px] h-[168px] px-3 pt-6 pb-2.5 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center flex-col gap-3 ">
                  <Image className=' wow animate__animated animate__fadeInUp w-[73px] h-14' alt='serviceIcons' src={GICIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-center text-xs">
                    Guaranteed Investment Certificate (Canada)
                  </p>
                </div>
                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D] " onClick={() => null}>
                  <span className=" hover:underline wow animate__animated animate__fadeInUp font-bold text-[8px]">Explore Options</span>
                  <ArrowForwardIcon className=" h-3 w-3" />
                </div>
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#E4F6D7] border border-[#61E35F] w-[157px] h-[168px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center flex-col gap-3 ">
                  <Image className=' wow animate__animated animate__fadeInUp w-20 h-[67px]' alt='serviceIcons' src={Forex_CardIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-[#3A3A3A] text-center">
                    Forex Card
                  </p>
                </div>
                <div className="flex justify-start items-center cursor-pointer text-[#02347D]" onClick={() => null}>
                  <span className=" hover:underline wow animate__animated animate__fadeInUp  mr-2 font-bold text-[8px]">Explore Options</span>
                  <ArrowForwardIcon className=" h-3 w-3" />
                </div>
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#FAD9FF] border border-[#ED8AFF] w-[157px] h-[168px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center flex-col gap-3 ">
                  <Image className=' wow animate__animated animate__fadeInUp w-14 h-14' alt='serviceIcons' src={BlockAccountIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp w-24 text-[#3A3A3A] text-center text-xs">
                    Block Account (Germany)
                  </p>
                </div>
                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                  <span className=" hover:underline wow animate__animated animate__fadeInUp font-bold text-[8px]">Explore Options</span>
                  <ArrowForwardIcon className=" h-3 w-3" />
                </div>
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative w-[157px] h-[337px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #109E90 0%, #063833 100%)' }}>
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center flex-col gap-7 ">
                  <Image className=' wow animate__animated animate__fadeInUp w-28 h-28' alt='serviceIcons' src={Education_Icon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-white text-center w-[185px]">
                    Domestic Education Loan
                  </p>
                </div>
                <div className="flex justify-start items-center gap-3 cursor-pointer" onClick={() => null}>
                  <span className=" hover:underline wow animate__animated animate__fadeInUp text-[#E0E0E0] font-bold text-[8px]">
                    Explore Universities
                  </span>
                  <ArrowForwardIcon className="text-white h-5 w-5" />
                </div>
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#FAD9FF] border border-[#ED8AFF] w-[157px] h-[168px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center flex-col gap-3 ">
                  <Image className=' wow animate__animated animate__fadeInUp w-[67px] h-[67px]' alt='serviceIcons' src={InsuranceIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-[#3A3A3A] text-center">
                    Health Insurance
                  </p>
                </div>
                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                  <span className=" hover:underline wow animate__animated animate__fadeInUp text-[8px] font-bold">Explore Options</span>
                  <ArrowForwardIcon className="h-3 w-3" />
                </div>
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative w-[157px] h-[337px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #66C2FF 0%, #3D7499 100%)' }}>
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center flex-col gap-7 ">
                  <Image className=' wow animate__animated animate__fadeInUp w-28 h-28' alt='serviceIcons' src={ScholarShipIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-white text-center">
                    Scholarships
                  </p>
                </div>
                <div className="flex justify-start items-center gap-3 cursor-pointer" onClick={() => null}>
                  <span className=" hover:underline wow animate__animated animate__fadeInUp text-[#E0E0E0] font-bold text-[8px]">Apply Now</span>
                  <ArrowForwardIcon className="text-white h-5 w-5" />
                </div>
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#E4F6D7] border border-[#61E35F] w-[157px] h-[168px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center flex-col gap-3 ">
                  <Image className=' wow animate__animated animate__fadeInUp w-20 h-14' alt='serviceIcons' src={Credit_CardIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-[#3A3A3A] text-center">
                    Credit Card
                  </p>
                </div>
                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                  <span className=" hover:underline wow animate__animated animate__fadeInUp font-bold text-[8px]">Explore Options</span>
                  <ArrowForwardIcon className="h-3 w-3" />
                </div>
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#EBEDF0] border border-[#B8D5FF] w-[157px] h-[168px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center flex-col gap-3">
                  <Image className=' wow animate__animated animate__fadeInUp w-[67px] h-[67px]' alt='serviceIcons' src={Forex_TransfersIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-[#3A3A3A] text-center">
                    Travel Insurance
                  </p>
                </div>
                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                  <span className=" hover:underline wow animate__animated animate__fadeInUp font-bold text-[8px]">Explore Options</span>
                  <ArrowForwardIcon className=" h-3 w-3" />
                </div>
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#EBEDF0] border border-[#B8D5FF] w-[157px] h-[168px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom">
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center flex-col gap-3">
                  <Image className=' wow animate__animated animate__fadeInUp w-14 h-14' alt='serviceIcons' src={Bank_AccountIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-[#3A3A3A] text-center">
                    Bank Account
                  </p>
                </div>
                <div className="flex justify-start items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                  <span className=" hover:underline wow animate__animated animate__fadeInUp font-bold text-[8px]">Explore Options</span>
                  <ArrowForwardIcon className=" h-3 w-3" />
                </div>
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative w-[157px] h-[337px] pt-6 pb-2.5 px-3 hover:scale-105 transition-custom" style={{ background: 'linear-gradient(180deg, #F0B827 0%, #8A6A16 100%)' }}>
              <div className="flex flex-col justify-between h-full w-full">
                <div className="flex justify-between items-center flex-col gap-7 ">
                  <Image className=' wow animate__animated animate__fadeInUp w-28 h-28' alt='serviceIcons' src={RefinancingIcon} />
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-white text-center">
                    Refinancing
                  </p>
                </div>
                <div className="flex justify-start items-center gap-3 cursor-pointer" onClick={() => null}>
                  <span className=" hover:underline wow animate__animated animate__fadeInUp text-[#E0E0E0] text-[8px] font-bold">
                    Find Place
                  </span>
                  <ArrowForwardIcon className="text-white h-5 w-5" />
                </div>
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#E4F6D7] border border-[#61E35F] w-[157px] h-[72px] pl-3 pr-1 hover:scale-105 transition-custom">
              <div className="flex justify-between items-center h-full w-full">
                <div className="flex justify-evenly items-start flex-col ">
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-[8px] text-[#3A3A3A] text-start">
                    Flight Tickets
                  </p>
                  <div className="flex gap-3 item-center cursor-pointer text-[#02347D]" onClick={() => null}>
                    <span className=" hover:underline wow animate__animated animate__fadeInUp text-[8px] font-bold">Book Now</span>
                    <ArrowForwardIcon className="h-3 w-3" />
                  </div>
                </div>
                <Image className=' wow animate__animated animate__fadeInUp w-[67px] h-[67px]' alt='serviceIcons' src={Flight_TicketIcon} />
              </div>
            </div>
          </ContactFormDialog>
          <ContactFormDialog>

            <div className="rounded-2xl hover:shadow-large cursor-default  wow animate__animated animate__fadeInUp relative bg-[#F9D9FF] border border-[#ED8AFF] w-[157px] h-[84px] pl-3 pr-1 hover:scale-105 transition-custom">
              <div className="flex justify-between items-center h-full w-full">
                <div className="flex justify-evenly items-start flex-col  ">
                  <p className="font-bold  wow animate__animated animate__fadeInUp text-[8px] text-[#3A3A3A] text-start">
                    Sim Card
                  </p>
                  <div className="flex items-center gap-3 cursor-pointer text-[#02347D]" onClick={() => null}>
                    <span className=" hover:underline wow animate__animated animate__fadeInUp text-[8px] font-bold">Apply Now</span>
                    <ArrowForwardIcon className=" h-3 w-3" />
                  </div>
                </div>
                <Image className=' wow animate__animated animate__fadeInUp w-12 h-12' alt='serviceIcons' src={Sim_CardIcon} />
              </div>
            </div>
          </ContactFormDialog>

        </div>
      </div>
    </div>
  );
}
