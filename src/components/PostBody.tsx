import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import type { Locale, Text } from "../i18n";
import type { BlogPost } from "../content/types";

type TableRow = { _key?: string; cells?: string[] };

function youtubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname.includes("youtu.be")) {
      return parsed.pathname.replace(/^\//, "").split("/")[0] || null;
    }
    if (parsed.searchParams.get("v")) return parsed.searchParams.get("v");
    const parts = parsed.pathname.split("/").filter(Boolean);
    const marker = parts.findIndex((part) => part === "embed" || part === "shorts");
    if (marker >= 0 && parts[marker + 1]) return parts[marker + 1];
  } catch {
    return null;
  }
  return null;
}

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="wk-article__h">{children}</h2>,
    h3: ({ children }) => <h3 className="wk-article__h3">{children}</h3>,
    normal: ({ children }) => <p>{children}</p>,
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} rel="noreferrer" target="_blank">
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => {
      const src = value?.url || value?.asset?.url;
      if (!src) return null;
      return (
        <figure className="wk-article__figure">
          <img src={src} alt={value?.alt || ""} loading="lazy" />
          {value?.alt ? <figcaption className="wk-article__caption">{value.alt}</figcaption> : null}
        </figure>
      );
    },
    youtubeEmbed: ({ value }) => {
      const id = typeof value?.url === "string" ? youtubeId(value.url) : null;
      if (!id) return null;
      const title = value?.title || "YouTube video";
      return (
        <div className="wk-article__video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}`}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      );
    },
    table: ({ value }) => {
      const rows = (value?.rows as TableRow[] | undefined)?.filter((row) => Array.isArray(row?.cells)) || [];
      if (!rows.length) return null;
      const [header, ...body] = rows;
      return (
        <div className="wk-article__table-wrap">
          <table className="wk-article__table">
            {header ? (
              <thead>
                <tr>
                  {(header.cells || []).map((cell, index) => (
                    <th key={`${header._key || "h"}-${index}`}>{cell}</th>
                  ))}
                </tr>
              </thead>
            ) : null}
            {body.length ? (
              <tbody>
                {body.map((row, rowIndex) => (
                  <tr key={row._key || `r-${rowIndex}`}>
                    {(row.cells || []).map((cell, cellIndex) => (
                      <td key={`${row._key || rowIndex}-${cellIndex}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            ) : null}
          </table>
        </div>
      );
    },
  },
};

export function PostBody({ post, locale }: { post: BlogPost; locale: Locale }) {
  if (post.bodyFormat === "paragraphs") {
    const paragraphs = post.body as Text[];
    return (
      <>
        {paragraphs.map((paragraph) => (
          <p key={paragraph.en}>{paragraph[locale]}</p>
        ))}
      </>
    );
  }

  const blocks = (post.body as { ar: PortableTextBlock[]; en: PortableTextBlock[] })[locale];
  return <PortableText value={blocks} components={components} />;
}
