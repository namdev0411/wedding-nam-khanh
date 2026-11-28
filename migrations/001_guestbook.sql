create table if not exists guestbook (
  id bigserial primary key,
  name text not null,
  message text not null,
  rsvp text not null,
  created_at timestamptz not null default now()
);

create index if not exists guestbook_created_at_idx on guestbook (created_at desc);
