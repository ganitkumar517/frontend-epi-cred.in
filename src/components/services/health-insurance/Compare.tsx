import React from 'react'

const Compare = () => {
    return (
        <div className='flex flex-col justify-center items-center'>
            <h1 className='text-3xl text-[#3A3A3A] py-4 font-bold'>Compare and Get the Best Insurance Plans for :<span className='text-gradient'>  Australia</span> </h1>
            <p className='text-xl text-[#3A3A3A] px-36'>Overseas Student Health Cover (OSHC) is compulsory for the students planning to study in Australia. It covers doctor visits, hospital stays, and prescription medications. OSHC plans vary based on insurance providers, and students must hold insurance for the duration of their study in Australia.<br />
                At EpiCred, we understand that studying abroad is not an easy journey. Having the right insurance can help you provide the safety and protection without thinking about finances. Our insurance team helps students find the most affordable and customized plans that suit the needs of individual student. We compare different options from reliable and trusted companies, so that every student can get the best deal without searching multiple options themselves and can focus on their studies.</p>
            <div className=" flex flex-col justify-end text-left items-end">

                <p className='text-xl text-[#3A3A3A]  pt-6 pr-12'>Insurance Providers – CBHS, AHM, Nib, Allianz Care, Medibank, and Bupa</p>
            </div>
            <form className='flex  gap-20 py-8'>
                <form className="max-w-sm mx-auto">
                    <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D] ">Select Cover Type</label>
                    <select className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg  block w-[300px] h-[50px] outline-none px-3">
                        <option selected>Single</option>
                        <option value="Double"> Double</option>
                        <option value="Triple">Triple</option>
                    </select>
                </form>
                <form className="max-w-sm mx-auto">
                    <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D] ">Select Start Date</label>
                    <select className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg  block w-[300px] h-[50px] outline-none px-3">
                        <option selected>Select university</option>
                        <option value="male"> Male</option>
                        <option value="female">Female</option>
                    </select>
                </form>
                <form className="max-w-sm mx-auto">
                    <label className="block mb-2 text-base font-sarabun font-semibold text-[#02347D] ">Select End Date</label>
                    <select className="bg-gray-50 border border-gray-300 text-[#3A3A3A] text-base rounded-lg  block w-[300px] h-[50px] outline-none px-3">
                        <option selected>Select course</option>
                        <option value="male"> Male</option>
                        <option value="female">Female</option>
                    </select>
                </form>
            </form>

        </div>
    )
}

export default Compare
