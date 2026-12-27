# Scout · 780 code files. Where do you start?

[Watch the film](Scout.mp4) · [Transcript](transcript.txt) · [English captions](captions.srt) · [Try Scout](../../../README.md)

The task is to find how Kujo parses `1 + 2 * 3`. Scout gives us a file tree and an overview for a coding agent. Searching the tree for `parser` brings up several candidates. We chose these two files after checking the source.

- [src/parser.rs](https://github.com/kujolang/kujo/blob/82c79a67849d8b8c1ddf6998df3a64dea2c7aadc/src/parser.rs#L1545-L1556) assigns multiplication a higher precedence than addition.
- [tests/parser_precedence.rs](https://github.com/kujolang/kujo/blob/82c79a67849d8b8c1ddf6998df3a64dea2c7aadc/tests/parser_precedence.rs#L64-L66) expects the shape `(+ 1 (* 2 3))`, shown as `1 + (2 * 3)` in the film.

Give your agent Scout’s llms.txt overview and these two paths as a starting point. The on-screen search illustrates selecting entries from FILE_TREE.md. The editor chose the files. Scout does not automatically rank them for this task.

## Replay the measurement

The example includes only src and tests from Kujo v1.11.0. Scout 1.1.1 classified 780 code files across 16 language labels, including 505 Rust and 220 Kujo files. Its remaining 14 labels accounted for 55 files. These are Scout’s counts for that snapshot.

The title shows the short command for a local directory. For the measurement we used a one-million-byte per-file limit in a temporary config to include the two largest files without truncation. We skipped security, route and dependency analysis. The scan finished without file diagnostics.

With Node, Git, tar and Kujo installed, run `bash measure.sh /path/to/kujo` here. Use full Scout and Kujo checkouts containing the pinned commits. The script creates isolated copies, runs the file map, checks the selected entries and prints the data in [proof.json](proof.json). It removes the temporary files on exit.

## Production

Bloodshot animates the dial, sweep and synchronized sound cues. The compositor lights ten concentric rings of 78 marks. A rotating sweep counts files, then a circular wipe opens the [website dither artwork](https://kujolang.ai/assets/images/ecosystem/scout-codebase-map.webp). The K and Departure Mono come from the Kujo site.

Use Node 26 and FFmpeg. Run `npm ci` and `bash render.sh preview` for stills. To regenerate the included compass.mp4 and compass.flac from scout.blood, point BLOODSHOT at an isolated configured checkout at a08a238 and run `bash bloodshot.sh`.

Sound supplied the original instrumental. The mix lowers the score under eight ElevenLabs v4 Siren cues. Copy script.json to voice.json and reuse cached takes. New takes via `node narrate.mjs --allow-tts` require authorization and credits. Keep raw takes and credentials local. Use `bash render.sh` for the master and `node check.mjs /path/to/kujo` to replay the measurement and check the export and embedded captions.
