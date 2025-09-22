"use client"

import React from 'react'
import Image from 'next/image'

type Lender = {
  name: string
  logoSrc?: string
}

const LENDERS: Lender[] = [
  { name: 'IDFC First B.', logoSrc: '/banks/idfc.png' },
  { name: 'ICICI Bank', logoSrc: '/banks/icici.png' },
  { name: 'SBI Bank', logoSrc: '/banks/sbi.png' },
  { name: 'Union Bank', logoSrc: '/banks/union.png' },
  { name: 'BOB Bank', logoSrc: '/banks/baroda.png' },
  { name: 'Axis Bank', logoSrc: '/banks/axis.png' },
  { name: 'Auxilo', logoSrc: '/banks/auxilo.png' },
  { name: 'Credila', logoSrc: '/banks/credila.png' },
  { name: 'TATA Capital', logoSrc: '/banks/tata.png' },
  { name: 'PNB Bank', logoSrc: '/banks/punjab.png' },
  { name: 'Avanse', logoSrc: '/banks/avanse.png' },
  { name: 'Leap Finance', logoSrc: '/banks/leap.png' },
  { name: 'Prodigy', logoSrc: '/banks/prodify.png' },
  { name: 'Incred', logoSrc: '/banks/incred.png' },
  { name: 'Propelld', logoSrc: '/banks/propelled.png' }
]

type Props = {
  onSelect?: (lender: string) => void
}

const LoanLenders: React.FC<Props> = ({ onSelect }) => {
  const handleSelect = (name: string) => {
    if (onSelect) onSelect(name)
    // Fallback: useful while wiring later
    if (!onSelect) console.log('Selected lender:', name)
  }

  return (
    <div
      className="w-[288px] h-[430px] rounded-[8px] border opacity-100 p-5 flex flex-col"
      style={{
        background:
          'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)',
        borderColor: 'var(--Primary-Blue, #02347D)'
      }}
    >
      <div className="text-center">
        <p className="text-[16px] text-[#0F172A]">Explore Our</p>
        <h3 className="text-[18px] font-semibold text-[#0F172A] -mt-1">
          Education Loan Lenders
        </h3>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-x-3 gap-y-4">
        {LENDERS.map((item) => (
          <button
            key={item.name}
            type="button"
            onClick={() => handleSelect(item.name)}
            className="w-[74px] h-[54px] rounded-[4px] border border-[#CBD5E1]/70 bg-white/70 p-1.5 flex flex-col items-center justify-center hover:shadow-sm hover:border-[#4479CE] transition-colors"
            title={item.name}
          >
            {item.logoSrc && (
              <div className="w-6 h-6 mb-0.5 relative">
                <Image
                  src={item.logoSrc}
                  alt={item.name}
                  fill
                  sizes="24px"
                  className="object-contain"
                />
              </div>
            )}
            <span className="text-[10px] text-[#0F172A] text-center leading-3 line-clamp-2">
              {item.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default LoanLenders