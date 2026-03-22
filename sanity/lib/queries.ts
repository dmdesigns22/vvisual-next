import { groq } from "next-sanity";

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    siteName, logo, contactEmail, instagramUrl, navOrder
  }
`;

export const homepageModelsQuery = groq`
  *[_type == "model"] | order(order asc) {
    _id, name, slug, category,
    coverImage { asset->, hotspot, crop }
  }
`;

export const modelBySlugQuery = groq`
  *[_type == "model" && slug.current == $slug][0] {
    _id, name, slug, category, locations,
    coverImage { asset->, hotspot, crop },
    images[] { asset->, hotspot, crop }
  }
`;

export const workQuery = groq`
  *[_type == "work"] | order(order asc) {
    _id, title, slug, client, year,
    coverImage { asset->, hotspot, crop }
  }
`;

export const workBySlugQuery = groq`
  *[_type == "work" && slug.current == $slug][0] {
    _id, title, slug, client, year,
    coverImage { asset->, hotspot, crop },
    images[] { asset->, hotspot, crop }
  }
`;

export const locationPageQuery = groq`
  *[_type == "locationPage" && location == $location][0] {
    location, intro,
    featuredModels[]-> {
      _id, name, slug,
      coverImage { asset->, hotspot, crop }
    }
  }
`;

export const contactPageQuery = groq`
  *[_type == "contactPage"][0] {
    email, phone, address, body
  }
`;

export const pageBySlugQuery = groq`
  *[_type == "page" && slug.current == $slug][0] {
    title, slug, body
  }
`;
