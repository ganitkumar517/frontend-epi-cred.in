"use client";

import React, { useState, useEffect } from "react";
import Summary from "./Summary";
import Image from "next/image";
import CartIcon from "../../../public/vectors/cart-icon.svg";
import DocumentIcon from "../../../public/icons/document.svg";
import ClothingIcon from "../../../public/icons/clothing.svg";
import ElectronicsIcon from "../../../public/icons/electronics.svg";
import HealthIcon from "../../../public/icons/health.svg";
import SchoolSuppliesIcon from "../../../public/icons/school-supplies.svg";
import MiscellaneousIcon from "../../../public/icons/miscellaneous.svg";
import { CheckCircleOutlineRounded } from "@mui/icons-material";
import { packinglistData } from "../../constants/packinglistConstant";
import CancelIcon from "@mui/icons-material/Cancel";
import AddCircleIcon from "@mui/icons-material/AddCircle";
import RemoveCircleIcon from "@mui/icons-material/RemoveCircle";

interface ItemDetail {
  name: string;
  count: number;
  status: "Owned" | "Need to Buy";
}

interface PackingListData {
  [key: string]: string[];
}

const data: PackingListData[] = packinglistData;

interface ListTableProps {
  items: string[];
  selectedCategory: string;
}

const ListTable: React.FC<ListTableProps> = ({ items, selectedCategory }) => {
  const [notNeededItems, setNotNeededItems] = useState<string[]>([]);
  const [ownedItems, setOwnedItems] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<{ [key: string]: number }>({});
  const [newItem, setNewItem] = useState<string>(""); // State for new item input
  const [isAddingItem, setIsAddingItem] = useState<boolean>(false); // State to toggle input field
  const [allItems, setAllItems] = useState<string[]>(items);

  const categoryIcons: { [key: string]: string } = {
    Documents: DocumentIcon,
    Clothing: ClothingIcon,
    Electronics: ElectronicsIcon,
    Health: HealthIcon,
    "School supplies": SchoolSuppliesIcon,
    Miscellaneous: MiscellaneousIcon,
  };

  // Handler to toggle the input field for adding a new item
  const toggleAddItemInput = () => {
    setIsAddingItem(!isAddingItem);
    setNewItem(""); // Reset the input field
  };

  useEffect(() => {
    // Whenever items prop changes, update state
    setAllItems(items);
  }, [items]);

  const handleAddItem = () => {
    if (newItem.trim() !== "") {
      setAllItems((prevItems) => [...prevItems, newItem.trim()]);
      setNewItem("");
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
  const needToBuyCount = Object.values(cartItems).reduce(
    (total, count) => total + count,
    0
  );
  const ownedCount = ownedItems.length;
  const totalItems = needToBuyCount + ownedCount;

  const resetSummary = () => {
    setNotNeededItems([]);
    setOwnedItems([]);
    setCartItems({});
  };

  interface ItemDetail {
    name: string;
    count: number;
    status: "Owned" | "Need to Buy";
  }

  const combineItemsFromAllCategories = (): ItemDetail[] => {
    let allItems: ItemDetail[] = [];

    for (const category in data[0]) {
      if (data[0].hasOwnProperty(category)) {
        const items: string[] = data[0][category]; // Ensure correct type assertion

        items.forEach((item: string) => {
          const count = cartItems[item] || 0;
          const status: "Owned" | "Need to Buy" = ownedItems.includes(item)
            ? "Owned"
            : "Need to Buy";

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
    <div className="mt-4 lg:px-20 md:px-10  px-4 flex flex-col xl:flex-row lg:justify-between xl:gap-0 gap-10 ">
      <div>
        <div className="flex justify-between items-center py-2">
          <h1 className="text-[20px] text-[#0F0D1C]  px-2">
            Your Packing List
          </h1>
          <div className="pr-16">
            <button
              className="bg-[#E8E8F2] text-[#3A3A3A] px-4 sm:py-1.5 py-1 rounded-full"
              onClick={toggleAddItemInput}
            >
              {isAddingItem ? "Cancel" : "Add Item"}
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

        <table className="lg:w-[950px] ">
          <thead>{/* Add table headers if needed */}</thead>
          <tbody>
            {allItems.map((item, index) => (
              <tr key={index}>
                <td className="w-[60px] sm:w-[40px] sm:h-[40px] ">
                  {" "}
                  <Image
                    src={categoryIcons[selectedCategory]}
                    alt={`${selectedCategory} icon`}
                    width={36}
                    height={36}
                  />
                </td>
                <td className=" md:w-[400px] w-[200px] h-[35px] md:text-[18px] text-xs md:px-3  px-1  font-semibold text-[#0F0D1C]">
                  {item}
                </td>
                <td className="sm:px-6 md:pr-0 pr-7 py-3 text-center">
                  <button
                    className={`${
                      notNeededItems.includes(item)
                        ? "bg-[#FB9F9F]"
                        : "bg-[#E8E8F2]"
                    } px-4 hidden sm:block py-1.5 text-[#3A3A3A] text-[12px]  rounded-full whitespace-nowrap w-[130px] h-[35px]`}
                    onClick={() => toggleNotNeeded(item)}
                  >
                    {notNeededItems.includes(item) ? (
                      <div>
                        Not Needed <CancelIcon className="px-1 " />
                      </div>
                    ) : (
                      "Not Needed"
                    )}
                  </button>
                  <button
                    className={`${
                      notNeededItems.includes(item)
                        ? "bg-[#FB9F9F]"
                        : "bg-[#E8E8F2]"
                    } w-[36px] h-[36px] block sm:hidden  md:py-1.5 text-[#3A3A3A]  rounded-full  `}
                    onClick={() => toggleNotNeeded(item)}
                  >
                    <div>
                      {" "}
                      <CancelIcon className="px-1 mb-0.5" />
                    </div>
                  </button>
                </td>
                <td className="md:pr-0 pr-7 sm:px-6 text-center">
                  <div
                    className={`${
                      ownedItems.includes(item)
                        ? "bg-[#B1F1B0]"
                        : "bg-[#E8E8F2]"
                    } px-4 py-2 hidden sm:block text-[#3A3A3A] text-[12px] text-center  rounded-full cursor-pointer whitespace-nowrap w-[130px] h-[35px]`}
                    onClick={() => toggleOwned(item)}
                  >
                    {ownedItems.includes(item) ? (
                      <div>
                        Owned <CheckCircleOutlineRounded className="px-1  " />
                      </div>
                    ) : (
                      "Owned"
                    )}
                  </div>
                  <div
                    className={`${
                      ownedItems.includes(item)
                        ? "bg-[#B1F1B0]"
                        : "bg-[#E8E8F2]"
                    } w-[36px] h-[36px] text-[#3A3A3A] text-center block sm:hidden  rounded-full  `}
                    onClick={() => toggleOwned(item)}
                  >
                    {ownedItems.includes(item) ? (
                      <div>
                        <CheckCircleOutlineRounded className=" px-1 mt-1.5" />
                      </div>
                    ) : (
                      <div>
                        <CheckCircleOutlineRounded className="px-1 mt-1.5" />
                      </div>
                    )}
                  </div>
                </td>
                <td className="md:px-10 px-3 py-3 text-center">
                  <div
                    className={`flex items-center justify-center text-center w-[36px] h-[36px] ${
                      selectedCategory === "Documents"
                        ? "opacity-50 cursor-not-allowed"
                        : ""
                    }`}
                  >
                    {cartItems[item] ? (
                      <>
                        <button
                          onClick={() =>
                            selectedCategory !== "Documents" &&
                            decrementItem(item)
                          }
                          disabled={selectedCategory === "Documents"}
                        >
                          <RemoveCircleIcon className="   rounded-full  text-[#FB9F9F] w-[30px] h-[30px]" />
                        </button>
                        <span className="px-2 text-lg">{cartItems[item]}</span>
                        <button
                          onClick={() =>
                            selectedCategory !== "Documents" &&
                            incrementItem(item)
                          }
                          disabled={selectedCategory === "Documents"}
                        >
                          <AddCircleIcon className="   rounded-full  text-[#B1F1B0] w-[30px] h-[30px]" />
                        </button>
                      </>
                    ) : (
                      <button
                      onClick={() => selectedCategory !== 'Documents' && toggleCartItem(item)}
                      disabled={selectedCategory === 'Documents'}
                        className="px-o.5 py-0.5"
                      >
                        
                        <Image src={CartIcon} alt="" />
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
        <Summary
          needToBuyCount={Object.values(cartItems).reduce(
            (total, count) => total + count,
            0
          )}
          ownedCount={ownedItems.length}
          totalItems={
            Object.values(cartItems).reduce(
              (total, count) => total + count,
              0
            ) + ownedItems.length
          }
          onReset={resetSummary}
          itemDetails={allItemDetails}
        />
      </div>
    </div>
  );
};

export default ListTable;
