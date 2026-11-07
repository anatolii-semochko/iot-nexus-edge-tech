// The legal pages (2026-11-07): the legal notice (Impressum) and the privacy policy (Datenschutzerklärung) -
// in German and English on every locale's page (a German visitor expects the German text; the English one
// for everyone else). The provider's data - lib/owner.ts; the facts about the processing - deploy/
// (Caddy without an access log, the demo's containers' logs, its session cookie, the AI provider).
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
            "Die Website ist statisch: keine Cookies, keine Analyse- oder Tracking-Dienste, keine Inhalte von Drittanbietern; die Schriften werden vom eigenen Server geladen. Der Webserver führt kein Zugriffsprotokoll. Die gewählte Sprache (und in der Dokumentation die helle / dunkle Darstellung) merkt sich nur Ihr Browser (Local Storage).",
          ],
        },
        {
          title: "Live-Demo (demo.nexus-edge.tech)",
          body: [
            [
              "Sitzungs-Cookie: technisch notwendig für die Anmeldung als Gast oder Benutzer; es enthält keine personenbezogenen Daten über Sie.",
              "Server-Protokolle: IP-Adresse, Zeitpunkt und angefragte Adresse in den technischen Protokollen der Demo - für Betrieb, Fehlersuche und Sicherheit, nicht ausgewertet und nicht weitergegeben; sie werden spätestens mit der nächsten Aktualisierung der Dienste gelöscht.",
              "Gastzugänge sind gemeinsam genutzte Demo-Konten: Ihre Unterhaltungen mit dem KI-Assistenten können andere Besucher desselben Gastzugangs sehen; sie werden nach einigen Tagen gelöscht (außer Sie teilen sie). Geben Sie keine personenbezogenen Daten ein.",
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
            "The site is static: no cookies, no analytics or tracking, no third-party content; the fonts come from this server. The web server keeps no access log. The language you chose (and in the docs the light / dark theme) is remembered by your browser only (local storage).",
          ],
        },
        {
          title: "The live demo (demo.nexus-edge.tech)",
          body: [
            [
              "A session cookie - needed to sign in as a guest or a user; it holds no personal data about you.",
              "Server logs: the IP address, the time and the requested address in the demo's technical logs - for its operation, troubleshooting and security, not analysed and not passed on; deleted at the latest with the next update of the services.",
              "The guest accounts are shared demo accounts: your conversations with the AI assistant can be seen by other visitors of the same guest account; they are deleted after a few days (unless you share them). Please enter no personal data.",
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
