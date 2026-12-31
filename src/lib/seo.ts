import { education, experience, featured, site } from "@/content/site";

const abs = (path: string) => new URL(path, site.url).toString();

/** schema.org graph describing the site, the page and the person behind it. */
export function structuredData() {
  const personId = `${site.url}/#person`;
  const websiteId = `${site.url}/#website`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${site.url}/#profile`,
        url: site.url,
        name: site.title,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        dateModified: site.updated,
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": personId,
        name: site.name,
        url: site.url,
        image: abs(site.image),
        jobTitle: site.role,
        description: site.description,
        email: `mailto:${site.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "İzmir",
          addressCountry: "TR",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: education.school,
          url: site.school.url,
        },
        hasOccupation: experience.slice(0, 2).map((job) => ({
          "@type": "Occupation",
          name: job.role,
        })),
        knowsAbout: site.knowsAbout,
        sameAs: site.socials.map((s) => s.href),
        subjectOf: featured.map((p) => ({
          "@type": "CreativeWork",
          name: p.name,
          description: p.tagline,
        })),
      },
    ],
  };
}

/** JSON for a <script> tag, with "<" escaped so the payload can't close the tag. */
export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
