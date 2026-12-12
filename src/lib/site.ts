export const siteOrigin = "https://shoptype.com";
export const legalOperator = "Shoptype Global Corporation";
export const contactEmail = "support@shoptype.com";
export const legalUpdated = "November 4, 2026";

export function pageMetadata(
  title: string,
  description: string,
  path: string,
) {
  const pageTitle = `${title} | Shoptype`;
  return {
    title: pageTitle,
    description,
    alternates: { canonical: new URL(path, siteOrigin).href },
    openGraph: {
      title: pageTitle,
      description,
      url: new URL(path, siteOrigin).href,
      siteName: "Shoptype",
      type: "website" as const,
      images: [
        {
          url: "/og-market-connections-v4.png",
          width: 1200,
          height: 630,
          alt: "Shoptype",
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title: pageTitle,
      description,
      images: ["/og-market-connections-v4.png"],
    },
  };
}
