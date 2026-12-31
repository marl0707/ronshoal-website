import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return {
      beforeFiles: [
        // 2026-09-14: approved corporate-site mock is served as the public top page.
        { source: "/", destination: "/index.html" },
        { source: "/card", destination: "/card/index.html" },
        // Printed card URL: preserve this path permanently.
        { source: "/kohtaro", destination: "/kohtaro/index.html" },
        // Secret World opens the personal site directly, retaining the /secret URL.
        { source: "/secret", destination: "/personal/index.html" },
        { source: "/ai", destination: "/ai.html" },
        { source: "/kenshin", destination: "/kenshin.html" },
        // 2026-12-10: NFC・QR活用企画（NFC-TS代理店ページ）。本体は marl0707/NFCts_web の nfcts-site を base=/nfc/ でビルドした静的ファイル。
        { source: "/nfc", destination: "/nfc/index.html" },
        // 2026-12-10: NFC・QR活用企画の商談スライド（04_NFCts/outputs の HTML・noindex・秘書#5302）。URL を送って見てもらう用。
        { source: "/nfc-slides", destination: "/nfc-slides/index.html" },
        // 2026-12-23: NFC付きシャンパンのスマホページ見本（架空の店・人物、noindex、秘書#15079）。商談資料のQRから開く。
        { source: "/nfc-champagne", destination: "/nfc-champagne/index.html" },
        // 2026-12-24: 上の見本に付く提案資料（中身は暗号化・noindex・秘書#15360）。鍵つきのURLでだけ開く。鍵はリポジトリに置かない。
        { source: "/nfc-champagne/plan", destination: "/nfc-champagne/plan/index.html" },
        // 2026-12-31: 注文管理システムの画面見本（架空データ・noindex・秘書#16174）。
        { source: "/order-demo", destination: "/order-demo/index.html" },
        // 2026-12-11: 事業別のスライド資料（秘書#5424・noindex）。/nfc-slides と同じ見た目の共通の枠で生成。
        { source: "/kenshin-slides", destination: "/kenshin-slides/index.html" },
        { source: "/ai-slides", destination: "/ai-slides/index.html" },
        { source: "/aischool-slides", destination: "/aischool-slides/index.html" },
        { source: "/ikisatsu-slides", destination: "/ikisatsu-slides/index.html" },
        { source: "/nittei-slides", destination: "/nittei-slides/index.html" },
        { source: "/ilp-slides", destination: "/ilp-slides/index.html" },
        { source: "/malaysia-slides", destination: "/malaysia-slides/index.html" },
        // O.pickle community and the two event journals share the corporate domain.
        { source: "/opickle", destination: "/opickle/index.html" },
        { source: "/opickle/sponsorship", destination: "/opickle/sponsorship/index.html" },
        { source: "/opickle/welcome", destination: "/opickle/welcome/index.html" },
        { source: "/opickle/story", destination: "/opickle/story/index.html" },
        { source: "/opickle/journal", destination: "/opickle/journal/index.html" },
        {
          source: "/opickle/journal/2026-10-18-friendly-match",
          destination: "/opickle/journal/2026-10-18-friendly-match/index.html",
        },
        {
          source: "/opickle/journal/2026-06-27-fathers-day-cup",
          destination: "/opickle/journal/2026-06-27-fathers-day-cup/index.html",
        },
        // Email Harnessの公開配信停止URLを自社ドメインで受け、処理本体だけ
        // line-harness Workerへ中継する。GET確認画面とRFC 8058 POSTの2経路に限定。
        {
          source: "/email/unsubscribe",
          destination: "https://line-harness.happyss.workers.dev/email/unsubscribe",
        },
        {
          source: "/email/unsubscribe/one-click",
          destination: "https://line-harness.happyss.workers.dev/email/unsubscribe/one-click",
        },
        {
          source: "/malaysia",
          destination: "https://app-tau-livid.vercel.app/malaysia",
        },
        {
          source: "/malaysia/:path*",
          destination: "https://app-tau-livid.vercel.app/malaysia/:path*",
        },
        // /gscope の rewrite は 2026-11-15 撤去（g-scope-app は Vercel 上で一時停止中＝503 を返していた）。redirects() 側でトップへ 307。
        {
          source: "/pickleball",
          destination: "https://i-love-pickleball.vercel.app/pickleball",
        },
        {
          source: "/pickleball/:path*",
          destination: "https://i-love-pickleball.vercel.app/pickleball/:path*",
        },
        // 2026-08-27: OneFunnel を寝かせる社長判断により導線を撤去。
        //   Supabase スタック13コンテナは同日停止済（最終ダンプ
        //   supabase_onefunnel_FINAL_20260826.sql.gz）。
        //   撤去の主目的は死活ではなく表示内容: /onefunnel の LP に実在しない導入事例
        //   2件（「IT系オンラインスクール運営会社様」「中堅メーカー従業員研修部門様」）が
        //   実績として載っており、実データはテナント2件・受講者0・課金0だった。
        //   復活させるときは LP の事例と補助金の記述を正本で裏取りしてから。
        // {
        //   source: "/onefunnel",
        //   destination: "https://onefunnel-lms.vercel.app/onefunnel",
        // },
        // {
        //   source: "/onefunnel/:path*",
        //   destination: "https://onefunnel-lms.vercel.app/onefunnel/:path*",
        // },

        {
          source: "/kenshinplus",
          destination: "https://rousai-kensin-delta.vercel.app/kenshinplus",
        },
        {
          source: "/kenshinplus/:path*",
          destination: "https://rousai-kensin-delta.vercel.app/kenshinplus/:path*",
        },

        {
          source: "/shoalflow",
          destination: "https://shoalflow-site.vercel.app/shoalflow",
        },
        {
          source: "/shoalflow/:path*",
          destination: "https://shoalflow-site.vercel.app/shoalflow/:path*",
        },
        // 自鯖 Supabase(GoTrue) のメール確認リンクを正規ドメインで受ける。2026-08-19
        // それまで再設定メールのリンクが http://95.217.176.121:8000/auth/v1/verify?... と
        // 生IP・平文HTTPで出ており、受け取った人にはフィッシングにしか見えなかった。
        // GOTRUE_API_EXTERNAL_URL を https://www.ronshoal.com に変えたうえで、ここで Kong へ橋渡しする。
        // ⚠️ 通すのは verify の1本だけ。/auth/v1/:path* にすると GoTrue の全APIが公開ドメインに出る。
        //    アプリ本体は NEXT_PUBLIC_SUPABASE_URL(生IP) で直接 Kong を叩くので、ここは経由しない。
        // 2026-08-21: ピックルボールを専用 Supabase(Kong 8300) へ分離したため、宛先を振り分ける。
        // GoTrue は API_EXTERNAL_URL にパスを付けても **オリジンしか使わない**ので、
        // 専用スタックのメールも /pickleball 抜きでここへ落ちてくる。
        // 判別材料は redirect_to（リンクに必ず付いており、アプリのパスが入っている）。
        // ⚠️ 条件付きを先に置くこと。無条件の方が先だと全部が旧スタックへ行き、
        //    新スタックで発行したトークンが検証できずに「再設定できませんでした」になる。
        {
          source: "/auth/v1/verify",
          has: [
            {
              type: "query",
              key: "redirect_to",
              value: ".*/pickleball(/.*)?",
            },
          ],
          // 2026-10-24: raw :8300 times out from outside; use the existing TLS relay.
          // Keep the public verify URL and query intact, and expose no other Auth endpoint.
          destination: "https://line-incruises.ronshoal.com/pickleball-data/auth/v1/verify",
        },
        {
          source: "/auth/v1/verify",
          destination: "http://95.217.176.121:8000/auth/v1/verify",
        },
      ],
    };
  },
  async redirects() {
    return [
      // 2026-12-30: /artist は相対パスのCSS・リンクがずれて崩れるため、正しく表示される実ファイルへ送る（秘書#16064）。
      { source: "/artist", destination: "/artist/index.html", permanent: false },
      { source: "/services/ai-burger", destination: "/ai.html", permanent: false },
      { source: "/services/kenshin-plus", destination: "/kenshin.html", permanent: false },
      // 健康パスポート（オンライン診療）は休止中。配下ページへの直アクセスをトップへ一時リダイレクト（permanent:false=307・再開時にこの2行を削除）。2026-07-06
      { source: "/services/kenko-passport", destination: "/", permanent: false },
      { source: "/services/kenko-passport/:path*", destination: "/", permanent: false },
      // G-Scope は Vercel プロジェクト g-scope-app を一時停止中（2026-11-15 社長判断）。再開時はこの2行を消し rewrites() に戻す。
      { source: "/gscope", destination: "/", permanent: false },
      { source: "/gscope/:path*", destination: "/", permanent: false },
      // NFC-TS は 2026-07-04 に Vercel 運用終了 → 谷口松雄堂側（app.nfc-ts.com）へ移行済み。
      // ゲートウェイの rewrite が旧 Vercel を指したままで /nfcts が 404 だった（2026-08-21 実測）。
      // 配下パスは :path* を引き継がない（旧 /nfcts/... と現行のフラット構成でパス体系が違う＝404 の連鎖になる）。
      // permanent:false=307。7週間 404 で SEO 資産は既に無く、301 のキャッシュ固定は取り消しを難しくするだけ。
      { source: "/nfcts", destination: "https://app.nfc-ts.com/", permanent: false },
      { source: "/nfcts/:path*", destination: "https://app.nfc-ts.com/", permanent: false },
      // 古い NFCts 紹介ページ（src/app/services/nfcts）は 2026-12-10 社長判断で /nfc「NFC・QR活用企画」へ集約（秘書#5320）。
      { source: "/services/nfcts", destination: "/nfc", permanent: false },
      { source: "/services/nfcts/:path*", destination: "/nfc", permanent: false },
      // AI社員システム（28名・5部署）は 2026-12-10 社長判断で廃止し、AI秘書の仕組みに統合（秘書#5320）。紹介ページはAI事業ページの該当章へ。
      { source: "/ai-team", destination: "/ai.html#organization", permanent: false },
      { source: "/ai-team/:path*", destination: "/ai.html#organization", permanent: false },
      // iOSアプリ共同開発は 2026-12-10 社長判断で保留・HPから外した（秘書#5320）。ページ本体は public/ に残す。再開時はこの2行を消してリンクを戻す。
      { source: "/app-co-creation.html", destination: "/ai.html", permanent: false },
      { source: "/app-co-creation", destination: "/ai.html", permanent: false },
    ];
  },
};

export default nextConfig;
