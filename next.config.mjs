/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["res.cloudinary.com", "api.dicebear.com"],
    dangerouslyAllowSVG: true,
  },
};

export default nextConfig;
