import React from 'react'
import Heading from './Heading'
import SessionForm from './SessionForm'
import ExpertIcon from '../../../public/image/Expert-icon.svg'
import Image from 'next/image'
import HighLighter from '../../../public/vectors/BookSessionHighlighter.svg'
export default function BookSession() {
    return (
      <div
        className="py-16 bg-primary-75 flex flex-col items-center"
        style={{
          backgroundImage: "linear-gradient(120deg, #f093fb 0%, #f5576c 100%)",
        }}
      >
        <div className="bg-[#FFFFFF]  pl-20 pr-5 py-10 rounded-10 w-[980px]">
          <Heading
            startText={"Book a live counselling session, For "}
            endText={"Free !"}
            HighLighterComponent={
              <Image src={HighLighter} className="absolute right-0 -top-2" />
            }
          />
          <div className="mt-14">
            <div className="flex items-center justify-between gap-20">
              <SessionForm />
              <Image src={ExpertIcon} />
            </div>
          </div>
        </div>
      </div>
    );
}
