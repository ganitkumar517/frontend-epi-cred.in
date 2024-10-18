'use client';

import React, { useEffect, useState } from 'react';
import { packinglistCategory, packinglistData } from '../../constants/packinglistConstant';
import ListTable from './ListTable';


type Category = 'Documents' | 'Clothing' | 'Electronics' | 'Health' | 'School supplies' | 'Miscellaneous';


type PackingListData = Record<Category, string[]>;

const PackingList: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category>(packinglistCategory[0] as Category);
  const [categoryItems, setCategoryItems] = useState<string[]>([]);

  useEffect(() => {
    const data = packinglistData[0] as PackingListData;
    const items = data[selectedCategory];
    setCategoryItems(items || []);
  }, [selectedCategory]);

  return (
    <div className='py-10'>
      <div className="text-base flex flex-col justify-center wow animate__animated animate__fadeInUp">
        <div className="flex justify-start gap-5 lg:px-24 md:px-10 px-4 py-2 overflow-x-auto md:overflow-x-visible">
          {packinglistCategory.map((ele, index) => (
            <div
              key={index}
              onClick={() => setSelectedCategory(ele as Category)} 
              className={`${
                selectedCategory === ele ? 'border-gradient font-bold py-2.5' : 'border border-secondary-50'
              } text-[#3A3A3A] lg:w-[150px] py-2.5 whitespace-nowrap  px-4  text-center lg:text-base text-xs items-center sm:text-sm !rounded-full cursor-pointer wow animate__animated animate__fadeInUp`}
            >
              {ele}
            </div>
          ))}
        </div>
      </div>
      <div className='mt-10'>
        <ListTable items={categoryItems} selectedCategory={selectedCategory} />
      </div>
    </div>
  );
};

export default PackingList;
