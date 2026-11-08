# Next Level Web Development Notes

Next.js + Fumadocs site containing the recovered homepage, documentation and assets.

```sh
bun install --frozen-lockfile
bun run dev
```

Open http://localhost:3000. Documentation is at `/docs`.

```sh
bun run build
bun run start
```

Edit pages in `content/docs/`, navigation order in `meta.json`, and the homepage in `app/(home)/page.tsx`. Search, sidebar navigation, code tabs, copy buttons and theme switching are provided by Fumadocs. Uses the same Fumadocs Notebook layout as esyt-next, with self-hosted Inter fonts. Project promotion cards are omitted.

## Migration

Built from the official `create-fumadocs-app` Next.js/MDX starter. Migrated 370 documentation pages while retaining their URLs, titles, descriptions and content. The recovered homepage was converted to React and placed inside Fumadocs HomeLayout. Old captured framework markup, scripts and compiled CSS are not used.

The recovery inputs remain at `/home/esh/Documents/recovered/phl2-notes`. This is a new Fumadocs implementation around recovered content, not a recovered copy of the entire original repository. The notes Big O page uses its original cached MDX file. Former custom sandbox/code-execution APIs were not restored; code examples are displayed by Fumadocs. `migration-manifest.json` maps the migrated routes and files.

## Lesson writing

The documentation uses reader-focused explanations and worked examples. Follow [WRITING.md](./WRITING.md) when adding lessons. The prose revision preserves existing fenced code examples; it does not certify every example as correct or ready to deploy.
