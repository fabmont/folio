import type { GetStaticPropsContext, InferGetStaticPropsType } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { PostDate } from '../../components/post-date';
import { getPost, getPostSlugs } from '../../content/blog';
import { usePortfolioTranslation } from '../../i18n';

export function getStaticPaths() {
  return {
    paths: getPostSlugs().map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export function getStaticProps({ params }: GetStaticPropsContext<{ slug: string }>) {
  const slug = params?.slug;
  if (!slug || !getPostSlugs().includes(slug)) return { notFound: true } as const;
  return { props: { post: getPost(slug) } };
}

export default function BlogPost({ post }: InferGetStaticPropsType<typeof getStaticProps>) {
  const { t, language } = usePortfolioTranslation();

  return (
    <>
      <Head>
        <title>{`${post.title} | Fabrício Monteiro`}</title>
        {post.description && <meta name="description" content={post.description} />}
      </Head>
      <div data-reading-anchor className="folio-reading pt-12 sm:pt-16">
        <Link href="/blog" className="text-sm font-semibold text-olive underline underline-offset-4">
          {t('blog.back')}
        </Link>
        <article lang="en" className="mt-7">
          <header>
            <h1 className="folio-page-title">{post.title}</h1>
            <p lang={language} className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
              <span>{t('blog.by', { author: post.author })}</span>
              <PostDate date={post.date} />
            </p>
          </header>
          <div className="article-body mt-9 border-t border-rule pt-7">
            <Markdown remarkPlugins={[remarkGfm]} skipHtml>{post.markdown}</Markdown>
          </div>
        </article>
      </div>
    </>
  );
}
