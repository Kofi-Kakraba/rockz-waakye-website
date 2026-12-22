#!/usr/bin/env node
/**
 * Creates a new restaurant website from this template.
 *
 *   npm run new-restaurant -- --name "Harbour Kitchen"
 *   npm run new-restaurant -- --name "Harbour Kitchen" --out ../harbour-kitchen --git
 *
 * The script copies the template (without node_modules and git history), writes
 * restaurant.config.ts from your answers, empties the sample menu and removes
 * the previous restaurant's photos. See docs/TEMPLATE.md for the full workflow.
 */

import { createInterface } from "node:readline/promises"
import { stdin, stdout, argv, exit } from "node:process"
import fs from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { execFileSync } from "node:child_process"

const TEMPLATE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const FONT_PAIRS = ["editorial", "classic", "modern"]
const HEX = /^#[0-9a-fA-F]{6}$/
const SKIP = new Set(["node_modules", ".git", ".next", ".turbo", ".vercel", "coverage", "out", "dist"])

const USAGE = `
Create a restaurant website from this template.

Usage:
  npm run new-restaurant -- --name "Harbour Kitchen" [options]

Options:
  --name <name>          Restaurant name (required)
  --slug <slug>          Folder name; defaults to a slug of the name
  --out <path>           Where to create it; defaults to ../<slug>
  --tagline <text>       Short line under the logo
  --accent <#rrggbb>     Brand colour for buttons and highlights
  --dark <#rrggbb>       Background of the dark story and footer sections
  --dark-ink <#rrggbb>   Text colour on those dark sections
  --fonts <pair>         editorial, classic or modern (default: editorial)
  --city <city>          City shown on the storefront
  --phone <number>       Contact phone
  --email <address>      Contact email
  --address <line>       Street address
  --currency <code>      3-letter currency code, e.g. GHS (default: GHS)
  --locale <locale>      e.g. en-GH (default: en-GH)
  --timezone <tz>        IANA timezone (default: this computer's)
  --with-sample-menu     Keep the demo menu instead of starting empty
  --git                  Run git init and make the first commit
  --yes                  Accept defaults without asking
  --help                 Show this message
`

function parseArgs(tokens) {
  const args = { flags: new Set() }
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i]
    if (!token.startsWith("--")) throw new Error(`Unexpected argument: ${token}`)
    const [rawKey, inline] = token.slice(2).split("=", 2)
    const key = rawKey.replace(/-([a-z])/g, (_, c) => c.toUpperCase())
    if (["withSampleMenu", "git", "yes", "help"].includes(key)) {
      args.flags.add(key)
      continue
    }
    const value = inline ?? tokens[++i]
    if (value === undefined || (inline === undefined && value.startsWith("--"))) {
      throw new Error(`Missing value for --${rawKey}`)
    }
    args[key] = value
  }
  return args
}

function slugify(name) {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
}

function assertHex(value, label) {
  if (!HEX.test(value)) throw new Error(`${label} must be a hex colour like #1f6f4a (got "${value}")`)
  return value
}

function assertTimezone(value) {
  try {
    new Intl.DateTimeFormat("en", { timeZone: value })
  } catch {
    throw new Error(`Unknown timezone "${value}" (try Europe/Dublin, Africa/Accra, America/New_York)`)
  }
  return value
}

function buildConfig(answers) {
  const {
    name,
    slug,
    tagline,
    accent,
    dark,
    darkInk,
    fonts,
    city,
    phone,
    email,
    address,
    currency,
    locale,
    timezone,
  } = answers

  const openDay = { closed: false, open: "11:00", close: "22:00" }
  const hours = {
    mon: { ...openDay },
    tue: { ...openDay },
    wed: { ...openDay },
    thu: { ...openDay },
    fri: { ...openDay },
    sat: { ...openDay },
    sun: { ...openDay },
  }

  return {
    slug,
    settings: {
      name,
      tagline,
      description: tagline,
      logoUrl: null,
      phone,
      email,
      addressLine: address,
      city,
      postcode: "",
      mapUrl: address ? `https://maps.google.com/?q=${encodeURIComponent(`${address}, ${city}`)}` : "",
      timezone,
      currency,
      locale,
      hours,
      orderingEnabled: true,
      pickupEnabled: true,
      deliveryEnabled: false,
      deliveryFeeCents: 0,
      deliveryMinimumCents: 0,
      prepMinutes: 20,
      deliveryNote: "",
      heroTitle: tagline || name,
      heroIntro: "",
      storyTitle: `About ${name}`,
      storyBody: "",
      instagramUrl: "",
      brandAccent: accent,
    },
    theme: { dark, darkInk },
    fonts,
    images: { story: [] },
    storyStats: [],
  }
}

