/** @type {import('next').NextConfig} */
const nextConfig = {
  // Required for Three.js and R3F - transpile packages
  transpilePackages: ['three'],
  // Optimize images
  images: {
    formats: ['image/webp', 'image/avif'],
  },
  // Enable React strict mode
  reactStrictMode: true,
  // WebGL components must be client-side only
  experimental: {
    optimizePackageImports: ['three', '@react-three/fiber', '@react-three/drei'],
  },
};

module.exports = nextConfig;
