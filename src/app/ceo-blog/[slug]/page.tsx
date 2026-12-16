import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDate, getAllPosts, getPost } from "@/lib/ceo-blog";

export const dynamicParams = false;

export function generateStaticParams() {
    return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const post = getPost(slug);
    if (!post) return {};
    return {
        title: `${post.title}｜代表ブログ｜瀬島 和樹`,
        description: post.description || undefined,
    };
}

export default async function CeoBlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = getPost(slug);
    if (!post) notFound();
    return (
        <article className="cb-article">
            <header className="cb-article-head">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <h1>{post.title}</h1>
                <p className="cb-byline">瀬島 和樹</p>
            </header>
            <div className="cb-body" dangerouslySetInnerHTML={{ __html: post.html }} />
            <p className="cb-back">
                <Link href="/ceo-blog">← 記事一覧へ</Link>
            </p>
        </article>
    );
}
