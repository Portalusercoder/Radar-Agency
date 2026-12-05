import { defineField, defineType } from "sanity";

const YOUTUBE =
  /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|embed\/|shorts\/)|youtu\.be\/)[\w-]+/i;

/** YouTube URL only — no uploaded video files (saves Sanity CDN bandwidth). */
export const youtubeEmbed = defineType({
  name: "youtubeEmbed",
  title: "YouTube embed",
  type: "object",
  fields: [
    defineField({
      name: "url",
      title: "YouTube URL",
      type: "url",
      description: "Paste a youtube.com or youtu.be link. Do not upload video files.",
      validation: (rule) =>
        rule.required().custom((value) => {
          if (!value) return "Required";
          if (!YOUTUBE.test(value)) return "Use a YouTube URL (youtube.com or youtu.be)";
          return true;
        }),
    }),
    defineField({
      name: "title",
      title: "Accessible title (optional)",
      type: "string",
      description: "Short label for screen readers, e.g. “Campaign film”.",
    }),
  ],
  preview: {
    select: { title: "title", url: "url" },
    prepare({ title, url }) {
      return {
        title: title || "YouTube video",
        subtitle: url,
      };
    },
  },
});
