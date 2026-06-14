import { copyFileSync, mkdirSync, writeFileSync } from "node:fs"
import { execFileSync } from "node:child_process"

mkdirSync("dist", { recursive: true })
copyFileSync("thism-theme.json", "dist/thism-shadcn-operations.thism-theme.json")
copyFileSync("registry-item.json", "dist/registry-item.json")

const manifest = {
  files: [
    "dist/thism-shadcn-operations.thism-theme.json",
    "dist/registry-item.json"
  ],
  generated_at: new Date().toISOString()
}

writeFileSync("dist/manifest.json", `${JSON.stringify(manifest, null, 2)}\n`)

try {
  execFileSync("zip", ["-j", "dist/thism-shadcn-operations-theme.zip", "dist/thism-shadcn-operations.thism-theme.json", "dist/registry-item.json"], {
    stdio: "inherit"
  })
} catch {
  console.warn("zip is not available; JSON release files were still generated.")
}

console.log("Release files written to dist/.")

