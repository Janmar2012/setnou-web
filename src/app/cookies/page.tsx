import type { Metadata } from "next";
import { LegalShell, TITULAR } from "@/components/site/legal-shell";
import { CookiePrefsButton } from "@/components/site/cookie-consent";

export const metadata: Metadata = {
  title: "Política de cookies",
  description: "Política de cookies de Setnou Studio (SETNOU GLOBAL GROUP, S.L.).",
  alternates: { canonical: "/cookies" },
  robots: { index: false, follow: true },
};

export default function CookiesPage() {
  return (
    <LegalShell title="Política de cookies" updated="octubre de 2026">
      <h2>1. Qué son las cookies</h2>
      <p>
        Una cookie es un pequeño archivo que se guarda en tu dispositivo al
        visitar una web y permite recordar información sobre tu navegación.
      </p>

      <h2>2. Cookies que usamos</h2>
      <p>
        <b>Cookies técnicas (necesarias).</b> Imprescindibles para que la web
        funcione y para recordar tu preferencia de consentimiento. No requieren
        tu permiso.
      </p>
      <p>
        <b>Cookies de análisis (opcionales).</b> Solo se activan si las aceptas.
        Nos ayudan a entender de forma agregada cómo se usa la web para
        mejorarla. Mientras no las aceptes, no se carga el código de Google
        Analytics ni se envía ningún dato a Google.
      </p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm [&_td]:border-t [&_td]:border-ink/15 [&_td]:py-2 [&_td]:pr-3 [&_td]:align-top [&_th]:pb-2 [&_th]:pr-3 [&_th]:font-semibold">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Titular</th>
              <th>Finalidad</th>
              <th>Duración</th>
              <th>Tipo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><code>setnou-cookies</code></td>
              <td>Setnou Studio (propia)</td>
              <td>Recordar si has aceptado o rechazado las cookies opcionales. Se guarda en el almacenamiento local del navegador.</td>
              <td>Hasta que la borres</td>
              <td>Técnica</td>
            </tr>
            <tr>
              <td><code>_ga</code></td>
              <td>Google (Google Analytics 4)</td>
              <td>Distinguir visitantes de forma anónima para medir el uso de la web.</td>
              <td>2 años</td>
              <td>Análisis (opcional)</td>
            </tr>
            <tr>
              <td><code>_ga_&lt;ID&gt;</code></td>
              <td>Google (Google Analytics 4)</td>
              <td>Mantener el estado de la sesión de análisis.</td>
              <td>2 años</td>
              <td>Análisis (opcional)</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Google Analytics lo presta Google Ireland Limited. Google puede tratar
        datos fuera del Espacio Económico Europeo con las garantías que prevé el
        RGPD. Más información en{" "}
        <a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer">
          policies.google.com
        </a>
        .
      </p>

      <h2>3. Gestión del consentimiento</h2>
      <p>
        Al entrar en la web te mostramos un aviso para aceptar o rechazar las
        cookies opcionales. Puedes cambiar tu elección en cualquier momento
        desde aquí:
      </p>
      <p>
        <CookiePrefsButton className="btn-pop inline-flex items-center rounded-full border-2 border-ink bg-magenta px-5 py-2.5 text-sm font-semibold text-ink" />
      </p>
      <p>
        También puedes bloquear o eliminar las cookies desde la configuración de
        tu navegador.
      </p>

      <h2>4. Más información</h2>
      <p>
        Para cualquier duda sobre esta política, escríbenos a{" "}
        <a href={`mailto:${TITULAR.email}`}>{TITULAR.email}</a>. El tratamiento
        de tus datos se describe en la{" "}
        <a href="/privacidad">política de privacidad</a>.
      </p>
    </LegalShell>
  );
}
