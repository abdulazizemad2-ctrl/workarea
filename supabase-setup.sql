-- Work Area — جدول التقييمات في Supabase
-- يُلصق كاملاً في: Supabase › SQL Editor › New query › Run
-- الزائر يقدر: يضيف تقييماً، ويقرأ التقييمات المنشورة فقط.
-- الزائر لا يقدر: يعدّل أو يحذف أي تقييم، ولا يقرأ المخفي.

create table if not exists public.reviews (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  name        text check (char_length(name) <= 40),
  service     text check (char_length(service) <= 60),
  stars       smallint not null check (stars between 1 and 5),
  comment     text not null check (char_length(comment) between 3 and 600),
  published   boolean not null default true
);

alter table public.reviews enable row level security;

-- صلاحيات الأعمدة: الزائر يكتب هذه الأعمدة فقط (لا يقدر يغيّر التاريخ أو حالة النشر)
revoke all on public.reviews from anon, authenticated;
grant insert (name, service, stars, comment) on public.reviews to anon, authenticated;
grant select (id, created_at, name, service, stars, comment, published) on public.reviews to anon, authenticated;

drop policy if exists "add review" on public.reviews;
create policy "add review" on public.reviews
  for insert to anon, authenticated
  with check (published = true);

drop policy if exists "read published" on public.reviews;
create policy "read published" on public.reviews
  for select to anon, authenticated
  using (published = true);

-- لإخفاء تقييم مسيء أو مزعج: Table Editor › reviews › غيّر published إلى false
