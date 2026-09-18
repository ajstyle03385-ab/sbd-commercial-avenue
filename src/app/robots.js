export default function robots() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NEXT_PUBLIC_APP_URL && !process.env.NEXT_PUBLIC_APP_URL.includes("localhost")
      ? process.env.NEXT_PUBLIC_APP_URL
      : "https://sbdcommercialavenue.com");

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin-sbd", "/admin-sbd/", "/admin-sbd/*", "/api/"],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/admin-sbd", "/admin-sbd/", "/admin-sbd/*", "/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
