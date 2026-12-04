import type { GetStaticPropsContext, InferGetStaticPropsType } from 'next';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { PostDate } from '../../components/post-date';
import { getPost, getPostSlugs } from '../../content/blog';
import { siteUrl } from '../../content/site';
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
        {post.coverImage && <meta property="og:image" content={new URL(post.coverImage, siteUrl).href} />}
      </Head>
      <div data-reading-anchor className="folio-reading pt-12 sm:pt-16">
        <Link href="/blog" className="text-sm font-semibold text-accent-strong underline underline-offset-4">
          {t('blog.back')}
        </Link>
        <article lang="en" className="mt-7">
          <header>
            <h1 className="folio-page-title">{post.title}</h1>
            {post.description && <p className="mt-4 text-lg text-body">{post.description}</p>}
            <p lang={language} className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
              <span>{t('blog.by', { author: post.author })}</span>
              <PostDate date={post.date} />
            </p>
          </header>
          {post.coverImage && (
            <div className="relative mt-8 aspect-[2.5/1] overflow-hidden rounded-xl bg-accent-wash">
              <Image
                src={post.coverImage}
                alt=""
                fill
                sizes="(max-width: 680px) calc(100vw - 40px), 640px"
                unoptimized={post.coverImage.startsWith('https://')}
                className="object-cover"
              />
            </div>
          )}
          <div className="article-body mt-9 border-t border-rule pt-7">
            <Markdown remarkPlugins={[remarkGfm]} skipHtml>{post.markdown}</Markdown>
          </div>
        </article>
      </div>
    </>
  );
}
