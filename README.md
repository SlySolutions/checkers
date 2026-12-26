# SlyCheckers

**Play checkers (international draughts) against the computer, in the browser.**
A single HTML file: no account, no cookies, no analytics, and nothing is sent to anyone. Can be installed as an app and works offline. Dutch and English.

Live: **https://slysolutions.nl/checkers/** (since 18 December 2026).

*Nederlands: zie [README.nl.md](README.nl.md). Design decisions (Dutch): [docs/BESLISSINGEN.md](docs/BESLISSINGEN.md).*

## What it does

- International checkers (draughts) on 100 squares (20 men each), or a quick game on 64 squares (12 men each) with the same rules, the way it is played in Brazil.
- Giveaway as an extra: the same rules, but whoever has no move left wins.
- Six levels, from Man to King. The low levels look only a move or two ahead and make human-looking mistakes on purpose; the high levels search deeper and take more time. The thinking time of the computer can also be set by hand.
- Three ways to play: against the computer, two players on one device, or watch mode (computer against computer).
- Drag or tap to move. Only legal moves are possible. Capturing is compulsory and the capture that takes the most pieces must be played; the page marks the pieces that have to capture. A capture of several pieces is played by tapping the landing squares one after another, and it finishes by itself as soon as only one outcome is left.
- Captured pieces stay visible until the next move, faded and with a red cross, so a fast capture of several pieces is easy to follow. Can be switched off under Options, also during a game.
- Clock with the usual presets and a custom time, or no clock.
- Hints behind a slider, so that not everything is given away at once: which piece, the move, the move with the reply, the plan. One to three suggestions.
- Take back and forward through the whole game, with branching.
- Blunder coach (optional): warns before a big mistake is played and offers to take it back.
- Analysis after the game: best and worst move per player, blunders and mistakes, "first time right" percentage.
- Explain button at the end of a game: why the game is over, with a short rule text for every ending (no pieces left, blocked, repetition, 25 king moves, the endgame rule for a lone king, time, resignation).
- The rules of the game on the page itself.
- Evaluation bar, square numbers, a clear arrow for the move the computer just played.
- Copy link: the whole game goes into the part of the URL after `#`. Open the link anywhere to continue. At the end of a game there is a link to share the result.
- PDN (copy or download) and a position as a PDN FEN (copy or load), for example `W:W31-50:B1-20`.
- Dutch and English. Themes: auto, light, dark and nerd, in the slysolutions.nl style. Three piece sets: classic, pixel and letters.

### Nerd mode

The nerd theme has pixel pieces and a few extras that the other themes do not show:

- `search.tree`: watch live which moves the engine tries at each depth, which one is best and which are rejected.
- Threat map: colours every square where a piece can be captured.
- `engine.cfg`: build your own opponent with search depth, time per move, noise, chance of a random move and boldness.
- `engine.log` with a command line (`help` lists the commands) and a perft button.
- 8-bit sounds and a few hidden jokes.

## The rules that are built in

International rules (FMJD), on both board sizes:

- Men move one square forward and capture forward and backward. A king moves and captures along the whole diagonal.
- Capturing is compulsory, and of several captures the one that takes the most pieces must be played (a king counts as one piece).
- Captured pieces leave the board after the move; no piece may be jumped twice.
- A man becomes a king only if the move ends on the far row.
- Draw: the same position three times, 25 moves each with kings only and without a capture, or the endgame rule for a lone king: against one or two pieces that include a king it is a draw after 5 moves each, against three such pieces after 16 moves each.
- Whoever has no pieces left or cannot move, loses.

## Privacy by design

Nothing is sent to anyone. Fonts, pieces and sounds are inside the one HTML file (about 237 KB), and the page's own code cannot make a connection: the Content Security Policy is `default-src 'none'` without `connect-src`, so the browser itself stops anything from leaving the page.

What the browser does fetch, and only from slysolutions.nl itself: the page (`index.html`), and for installing and offline use `manifest.webmanifest`, `sw.js` and three icons (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`). The share image `og-image.png` is fetched by apps that show a link preview, not by the page. Those are plain file requests, as for any web page; they carry no game, no settings and no identifier. Nothing is shared with anyone else.

- Settings, the current game and the scores are kept in the local storage of the browser (`slycheckers_v1`). The theme (`bb_theme`) is shared with the other Sly apps.
- A share link carries the game after the `#`; a browser never sends that part to a server. You make the link and you share it.
- The only ways out of the page are the links in the footer: to slysolutions.nl and to this repository. They open when you tap them, and the page sends no referrer.

## Install and offline

Open https://slysolutions.nl/checkers/ and choose "Install" (Chrome, Edge) or "Add to Home Screen" (iPhone, Android). SlyCheckers then opens in its own window, with a king (two stacked men) as its icon.

After the first visit the app also works without a connection. A service worker (`sw.js`) keeps a copy of the page and shows it at once; in the background it fetches the page again, and if that one is newer a button "Load new version" appears. It never reloads by itself, so a game in progress is not interrupted.

You can also download `site/checkers/index.html` and open it from disk: it works the same, only without installing.

## The engine

The engine in `src/engine.js` is own work and has no dependencies.

- The board is the 50 (or 32) dark squares, numbered as in the usual notation, with a table of neighbours per direction.
- Captures are found by a depth-first search over every route; the majority rule is applied there, and routes that take the same pieces from and to the same squares count as one move.
- Zobrist hashing, make and unmake.
- Alpha-beta search (principal variation search) with iterative deepening, a transposition table, late move reductions, killer moves and history. A position in which a capture is possible is never evaluated: captures are played out first.
- Evaluation: material, advancement, centre, pieces that support each other, the back row, balance between the wings, and trading down when ahead.
- Move generation is verified with perft against published numbers: the start position (6,483,961 nodes at depth 8), a position with kings and the Woldouby position. The rule switches of the engine (board size, flying kings, men capturing backward, majority rule) are verified with the numbers for American checkers.
- It runs in a Web Worker made from a blob of the page itself, so the board and the clock stay smooth while it thinks.

It is a small engine made to be fun to play against, not a match for the strong checkers programs.

## Build

```
python3 src/make_icon.py
python3 src/build.py
python3 src/make_og.py
```

`build.py` reads `src/app_template.html`, inlines the fonts, the logo, `engine.js` and `app.js`, computes the CSP hashes and writes `site/checkers/index.html`. `make_og.py` writes the share image `site/checkers/og-image.png` (needs Pillow). `make_icon.py` writes the icon, a king as two stacked men (`src/icon-tab.png` for the browser tab, `src/icon-touch.png` for a shortcut on a phone; Pillow as well); `build.py` inlines both in the page as data URLs. `make_icon.py` also writes the three icons of the installed app to `site/checkers/`. `manifest.webmanifest`, `sw.js` and `.htaccess` in `site/checkers/` are written by hand. The `.htaccess` also sends `Permissions-Policy` (location, camera, microphone and the like are switched off for this app), `X-Content-Type-Options` and `Referrer-Policy`. After a change to the icon run `make_icon.py` first, then `build.py`. Deploy: upload the files in `site/checkers/` to `public_html/checkers/` (after a change to the page only `index.html`).

## License

CC BY-NC-SA 4.0, see [LICENSE](LICENSE) and [NOTICE](NOTICE). The name "SlyCheckers" and the Sly Solutions logo are not covered by that license. The Manrope and Space Mono fonts keep their own license (SIL Open Font License 1.1).

A Sly Solutions project · https://slysolutions.nl
