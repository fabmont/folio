import type { InferGetStaticPropsType } from 'next';
import Head from 'next/head';
import Link from 'next/link';
import { PostDate } from '../../components/post-date';
import { getPosts } from '../../content/blog';
import { usePortfolioTranslation } from '../../i18n';

export function getStaticProps() {
  return { props: { posts: getPosts() } };
}

export default function Blog({ posts }: InferGetStaticPropsType<typeof getStaticProps>) {
  const { t } = usePortfolioTranslation();

  return (
    <>
      <Head>
        <title>{`${t('blog.title')} | Fabrício Monteiro`}</title>
        <meta name="description" content={t('blog.intro')} />
      </Head>
      <section data-reading-anchor className="folio-reading pt-14 sm:pt-20">
        <h1 className="folio-page-title">{t('blog.title')}</h1>
        <p className="mt-4 text-lg text-body">{t('blog.intro')}</p>
        <ul className="mt-10 border-t border-rule">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-rule py-5">
              <p className="flex flex-wrap gap-x-3 text-sm text-muted">
                <PostDate date={post.date} />
                <span>{t('blog.original')}</span>
              </p>
              <h2 className="mt-1.5 font-serif text-3xl leading-tight">
                <Link href={`/blog/${post.slug}`} lang="en" className="underline-offset-4 hover:underline">
                  {post.title}
                </Link>
              </h2>
              {post.description && <p lang="en" className="mt-2 text-body">{post.description}</p>}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
