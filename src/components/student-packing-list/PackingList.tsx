'use client';

import React, { useEffect, useState } from 'react';
import { packinglistCategory, packinglistData } from '../../constants/packinglistConstant';
import ListTable from './ListTable';

const PackingList = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>(packinglistCategory[0]);
  const [categoryItems, setCategoryItems] = useState<string[]>([]);

  useEffect(() => {
    // Update categoryItems based on selectedCategory
    const items = packinglistData[0][selectedCategory];
    setCategoryItems(items || []);
  }, [selectedCategory]);

  return (
    <div className='py-10'>
      <div className="text-base flex flex-col justify-center wow animate__animated animate__fadeInUp">
        <div className="flex justify-start gap-5 px-24 ">
          {packinglistCategory.map((ele, index) => (
            <div
              key={index}
              onClick={() => setSelectedCategory(ele)} // Set the selected category on click
              className={`${selectedCategory === ele
                ? 'border-gradient font-bold'
                : 'border border-secondary-50'
                } text-[#3A3A3A]  w-[150px] py-2 px-4 text-center text-[16px] !rounded-full cursor-pointer wow animate__animated animate__fadeInUp`}
            >
              {ele}
            </div>
          ))}
        </div>
      </div>
      {/* Display the ListTable component for the selected category */}
      <div className='mt-10'>

      <ListTable items={categoryItems} selectedCategory={selectedCategory}/>
      </div>
    </div>
  );
};

export default PackingList;
