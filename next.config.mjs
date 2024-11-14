/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["res.cloudinary.com", "api.dicebear.com", "cdn.weatherapi.com"],
    dangerouslyAllowSVG: true,
  },
  productionBrowserSourceMaps: true,
};

export default nextConfig;
