import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Addresses from the previous portfolio, so links people already have keep working.
  async redirects() {
    const moved = {
      "/about": "/#about",
      "/experience": "/#experience",
      "/contact": "/#contact",
      "/skills": "/stack",
      "/projects": "/work",
      "/projects/:id": "/work",
      "/resume/Brajesh_Kumar_Jha_Resume.pdf": "/assets/resume/Brajesh_Kumar_Jha_Resume.pdf",
      "/aws_ccp_certification.jpg": "/assets/certifications/aws-cloud-practitioner.jpg",
      "/udemy/:file": "/#certifications",
    };
    return Object.entries(moved).map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  // The browser only talks to this site. FastAPI sits behind it, when there is one.
  async rewrites() {
    const backend = process.env.BACKEND_URL ?? (process.env.NODE_ENV === "development" ? "http://127.0.0.1:8000" : null);
    return !backend ? [] : [{ source: "/api/:path*", destination: `${backend}/api/:path*` }];
  },
};

export default nextConfig;
