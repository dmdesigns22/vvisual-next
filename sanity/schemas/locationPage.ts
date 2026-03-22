import { defineField, defineType } from "sanity";

export const locationPage = defineType({
  name: "locationPage",
  title: "Location Page",
  type: "document",
  fields: [
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      options: { list: ["Australia", "Europe", "North America"], layout: "radio" },
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "intro", title: "Intro Text", type: "text" }),
    defineField({
      name: "featuredModels",
      title: "Featured Models",
      type: "array",
      of: [{ type: "reference", to: [{ type: "model" }] }],
    }),
  ],
  preview: { select: { title: "location" } },
});
