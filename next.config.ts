import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "johnsonandsonsplumbingllc.com",
      "images.unsplash.com",
      "placehold.co",
    ],
  },
  redirects: async () => [
    { source: "/gas-line-services", destination: "/services/gas-line-services", permanent: true },
    { source: "/water-filtration-and-treatment-2", destination: "/services/water-filtration", permanent: true },
    { source: "/bathroom-plumbers-services", destination: "/services/bathroom-plumbing-services", permanent: true },
    { source: "/commercial-plumbing-services", destination: "/services", permanent: false },
    { source: "/water-heater-repair", destination: "/services/water-heater-repair", permanent: true },
    { source: "/drain-cleaning", destination: "/services/drain-cleaning", permanent: true },
    { source: "/hydro-jetting-services", destination: "/services/hydro-jetting-services", permanent: true },
    { source: "/bathroom-plumbing-services", destination: "/services/bathroom-plumbing-services", permanent: true },
    { source: "/bathroom-remodeling", destination: "/services/bathroom-remodeling", permanent: true },
    { source: "/faucet-and-leak-repair", destination: "/services/faucet-and-leak-repair", permanent: true },
    { source: "/water-filtration-and-treatment", destination: "/services/water-filtration", permanent: true },
    { source: "/residential-plumbing-services", destination: "/services/residential-plumbing", permanent: true },
    { source: "/about-us", destination: "/about", permanent: true },
  ],
};

export default nextConfig;
