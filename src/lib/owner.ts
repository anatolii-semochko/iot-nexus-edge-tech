// The copyright holder of Nexus Edge (nexus-edge LICENSE / NOTICE) and the
// author's public profiles - the site's footer, the Author page, JSON-LD.
export const OWNER = "Anatolii Semochko";
export const LICENSE_NAME = "Apache-2.0";
export const LICENSE_URL = "https://www.apache.org/licenses/LICENSE-2.0";
// from .env (PUBLIC_AUTHOR_*); an unset profile is simply not linked
export const AUTHOR_GITHUB = import.meta.env.PUBLIC_AUTHOR_GITHUB_URL ?? "";
export const AUTHOR_LINKEDIN = import.meta.env.PUBLIC_AUTHOR_LINKEDIN_URL ?? "";
// the contact e-mail (PUBLIC_AUTHOR_EMAIL) - the footer, the Author page, the equipment page's call
export const AUTHOR_EMAIL = import.meta.env.PUBLIC_AUTHOR_EMAIL ?? "";
export const AUTHOR_PROFILES = [AUTHOR_GITHUB, AUTHOR_LINKEDIN].filter(Boolean);
// where the author is based (the Author page's JSON-LD) and his school
export const AUTHOR_ADDRESS = { addressLocality: "Lviv", addressCountry: "UA" };
export const AUTHOR_SCHOOL = "Lviv Polytechnic National University";
// the legal pages' provider data (lib/legal.ts): the legal form and the address
export const AUTHOR_LEGAL_FORM = {
  de: "Einzelunternehmer (FOP), registriert in der Ukraine",
  en: "Individual entrepreneur (FOP), registered in Ukraine",
};
export const AUTHOR_LEGAL_ADDRESS = {
  de: ["Schowkwa", "Oblast Lwiw", "Ukraine"],
  en: ["Zhovkva", "Lviv Oblast", "Ukraine"],
};