function toTypeScript(value, indent = "") {
  const inner = `${indent}  `
  if (Array.isArray(value)) {
    if (!value.length) return "[]"
    return `[\n${value.map((item) => `${inner}${toTypeScript(item, inner)},`).join("\n")}\n${indent}]`
  }
  if (value && typeof value === "object") {
    const entries = Object.entries(value)
    if (!entries.length) return "{}"
    const lines = entries.map(([key, item]) => `${inner}${key}: ${toTypeScript(item, inner)},`)
    return `{\n${lines.join("\n")}\n${indent}}`
  }
  return JSON.stringify(value)
}

function renderConfig(config) {
  return `import type { RestaurantConfig } from "@/lib/restaurant-config"

/**
 * The restaurant this site belongs to. Edit this file for small changes, or
 * use the dashboard once Supabase is connected.
 */
export const restaurant: RestaurantConfig = ${toTypeScript(config)}
`
}

async function emptySampleMenu(seedPath) {
  const source = await fs.readFile(seedPath, "utf8")
  const start = source.indexOf("export const seedCategories")
  const end = source.indexOf("export const seedStorefront")
  if (start === -1 || end === -1) throw new Error("Could not find the sample menu in lib/seed.ts")

  const header = `/**
 * Demo Mode content. It is also what "Import sample menu" copies into Supabase
 * the first time a production database is connected.
 *
 * The menu starts empty: add dishes in the dashboard, or fill in
 * seedCategories and seedDishes here.
 * Prices are in the smallest currency unit: 6500 = 65.00.
 */
`
  const body = `export const seedCategories: Category[] = []

export const seedDishes: Dish[] = []

`
  const withoutOldHeader = source.slice(0, start).replace(/\n\/\*\*[\s\S]*?\*\/\n\n/, `\n${header}`)
  await fs.writeFile(seedPath, withoutOldHeader + body + source.slice(end), "utf8")
}

async function removeDirectory(target) {
  await fs.rm(target, { recursive: true, force: true })
}

