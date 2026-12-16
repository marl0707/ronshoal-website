import fs from "node:fs";
import path from "node:path";

// 代表ブログ（/ceo-blog）の記事を読む。2026-12-14 秘書#5951。
//
// 記事は content/ceo-blog/<slug>.md に1本1ファイルで置く。ビルド時に読んで静的ページにする。
// 先頭に次の形の見出し情報を書く（--- で囲む）:
//   ---
//   title: 記事の題
//   date: 2026-12-14
//   description: 一覧と共有用の短い説明
//   draft: false        ← true の記事は一覧にも個別ページにも出さない
//   ---
// 本文で使える書き方: 空行で段落、段落内の改行はそのまま改行、
// 「## 」「### 」で見出し、「> 」で引用、「- 」で箇条書き、**太字**、[文字](URL)。
// 写真は1行だけの段落で ![説明](/ceo-blog/img/ファイル名.jpg)。説明は写真の下に小さく出る。
// 画像ファイルは public/ceo-blog/img/ に置く（サイト内のパスだけ許す）。
// 1行だけの <!-- メモ --> は表示しない（下書きの置き場所メモ用）。
// HTML を直接書いても表示されない（文字としてそのまま出す）。

export type CeoBlogPost = {
    slug: string;
    title: string;
    date: string;
    description: string;
    html: string;
};

const DIR = path.join(process.cwd(), "content", "ceo-blog");
const SLUG_RE = /^[a-z0-9][a-z0-9-]*$/;

function escapeHtml(s: string): string {
    return s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

function inline(s: string): string {
    let out = escapeHtml(s);
    out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_m, text: string, url: string) => {
        const safe = /^(https?:\/\/|\/|#|mailto:)/.test(url) ? url : "#";
        const external = /^https?:\/\//.test(safe) && !safe.startsWith("https://www.ronshoal.com");
        return `<a href="${safe}"${external ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`;
    });
    return out;
}

export function renderMarkdown(src: string): string {
    const blocks = src.replace(/\r\n/g, "\n").trim().split(/\n{2,}/);
    return blocks
        .map((block) => {
            const lines = block.split("\n");
            const first = lines[0];
            if (lines.length === 1 && /^<!--.*-->$/.test(first)) return "";
            const img = lines.length === 1 ? first.match(/^!\[([^\]]*)\]\((\/[^)\s]+)\)$/) : null;
            if (img) {
                const alt = escapeHtml(img[1]);
                const cap = alt ? `<figcaption>${alt}</figcaption>` : "";
                return `<figure class="cb-figure"><img src="${escapeHtml(img[2])}" alt="${alt}" loading="lazy">${cap}</figure>`;
            }
            if (/^### /.test(first) && lines.length === 1) return `<h3>${inline(first.slice(4))}</h3>`;
            if (/^## /.test(first) && lines.length === 1) return `<h2>${inline(first.slice(3))}</h2>`;
            if (lines.every((l) => /^- /.test(l))) {
                return `<ul>${lines.map((l) => `<li>${inline(l.slice(2))}</li>`).join("")}</ul>`;
            }
            if (lines.every((l) => /^>/.test(l))) {
                const body = lines.map((l) => inline(l.replace(/^> ?/, ""))).join("<br>");
                return `<blockquote><p>${body}</p></blockquote>`;
            }
            return `<p>${lines.map(inline).join("<br>")}</p>`;
        })
        .filter((b) => b !== "")
        .join("\n");
}

function parse(slug: string, raw: string): (CeoBlogPost & { draft: boolean }) | null {
    const m = raw.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!m) throw new Error(`content/ceo-blog/${slug}.md: 先頭の --- で囲んだ見出し情報がありません`);
    const meta: Record<string, string> = {};
    for (const line of m[1].split("\n")) {
        const i = line.indexOf(":");
        if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
    if (!meta.title || !/^\d{4}-\d{2}-\d{2}$/.test(meta.date ?? "")) {
        throw new Error(`content/ceo-blog/${slug}.md: title と date（YYYY-MM-DD）が必要です`);
    }
    return {
        slug,
        title: meta.title,
        date: meta.date,
        description: meta.description ?? "",
        draft: meta.draft === "true",
        html: renderMarkdown(m[2]),
    };
}

export function getAllPosts(): CeoBlogPost[] {
    if (!fs.existsSync(DIR)) return [];
    return fs
        .readdirSync(DIR)
        .filter((f) => f.endsWith(".md"))
        .map((f) => f.slice(0, -3))
        .filter((slug) => SLUG_RE.test(slug))
        .map((slug) => parse(slug, fs.readFileSync(path.join(DIR, `${slug}.md`), "utf8")))
        .filter((p): p is CeoBlogPost & { draft: boolean } => !!p && !p.draft)
        .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)))
        .map(({ draft: _draft, ...p }) => p);
}

export function getPost(slug: string): CeoBlogPost | undefined {
    return getAllPosts().find((p) => p.slug === slug);
}

export function formatDate(date: string): string {
    const [y, m, d] = date.split("-").map(Number);
    return `${y}年${m}月${d}日`;
}
