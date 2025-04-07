import { countryData } from '@/components/country-page/countryData';
import ClientCountryPage from '@/components/country-page/page'; 
import ComingSoon from '@/components/common/ComingSoon';

// Dynamic metadata generation
export async function generateMetadata({ params }: { params: { name: string } }) {
  const countryName = params.name;
  const countryDetails = countryData.find(
    (ele) => ele.title.split(' ').join('-').toLowerCase() === countryName.toLowerCase()
  );

  if (!countryDetails) {
    return {
      title: 'Coming Soon',
      description: 'This page is coming soon.',
    };
  }

  return {
    title: countryDetails?.titleTag,
    description: countryDetails?.descriptionTag,
    openGraph: {
      title: countryDetails?.titleTag,
      description: countryDetails?.descriptionTag,
      images: [countryDetails?.Image],
      type: 'website',
    },
    canonical: countryDetails?.url,
  };
}

// Server Component
export default function CountryPage({ params }: { params: { name: string } }) {
  const countryName = params.name;
  const countryDetails = countryData.find(
    (ele) => ele.title.split(' ').join('-').toLowerCase() === countryName.toLowerCase()
  );

  if (!countryDetails) {
    return <ComingSoon />;
  }

  // Pass countryDetails to the client component
  return <ClientCountryPage countryDetails={countryDetails} />;
}