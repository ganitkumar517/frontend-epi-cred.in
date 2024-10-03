'use client'
import * as React from 'react';

interface EligibilityText {
  data: any;
  title: string;
}
const EligibilityText: React.FC<EligibilityText> = ({ data, title }) => {



  return (
    <div className="flex flex-col justify-center items-center mt-12">
      <h1 className='text-[#02347D] text-3xl font-bold'>{title}</h1>
      <ol className='mt-8 text-lg text-[#02347D] list-disc '>
        <li>The applicant must be an Indian citizen.</li>
        <li>The student should have secured admission to a recognized university.</li>
        <li>The course must be recognized by UGC, AICTE, or other relevant authorities.</li>
      </ol>
    </div>
  );
}
export default EligibilityText;