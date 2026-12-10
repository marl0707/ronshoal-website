import type { Metadata } from "next";
import { Inter, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { OG_IMAGE, SITE_URL } from "@/lib/site-meta";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
});

// 2026-12-11（秘書#5402）: 説明文・キーワードを 12-10 の事業構成に揃え、共有画像を追加。
// og:url は全ページ共通の値を持たせない（各ページの canonical / siteOpenGraph に任せる）。
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ロンショール合同会社 | Ronshoal LLC",
  description: "すべての人々に、後悔のない人生を。医療関連事業とAI事業を展開するロンショール合同会社の公式サイトです。",
  keywords: ["ロンショール", "Ronshoal", "健診プラス", "労災二次健診", "AI導入支援", "システム開発", "AI秘書システム"],
  openGraph: {
    title: "ロンショール合同会社 | Ronshoal LLC",
    description: "すべての人々に、後悔のない人生を。医療関連事業とAI事業を展開するロンショール合同会社の公式サイトです。",
    siteName: "Ronshoal LLC",
    locale: "ja_JP",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "ロンショール合同会社 | Ronshoal LLC",
    description: "すべての人々に、後悔のない人生を。",
    images: [OG_IMAGE.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4635815438893136"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className={`${inter.variable} ${notoSansJP.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
