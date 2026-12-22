import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { execFileSync } from "node:child_process"
import { afterAll, describe, expect, it } from "vitest"

const outDir = fs.mkdtempSync(path.join(os.tmpdir(), "restaurant-scaffold-"))

afterAll(() => {
  fs.rmSync(outDir, { recursive: true, force: true })
})

describe("new-restaurant script", () => {
  it("creates a clean site for a new restaurant", () => {
    execFileSync(
      process.execPath,
      [
        "scripts/new-restaurant.mjs",
        "--name",
        "Harbour Kitchen",
        "--out",
        outDir,
        "--accent",
        "#1f6f4a",
        "--dark",
        "#14342b",
        "--dark-ink",
        "#f4f8ef",
        "--tagline",
        "Seafood by the pier",
        "--city",
        "Galway",
        "--currency",
        "EUR",
        "--locale",
        "en-IE",
        "--timezone",
        "Europe/Dublin",
        "--yes",
      ],
      { cwd: process.cwd(), stdio: "pipe" },
    )

    const config = fs.readFileSync(path.join(outDir, "restaurant.config.ts"), "utf8")
    expect(config).toContain('name: "Harbour Kitchen"')
    expect(config).toContain('brandAccent: "#1f6f4a"')
    expect(config).toContain('currency: "EUR"')
    expect(config).not.toContain("Nuel")

    const seed = fs.readFileSync(path.join(outDir, "lib", "seed.ts"), "utf8")
    expect(seed).toContain("export const seedDishes: Dish[] = []")
    expect(seed).not.toContain("Nuel")

    const pkg = JSON.parse(fs.readFileSync(path.join(outDir, "package.json"), "utf8"))
    expect(pkg.name).toBe("harbour-kitchen")
    expect(fs.existsSync(path.join(outDir, "public", "images", "story"))).toBe(false)
  })
})
