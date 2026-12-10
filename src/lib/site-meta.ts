import type { Metadata } from "next";

// 2026-12-11（秘書#5402）: 会社HPの共有用メタ。
// ページで openGraph を書くとルートの openGraph は丸ごと置き換わるので、共有画像とサイト名をここで揃え、URL はページごとに渡す。
export const SITE_URL = "https://www.ronshoal.com";
export const OG_IMAGE = {
    url: "/img/og-ronshoal.png",
    width: 1200,
    height: 630,
    alt: "ロンショール合同会社 — すべての人々に、後悔のない人生を。",
};

export function siteOpenGraph(path: string, title: string, description: string): Metadata["openGraph"] {
    return {
        title,
        description,
        url: `${SITE_URL}${path}`,
        siteName: "Ronshoal LLC",
        locale: "ja_JP",
        type: "website",
        images: [OG_IMAGE],
    };
}
