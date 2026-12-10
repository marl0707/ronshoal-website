import type { Metadata } from "next";
import type { ReactNode } from "react";
import { siteOpenGraph } from "@/lib/site-meta";
import { Footer } from "@/components/ui/Footer";
import { LegalLayout, Section } from "@/components/legal/LegalLayout";

// イキサツ（LINE解析ツール）の特定商取引法に基づく表記と利用規約（秘書#5674）。
// 文面の正本: 62_LineAIArchive/docs/sales-terms-draft.md（イキサツ担当）。文言を直すときはイキサツ担当と正本を先に直す。
// Stripe 決済画面の「利用規約・販売条件」リンク先。公開（main への取り込み）は瀬島 和樹の承認後。

const TITLE = "イキサツ 利用規約・販売条件｜ロンショール合同会社";
const DESCRIPTION = "LINE解析ツール「イキサツ」基本プランの特定商取引法に基づく表記と利用規約です。";

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: "https://www.ronshoal.com/ikisatsu/terms" },
    openGraph: siteOpenGraph("/ikisatsu/terms", TITLE, DESCRIPTION),
};

// 公開する日付にする（取り込む日が変わったらここを直す）。
const ENACTED = "2026年12月11日";

const MAIL = "info@ronshoal.com";

// 文中のメールアドレスをリンクにする（文言は変えない）。
function withMail(text: string): ReactNode {
    const parts = text.split(MAIL);
    return parts.map((part, i) => (
        <span key={i}>
            {part}
            {i < parts.length - 1 && (
                <a className="underline underline-offset-4 hover:opacity-60 break-all" href={`mailto:${MAIL}`}>
                    {MAIL}
                </a>
            )}
        </span>
    ));
}

const LEGAL_NOTICE: [string, string][] = [
    ["販売事業者", "ロンショール合同会社"],
    ["運営統括責任者", "瀬島 和樹"],
    ["所在地", "兵庫県神戸市（番地までの所在地は、ご請求いただければ電子メールにて遅滞なくお知らせします。info@ronshoal.com までご請求ください。）"],
    ["電話番号", "ご請求いただければ、電話番号を記載した電子メールを遅滞なくお送りします。info@ronshoal.com までご請求ください。"],
    ["メールアドレス", "info@ronshoal.com（お問い合わせはメールで受け付けます）"],
    ["サービス名", "LINE解析ツール「イキサツ」基本プラン"],
    ["販売価格", "初月1米ドル（税込1.10米ドル）、2か月目以降は月額9米ドル（税込9.90米ドル）。表示の金額は税別で、消費税10%を加えてご請求します（海外にお住まいの方も同じです）。"],
    ["無料期間", "最初にお申し込みの5名様は14日間無料です。お申し込み時にカードをご登録いただき、15日目に初月分1.10米ドル（税込）、以降は毎月9.90米ドル（税込）を請求します。14日以内に解約された場合も14日目までご利用いただけ、料金はかかりません。無料期間はお一人様1回限りです。"],
    ["販売価格以外の費用", "インターネットの通信料はお客様のご負担です。カード会社によっては、為替換算や手数料がかかる場合があります。追加の有料分析「恋のイキサツ」「仕事のイキサツ」（1件5米ドル、税込5.50米ドル）は近日提供予定です。提供開始後は、購入前に内容と価格を表示し、購入した分だけ請求します。"],
    ["契約期間", "1か月ごとに自動で更新します。解約のお手続きがない限り続く、期間の定めのない契約です。目安として、1年間ご利用の場合のお支払い総額は110.00米ドル（税込。初月1.10米ドル＋月額9.90米ドル×11か月）です。"],
    ["支払方法", "クレジットカード（Stripeの決済画面でお支払いいただきます）"],
    ["支払時期", "初回はお申し込み時（無料期間がある場合は15日目）、以降はご契約中、毎月の更新日に請求します。"],
    ["提供時期", "決済完了後、通常数分でご利用を開始できます。カードの確認などに時間がかかる場合は遅れることがあります。"],
    ["解約", "次回の請求日より前に、サービス画面の「請求の確認・解約」からお手続きください。お支払い済みの期間の末日まではご利用いただけ、その後の自動更新が止まります。"],
    ["返金", "お客様のご都合で途中解約された場合、お支払い済みの料金は返金しません。二重に請求された場合、決済後にご利用を開始できなかった場合、または当社の不具合でご利用いただけなかった場合は、info@ronshoal.com までご連絡ください。確認のうえ、該当する料金を全額返金します。"],
    ["動作環境", "インターネットに接続できるWebブラウザ。AIから検索する場合は、MCPに対応したAIサービス（Codexなど）。会話の自動取得には、ご本人のLINEアカウントとの連携が必要です。"],
    ["申込みの制限", "受付は5名様までです。満員の間はお申し込みを停止し、料金は発生しません。"],
];

