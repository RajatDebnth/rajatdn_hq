import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/config/site";

export const alt = siteConfig.socialImage.alt;
export const size = {
  width: siteConfig.socialImage.width,
  height: siteConfig.socialImage.height,
};
export const contentType = "image/png";

const tags = ["RAG Knowledge Engines", "AI SaaS Products", "Workflow Automation"];

export default async function OpenGraphImage() {
  const imageBuffer = await readFile(path.join(process.cwd(), "public", "images", "rajat-og.jpg"));
  const photoSrc = `data:image/jpeg;base64,${imageBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#fbfaf7",
          padding: "24px",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        }}
      >
        {/* Inner Framed Card */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            border: "1px solid #dedbd3",
            borderRadius: "16px",
            padding: "44px 48px",
            backgroundColor: "#fbfaf7",
          }}
        >
          {/* Left Content Column */}
          <div
            style={{
              width: "636px",
              height: "475px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            {/* Top Header Row */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              {/* Badge: AI ENGINEER */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "#ece9e1",
                  border: "1px solid #dedbd3",
                  borderRadius: "8px",
                  padding: "8px 16px",
                }}
              >
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "4px",
                    backgroundColor: "#25231f",
                    marginRight: "8px",
                    display: "flex",
                  }}
                />
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: "#25231f",
                    textTransform: "uppercase",
                    display: "flex",
                  }}
                >
                  {siteConfig.professionalTitle}
                </span>
              </div>

              {/* Domain name */}
              <span
                style={{
                  fontSize: 17,
                  fontWeight: 500,
                  color: "#716d65",
                  letterSpacing: "-0.01em",
                  display: "flex",
                }}
              >
                rajatdn.vercel.app
              </span>
            </div>

            {/* Main Content Area */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                marginTop: "auto",
                marginBottom: "auto",
              }}
            >
              {/* Name */}
              <div
                style={{
                  display: "flex",
                  fontSize: 60,
                  fontWeight: 800,
                  letterSpacing: "-0.035em",
                  color: "#25231f",
                  lineHeight: 1.08,
                  marginBottom: "16px",
                }}
              >
                {siteConfig.name}
              </div>

              {/* Specialization / Offer */}
              <div
                style={{
                  display: "flex",
                  fontSize: 25,
                  fontWeight: 400,
                  lineHeight: 1.4,
                  color: "#524e47",
                  letterSpacing: "-0.015em",
                }}
              >
                {siteConfig.specialization}
              </div>
            </div>

            {/* Bottom Capabilities Tags Bar */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                width: "100%",
              }}
            >
              {tags.map((tag, index) => (
                <div
                  key={tag}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "#f3f1eb",
                    border: "1px solid #dedbd3",
                    borderRadius: "6px",
                    padding: "7px 14px",
                    fontSize: 15,
                    fontWeight: 500,
                    color: "#524e47",
                    marginRight: index < tags.length - 1 ? "10px" : "0",
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>

          {/* Right Portrait Column */}
          <div
            style={{
              width: "380px",
              height: "475px",
              display: "flex",
              borderRadius: "14px",
              overflow: "hidden",
              border: "1px solid #dedbd3",
              backgroundColor: "#f3f1eb",
            }}
          >
            {/* Satori ImageResponse requires a plain <img> element rather than next/image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              alt={siteConfig.name}
              height={475}
              src={photoSrc}
              style={{
                width: "380px",
                height: "475px",
                objectFit: "cover",
              }}
              width={380}
            />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
