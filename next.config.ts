import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ['192.168.1.3'],
  images: {
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'jcmcsiit.ac.in',
      },
      {
        protocol: 'https',
        hostname: 'www.jcmcsiit.ac.in',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: '**.supabase.co',
      }
    ],
  },
  async redirects() {
    return [
      {
        source: '/about/college/chairman',
        destination: '/about/our-chairman',
        permanent: true,
      },
      {
        source: '/placements/placement',
        destination: '/campus-life/student-support/placement',
        permanent: false,
      },
      {
        source: '/campus-life/student-support',
        destination: '/campus-life',
        permanent: false,
      },
      {
        source: '/downloads/resources',
        destination: '/downloads/resources/library',
        permanent: false,
      },
      {
        source: '/downloads',
        destination: '/downloads/resources/library',
        permanent: false,
      },
      {
        source: '/cells',
        destination: '/campus-life',
        permanent: false,
      },
      {
        source: '/about/college',
        destination: '/about/college/profile',
        permanent: false,
      },
      {
        source: '/about/campus-overview',
        destination: '/about/campus-overview/location',
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin'
          }
        ]
      }
    ];
  }
};

export default nextConfig;