// 条文。本文が文字列なら段落1つ、配列なら番号付きの項。
type Article = { title: string; lead?: string; body: string | string[] };

const ARTICLES: Article[] = [
    {
        title: "第1条（適用）",
        body: "この規約は、ロンショール合同会社（以下「当社」）が提供する「イキサツ」基本プラン（以下「本サービス」）を、お申し込みいただいた方（以下「利用者」）がご利用になる際の条件です。お申し込みの確定をもって、この規約に同意したものとします。",
    },
    {
        title: "第2条（サービスの内容）",
        body: [
            "本サービスは、利用者ご本人のLINEのトーク履歴を保存し、ブラウザから検索・閲覧できるようにするサービスです。",
            "利用者が許可した場合、MCPに対応したAIサービスから、保存済みの会話を読み取り専用で検索できます。",
            "保存するのは、取得できた会話の本文・日時・相手の表示名・出典と、添付の種類やファイル名です。写真・動画・音声・ファイルの本体は、基本プランでは保存しません。",
            "LINEの仕様やLINE側の状況により、すべての会話を取得できるとは限りません。保存できた件数と期間は、検索画面で確認できます。",
        ],
    },
    {
        title: "第3条（アカウント）",
        body: [
            "本サービスは、利用者ご本人が1アカウントで利用するものです。",
            "ログイン情報は利用者ご自身で管理してください。第三者への譲渡・貸与はできません。",
        ],
    },
    {
        title: "第4条（料金と支払い）",
        body: [
            "料金は「特定商取引法に基づく表記」に記載のとおりです。",
            "ご契約は毎月自動で更新され、更新日にご登録のカードへ請求します。",
            "解約後に再度お申し込みいただく場合、初月の割引と無料期間は適用されず、初月から月額9米ドル（税込9.90米ドル）となります。",
        ],
    },
    {
        title: "第5条（解約）",
        body: [
            "利用者は、サービス画面の「請求の確認・解約」から、いつでも解約の手続きができます。",
            "解約の手続き中に、次の1か月を割引価格で続ける案内が表示される場合があります。案内を選ばずに、そのまま解約することもできます。",
            "解約後も、お支払い済み期間の末日までご利用いただけます。",
            "料金のお支払いが確認できない場合、当社はご利用を停止することがあります。",
        ],
    },
    {
        title: "第6条（データの取扱い）",
        body: [
            "保存した会話は、当社が利用するHetzner社のサーバー（フィンランド）上の、利用者ごとに分けた保管先に保存します。バックアップは利用者ごとに異なる鍵で暗号化します。",
            "ログインにはAuth0、カード決済にはStripeを利用します。",
            "当社が保存された会話を閲覧するのは、利用者の同意を得てお問い合わせや障害の調査に対応する場合と、法令に基づいて求められた場合に限ります。",
            "AIサービスと接続した場合、AIに渡った情報の保存や利用は、そのAIサービスの規約や設定に従います。接続をやめるときは、AIサービス側で接続を解除してください。",
            "LINEの連携を解除すると、新しい会話の取得は止まります。保存済みの会話は引き続き検索できます。",
            "解約後のデータのお渡しは行っていません。必要な会話は、ご契約期間中にAI連携（MCP）などで取り出してください。",
            "ご契約の終了から14日間はデータを保管し、その間に再度お申し込みいただくと、保存済みの会話をそのまま引き継げます。14日を過ぎると、保存した会話とバックアップを削除します。",
        ],
    },
    {
        title: "第7条（会話の相手の情報）",
        body: "保存される会話には、会話の相手の発言や表示名が含まれます。利用者は、これらを本サービスでの検索・閲覧などご自身の目的の範囲で扱い、相手の方の権利を侵害する使い方（無断の公開など）をしないでください。",
    },
    {
        title: "第8条（禁止事項）",
        lead: "利用者は、次の行為をしてはなりません。",
        body: [
            "法令や公序良俗に反する行為",
            "他人のLINEアカウントを、本人の同意なく連携する行為",
            "本サービスのサーバーやネットワークに過度の負荷をかける行為、不正にアクセスする行為",
            "本サービスを、当社の許可なく第三者に利用させる行為や、転売する行為",
            "その他、当社が不適切と判断する行為",
        ],
    },
    {
        title: "第9条（サービスの変更・停止）",
        body: [
            "当社は、保守や障害対応のため、事前の告知なく本サービスを一時停止することがあります。",
            "本サービスを終了する場合は、30日前までに登録のメールアドレスへお知らせします。",
        ],
    },
    {
        title: "第10条（責任の範囲）",
        body: [
            "LINEの仕様変更など当社の管理が及ばない理由で会話を取得できない場合、当社は責任を負いません。",
            "当社の軽過失により利用者に損害が生じた場合、当社の賠償額は、損害が発生した月に利用者が支払った料金を上限とします。当社に故意または重大な過失がある場合は、この上限を適用しません。",
        ],
    },
    {
        title: "第11条（規約の変更）",
        body: "当社は、この規約を変更することがあります。変更する場合は、効力が生じる日の14日前までに、本サービスの画面または登録のメールアドレスでお知らせします。",
    },
    {
        title: "第12条（準拠法・管轄）",
        body: "この規約は日本法に従います。本サービスに関して紛争が生じた場合は、神戸地方裁判所を第一審の専属的合意管轄裁判所とします。",
    },
    {
        title: "第13条（お問い合わせ）",
        body: "ロンショール合同会社　info@ronshoal.com",
    },
];

