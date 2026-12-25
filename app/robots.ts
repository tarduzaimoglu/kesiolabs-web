import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/backend/api/"] },
    sitemap: "https://www.kesiolabs.com/sitemap.xml",
  };
}
