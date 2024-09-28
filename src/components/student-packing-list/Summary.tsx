import React from 'react';
import Cart from '../../../public/bank-logo/cart.svg';
import Owned from '../../../public/bank-logo/owned.svg';
import Hamburger from '../../../public/bank-logo/hamburger.svg';
import Image from 'next/image';
import jsPDF from 'jspdf';

interface SummaryProps {
  needToBuyCount: number;
  ownedCount: number;
  totalItems: number;
  onReset: () => void;
  itemDetails: { name: string; count: number; status: string }[];
}

const Summary: React.FC<SummaryProps> = ({ needToBuyCount, ownedCount, totalItems, onReset, itemDetails }) => {
  const exportPDF = () => {
    const doc = new jsPDF();
    
    doc.text('Summary', 10, 10);
    doc.text(`Need To Buy: ${needToBuyCount}`, 20, 30);
    doc.text(`Already Owned: ${ownedCount}`, 20, 40);
    doc.text(`Total Items: ${totalItems}`, 20, 50);
   
    // Adding table header
    doc.text('Item', 20, 70);
    doc.text('Count', 100, 70);
    doc.text('Status', 150, 70);
    
    // Filter the items to include only those with a count > 0 and those in the cart
    const filteredItems = itemDetails.filter(item => item.count > 0);

    // Adding table rows for each filtered item
    filteredItems.forEach((item, index) => {
      const yPosition = 80 + (index * 10);
      doc.text(item.name, 20, yPosition);
      doc.text(item.count.toString(), 100, yPosition);
      doc.text(item.status, 150, yPosition);
    });

    doc.save('summary.pdf');
  };

  return (
    <div className="w-full lg:px-0 px-6 max-w-sm md:max-w-3xl xl:max-w-sm flex items-start flex-col gap-8 max-xl:mx-auto">
      <div className="p-6 border border-gray-200 rounded-3xl w-full  lg:w-[350px] group transition-all duration-500 hover:border-gray-400">
        <h2 className="font-bold text-[20px] leading-10 text-[#0F0D1C]">Summary</h2>
        <div className="py-6 border-b border-gray-200">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className='flex gap-2'>
              <Image src={Cart} alt=" " width={48} height={48} />
              <p className="font-semibold mt-3 text-[16px] text-[#0F0D1C]">Need To Buy</p>
            </div>
            <p className="font-semibold text-[16px] text-[#0F0D1C]">{needToBuyCount}</p>
          </div>
          <div className="flex items-center justify-between gap-4 mb-5">
            <div className='flex gap-2'>
              <Image src={Owned} alt=" " width={48} height={48} />
              <p className="font-semibold mt-3 text-[16px] text-[#0F0D1C]">Already Owned</p>
            </div>
            <p className="font-semibold text-[16px] text-[#0F0D1C]">{ownedCount}</p>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div className='flex gap-2'>
              <Image src={Hamburger} alt=" " width={48} height={48} />
              <p className="font-semibold mt-3 text-[16px] text-[#0F0D1C]">Total Items</p>
            </div>
            <p className="font-semibold text-[16px] text-[#0F0D1C]">{totalItems}</p>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center">
          <button
            className="shin bg-custom-effect p-2 w-full h-[40px] rounded-10 my-3 text-white font-bold wow animate__animated animate__fadeInUp hover:scale-105 transition-custom"
            onClick={exportPDF}
          >
            Export list
          </button>
          <button
            className='border-gradient p-2 w-full h-[40px]   rounded-10'
            onClick={onReset}
          >
            <div className='text-gradient font-bold'>
              Reset
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Summary;
