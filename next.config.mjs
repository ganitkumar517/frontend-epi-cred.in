/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.epicred.in',
          },
        ],
        destination: 'https://epicred.in/:path*',
        permanent: true,
      },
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
      },
      {
        source: "/services/abroad-education-loan/us-student-loans",
        destination: "/abroad-education-loan/us-student-loans",
        permanent: true
      },
      {
        source: "/services/abroad-education-loan/student-loan-uk",
        destination: "/abroad-education-loan/student-loan-uk",
        permanent: true
      },
      {
        source: "/services/abroad-education-loan/student-loan-germany",
        destination: "/abroad-education-loan/student-loan-germany",
        permanent: true
      },
      {
        source: "/services/abroad-education-loan/student-loan-australia",
        destination: "/abroad-education-loan/student-loan-australia",
        permanent: true
      },
      {
        source: "/services/abroad-education-loan/student-loan-france",
        destination: "/abroad-education-loan/student-loan-france",
        permanent: true
      },
      {
        source: "/services/abroad-education-loan/education-loan-for-ireland",
        destination: "/abroad-education-loan/education-loan-for-ireland",
        permanent: true
      },
      {
        source: "/services/abroad-education-loan/student-loan-canada",
        destination: "/abroad-education-loan/student-loan-canada",
        permanent: true
      },
      {
        source: "/services/abroad-education-loan/education-loan-new-zealand",
        destination: "/abroad-education-loan/education-loan-new-zealand",
        permanent: true
      },
      {
        source: "/country-page/us-student-loans",
        destination: "/abroad-education-loan/us-student-loans",
        permanent: true
      },
      {
        source: "/abroad-education-loan/us-student-loans",
        destination: "/abroad-education-loan/us-student-loan",
        permanent: true
      },

      {
        source: "/country-page/student-loan-uk",
        destination: "/abroad-education-loan/student-loan-uk",
        permanent: true
      },
      {
        source: "/abroad-education-loan/student-loan-uk",
        destination: "/abroad-education-loan/uk-education-loan",
        permanent: true
      },
      {
        source: "/country-page/student-loan-germany",
        destination: "/abroad-education-loan/student-loan-germany",
        permanent: true
      },
      {
        source: "/abroad-education-loan/student-loan-germany",
        destination: "/abroad-education-loan/germany-education-loan",
        permanent: true
      },
      {
        source: "/country-page/student-loan-australia",
        destination: "/abroad-education-loan/student-loan-australia",
        permanent: true
      },
      {
        source: "/abroad-education-loan/student-loan-australia",
        destination: "/abroad-education-loan/australia-education-loan",
        permanent: true
      },
      {
        source: "/country-page/student-loan-france",
        destination: "/abroad-education-loan/student-loan-france",
        permanent: true
      },
      {
        source: "/abroad-education-loan/student-loan-france",
        destination: "/abroad-education-loan/france-education-loan",
        permanent: true
      },
      {
        source: "/country-page/education-loan-for-ireland",
        destination: "/abroad-education-loan/education-loan-for-ireland",
        permanent: true
      },
      {
        source: "/abroad-education-loan/education-loan-for-ireland",
        destination: "/abroad-education-loan/ireland-education-loan",
        permanent: true
      },
      {
        source: "/country-page/student-loan-canada",
        destination: "/abroad-education-loan/student-loan-canada",
        permanent: true
      },
      {
        source: "/abroad-education-loan/student-loan-canada",
        destination: "/abroad-education-loan/canada-education-loan",
        permanent: true
      },
      {
        source: "/country-page/education-loan-new-zealand",
        destination: "/abroad-education-loan/education-loan-new-zealand",
        permanent: true
      },
      {
        source: "/abroad-education-loan/education-loan-new-zealand",
        destination: "/abroad-education-loan/new-zealand-education-loan",
        permanent: true
      },
      {
        source: "/scholarships/fulbright-program",
        destination: "/scholarships/fulbright-scholarship",
        permanent: true
      },
      {
        source: "/scholarships/aga-khan-foundation-international-scholarship-programme",
        destination: "/scholarships/aga-khan-foundation-scholarship",
        permanent: true
      },
      {
        source: "/scholarships/chevening-scholarships",
        destination: "/scholarships/chevening-scholarship",
        permanent: true
      },
      {
        source: "/scholarships/patrick-malone-&-associates-scholarship",
        destination: "/scholarships/patrick-malone-and-associates-scholarship",
        permanent: true
      },
      {
        source: "/bank/abroad-education-loan",
        destination: "/abroad-education-loan",
        permanent: true
      },
      {
        source: "/scholarships/allan-&-nesta-ferguson-scholarships",
        destination: "/scholarships/allan-and-nesta-ferguson-scholarships",
        permanent: true
      },
      {
        source: "/scholarships/chancellor’s-non-resident-award",
        destination: "/scholarships/chancellor's-non-resident-award",
        permanent: true
      },
      {
        source: "/scholarships/chancellor’s-non-resident-award",
        destination: "/scholarships/chancellor's-non-resident-award",
        permanent: true
      },
      {
        source: "/scholarships/dean’s-scholarship",
        destination: "/scholarships/dean's-scholarship",
        permanent: true
      },
      {
        source: "/scholarships/master’s-academic-merit-scholarships",
        destination: "/scholarships/master's-academic-merit-scholarships",
        permanent: true
      },
      {
        source: "/scholarships/penn-gse-dean’s-scholarships",
        destination: "/scholarships/penn-gse-dean's-scholarships",
        permanent: true
      },
      {
        source: "/scholarships/scholarships-awards-&-military-benefits",
        destination: "/scholarships/scholarships-awards-and-military-benefits",
        permanent: true
      },
      {
        source: "/scholarships/vice-chancellor’s-scholarships",
        destination: "/scholarships/vice-chancellor's-scholarships",
        permanent: true
      },
      {
        source: "/services/forex-card",
        destination: "/forex-card",
        permanent: true
      },
      {
        source: "/services/abroad-education-loan",
        destination: "/abroad-education-loan",
        permanent: true
      },
      {
        source: "/services/domestic-education-loan",
        destination: "/domestic-education-loan",
        permanent: true
      },
      {
        source: "/services/travel-insurance",
        destination: "/travel-insurance",
        permanent: true
      },
      {
        source: "/services/sim-card",
        destination: "/sim-card",
        permanent: true
      },
      {
        source: "/services/credit-card",
        destination: "/credit-card",
        permanent: true
      },
      {
        source: "/services/health-insurance",
        destination: "/health-insurance",
        permanent: true
      },
      {
        source: "/services/refinancing",
        destination: "/refinancing",
        permanent: true
      },
      {
        source: "/services/gic",
        destination: "/gic",
        permanent: true
      },
      {
        source: "/services/block-account",
        destination: "/block-account",
        permanent: true
      },
      {
        source: "/services/bank-account",
        destination: "/bank-account",
        permanent: true
      },
      {
        source: "/emi-calculator",
        destination: "/education-loan-emi-calculator",
        permanent: true
      },
      {
        source: "/bank/avanse-education-loan",
        destination: "/education-loan/avanse-education-loan",
        permanent: true
      },
      {
        source: "/bank/incred-education-loan",
        destination: "/education-loan/incred-education-loan",
        permanent: true
      },
      {
        source: "/bank/hdfc-credila-education-loan",
        destination: "/education-loan/hdfc-credila-education-loan",
        permanent: true
      },
      {
        source: "/bank/auxilo-education-loan",
        destination: "/education-loan/auxilo-education-loan",
        permanent: true
      },
      {
        source: "/bank/icici-bank-study-abroad-loan",
        destination: "/education-loan/icici-bank-study-loan",
        permanent: true
      },
      {
        source: "/education-loan/icici-bank-study-abroad-loan",
        destination: "/education-loan/icici-bank-study-loan",
        permanent: true
      },
      {
        source: "/bank/prodigy-finance-education-loan",
        destination: "/education-loan/prodigy-finance-education-loan",
        permanent: true
      },
      {
        source: "/bank/idfc-education-loan",
        destination: "/education-loan/idfc-bank-education-loan",
        permanent: true
      },
      {
        source: "/australia/cost-of-study",
        destination: "/cost-of-study-in-australia",
        permanent: true
      },
      {
        source: "/australia/cost-of-living",
        destination: "/cost-of-living-in-australia",
        permanent: true
      },
      {
        source: "/france/cost-of-study",
        destination: "/cost-of-study-in-france",
        permanent: true
      },
      {
        source: "/france/cost-of-living",
        destination: "/cost-of-living-in-france",
        permanent: true
      },
      {
        source: "/germany/cost-of-study",
        destination: "/cost-of-study-in-germany",
        permanent: true
      },
      {
        source: "/germany/cost-of-living",
        destination: "/cost-of-living-in-germany",
        permanent: true
      },
      {
        source: "/ireland/cost-of-study",
        destination: "/cost-of-study-in-ireland",
        permanent: true
      },
      {
        source: "/ireland/cost-of-living",
        destination: "/cost-of-living-in-ireland",
        permanent: true
      },
      {
        source: "/usa/cost-of-study",
        destination: "/cost-of-study-in-usa",
        permanent: true
      },
      {
        source: "/usa/cost-of-living",
        destination: "/cost-of-living-in-usa",
        permanent: true
      },
      {
        source: "/uk/cost-of-study",
        destination: "/cost-of-study-in-uk",
        permanent: true
      },
      {
        source: "/uk/cost-of-living",
        destination: "/cost-of-living-in-uk",
        permanent: true
      },
      {
        source: "/canada/cost-of-study",
        destination: "/cost-of-study-in-canada",
        permanent: true
      },
      {
        source: "/canada/cost-of-living",
        destination: "/cost-of-living-in-canada",
        permanent: true
      },
      {
        source: "/new-zealand/cost-of-study",
        destination: "/cost-of-study-in-new-zealand",
        permanent: true
      },
      {
        source: "/new-zealand/cost-of-living",
        destination: "/cost-of-living-in-new-zealand",
        permanent: true
      },

    ]
  },
  images: {
    domains: ["res.cloudinary.com", "api.dicebear.com", "cdn.weatherapi.com", "img.youtube.com", "lh3.googleusercontent.com", "flagsapi.com"],
    dangerouslyAllowSVG: true,
  },
};

export default nextConfig;
