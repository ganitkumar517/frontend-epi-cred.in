import HealthInsuranceTable from "@/components/health-insurance-compare/page";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Health Insurance – Secure Your Studies with the Best Plans",
    description:
        "Get the best health insurance plans for students studying in India and abroad. Compare coverage, benefits, and premiums to stay protected with EpiCred.",
    openGraph: {
        title: "Health Insurance – Secure Your Studies with the Best Plans",
        description:
            "Get the best health insurance plans for students studying in India and abroad. Compare coverage, benefits, and premiums to stay protected with EpiCred.",
        type: "website",
        images: [
            {
                url: "https://res.cloudinary.com/dydvnnl6r/image/upload/v1741584604/og-images/ndeyuf4jqvet0zceu73o.png",
                alt: "Health Insurance Comparison",
            },
        ],
    },
    alternates: {
        canonical: "https://epicred.in/health-insurance-compare",
    },
};

export default function Page() {
    return <HealthInsuranceTable />;
}
