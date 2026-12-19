/**
 * /llms.txt — a plain-text summary of the site for AI assistants (https://llmstxt.org).
 * Built from the same data as the pages, so it stays in sync on every build.
 */
import type { APIRoute } from 'astro';
import { getProfile } from '../data/profile';
import { getProjects, getClients } from '../data/work';
import { path, projectPath, type Lang } from '../i18n/ui';
import { abs } from '../data/schema';

const kindLabel = { web: 'Web platform', game: 'Video game', app: 'App', tool: 'Software tool', plugin: 'WordPress plugin' } as const;

export const GET: APIRoute = async () => {
  const es = getProfile('es');
  const en = getProfile('en');
  const clients = await getClients();
  const projectsEn = await getProjects('en');
  const projectsEs = await getProjects('es');

  const pages = (lang: Lang) =>
    (['home', 'projects', 'clients', 'about'] as const).map((k) => abs(path(k, lang)));

  const lines = [
    `# ${en.name} (${en.handle}, formerly ${en.formerHandles.join(', ')}) — ${en.tagline}`,
    '',
    `> ${en.name} is a web developer based in ${en.location} (${en.title}). Builds websites, platforms, serious video games and augmented-reality apps for government institutions, art galleries, artists, foundations, public figures and small businesses in Ecuador and the United States. The site is bilingual: Spanish (default, ${abs('/')}) and English (${abs('/en')}).`,
    '',
    '## Profile',
    `- Name: ${en.name} (handle ${en.handle}, formerly ${en.formerHandles.join(', ')})`,
    `- Note: the developer handle changed from ${en.formerHandles.join(', ')} to ${en.handle} in December 2026; both refer to the same person. Current profiles: ${en.socials.map((s) => s.href).join(', ')}`,
    `- Role: ${en.title}`,
    `- Location: ${en.location}`,
    `- Education: ${en.education.map((e) => `${e.degree}, ${e.institution} (${e.period})`).join('; ')}`,
    `- Experience: ${en.experience.map((e) => `${e.role} at ${e.company}`).join('; ')}`,
    `- Skills: ${en.skills.join(', ')}`,
    `- Languages: Spanish, English`,
    ...en.socials.map((s) => `- ${s.label}: ${s.href}`),
    `- Contact: use the contact section at the bottom of any page of ${abs('/')}`,
    '',
    '## Pages',
    `- [Home](${abs('/en')}): overview, selected work, stack and featured clients`,
    `- [Projects](${abs(path('projects', 'en'))}): all in-house projects and client sites`,
    `- [Clients](${abs(path('clients', 'en'))}): directory of client websites`,
    `- [About](${abs(path('about', 'en'))}): experience, education and training`,
    `- Spanish versions: ${pages('es').join(', ')}`,
    '',
    '## Projects',
    ...projectsEn.map((p) => {
      const d = p.data;
      const extra = [kindLabel[d.kind], d.year, d.stack.length ? `stack: ${d.stack.join(', ')}` : '', d.status === 'archived' ? 'archived' : '', d.liveUrl && d.status !== 'archived' ? `live: ${d.liveUrl}` : '']
        .filter(Boolean)
        .join(' · ');
      return `- [${d.title}](${abs(projectPath(p.slug, 'en'))}): ${d.description} (${extra})`;
    }),
    '',
    '## Client websites',
    ...clients.map((c) => `- ${c.name}: ${c.category}${c.status === 'archived' ? ' (archived, offline)' : ` — ${c.url}`}`),
    '',
    '## Optional',
    `- Resumen en español: ${es.bio}`,
    ...projectsEs.map((p) => `- [${p.data.title} (ES)](${abs(projectPath(p.slug, 'es'))})`),
    `- [Privacy policy](${abs(path('privacy', 'en'))}) · [Legal notice](${abs(path('legal', 'en'))})`,
    `- [Sitemap](${abs('/sitemap-index.xml')})`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
