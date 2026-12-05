import { defineField, defineType } from "sanity";

/** Bilingual plain text (excerpts, SEO descriptions). */
export const localeText = defineType({
  name: "localeText",
  title: "Localized text",
  type: "object",
  fields: [
    defineField({
      name: "ar",
      title: "Arabic",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "en",
      title: "English",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
  ],
});
