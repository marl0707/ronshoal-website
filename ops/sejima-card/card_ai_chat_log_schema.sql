-- 名刺AI（https://www.ronshoal.com/card の瀬島 和樹AI）の質問と答えの記録（2026-12-19 瀬島 和樹指示・秘書#14230）
-- IP・端末・利用者番号は持たない。質問と答えは保存前にメール・電話・LINE ID・住所を伏せ字にする。
create table if not exists cockpit.card_ai_chat_log (
  id bigserial primary key,
  asked_at timestamptz not null default now(),
  card text not null default 'kazuki',
  language text not null check (language in ('ja','en')),
  question text not null,
  answer text,
  outcome text not null check (outcome in ('answered','error')),
  http_status int not null default 200,
  latency_ms int,
  history_len int not null default 0,
  masked boolean not null default false
);
create index if not exists card_ai_chat_log_asked_at on cockpit.card_ai_chat_log (asked_at desc);
comment on table cockpit.card_ai_chat_log is '名刺AI(/card)の質問と答え。IPなし・伏せ字済み。秘書#14230';
