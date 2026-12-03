import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Setnou Studio",
    short_name: "Setnou",
    description:
      "Estudio de diseño web, SEO y estrategia digital en Barcelona.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAFF",
    theme_color: "#FAFAFF",
    // PNG generados por src/app/icon.tsx (192 y 512 px)
    icons: [
      { src: "/icon/192", sizes: "192x192", type: "image/png" },
      { src: "/icon/512", sizes: "512x512", type: "image/png" },
      { src: "/icon/512", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
