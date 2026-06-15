import { readFileSync } from "node:fs"

const hslPattern = /^-?\d+(?:\.\d+)?\s+\d+(?:\.\d+)?%\s+\d+(?:\.\d+)?%(?:\s*\/\s*(?:0|1|0?\.\d+|\d+(?:\.\d+)?%))?$/
const hexPattern = /^#[0-9a-fA-F]{6}$/

const tokenNames = [
  "background",
  "foreground",
  "card",
  "card-foreground",
  "popover",
  "popover-foreground",
  "primary",
  "primary-foreground",
  "secondary",
  "secondary-foreground",
  "muted",
  "muted-foreground",
  "accent",
  "accent-foreground",
  "destructive",
  "destructive-foreground",
  "border",
  "input",
  "ring",
  "chart-1",
  "chart-2",
  "chart-3",
  "chart-4",
  "chart-5",
  "sidebar",
  "sidebar-foreground",
  "sidebar-primary",
  "sidebar-primary-foreground",
  "sidebar-accent",
  "sidebar-accent-foreground",
  "sidebar-border",
  "sidebar-ring"
]

const requiredCore = [
  "background",
  "foreground",
  "card",
  "card-foreground",
  "primary",
  "primary-foreground",
  "border",
  "input",
  "ring"
]

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"))
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
}

function parseHslLightness(value) {
  const parts = value.trim().split(/\s+/)
  return Number.parseFloat(parts[2])
}

function assertLightSurfaceHierarchy(tokens) {
  assert(tokens.background !== tokens.card, "light.background and light.card must create separate surface layers")
  assert(parseHslLightness(tokens.card) < 100, "light.card must avoid pure white")
  assert(parseHslLightness(tokens.border) <= 86, "light.border must be visible against light card surfaces")
  assert(tokens.input === tokens.border, "light.input should match light.border for consistent control outlines")
  assert(tokens["sidebar-border"] === tokens.border, "light.sidebar-border should match light.border")
}

function validateTokenSet(name, tokens) {
  assert(tokens && typeof tokens === "object" && !Array.isArray(tokens), `${name} tokens must be an object`)

  for (const tokenName of requiredCore) {
    assert(tokens[tokenName], `${name}.${tokenName} is required`)
  }

  for (const [tokenName, value] of Object.entries(tokens)) {
    assert(tokenNames.includes(tokenName), `${name}.${tokenName} is not a supported thisM/shadcn token`)
    assert(typeof value === "string" && hslPattern.test(value.trim()), `${name}.${tokenName} must be an HSL triplet`)
  }
}

const theme = readJson("thism-theme.json")
assert(theme.type === "thism-theme", "thism-theme.json type must be thism-theme")
assert(theme.version === 1, "thism-theme.json version must be 1")
assert(/^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])$/.test(theme.id), "theme id must be lowercase letters, numbers, and hyphens")
assert(theme.id !== "classic" && theme.id !== "ocean" && theme.id !== "graphite", "theme id must not use a built-in name")
assert(typeof theme.name === "string" && theme.name.length > 0 && theme.name.length <= 64, "theme name is required")
assert(typeof theme.accent === "string" && hexPattern.test(theme.accent), "theme accent must be #RRGGBB")
validateTokenSet("light", theme.tokens?.light)
validateTokenSet("dark", theme.tokens?.dark)
assertLightSurfaceHierarchy(theme.tokens.light)

const registry = readJson("registry-item.json")
assert(registry.$schema === "https://ui.shadcn.com/schema/registry-item.json", "registry schema is required")
assert(registry.type === "registry:theme", "registry item must be registry:theme")
assert(registry.cssVars?.light && registry.cssVars?.dark, "registry item must expose light and dark cssVars")

console.log("Theme package is valid.")
