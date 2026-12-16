# 代表ブログ（/ceo-blog）の記事置き場

- 1記事 = 1ファイル `<英小文字・数字・ハイフンの名前>.md`。名前がそのまま URL になる（例 `first-post.md` → `/ceo-blog/first-post`）。
- 書き方と見出し情報（title / date / description / draft）は `src/lib/ceo-blog.ts` の冒頭に書いてある。
- 流れ（2026-12-14 瀬島 和樹の決定・秘書#5951）: 瀬島 和樹が内容を話す → AI が清書して下書きを本人に見せる → OK が出たら `docs/PUBLISHING.md` の経路（PR→プレビュー→squash）で公開する。本人の OK が無い記事は公開しない。
- 文体: 本人が書いた文章を参考にする（一人称「僕」・短い段落・敬体を時々崩す）。記事の中身や経歴を推測で足さない。
- 検索には出さない（noindex・sitemap に載せない）。入口はシークレットページ（/secret）。
- このファイル（README.md）は記事として読まれない。
