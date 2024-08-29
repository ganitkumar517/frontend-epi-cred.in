'use client';

import React, { useState , useEffect} from 'react';
import Summary from './Summary';
import Image from 'next/image';
import CartIcon from '../../../public/vectors/cart-icon.svg'
import DocumentIcon from '../../../public/icons/document.svg';
import ClothingIcon from '../../../public/icons/clothing.svg';
import ElectronicsIcon from '../../../public/icons/electronics.svg';
import HealthIcon from '../../../public/icons/health.svg';
import SchoolSuppliesIcon from '../../../public/icons/school-supplies.svg';
import MiscellaneousIcon from '../../../public/icons/miscellaneous.svg';
import { CheckCircleOutlineRounded } from '@mui/icons-material';
import { packinglistData } from '../../constants/packinglistConstant';
import CancelIcon from '@mui/icons-material/Cancel';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';


interface ListTableProps {
  items: string[];
  selectedCategory:string
}

const ListTable: React.FC<ListTableProps> = ({ items, selectedCategory }) => {
  const [notNeededItems, setNotNeededItems] = useState<string[]>([]);
  const [ownedItems, setOwnedItems] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<{ [key: string]: number }>({});
  const [newItem, setNewItem] = useState<string>(''); // State for new item input
  const [isAddingItem, setIsAddingItem] = useState<boolean>(false); // State to toggle input field
  const [allItems, setAllItems] = useState<string[]>(items);

  const categoryIcons: { [key: string]: string } = {
    'Documents': DocumentIcon,
    'Clothing': ClothingIcon,
    'Electronics': ElectronicsIcon,
    'Health': HealthIcon,
    'School supplies': SchoolSuppliesIcon,
    'Miscellaneous': MiscellaneousIcon,
  };

  // Handler to toggle the input field for adding a new item
  const toggleAddItemInput = () => {
    setIsAddingItem(!isAddingItem);
    setNewItem(''); // Reset the input field
  };

  useEffect(() => {
    // Whenever items prop changes, update state
    setAllItems(items);
  }, [items]);

  const handleAddItem = () => {
    if (newItem.trim() !== '') {
      setAllItems((prevItems) => [...prevItems, newItem.trim()]);
      setNewItem('');
      setIsAddingItem(false);
    }
  };


  const toggleNotNeeded = (item: string) => {
    if (notNeededItems.includes(item)) {
      setNotNeededItems(notNeededItems.filter((i) => i !== item));
    } else {
      setNotNeededItems([...notNeededItems, item]);
      if (cartItems[item]) {
        delete cartItems[item]; // Remove from cart items if it's marked as not needed
        setCartItems({ ...cartItems });
      }
      if (ownedItems.includes(item)) {
        setOwnedItems(ownedItems.filter((i) => i !== item)); // Remove from owned if it's marked as not needed
      }
    }
  };

  const toggleOwned = (item: string) => {
    if (ownedItems.includes(item)) {
      setOwnedItems(ownedItems.filter((i) => i !== item));
    } else {
      setOwnedItems([...ownedItems, item]);
      if (cartItems[item]) {
        delete cartItems[item]; // Remove from cart items if it's marked as owned
        setCartItems({ ...cartItems });
      }
      if (notNeededItems.includes(item)) {
        setNotNeededItems(notNeededItems.filter((i) => i !== item)); // Remove from not needed if it's marked as owned
      }
    }
  };

  const toggleCartItem = (item: string) => {
    if (cartItems[item]) {
      delete cartItems[item];
      setCartItems({ ...cartItems });
    } else {
      setCartItems({ ...cartItems, [item]: 1 });
      if (notNeededItems.includes(item)) {
        setNotNeededItems(notNeededItems.filter((i) => i !== item)); // Remove from not needed if it's added to cart
      }
      if (ownedItems.includes(item)) {
        setOwnedItems(ownedItems.filter((i) => i !== item)); // Remove from owned if it's added to cart
      }
    }
  };

  const incrementItem = (item: string) => {
    setCartItems({
      ...cartItems,
      [item]: (cartItems[item] || 0) + 1,
    });
  };

  const decrementItem = (item: string) => {
    if (cartItems[item] > 1) {
      setCartItems({
        ...cartItems,
        [item]: cartItems[item] - 1,
      });
    } else {
      toggleCartItem(item); // If count goes to zero, remove it from cart
    }
  };

  // Calculate counts for Summary
  const needToBuyCount = Object.values(cartItems).reduce((total, count) => total + count, 0);
  const ownedCount = ownedItems.length;
  const totalItems = needToBuyCount + ownedCount;

  const resetSummary = () => {
    setNotNeededItems([]);
    setOwnedItems([]);
    setCartItems({});
  };

  const combineItemsFromAllCategories = () => {
    let allItems = [];

    // Loop through all categories in packinglistData
    for (const category in packinglistData[0]) {
      if (packinglistData[0].hasOwnProperty(category)) {
        const items = packinglistData[0][category];

        // Add each item along with its count and status
        items.forEach((item: string) => {
          const count = cartItems[item] || 0;
          const status = ownedItems.includes(item) ? 'Owned' : 'Need to Buy';
          
          allItems.push({
            name: item,
            count: count,
            status: status,
          });
        });
      }
    }

    return allItems;
  };

  const allItemDetails = combineItemsFromAllCategories();

  return (
    <div className="mt-4 px-20 flex justify-between">
      <div>
      <div className="flex justify-between items-center py-2">
        <h1 className='text-[20px] text-[#0F0D1C]  px-2'>Your Packing List</h1>
        <div className='pr-16'>
        <button
          className="bg-[#E8E8F2] text-[#3A3A3A] px-4 py-1.5 rounded-full"
          onClick={toggleAddItemInput}
        >
          {isAddingItem ? 'Cancel' : 'Add Item'}
        </button>

        </div>
      </div>
      {isAddingItem && (
        <div className="flex items-center mt-2">
          <input
            type="text"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
            className="border border-[#E8E8F2] rounded-full px-4 py-1.5 text-[#3A3A3A] w-[800px] mr-2"
            placeholder="Enter item name"
          />
          <button
            onClick={handleAddItem}
            className="bg-[#B1F1B0] text-[#3A3A3A] px-5 py-1.5 rounded-full"
          >
            Save
          </button>
        </div>
      )}
        <table className="w-[950px] ">
          <thead >
            {/* Add table headers if needed */}
          </thead>
          <tbody >
            {allItems.map((item, index) => (
              <tr key={index} >
                <td className="w-[40px] h-[40px] "> <Image src={categoryIcons[selectedCategory]} alt={`${selectedCategory} icon`} width={36} height={36} /></td>
                <td className="w-[400px] h-[35px] text-[18px] px-3 font-semibold text-[#0F0D1C]">{item}</td>
                <td className="px-6 py-3 text-center">
                  <button
                    className={`${
                      notNeededItems.includes(item) ? 'bg-[#FB9F9F]' : 'bg-[#E8E8F2]'
                    } px-4 py-1.5 text-[#3A3A3A] text-[12px] rounded-full whitespace-nowrap w-[130px] h-[35px]`}
                    onClick={() => toggleNotNeeded(item)}
                  >
                    {notNeededItems.includes(item) ? <div >Not Needed <CancelIcon className='px-1 '/></div> : 'Not Needed'}
                  </button>
                </td>
                <td className=" text-center">
                  <div
                    className={`${
                      ownedItems.includes(item) ? 'bg-[#B1F1B0]' : 'bg-[#E8E8F2]'
                    } px-4 py-1.5 text-[#3A3A3A] text-[12px] rounded-full cursor-pointer whitespace-nowrap w-[120px] h-[33px]`}
                    onClick={() => toggleOwned(item)}
                  >
                   {ownedItems.includes(item) ? <div>Owned <CheckCircleOutlineRounded className='px-1 '/></div> : 'Owned'}
                  </div>
                </td>
                <td className="px-10 py-3 text-center">
                  <div className="flex items-center justify-center text-center w-[36px] h-[36px]">
                    {cartItems[item] ? (
                      <>
                        <button
                         
                          onClick={() => decrementItem(item)}
                        >
                          <RemoveCircleIcon className="   rounded-full  text-[#FB9F9F] w-[30px] h-[30px]"/>
                        </button>
                        <span className="px-2 text-lg">{cartItems[item]}</span>
                        <button
                          
                          onClick={() => incrementItem(item)}
                        >
                          <AddCircleIcon  className="   rounded-full  text-[#B1F1B0] w-[30px] h-[30px]"/>
                        </button>
                      </>
                    ) : (
                      <button onClick={() => toggleCartItem(item)} className='px-o.5 py-0.5'> 
                        {/* Replace this with your cart SVG */}
                       <Image src={CartIcon} alt=""/>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))} {items.map((item, index) => (
              <tr key={index} >
                <td className="w-[40px] h-[40px] "> <Image src={categoryIcons[selectedCategory]} alt={`${selectedCategory} icon`} width={36} height={36} /></td>
                <td className="w-[400px] h-[35px] text-[18px] px-3 font-semibold text-[#0F0D1C]">{item}</td>
                <td className="px-6 py-3 text-center">
                  <button
                    className={`${
                      notNeededItems.includes(item) ? 'bg-[#FB9F9F]' : 'bg-[#E8E8F2]'
                    } px-4 py-1.5 text-[#3A3A3A] text-[12px] rounded-full whitespace-nowrap w-[130px] h-[35px]`}
                    onClick={() => toggleNotNeeded(item)}
                  >
                    {notNeededItems.includes(item) ? <div >Not Needed <CancelIcon className='px-1 '/></div> : 'Not Needed'}
                  </button>
                </td>
                <td className=" text-center">
                  <div
                    className={`${
                      ownedItems.includes(item) ? 'bg-[#B1F1B0]' : 'bg-[#E8E8F2]'
                    } px-4 py-1.5 text-[#3A3A3A] text-[12px] rounded-full cursor-pointer whitespace-nowrap w-[120px] h-[33px]`}
                    onClick={() => toggleOwned(item)}
                  >
                   {ownedItems.includes(item) ? <div>Owned <CheckCircleOutlineRounded className='px-1 '/></div> : 'Owned'}
                  </div>
                </td>
                <td className="px-10 py-3 text-center">
                  <div className="flex items-center justify-center text-center w-[36px] h-[36px]">
                    {cartItems[item] ? (
                      <>
                        <button
                         
                          onClick={() => decrementItem(item)}
                        >
                          <RemoveCircleIcon className="   rounded-full  text-[#FB9F9F] w-[30px] h-[30px]"/>
                        </button>
                        <span className="px-2 text-lg">{cartItems[item]}</span>
                        <button
                          
                          onClick={() => incrementItem(item)}
                        >
                          <AddCircleIcon  className="   rounded-full  text-[#B1F1B0] w-[30px] h-[30px]"/>
                        </button>
                      </>
                    ) : (
                      <button onClick={() => toggleCartItem(item)} className='px-o.5 py-0.5'> 
                        {/* Replace this with your cart SVG */}
                       <Image src={CartIcon} alt=""/>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div>
        <Summary needToBuyCount={Object.values(cartItems).reduce((total, count) => total + count, 0)}
          ownedCount={ownedItems.length}
          totalItems={Object.values(cartItems).reduce((total, count) => total + count, 0) + ownedItems.length}
          onReset={resetSummary}
          itemDetails={allItemDetails}/>
      </div>
    </div>
  );
};

export default ListTable;
