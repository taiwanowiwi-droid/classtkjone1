-- =====================================================================
--  WEB KELAS V3 — SETUP SUPABASE (jalankan SEKALI di SQL Editor)
-- =====================================================================
--  SEBELUM MENJALANKAN: ganti  GANTI-KODE-INI  (ada di bagian 3) dengan
--  kode Creator pilihanmu (minimal 8 karakter, panjang & sulit ditebak).
--
--  Cara kerja keamanan:
--   * Semua tabel dikunci (RLS aktif, tanpa policy). Pengunjung TIDAK bisa
--     membaca/menulis tabel langsung.
--   * Pengunjung hanya bisa memanggil fungsi di bawah. Fungsi yang mengubah
--     isi web (save_site, delete_message) mengecek kode Creator di server.
--   * Kode Creator disimpan sebagai hash bcrypt, tidak pernah dikirim balik.
-- =====================================================================

-- 1) Ekstensi untuk hash bcrypt
create extension if not exists pgcrypto with schema extensions;

-- 2) Tabel
create table if not exists public.site_state (
  id          int primary key default 1 check (id = 1),
  data        jsonb not null default '{}'::jsonb,
  updated_at  timestamptz not null default now()
);
insert into public.site_state (id) values (1) on conflict (id) do nothing;

create table if not exists public.site_secret (
  id         int primary key default 1 check (id = 1),
  code_hash  text not null
);

create table if not exists public.chat_messages (
  id          uuid primary key default gen_random_uuid(),
  body        text not null check (char_length(body) between 1 and 300),
  created_at  timestamptz not null default now()
);

create table if not exists public.site_rating (
  id     int primary key default 1 check (id = 1),
  total  bigint not null default 5,
  votes  bigint not null default 1
);
insert into public.site_rating (id) values (1) on conflict (id) do nothing;

-- 3) KODE CREATOR  (GANTI teks di bawah sebelum menjalankan!)
insert into public.site_secret (id, code_hash)
values (1, extensions.crypt('GANTI-KODE-INI', extensions.gen_salt('bf')))
on conflict (id) do update set code_hash = excluded.code_hash;

-- 4) Kunci semua tabel: tanpa policy = pengunjung tidak bisa akses langsung
alter table public.site_state    enable row level security;
alter table public.site_secret   enable row level security;
alter table public.chat_messages enable row level security;
alter table public.site_rating   enable row level security;

revoke all on public.site_state    from anon, authenticated;
revoke all on public.site_secret   from anon, authenticated;
revoke all on public.chat_messages from anon, authenticated;
revoke all on public.site_rating   from anon, authenticated;

-- 5) Fungsi internal: cek kode Creator (tidak bisa dipanggil pengunjung)
create or replace function public._check_code(p_code text)
returns boolean
language plpgsql
security definer
set search_path = public, extensions
as $$
declare
  ok boolean;
begin
  -- Kode bawaan / terlalu pendek selalu ditolak
  if p_code is null or char_length(p_code) < 8 or p_code = 'GANTI-KODE-INI' then
    perform pg_sleep(1);
    return false;
  end if;

  select (code_hash = crypt(p_code, code_hash)) into ok
  from public.site_secret where id = 1;

  if not coalesce(ok, false) then
    perform pg_sleep(1);   -- memperlambat tebak-tebakan kode
    return false;
  end if;
  return true;
end;
$$;
revoke all on function public._check_code(text) from public, anon, authenticated;

-- 6) Baca data web (boleh semua orang). p_since: jika data tidak berubah sejak
--    waktu itu, bagian "site" dikirim null agar hemat kuota.
create or replace function public.get_site(p_since timestamptz default null)
returns jsonb
language plpgsql
security definer
stable
set search_path = public
as $$
declare
  v_updated timestamptz;
  v_data jsonb;
