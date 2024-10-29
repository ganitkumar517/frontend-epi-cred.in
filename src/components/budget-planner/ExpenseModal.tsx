import React, { useState } from 'react';
import { Expense } from './types';

interface ExpenseModalProps {
  categories: { name: string; svg: string }[];
  onClose: () => void;
  onConfirm: (newExpense: Expense) => void;
}

const ExpenseModal: React.FC<ExpenseModalProps> = ({ categories, onClose, onConfirm }) => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  const handleConfirm = () => {
    const selectedCat = categories.find(cat => cat.name === selectedCategory);
    const newExpense: Expense = {
      category: selectedCategory,
      title,
      amount: parseFloat(amount),
      date: new Date().toLocaleDateString(),
      svg: selectedCat ? selectedCat.svg : "",
      month: undefined
    };
    onConfirm(newExpense);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg w-96 h-[450px]">
        <div className="mb-4">
          <label className="block mb-2">Category</label>
          <select
            className="border border-gray-300 rounded-lg w-full p-2 shadow-[0px_0px_14px_0px_#00000021]"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.name} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-6">
          <label className="block mb-2">Title</label>
          <input
            type="text"
            required
            className="border border-gray-300 rounded-lg w-full p-2 shadow-[0px_0px_14px_0px_#00000021] required"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2">Amount</label>
          <input
            type="number"
            required
            className="border border-gray-300 rounded-lg w-full p-2 shadow-[0px_0px_14px_0px_#00000021]"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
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

export default ExpenseModal;
