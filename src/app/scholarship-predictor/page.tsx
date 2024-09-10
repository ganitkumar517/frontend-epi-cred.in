import Footer from '@/components/common/Footer'
import Nav from '@/components/common/Nav'
import AcademicInformation from '@/components/scholarship-predictor/AcademicInformation'
import Awards from '@/components/scholarship-predictor/Awards'
import Banner from '@/components/scholarship-predictor/Banner'
import ExtraCurricular from '@/components/scholarship-predictor/ExtraCurricular'
import FinancialInformation from '@/components/scholarship-predictor/FinancialInformation'
import GeneralInformation from '@/components/scholarship-predictor/GeneralInformation'
import SkillsInput from '@/components/scholarship-predictor/Skills'
import React from 'react'

const page = () => {
  return (
    <div>
      <Nav>
    <Banner/>
    <GeneralInformation/>
    <AcademicInformation/>
    <FinancialInformation/>
    <ExtraCurricular/>
    <SkillsInput/>
    <Awards/>
    <div>
    <div className="flex justify-between px-72 py-20">
        <button className="shin bg-white border-gradient p-2 w-[180px] rounded-10 text-linear-gradient font-bold hover:scale-105 transition-custom">
          <div className="text-gradient">Reset</div>
        </button>
        <button  className="shin bg-custom-effect p-2 w-[180px] rounded-10 text-white font-bold hover:scale-105 transition-custom">
        Calculate
        </button>
      </div>
    </div>
        <Footer/>
      </Nav>
    </div>
  )
}

export default page
