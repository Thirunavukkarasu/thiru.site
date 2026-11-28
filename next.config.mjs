import withMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        port: "",
        pathname: "/u/*",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
  },
  // Old URLs from before the Work / Writing restructure (#24).
  async redirects() {
    return [
      { source: "/blog", destination: "/writing", permanent: true },
      { source: "/blog/:path*", destination: "/writing/:path*", permanent: true },
      { source: "/domains", destination: "/work", permanent: true },
      { source: "/domains/:path*", destination: "/work/:path*", permanent: true },
      { source: "/guestbook", destination: "/", permanent: true },
    ];
  },
};

export default withMDX()(nextConfig);
