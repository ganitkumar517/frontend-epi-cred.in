/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["res.cloudinary.com", "api.dicebear.com", "cdn.weatherapi.com", "img.youtube.com"],
    dangerouslyAllowSVG: true,
  },
};

export default nextConfig;
