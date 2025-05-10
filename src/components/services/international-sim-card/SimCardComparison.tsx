import SendIcon from '@mui/icons-material/Send';
import Image from 'next/image';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';

const simCards = [
  {
    name: 'Yesim',
    image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_170,h_60/services/xieg25qfnbwcdnyyerwv.svg',
    features: [
      'Coverage in 140+ Countries',
      'Pay per GB at Local Rates',
      'International Coverage at Competitive Prices',
      'Unlimited Data Plans Available',
      'Pay Only for the Data You Use',
      'Unlimited Days of Use',
      'Activate/Deactivate Anytime',
      'Seamless E-SIM Technology',
      'Global Connectivity Without Roaming Fees',
      'Flexible Data Plans for Students',
      'Instant Activation for Immediate Use',
      'Customizable Plans for Data, Calls, and Text',
      'Easy Set-Up and Management via App or Website',
      'No Need for Multiple SIM Cards While Traveling',
      'Destinations: Europe, Asia, America and many more',
    ],
  },
  {
    name: 'Tello',
    image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_170,h_60/services/vaprio72smvfxq4k5dec.svg',
    features: [
      'Coverage in 250+ Countries & Territories',
      'Straightforward & Affordable Rates',
      'Pay for the Data You Use',
      'No Roaming Fees',
      'Flexible Activation & Deactivation',
      'eSIM Compatible',
      'Plans start at $10/month',
      'Unlimited Talk & Text Options',
      'Data Usage Customizable to Your Needs',
      'Seamless Connectivity for Students & Travelers',
      'Easy Online Management',
      'Destinations: Europe, Asia, America and many more',
    ],
  },
  {
    name: 'Ubigi',
    image: 'https://res.cloudinary.com/dydvnnl6r/image/upload/w_170,h_60/services/bnuz4oobpr6wlcyb6njp.svg',
    features: [
      'Digital SIM Card',
      'Instant Setup',
      'Prepaid Plans',
      'Coverage in 200+ Destinations',
      'Easy Top-Up Plans Starting as Low as 4 Euro in Europe',
      'Seamless Connectivity with No Roaming Charges',
      'Global Reach for Travelers and Students',
      'Simple Activation & Deactivation',
      'No Hidden Fees',
      'Flexible Plans for Data, Talk, and Text',
      'User-Friendly Management via App or Website',
      'Destinations: Europe, Asia, America and many more',
    ],
  },
];

const renderCard = (card: typeof simCards[number]) => (
  <div key={card.name} className="border rounded-xl p-6 shadow-sm hover:shadow-md transition w-full">
    <div className="flex justify-center mb-4">
      <Image src={card.image} alt={card.name} width={60} height={60} />
    </div>
    <h3 className="text-xl text-center font-bold mb-4">{card.name}</h3>
    <ul className="space-y-5">
      {card.features.map((feature, i) => (
        <li key={i} className="flex items-start gap-3">
          <SendIcon className="text-[#1F3F77] mt-1" fontSize="small" />
          <p className="text-sm">{feature}</p>
        </li>
      ))}
    </ul>
  </div>
);

const responsive = {
  0: { items: 1 },
  480: { items: 1 },
  768: { items: 2 },
};

const SimCardComparison = () => {
  return (
    <div className="py-10 px-4 md:px-10 bg-white">
      <h2 className="text-center text-2xl md:text-3xl font-semibold mb-10">
        Comparison Of{' '}
        <span className="text-gradient bg-gradient-to-r from-[#7B61FF] to-[#FF4EAE] text-transparent bg-clip-text">
          International SIM Card Providers
        </span>
      </h2>

      {/* Grid view for desktop */}
      <div className="hidden md:grid grid-cols-1 md:grid-cols-3 gap-6">
        {simCards.map((card) => renderCard(card))}
      </div>

      {/* Carousel for mobile */}
      <div className="block md:hidden">
        <AliceCarousel
          mouseTracking
          items={simCards.map((card) => renderCard(card))}
          responsive={responsive}
          disableDotsControls={false}
          disableButtonsControls={true}
        />
      </div>
    </div>
  );
};

export default SimCardComparison;
