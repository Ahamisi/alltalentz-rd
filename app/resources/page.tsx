import type { Metadata } from "next";
import { generateBreadcrumbSchema } from "@/components/SchemaMarkup";
import ResourcesPage from "@/components/redesign/resources/ResourcesPage";

export const revalidate = 60; // same as the blog

const title = "Resources — Hiring Guides & Insights by Industry | All Talentz";
const description =
  "Guides, stories and research from the All Talentz team on hiring, outsourcing and remote work, sorted by industry.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://alltalentz.com/resources" },
  openGraph: {
    type: "website",
    siteName: "All Talentz",
    title,
    description,
    url: "https://alltalentz.com/resources",
    images: [{ url: "/twitter/twitter-card.png", width: 1200, height: 630, alt: "All Talentz" }],
  },
};

const breadcrumbSchema = generateBreadcrumbSchema([
  { name: "Home", url: "https://alltalentz.com" },
  { name: "Resources", url: "https://alltalentz.com/resources" },
]);

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ResourcesPage />
    </>
  );
}
