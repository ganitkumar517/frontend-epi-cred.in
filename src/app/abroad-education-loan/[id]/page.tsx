import React from "react";
import { Metadata } from "next";
import { countryData } from "@/components/country-page/countryData";
import ClientCountryPage from "@/components/country-page/page";
import ComingSoon from "@/components/common/ComingSoon";

interface CountryPageProps {
  params: { id: string }; 
}


export async function generateMetadata({ params }: CountryPageProps): Promise<Metadata> {
  const countryId = params.id;
  const countryDetails = countryData.find(
    (ele) => ele.title.split(" ").join("-").toLowerCase() === countryId.toLowerCase()
  );

  if (!countryDetails) {
    return {
      title: "Coming Soon",
      description: "This page is coming soon.",
    };
  }

  return {
    title: countryDetails.titleTag,
    description: countryDetails.descriptionTag,
    openGraph: {
      title: countryDetails.titleTag,
      description: countryDetails.descriptionTag,
      images: [countryDetails.Image],
      type: "website",
      url: countryDetails.url,
      siteName: "EpiCred",
    },
    alternates: {
      canonical: countryDetails.url,
    },
  };
}


export default function Page({ params }: CountryPageProps) {
  const countryId = params.id;
  const countryDetails = countryData.find(
    (ele) => ele.title.split(" ").join("-").toLowerCase() === countryId.toLowerCase()
  );

  if (!countryDetails) {
    return <ComingSoon />;
  }

  return <ClientCountryPage countryDetails={countryDetails} />;
}
