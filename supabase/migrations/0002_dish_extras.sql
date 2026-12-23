-- Optional add-ons per dish (extra egg, fried plantain, …).
-- Each entry is { "id": "extra-egg", "name": "Extra egg", "priceCents": 500 }.
-- Prices live here, so the server prices a chosen extra the same way it prices a dish.

alter table public.dishes
  add column if not exists extras jsonb not null default '[]'::jsonb;

alter table public.dishes
  add constraint dishes_extras_is_array check (jsonb_typeof(extras) = 'array');