export default function IkisatsuTermsPage() {
    return (
        <>
            <LegalLayout title="イキサツ 利用規約・販売条件" enTitle="IKISATSU — TERMS">
                <nav aria-label="このページの内容" className="text-sm">
                    <a className="underline underline-offset-4 hover:opacity-60" href="#legal-notice">特定商取引法に基づく表記</a>
                    <span className="mx-3 text-gray-300">/</span>
                    <a className="underline underline-offset-4 hover:opacity-60" href="#terms">利用規約</a>
                </nav>

                <section id="legal-notice" className="scroll-mt-8">
                    <h2 className="text-lg font-bold text-corp-main">特定商取引法に基づく表記</h2>
                    <dl className="mt-6 border-t border-gray-200 text-sm leading-[1.9]">
                        {LEGAL_NOTICE.map(([label, value]) => (
                            <div key={label} className="border-b border-gray-200 py-4 md:grid md:grid-cols-[10rem_1fr] md:gap-6">
                                <dt className="font-semibold text-gray-600">{label}</dt>
                                <dd className="mt-1 md:mt-0 text-gray-800 break-words">{withMail(value)}</dd>
                            </div>
                        ))}
                    </dl>
                    <p className="text-xs text-gray-500">LINEは、LINEヤフー株式会社の商標または登録商標です。</p>
                </section>

                <section id="terms" className="scroll-mt-8">
                    <h2 className="text-lg font-bold text-corp-main">利用規約</h2>
                    <div className="mt-2 space-y-8">
                        {ARTICLES.map((a) => (
                            <Section key={a.title} n="" title={a.title}>
                                {a.lead && <p>{a.lead}</p>}
                                {typeof a.body === "string" ? (
                                    <p>{withMail(a.body)}</p>
                                ) : (
                                    a.body.map((item, i) => (
                                        <p key={i} className="pl-6 -indent-6">
                                            <span className="inline-block w-6 indent-0 tabular-nums text-gray-500">{i + 1}.</span>
                                            {withMail(item)}
                                        </p>
                                    ))
                                )}
                            </Section>
                        ))}
                    </div>
                    <p className="mt-10 text-sm text-gray-500">{ENACTED} 制定</p>
                </section>
            </LegalLayout>
            <Footer />
        </>
    );
}
