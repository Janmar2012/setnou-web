import { ImageResponse } from "next/og";

// Iconos PNG para el manifest y navegadores (192 y 512 px).
// Mismo diseño que apple-icon.tsx: "S" + punto magenta sobre tinta.
export function generateImageMetadata() {
  return [
    { id: "192", contentType: "image/png", size: { width: 192, height: 192 } },
    { id: "512", contentType: "image/png", size: { width: 512, height: 512 } },
  ];
}

export default async function Icon({ id }: { id: Promise<string | number> }) {
  const px = Number(await id);
  const k = px / 180; // escala respecto al apple-icon de 180 px
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1A1B25",
          color: "#FAFAFF",
          fontSize: 118 * k,
          fontWeight: 800,
          fontFamily: "sans-serif",
          letterSpacing: "-0.05em",
        }}
      >
        S
        <div
          style={{
            width: 20 * k,
            height: 20 * k,
            borderRadius: 999,
            background: "#FF4FD8",
            marginLeft: 6 * k,
            marginTop: 44 * k,
          }}
        />
      </div>
    ),
    { width: px, height: px }
  );
}
