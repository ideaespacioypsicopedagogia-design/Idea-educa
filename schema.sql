-- IDEA Academy LMS - Supabase schema
-- Ejecutar en Supabase SQL Editor.

create extension if not exists "uuid-ossp";

create type user_role as enum ('admin','teacher','therapist','parent','student');
create type task_status as enum ('pending','submitted','graded','returned');

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text unique not null,
  role user_role not null default 'student',
  avatar text,
  created_at timestamptz default now()
);

create table if not exists public.courses (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  subject text,
  level text,
  icon text default '📚',
  color text default '#2563EB',
  description text,
  teacher_id uuid references public.profiles(id),
  active boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.enrollments (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid references public.courses(id) on delete cascade,
  student_id uuid references public.profiles(id) on delete cascade,
  parent_id uuid references public.profiles(id),
  progress numeric default 0,
  created_at timestamptz default now(),
  unique(course_id, student_id)
);

create table if not exists public.lessons (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid references public.courses(id) on delete cascade,
  title text not null,
  objective text,
  order_index int default 0,
  duration text,
  video_url text,
  audio_url text,
  materials text,
  manipulative_activity text,
  independent_work text,
  game_url text,
  worksheet_url text,
  evidence_required boolean default false,
  indicators jsonb default '[]'::jsonb,
  adaptations text,
  created_by uuid references public.profiles(id),
  created_at timestamptz default now()
);

create table if not exists public.tasks (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid references public.courses(id) on delete cascade,
  lesson_id uuid references public.lessons(id) on delete set null,
  title text not null,
  instructions text,
  due_date date,
  points int default 10,
  type text default 'worksheet',
  attachment_url text,
  created_by uuid references public.profiles(id),
  created_at timestamptz default now()
);

create table if not exists public.submissions (
  id uuid primary key default uuid_generate_v4(),
  task_id uuid references public.tasks(id) on delete cascade,
  student_id uuid references public.profiles(id) on delete cascade,
  parent_id uuid references public.profiles(id),
  status task_status default 'submitted',
  file_url text,
  notes text,
  grade numeric,
  feedback text,
  submitted_at timestamptz default now(),
  graded_at timestamptz
);

create table if not exists public.therapy_reports (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid references public.profiles(id) on delete cascade,
  therapist_id uuid references public.profiles(id),
  area text not null,
  objective text,
  status text,
  notes text,
  recommendations text,
  file_url text,
  report_date date default current_date,
  created_at timestamptz default now()
);

create table if not exists public.agenda_events (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  type text default 'class',
  created_by uuid references public.profiles(id),
  course_id uuid references public.courses(id),
  student_id uuid references public.profiles(id),
  created_at timestamptz default now()
);

create table if not exists public.messages (
  id uuid primary key default uuid_generate_v4(),
  sender_id uuid references public.profiles(id),
  receiver_id uuid references public.profiles(id),
  course_id uuid references public.courses(id),
  body text not null,
  created_at timestamptz default now(),
  read_at timestamptz
);

-- Storage bucket for worksheets, task evidence, reports and portfolios.
insert into storage.buckets (id, name, public)
values ('idea-files', 'idea-files', true)
on conflict (id) do nothing;

alter table public.profiles enable row level security;
alter table public.courses enable row level security;
alter table public.enrollments enable row level security;
alter table public.lessons enable row level security;
alter table public.tasks enable row level security;
alter table public.submissions enable row level security;
alter table public.therapy_reports enable row level security;
alter table public.agenda_events enable row level security;
alter table public.messages enable row level security;

-- MVP policies: authenticated users can read core academic content.
create policy "profiles read authenticated" on public.profiles for select using (auth.role() = 'authenticated');
create policy "profiles update own" on public.profiles for update using (auth.uid() = id);
create policy "profiles insert own" on public.profiles for insert with check (auth.uid() = id);

create policy "courses read authenticated" on public.courses for select using (auth.role() = 'authenticated');
create policy "courses write staff" on public.courses for all using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','teacher'))
) with check (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','teacher'))
);

create policy "lessons read authenticated" on public.lessons for select using (auth.role() = 'authenticated');
create policy "lessons write staff" on public.lessons for all using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','teacher'))
) with check (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','teacher'))
);

create policy "tasks read authenticated" on public.tasks for select using (auth.role() = 'authenticated');
create policy "tasks write staff" on public.tasks for all using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','teacher'))
) with check (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','teacher'))
);

create policy "submissions read related" on public.submissions for select using (
  student_id = auth.uid() or parent_id = auth.uid() or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','teacher','therapist'))
);
create policy "submissions insert own" on public.submissions for insert with check (student_id = auth.uid() or parent_id = auth.uid());
create policy "submissions update staff" on public.submissions for update using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','teacher'))
);

create policy "therapy reports read related" on public.therapy_reports for select using (
  student_id = auth.uid() or therapist_id = auth.uid() or exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','parent'))
);
create policy "therapy reports write therapists" on public.therapy_reports for all using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','therapist'))
) with check (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','therapist'))
);

create policy "events read authenticated" on public.agenda_events for select using (auth.role() = 'authenticated');
create policy "events write staff" on public.agenda_events for all using (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','teacher','therapist'))
) with check (
  exists (select 1 from public.profiles p where p.id = auth.uid() and p.role in ('admin','teacher','therapist'))
);

create policy "messages read participants" on public.messages for select using (sender_id = auth.uid() or receiver_id = auth.uid());
create policy "messages insert authenticated" on public.messages for insert with check (sender_id = auth.uid());

create policy "idea-files read" on storage.objects for select using (bucket_id = 'idea-files');
create policy "idea-files upload" on storage.objects for insert with check (bucket_id = 'idea-files' and auth.role() = 'authenticated');
create policy "idea-files update own" on storage.objects for update using (bucket_id = 'idea-files' and auth.role() = 'authenticated');
