import { groq } from "next-sanity";

export const heroItemsQuery = groq`
  *[_type == "heroItem"] | order(order asc) {
    _id,
    title,
    order,
    mediaType,
    aspectRatio,
    image {
      asset->,
      hotspot,
      crop
    },
    video {
      asset->
    },
    projectRef-> {
      _id,
      slug
    }
  }
`;

export const projectsQuery = groq`
  *[_type == "project" && featured == true] | order(date desc) {
    _id,
    title,
    slug,
    category,
    client,
    date,
    coverImage {
      asset->,
      hotspot,
      crop
    }
  }
`;

export const projectBySlugQuery = groq`
  *[_type == "project" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    category,
    client,
    date,
    coverImage {
      asset->,
      hotspot,
      crop
    },
    images[] {
      asset->,
      hotspot,
      crop,
      caption
    },
    description,
    credits
  }
`;

export const archiveQuery = groq`
  *[_type == "archiveItem"] | order(date desc) {
    _id,
    title,
    category,
    date,
    image {
      asset->,
      hotspot,
      crop
    },
    description
  }
`;

export const informationQuery = groq`
  *[_type == "information"][0] {
    bio,
    email,
    instagramUrl,
    instagramHandle,
    location,
    portrait {
      asset->,
      hotspot,
      crop
    },
    cv {
      asset->
    }
  }
`;

export const settingsQuery = groq`
  *[_type == "settings"][0] {
    siteTitle,
    seoDescription,
    seoImage {
      asset->
    },
    twitterHandle
  }
`;
