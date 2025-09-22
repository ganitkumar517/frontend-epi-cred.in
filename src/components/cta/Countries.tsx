'use client'

import React from 'react'
import Image from 'next/image'

type Lender = {
  name: string
  logoSrc?: string
}

const LENDERS: Lender[] = [
  { name: 'USA', logoSrc: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1756280951/image_dnj4js.webp' },
  { name: 'UK', logoSrc: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1756293965/United_thfjqg.webp' },
  { name: 'Canada', logoSrc: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1756298036/canadas_kdkbkb.webp' },
  { name: 'Australia', logoSrc: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1756298236/aus_te0amk.webp' },
  { name: 'New Zealand', logoSrc: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1756294651/new-zealand_f9x0qk.webp' },
  { name: 'Ireland', logoSrc: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1756295258/ireland_hioblo.webp' },
  { name: 'France', logoSrc: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1756297583/france_c4pg0v.webp' },
  { name: 'Germany', logoSrc: 'https://res.cloudinary.com/dydvnnl6r/image/upload/v1756295506/german_z5d5xq.webp' },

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
      className="w-[300px]  rounded-[8px] border opacity-100 p-5 flex flex-col"
      style={{
        background:
          'linear-gradient(90.08deg, #F1F7FF 0.06%, #F6F3FF 99.93%)',
        borderColor: 'var(--Primary-Blue, #02347D)'
      }}
    >
      <div className="text-center">
        <p className="text-sm ">Explore Our</p>
        <h3 className="text-sm font-semibold  -mt-1">
          Best Countries for Education Loan
        </h3>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-x-3 gap-y-4">
        {LENDERS.map((item) => (
          <button
            key={item.name}
            type="button"
            onClick={() => handleSelect(item.name)}
            className="w-[70px]  rounded-[4px] border border-[#CBD5E1]/70 bg-white/70 p-1 flex flex-col items-center justify-center hover:shadow-sm hover:border-[#4479CE] transition-colors"
            title={item.name}
          >
            {item.logoSrc && (
              <div className="w-[60px] h-6 mb-0.5 relative">
                <Image
                  src={item.logoSrc}
                  alt={item.name}
                  fill
                  sizes=""
                  className="object-contain"
                />
              </div>
            )}
            <span className="text-xs text-[#2B2B2B] text-center text-nowrap leading-3 line-clamp-2">
              {item.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default LoanLenders