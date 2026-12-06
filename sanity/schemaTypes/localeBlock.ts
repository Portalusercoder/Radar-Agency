import { defineArrayMember, defineField, defineType } from "sanity";

const richTextOf = [
  defineArrayMember({
    type: "block",
    styles: [
      { title: "Normal", value: "normal" },
      { title: "H2", value: "h2" },
      { title: "H3", value: "h3" },
    ],
    lists: [
      { title: "Bullet", value: "bullet" },
      { title: "Numbered", value: "number" },
    ],
    marks: {
      decorators: [
        { title: "Strong", value: "strong" },
        { title: "Emphasis", value: "em" },
      ],
      annotations: [
        {
          name: "link",
          type: "object",
          title: "Link",
          fields: [{ name: "href", type: "url", title: "URL" }],
        },
      ],
    },
  }),
  defineArrayMember({
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        type: "string",
        title: "Alt text",
        description: "Describe the image for SEO and accessibility.",
        validation: (rule) => rule.required(),
      }),
    ],
  }),
  defineArrayMember({ type: "youtubeEmbed" }),
  defineArrayMember({ type: "table" }),
];

/** Bilingual Portable Text: paragraphs, images (with alt), YouTube embeds, tables. */
export const localeBlock = defineType({
  name: "localeBlock",
  title: "Localized rich text",
  type: "object",
  fields: [
    defineField({
      name: "ar",
      title: "Arabic",
      type: "array",
      of: richTextOf,
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "en",
      title: "English",
      type: "array",
      of: richTextOf,
      validation: (rule) => rule.required().min(1),
    }),
  ],
});