begin
  select updated_at, data into v_updated, v_data from public.site_state where id = 1;

  return jsonb_build_object(
    'updated_at', v_updated,
    'site', case when p_since is not null and v_updated <= p_since then null else v_data end,
    'messages', coalesce((
      select jsonb_agg(jsonb_build_object('id', m.id, 'text', m.body, 'created_at', m.created_at)
                       order by m.created_at desc)
      from (select * from public.chat_messages order by created_at desc limit 200) m
    ), '[]'::jsonb),
    'rating', (select jsonb_build_object('total', r.total, 'count', r.votes)
               from public.site_rating r where r.id = 1)
  );
end;
$$;

-- 7) Cek kode Creator (dipakai tombol "Aktifkan Mode Creator")
create or replace function public.verify_creator(p_code text)
returns boolean
language sql
security definer
set search_path = public
as $$
  select public._check_code(p_code);
$$;

-- 8) Simpan isi web — HANYA dengan kode Creator yang benar
create or replace function public.save_site(p_code text, p_data jsonb)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public._check_code(p_code) then
    return false;
  end if;
  if p_data is null or jsonb_typeof(p_data) <> 'object' then
    raise exception 'DATA_TIDAK_VALID';
  end if;
  if octet_length(p_data::text) > 8000000 then
    raise exception 'DATA_TERLALU_BESAR';
  end if;
  update public.site_state set data = p_data, updated_at = now() where id = 1;
  return true;
end;
$$;

-- 9) Pesan anonim: boleh dikirim semua orang (dengan batas anti-banjir)
create or replace function public.add_message(p_text text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  t text := left(btrim(coalesce(p_text, '')), 300);
  r public.chat_messages;
begin
  if char_length(t) < 1 then
    return null;
  end if;
  if (select count(*) from public.chat_messages
      where created_at > now() - interval '1 minute') >= 30 then
    raise exception 'TERLALU_BANYAK_PESAN';
  end if;
  insert into public.chat_messages (body) values (t) returning * into r;
  return jsonb_build_object('id', r.id, 'text', r.body, 'created_at', r.created_at);
end;
$$;

-- 10) Hapus pesan — HANYA Creator
create or replace function public.delete_message(p_code text, p_id uuid)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public._check_code(p_code) then
    return false;
  end if;
  delete from public.chat_messages where id = p_id;
  return true;
end;
$$;

-- 11) Rating: boleh semua orang, nilai 1-5
create or replace function public.rate_site(p_score int)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  r public.site_rating;
begin
  if p_score is null or p_score < 1 or p_score > 5 then
    raise exception 'NILAI_TIDAK_VALID';
  end if;
  update public.site_rating
     set total = total + p_score, votes = votes + 1
   where id = 1
   returning * into r;
  return jsonb_build_object('total', r.total, 'count', r.votes);
end;
$$;

-- 12) Izinkan pengunjung (anon) memanggil fungsi publik saja
revoke all on function public.get_site(timestamptz)       from public;
revoke all on function public.verify_creator(text)        from public;
revoke all on function public.save_site(text, jsonb)      from public;
revoke all on function public.add_message(text)           from public;
revoke all on function public.delete_message(text, uuid)  from public;
revoke all on function public.rate_site(int)              from public;

grant execute on function public.get_site(timestamptz)       to anon, authenticated;
grant execute on function public.verify_creator(text)        to anon, authenticated;
grant execute on function public.save_site(text, jsonb)      to anon, authenticated;
grant execute on function public.add_message(text)           to anon, authenticated;
grant execute on function public.delete_message(text, uuid)  to anon, authenticated;
grant execute on function public.rate_site(int)              to anon, authenticated;

-- LOGIN CREATOR: ganti kode lewat SQL Editor seperti dijelaskan di PANDUAN-SUPABASE.txt (jangan tulis sandi di file ini).
-- Untuk mode server, jalankan SEKALI (sesuai nick name & sandi yang dipakai):
-- Selesai. Untuk MENGGANTI kode Creator nanti, jalankan:
--   update public.site_secret
--      set code_hash = extensions.crypt('KODE-BARU-KAMU', extensions.gen_salt('bf'))
--    where id = 1;
