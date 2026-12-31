# NOESE KMS

**A free knowledge management system for teachers of every subject, built on [Obsidian](https://obsidian.md/).**

[![Latest release](https://img.shields.io/github/v/release/emnik/noese-releases?label=latest%20release)](https://github.com/emnik/noese-releases/releases/latest)
[![Licence: PolyForm Shield 1.0.0](https://img.shields.io/badge/licence-PolyForm%20Shield%201.0.0-blue)](https://polyformproject.org/licenses/shield/1.0.0)
[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-support%20NOESE-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/noese)

[Website](https://emnik.github.io/noese-releases/) · [Download](https://github.com/emnik/noese-releases/releases/latest) · [Documentation](https://emnik.github.io/noese-releases/docs/) · [Support NOESE](https://buymeacoffee.com/noese)

![The NOESE Welcome page in Obsidian, with the Dashboard in the sidebar](docs/assets/en/home-welcome.jpg)

NOESE is a ready-made Obsidian vault for primary and secondary teachers. You write each exercise once, with its solution, find it again in seconds, and reuse it in as many worksheets and exams as you like.

- **15 kinds of material**, with ready templates: exercises, theory notes, worksheets, exams, teaching cards, lesson plans, flashcards, quizzes, concept maps and more.
- **Search and baskets**: filter by grade, unit, difficulty and tags, collect the exercises you want, and turn them into a worksheet or exam with its solutions.
- **Export** to PDF, Word, PowerPoint and EPUB.
- **Inclusive material** for students with learning difficulties.
- **Optional AI assistant**: works with Claude, ChatGPT or Gemini through your own subscription. Everything else works without AI.
- **Your files stay yours**: plain Markdown on your own computer, with no NOESE account or subscription.

NOESE does not come with ready-made teaching material. You get the structure, the templates and the tools, and fill them with your own work.

## Install

You need a computer with Windows, macOS or Linux, and the free [Obsidian](https://obsidian.md/download) app.

1. Download `NOESE-<version>-<date>.zip` from the [latest release](https://github.com/emnik/noese-releases/releases/latest).
2. Unzip it into a new, empty folder.
3. In Obsidian, choose **Open folder as vault** and select that folder.
4. Press **Trust author and enable plugins**. NOESE does not start without this.
5. Follow the **Start here** page, which opens by itself.

The [installation guide](https://emnik.github.io/noese-releases/docs/2-2.html) explains each step in detail. The vault also opens on phones and tablets, with fewer tools.

**Languages:** NOESE starts in English. Greek is also fully supported, and Spanish, French and German are in beta.

## Documentation

The **[NOESE documentation](https://emnik.github.io/noese-releases/docs/)** is a searchable user guide, also available in [Greek](https://emnik.github.io/noese-releases/el/docs/). Good places to start:

- **New to Obsidian:** [What Obsidian and the vault are](https://emnik.github.io/noese-releases/docs/1-1.html)
- **Everyday work:** [Items and solutions](https://emnik.github.io/noese-releases/docs/3-1.html), [Searching your material](https://emnik.github.io/noese-releases/docs/3-3.html), [Worksheets](https://emnik.github.io/noese-releases/docs/3-4.html), [Exams and tests](https://emnik.github.io/noese-releases/docs/3-5.html)
- **Printing and sharing:** [Printing and exporting](https://emnik.github.io/noese-releases/docs/3-13.html)
- **Keeping your material safe:** [Backups and version history](https://emnik.github.io/noese-releases/docs/4-1.html)
- **AI assistant:** [What the AI assistant is](https://emnik.github.io/noese-releases/docs/6-1.html)

## Update

> [!WARNING]
> Do not unzip a new version over an existing vault.

Update from inside Obsidian: **Settings → NOESE KMS → Update and backup → Update now**. NOESE checks the signature of the download before installing it, offers a full backup first, and leaves your teaching material as it is.

To update without the online check, download the zip and choose it with **Apply update…** on the same page. See [Updating NOESE](https://emnik.github.io/noese-releases/docs/4-2.html).

## What this repository contains

This repository holds the release packages and the website (`docs/`). It does not contain the source code.

Each [release](https://github.com/emnik/noese-releases/releases) has its release notes and two files:

| File | Purpose |
| --- | --- |
| `NOESE-<version>-<date>.zip` | The package, for both new installations and updates |
| `latest.json` | The size, SHA-256 hash and Ed25519 signature of the zip, read by the updater |

There are two update channels: **Stable** (tags `v<version>`, recommended) and **Test** (tag `test`, trial builds that are replaced each time).

## Help and feedback

Start with the [frequently asked questions](https://emnik.github.io/noese-releases/docs/7-2.html) and the [known issues](https://emnik.github.io/noese-releases/docs/7-1.html). To report a problem or suggest an improvement, [open an issue](https://github.com/emnik/noese-releases/issues) and include your NOESE version and operating system.

## Support NOESE

NOESE is free. If it saves you time, you can support its development with a donation of any amount:

**[☕ Buy me a coffee](https://buymeacoffee.com/noese)**

## Licence

NOESE is available under the [PolyForm Shield License 1.0.0](https://polyformproject.org/licenses/shield/1.0.0). You may use it for any purpose, including paid teaching, but not to offer a product that competes with NOESE. Paid training on NOESE needs the author's written permission. See the [licence page](https://emnik.github.io/noese-releases/docs/7-4.html) for the terms in plain words.

The material you create with NOESE is yours. Plugins, fonts and other components by third parties keep their own licences, listed in `NOESE/Licenses/` inside the package.

Copyright 2026 Manos Nikiforakis
