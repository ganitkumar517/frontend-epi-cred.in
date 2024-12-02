// ExpenseModal.tsx
import React, { useState } from 'react';
import { Expense, Income } from './types';

interface ExpenseModalProps {
  categories: { name: string; svg: string }[];
  modalType: 'income' | 'expense';
  onClose: () => void;
  onConfirm: (entry: Expense | Income) => void;
}

const ExpenseModal: React.FC<ExpenseModalProps> = ({ categories, modalType, onClose, onConfirm }) => {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const maxLetters = 15;

  const handleConfirm = () => {
    const selectedCat = categories.find(cat => cat.name === selectedCategory);
    
    // Create entry based on modal type
    const entry = modalType === 'expense'
      ? {
          category: selectedCategory,
          title,
          targetAmount: parseFloat(targetAmount),
          date,
          svg: selectedCat ? selectedCat.svg : "",
          month: undefined,
          expense: parseFloat(amount),
        } as Expense
      : {
          title,
          targetAmount: parseFloat(targetAmount),
          date,
          month: undefined,
          income: parseFloat(amount),
        } as Income;

    onConfirm(entry);
    onClose();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;
    if (input.length <= maxLetters) {
      setTitle(input);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-20">
      <div className="bg-white p-6 rounded-lg w-96 h-auto">
        {modalType === 'expense' && (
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
        )}
        
        <div className="mb-4">
          <label className="block mb-2">Title</label>
          <input
            type="text"
            required
            className="border border-gray-300 rounded-lg w-full p-2 shadow-[0px_0px_14px_0px_#00000021]"
            value={title}
            onChange={handleInputChange}
          />
          <p className="text-sm text-gray-500">
          {title.length}/{maxLetters} characters
      </p>
        </div>

        <div className="mb-4">
          <label className="block mb-2">{modalType === 'expense' ? 'Expense Amount' : 'Income Amount'}</label>
          <input
            type="number"
            required
            className="border border-gray-300 rounded-lg w-full p-2 shadow-[0px_0px_14px_0px_#00000021]"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="block mb-2">Target Amount</label>
          <input
            type="number"
            required
            className="border border-gray-300 rounded-lg w-full p-2 shadow-[0px_0px_14px_0px_#00000021]"
            value={targetAmount}
            onChange={(e) => setTargetAmount(e.target.value)}
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2">Date</label>
          <input
            type="date"
            required
            className="border border-gray-300 rounded-lg w-full p-2 shadow-[0px_0px_14px_0px_#00000021]"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-4">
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
            <div className="text-gradient">Discard</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ExpenseModal;
