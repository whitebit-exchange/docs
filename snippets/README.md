# Snippets — single-source authoring & import convention

`snippets/` holds content that more than one page reuses, so a fact has **one home**
(`ai/RULES.md §3.6` invariant 4; §3.2 source-of-truth). A page never restates a shared fact
inline — it imports the snippet and the snippet renders in place.

## Kinds of snippet

| Kind | Extension | Import form | Use as |
|------|-----------|-------------|--------|
| Prose snippet | `.mdx` (in `snippets/` or `snippets/text/`) | `import Name from '/snippets/name.mdx';` or `import Name from '/snippets/text/name.mdx';` (default import) | `<Name />` |
| Diagram snippet | `.mdx` (in `snippets/diagrams/`) | `import Name from '/snippets/diagrams/name.mdx';` (default import) | `<Name />` |
| Component snippet | `.jsx` | `import { Name } from '/snippets/name.jsx';` (named import) | `<Name />` |

Import paths are absolute from the repo root (`/snippets/...`). Place the `import` lines
directly under the page frontmatter, before the first content line. Prose and diagram snippets
have **no frontmatter**. A prose snippet starts with an MDX comment header; a diagram snippet
does not (rule 2).

## Authoring rules

1. **One home per fact.** Edit the value only in the snippet file. If two pages show the same
   fee-share sentence, both import the same snippet — neither restates it.
2. **Header comment.** Every prose snippet opens with a `{/* ... */}` comment naming: what the
   snippet is, its **owner**, the edit-here discipline, and the import line. Never use HTML
   comments (`<!-- -->`) — they are invalid MDX (`RULES §3.2`). **Exception:** a diagram
   snippet in `snippets/diagrams/` has no header comment and holds one mermaid fence only; its
   owner page and importing pages go in the diagram snippet registry below.
3. **Gated values stay skeletons.** A fact that needs SME / Compliance / Product / Marketing
   sign-off is written as `TODO: value gated on <owner>` with placeholder prose — never a
   guessed value. The value lands only when the owner confirms it (that is migration/authoring
   work, not standards work).
4. **Style rules still apply.** Snippet prose obeys `base.md` (no pronouns, active voice,
   sentence case) because it renders inside a page.

## Diagram snippets (`snippets/diagrams/`)

A diagram snippet holds one capability diagram that several pages show (`ai/RULES.md §3.6`,
"Shared capability diagrams").

