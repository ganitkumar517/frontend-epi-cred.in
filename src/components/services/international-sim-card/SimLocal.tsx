import Image from 'next/image'
import React from 'react'
import SendIcon from '@mui/icons-material/Send';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

const SimLocal = () => {
  const foodTypes = [
    {
      type: "uk",
      image: "/images/UK.png",
      label: "Plans For United Kingdom",
      icons: [
        { icon: SendIcon, text: "20GB data " },
        { icon: SendIcon, text: "From $12.50 " },
      ],
    },
    {
      type: "us",
      image: "/images/US.png",
      label: "Non-Plans For United States",
      icons: [
        { icon: SendIcon, text: "3GB data" },
        { icon: SendIcon, text: "From $9.50" },
      ],
    },
    {
      type: "japan",
      image: "/images/japan.png",
      label: "Non-Plans For Japan",
      icons: [
        { icon: SendIcon, text: "5GB data " },
        { icon: SendIcon, text: "From $12.50 " },
      ],
    },
    {
      type: "thailand",
      image: "/images/thailand.png",
      label: "Non-Plans For Thailand",
      icons: [
        { icon: SendIcon, text: "3GB data " },
        { icon: SendIcon, text: "From $9.50 " },
      ],
    },
    {
      type: "france",
      image: "/images/france.png",
      label: "Non-Plans For France ",
      icons: [
        { icon: SendIcon, text: "3GB data " },
        { icon: SendIcon, text: "From $8.25" },
      ],
    },
    {
      type: "australia",
      image: "/images/Canada.png",
      label: "Non-Plans For Australia ",
      icons: [
        { icon: SendIcon, text: "1GB data" },
        { icon: SendIcon, text: "From $5.00 " },
      ],
    },
    {
      type: "canada",
      image: "/images/Australia.png",
      label: "Non-Plans For Canada ",
      icons: [
        { icon: SendIcon, text: "1GB data" },
        { icon: SendIcon, text: "From $4.50" },
      ],
    },
    {
      type: "germany",
      image: "/images/Germany.png",
      label: "Non-Plans For Germany ",
      icons: [
        { icon: SendIcon, text: "Protein rich" },
        { icon: SendIcon, text: "Farm sourced" },
      ],
    },
  ];

  const renderCard = (card: typeof foodTypes[number], index: number) => (
    <div
      key={index}
      className="p-2.5 border-[1px] w-full  rounded-xl cursor-pointer hover:border-gradient hover:border-2"
    >
      <Image
        src={card.image}
        width={300}
        height={110}
        className="w-full rounded-md"
        alt={card.label}
      />
      <p className="font-montserrat text-base font-normal leading-7 text-start mt-3 text-[#4479ce]">
        {card.label}
      </p>
      {card.icons.map((item, i) => (
        <div key={i} className="flex items-center gap-4 my-4">
          <item.icon className="text-[#1F3F77] text-sm mt-1" />
          <p className="text-sm">{item.text}</p>
        </div>
      ))}
    </div>
  );

  const responsive = {
    0: { items: 1 },
    480: { items: 1 },
    640: { items: 2 },
  };

  return (
    <div className="mt-16">
      <h2 className="text-2xl md:text-3xl font-bold text-center">
        Sim <span className="text-gradient">Local</span>
      </h2>

      {/* Desktop Grid */}
      <div className="hidden md:grid lg:grid-cols-4 grid-cols-3 gap-7 xl:px-20 md:px-10 mt-10">
        {foodTypes.map((foodType, index) => renderCard(foodType, index))}
      </div>

      {/* Mobile Carousel */}
      <div className="block md:hidden py-10 w-full px-4">
        <AliceCarousel
          mouseTracking
          items={foodTypes.map((card, index) => renderCard(card, index))}
          responsive={responsive}
          disableDotsControls={false}
          disableButtonsControls={true}
          
        />
      </div>
    </div>
  );
};

export default SimLocal;
