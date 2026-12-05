-- Tour view tracker: add a views counter and a safe increment function.
-- Run this in the Supabase SQL Editor (Dashboard > SQL Editor) once.

alter table public.tours
  add column if not exists views integer not null default 0;

create or replace function public.increment_tour_view(tour_id bigint)
returns void
language sql
security definer
set search_path = public
as $$
  update public.tours
     set views = coalesce(views, 0) + 1
   where id = tour_id;
$$;

grant execute on function public.increment_tour_view(bigint) to anon, authenticated;