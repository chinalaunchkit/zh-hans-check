# zh-hans-check

Actively maintained — last updated December 2026.

A Simplified Chinese (zh-Hans) localisation linter for i18n locale files.
Catch Chinese translation bugs before your users do — missing keys,
placeholder mismatches that break formatting at runtime, Traditional
characters mixed into Simplified text, half-width punctuation, leftover
English, untranslated strings, HTML tag drift, and inconsistent translations.

Works with JSON locale files (i18next, vue-i18n, react-intl / FormatJS,
next-intl — nested or flat), YAML locale files (Rails / vue-i18n — nested,
with the locale root key stripped automatically), and plain text, one
string per line.
Zero dependencies, runs offline, CI-friendly exit codes.

## Quick start

```bash
npx --yes github:chinalaunchkit/zh-hans-check locales/en.json locales/zh-Hans.json
```

YAML works the same way:

```bash
npx --yes github:chinalaunchkit/zh-hans-check config/locales/en.yml config/locales/zh-CN.yml
```

Plain text also works, one string per line:

```bash
npx --yes github:chinalaunchkit/zh-hans-check locales/en.txt locales/zh-Hans.txt
```

Or scan a translation file on its own:

```bash
npx --yes github:chinalaunchkit/zh-hans-check locales/zh-Hans.txt
```

Prefer no install? Paste your strings into the free web checker:
**https://chinalaunchkit.com/checker.html**

## Example

```text
$ zh-hans-check examples/source.txt examples/zh-hans.txt
⚠ WARN    Line counts differ — 4 source vs 3 translation. Lines are compared in order.
✖ HIGH    Line 1: placeholder mismatch — source [%d {name}], translation [{user}]. This can break formatting at runtime.
⚠ MEDIUM  Line 1: Traditional Chinese character(s) in Simplified text: 歡
⚠ MEDIUM  Line 2: Traditional Chinese character(s) in Simplified text: 設
ℹ LOW     Line 3: half-width punctuation after Chinese text — use full-width ，。！？
✖ HIGH    Line 4: missing translation for "Delete account"

6 issue(s): 2 high · 2 medium · 1 low
```

Exit code is `1` when any high/medium issue is found, so it drops straight
into CI. Add `--json` for a machine-readable report, `--format markdown`
for a PR-comment-ready report, and `--allow=BrandName,ProductName` to
allowlist English brand names so they are not flagged as leftover English.
JSON mode also prints key coverage (translated / total).

## GitHub Actions

```yaml
name: zh-hans-check
on: [push, pull_request]
jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 20 }
      - run: npx --yes github:chinalaunchkit/zh-hans-check locales/en.json locales/zh-Hans.json
```

Plain text also works, one string per line:

```bash
npx --yes github:chinalaunchkit/zh-hans-check locales/en.txt locales/zh-Hans.txt
```

## What it checks

- **Missing / extra keys** (high / warning, JSON and YAML) — keys absent from the
  zh-Hans file, and orphan keys that no longer exist in the source.
- **Placeholder mismatch** (high) — `{name}`, `{{name}}`, `${name}`,
  `%{name}`, `%(name)s`, `$name`, `%d`, `%1$s`, `:name` must survive
  translation unchanged.
- **Missing translation** (high) — source string with an empty translation.
- **Untranslated** (medium) — translation identical to the English source.
- **HTML tag drift** (medium) — `<a>…</a>` and other markup lost or added.
- **Line-break / whitespace drift** (medium / low) — `\n` count and
  leading/trailing spaces differ from the source.
- **Traditional characters** (medium) — 2,842 Traditional-only characters
  flagged inside Simplified text （設置 → 设置）, derived from ICU/Unicode
  transliteration data (see `THIRD_PARTY_NOTICES.md`), minus characters that
  are also valid Simplified in some words （乾隆， 著名， 瞭望， 慰藉， 哪吒）.
- **English residue** (medium) — untranslated words left in the string.
- **Inconsistent translation** (medium) — same source, different translations.
- **Half-width punctuation** (low) — `,` `.` after Chinese text instead of
  `，。`.

## A tool can't hear how you sound

This checker catches mechanical bugs. It can't tell you that a grammatically
correct sentence sounds wrong, rude, or machine-translated to a native ear.

For that, ChinaLaunchKit offers a **$29 full-file report**: your whole string
file (up to 2,000 strings) checked, with a native Mandarin & Cantonese
speaker spot-reviewing the flagged lines, back within 2 business days.
→ https://chinalaunchkit.com/checker.html

## Development

```bash
npm test
node bin/zh-hans-check.js examples/en.json examples/zh-Hans.json
node bin/zh-hans-check.js examples/en.yml examples/zh-CN.yml
node bin/zh-hans-check.js examples/source.txt examples/zh-hans.txt
```

## Keywords

Simplified Chinese localisation / localization linter, zh-Hans, Chinese
translation checker, i18n QA, i18next, vue-i18n, react-intl, YAML, Rails i18n, missing keys,
placeholder mismatch, Traditional vs Simplified Chinese, 中文简体检查.

## License

MIT
