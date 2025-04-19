/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/services/scholarships',
        destination: '/scholarships',
        permanent: true,
      },
      {
        source: '/faqs',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blog/create',
        destination: '/blog',
        permanent: true,
      },
      {
        source: "/education-loan-for-hotel-management",
        destination: "/",
        permanent: true
      },
      {
        source: "/education-loan-for-bds",
        destination: "/",
        permanent: true
      },
      {
        source: "/education-loan-refinance",
        destination: "/refinancing",
        permanent: true
      },
      {
        source: "/services/scholarships/aga-khan-foundation-scholarship",
        destination: "/scholarships/aga-khan-foundation-scholarship",
        permanent: true
      },
      {
        source: "/education-loan-for-pg-diploma",
        destination: "/",
        permanent: true
      },
      {
        source: "/home",
        destination: "/",
        permanent: true
      },
      {
        source: "/user/login",
        destination: "/",
        permanent: true
      },
      {
        source: "/services/scholarships/rhode-scholarships",
        destination: "/scholarships/rhode-scholarships",
        permanent: true
      },
      {
        source: "/services/scholarships/chevening-scholarship",
        destination: "/scholarships/chevening-scholarship",
        permanent: true
      },
      {
        source: "/services/scholarships/inlaks-scholarship",
        destination: "/scholarships/inlaks-scholarship",
        permanent: true
      },
      {
        source: "/bank",
        destination: "/",
        permanent: true
      },
      {
        source: "/services/scholarships/daad-scholarships-germany",
        destination: "/scholarships/daad-scholarships-germany",
        permanent: true
      },
      {
        source: "/services/flight-tickets",
        destination: "/",
        permanent: true
      },
      {
        source: "/step",
        destination: "/",
        permanent: true
      },
      {
        source: "/education-loan-for-pilot-training",
        destination: "/",
        permanent: true
      },
      {
        source: "/services/scholarships/fulbright-scholarship",
        destination: "/scholarships/fulbright-scholarship",
        permanent: true
      },
      {
        source: "/services/scholarships/jn-tata-endowment-scholarship",
        destination: "/scholarships/jn-tata-endowment-scholarship",
        permanent: true
      },
      {
        source: "/services/scholarships/erasmus-mundus-scholarship",
        destination: "/scholarships/erasmus-mundus-scholarship",
        permanent: true
      },
      {
        source: "/services/scholarships/narotam-sekhsaria-scholarship",
        destination: "/scholarships/narotam-sekhsaria-scholarship",
        permanent: true
      },
      {
        source: "/services/scholarships/gates-cambridge-scholarship",
        destination: "/scholarships/gates-cambridge-scholarship",
        permanent: true
      },
      {
        source: "/education-loan-for-btech",
        destination: "/",
        permanent: true
      },
      {
        source: "/education-loan-for-ca",
        destination: "/",
        permanent: true
      },
      {
        source: "/education-loan-for-mba",
        destination: "/",
        permanent: true
      },
      {
        source: "/education-loan-for-mbbs",
        destination: "/",
        permanent: true
      },
      {
        source: "/international-sim-cards-&-internet-rates",
        destination: "/sim-card",
        permanent: true
      },
      {
        source: "/education-loan-for-bda",
        destination: "/",
        permanent: true
      },
      {
        source: "/education-loan-for-bsc-nursing",
        destination: "/",
        permanent: true
      },
      {
        source: "/testimonials",
        destination: "/",
        permanent: true
      },
      {
        source: "/study-visa-fee-calculator",
        destination: "/",
        permanent: true
      },
      {
        source: "/education-loan-for-bca",
        destination: "/",
        permanent: true
      },
      {
        source: "/university-compare",
        destination: "/",
        permanent: true
      },
      {
        source: "/services/scholarships/felix-scholarship",
        destination: "/scholarships/felix-scholarship",
        permanent: true
      },
      {
        source: "/explore-more",
        destination: "/",
        permanent: true
      },
      {
        source: "/education-loan-for-ug/bachelors/diploma",
        destination: "/",
        permanent: true
      },
      {
        source: "/sop-review",
        destination: "/sop-generator",
        permanent: true
      },
      {
        source: "/admit-predictor",
        destination: "/",
        permanent: true
      },
      {
        source: "/forums",
        destination: "/",
        permanent: true
      },
      {
        source: "/education-loan-for-pg/masters/mba",
        destination: "/",
        permanent: true
      },
      {
        source: "/check-loan-eligibility",
        destination: "/education-loan-eligibility-checker",
        permanent: true
      },
      {
        source: "/country-page",
        destination: "/services/abroad-education-loan/us-student-loans",
        permanent: true
      },
      {
        source: "/trending-page",
        destination: "/",
        permanent: true
      },
      {
        source: "/terms-of-service",
        destination: "/terms-&-conditions",
        permanent: true
      },
      {
        source: "/lending-partner/prodigy-finance",
        destination: "/bank/prodigy-finance-education-loan",
        permanent: true
      },
      {
        source: "/lending-partner/avanse",
        destination: "/bank/avanse-education-loan",
        permanent: true
      },
      {
        source: "/repayment-calculator",
        destination: "/loan-repayment-calculator",
        permanent: true
      },
      {
        source: "/graduation-loan",
        destination: "/",
        permanent: true
      },
      {
        source: "/career-page",
        destination: "/",
        permanent: true
      },
      {
        source: "/lending-partner/auxilo",
        destination: "/bank/auxilo-education-loan",
        permanent: true
      }
    ]
  },
  images: {
    domains: ["res.cloudinary.com", "api.dicebear.com", "cdn.weatherapi.com", "img.youtube.com"],
    dangerouslyAllowSVG: true,
  },
};

export default nextConfig;
