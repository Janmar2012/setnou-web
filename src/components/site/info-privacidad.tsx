import { TITULAR } from "@/components/site/legal-shell";

/**
 * Primera capa de información RGPD (art. 13 RGPD y art. 11 LOPDGDD),
 * junto a la casilla de privacidad de cada formulario. El resumen sale de
 * la política de privacidad (/privacidad), que es la segunda capa.
 */
const TEXTOS = {
  es: {
    titulo: "Información básica sobre protección de datos",
    filas: [
      ["Responsable", TITULAR.nombre],
      ["Finalidad", "responder a tu solicitud y prepararte una propuesta."],
      ["Legitimación", "tu consentimiento y la aplicación de medidas precontractuales a petición tuya."],
      [
        "Destinatarios",
        "no cedemos tus datos a terceros salvo obligación legal. Nuestros proveedores (alojamiento web y CRM) los tratan como encargados del tratamiento.",
      ],
      [
        "Derechos",
        `acceso, rectificación, supresión, oposición, limitación y portabilidad, escribiendo a ${TITULAR.email}.`,
      ],
    ],
    mas: "Más información en la",
    enlace: "política de privacidad",
  },
  ca: {
    titulo: "Informació bàsica sobre protecció de dades",
    filas: [
      ["Responsable", TITULAR.nombre],
      ["Finalitat", "gestionar el bescanvi del xec regal i contactar amb tu per fer la web."],
      ["Legitimació", "el teu consentiment."],
      [
        "Destinataris",
        "no cedim les teves dades a tercers excepte per obligació legal. Els nostres proveïdors (allotjament web i CRM) les tracten com a encarregats del tractament.",
      ],
      [
        "Drets",
        `accés, rectificació, supressió, oposició, limitació i portabilitat, escrivint a ${TITULAR.email}.`,
      ],
    ],
    mas: "Més informació a la",
    enlace: "política de privacitat",
  },
} as const;

export function InfoPrivacidad({ idioma = "es" }: { idioma?: "es" | "ca" }) {
  const t = TEXTOS[idioma];
  return (
    <div className="rounded-xl border border-ink/15 bg-secondary/60 p-4 text-xs leading-relaxed text-muted-foreground">
      <p className="font-semibold text-ink">{t.titulo}</p>
      <dl className="mt-1.5 flex flex-col gap-0.5">
        {t.filas.map(([k, v]) => (
          <div key={k}>
            <dt className="inline font-semibold">{k}: </dt>
            <dd className="inline">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-1.5">
        {t.mas}{" "}
        <a href="/privacidad" target="_blank" className="font-medium text-electric-ink underline underline-offset-2">
          {t.enlace}
        </a>
        .
      </p>
    </div>
  );
}
