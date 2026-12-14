// analyticsSettings: only on pages that load /corporate-analytics.mjs (the module wires this button).
export const Footer = ({ analyticsSettings = false }: { analyticsSettings?: boolean } = {}) => {
    return (
        <footer className="bg-zinc-950 text-white py-20">
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
                    <div className="space-y-4">
                        <h4 className="text-lg font-bold text-blue-400 mb-6">医療関連事業</h4>
                        <div className="flex flex-col gap-3 text-sm text-zinc-400">
                            <a href="/kenshin.html" className="hover:text-white transition-colors">健診プラス - 労災保険の二次健康診断</a>
                            {/* 健康パスポート（オンライン診療）・骨髄由来エクソソーム治療・医療ダイエットは休止中のため非表示（2026-07-06） */}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-lg font-bold text-blue-400 mb-6">AI事業</h4>
                        <div className="flex flex-col gap-3 text-sm text-zinc-400">
                            <a href="/ai.html" className="hover:text-white transition-colors">AI導入支援・システム開発・AI秘書システム</a>
                            {/* 2026-12-10 社長決定（秘書#5320）: 事業の見せ方は TOP（public/index.html）と同じ。NFC・QR活用企画は「その他の事業」へ */}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-lg font-bold text-blue-400 mb-6">その他の事業</h4>
                        <div className="flex flex-col gap-3 text-sm text-zinc-400">
                            <a href="/nfc" className="hover:text-white transition-colors">NFC・QR活用企画</a>
                            <a href="https://ikisatsu.ronshoal.com/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">イキサツ</a>
                            <a href="/aischool-slides" className="hover:text-white transition-colors">AIスクール（仮称・準備中）</a>
                            <a href="/nittei-slides" className="hover:text-white transition-colors">みんなde日程調整（準備中）</a>
                            {/* 2026-12-11 社長決定（秘書#5424）: LOOP LAB は HP から外す。事業ごとの資料は TOP の各カードから */}
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-lg font-bold text-blue-400 mb-6">運営サイト</h4>
                        <div className="flex flex-col gap-3 text-sm text-zinc-400">
                            <a href="/pickleball/" className="hover:text-white transition-colors">I LOVE PICKLEBALL - ピックルボール総合情報</a>
                            <a href="/pickleball/articles" className="hover:text-white transition-colors pl-4">・記事・ニュース</a>
                            <a href="/pickleball/facilities" className="hover:text-white transition-colors pl-4">・コート・施設情報</a>
                            <a href="/malaysia/" className="hover:text-white transition-colors">マレーシア生活情報局</a>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-lg font-bold text-blue-400 mb-6">会社情報</h4>
                        <div className="flex flex-col gap-3 text-sm text-zinc-400">
                            <a href="/" className="hover:text-white transition-colors">ホーム</a>
                            <a href="/secret" className="hover:text-white transition-colors">Secret World</a>
                            <a href="/contact" className="hover:text-white transition-colors">お問い合わせ</a>
                            <a href="/privacy" className="hover:text-white transition-colors">プライバシーポリシー</a>
                            {/* 2026-09-02: 運営者情報。社長指示によりヘッダーナビには出さず、
                                ここからのみ辿れるようにする（クローラと審査担当は辿れる）。 */}
                            <a href="/operator" className="hover:text-white transition-colors">運営者情報</a>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/10 text-center text-sm text-zinc-600">
                    © 2026 Ronshoal LLC
                    {analyticsSettings && (
                        <button type="button" data-ronshoal-analytics-settings=""
                            className="ml-4 inline-flex min-h-11 items-center border border-zinc-400 px-3 py-2 text-xs text-zinc-200 hover:text-white">
                            アクセス解析の設定
                        </button>
                    )}
                </div>
            </div>
        </footer>
    );
};
