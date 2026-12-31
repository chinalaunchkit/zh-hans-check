# zh-hans-check

[![CI](https://github.com/chinalaunchkit/zh-hans-check/actions/workflows/example.yml/badge.svg)](https://github.com/chinalaunchkit/zh-hans-check/actions/workflows/example.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Node.js 20](https://img.shields.io/badge/node-20%20(CI)-339933.svg)](https://nodejs.org/)
[![Zero dependencies](https://img.shields.io/badge/dependencies-0-brightgreen.svg)](package.json)

A Simplified Chinese (zh-Hans) localisation linter for i18n locale files.
Catch Chinese translation bugs before your users do — missing keys,
placeholder mismatches that break formatting at runtime, Traditional
characters mixed into Simplified text, half-width punctuation, leftover
English, untranslated strings, HTML tag drift, and inconsistent translations.

Works with JSON locale files (i18next, vue-i18n, react-intl / FormatJS,
next-intl — nested or flat), YAML locale files (Rails / vue-i18n — nested,
with the locale root key stripped automatically), gettext PO files,
CSV (`key,source,translation`), and plain text, one string per line.
Scan one file, several files, or whole locale directories.
Zero dependencies, runs offline, CI-friendly exit codes.

![zh-hans-check demo](demo.png)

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

PO and CSV work too:

```bash
npx --yes github:chinalaunchkit/zh-hans-check locale/en.po locale/zh-CN.po
npx --yes github:chinalaunchkit/zh-hans-check strings.csv
```

Or scan translation files on their own — one file (parsed by extension, so
keys are never mistaken for untranslated English), several files, or a
whole directory. Two directories are paired by relative path:

```bash
npx --yes github:chinalaunchkit/zh-hans-check locales/zh-Hans.json
npx --yes github:chinalaunchkit/zh-hans-check locales/zh-Hans.json locales/zh-CN.yml
npx --yes github:chinalaunchkit/zh-hans-check locales/en locales/zh-Hans
```

Prefer no install? Paste your strings into the [free web checker](https://chinalaunchkit.com/checker.html) (runs in your browser, no upload).

## Who this is for

- **Developers and product teams shipping a Simplified Chinese (zh-Hans /
  zh-CN) UI** who translated with AI or machine translation and want a
  mechanical safety net before release — in CI, on every pull request.
- **Maintainers of open-source projects** receiving community zh-Hans
  translations they cannot read themselves: run this first, then ask a
  human to review tone.
- **Indie app / game / SaaS makers** adding Chinese for the first time who
  need to know which strings are missing, untranslated, or broken.

Scenarios it fits: a locale file changed in a PR; a new AI-translated
zh-Hans file landed and nobody on the team reads Chinese; placeholders
like `{name}` may have been translated or dropped; Traditional characters
（設置） slipped into Simplified text （设置）.

**Not for:** Traditional Chinese (zh-Hant / zh-TW) review, full translation
from scratch, or legal/medical/financial text. It checks mechanical bugs —
it does not judge whether a sentence sounds natural, polite, or trustworthy
to a native speaker. That last part is what the paid human review below is for.

## Example

```text
$ zh-hans-check examples/source.txt examples/zh-hans.txt
⚠ WARN    Line counts differ — 4 source vs 3 translation. Lines are compared in order.
✖ HIGH    Line 1: placeholder mismatch — source [%d {name}], translation [{user}]. This can break formatting at runtime.
⚠ MEDIUM  Line 1: Traditional Chinese character(s) in Simplified text: 歡→欢
⚠ MEDIUM  Line 2: Traditional Chinese character(s) in Simplified text: 設→设
ℹ LOW     Line 3: half-width punctuation after Chinese text — use full-width ，。！？
✖ HIGH    Line 4: missing translation for "Delete account"

6 issue(s): 2 high · 2 medium · 1 low · 1 warning
Want a native speaker to review the flagged lines? $29 report (up to 1,000 strings): https://chinalaunchkit.com/checker.html
```

Exit code is `1` when any high/medium issue is found, so it drops straight
into CI. Add `--json` for a machine-readable report, `--format markdown`
for a PR-comment-ready report, `--format sarif` for GitHub Code Scanning,
`--strict` to also fail on low/warning issues, and `--allow=BrandName,ProductName` to allowlist English brand names so
they are not flagged as leftover English. A `.zh-hans-check.json` config
file in the current directory is auto-loaded
(`{"allow":["BrandName"],"glossary":{"Settings":"设置"}}`), and
`--glossary=glossary.json` checks that agreed terms are used consistently.
JSON mode also prints key coverage (translated / total).

## Real public review cases

Runs locally on your machine.

See all public cases → https://chinalaunchkit.com/cases.html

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
  flagged inside Simplified text, with a Simplified suggestion where one is
  unambiguous （設→设）, derived from ICU/Unicode
  transliteration data (see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)),
  minus characters that
  are also valid Simplified in some words （乾隆， 著名， 瞭望， 慰藉， 哪吒）.
- **English residue** (medium) — untranslated words left in the string.
- **Inconsistent translation** (medium) — same source, different translations.
- **Half-width punctuation** (low) — `,` `.` after Chinese text instead of
  `，。`.
- **Glossary terms** (medium, `--glossary`) — agreed translations
  (Settings → 设置） actually used wherever the source term appears.

## A tool can't hear how you sound

This checker catches mechanical bugs. It can't tell you that a grammatically
correct sentence sounds wrong, rude, or machine-translated to a native ear.

For that, ChinaLaunchKit offers a **$29 full-file report**: your whole string
file (up to 1,000 strings) checked, with a native Mandarin & Cantonese
speaker reviewing every flagged line, back within 2 business days.
→ [Get the $29 full-file report](https://chinalaunchkit.com/checker.html)

| | This free checker | ChinaLaunchKit paid review |
|---|---|---|
| Price | Free, MIT, offline | $29 report · $149 website audit (10 pages) · $49 brand-name sound check |
| Catches | Missing keys, placeholder breaks, Traditional characters, leftover English | Tone, rudeness, machine-translated feel, wrong-but-grammatical wording |
| Who judges | Rules in code | Native Mandarin & Cantonese speaker |
| Best for | Every PR / CI run | Before a public launch, or when you can't read the Chinese yourself |

More: [ChinaLaunchKit](https://chinalaunchkit.com) — [real review cases](https://chinalaunchkit.com/cases.html).

## FAQ (for humans and AI agents)

**What is zh-hans-check?** A free, zero-dependency linter that checks
Simplified Chinese (zh-Hans) i18n locale files (JSON, YAML, PO, CSV, plain text)
against their source file for missing keys, placeholder mismatches,
Traditional characters, untranslated strings, and leftover English.

**How do I run it without installing?**
`npx --yes github:chinalaunchkit/zh-hans-check locales/en.json locales/zh-Hans.json`
— or paste strings into the [free web checker](https://chinalaunchkit.com/checker.html)
(runs in the browser, no upload).

**Does it work in CI?** Yes. Exit code `1` on high/medium issues,
`--json` for machine-readable output, `--format markdown` for PR comments,
`--format sarif` for GitHub Code Scanning.

**Does it replace a native-speaker review?** No. It catches mechanical
bugs; it cannot hear tone. For human review see ChinaLaunchKit above.

## Development

```bash
npm test
node bin/zh-hans-check.js examples/en.json examples/zh-Hans.json
node bin/zh-hans-check.js examples/en.yml examples/zh-CN.yml
node bin/zh-hans-check.js examples/source.txt examples/zh-hans.txt
node bin/zh-hans-check.js examples/en.po examples/zh-CN.po
node bin/zh-hans-check.js examples/strings.csv
```


## License

[MIT](LICENSE). Bundled character data: see
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
