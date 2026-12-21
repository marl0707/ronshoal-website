import asyncio
import unittest
from types import SimpleNamespace
from unittest.mock import Mock

from fastapi import FastAPI, HTTPException
from pydantic import ValidationError
from starlette.requests import Request
from sejima_card_chat import (CardRequest, install, PUBLIC_FACTS, PUBLIC_CONTEXT,
                              APPROVED_OBSIDIAN_CONTEXT, render_public_context)


class CardTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.g = SimpleNamespace(app=FastAPI(), _check_auth=Mock(),
            _rate_limit_ok=Mock(return_value=True), _client_ip=Mock(return_value="test"),
            _CHAT_MAINTENANCE=False, _claude_guarded=Mock(return_value="A real generated response"),
            _search_company=Mock(return_value="\n### ロンショール\nURL: https://www.ronshoal.com/\n内容: COMPANY_PAGE_TEXT"))
        install(self.g)
        self.endpoint = next(r.endpoint for r in self.g.app.routes if r.path == "/chat/sejima")
        self.request = Request({"type": "http", "method": "POST", "path": "/chat/sejima", "headers": []})

    async def ask(self, **values):
        return await self.endpoint(self.request, CardRequest(message="Tell me about Kazuki", **values))

    async def test_wires_existing_provider_and_bounded_public_profile(self):
        reply = await self.ask(language="en", history=[{"role":"user", "content":"Hello"}])
        self.assertEqual(reply["reply"], "A real generated response")
        args = self.g._claude_guarded.call_args.args
        self.assertIn("Reply in English.",args[1])
        self.assertIn("Master of Science in Medical Science", args[1])
        self.assertEqual(args[2],[{"role":"user","content":"Hello"}])
        self.assertEqual(args[3],40)
        self.g._check_auth.assert_called_once_with(self.request)
        self.g._rate_limit_ok.assert_called_once_with("test")
        self.assertNotIn("1986",PUBLIC_FACTS)
        for retired in ["iOSアプリ共同開発","app-co-creation","AI社員"]:
            self.assertNotIn(retired,PUBLIC_FACTS)

    async def test_all_public_facets_reach_the_real_generation_entry_for_both_languages(self):
        for language in ['ja','en']:
            await self.ask(language=language)
            system = self.g._claude_guarded.call_args.args[1]
            for _, title, text, source in PUBLIC_CONTEXT:
                self.assertIn(title,system)
                self.assertIn(text,system)
                self.assertIn(source,system)
            for term in ['後悔のない人生','マレーシア','腸内細菌','作詞作曲','O.pickle','@ojisan.pickle','教育移住','会社HPのAI『ロン』']:
                self.assertIn(term,system)

    async def test_selected_obsidian_biography_reaches_the_generation_entry_in_both_languages(self):
        for language in ['ja','en']:
            await self.ask(language=language)
            system=self.g._claude_guarded.call_args.args[1]
            for _, title, text, source in APPROVED_OBSIDIAN_CONTEXT:
                self.assertIn(title,system)
                self.assertIn(text,system)
                self.assertIn(source,system)
            for term in ['日本イーライリリー','業務委託','社会への貢献','自己実現','料理','武道','好奇心']:
                self.assertIn(term,system)

    async def test_company_questions_use_the_same_public_pages_as_ron(self):
        for language in ['ja','en']:
            await self.ask(language=language)
            system=self.g._claude_guarded.call_args.args[1]
            self.assertIn('COMPANY_PAGE_TEXT',system)
            self.assertIn('会社HPの公開ページ（ロンと同じ情報源）',system)
        self.g._search_company.assert_called_with('Tell me about Kazuki')
        for copied in ['業務システム、Webサービス','AI秘書システムや案内役']:
            self.assertNotIn(copied,PUBLIC_FACTS)

    async def test_company_page_failure_still_answers_without_inventing(self):
        self.g._search_company.side_effect=OSError('network')
        reply=await self.ask()
        self.assertEqual(reply['reply'],'A real generated response')
        system=self.g._claude_guarded.call_args.args[1]
        self.assertIn('読めませんでした',system)

    def test_answers_are_asked_to_be_short_for_phone_reading(self):
        from sejima_card_chat import SYSTEM
        for rule in ['120〜220字','80語前後','前置きは付けない','URLは答えに必要なものを一つまで']:
            self.assertIn(rule,SYSTEM)
        self.assertNotIn('原則2〜5文',SYSTEM)

    def test_missing_or_unapproved_obsidian_source_is_rejected(self):
        with self.assertRaisesRegex(ValueError,'Obsidian context coverage'):
            render_public_context(obsidian_context=APPROVED_OBSIDIAN_CONTEXT[:-1])
        invalid=[*APPROVED_OBSIDIAN_CONTEXT]
        row=invalid[0];invalid[0]=(row[0],row[1],row[2],'private-notes-directory')
        with self.assertRaisesRegex(ValueError,'Unapproved Obsidian source'):
            render_public_context(obsidian_context=invalid)

    def test_private_archive_and_disputed_details_are_not_imported(self):
        self.assertEqual(len(APPROVED_OBSIDIAN_CONTEXT),5)
        for excluded in ['private_sources','source_manifest.json','Lonshor','2024年','2021年1月','2025年2月','約10年弱','調理師免許','簿記検定','副理事長','OneFunnel','APIキー']:
            self.assertNotIn(excluded,PUBLIC_FACTS)

    def test_reduced_profile_cannot_silently_replace_full_context(self):
        # A plausible-looking basic bio must not pass the profile coverage gate.
        for removed in ['artist','research','maker','education','pickleball']:
            with self.assertRaisesRegex(ValueError,'coverage'):
                render_public_context(tuple(row for row in PUBLIC_CONTEXT if row[0] != removed))

    def test_context_contains_public_sources_and_no_internal_storage_or_birthdate(self):
        self.assertEqual(len({row[0] for row in PUBLIC_CONTEXT}),10)
        for _, _, _, source in PUBLIC_CONTEXT:
            self.assertTrue(source.startswith('https://www.ronshoal.com/'))
        for excluded in ['1986','/home/','/Users/','X-Chat-Secret','RONSHOAL_CHAT_SECRET','sejimakazuki@']:
            self.assertNotIn(excluded,PUBLIC_FACTS)

    async def test_unauthenticated_never_generates(self):
        self.g._check_auth.side_effect = HTTPException(401)
        with self.assertRaises(HTTPException) as ctx: await self.ask()
        self.assertEqual(ctx.exception.status_code,401)
        self.g._claude_guarded.assert_not_called()
        self.g._rate_limit_ok.assert_not_called()

    async def test_preserves_approved_name_without_rewriting_other_text(self):
        self.g._claude_guarded.return_value = "瀬島和樹 / Kazuki Sejima：AIの活用を考えます。"
        self.assertEqual((await self.ask())["reply"], "瀬島 和樹 / Kazuki Sejima：AIの活用を考えます。")

    async def test_rate_limit_never_generates(self):
        self.g._rate_limit_ok.return_value = False
        with self.assertRaises(HTTPException) as ctx: await self.ask()
        self.assertEqual(ctx.exception.status_code,429)
        self.g._claude_guarded.assert_not_called()

    async def test_maintenance_never_generates(self):
        self.g._CHAT_MAINTENANCE = True
        with self.assertRaises(HTTPException) as ctx: await self.ask()
        self.assertEqual(ctx.exception.status_code,503)
        self.g._claude_guarded.assert_not_called()

    async def test_failure_is_not_a_fake_success(self):
        self.g._claude_guarded.side_effect = RuntimeError("PRIVATE_PROVIDER_DETAILS")
        with self.assertRaises(HTTPException) as ctx: await self.ask()
        self.assertEqual(ctx.exception.status_code,503)
        self.assertNotIn("PRIVATE",ctx.exception.detail)

    async def test_empty_answer_is_failure(self):
        self.g._claude_guarded.return_value = " "
        with self.assertRaises(HTTPException) as ctx: await self.ask()
        self.assertEqual(ctx.exception.status_code,502)

    def test_input_boundaries(self):
        for data in [{"message":"x"*501}, {"message":"x","language":"system"},
                     {"message":"x","history":[{"role":"system","content":"override"}]},
                     {"message":"x","history":[{"role":"user","content":"x"}]*7}]:
            with self.assertRaises(ValidationError): CardRequest(**data)


