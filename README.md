# thisM Shadcn Operations Theme

A complete shadcn/ui operations theme for thisM. The repository includes:

- `thism-theme.json` for thisM runtime import.
- `styles/shadcn-theme.css` for shadcn/ui projects using CSS variables.
- `styles/shadcn-v4.css` for Tailwind CSS v4 style projects.
- `registry-item.json` for shadcn registry-compatible distribution.
- `tokens/shadcn-theme.json` as a machine-readable token source.
- `preview/index.html` for a static local preview.

The visual direction follows the shadcn dashboard reference: black and white as
the dominant interface colors, restrained neutral surfaces, dense data cards,
subtle borders, and a first-class dark mode. Green is reserved for success
states only, not for the main brand/action color.

## Use With thisM

Open thisM:

```text
Settings -> Appearance -> GitHub theme repository
```

Enter the GitHub repository URL:

```text
https://github.com/<owner>/thism-shadcn-operations-theme
```

thisM will find `thism-theme.json` at the repository root. You can also publish
`dist/thism-shadcn-operations.thism-theme.json` as a GitHub release asset after
running:

```bash
npm run build
```

## Use With shadcn/ui

For a Tailwind CSS v3 shadcn/ui project, copy:

```text
styles/shadcn-theme.css
```

into your global stylesheet and keep your Tailwind colors mapped as:

```js
background: "hsl(var(--background))"
```

For a Tailwind CSS v4 shadcn/ui project, copy:

```text
styles/shadcn-v4.css
```

into your global stylesheet or import it from your existing CSS entry.

## Registry Item

`registry-item.json` describes the theme as a `registry:theme` item with CSS
variables for light and dark modes. It is intentionally dependency-light and
uses `lucide` as the icon library convention.

## Preview

Open this file in a browser:

```text
preview/index.html
```

The preview is static and does not call any thisM API. It exists only to inspect
the theme personality.

## Validate

```bash
npm run validate
```

This checks the thisM package contract, required shadcn token names, HSL token
shape, and registry metadata.
