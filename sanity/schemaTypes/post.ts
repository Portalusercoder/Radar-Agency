import { defineField, defineType } from "sanity";

/**
 * Public marketing fields only. Dataset is public — anything here can be read via the API.
 * Do not add private notes, client emails, contracts, or internal pricing.
 */
export const post = defineType({
  name: "post",
  title: "Blog post",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "localeString",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title.en",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Blogs", value: "journal" },
          { title: "Cases", value: "cases" },
        ],
        layout: "radio",
      },
      initialValue: "journal",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "localeText",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "localeString",
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: "body",
      title: "Body",
      type: "localeBlock",
      description: "Use image blocks (with alt) or YouTube embeds — do not upload video files.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "seoTitle",
      title: "SEO title (optional)",
      type: "localeString",
      description: "Defaults to the post title when empty. Public-facing only.",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO / Open Graph description (optional)",
      type: "localeText",
      description: "Defaults to the excerpt when empty. Public-facing only.",
    }),
  ],
  orderings: [
    {
      title: "Published date, new",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title.en",
      subtitle: "category",
      media: "coverImage",
    },
  },
});