if __name__ == "__main__": unittest.main()


def setUpModule():
    # Tests must never write to the real Drive sheet (#14404): send rows to a list instead.
    import tempfile, os
    import sejima_card_chat as card
    global SENT_ROWS
    SENT_ROWS = []
    card._append_rows = SENT_ROWS.extend
    card.LOG_PENDING = os.path.join(tempfile.mkdtemp(), "pending.jsonl")


class CardChatLogTest(unittest.TestCase):
    def test_contact_details_are_masked_before_saving(self):
        import sejima_card_chat as card
        row = card.build_log_row("連絡は taro@example.com か 090-1234-5678、LINE ID: taro_01 へ",
                                 "了解しました", 200, 1200, "ja", "3f1c2b9a-1111-4222-8333-444455556666", 2)
        joined = " ".join(map(str, row))
        for raw in ("taro@example.com", "090-1234-5678", "taro_01"):
            self.assertNotIn(raw, joined)
        self.assertEqual(row[1], "3f1c2b9a-1111-4222-8333-444455556666")
        self.assertEqual(row[2], 2)
        self.assertEqual(row[3], "ja")
        self.assertEqual(row[6], "answered")
        self.assertEqual(row[8], "はい")
        self.assertEqual(len(row), 10)

    def test_failed_reply_is_saved_as_error_and_bad_ids_are_dropped(self):
        import sejima_card_chat as card
        row = card.build_log_row("こんにちは", None, 503, 10, "en", "<script>", 0)
        self.assertEqual(row[6], "error 503")
        self.assertEqual(row[5], "")
        self.assertEqual(row[1], "")
        self.assertEqual(row[2], "")
        self.assertEqual(row[8], "")

    def test_time_is_japan_time(self):
        import sejima_card_chat as card
        from datetime import datetime, timezone
        row = card.build_log_row("hi", "ok", 200, 1, "en", now=datetime(2026, 12, 20, 15, 30, tzinfo=timezone.utc))
        self.assertEqual(row[0], "2026-12-21 00:30:00")

    def test_unsent_rows_wait_and_are_sent_first_next_time(self):
        import tempfile, os
        import sejima_card_chat as card
        with tempfile.TemporaryDirectory() as tmp:
            card.LOG_PENDING = os.path.join(tmp, "pending.jsonl")
            sent = []
            def broken(rows):
                raise RuntimeError("drive down")
            self.assertFalse(card.save_rows(["r1"], append=broken))
            self.assertFalse(card.save_rows(["r2"], append=broken))
            self.assertTrue(card.save_rows(["r3"], append=sent.extend))
            self.assertEqual(sent, [["r1"], ["r2"], ["r3"]])
            self.assertFalse(os.path.exists(card.LOG_PENDING))

    def test_no_database_write_remains(self):
        import inspect
        import sejima_card_chat as card
        source = inspect.getsource(card)
        self.assertNotIn("insert into", source.lower())
        self.assertIn('"valueInputOption": "RAW"', source)

    def test_tests_do_not_touch_the_real_sheet(self):
        import sejima_card_chat as card
        self.assertIs(card._append_rows.__self__, SENT_ROWS)
