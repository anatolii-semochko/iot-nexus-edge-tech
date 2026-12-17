// The site's sections - one list for the site header (components/Header.astro)
// and the docs' header and mobile menu (components/docs/). `to` - the page
// without the locale prefix.
import { t } from "../i18n/ui";
import type { Locale } from "../i18n/config";

export function siteSections(locale: Locale) {
  const s = t(locale);
  return [
    { to: "/platform/", label: s.nav.platform },
    { to: "/protocols/", label: s.nav.protocols },
    { to: "/solutions/", label: s.nav.solutions },
    { to: "/library/", label: s.nav.library },
    { to: "/docs/", label: s.nav.docs },
    { to: "/author/", label: s.nav.author },
  ];
}
