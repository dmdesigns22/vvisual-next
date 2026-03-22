import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({ name: "siteName", title: "Site Name", type: "string" }),
    defineField({
      name: "logo",
      title: "Logo (SVG code)",
      type: "text",
      description: "Paste the raw SVG markup for the wordmark logo",
    }),
    defineField({ name: "contactEmail", title: "Contact Email", type: "string" }),
    defineField({ name: "instagramUrl", title: "Instagram URL", type: "url" }),
    defineField({
      name: "navOrder",
      title: "Navigation Order",
      type: "array",
      of: [{ type: "string" }],
      description: "Order of nav links e.g. Women, Men, New Faces, Work, Contact",
    }),
  ],
  preview: { select: { title: "siteName" } },
});
