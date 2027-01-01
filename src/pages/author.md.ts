// The author's profile as plain text (/author.md, 2026-12-31, the user: AI agents read it too, a recruiter's first of
// all). The same facts as the page (/author/), in English - nothing here that the page doesn't say to a person.
import type { APIRoute } from "astro";
import { t } from "../i18n/ui";
import { AUTHOR_EMAIL, AUTHOR_GITHUB, AUTHOR_LINKEDIN } from "../lib/owner";

export const GET: APIRoute = ({ site }) => {
  const a = t("en").author;
  const url = (p: string) => new URL(p, site).href;
  const lines = [
    `# ${a.name}`,
    "",
    `> ${a.role}. ${a.tagline}`,
    "",
    `- Location: ${a.location}`,
    ...a.languages.map((x) => `- Language: ${x}`),
    ...(AUTHOR_LINKEDIN ? [`- LinkedIn: ${AUTHOR_LINKEDIN}`] : []),
    ...(AUTHOR_GITHUB ? [`- GitHub: ${AUTHOR_GITHUB}`] : []),
    ...(AUTHOR_EMAIL ? [`- E-mail: ${AUTHOR_EMAIL}`] : []),
    `- This profile as a page: ${url("/author/")}`,
    "",
    "## About",
    "",
    ...a.about.flatMap((x) => [x, ""]),
    "## Experience",
    "",
    ...a.experience.flatMap((x) => [`### ${x.title}, ${x.org} (${x.period})`, "", x.text, "", `Technologies: ${x.tags.join(", ")}`, ""]),
    `What Rasbora is and how it is built: ${url("/llms.txt")}`,
    "",
    "## Other public repositories",
    "",
    ...a.repos.map((x) => `- ${x.name}${AUTHOR_GITHUB && ` (${AUTHOR_GITHUB.replace(/\/$/, "")}/${x.repo})`}: ${x.text} ${x.tags.join(", ")}`),
    "",
    "## Skills",
    "",
    ...a.skills.map((g) => `- ${g.title}: ${g.items.join(", ")}`),
    "",
    "## Education",
    "",
    `${a.education.school}, ${a.education.period}: ${a.education.degree}. The diploma: ${url("/author/documents/")}`,
    "",
    "## Recommendations",
    "",
    `${a.recommendations.text} Published on LinkedIn: ${AUTHOR_LINKEDIN}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
};
