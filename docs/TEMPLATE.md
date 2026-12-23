# Building a site for another restaurant

This repository is the site for Nuel's Foodzone, but the layout, ordering and
dashboard are generic. A new restaurant site is the same code with a different
`restaurant.config.ts`, its own photos and its own menu.

One restaurant per deployment: each site gets its own folder, repository,
hosting project and (when ordering goes live) its own Supabase project.

## What changes per restaurant

| Piece | Where |
| --- | --- |
| Name, tagline, contact details, address, hours, delivery rules, hero and story copy, brand colour | `restaurant.config.ts` → `settings` |
| Dark section colours (story, footer accents) | `restaurant.config.ts` → `theme` |
| Font pair (`editorial`, `classic`, `modern`) | `restaurant.config.ts` → `fonts` |
| Logo, story photos, social preview image | `public/images/` + `restaurant.config.ts` → `images` |
| Three story facts | `restaurant.config.ts` → `storyStats` |
| Branch addresses, hours and phones for the Locations section | `restaurant.config.ts` → `branches` |
| Second accent colour for tags and badges | `restaurant.config.ts` → `theme.leaf` |
| Demo menu (also the sample menu imported into Supabase) | `lib/seed.ts` |
| Add-ons a customer can tick on a dish (extra egg, fried plantain) | Dish rows in `lib/seed.ts`, or the Extras section of the dish form in `/admin` |

Buttons filled with `--brand` take their text colour from `--on-brand`, which
is derived from the brand colour's luminance, so a light accent such as yellow
gets black text without extra styling.

Everything else — layout, cart, checkout, order pricing, the `/admin`
dashboard, Supabase migrations — is shared and should not need edits.

## Option 1: scaffold a new site (recommended)

```bash
npm run new-restaurant -- --name "Harbour Kitchen"
```

The script asks for the details it needs, then:

1. copies this repository (without `node_modules`, `.git` or `.env` files) to
   `../harbour-kitchen`,
2. writes `restaurant.config.ts` with your answers,
3. empties the sample menu in `lib/seed.ts`,
4. removes the previous restaurant's dish and story photos,
5. renames the package.

Useful flags (see `npm run new-restaurant -- --help`):

| Flag | Effect |
| --- | --- |
| `--out <path>` | Choose the folder; defaults to `../<slug>` |
| `--accent`, `--dark`, `--dark-ink` | Brand palette as `#rrggbb` |
| `--fonts editorial\|classic\|modern` | Type pairing |
| `--currency`, `--locale`, `--timezone` | Pricing and opening-hours context |
| `--with-sample-menu` | Keep the demo menu as a starting point |
| `--git` | Run `git init` and make the first commit |
| `--yes` | Use defaults for anything not passed (no prompts) |

Then:

```bash
cd ../harbour-kitchen
npm install
npm run dev        # http://localhost:3000 and /admin
```

## Option 2: copy by hand

Copy the folder (or use **Use this template** on GitHub), delete `.git` and
`node_modules`, then edit `restaurant.config.ts`, replace the photos and write
the menu. This is the same result as Option 1, without the prompts.

## Content checklist

- [ ] `restaurant.config.ts`: name, tagline, description, phone, email, address,
      map link, hours, timezone, currency, locale
- [ ] `restaurant.config.ts`: hero title/intro, story title/body, story stats
- [ ] `restaurant.config.ts`: brand colour and dark section colours
- [ ] `restaurant.config.ts`: font pair
- [ ] `public/images/dishes/`: square, top-down dish photos
- [ ] `public/images/story/`: two portrait photos (or an empty `story` array)
- [ ] `restaurant.config.ts`: `images.story`, `images.og`, `logoUrl`
- [ ] Menu: add dishes in `/admin`, or fill in `lib/seed.ts`
- [ ] Allergens and dietary labels confirmed by the owner
- [ ] Test a pickup and a delivery order end to end
- [ ] Test on a phone

### Photos are referenced, not discovered

A file in `public/images/` does nothing on its own. A dish shows a photo only
when its `imageUrl` in `lib/seed.ts` names that file, and the logo only when
`restaurant.config.ts` sets `logoUrl`. Dropping the pictures into the folder
and pushing changes nothing visible; the commit that names them is the one
that matters, and it needs its own deploy.

## Going live

Each restaurant gets its own Supabase project and its own environment
variables on the host. Follow [SETUP.md](./SETUP.md) once per restaurant, and
never point two restaurants at the same project: the tables hold one
restaurant's settings, menu and orders.

`NEXT_PUBLIC_SITE_URL` is also per restaurant; it is used for metadata and
absolute links.

A project created before add-ons existed needs `0002_dish_extras.sql` run
against it; it only adds the `dishes.extras` column, defaulting to `[]`.

## Adding a font pair

`lib/fonts.ts` holds one entry per pair. To add a fourth:

1. Import the two fonts from `next/font/google` and declare them with
   `variable: "--font-display-face"` (headlines) and `variable: "--font-body"`
   (body text).
2. Add the pair to `FONT_PAIRS`.
3. Add its name to `FONT_PAIRS` in `lib/restaurant-config.ts` (the list the
   config and the scaffolder validate against).

## When one deployment should serve many restaurants

This template is deliberately one restaurant per site: simpler data model,
simpler security rules, and each owner gets their own dashboard. Serving many
restaurants from one deployment is a different product. It needs at minimum:

- a `restaurant_id` on every table and in every row-level-security policy,
- a way to resolve the restaurant from the hostname (or path),
- per-restaurant uploads, settings and admin accounts,
- cache keys that include the restaurant.

That is a larger change than theming; treat it as a separate project.
