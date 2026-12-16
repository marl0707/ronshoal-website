import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getAllPosts } from "@/lib/ceo-blog";

export const metadata: Metadata = {
    title: "代表ブログ｜瀬島 和樹",
    description: "ロンショール合同会社 代表 瀬島 和樹のブログです。",
};

export default function CeoBlogIndex() {
    const posts = getAllPosts();
    return (
        <>
            <section className="cb-hero">
                <p className="cb-eyebrow">BLOG</p>
                <h1 className="cb-title">代表ブログ</h1>
                <p className="cb-lead">ロンショール合同会社 代表 瀬島 和樹が、思ったことを書いていく場所です。</p>
            </section>
            {posts.length === 0 ? (
                <p className="cb-empty">記事は準備中です。</p>
            ) : (
                <ol className="cb-list">
                    {posts.map((p) => (
                        <li key={p.slug}>
                            <Link className="cb-card" href={`/ceo-blog/${p.slug}`}>
                                <time dateTime={p.date}>{formatDate(p.date)}</time>
                                <h2>{p.title}</h2>
                                {p.description ? <p>{p.description}</p> : null}
                                <span className="cb-more">読む →</span>
                            </Link>
                        </li>
                    ))}
                </ol>
            )}
        </>
    );
}
