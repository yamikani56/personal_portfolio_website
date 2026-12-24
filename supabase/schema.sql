create table if not exists public.portfolio_feedback (
  id bigint generated always as identity primary key,
  comment text not null check (char_length(btrim(comment)) between 5 and 500),
  rating smallint not null check (rating between 1 and 5)
);

alter table public.portfolio_feedback enable row level security;

drop policy if exists "Anyone can read portfolio feedback"
  on public.portfolio_feedback;
create policy "Anyone can read portfolio feedback"
  on public.portfolio_feedback
  for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can submit portfolio feedback"
  on public.portfolio_feedback;
create policy "Anyone can submit portfolio feedback"
  on public.portfolio_feedback
  for insert
  to anon, authenticated
  with check (
    char_length(btrim(comment)) between 5 and 500
    and rating between 1 and 5
  );

grant select, insert on public.portfolio_feedback to anon, authenticated;
grant usage, select on sequence public.portfolio_feedback_id_seq
  to anon, authenticated;
