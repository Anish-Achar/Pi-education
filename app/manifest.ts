import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Pi Education",
    short_name: "Pi Education",
    description: "Online Leaving Cert and Junior Cycle grinds from students who scored 600+.",
    start_url: "/en",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#102744",
    icons: [{ src: "/icon-512.png", sizes: "512x512", type: "image/png" }],
  };
}
