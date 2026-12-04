import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const postsDirectory = join(process.cwd(), 'posts');

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  description: string;
  author: string;
};

type Post = PostSummary & { markdown: string; coverImage: string | null };

function parsePostDate(value: unknown) {
  if (typeof value !== 'string') return null;

  const input = value.trim();
  const isIso = /^\d{4}-\d{2}-\d{2}$/.test(input);
  if (!isIso && !/^[A-Za-z]{3} \d{1,2}, \d{4}$/.test(input)) return null;

  const date = new Date(isIso ? input : `${input} UTC`);
  if (Number.isNaN(date.valueOf())) return null;

  const normalized = date.toISOString().slice(0, 10);
  return isIso && normalized !== input ? null : normalized;
}

export function getPostSlugs() {
  return readdirSync(postsDirectory, { withFileTypes: true })
    .filter((file) => file.isFile() && /^[a-z0-9-]+\.md$/.test(file.name))
    .map((file) => file.name.slice(0, -3));
}

export function getPost(slug: string): Post {
  const file = readFileSync(join(postsDirectory, `${slug}.md`), 'utf8').replace(/^\uFEFF/, '');
  const frontmatter = /^---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(file);
  if (!frontmatter) throw new Error(`Expected YAML front matter in posts/${slug}.md`);

  const data = parse(frontmatter[1]) ?? {};
  const date = parsePostDate(data.date);
  if (typeof data.title !== 'string' || !date) {
    throw new Error(`Expected a title and date in posts/${slug}.md`);
  }

  return {
    slug,
    title: data.title,
    date,
    description: typeof data.subtitle === 'string' ? data.subtitle : '',
    author: typeof data.author === 'string' ? data.author : 'Fabrício Monteiro',
    coverImage: typeof data.cover_image === 'string' ? data.cover_image : null,
    markdown: file.slice(frontmatter[0].length).replace(/(?:<br\s*\/?>\s*)+/gi, '\n\n'),
  };
}

export function getPosts(): PostSummary[] {
  return getPostSlugs()
    .map((slug) => {
      const { markdown, coverImage, ...summary } = getPost(slug);
      return summary;
    })
    .sort((left, right) => right.date.localeCompare(left.date));
}
