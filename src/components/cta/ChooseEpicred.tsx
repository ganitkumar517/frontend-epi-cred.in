import React from 'react'
import Image from 'next/image'

const ChooseEpicred = () => {
  return (
    <div
      className="w-[288px]  rounded-[8px] border opacity-100 p-4 flex flex-col"
      style={{
        background:
          'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)',
        borderColor: 'var(--Primary-Blue, #02347D)'
      }}
    >
      <h3 className="text-center text-sm font-medium text-[#0F172A] mb-4">
        Why Choose <span className="font-semibold">EpiCred</span>?
      </h3>

      <div className="flex-1 flex flex-col gap-3">
        <div className="flex items-center gap-3 rounded-[10px] border border-[#CBD5E1] bg-white/70 px-3 py-3">
         <Image src="/calculator/expert.png" alt="Zero-Cost Expert Support" width={24} height={24} />
           <p className="text-[#2B2B2B] text-xs"> Zero-Cost <span className="font-semibold">Expert Support</span>
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-[10px] border border-[#CBD5E1] bg-white/70 px-3 py-3">
         <Image src="/calculator/topbanks.png" alt="Top Banks & NBFCs" width={24} height={24} />
          <p className="text-[#2B2B2B] text-xs">
            Access to <span className="font-semibold">Top Banks & NBFCs</span>
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-[10px] border border-[#CBD5E1] bg-white/70 px-3 py-3">
          <Image src="/calculator/approvals.png" alt="Faster Approvals, Less Hassle" width={24} height={24} />
          <p className="text-[#2B2B2B] text-xs">
            Faster <span className="font-semibold">Approvals, Less Hassle</span>
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-[10px] border border-[#CBD5E1] bg-white/70 px-3 py-3">
          <Image src="/calculator/digital.png" alt="End-to-End Digital Process" width={24} height={24} />
          <p className="text-[#2B2B2B] text-xs">
            End-to-End <span className="font-semibold">Digital Process</span>
          </p>
        </div>
    
        </div>
        </div>

  )
}

export default ChooseEpicred