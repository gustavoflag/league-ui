# league-ui

Shared React components for **grid-web** and **league-web**, documented in Storybook.

```bash
npm install
npm run dev            # Storybook on http://localhost:6006
npm test               # Vitest
npm run build          # dist/: index.js, index.d.ts, style.css
npm run hooks:install  # once per clone: run the tests before every commit
```

## What's in it

| Export | Notes |
|---|---|
| `Button` | Variants `default`, `save`, `danger`, `warning`, `info`, `success`, `muted`, `ghost`, `solid`. |
| `InputField`, `SelectField`, `SwitchField` | Optional `label`. `containerClassName` / `labelClassName` replace the defaults. |
| `Modal`, `ConfirmModal` | `ConfirmModal` takes `cancelLabel`; the default is Portuguese. |
| `Loading` | Full-screen overlay with a spinner (`role="status"`, name "Loading"). |
| `Controller`, `Platform`, `Size` | Driver icons, bundled in the library. Alt texts come in through `labels`. |
| `prepareImage` and its presets | Shrinks images in the browser before upload. |

## Using it in an app

Both apps install it from GitHub over HTTPS, pinned to a tag:

```json
"league-ui": "git+https://github.com/gustavoflag/league-ui.git#v0.1.0"
```

Use the full HTTPS URL rather than the `github:` shorthand. npm turns the shorthand into an SSH URL (`git@github.com:…`), which fails on any machine without a GitHub SSH key, Netlify included.

Import the stylesheet once in each entry point, **before the app's own CSS**:

```ts
import "league-ui/style.css";
import "./index.css";
```

### CSS order

The library's rules are single classes and sit in no cascade layer.

- **Tailwind's reset loses.** Both Tailwind resets (v3 in grid-web, v4 in league-web) only target elements like `button` and `input`, and a class outranks those.
- **App utilities win.** An app utility passed through `className` (for example `<Button className="w-full">`) has the same specificity as the library's class. Because the app's CSS loads after the library's, the utility wins.

If the import order is reversed, the library overrides those utilities.

Colours come from the apps' CSS variables (`--color-*`), with grid-web's values as fallbacks.

Fonts are not bundled: the controls use `TitilliumWeb-Regular` and `TitilliumWeb-Bold`, which the app declares. Without them the controls fall back to `sans-serif`.

### Text

The library has no i18n. Components take their text as props (`labels`, `cancelLabel`, `closeLabel`). grid-web wraps them and passes `t(...)`.

## Releasing

`dist/` is committed, but only by the release script. Netlify installs this repo as a git dependency without building it, so every tag must contain the built files.

```bash
npm run release -- 0.2.0     # tests, lint, type-check, build, commit dist/, tag v0.2.0
git push origin HEAD --tags
```

Then bump the tag in each app's `package.json` and run `npm install` there.

There is no `prepare` script, and no husky, on purpose. npm runs a git dependency's `prepare` script whenever an app installs it, which would install all of this repo's dev dependencies on every Netlify build.

## Trying unreleased changes in an app

Pack the library and install the tarball without saving it:

```bash
npm run build && npm pack --pack-destination /tmp
cd ../grid-web && npm install --no-save /tmp/league-ui-0.1.0.tgz
git checkout -- yarn.lock   # npm also rewrites yarn.lock; undo that
```

Use a tarball rather than `npm link`. A symlinked copy resolves `react` from this repo's own `node_modules`, which puts two copies of React in the page.
