
import React, { useState } from 'react';
import { Income}  from './types'; 

interface IncomeModalProps {
  onClose: () => void;
  onConfirm: (newIncome: Income) => void;
 
}

const IncomeModal: React.FC<IncomeModalProps> = ({ onClose, onConfirm }) => {
  const [title, setTitle] = useState('');
  const [target, setTarget] = useState('');
  const [income, setIncome] = useState('');

  const handleConfirm = () => {
    if (title && target && income) {
      onConfirm({
        title,
        date: new Date().toLocaleDateString(),
        target: parseFloat(target),
        income: parseFloat(income),
        month: undefined,
        amount: 0
      });
      onClose();
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full h-full bg-gray-800 bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-lg  w-96 h-[450px]">
        <h2 className="text-xl font-bold mb-4">Add </h2>
        
        <div className="mb-4">
          <label className="block text-sm mb-2">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border w-full p-2 rounded-lg"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm mb-2">Monthly Target</label>
          <input
            type="number"
            value={target}
            onChange={(e) => setTarget(e.target.value)}
            className="border w-full p-2 rounded-lg"
          />
        </div>

        <div className="mb-4">
          <label className="block text-sm mb-2">Monthly Income</label>
          <input
            type="number"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
            className="border w-full p-2 rounded-lg"
          />
        </div>

        <div className="flex flex-col gap-4 ">
          <button
            onClick={handleConfirm}
            className="p-2 bg-custom-effect text-white rounded-lg"
          >
            Confirm
          </button>
          <button
            onClick={onClose}
            className="mr-2 p-2 border-gradient rounded-lg"
          >
          <div className="text-gradient"> Discard</div> 
          </button>
        </div>
      </div>
    </div>
  );
};

export default IncomeModal;
