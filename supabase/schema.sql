create table employees (
  id uuid primary key default gen_random_uuid(),
  employee_id text unique not null, name text not null, email text unique not null,
  department text not null, designation text not null,
  created_at timestamptz not null default now());
create table reviews (
  id uuid primary key default gen_random_uuid(),
  employee_id uuid not null references employees(id) on delete cascade,
  manager_name text not null,
  review_month date not null check (extract(day from review_month) = 1),
  output_quality int not null check (output_quality between 1 and 5),
  attendance int not null check (attendance between 1 and 5),
  teamwork int not null check (teamwork between 1 and 5),
  overall_score numeric(3,2) generated always as (round((output_quality+attendance+teamwork)/3.0, 2)) stored,
  comment text not null check (char_length(trim(comment)) between 20 and 2000),
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  unique (employee_id, review_month));
create index on reviews (review_month);
create function touch() returns trigger language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
create trigger reviews_touch before update on reviews for each row execute function touch();
-- RLS on with no policies: browser (anon/authenticated) access is denied.
-- Only the Edge Function (service role) reads or writes, after checking the user's role.
alter table employees enable row level security;
alter table reviews enable row level security;
revoke all on employees, reviews from anon, authenticated;