- **One fence, nothing else.** The file is exactly one ```` ```mermaid ```` fence. Nothing goes
  outside it: no frontmatter, header comment, `import`, JSX tag, prop or `{variable}`. Mintlify
  inlines the snippet into each host page: a prop or variable compiles to an undefined name and
  blanks the whole host page while the page still returns HTTP 200. An MDX comment in any
  snippet, the header comment of a prose snippet included, reaches the host page's `.md` export
  as text; a diagram snippet carries none, so its export is the fence alone. Braces inside the
  fence are Mermaid text (decision nodes) and are allowed; `{props.`, `${` and `{/*` inside the
  fence are not.
  `node validate.mjs --mdx` checks this profile.
- **Lead-in on the host page.** The heading and the sentence above the diagram belong to the
  host page. When the diagram uses a neutral key label, that sentence names the signing key.
- **Home and use.** The flow's home is the page that owns it: the Products page where one
  exists, otherwise the platform or guide page the other pages link to. When the owner page
  shows the diagram, it imports the same snippet. A page shows a given diagram snippet at most
  once; other scenarios on that page point to it (`ai/style-guides/guide-pages.md` §5.5).
- **Labels.** Diagram labels follow `ai/style-guides/guide-pages.md` §5.5 and `base.md` 5.5.6:
  endpoint, event and object-level data names, never request-body field names.
- **An edit reaches every importing page.** `node validate.mjs --changed` adds every page that
  imports a changed snippet. Run `scripts/render-check.mjs --browser` on every importing page,
  and `scripts/check-md-export.mjs --base <preview-url>` for the `.md` export (commands in
  `CLAUDE.md`). A label below 9 px in a shared diagram always fails the browser check.
- **Registry.** Each diagram snippet has one row below, added or updated in the same commit as
  the snippet or the import.

### Diagram snippet registry

| Snippet | Flow | Owner page | Importing pages |
|---------|------|------------|-----------------|
| `sub-account-withdrawal.mdx` | Sub-account withdrawal approval | `products/sub-accounts/quickstart` | `products/sub-accounts/quickstart`, `guides/waas-integration` |
| `sub-account-offboarding.mdx` | Sub-account offboarding | `guides/waas-integration` | `guides/waas-integration`, `guides/yaas-integration` |

## Text snippets (`snippets/text/`)

A text snippet holds one fact in prose that several pages state word for word: a retry rule, a
default limit, a delivery property.

- **One paragraph, nothing else.** The file is the header comment (rule 2) and one paragraph.
  The host page places it as its own paragraph or as the body of a `<Note>`; the sentences before
  and after it stay on the host.
- **Header comment.** It names the fact, the owner page, the edit-here discipline and the import
  line, and lists the inline copies that cannot import a block snippet (a table cell, a
  "label — sentence" bullet, a `data/*.yaml` row), so an edit reaches those copies too. The header
  reaches the host page's `.md` export as text: no ticket, question, answer or decision numbers, no
  people or partner names, and no URLs in it.
  A text snippet registers through its header comment; it has no registry row.
- **No links, no endpoints.** Links and endpoint names stay in the host sentence next to the
  snippet, so the reverse-link check (`node validate.mjs --content`, "Used in these guides") still
  sees each guide's links.
- **Host voice.** Text snippets render inside guides and platform pages. They pass the
  primary-pronoun gate (`node validate.mjs --pronoun` covers `snippets/text/`) and use "the
  partner" or the imperative, never a primary pronoun (`ai/style-guides/base.md` §3.2.5).
- **An edit reaches every importing page.** `node validate.mjs --changed` adds every page that
  imports a changed text snippet.

## Region host lines

A host-line snippet lists the host of every region in the page source and in the `.md` export,
and the region switcher shows the reader's region, or Global when the script does not run. Place
each tag alone in its own block (a paragraph, list item, callout, tab, accordion or div), because
the tag renders empty after text, before text, in a table cell or inside a `span`.

| Snippet | Renders | Import line | Used by |
|---------|---------|-------------|---------|
| `region-host-rest.mdx` | The bold label "Base URL:" and one REST host per region | `import RegionHostRest from '/snippets/region-host-rest.mdx';` | Pages that show a REST base URL |
| `region-host-ws.mdx` | The bold label "WebSocket URL:" and one entry per region: the URL, or a "Not published" text where none exists | `import RegionHostWs from '/snippets/region-host-ws.mdx';` | Pages under `websocket/` that show the WebSocket URL |

## Region notes

A region note marks a page whose feature a region does not offer. Everyone sees a neutral note; a reader whose
selected region is listed sees a Warning instead, and the host line and the code samples of the page stay Global
(the stylesheet and the script of the region switcher do both, keyed on `data-region-unavailable`). One snippet per
feature holds the wording; edit it there. Import it with the other imports of the page and place the tag alone in
its own block, above the host-line tag. The page `regional-availability.mdx` lists what each region offers and is
the target of every note.

| Snippet | Warning for the EU region | Used by |
|---------|---------------------------|---------|
| `region-note-lending.mdx` | Crypto Lending is not available in the EU region. | Crypto Lending and Yield-as-a-Service pages, the Crypto Lending API operations |
| `region-note-margin-futures.mdx` | Margin and futures trading is not available in the EU region. | Margin and futures pages, the Collateral API operations, the margin and futures WebSocket pages |
| `region-note-mining.mdx` | Mining Pool is not available in the EU region. | Mining Pool pages and API operations |
| `region-note-credit-lines.mdx` | Credit Lines are not available in the EU region. | List Credit Lines |
| `region-note-oauth-api-keys.mdx` | The OAuth API-key endpoints are not available in the EU region. | The OAuth API-key operations and the Fast API Key guide |
| `region-note-ws-orders.mdx` | Placing, modifying and canceling orders over WebSocket is not available in the EU region. | The WebSocket order placement, cancel and modify pages |

`RegionalRestrictionNote.mdx` is separate: one neutral note for the order-create pages (the order types and flags depend on the region).

## Partner-program fact snippets (skeletons)

Created as part of the Partner IA Standards initiative. Bodies are placeholders; **no gated
value is filled** in this initiative.

| Snippet | Fact | Owner (value gated on) |
|---------|------|------------------------|
| `fee-share.mdx` | Program revenue-share % / tier bands | Product |
| `certifications.mdx` | Security certifications + audit bodies | Marketing (Compliance verifies) |
| `asset-counts.mdx` | Asset / trading-pair counts ("X+" format) | Marketing |
| `travel-rule-note.mdx` | Travel Rule note (links `/concepts/travel-rule`) | Compliance |
| `partner-eligibility.mdx` | KYC-reliance eligibility wording (**already exists**) | Compliance |
| `eu-onboarding.mdx` | EU onboarding sentence, placed wherever a page states the verification split | Compliance |

`partner-eligibility.mdx` predates this initiative and is referenced, not modified.

## Auto-generated snippets — never hand-edit

Two subdirectories are mechanically derived from source and must never be hand-edited
(`RULES §3.2`); changes are overwritten on the next generator run:

- `snippets/ws-data/` ← `asyncapi/**/*.yaml` via `node scripts/generate-ws-data.mjs`
- `snippets/concept-data/` ← `data/**/*.yaml` via `node scripts/generate-concept-data.mjs`

Fix the source YAML and regenerate; do not touch the generated files directly.
