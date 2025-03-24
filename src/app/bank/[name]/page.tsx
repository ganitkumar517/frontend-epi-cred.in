import { bankData } from '@/components/bank/bankData';
import ClientBankPage from '@/components/bank/page'; // Client-side component
import ComingSoon from '@/components/common/ComingSoon';

// Define metadata dynamically
export async function generateMetadata({ params }: { params: { name: string } }) {
  const bankName = params.name;
  const bankDetails = bankData.find(
    (ele) => ele.title.split(' ').join('-').toLowerCase() === bankName.toLowerCase()
  );

  if (!bankDetails) {
    return {
      title: 'Coming Soon',
      description: 'This page is coming soon.',
    };
  }

  return {
    title: bankDetails.titleTag,
    description: bankDetails.descriptionTag,
    openGraph: {
      title: bankDetails.titleTag,
      description: bankDetails.descriptionTag,
      images: [bankDetails.Image],
      type: 'website',
    },
    canonical: bankDetails.url,
  };
}

// Server Component
export default function BankPage({ params }: { params: { name: string } }) {
  const bankName = params.name;
  const bankDetails = bankData.find(
    (ele) => ele.title.split(' ').join('-').toLowerCase() === bankName.toLowerCase()
  );

  if (!bankDetails) {
    return <ComingSoon />;
  }

  // Pass bankDetails to the client component
  return <ClientBankPage bankDetails={bankDetails} />;
}