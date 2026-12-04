import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';

const postsDirectory = join(process.cwd(), 'posts');

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  description: string;
  author: string;
};

type Post = PostSummary & { markdown: string };

export function getPostSlugs() {
  return readdirSync(postsDirectory, { withFileTypes: true })
    .filter((file) => file.isFile() && /^[a-z0-9-]+\.md$/.test(file.name))
    .map((file) => file.name.slice(0, -3));
}

export function getPost(slug: string): Post {
  const { data, content } = matter(readFileSync(join(postsDirectory, `${slug}.md`), 'utf8'));
  const date = new Date(`${data.date} UTC`);
  if (typeof data.title !== 'string' || Number.isNaN(date.valueOf())) {
    throw new Error(`Expected a title and date in posts/${slug}.md`);
  }

  return {
    slug,
    title: data.title,
    date: date.toISOString().slice(0, 10),
    description: typeof data.subtitle === 'string' ? data.subtitle : '',
    author: typeof data.author === 'string' ? data.author : 'Fabrício Monteiro',
    markdown: content.replace(/(?:<br\s*\/?>\s*)+/gi, '\n\n'),
  };
}

export function getPosts(): PostSummary[] {
  return getPostSlugs()
    .map((slug) => {
      const { markdown, ...summary } = getPost(slug);
      return summary;
    })
    .sort((left, right) => right.date.localeCompare(left.date));
}
