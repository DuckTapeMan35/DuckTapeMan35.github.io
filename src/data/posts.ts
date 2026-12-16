import type { TocEntry } from 'vite-plugin-norg';

interface NorgPostModule {
  metadata: Record<string, unknown>;
  html: string;
  toc: TocEntry[];
}

export interface Post {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
  image?: string;
  imageAlt?: string;
  readingMinutes: number;
  html: string;
  toc: TocEntry[];
  source: string;
}

const modules = import.meta.glob<NorgPostModule>('/src/content/blog/*.norg', {
  eager: true,
});

const sources = import.meta.glob<string>('/src/content/blog/*.norg', {
  eager: true,
  query: '?raw',
  import: 'default',
});

const UNQUOTED = /^(["'])([\s\S]*)\1$/;

function text(value: unknown): string | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  // Metadata values may arrive with their quotes intact; drop them.
  const unquoted = value.trim().replace(UNQUOTED, '$2').trim();
  return unquoted !== '' ? unquoted : undefined;
}

function toTags(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.flatMap(toTags);
  }

  const tag = text(value);
  return tag ? [tag] : [];
}

function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function countWords(html: string): number {
  // Code blocks are not prose; drop them before stripping tags.
  const prose = html
    .replace(/<pre\b[\s\S]*?<\/pre>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:[a-z][a-z0-9]+|#\d+|#x[\da-f]+);/gi, ' ');
  return prose.match(/\S+/g)?.length ?? 0;
}

function readingMinutesFor(html: string): number {
  return Math.max(1, Math.ceil(countWords(html) / 200));
}

const dateFormatter = new Intl.DateTimeFormat('en', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

export function formatPostDate(date: string): string {
  return dateFormatter.format(new Date(`${date}T00:00:00Z`));
}

function postFromModule(
  path: string,
  module: NorgPostModule,
  source: string,
): Post {
  const slug = path.split('/').pop()?.replace(/\.norg$/, '');
  if (!slug) {
    throw new Error(`[blog] Could not derive a slug from "${path}".`);
  }

  const title = text(module.metadata.title);
  if (!title) {
    throw new Error(
      `[blog] ${path} is missing a "title" in its @document.meta block.`,
    );
  }

  const date = text(module.metadata.date);
  if (!date || !isValidDate(date)) {
    throw new Error(
      `[blog] ${path} needs a "date" in its @document.meta block, written as YYYY-MM-DD without quotes.`,
    );
  }

  return {
    slug,
    title,
    description: text(module.metadata.description) ?? '',
    date,
    tags: toTags(module.metadata.tags),
    image: text(module.metadata.image),
    imageAlt: text(module.metadata.image_alt) ?? text(module.metadata.imageAlt),
    readingMinutes: readingMinutesFor(module.html),
    html: module.html,
    toc: module.toc,
    source,
  };
}

export const posts: Post[] = Object.entries(modules)
  .map(([path, module]) => {
    const source = sources[path] ?? sources[`${path}?raw`];
    if (typeof source !== 'string') {
      throw new Error(`[blog] Could not read the raw Norg source for ${path}.`);
    }
    return postFromModule(path, module, source);
  })
  .sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