async function main() {
  const args = parseArgs(argv.slice(2))
  if (args.flags.has("help")) {
    console.log(USAGE)
    return
  }

  const interactive = stdin.isTTY && !args.flags.has("yes")
  const rl = interactive ? createInterface({ input: stdin, output: stdout }) : null
  const ask = async (question, fallback) => {
    if (!rl) return fallback
    const answer = (await rl.question(`${question}${fallback ? ` [${fallback}]` : ""}: `)).trim()
    return answer || fallback
  }

  try {
    const name = args.name ?? (await ask("Restaurant name", ""))
    if (!name) throw new Error('A restaurant name is required: --name "Harbour Kitchen"')

    const slug = args.slug ?? slugify(name)
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`"${slug}" is not a valid slug`)

    const outDir = path.resolve(args.out ?? path.join(TEMPLATE_ROOT, "..", slug))
    if (outDir === TEMPLATE_ROOT || outDir.startsWith(`${TEMPLATE_ROOT}${path.sep}`)) {
      throw new Error("Choose a folder outside the template; refusing to overwrite the template")
    }

    const accent = assertHex(args.accent ?? (await ask("Brand colour", "#1f6f4a")), "Brand colour")
    const dark = assertHex(args.dark ?? (await ask("Dark section colour", "#14342b")), "Dark section colour")
    const darkInk = assertHex(args.darkInk ?? (await ask("Text on dark sections", "#f4f8ef")), "Dark text colour")
    const fonts = args.fonts ?? (await ask(`Font pair (${FONT_PAIRS.join(", ")})`, "editorial"))
    if (!FONT_PAIRS.includes(fonts)) throw new Error(`Font pair must be one of: ${FONT_PAIRS.join(", ")}`)

    const tagline = args.tagline ?? (await ask("Tagline", ""))
    const city = args.city ?? (await ask("City", ""))
    const address = args.address ?? (await ask("Street address", ""))
    const phone = args.phone ?? (await ask("Phone", ""))
    const email = args.email ?? (await ask("Email", ""))
    const currency = (args.currency ?? (await ask("Currency code", "GHS"))).toUpperCase()
    if (!/^[A-Z]{3}$/.test(currency)) throw new Error("Currency must be a 3-letter code such as GHS or EUR")
    const locale = args.locale ?? (await ask("Locale", "en-GH"))
    const timezone = assertTimezone(
      args.timezone ?? (await ask("Timezone", Intl.DateTimeFormat().resolvedOptions().timeZone)),
    )

    if (!rl) console.log(`Creating ${name} in ${outDir}`)

    const existing = await fs.readdir(outDir).catch(() => null)
    if (existing?.length) throw new Error(`${outDir} already exists and is not empty`)

    await fs.cp(TEMPLATE_ROOT, outDir, {
      recursive: true,
      filter: (src) => {
        const relative = path.relative(TEMPLATE_ROOT, src)
        if (!relative) return true
        const [first] = relative.split(path.sep)
        if (SKIP.has(first)) return false
        if (first.startsWith(".env")) return false
        return path.basename(src) !== ".DS_Store"
      },
    })

    const config = buildConfig({
      name,
      slug,
      tagline,
      accent,
      dark,
      darkInk,
      fonts,
      city,
      phone,
      email,
      address,
      currency,
      locale,
      timezone,
    })
    await fs.writeFile(path.join(outDir, "restaurant.config.ts"), renderConfig(config), "utf8")

    if (!args.flags.has("withSampleMenu")) {
      await emptySampleMenu(path.join(outDir, "lib", "seed.ts"))
      await removeDirectory(path.join(outDir, "public", "images", "dishes"))
      await removeDirectory(path.join(outDir, "public", "images", "story"))
    }

    const packagePath = path.join(outDir, "package.json")
    const pkg = JSON.parse(await fs.readFile(packagePath, "utf8"))
    pkg.name = slug
    await fs.writeFile(packagePath, `${JSON.stringify(pkg, null, 2)}\n`, "utf8")

    const lockPath = path.join(outDir, "package-lock.json")
    const lock = await fs.readFile(lockPath, "utf8").catch(() => null)
    if (lock) {
      const parsed = JSON.parse(lock)
      parsed.name = slug
      if (parsed.packages?.[""]) parsed.packages[""].name = slug
      await fs.writeFile(lockPath, `${JSON.stringify(parsed, null, 2)}\n`, "utf8")
    }

    if (args.flags.has("git")) {
      execFileSync("git", ["init", "-q"], { cwd: outDir })
      execFileSync("git", ["add", "-A"], { cwd: outDir })
      execFileSync("git", ["commit", "-qm", `Start ${name} from the restaurant template`], { cwd: outDir })
    }

    console.log(`
${name} is ready in ${outDir}

Next steps:
  1. cd ${outDir}
  2. npm install
  3. Add photos to public/images/dishes and public/images/story, then point
     restaurant.config.ts (logo, story photos, social preview) at them.
  4. Write the menu in the dashboard, or in lib/seed.ts.
  5. npm run dev  ->  http://localhost:3000 and /admin
  6. Follow docs/SETUP.md when you are ready for real orders (Supabase).
`)
  } finally {
    rl?.close()
  }
}

main().catch((error) => {
  console.error(`\n${error.message}\n`)
  console.error(USAGE)
  exit(1)
})
