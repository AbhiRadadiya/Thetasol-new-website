// @ts-check
/**
 * @type {import('next').NextConfig}
 **/
const nextConfig = {
  /* config options here */
  reactStrictMode: false,
  experimental: {
    missingSuspenseWithCSRBailout: false,
  },

  images: {
    // unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.thetasol.com",
        port: "",
        pathname: "**",
      },
      {
        protocol: "https",
        hostname: "dummyimage.com",
        port: "",
        pathname: "**",
      },
    ],
  },
  headers: async () => {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

// headers for security
const securityHeaders = [
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors  https://*.thetasol.com/",
  },
  {
    key: "X-Frame-Options",
    value: "sameorigin",
  },
];

export default nextConfig;
