/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  allowedDevOrigins: ['192.168.2.112', 'localhost' ],
  /* config options here */






  
  reactCompiler: true,

  
    productionBrowserSourceMaps: false,
};


export default nextConfig;  