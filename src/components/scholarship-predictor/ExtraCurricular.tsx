'use client'

import React, { useState } from 'react';
import Image from 'next/image';
import NGO from '../../../public/tools/ngo.svg'
import Assosciation from '../../../public/tools/assosciation.svg'
import Hobbies from '../../../public/tools/hobbies.svg'
import Competetive from '../../../public/tools/competetive.svg'
import Competition from '../../../public/tools//competition.svg'
import Performance from '../../../public/tools/performance.svg'


const cardData = [
  { imgSrc: NGO, description: 'NGO / Social Volunteering', imgAlt: 'NGO' },
  { imgSrc: Assosciation, description: 'Associations / Clubs ', imgAlt: 'Associations' },
  { imgSrc: Competetive, description: 'Competitive Sports ', imgAlt: 'Competetive' },
  { imgSrc: Performance, description: 'Performance Arts', imgAlt: 'Performance' },
  { imgSrc: Competition, description: 'Competitions', imgAlt: 'Competition' },
  { imgSrc: Hobbies, description: 'Hobbies', imgAlt: 'Hobbies' },
];

const Card = ({ card, selected, onClick }: any) => (
  <div
    className={`w-[180px] h-[180px] p-8 rounded-xl cursor-pointer ${selected ? 'border border-gradient' : 'border border-[#E5EDF9]'
      }`}
    onClick={onClick}
    style={{ boxShadow: '0px 16px 32px 0px #4479CE14' }}
  >
    <Image src={card.imgSrc} alt={card.imgAlt} width={112} height={100} />
    <p className="text-[#3A3A3A] text-xs py-3">{card.description}</p>
  </div>
);

const ExtraCurricular = ({ formik }: { formik: any }) => {
  const [selectedAchievements, setSelectedAchievements] = useState<number[]>([]);

  const handleMultipleSelect = (index: number) => {
    setSelectedAchievements((prevSelected) => {
      const updatedSelection = prevSelected.includes(index)
        ? prevSelected.filter(i => i !== index)
        : [...prevSelected, index];

      const selectedDescriptions = updatedSelection.map(i => cardData[i].description);

      formik.setValues({
        ...formik.values,
        ExtraCurricular: selectedDescriptions,
      });
      return updatedSelection;
    });
  };

  return (
    <div className="flex flex-col justify-center pt-8">
      <div className='px-64 py-3'>

        <h1 className='text-4xl text-[#02347D] font-bold'>Extra Curricular Information</h1>
      </div>
      <div className='px-64'>
        <p className="py-5 text-2xl font-bold pt-4">
          What all of the following have been engaged in? {' '}
          <span className="text-[#6B6B6B] text-xl ">(last 2 years only) (You can choose multiple)</span>
        </p>        <div className="grid grid-cols-3 text-center gap-4 py-3 ">
          {cardData.map((card, index) => (
            <Card
              key={index}
              card={card}
              selected={selectedAchievements.includes(index)}
              onClick={() => handleMultipleSelect(index)}
            />
          ))}

        </div>
      </div>
    </div>

  );
};

export default ExtraCurricular;