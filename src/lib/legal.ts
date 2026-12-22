// The legal pages (2026-11-07): the legal notice (Impressum) and the privacy policy (Datenschutzerklärung) -
// in German and English on every locale's page (a German visitor expects the German text; the English one
// for everyone else). The provider's data - lib/owner.ts; the facts about the processing - deploy/
// (Caddy without an access log, the demo's containers' logs, its session cookie, the AI provider; the visit
// statistics - Umami on our server, 2026-12-01).
import { OWNER, AUTHOR_EMAIL, AUTHOR_LEGAL_ADDRESS, AUTHOR_LEGAL_FORM } from "./owner";

export type LegalPage = "impressum" | "privacy";

export interface LegalSection {
  title: string;
  // paragraphs; a list - its items; an address - its lines
  body: (string | string[] | { address: string[] })[];
}

export interface LegalText {
  lang: "de" | "en";
  title: string;
  sections: LegalSection[];
}

const contact = [OWNER, AUTHOR_LEGAL_FORM.de, ...AUTHOR_LEGAL_ADDRESS.de];
const contactEn = [OWNER, AUTHOR_LEGAL_FORM.en, ...AUTHOR_LEGAL_ADDRESS.en];

export const LEGAL: Record<LegalPage, LegalText[]> = {
  impressum: [
    {
      lang: "de",
      title: "Impressum",
      sections: [
        { title: "Anbieter", body: [{ address: contact }] },
        { title: "Kontakt", body: [`E-Mail: ${AUTHOR_EMAIL}`] },
        { title: "Verantwortlich für den Inhalt", body: [`${OWNER}, Anschrift wie oben.`] },
        {
          title: "Haftung für Links",
          body: [
            "Diese Website enthält Links zu Websites Dritter (z. B. GitHub, LinkedIn), auf deren Inhalte ich keinen Einfluss habe. Für sie ist der jeweilige Anbieter verantwortlich. Bei Bekanntwerden von Rechtsverletzungen entferne ich solche Links umgehend.",
          ],
        },
        {
          title: "Urheberrecht",
          body: ["Texte, Bilder und Software dieser Website: © Anatolii Semochko. Der Quellcode von Nexus Edge steht unter der Apache-2.0-Lizenz."],
        },
      ],
    },
    {
      lang: "en",
      title: "Legal notice",
      sections: [
        { title: "Provider", body: [{ address: contactEn }] },
        { title: "Contact", body: [`E-mail: ${AUTHOR_EMAIL}`] },
        { title: "Responsible for the content", body: [`${OWNER}, address as above.`] },
        {
          title: "Links",
          body: [
            "This site links to third-party sites (e.g. GitHub, LinkedIn) whose content I have no influence on; their providers are responsible for it. I remove such a link as soon as I learn of an infringement.",
          ],
        },
        {
          title: "Copyright",
          body: ["The texts, pictures and software of this site: © Anatolii Semochko. The source code of Nexus Edge is under the Apache-2.0 license."],
        },
      ],
    },
  ],
  privacy: [
    {
      lang: "de",
      title: "Datenschutzerklärung",
      sections: [
        { title: "Verantwortlicher", body: [{ address: contact }, `E-Mail: ${AUTHOR_EMAIL}`] },
        {
          title: "Hosting",
          body: [
            "Die Website und die Live-Demo laufen auf einem Server der Contabo GmbH in der Europäischen Union. Die Verbindung ist per HTTPS verschlüsselt.",
          ],
        },
        {
          title: "Website (nexus-edge.tech)",
          body: [
            "Die Website ist statisch: keine Cookies, keine Inhalte von Drittanbietern; die Schriften werden vom eigenen Server geladen. Der Webserver führt kein Zugriffsprotokoll. Die gewählte Sprache (und in der Dokumentation die helle / dunkle Darstellung) merkt sich nur Ihr Browser (Local Storage).",
            "Besuchsstatistik: Umami auf dem eigenen Server (stats.nexus-edge.tech) zählt Seitenaufrufe - Seite, Zeitpunkt, die Seite, von der Sie kamen, Browser, System, Gerätetyp, Bildschirmgröße, Sprache sowie Land, Region und Stadt, die aus der IP-Adresse abgeleitet werden. Außerdem zählt sie Klicks auf Links zur Demo, zum Code-Repository, zu den Profilen des Autors und zur E-Mail-Adresse: welcher Link, auf welcher Seite. Ohne Cookies; die IP-Adresse wird nicht gespeichert (sie geht nur in eine täglich wechselnde, nicht umkehrbare Kennung ein), keine Weitergabe an Dritte; eine \"Do Not Track\"-Einstellung Ihres Browsers wird beachtet.",
          ],
        },
        {
          title: "Live-Demo (demo.nexus-edge.tech)",
          body: [
            [
              "Sitzungs-Cookie: technisch notwendig für die Anmeldung als Gast oder Benutzer; es enthält keine personenbezogenen Daten über Sie.",
              "Server-Protokolle: IP-Adresse, Zeitpunkt und angefragte Adresse in den technischen Protokollen der Demo - für Betrieb, Fehlersuche und Sicherheit, nicht ausgewertet und nicht weitergegeben; sie werden spätestens mit der nächsten Aktualisierung der Dienste gelöscht.",
              "Gastzugänge sind gemeinsam genutzte Demo-Konten: Ihre Unterhaltungen mit dem KI-Assistenten sehen nur Sie (in diesem Browser) und der Betreiber der Demo; sie werden 12 Monate aufbewahrt. Geben Sie keine personenbezogenen Daten ein.",
              "Besuche als Gast: welche Seiten der Demo Sie wann öffnen und was Ihr Browser dazu mitteilt (Sprache, Zeitzone, Bildschirmgröße, Browser und System, die Seite, von der Sie kamen) - ohne IP-Adresse; nur der Betreiber sieht es, um zu verstehen, wie die Demo genutzt wird; 12 Monate aufbewahrt.",
              "KI-Assistent: Ihre Fragen und die dazu nötigen Daten der Demo werden zur Beantwortung an OpenAI (OpenAI, L.L.C., USA) übermittelt.",
              "Datenbank-Sicherungen der Demo werden 14 Tage aufbewahrt.",
            ],
          ],
        },
        {
          title: "Rechtsgrundlage",
          body: ["Art. 6 Abs. 1 lit. f DSGVO - das berechtigte Interesse am sicheren Betrieb und an der Vorführung der Website und der Demo."],
        },
        {
          title: "Ihre Rechte",
          body: [
            "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde. Eine E-Mail an die obige Adresse genügt.",
          ],
        },
        { title: "Kontakt per E-Mail", body: ["Wenn Sie mir schreiben, verwende ich Ihre Angaben nur zur Beantwortung Ihrer Anfrage."] },
      ],
    },
    {
      lang: "en",
      title: "Privacy policy",
      sections: [
        { title: "Controller", body: [{ address: contactEn }, `E-mail: ${AUTHOR_EMAIL}`] },
        {
          title: "Hosting",
          body: ["The site and the live demo run on a server of Contabo GmbH in the European Union. The connection is encrypted (HTTPS)."],
        },
        {
          title: "The site (nexus-edge.tech)",
          body: [
            "The site is static: no cookies, no third-party content; the fonts come from this server. The web server keeps no access log. The language you chose (and in the docs the light / dark theme) is remembered by your browser only (local storage).",
            "Visit statistics: Umami on our own server (stats.nexus-edge.tech) counts the page views - the page, the time, the page you came from, the browser, the system, the device type, the screen size, the language, and the country, region and city derived from the IP address. It also counts clicks on links to the demo, the code repository, the author's profiles and the e-mail address: which link, on which page. No cookies; the IP address is not stored (it only goes into a daily changing, irreversible identifier), nothing is passed on; your browser's \"Do Not Track\" setting is respected.",
          ],
        },
        {
          title: "The live demo (demo.nexus-edge.tech)",
          body: [
            [
              "A session cookie - needed to sign in as a guest or a user; it holds no personal data about you.",
              "Server logs: the IP address, the time and the requested address in the demo's technical logs - for its operation, troubleshooting and security, not analysed and not passed on; deleted at the latest with the next update of the services.",
              "The guest accounts are shared demo accounts: your conversations with the AI assistant are seen only by you (in this browser) and the demo's operator; they are kept 12 months. Please enter no personal data.",
              "Visits as a guest: which pages of the demo you open and when, and what your browser tells with it (the language, the time zone, the screen size, the browser and the system, the page you came from) - no IP address; only the operator sees it, to understand how the demo is used; kept 12 months.",
              "AI assistant: your questions and the demo's data needed to answer them are sent to OpenAI (OpenAI, L.L.C., USA).",
              "The demo's database backups are kept 14 days.",
            ],
          ],
        },
        { title: "Legal basis", body: ["Art. 6(1)(f) GDPR - the legitimate interest in running and showing the site and the demo safely."] },
        {
          title: "Your rights",
          body: [
            "You have the right of access, rectification, erasure, restriction of processing, data portability and objection, and the right to lodge a complaint with a data protection authority. An e-mail to the address above is enough.",
          ],
        },
        { title: "Contact by e-mail", body: ["When you write to me, I use your details only to answer you."] },
      ],
    },
  ],
};
