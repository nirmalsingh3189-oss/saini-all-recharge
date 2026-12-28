import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "SAINI ALL RECHARGE", short_name: "SAINI Recharge", description: "Mobile recharge and digital services", start_url: "/", display: "standalone", background_color: "#ffffff", theme_color: "#16834a", icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }] };
}