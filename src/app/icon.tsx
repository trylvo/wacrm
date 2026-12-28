import { ImageResponse } from "next/og";
import { BRAND_BLUE, BRAND_PLANE_PATH } from "@/components/brand-mark";

// Favicon: the Trylvo plane mark, same shape as the sidebar logo.

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <svg width="32" height="32" viewBox="0 0 64 64">
        <rect width="64" height="64" rx="14" fill={BRAND_BLUE} />
        <path d={BRAND_PLANE_PATH} fill="#ffffff" />
      </svg>
    ),
    { ...size },
  );
}
