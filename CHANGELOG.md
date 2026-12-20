# [6.0.0-beta.29](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.28...v6.0.0-beta.29) (2026-12-20)


### Bug Fixes

* Add .js extensions to relative imports so dist resolves under nodenext ([#298](https://github.com/untemps/svelte-palette/issues/298)) ([#310](https://github.com/untemps/svelte-palette/issues/310)) ([aeaa8e1](https://github.com/untemps/svelte-palette/commit/aeaa8e1610723b8bc9235bb55f245fcdedf4dd61))

# [6.0.0-beta.28](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.27...v6.0.0-beta.28) (2026-12-20)


### Bug Fixes

* Mount the deletion tooltip button outside the template content ([#309](https://github.com/untemps/svelte-palette/issues/309)) ([8ff75ea](https://github.com/untemps/svelte-palette/commit/8ff75ead3039e3516c7695f422be82855158d21d))

# [6.0.0-beta.27](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.26...v6.0.0-beta.27) (2026-09-29)


### Bug Fixes

* Keep the packaged Palette compiling on every Svelte release the peer range admits ([#288](https://github.com/untemps/svelte-palette/issues/288)) ([c45f787](https://github.com/untemps/svelte-palette/commit/c45f7874d800cdbe287418a877714a587487fa74))

# [6.0.0-beta.26](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.25...v6.0.0-beta.26) (2026-09-28)


### Bug Fixes

* Ignore a tool selection the palette does not offer ([#287](https://github.com/untemps/svelte-palette/issues/287)) ([71138ac](https://github.com/untemps/svelte-palette/commit/71138ac01798514735b6bf093466e1e924e3eca7))

# [6.0.0-beta.25](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.24...v6.0.0-beta.25) (2026-09-28)


### Bug Fixes

* Derive the flat compact strip from the full list and the live view params ([#286](https://github.com/untemps/svelte-palette/issues/286)) ([ae2324d](https://github.com/untemps/svelte-palette/commit/ae2324d7e285cd5e51c41200d074dba589bcc6b2))

# [6.0.0-beta.24](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.23...v6.0.0-beta.24) (2026-09-25)


### Bug Fixes

* Resolve a deletion against the rendered view params ([#282](https://github.com/untemps/svelte-palette/issues/282)) ([065d2e0](https://github.com/untemps/svelte-palette/commit/065d2e087ab0a61498321147f0fc1bd03fe59eb3))

# [6.0.0-beta.23](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.22...v6.0.0-beta.23) (2026-09-11)


### Bug Fixes

* Collapse the grouping when the palette is compact ([#281](https://github.com/untemps/svelte-palette/issues/281)) ([fd8fbce](https://github.com/untemps/svelte-palette/commit/fd8fbcef29b9d238253d5d021d792cc120aafb2f))


### BREAKING CHANGES

* A compact palette now ignores the grouping in what it renders. With a grouped `colors` list, `isCompact` renders one flat strip through `.palette__cells > ul.palette__listbox` instead of the group markup: `.palette__groups`, `.palette__groups__group`, the group names, the per-group `group` roles and the per-group `ul.palette__cells` grids are not rendered while compact, and the `slot` snippet receives `isCompact: true` with no `groupName`. The collapse is a rendering one: enlarging restores the grouped display, `bind:colors` is still written back as groups, and a deletion from the strip still reports the `groupIndex` and `groupName` of the group the slot resolves to. The strip adds no slot the grouped display does not have: `showTransparentSlot`, `beforeSlot` and `afterSlot` stay out of a grouped palette while it is compact, exactly as they already do while it is expanded.
* `compactColorIndices` becomes live on a grouped `colors` list, where it was neither read nor written before. It addresses the groups' colors flattened into one list, in group order, and every grouped deletion re-indexes it, from the compact strip as well as from the expanded groups: an index whose color the deletion removed is dropped, as is one already pointing past that flattened list, and the rest shift down. The palette writes only when the re-index actually changes the selection, and it writes a new array rather than mutating the one supplied, so a `bind:compactColorIndices` selection is rewritten by a grouped deletion where it previously stayed inert.
* `allowDuplicates` and `maxColors`, which apply per group in the grouped display, apply across the single flattened strip while the palette is compact: with `allowDuplicates` left at its `false` default, a color held by two groups renders one slot there where the expanded palette renders one per group, and `maxColors` caps the strip as a whole rather than each group.
* One deletion from a compact strip over grouped colors can now remove colors from several groups at once and still reports a single `ondelete`. With `allowDuplicates` off the strip deduplicates across the flattened list, so the slot standing for a color two groups hold drops every occurrence the compact selection holds, in whichever group it sits; the event fires once, carrying the deleted occurrence's `index` in its own full group together with that group's `groupIndex` and `groupName`, while the `colors` payload is written back with every affected group already filtered. A consumer that applies the deletion itself from `index` and `groupIndex` instead of taking `colors` wholesale drops the wrong entries. While the groups are displayed the scope is unchanged: a deletion stays inside the group it was made in.
* A grouped palette whose `compactColorIndices` selection resolves to at least one color now offers the compact tool, and with it the tools row a grouped palette previously carried only when a `settings` snippet supplied one. The tool is offered only once at least one entry of that selection resolves to a color, a rule that also withdraws it from a flat palette whose indices all fall out of range; the `isCompact` prop bypasses that gate, so a palette left with an empty selection while `isCompact` is set renders an empty strip, recoverable through the enlarge button once the source has resolved or rejected — while it is still pending the loader stands in place of the strip and only `isCompact` can lift the compact mode.
* The enlarge button now renders whenever a compact palette holds something to leave — a resolved list or an error — where it was gated on a resolved list alone. A palette compacted before its `colors` source rejected kept no way out, since the header, the footer and the tools row stay suppressed while compact and the error block was all that remained; that error state now carries the button beside the alert. This is not scoped to grouped palettes: a flat compact palette gains it too, so an error state that rendered the alert alone now renders a control with it. A palette that has never resolved is unchanged — the loader still carries no exit, and only the `isCompact` prop lifts it.
* The grouped-mode exclusion narrows instead of lifting. "When groups are used, compact mode and the color input are not available." becomes "When groups are used the color input is not available.": a grouped `colors` list now offers the compact toggle whenever an entry of `compactColorIndices` resolves to a color, and collapsing it renders one flat strip of the picked colors, while the color input stays out of a grouped palette whether the groups are displayed or the palette is compact.
* A compact grouped palette now renders the flat `.palette__listbox` grid in place of its groups, where it previously went on rendering `.palette__groups__group > ul.palette__cells`, so a consumer rule written on the group grid still styles the expanded palette but no longer reaches the compact strip and has to be repeated on `.palette__listbox`. The two grids are not owned the same way: the group grid sits inside `:where()` at zero specificity, so an ordinary rule replaces it, while the library declares the flat grid on `.palette__content > .palette__cells > .palette__listbox` and overrides it again under `.palette__content--compact`, so the repeated rule must outweigh those selectors — a bare `.palette__listbox` rule does not. The strip also brings a `div.palette__cells` wrapper a grouped palette never carried, so a rule written on bare `.palette__cells` rather than on the documented group selector now lands on that flex column too.

# [6.0.0-beta.22](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.21...v6.0.0-beta.22) (2026-09-10)


### Bug Fixes

* Preserve withheld colors and recount the columns when a slot is deleted ([#275](https://github.com/untemps/svelte-palette/issues/275)) ([79131dc](https://github.com/untemps/svelte-palette/commit/79131dc76cb47add4969fbaeac7dbd95585cc188))


### BREAKING CHANGES

* `ondelete` and `onadd` now address the resolved full list on the flat and grouped paths, where they addressed the rendered slots. `index` is the removed color's position in that full list — in its full group in grouped mode — and `colors`, like the `bind:colors` write-back, carries every entry the grid withholds through `maxColors`, `allowDuplicates` or compact mode. The compact path already behaved this way, so the three paths now agree. A handler that mirrored the deletion into its own state by index — `ondelete={({ index }) => mine.splice(index, 1)}` — removes a different entry as soon as any color is withheld, and one that persisted `colors` now stores the whole list rather than the visible slots: with 40 colors and the default `maxColors: 30`, the bound array kept 29 entries after a deletion and now keeps 39. Index into the full list, or match by value.
* In grouped mode `bind:colors` and the `ondelete` payload now carry the group list as it was supplied, with only its colors normalized, instead of the renderer's projection. Groups the grid skips and any extra keys they carry — an `id`, a slug, a token name — survive the write-back rather than being stripped, and `groupIndex` reports the group's position in that supplied list rather than among the rendered ones. A consumer that relied on the palette to prune colorless groups, or that compensated for the old rendered offset, must stop doing so. A supplied list mutated in place rather than reassigned is the exception: it drifts out of step with the
palette, and the resolved groups are handed back in rendered order, `groupIndex` following them.
* Deleting a slot from the expanded palette now re-indexes a bound `compactColorIndices`, which only a compact deletion used to touch, so the compact subset still points at the same colors once the palette is collapsed again. An index whose color the deletion removed is dropped, as is one the shortened list no longer reaches, and when that empties the subset the compact toggle unmounts with it. A consumer treating `compactColorIndices` as its own configuration — recomputed from a preset, persisted to storage — will see it rewritten by a gesture that never touched it before. Pass a stable reference or bind it; the palette writes only when the deletion actually moves an index.
* A compact deletion whose rendered subset has drifted from the full list now resolves the slot by value, fires `ondelete` and writes back, where it previously dropped the slot from the view and returned — no callback, no write-back, so the next resolution rebuilt the slot and the deletion undid itself. A handler that is not idempotent, appending to an audit log or POSTing a delete, now receives a call it never used to get.
* `numColumns` is floored to a whole number and held at a minimum of `1`, on every render rather than only after a deletion. `numColumns={2.5}` produced `repeat(2.5, …)`, which the browser discarded whole, falling the grid back to one implicit column; it now renders two. A palette passing a fractional or sub-one column count changes layout.

# [6.0.0-beta.21](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.20...v6.0.0-beta.21) (2026-08-27)


### Features

* Render grouped palettes on multiple rows with row-accurate vertical navigation ([#271](https://github.com/untemps/svelte-palette/issues/271)) ([759137d](https://github.com/untemps/svelte-palette/commit/759137d642b56bbf1e61c90de3903d888e7bc965))


### BREAKING CHANGES

* Each group's `ul.palette__cells` now carries a list reset (`margin`, `padding`,
`list-style`) declared at 0,2,1 specificity, so an ambient `ul { … }` rule from a CSS reset or a
framework cannot re-indent a group. The library shipped no rule on that element before, so a
consumer rule below 0,2,1 — a bare `:global(ul.palette__cells)`, or any rule in a global
stylesheet — silently loses those three properties where it used to win. Raise the selector above
the library's two classes: `.my-frame :global(ul.palette__cells)` inside a Svelte component
compiles to 0,3,1 and wins. Layout is not affected — the grid is declared inside `:where()` at
0,0,0 and stays overridable at any specificity.
* Each group's `ul.palette__cells` is now laid out as a grid of `numColumns`
tracks, mirroring the ungrouped listbox. Grouped palettes that shipped no CSS rendered as a bare
bulleted, indented list and now render as a grid, and a group holding more colors than
`numColumns` wraps onto further rows instead of running on one line. Consumers already styling
`ul.palette__cells` keep their own layout.
* In grouped palettes `↑` / `↓` no longer treat each group as a single logical row.
They follow the rendered rows instead: a group wider than `numColumns` is walked row by row, and
the step crosses into the adjacent group only from that group's top or bottom edge. Grouped
palettes whose groups all fit within `numColumns` are unaffected.
* In ungrouped palettes a vertical step into a partly filled last row now clamps to
that row's last slot instead of being refused. With six slots on four columns, `↓` from the third
slot did nothing and now moves to the sixth. `↑`, and any step into a full row, are unchanged.

# [6.0.0-beta.20](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.19...v6.0.0-beta.20) (2026-08-21)

# [6.0.0-beta.19](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.18...v6.0.0-beta.19) (2026-07-31)


### Features

* Support rgb/hsl/named colors and alpha ([#258](https://github.com/untemps/svelte-palette/issues/258)) ([57a84fd](https://github.com/untemps/svelte-palette/commit/57a84fd550db348703e25e9e7d2505ecd6000fea))


### BREAKING CHANGES

* The hex-prefixed public names are renamed to color-prefixed because the input now accepts any CSS color format, not hex only.

PaletteInput props:
- hexLabel      -> colorLabel
- hexErrorLabel -> colorErrorLabel

PaletteLabels keys (passed through the labels prop) and DEFAULT_LABELS:
- inputHex      -> inputColor
- inputHexError -> inputColorError
- submitHex     -> submitColor

# [6.0.0-beta.18](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.17...v6.0.0-beta.18) (2026-07-31)


### Features

* Surface color names on default slots ([#257](https://github.com/untemps/svelte-palette/issues/257)) ([645f2ea](https://github.com/untemps/svelte-palette/commit/645f2ea2ee2c5ab102891d31abdb7f8408ea8bb1))

# [6.0.0-beta.17](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.16...v6.0.0-beta.17) (2026-07-30)


### Features

* CSS custom property theming and dark mode ([#254](https://github.com/untemps/svelte-palette/issues/254)) ([2dab13e](https://github.com/untemps/svelte-palette/commit/2dab13e24e4a9e35b153900a5c99611f2a3321b0))


### BREAKING CHANGES

* Palette no longer sets box-sizing: border-box on the whole host document. Apps that were silently inheriting that reset from this library will revert to content-box on their own elements, which can shift layout. Add your own reset if you relied on it: *, *::before, *::after { box-sizing: border-box; }

# [6.0.0-beta.16](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.15...v6.0.0-beta.16) (2026-07-29)


### Features

* Centralize built-in text labels for i18n and customization ([#252](https://github.com/untemps/svelte-palette/issues/252)) ([ffa4dcb](https://github.com/untemps/svelte-palette/commit/ffa4dcb30e5e2d51595c72c553fe5a693f4eaf58))


### BREAKING CHANGES

* The `label` prop of `<Palette>` has been removed. The slot listbox accessible name is now driven solely by `labels.slots`. Replace `label="My colors"` with `labels={{ slots: 'My colors' }}`.

# [6.0.0-beta.15](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.14...v6.0.0-beta.15) (2026-07-29)


### Features

* Add an error state for async colors ([#250](https://github.com/untemps/svelte-palette/issues/250)) ([86265ba](https://github.com/untemps/svelte-palette/commit/86265ba188aa5369f86f237c73cfcdb9405925df))

# [6.0.0-beta.14](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.13...v6.0.0-beta.14) (2026-07-28)


### Bug Fixes

* Sanitize unsupported inputType values to text ([#247](https://github.com/untemps/svelte-palette/issues/247)) ([89749e9](https://github.com/untemps/svelte-palette/commit/89749e9af74f742310f36c64ea289550561be645))

# [6.0.0-beta.13](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.12...v6.0.0-beta.13) (2026-07-28)


### Bug Fixes

* Hide the color preview swatch from assistive tech ([#241](https://github.com/untemps/svelte-palette/issues/241)) ([cdae1f3](https://github.com/untemps/svelte-palette/commit/cdae1f3314d78bc96acaa0080e5fae1fc1ae12a2))

# [6.0.0-beta.12](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.11...v6.0.0-beta.12) (2026-07-27)


### Bug Fixes

* Announce loading state and honor reduced motion ([#238](https://github.com/untemps/svelte-palette/issues/238)) ([37ca4b6](https://github.com/untemps/svelte-palette/commit/37ca4b670b3e991c279ab9ce1050923e2369da21))

# [6.0.0-beta.11](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.10...v6.0.0-beta.11) (2026-07-27)


### Bug Fixes

* Fix usePortal stale closure that breaks the settings panel ([#234](https://github.com/untemps/svelte-palette/issues/234)) ([983e0f5](https://github.com/untemps/svelte-palette/commit/983e0f5e8089b7e327c7d5031603cf93fbb23a45))

# [6.0.0-beta.10](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.9...v6.0.0-beta.10) (2026-07-25)


### Bug Fixes

* Apply the component's own active class for isActive ([#232](https://github.com/untemps/svelte-palette/issues/232)) ([72d1de8](https://github.com/untemps/svelte-palette/commit/72d1de8d365a7011576fe0e1c645e7b3e9f8a2a9))

# [6.0.0-beta.9](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.8...v6.0.0-beta.9) (2026-07-25)


### Bug Fixes

* Unify keyboard focus outline across all focusable elements ([#231](https://github.com/untemps/svelte-palette/issues/231)) ([ac1b8ff](https://github.com/untemps/svelte-palette/commit/ac1b8ff9407d6aa7b882d8c94a7650ce9cf55485))

# [6.0.0-beta.8](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.7...v6.0.0-beta.8) (2026-07-25)


### Bug Fixes

* Accept 4-digit #RGBA shorthand in COLOR_REGEX ([#230](https://github.com/untemps/svelte-palette/issues/230)) ([56d6f84](https://github.com/untemps/svelte-palette/commit/56d6f84d5ff115459c9e1b250e70d6481f668abd)), closes [#RGBA](https://github.com/untemps/svelte-palette/issues/RGBA)

# [6.0.0-beta.7](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.6...v6.0.0-beta.7) (2026-07-25)


### Bug Fixes

* Discard superseded async colors resolutions ([#228](https://github.com/untemps/svelte-palette/issues/228)) ([27d72ce](https://github.com/untemps/svelte-palette/commit/27d72cebbbdfe07963122e3f34f4b029659876aa))

# [6.0.0-beta.6](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.5...v6.0.0-beta.6) (2026-07-24)


### Bug Fixes

* Scope drop deletion area to the owning palette ([#227](https://github.com/untemps/svelte-palette/issues/227)) ([b1d03b4](https://github.com/untemps/svelte-palette/commit/b1d03b4d841615d91615ec2e0feed7f85bd860fd))

# [6.0.0-beta.5](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.4...v6.0.0-beta.5) (2026-07-24)


### Bug Fixes

* Crash when showInput is used with color groups ([#226](https://github.com/untemps/svelte-palette/issues/226)) ([5cd0273](https://github.com/untemps/svelte-palette/commit/5cd0273fc93c8cdedfd06f14ed6955a277ef09ce))

# [6.0.0-beta.4](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.3...v6.0.0-beta.4) (2026-07-23)


### Bug Fixes

* Make the compact toggle and resolver inputs fully reactive ([#225](https://github.com/untemps/svelte-palette/issues/225)) ([ae05b27](https://github.com/untemps/svelte-palette/commit/ae05b27c8ee059aa817346e9c056ede26750c01b))

# [6.0.0-beta.3](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.2...v6.0.0-beta.3) (2026-07-22)


### Features

* Emit add/delete callbacks and bindable colors ([#220](https://github.com/untemps/svelte-palette/issues/220)) ([5da4405](https://github.com/untemps/svelte-palette/commit/5da4405e01c71e41f6126c1b9699bbd84f26f915))


### BREAKING CHANGES

* AddEventArgs renamed to InputAddEventArgs; AddEventArgs now names the palette-level onadd argument

# [6.0.0-beta.2](https://github.com/untemps/svelte-palette/compare/v6.0.0-beta.1...v6.0.0-beta.2) (2026-07-21)


### Features

* Announce the keyboard deletion shortcut via aria-keyshortcuts ([#222](https://github.com/untemps/svelte-palette/issues/222)) ([1124b33](https://github.com/untemps/svelte-palette/commit/1124b335973886bfa03e925c6eeb08c0a3fd7a16))

# [6.0.0-beta.1](https://github.com/untemps/svelte-palette/compare/v5.4.1...v6.0.0-beta.1) (2026-07-21)


### Features

* Add listbox semantics and keyboard navigation to the slot grid ([#219](https://github.com/untemps/svelte-palette/issues/219)) ([ef997c5](https://github.com/untemps/svelte-palette/commit/ef997c56f4be1ee1c91b06a8fbd4211d1f0f48d0))


### BREAKING CHANGES

* The slot grid is now an ARIA listbox with a roving tabindex, which changes the palette's DOM structure, roles and tab behaviour.
Migrate as follows:
- Root landmark removed. The palette root no longer carries `role="main"`. Style overrides written against `.palette[role="main"]` must migrate to `.palette[data-palette]`, and code selecting the root by its `main` role must use the `data-palette` / `__palette__` hook instead.
- Grid layout moved. The flat-mode swatch grid (columns and gaps) is now laid  out on `.palette__listbox` instead of `.palette__cells`, which becomes a flex  wrapper. Style overrides targeting the grid via `.palette__cells` must move to  `.palette__cells > .palette__listbox`.
- Single tab stop. The grid now exposes a single tab stop (roving tabindex) instead of one per slot. `Tab` moves onto the selected slot (or the first one) and then out of the grid; arrow keys move within it.
- Slot snippet contract. Consumers rendering custom `slot` / `transparentSlot` snippets must forward the provided `tabindex` (and, for screen-reader parity, `role="option"` and `aria-selected={selected}`) onto their own focusable element to join the arrow-key navigation. `beforeSlot` / `afterSlot` snippets now render outside the listbox and must be a plain element (e.g. a `<div>`, not an `<li>`).

## [5.4.1](https://github.com/untemps/svelte-palette/compare/v5.4.0...v5.4.1) (2026-07-18)


### Bug Fixes

* Prevent form submit buttons from reloading the page ([#216](https://github.com/untemps/svelte-palette/issues/216)) ([7ac3d93](https://github.com/untemps/svelte-palette/commit/7ac3d9351ec1f480a448b06cd67aeb988ff5605c))

# [5.4.0](https://github.com/untemps/svelte-palette/compare/v5.3.0...v5.4.0) (2026-07-18)


### Features

* Complete the TypeScript migration ([#214](https://github.com/untemps/svelte-palette/issues/214)) ([ce0dc78](https://github.com/untemps/svelte-palette/commit/ce0dc78d9aae2f5ff3e3f74c25a7c5e15b8f6bf4))

# [5.3.0](https://github.com/untemps/svelte-palette/compare/v5.2.1...v5.3.0) (2026-07-18)


### Features

* Add TypeScript support ([#212](https://github.com/untemps/svelte-palette/issues/212)) ([f3a3d30](https://github.com/untemps/svelte-palette/commit/f3a3d307cc2d10706413d5b27c32ea0725eab5a7))

## [5.2.1](https://github.com/untemps/svelte-palette/compare/v5.2.0...v5.2.1) (2026-07-15)


### Bug Fixes

* Restore npm publishing and modernize the build & dev toolchain ([#163](https://github.com/untemps/svelte-palette/issues/163)) ([543d9aa](https://github.com/untemps/svelte-palette/commit/543d9aa215c06deb675d8aa59d7a2a17212bd661))

# [5.2.0](https://github.com/untemps/svelte-palette/compare/v5.1.1...v5.2.0) (2026-03-26)

### Features

- Add color groups support ([#144](https://github.com/untemps/svelte-palette/issues/144)) ([6bb199d](https://github.com/untemps/svelte-palette/commit/6bb199dfd76eb3986fd77ed7bed14d8c4c0b6d2f))

## [5.1.1](https://github.com/untemps/svelte-palette/compare/v5.1.0...v5.1.1) (2026-03-26)

### Bug Fixes

- Restore drag placeholder visibility in drop deletion mode ([#145](https://github.com/untemps/svelte-palette/issues/145)) ([93fc18c](https://github.com/untemps/svelte-palette/commit/93fc18c86d98fedd294a975f3076e1759c57c119))

# [5.1.0](https://github.com/untemps/svelte-palette/compare/v5.0.1...v5.1.0) (2026-03-26)

### Features

- Add maxColumns prop to limit columns in auto-expanding mode ([#142](https://github.com/untemps/svelte-palette/issues/142)) ([efa4c1f](https://github.com/untemps/svelte-palette/commit/efa4c1fb933df4424afd10a59e097039bfc3a678))

## [5.0.1](https://github.com/untemps/svelte-palette/compare/v5.0.0...v5.0.1) (2026-03-26)

### Bug Fixes

- Normalize rgb/rgba output from EyeDropper API ([#141](https://github.com/untemps/svelte-palette/issues/141)) ([509bc38](https://github.com/untemps/svelte-palette/commit/509bc38655e141a9369593479b4112b2f1c05239))

# [5.0.0](https://github.com/untemps/svelte-palette/compare/v4.1.0...v5.0.0) (2026-03-16)

- feat!: Migrate to Svelte 5 ([e9551d6](https://github.com/untemps/svelte-palette/commit/e9551d60ad7d717be8dac94d4719adbe0914672c))

### Bug Fixes

- Remove registry-url from setup-node to allow npm OIDC auth ([9e3bcf0](https://github.com/untemps/svelte-palette/commit/9e3bcf0a25c54019985d3098095ddec9b9bf8960))

### Features

- Migrate to Svelte 5 ([#137](https://github.com/untemps/svelte-palette/issues/137)) ([a7fa0d6](https://github.com/untemps/svelte-palette/commit/a7fa0d62acec29f077b4e9102edc290f4bea354e))
- Migrate to Svelte 5 ([#140](https://github.com/untemps/svelte-palette/issues/140)) ([5496322](https://github.com/untemps/svelte-palette/commit/5496322934fb39f6f5ce113d04766bd6195d74f5))

### BREAKING CHANGES

- Custom events replaced by callback props (onselect, onadd,
  onerror, onclick). Named slots replaced by snippet props. PaletteEvent enum
  removed. peerDependencies updated to svelte ^5.0.0.

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>

# [5.0.0-beta.1](https://github.com/untemps/svelte-palette/compare/v4.1.0...v5.0.0-beta.1) (2026-03-16)

- feat!: Migrate to Svelte 5 ([e9551d6](https://github.com/untemps/svelte-palette/commit/e9551d60ad7d717be8dac94d4719adbe0914672c))

### Bug Fixes

- Remove registry-url from setup-node to allow npm OIDC auth ([9e3bcf0](https://github.com/untemps/svelte-palette/commit/9e3bcf0a25c54019985d3098095ddec9b9bf8960))

### Features

- Migrate to Svelte 5 ([#137](https://github.com/untemps/svelte-palette/issues/137)) ([a7fa0d6](https://github.com/untemps/svelte-palette/commit/a7fa0d62acec29f077b4e9102edc290f4bea354e))

### BREAKING CHANGES

- Custom events replaced by callback props (onselect, onadd,
  onerror, onclick). Named slots replaced by snippet props. PaletteEvent enum
  removed. peerDependencies updated to svelte ^5.0.0.

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>

# [4.1.0](https://github.com/untemps/svelte-palette/compare/v4.0.0...v4.1.0) (2024-02-29)

### Features

- Allow to name colors ([#95](https://github.com/untemps/svelte-palette/issues/95)) ([f707306](https://github.com/untemps/svelte-palette/commit/f7073066eeef159714cee86e5f4bbad301590d0f))

# [4.0.0](https://github.com/untemps/svelte-palette/compare/v3.0.1...v4.0.0) (2023-12-09)

### Features

- Refactor codebase and add cool new features ([9c40860](https://github.com/untemps/svelte-palette/commit/9c40860de2457d61bc58a135a3524e0c4734eb37))

### BREAKING CHANGES

-   - Change default layout
- Rename transparent slot
- Remove allowDeletion prop

# [4.0.0-beta.2](https://github.com/untemps/svelte-palette/compare/v4.0.0-beta.1...v4.0.0-beta.2) (2023-12-05)

### Bug Fixes

- Fix colors calculation with non-array input ([#83](https://github.com/untemps/svelte-palette/issues/83)) ([ed24a36](https://github.com/untemps/svelte-palette/commit/ed24a36f8e5c26088cdecc2b957dab168111d0db))

# [4.0.0-beta.1](https://github.com/untemps/svelte-palette/compare/v3.0.1...v4.0.0-beta.1) (2023-12-03)

### Features

- Refactor codebase and add cool new features ([#83](https://github.com/untemps/svelte-palette/issues/83)) ([2d9dcdc](https://github.com/untemps/svelte-palette/commit/2d9dcdc6ea815a487f816e5fd824bfd2313ac0bb))

### BREAKING CHANGES

-   - Chang default layout
- Rename transparent slot
- Remove allowDeletion prop

## [3.0.1](https://github.com/untemps/svelte-palette/compare/v3.0.0...v3.0.1) (2023-09-29)

# [3.0.0](https://github.com/untemps/svelte-palette/compare/v2.4.1...v3.0.0) (2023-09-27)

### chore

- Upgrade to Svelte 4 ([#75](https://github.com/untemps/svelte-palette/issues/75)) ([4fab7aa](https://github.com/untemps/svelte-palette/commit/4fab7aa5eec09ce1b7a783bcdc7759c4bd802c98))

### BREAKING CHANGES

- No more cjs build and Node 18+ upgrade

## [2.4.1](https://github.com/untemps/svelte-palette/compare/v2.4.0...v2.4.1) (2023-04-26)

### Bug Fixes

- Remove useless z-index ([#68](https://github.com/untemps/svelte-palette/issues/68)) ([4516172](https://github.com/untemps/svelte-palette/commit/451617225f239138eebe4acb242cf578effca961))

# [2.4.0](https://github.com/untemps/svelte-palette/compare/v2.3.1...v2.4.0) (2023-04-18)

### Features

- Add support for async colors prop ([#67](https://github.com/untemps/svelte-palette/issues/67)) ([6415080](https://github.com/untemps/svelte-palette/commit/64150800dadac4d251b8afa269d752ec22b3c24c))

## [2.3.1](https://github.com/untemps/svelte-palette/compare/v2.3.0...v2.3.1) (2023-03-19)

### Bug Fixes

- Fix SvelteKit support ([#65](https://github.com/untemps/svelte-palette/issues/65)) ([5c25993](https://github.com/untemps/svelte-palette/commit/5c259932f9c293a32a6ee2856b4da1e649aa4ee9))

# [2.3.0](https://github.com/untemps/svelte-palette/compare/v2.2.0...v2.3.0) (2023-03-17)

### Features

- Drill component values into slots ([#64](https://github.com/untemps/svelte-palette/issues/64)) ([de41cc6](https://github.com/untemps/svelte-palette/commit/de41cc6ce4d63c32ef58978c98a79b95fd0253dd))

# [2.2.0](https://github.com/untemps/svelte-palette/compare/v2.1.0...v2.2.0) (2023-03-13)

### Features

- Add transition prop ([#61](https://github.com/untemps/svelte-palette/issues/61)) ([345fdcc](https://github.com/untemps/svelte-palette/commit/345fdcce1486200cc5b3f550da47cb2b64738c11))

# [2.1.0](https://github.com/untemps/svelte-palette/compare/v2.0.0...v2.1.0) (2023-03-11)

### Features

- Add numColumns prop ([#60](https://github.com/untemps/svelte-palette/issues/60)) ([b2f6dd9](https://github.com/untemps/svelte-palette/commit/b2f6dd99c7bcf2af358a89dc76a2e2af9391aed4))

# [2.0.0](https://github.com/untemps/svelte-palette/compare/v1.9.2...v2.0.0) (2023-02-27)

### Features

- Add compact mode ([#59](https://github.com/untemps/svelte-palette/issues/59)) ([966c540](https://github.com/untemps/svelte-palette/commit/966c54026c109bdbf5f9a546425597231b9510f5))

### BREAKING CHANGES

- Some imports have been renamed

## [1.9.2](https://github.com/untemps/svelte-palette/compare/v1.9.1...v1.9.2) (2022-10-07)

## [1.9.1](https://github.com/untemps/svelte-palette/compare/v1.9.0...v1.9.1) (2022-10-05)

### Bug Fixes

- Fix distribution config and deletionMode update ([#47](https://github.com/untemps/svelte-palette/issues/47)) ([091f437](https://github.com/untemps/svelte-palette/commit/091f4376dd32d651b9e06f59261f3e41f8e63a6a))

## [1.9.1-beta.3](https://github.com/untemps/svelte-palette/compare/v1.9.1-beta.2...v1.9.1-beta.3) (2022-10-04)

### Bug Fixes

- Fix deletion mode update ([842c1b6](https://github.com/untemps/svelte-palette/commit/842c1b66f6bcc85c5732ae7aae4642b1fdaf3689))

## [1.9.1-beta.2](https://github.com/untemps/svelte-palette/compare/v1.9.1-beta.1...v1.9.1-beta.2) (2022-10-04)

## [1.9.1-beta.1](https://github.com/untemps/svelte-palette/compare/v1.9.0...v1.9.1-beta.1) (2022-10-04)

# [1.9.0](https://github.com/untemps/svelte-palette/compare/v1.8.2...v1.9.0) (2022-09-29)

### Features

- Add new deletionMode prop ([#46](https://github.com/untemps/svelte-palette/issues/46)) ([2bc0e3f](https://github.com/untemps/svelte-palette/commit/2bc0e3f263905766a550a5fd596e182023de8c7f))

## [1.8.2](https://github.com/untemps/svelte-palette/compare/v1.8.1...v1.8.2) (2022-06-06)

### Bug Fixes

- Prevent from multiple enter event subscriptions on slots ([#31](https://github.com/untemps/svelte-palette/issues/31)) ([429d7ad](https://github.com/untemps/svelte-palette/commit/429d7add9f9b52fa1c401a061a01a93aad0393ab))

## [1.8.1](https://github.com/untemps/svelte-palette/compare/v1.8.0...v1.8.1) (2022-06-05)

### Bug Fixes

- Remove duplicates on allowDuplicates update ([#29](https://github.com/untemps/svelte-palette/issues/29)) ([3fdad78](https://github.com/untemps/svelte-palette/commit/3fdad78e21da70cd92b97f1215ea97415bf532b1))

# [1.8.0](https://github.com/untemps/svelte-palette/compare/v1.7.0...v1.8.0) (2022-06-03)

### Features

- Add inputType prop ([#26](https://github.com/untemps/svelte-palette/issues/26)) ([d9d8179](https://github.com/untemps/svelte-palette/commit/d9d81790f4e131afc5886370268b2aa5790fe6a5))

# [1.7.0](https://github.com/untemps/svelte-palette/compare/v1.6.2...v1.7.0) (2022-05-28)

### Features

- Implement EyeDropper API ([#24](https://github.com/untemps/svelte-palette/issues/24)) ([34b4751](https://github.com/untemps/svelte-palette/commit/34b47518c779f28949d70d15ca473e4a2e9a7ce3))

## [1.6.2](https://github.com/untemps/svelte-palette/compare/v1.6.1...v1.6.2) (2022-02-11)

## [1.6.1](https://github.com/untemps/svelte-palette/compare/v1.6.0...v1.6.1) (2022-01-11)

### Bug Fixes

- Wait for tooltip content to exist or be added ([#19](https://github.com/untemps/svelte-palette/issues/19)) ([a56714a](https://github.com/untemps/svelte-palette/commit/a56714a3516d34688b4b2cc4a55116885f4b46b7))

# [1.6.0](https://github.com/untemps/svelte-palette/compare/v1.5.1...v1.6.0) (2022-01-04)

### Features

- Close tooltip after clicking content ([ec11fc0](https://github.com/untemps/svelte-palette/commit/ec11fc0d36b535f03ab98646aaeb903d782722f8))

## [1.5.1](https://github.com/untemps/svelte-palette/compare/v1.5.0...v1.5.1) (2021-12-19)

### Bug Fixes

- Fix color addition when maxColors is updated ([9bd324e](https://github.com/untemps/svelte-palette/commit/9bd324e8382c981c46f616e7042897ef91f5a9ab))

# [1.5.0](https://github.com/untemps/svelte-palette/compare/v1.4.3...v1.5.0) (2021-12-18)

### Bug Fixes

- Fix palette css ([b377ab4](https://github.com/untemps/svelte-palette/commit/b377ab4caaeaaf80f77f6b4ca5e4ad8333c46d37))

### Features

- Allow to pass custom element as deletion tooltip content ([f72cd49](https://github.com/untemps/svelte-palette/commit/f72cd490852440c4f56b2269e1d1045c8d5ad1ac))
- Allow to set a custom class to deletion tooltip root element ([04a21a2](https://github.com/untemps/svelte-palette/commit/04a21a2dc5bfbcf40f397a1aa13aa77afff2ffa7))
- Allow to trigger callbacks with custom params from deletion tooltip content elements ([a91b534](https://github.com/untemps/svelte-palette/commit/a91b53404e9a10b4a65cca8f1414109071e8bed5))

## [1.4.3](https://github.com/untemps/svelte-palette/compare/v1.4.2...v1.4.3) (2021-12-12)

### Bug Fixes

- Fix first-run tooltip display ([efb115e](https://github.com/untemps/svelte-palette/commit/efb115e1daa2bb10bf2e42145e990df849c3875d))

## [1.4.3](https://github.com/untemps/svelte-palette/compare/v1.4.2...v1.4.3) (2021-12-12)

### Bug Fixes

- Fix first-run tooltip display ([efb115e](https://github.com/untemps/svelte-palette/commit/efb115e1daa2bb10bf2e42145e990df849c3875d))

## [1.4.2](https://github.com/untemps/svelte-palette/compare/v1.4.1...v1.4.2) (2021-12-07)

## [1.4.1](https://github.com/untemps/svelte-palette/compare/v1.4.0...v1.4.1) (2021-12-06)

### Bug Fixes

- Remove tooltip template earlier to prevent it from flashing ([#12](https://github.com/untemps/svelte-palette/issues/12)) ([dff176a](https://github.com/untemps/svelte-palette/commit/dff176a0edd54b4cc91b1a6175b81cbd330b5e59))

# [1.4.0](https://github.com/untemps/svelte-palette/compare/v1.3.0...v1.4.0) (2021-12-06)

### Features

- Add slots for header and footer dividers ([#9](https://github.com/untemps/svelte-palette/issues/9)) ([04caea5](https://github.com/untemps/svelte-palette/commit/04caea57ff85ad6c806ece30382b04779be61f91))

# [1.3.0](https://github.com/untemps/svelte-palette/compare/v1.2.1...v1.3.0) (2021-12-06)

### Features

- Pass class down to root tag ([#10](https://github.com/untemps/svelte-palette/issues/10)) ([210ded2](https://github.com/untemps/svelte-palette/commit/210ded27e4e3724317753e746ac028eecc305544))

## [1.2.1](https://github.com/untemps/svelte-palette/compare/v1.2.0...v1.2.1) (2021-12-03)

### Bug Fixes

- Fix selected color management to preserve selection outside of slot focus ([#7](https://github.com/untemps/svelte-palette/issues/7)) ([68df37a](https://github.com/untemps/svelte-palette/commit/68df37af345d94f3a0e499da3ec6ae0aae681ed7))

# [1.2.0](https://github.com/untemps/svelte-palette/compare/v1.1.0...v1.2.0) (2021-12-03)

### Features

- Add a maxColors prop to limit the number of slots in the palette ([#6](https://github.com/untemps/svelte-palette/issues/6)) ([48671f8](https://github.com/untemps/svelte-palette/commit/48671f8e6e09c1d165964cfd09fe1ff374fa588b))

# [1.1.0](https://github.com/untemps/svelte-palette/compare/v1.0.1...v1.1.0) (2021-12-03)

### Features

- Allow to display a transparent slot at the end of the list ([#5](https://github.com/untemps/svelte-palette/issues/5)) ([90f3233](https://github.com/untemps/svelte-palette/commit/90f32336b828f0dd2933c2901ea4da3c7feb0698))

## [1.0.1](https://github.com/untemps/svelte-palette/compare/v1.0.0...v1.0.1) (2021-11-13)

### Bug Fixes

- Delete slots by index instead of color ([#2](https://github.com/untemps/svelte-palette/issues/2)) ([b03c263](https://github.com/untemps/svelte-palette/commit/b03c26374e32710c2df54376584915a16018fe29))

# 1.0.0 (2021-11-07)

### Features

- Add flag to allow deletion ([4c46206](https://github.com/untemps/svelte-palette/commit/4c46206b6a989fca59476ab6f056b55b50068aef))
- Add flag to allow duplicates ([47418dc](https://github.com/untemps/svelte-palette/commit/47418dc7feab30ad9cfd7df34dca7c87b99f1ceb))
- Add transition on slot appearance ([8beab34](https://github.com/untemps/svelte-palette/commit/8beab34ba5beea2b48d4bc1072e34eecfeb98cbc))
- Allow color deletion via a tooltip ([62e95dc](https://github.com/untemps/svelte-palette/commit/62e95dc84096fa1acbb009191e95591992be4af2))
- Change palette slot root component into button ([8d1dbb8](https://github.com/untemps/svelte-palette/commit/8d1dbb8ac621248c9162429a87ce236c725f0870))
- Expose Palette parts as slots ([5b32c5f](https://github.com/untemps/svelte-palette/commit/5b32c5fd384c05c45c81338b4bd4f3c92600ccac))
- Expose Palette selection event ([1a72764](https://github.com/untemps/svelte-palette/commit/1a727641389e6974146d8cf795cb0f26cdf32775))
- Improve palette input ([6d391f3](https://github.com/untemps/svelte-palette/commit/6d391f344e2f5bc5d58841142e6c6a1c9f0c0da6))
- Initial commit ([ab80562](https://github.com/untemps/svelte-palette/commit/ab80562e9e0170964490d2cee7fe459b83dacd3b))
