import { ImageResponse } from "next/og";
import fs from "fs";
import path from "path";
import { getAllPosts, getPostBySlug } from "../../../../lib/blog";
import { coverSvg } from "../cover-art";
import { BRAND_MARK_SVG } from "../../../logo";
import { locales, asLocale } from "../../../i18n";

// Rendered at 2x (2400x1260) and downscaled by the platform on display —
// keeps text and thin lines crisp after LinkedIn/Facebook's own image
// compression, which otherwise visibly blurs a 1x source.
export const size = { width: 2400, height: 1260 };
export const contentType = "image/png";
export const alt = "Data Machi";

export function generateStaticParams() {
  return locales.flatMap((locale) => getAllPosts(locale).map((post) => ({ locale, slug: post.slug })));
}

const fontsDir = path.join(process.cwd(), "assets/fonts");
const regular = fs.readFileSync(path.join(fontsDir, "NotoSansTC-Regular.ttf"));
const semibold = fs.readFileSync(path.join(fontsDir, "NotoSansTC-SemiBold.ttf"));
const bold = fs.readFileSync(path.join(fontsDir, "NotoSansTC-Bold.ttf"));

const brandMarkDataUri = `data:image/svg+xml;utf8,${encodeURIComponent(BRAND_MARK_SVG)}`;

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: rawLocale, slug } = await params;
  const locale = asLocale(rawLocale);
  const post = getPostBySlug(locale, slug);
  const coverArtDataUri = `data:image/svg+xml;utf8,${encodeURIComponent(coverSvg(slug))}`;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%" }}>
      <div
        style={{
          display: "flex",
          width: "1200px",
          height: "630px",
          transform: "scale(2)",
          transformOrigin: "top left",
          padding: "64px",
          justifyContent: "space-between",
          background: "#f7f9f8",
          fontFamily: "Noto Sans TC",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "640px",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            {post && (
              <div
                style={{
                  display: "flex",
                  alignSelf: "flex-start",
                  padding: "8px 16px",
                  borderRadius: 999,
                  background: "#a7f3d0",
                  color: "#0f7a3b",
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                {post.tag}
              </div>
            )}
            <div
              style={{
                display: "flex",
                fontSize: 50,
                fontWeight: 700,
                lineHeight: 1.3,
                letterSpacing: "-0.02em",
                color: "#0b1f17",
              }}
            >
              {post ? post.title : "Data Machi"}
            </div>
            {post && (
              <div
                style={{
                  display: "flex",
                  fontSize: 24,
                  lineHeight: 1.6,
                  color: "#607068",
                }}
              >
                {post.summary.length > 60 ? `${post.summary.slice(0, 60)}...` : post.summary}
              </div>
            )}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", width: "100%", height: 1, background: "#dce6e0" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={brandMarkDataUri} width={46} height={46} alt="" />
              <div style={{ display: "flex", fontSize: 24, fontWeight: 600, color: "#0b1f17" }}>
                Data Machi
              </div>
              <div style={{ display: "flex", fontSize: 20, color: "#8b978f" }}>data-machi.com</div>
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            width: "392px",
            height: "100%",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 8,
            background: "#dcefe3",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={coverArtDataUri} width={376} height={282} alt="" />
        </div>
      </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Noto Sans TC", data: regular, weight: 400, style: "normal" },
        { name: "Noto Sans TC", data: semibold, weight: 600, style: "normal" },
        { name: "Noto Sans TC", data: bold, weight: 700, style: "normal" },
      ],
    }
  );
}
