/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/services/scholarships',
        destination: '/scholarships',
        permanent: true,
      },
    ]
  },
  images: {
    domains: ["res.cloudinary.com", "api.dicebear.com", "cdn.weatherapi.com", "img.youtube.com"],
    dangerouslyAllowSVG: true,
  },
};

export default nextConfig;
