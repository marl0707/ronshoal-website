import type { Metadata } from "next";
import Link from "next/link";
import { Shippori_Mincho, Zen_Kaku_Gothic_New } from "next/font/google";
import "./ceo-blog.css";

// 代表ブログ（/ceo-blog）。2026-12-14 秘書#5951・瀬島 和樹の決定:
// URL は /ceo-blog、検索には出さない（noindex・sitemap に載せない）、入口はシークレットページ（/secret）。
// 見た目は個人ページ（public/personal・和紙白×墨）に合わせる。
const serif = Shippori_Mincho({ weight: ["500", "700"], subsets: ["latin"], variable: "--cb-serif", display: "swap" });
const sans = Zen_Kaku_Gothic_New({ weight: ["400", "500", "700"], subsets: ["latin"], variable: "--cb-sans", display: "swap" });

export const metadata: Metadata = {
    robots: { index: false, follow: false },
};

export default function CeoBlogLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className={`cb ${serif.variable} ${sans.variable}`}>
            <header className="cb-head">
                <Link className="cb-head-name" href="/ceo-blog">
                    SEJIMA <span>BLOG</span>
                </Link>
                <nav className="cb-head-nav" aria-label="代表ブログのナビゲーション">
                    <Link href="/ceo-blog">記事一覧</Link>
                    <a href="/secret">瀬島 和樹について</a>
                </nav>
            </header>
            <main className="cb-main">{children}</main>
            <footer className="cb-foot">
                <span>© 2026 KAZUKI SEJIMA / RONSHOAL LLC</span>
                <nav aria-label="関連ページ">
                    <a href="/secret">SECRET WORLD</a>
                    <a href="/">RONSHOAL</a>
                </nav>
            </footer>
        </div>
    );
}
