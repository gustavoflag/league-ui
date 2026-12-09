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

Both apps install the GitHub tarball of a release tag:

```json
"league-ui": "https://github.com/gustavoflag/league-ui/archive/refs/tags/v0.1.0.tar.gz"
```

Use the tarball, not a git URL. npm records any GitHub git dependency (`github:…` or `git+https://…`) in the lockfile as `git+ssh://git@github.com/…`. That URL fails on any machine without a GitHub SSH key, Netlify included. The tarball is plain HTTPS in both `package-lock.json` and `yarn.lock`, and installing it needs no git at all.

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

`dist/` is committed, but only by the release script. The apps install the tag's tarball without building it, so every tag must contain the built files.

```bash
npm run release -- 0.2.0     # tests, lint, type-check, build, commit dist/, tag v0.2.0
git push origin HEAD --tags
```

Then change the tag in each app's `package.json` URL and run `npm install` there (`--legacy-peer-deps` in grid-web).

There is no `prepare` script, and no husky, on purpose. If an app ever installs this repo from a git URL, npm would run `prepare` and install all of this repo's dev dependencies on every build.

## Trying unreleased changes in an app

Pack the library and install the tarball without saving it:

```bash
npm run build && npm pack --pack-destination /tmp
cd ../grid-web && npm install --no-save /tmp/league-ui-0.1.0.tgz
git checkout -- yarn.lock   # npm also rewrites yarn.lock; undo that
```

Use a tarball rather than `npm link`. A symlinked copy resolves `react` from this repo's own `node_modules`, which puts two copies of React in the page.
