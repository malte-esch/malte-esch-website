import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Impressum von Malte Esch",
};

export default function ImpressumPage() {
  return (
    <div className="min-h-dvh flex flex-col items-center px-6 py-8">
      <header className="w-full max-w-prose flex items-center mb-8">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-md text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 transition-colors duration-150"
        >
          <ArrowLeft
            className="w-3.5 h-3.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          Back
        </Link>
      </header>

      <main
        className="w-full max-w-prose text-sm text-zinc-700 dark:text-zinc-300 space-y-4 [&_h1]:text-xl [&_h1]:font-semibold [&_h1]:text-zinc-900 [&_h1]:dark:text-zinc-50 [&_h2]:text-base [&_h2]:font-medium [&_h2]:text-zinc-900 [&_h2]:dark:text-zinc-50 [&_a]:underline [&_a]:hover:text-zinc-900 [&_a]:dark:hover:text-zinc-50"
        dangerouslySetInnerHTML={{
          __html: `
<h2>Impressum</h2>
<p>Angaben gemäß § 5 DDG</p>
<p>Malte Esch<br>
<br>
Scheffelstraße 7<br>
68259 Mannheim<br>
</p>
<p><strong>Vertreten durch:</strong><br>
Malte Esch<br>
</p>
<p><strong>Kontakt:</strong><br>
Telefon: +49-162 7504561<br>
E-Mail: <a href="mailto:mail@malte-esch.de">mail@malte-esch.de</a></p>
<p><strong>Verbraucherstreitbeilegung / Universalschlichtungsstelle</strong><br>
Wir nehmen nicht an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teil und sind dazu auch nicht verpflichtet.
</p>
<p><strong>Haftungsausschluss:</strong><br><br>
<strong>Haftung für Inhalte</strong><br>
Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs.1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.<br><br>
<strong>Haftung für Links</strong><br>
Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.<br><br>
<strong>Urheberrecht</strong><br>
Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.</p>
<p>Erstellt mit <a href="https://impressum-generator.de" rel="nofollow">Impressum-Generator.de</a>. Rechtstext nach einer Vorlage der <a href="https://www.kanzlei-hasselbach.de/" rel="nofollow">Kanzlei Hasselbach</a>.</p>
          `,
        }}
      />
    </div>
  );
}
