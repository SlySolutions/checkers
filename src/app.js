/* SlyCheckers user interface. A Sly Solutions project (https://slysolutions.nl). No network requests, ever. */
(function () {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const root = document.documentElement;
const LS = 'slycheckers_v1';
const E = SlyCheckersEngine();

/* ---------- Texts ---------- */
const T = {
nl: {
  title: 'SlyCheckers: dammen tegen de computer, zonder dat er iets je browser verlaat',
  eyebrow: 'Dammen · privé · in je browser', h1: 'Dam tegen de computer',
  intro: 'Internationaal dammen op 100 velden, of een snel potje op 64. Zes niveaus, een klok, hints die je zelf doseert en zetten terugnemen. Alles rekent in je eigen browser: geen account, geen cookies, niets wordt verstuurd.',
  thAuto: 'Volg apparaat', thLight: 'Licht', thDark: 'Donker',
  undo: 'Terug', redo: 'Vooruit', hintBtn: 'Hint', flip: 'Draai', first: 'Begin', last: 'Einde', pause: 'Pauze', resume: 'Verder', resign: 'Opgeven', sure: 'Zeker?',
  newTitle: 'Nieuw spel', opp: 'Tegenstander', oppCpu: 'Computer', oppHuman: '2 spelers', oppDemo: 'Kijken', color: 'Jij speelt', white: 'Wit', black: 'Zwart', random: 'Willekeurig',
  bSize: 'Bord', sizeNote10: 'Internationaal dammen: 100 velden, 20 schijven per speler.', sizeNote8: 'Klein bord: 64 velden, 12 schijven per speler, dezelfde regels. Zo dammen ze in Brazilië.',
  give: 'Weggevertje: verliezen is winnen', giveTag: 'weggevertje',
  clock: 'Klok', minutes: 'Minuten per speler', increment: 'Seconden erbij per zet', noClock: 'Geen klok', custom: 'Eigen tijd', std: 'standaard', minShort: 'min',
  newGame: 'Start nieuw spel', newSure: 'Zeker? Dit spel stopt', draw: 'Remise aanbieden',
  hintTitle: 'Hint', hintHow: 'Hoeveel wil je prijsgeven?', hd1: 'Welk stuk', hd2: 'De zet', hd3: 'Zet + antwoord', hd4: 'Het plan',
  hintCount: 'Aantal suggesties', hintGo: 'Geef hint', hintHide: 'Verberg', hintBusy: 'Even rekenen', hintNone: 'Geen hint mogelijk in deze stelling.',
  hintPiece: 'Kijk eens naar je {p} op {s}.', hintUsed: '{n} gebruikt', hintIdle: 'Schuif naar rechts voor meer. De hint blijft staan tot je zet.',
  movesTitle: 'Zetten', copyLink: 'Kopieer link naar deze stand', copyPgn: 'Kopieer PDN', dlPgn: 'Download PDN',
  linkNote: 'De link bevat de hele partij (zetten, klok, niveau). Open hem op elk apparaat om verder te spelen. Er wordt niets opgeslagen op een server.',
  optTitle: 'Opties', oSound: 'Geluid', oDots: 'Mogelijke zetten tonen', oMust: 'Ring om stukken die moeten slaan', oCaught: 'Geslagen stukken laten zien', wasCaught: 'net geslagen', oNums: 'Veldnummers', oEval: 'Evaluatiebalk (wie staat beter)', oSet: 'Stukken', setAuto: 'Volg thema', setClassic: 'Klassiek', setPixel: 'Pixel', setLetters: 'Letter',
  oFen: 'Stelling (FEN)', copyFen: 'Kopieer FEN', loadFen: 'Laad', badFen: 'Deze stelling is niet geldig voor dit bord.',
  keys: 'Toetsen: <kbd>←</kbd> terug · <kbd>→</kbd> vooruit · <kbd>H</kbd> hint · <kbd>F</kbd> bord draaien. Op het bord: pijltjes en <kbd>Enter</kbd>.',
  boardLbl: 'Dambord', rulesTitle: 'Spelregels',
  rules: ['Je speelt op de donkere velden. Wit begint.',
    'Een schijf zet één veld schuin vooruit. Slaan mag vooruit en achteruit: spring over een stuk van de ander naar het lege veld erachter.',
    'Slaan is verplicht. Kun je op meer manieren slaan, dan moet je de slag nemen die de meeste stukken slaat.',
    'Geslagen stukken gaan pas na de hele slag van het bord. Je mag niet twee keer over hetzelfde stuk springen.',
    'Eindigt een schijf op de achterste rij van de ander, dan wordt het een dam. Een dam zet en slaat schuin over elke afstand.',
    'Wie niet meer kan zetten, verliest: geen stukken meer, of alles staat vast.',
    'Remise: drie keer dezelfde stelling, 25 zetten lang alleen damzetten zonder slag, of een eindspel tegen een enkele dam (16 zetten bij drie stukken, 5 bij twee of één).'],
  rulesGive: 'Weggevertje: wie niet meer kan zetten, wint. Raak dus al je stukken kwijt, of zet jezelf vast. Slaan blijft verplicht.',
  statTitle: 'Jouw score', statReset: 'Wis score', won: 'gewonnen', drawn: 'remise', lost: 'verloren',
  footA: 'Een <b>Sly Solutions</b>-project', footSrc: 'Broncode op GitHub', footB: 'Alles draait in je browser · er wordt niets verstuurd · geen cookies, geen trackers',
  you: 'Jij', computer: 'Computer', level: 'niveau', player: 'Speler',
  toMove: '{c} is aan zet', yourMove: 'Jij bent aan zet', thinking: 'Computer denkt', paused: 'Gepauzeerd. Tik om verder te gaan.',
  mustCap: 'Slaan is verplicht', mustCapT: 'Slaan is verplicht, en de meeste stukken gaan voor. Kijk naar de stukken met een ring.', pickPath: 'Er zijn meer slagen naar dat veld. Tik de tussenvelden een voor een aan.',
  browsing: 'Zet {a} van {b}. Speel een zet om vanaf hier verder te gaan.', moveNo: 'zet {n}', cpuPlayed: 'Computer speelde {m}',
  rWipe: '{l} heeft geen stukken meer. {c} wint', rBlock: '{l} kan niet meer zetten. {c} wint', rWipeG: '{c} is alle stukken kwijt en wint', rBlockG: '{c} kan niet meer zetten en wint',
  rMoves: 'Remise (25 zetten alleen dammen, zonder slag)', rRep: 'Remise (drie keer dezelfde stelling)', rEndg: 'Remise (eindspel met een enkele dam)',
  rTime: 'Tijd op. {c} wint', rResign: '{l} geeft op. {c} wint', rAgree: 'Remise overeengekomen', youWin: 'Gewonnen!', youLose: 'Verloren', itsDraw: 'Remise',
  drawNo: 'De computer wil doorspelen.', drawYes: 'De computer neemt remise aan.',
  updReady: 'Nieuwe versie laden', copied: 'Gekopieerd', linkCopied: 'Link gekopieerd. Open hem waar je maar wilt.', loaded: 'Partij geladen uit de link', resumed: 'Je vorige partij staat klaar',
  pieces: ['', 'schijf', 'dam'], men: 'schijven', lv: ['', 'Schijf', 'Tempo', 'Vork', 'Slagzet', 'Coup', 'Dam', 'Sly'],
  lvd: ['', 'Net begonnen: zet vaak zomaar iets en geeft schijven weg.', 'Beginner: slaat wat er te slaan valt, maar trapt geregeld in een slagzet.', 'Gezellige tegenstander: speelt redelijk en mist af en toe een slag.', 'Serieus: rekent een flink eind vooruit, ongeveer 1 seconde per zet.', 'Sterk: denkt tot 2,5 seconde per zet en straft fouten af.', 'Op zijn sterkst: tot 6 seconden per zet. Succes.', 'De Vos zelf: tot 10 seconden per zet. Geen verspilling, elke zet telt.'],
  nerdCol: 'groen = wit · oranje = zwart', sharedGame: 'Gedeelde partij: blader met Terug en Vooruit', loadedShared: 'Gedeelde partij geladen', shareRes: 'Deel resultaat', resCopied: 'Resultaat met link gekopieerd',
  shWon: 'Ik won van SlyCheckers niveau {n} ({l}) in {z} zetten{h}.', shLost: 'SlyCheckers niveau {n} ({l}) won van mij in {z} zetten{h}.', shDraw: 'Remise tegen SlyCheckers niveau {n} ({l}) na {z} zetten{h}.', sh2p: 'Partij van {z} zetten op SlyCheckers, uitslag {r}.',
  shNoHint: ', zonder hints', shHints: ', met {k} hint(s)', shSee: 'Bekijk de partij:', shBy: 'SlyCheckers is een Sly Solutions-project: dammen zonder account, cookies of tracking.',
  lv2: 'Niveau zwart', oCoach: 'Blundercoach (waarschuwt bij een grote fout)', coachBusy: 'Coach kijkt mee', coachWarn: 'Weet je het zeker? Deze zet kost je waarschijnlijk {w}.', coachMate: 'Weet je het zeker? Na deze zet is de partij niet meer te redden.', coachReply: 'Het antwoord kan zijn: {m}.', coachBack: 'Terugnemen', coachGo: 'Toch spelen',
  cw: ['een schijf', 'twee schijven', 'drie schijven of een dam', 'heel veel'],
  anBtn: 'Analyseer partij', anBusy: 'Analyse: stelling {a} van {b}', anBest: 'Beste zet', anWorst: 'Slechtste zet', anCost: 'kostte ongeveer {x} schijf', anBetter: 'beter was {m}', anSum: 'First time right {f}% · {b} blunder(s) · {m} foutje(s) · gemiddeld verlies {x} per zet', anNone: 'geen echte fouten gevonden', anYou: 'Jij',
  trIdle: 'wacht op een zoekopdracht ...', trBest: 'beste', trCut: 'verworpen', trOld: 'overtroffen', trDepth: 'diepte',
  thTitle: 'Dreigingskaart (blauw: wit kan slaan, oranje: zwart)', kUse: 'Gebruik deze instellingen als tegenstander', kDepth: 'Zoekdiepte', kTime: 'Tijd per zet', kNoise: 'Ruis (fouten)', kRand: 'Kans op zomaar een zet', kBold: 'Durf (remise mijden)', kNote: 'Met ruis boven 0 rekent hij hooguit 4 diep.', custom7: 'Eigen engine',
  unlock: 'Je hebt de Dam verslagen. Er is een zevende tegenstander verschenen ...', jMulti: 'Meerslag: {n} stukken in één zet.', jKing: 'Dam! Nu wordt het pas leuk.',
  cliSudo: 'Permission denied. Leuk geprobeerd.', cliXyzzy: 'Er gebeurt niets.', cliWho: 'een schijf met ambitie', cliExit: 'Er is geen ontsnappen aan. Zet je volgende zet.', cliUnlock: 'toegang verleend: niveau 7',
  anRoot: 'Hoofdoorzaak', oCoachN: 'Poka-yoke (blundercoach: fouten voorkomen voor ze gemaakt worden)',
  cliAbout: 'SlyCheckers is een project van Sly Solutions: interim procesverbetering in de maakindustrie (Lean, standaardwerk, coaching). slysolutions.nl', cliKaizen: 'Kaizen: elke partij een fout minder dan de vorige.', cliGemba: 'Gemba: ga naar het bord, kijk zelf, en zet dan pas.', cliPdca: 'Plan: hint. Do: zet. Check: analyse. Act: nieuwe partij.', cli5s: '5S: ruim eerst je achterste rij op, daar staat nog van alles stil.',
  xBtn: 'Uitleg',
  xBlock: '{s} is aan zet, maar geen enkel stuk kan nog bewegen: alles staat vast en er valt niets te slaan. Wie niet meer kan zetten, verliest de partij.',
  xWipe: '{s} heeft geen stukken meer op het bord en kan dus niet meer zetten. Daarmee is de partij verloren.',
  xBlockG: '{s} is aan zet en kan geen enkel stuk meer bewegen. Bij weggevertje is dat precies de bedoeling: wie niet meer kan zetten, wint.',
  xWipeG: '{s} is alle stukken kwijtgeraakt. Bij weggevertje is dat precies de bedoeling: wie niets meer heeft, wint.',
  xMoves: 'Beide spelers hebben 25 zetten lang alleen met dammen gespeeld, zonder dat er iets geslagen is. Volgens de regels is het dan remise.',
  xRep: 'Dezelfde stelling is drie keer voorgekomen, met dezelfde speler aan zet. Dan is het remise.',
  xEndg: 'Een van de spelers heeft alleen nog één dam. Staat daar één of twee stukken met een dam tegenover, dan is het na 5 zetten ieder remise; bij drie stukken na 16 zetten ieder. Een enkele dam is op een leeg bord bijna niet te vangen.',
  xTime: 'De klok van {l} stond op nul. Wie door de tijd heen is, verliest, hoe de stelling ook is.', xResign: '{l} heeft de partij opgegeven.', xAgree: 'Beide spelers zijn remise overeengekomen.',
  think: 'Bedenktijd computer', thinkAuto: 'Automatisch', thinkNote: 'De computer zet pas als deze tijd om is. Alleen het hoogste niveau (Dam) wordt sterker van meer tijd.', oArrow: 'Pijl bij de zet van de computer',
  cliPh: 'typ help, 32-28, 28x19, undo, fen ...', cliHelp: 'opdrachten: <zet> (32-28 of 28x19) · moves · undo · redo · new · flip · hint · go · fen · board · eval · level 1-6 · perft 1-8 · about', cliBad: 'onbekend of niet mogelijk: ',
},
en: {
  title: 'SlyCheckers: play checkers against the computer, nothing leaves your browser',
  eyebrow: 'Checkers · private · in your browser', h1: 'Play checkers against the computer',
  intro: 'International checkers (draughts) on 100 squares, or a quick game on 64. Six levels, a clock, hints you can dose yourself and take-backs. Everything is calculated in your own browser: no account, no cookies, nothing is sent anywhere.',
  thAuto: 'Follow device', thLight: 'Light', thDark: 'Dark',
  undo: 'Back', redo: 'Forward', hintBtn: 'Hint', flip: 'Flip', first: 'Start', last: 'End', pause: 'Pause', resume: 'Resume', resign: 'Resign', sure: 'Sure?',
  newTitle: 'New game', opp: 'Opponent', oppCpu: 'Computer', oppHuman: '2 players', oppDemo: 'Watch', color: 'You play', white: 'White', black: 'Black', random: 'Random',
  bSize: 'Board', sizeNote10: 'International checkers (draughts): 100 squares, 20 men each.', sizeNote8: 'Small board: 64 squares, 12 men each, the same rules. This is how they play in Brazil.',
  give: 'Giveaway: losing is winning', giveTag: 'giveaway',
  clock: 'Clock', minutes: 'Minutes per player', increment: 'Seconds added per move', noClock: 'No clock', custom: 'Custom time', std: 'default', minShort: 'min',
  newGame: 'Start new game', newSure: 'Sure? This game ends', draw: 'Offer a draw',
  hintTitle: 'Hint', hintHow: 'How much do you want revealed?', hd1: 'Which piece', hd2: 'The move', hd3: 'Move + reply', hd4: 'The plan',
  hintCount: 'Number of suggestions', hintGo: 'Give hint', hintHide: 'Hide', hintBusy: 'Calculating', hintNone: 'No hint available in this position.',
  hintPiece: 'Have a look at your {p} on {s}.', hintUsed: '{n} used', hintIdle: 'Slide right for more. The hint stays until you move.',
  movesTitle: 'Moves', copyLink: 'Copy link to this position', copyPgn: 'Copy PDN', dlPgn: 'Download PDN',
  linkNote: 'The link holds the whole game (moves, clock, level). Open it on any device to continue. Nothing is stored on a server.',
  optTitle: 'Options', oSound: 'Sound', oDots: 'Show possible moves', oMust: 'Ring around pieces that must capture', oCaught: 'Show the captured pieces', wasCaught: 'just captured', oNums: 'Square numbers', oEval: 'Evaluation bar (who is better)', oSet: 'Pieces', setAuto: 'Follow theme', setClassic: 'Classic', setPixel: 'Pixel', setLetters: 'Letter',
  oFen: 'Position (FEN)', copyFen: 'Copy FEN', loadFen: 'Load', badFen: 'This position is not valid for this board.',
  keys: 'Keys: <kbd>←</kbd> back · <kbd>→</kbd> forward · <kbd>H</kbd> hint · <kbd>F</kbd> flip board. On the board: arrows and <kbd>Enter</kbd>.',
  boardLbl: 'Checkers board', rulesTitle: 'Rules',
  rules: ['You play on the dark squares. White starts.',
    'A man moves one square diagonally forward. It captures forward and backward: jump over a piece of the other side to the empty square behind it.',
    'Capturing is mandatory. If you can capture in more than one way, you must take the capture that takes the most pieces.',
    'Captured pieces leave the board only after the whole capture. You may not jump the same piece twice.',
    'A man that ends its move on the far row becomes a king. A king moves and captures diagonally over any distance.',
    'Whoever cannot move loses: no pieces left, or everything is blocked.',
    'Draw: the same position three times, 25 moves of king moves only without a capture, or an endgame against a lone king (16 moves with three pieces, 5 with two or one).'],
  rulesGive: 'Giveaway: whoever cannot move, wins. So lose all your pieces, or get yourself blocked. Capturing stays mandatory.',
  statTitle: 'Your score', statReset: 'Clear score', won: 'won', drawn: 'drawn', lost: 'lost',
  footA: 'A <b>Sly Solutions</b> project', footSrc: 'Source on GitHub', footB: 'Everything runs in your browser · nothing is sent anywhere · no cookies, no trackers',
  you: 'You', computer: 'Computer', level: 'level', player: 'Player',
  toMove: '{c} to move', yourMove: 'Your move', thinking: 'Computer is thinking', paused: 'Paused. Tap to continue.',
  mustCap: 'You must capture', mustCapT: 'Capturing is mandatory, and the most pieces come first. Look at the pieces with a ring.', pickPath: 'More than one capture ends there. Tap the squares in between one by one.',
  browsing: 'Move {a} of {b}. Play a move to continue from here.', moveNo: 'move {n}', cpuPlayed: 'Computer played {m}',
  rWipe: '{l} has no pieces left. {c} wins', rBlock: '{l} cannot move. {c} wins', rWipeG: '{c} lost every piece and wins', rBlockG: '{c} cannot move and wins',
  rMoves: 'Draw (25 moves of kings only, no capture)', rRep: 'Draw (threefold repetition)', rEndg: 'Draw (endgame with a lone king)',
  rTime: 'Out of time. {c} wins', rResign: '{l} resigns. {c} wins', rAgree: 'Draw agreed', youWin: 'You won!', youLose: 'You lost', itsDraw: 'Draw',
  drawNo: 'The computer wants to play on.', drawYes: 'The computer accepts the draw.',
  updReady: 'Load new version', copied: 'Copied', linkCopied: 'Link copied. Open it anywhere you like.', loaded: 'Game loaded from the link', resumed: 'Your previous game is ready',
  pieces: ['', 'man', 'king'], men: 'men', lv: ['', 'Man', 'Tempo', 'Fork', 'Shot', 'Coup', 'King', 'Sly'],
  lvd: ['', 'Just started: often plays something random and gives men away.', 'Beginner: takes what it can, but walks into a combination regularly.', 'Friendly opponent: plays decently and misses a shot now and then.', 'Serious: calculates a good way ahead, about 1 second per move.', 'Strong: thinks up to 2.5 seconds per move and punishes mistakes.', 'At full strength: up to 6 seconds per move. Good luck.', 'The Fox itself: up to 10 seconds per move. No waste, every move counts.'],
  nerdCol: 'green = white · orange = black', sharedGame: 'Shared game: browse with Back and Forward', loadedShared: 'Shared game loaded', shareRes: 'Share result', resCopied: 'Result and link copied',
  shWon: 'I beat SlyCheckers level {n} ({l}) in {z} moves{h}.', shLost: 'SlyCheckers level {n} ({l}) beat me in {z} moves{h}.', shDraw: 'A draw against SlyCheckers level {n} ({l}) after {z} moves{h}.', sh2p: 'A game of {z} moves on SlyCheckers, result {r}.',
  shNoHint: ', without hints', shHints: ', with {k} hint(s)', shSee: 'Replay the game:', shBy: 'SlyCheckers is a Sly Solutions project: checkers without account, cookies or tracking.',
  lv2: 'Level for Black', oCoach: 'Blunder coach (warns before a big mistake)', coachBusy: 'Coach is checking', coachWarn: 'Are you sure? This move probably costs you {w}.', coachMate: 'Are you sure? After this move the game cannot be saved.', coachReply: 'The reply could be: {m}.', coachBack: 'Take back', coachGo: 'Play it anyway',
  cw: ['a man', 'two men', 'three men or a king', 'a great deal'],
  anBtn: 'Analyse game', anBusy: 'Analysis: position {a} of {b}', anBest: 'Best move', anWorst: 'Worst move', anCost: 'cost about {x} man', anBetter: 'better was {m}', anSum: 'First time right {f}% · {b} blunder(s) · {m} mistake(s) · average loss {x} per move', anNone: 'no real mistakes found', anYou: 'You',
  trIdle: 'waiting for a search ...', trBest: 'best', trCut: 'rejected', trOld: 'overtaken', trDepth: 'depth',
  thTitle: 'Threat map (blue: White can capture, orange: Black)', kUse: 'Use these settings as the opponent', kDepth: 'Search depth', kTime: 'Time per move', kNoise: 'Noise (mistakes)', kRand: 'Chance of a random move', kBold: 'Boldness (avoid draws)', kNote: 'With noise above 0 it searches at most 4 deep.', custom7: 'Custom engine',
  unlock: 'You beat the King. A seventh opponent has appeared ...', jMulti: 'Multiple capture: {n} pieces in one move.', jKing: 'A king! Now it gets interesting.',
  cliSudo: 'Permission denied. Nice try.', cliXyzzy: 'Nothing happens.', cliWho: 'a man with ambitions', cliExit: 'There is no escape. Play your next move.', cliUnlock: 'access granted: level 7',
  anRoot: 'Root cause', oCoachN: 'Poka-yoke (blunder coach: prevent mistakes before they are made)',
  cliAbout: 'SlyCheckers is a project by Sly Solutions: interim business improvement in manufacturing (Lean, standard work, coaching). slysolutions.nl', cliKaizen: 'Kaizen: one mistake fewer in every game.', cliGemba: 'Gemba: go to the board, look for yourself, and only then move.', cliPdca: 'Plan: hint. Do: move. Check: analysis. Act: new game.', cli5s: '5S: tidy up your back row first, a lot is standing still there.',
  xBtn: 'Explain',
  xBlock: '{s} is to move, but not a single piece can move: everything is blocked and there is nothing to capture. Whoever cannot move loses the game.',
  xWipe: '{s} has no pieces left on the board and so cannot move. That loses the game.',
  xBlockG: '{s} is to move and cannot move a single piece. In giveaway that is exactly the idea: whoever cannot move, wins.',
  xWipeG: '{s} has lost every piece. In giveaway that is exactly the idea: whoever has nothing left, wins.',
  xMoves: 'Both players made only king moves for 25 moves, and nothing was captured. By the rules that is a draw.',
  xRep: 'The same position occurred three times with the same player to move. That is a draw.',
  xEndg: 'One of the players has only a single king left. Against one or two pieces including a king it is a draw after 5 moves each; against three pieces after 16 moves each. A lone king is almost impossible to catch on an open board.',
  xTime: 'The clock of {l} reached zero. Whoever runs out of time loses, whatever the position.', xResign: '{l} resigned the game.', xAgree: 'Both players agreed to a draw.',
  think: 'Computer thinking time', thinkAuto: 'Automatic', thinkNote: 'The computer moves only when this time is up. Only the top level (King) gets stronger with more time.', oArrow: 'Arrow on the computer move',
  cliPh: 'type help, 32-28, 28x19, undo, fen ...', cliHelp: 'commands: <move> (32-28 or 28x19) · moves · undo · redo · new · flip · hint · go · fen · board · eval · level 1-6 · perft 1-8 · about', cliBad: 'unknown or not possible: ',
} };
const t = (k, v) => { let s = T[S.lang][k]; if (v) for (const x in v) s = s.replace('{' + x + '}', v[x]); return s; };

/* depth, time per move (ms), noise and random moves for the weak levels; vary: a little variety in the first moves */
const LEVELS = [null,
  { depth: 1, noise: 240, rand: 0.3 }, { depth: 2, noise: 110, rand: 0.08 }, { depth: 4, noise: 35 },
  { depth: 7, time: 1000, vary: 1 }, { depth: 11, time: 2500, vary: 1 }, { depth: 60, time: 6000, vary: 1 }, { depth: 60, time: 10000, vary: 1 }];
const CLOCKS = ['off', '1+0', '3+2', '5+0', '10+0', '15+10', '30+0', 'custom'];
const WHYS = ['wipe', 'block', 'moves', 'rep', 'endg', 'time', 'resign', 'agree'];

/* ---------- Pieces ---------- */
const DISC = '<circle class="cl" cx="50" cy="50" r="42"/>';
const CROWN = '<path class="kr" d="M30 66 26 36 39 48 50 29 61 48 74 36 70 66z"/>';
const CLASSIC = [null, DISC + '<circle class="rg" cx="50" cy="50" r="31"/><circle class="rg" cx="50" cy="50" r="20"/>', DISC + '<circle class="rg" cx="50" cy="50" r="34"/>' + CROWN];
const MAN_BITS = ['............', '...######...', '..########..', '.##########.', '.##########.', '.##########.', '.##########.', '.##########.', '.##########.', '..########..', '...######...', '............'];
const CROWN_BITS = ['............', '............', '............', '...#.##.#...', '...######...', '...######...', '............', '...######...', '............', '............', '............', '............'];
function bits(rows, cls) {
  let o = '';
  rows.forEach((row, y) => { let x = 0; while (x < 12) { if (row[x] !== '#') { x++; continue; } let x2 = x; while (x2 < 12 && row[x2] === '#') x2++; o += '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + (x2 - x) + '" height="1.02"/>'; x = x2; } });
  return o;
}
const PIX = [null, bits(MAN_BITS, 'px'), bits(MAN_BITS, 'px') + bits(CROWN_BITS, 'px2')];
const FOX = '<div class="pc b px-set"><svg viewBox="-1.5 -1.5 15 15" shape-rendering="crispEdges" aria-hidden="true">' + bits(['#..........#', '##........##', '###......###', '############', '############', '##.######.##', '############', '.##########.', '..########..', '...######...', '....#..#....', '.....##.....'], 'px') + '</svg></div>';
function isNerd() { return root.getAttribute('data-theme') === 'nerd'; }
function curSet() { return S.set !== 'auto' ? S.set : isNerd() ? 'pixel' : 'classic'; }
function pieceHtml(p) {
  const k = Math.abs(p), c = p > 0 ? 'w' : 'b', set = curSet();
  if (set === 'pixel') return '<div class="pc ' + c + ' px-set"><svg viewBox="-1.5 -1.5 15 15" shape-rendering="crispEdges" aria-hidden="true">' + PIX[k] + '</svg></div>';
  if (set === 'letters') return '<div class="pc ' + c + '"><svg viewBox="0 0 100 100" aria-hidden="true">' + DISC + (k === 2 ? '<text class="tx" x="50" y="69" text-anchor="middle">' + (S.lang === 'nl' ? 'D' : 'K') + '</text>' : '<circle class="rg" cx="50" cy="50" r="31"/>') + '</svg></div>';
  return '<div class="pc ' + c + '"><svg viewBox="0 0 100 100" aria-hidden="true">' + CLASSIC[k] + '</svg></div>';
}
/* A piece that was just captured: faded, with a red cross. It stays on the board until the next move. */
function caughtHtml(p) {
  const X = 'M29 29 71 71M71 29 29 71';
  return pieceHtml(p).replace('class="pc', 'class="pc out').replace('</svg></div>', '</svg><svg class="xx" viewBox="0 0 100 100" aria-hidden="true"><path class="xh" d="' + X + '"/><path class="xl" d="' + X + '"/></svg></div>');
}
/* Level picture: a pile of one to five men, then a king, then the fox */
function lvIcon(i) {
  if (i === 7) return FOX;
  if (i === 6) return pieceHtml(2);
  let o = ''; for (let k = 0; k < i; k++) o += '<rect class="cl" x="20" y="' + (76 - k * 15) + '" width="60" height="14" rx="7"/>';
  return '<div class="pc w"><svg viewBox="0 0 100 100" aria-hidden="true">' + o + '</svg></div>';
}

/* ---------- State ---------- */
const DEF = { lang: (navigator.language || 'nl').toLowerCase().indexOf('nl') === 0 ? 'nl' : 'en', opp: 'cpu', level: 3, color: 'w', size: 10, give: false, clk: '10+0', min: 10, inc: 0, sound: true, dots: true, must: true, caught: true, nums: true, evalbar: false, coach: false, level2: 5, think: 0, arrow: true, threat: false, secret: false, custom: false, cd: 8, ct: 20, cn: 0, cr: 0, cb: 30, set: 'auto', hd: 1, hc: 1, stats: {} };
let S = Object.assign({}, DEF), G = null, LM = [], LD = [];
let animMs = 220, coaching = false, coachEl = null, ready = false, sel = -1, part = [], drag = null, near = -1, ghost = null, thinking = false, turnSeq = 0, hint = null, pre = null, evalW = null, cpuScore = null;
const clock = { t: [0, 0], last: performance.now(), paused: false };

/* ---------- Board elements: built again when the board size changes ---------- */
const board = $('#board'), SVGNS = 'http://www.w3.org/2000/svg';
let sqEl = [], arrows = null, veil = null, NN = 0, ruleNow = '';
function buildBoard() {
  NN = E.size(); board.textContent = ''; sqEl = []; coachEl = null; ghost = null; drag = null;
  board.style.setProperty('--n', NN);
  for (let r = 0; r < NN; r++) for (let c = 0; c < NN; c++) {
    if ((r + c) % 2) continue;                                        // the light squares: the same from both sides
    const el = document.createElement('div'); el.className = 'sq'; el.style.gridRow = r + 1; el.style.gridColumn = c + 1; el.setAttribute('aria-hidden', 'true'); board.appendChild(el);
  }
  for (let s = 0; s < E.squares(); s++) {
    const el = document.createElement('div'); el.className = 'sq d'; el.dataset.sq = s; el.setAttribute('role', 'gridcell'); el.tabIndex = -1;
    el.innerHTML = '<span class="co"></span><span class="ph"></span>';
    sqEl[s] = el; board.appendChild(el);
  }
  sqEl[E.squares() - NN / 2].tabIndex = 0;
  arrows = document.createElementNS(SVGNS, 'svg'); arrows.setAttribute('class', 'arrows'); arrows.setAttribute('viewBox', '0 0 ' + NN * 100 + ' ' + NN * 100); arrows.setAttribute('aria-hidden', 'true'); board.appendChild(arrows);
  veil = document.createElement('div'); veil.className = 'veil'; veil.hidden = true; board.appendChild(veil);
}
function useRules(g) {
  const k = (g.size === 8 ? 8 : 10) + (g.give ? 'g' : '');
  if (k !== ruleNow) { E.setRules({ size: g.size === 8 ? 8 : 10, giveaway: !!g.give }); ruleNow = k; }
  if (NN !== E.size()) buildBoard();
}
function sig() { const c = E.count(); return c.wm + '.' + c.wk + '.' + c.bm + '.' + c.bk; }
function mvStr(m) { return (m.from + 1) + (m.caps.length ? 'x' : '-') + (m.to + 1); }
function resStr(r) { return r === 'w' ? '2-0' : r === 'b' ? '0-2' : '1-1'; }

function buildGame(o) {
  const size = o.size === 8 ? 8 : 10, give = !!o.give;
  useRules({ size, give });
  if (!E.setFen(o.f || E.startFen())) return null;
  const base = o.clockOn ? o.min * 60000 : 0, ts = o.ts || [];
  const plies = [{ fen: E.fen(), m: null, san: '', sig: sig(), t: ts[0] ? ts[0].slice() : [base, base] }];
  const us = o.us || [];
  for (let i = 0; i < us.length; i++) {
    const m = E.find(us[i]); if (!m) break;
    const san = E.note(m), cp = m.caps.map(c => E.at(c)); E.make(m);
    plies.push({ fen: E.fen(), m, cp, san, sig: sig(), t: ts[i + 1] ? ts[i + 1].slice() : plies[i].t.slice() });
  }
  const n = plies.length - 1;
  return { size, give, plies, cur: Math.max(0, Math.min(o.cur == null ? n : o.cur, n)), opp: o.opp === 'human' ? 'human' : o.opp === 'demo' ? 'demo' : 'cpu', human: o.human === -1 ? -1 : 1, clockOn: !!o.clockOn, min: o.min || 10, inc: o.inc || 0,
    over: o.over && plies.length === us.length + 1 ? o.over : null, hints: o.hints || 0, hinted: o.hinted || [], id: o.id || Date.now(), counted: !!o.counted, flip: !!o.flip, shared: !!o.shared };
}
function isStart() { return G.plies[0].fen === E.startFen(); }
function pack() {
  return { size: G.size, give: G.give, f: isStart() ? '' : G.plies[0].fen, us: G.plies.slice(1).map(p => p.san), ts: G.plies.map(p => [Math.round(p.t[0]), Math.round(p.t[1])]), cur: G.cur, opp: G.opp, human: G.human,
    clockOn: G.clockOn, min: G.min, inc: G.inc, over: G.over, hints: G.hints, hinted: G.hinted, id: G.id, counted: G.counted, flip: G.flip, shared: G.shared };
}
function save() { try { if (G.cur === G.plies.length - 1) G.plies[G.cur].t = clock.t.slice(); localStorage.setItem(LS, JSON.stringify({ S, G: pack() })); } catch (e) {} }
function last() { return G.plies.length - 1; }
function sideAt(i) { return G.plies[i].fen[0] === 'W' ? 1 : -1; }
function humanTurn(i) { return G.opp !== 'cpu' || sideAt(i) === G.human; }
function cpuToMove() { return G.opp === 'demo' || (G.opp === 'cpu' && E.side() !== G.human); }
function maxLv() { return S.secret && isNerd() ? 7 : 6; }
function lvFor(s) { return Math.min(G.opp === 'demo' && s === -1 ? S.level2 : S.level, maxLv()); }
function useCustom(s) { return S.custom && isNerd() && !(G.opp === 'demo' && s === -1); }
function specFor(s) { return useCustom(s) ? { depth: S.cd, time: S.ct * 100, noise: S.cn, rand: S.cr / 100, bold: S.cb, vary: S.cn < 60 && S.cr < 10 ? 1 : 0 } : LEVELS[lvFor(s)]; }
function lvLabel(s) { return useCustom(s) ? t('custom7') : t('lv')[lvFor(s)]; }
function statKey() { return (G.size === 8 ? 's' : 'i') + (G.give ? 'g' : '') + (useCustom(1) ? 'c' : lvFor(1)); }
/* Puts the engine on the position shown: replays from the start, so it also knows the history (repetitions, the 25 moves) */
function load() { useRules(G); E.setFen(G.plies[0].fen); for (let i = 1; i <= G.cur; i++) E.make(G.plies[i].m); LM = E.routes(); LD = E.legal(); }
function canMove() { return LM.length && !cpuToMove() && !clock.paused && !coaching && (G.cur < last() || !G.over); }
function colName(s) { return s === 1 ? t('white') : t('black'); }
function mustCap() { return LM.length > 0 && LM[0].caps.length > 0; }

function judge() {
  if (G.cur !== last() || G.over) return;
  const sd = E.side(), c = E.count(), w = c.wm + c.wk, b = c.bm + c.bk;
  if (!LM.length) { G.over = { r: (G.give ? sd : -sd) === 1 ? 'w' : 'b', why: (sd === 1 ? w : b) ? 'block' : 'wipe' }; return; }
  if (E.half() >= E.drawPlies()) { G.over = { r: 'd', why: 'moves' }; return; }
  const k = G.plies[G.cur].fen;
  if (G.plies.filter(p => p.fen === k).length >= 3) { G.over = { r: 'd', why: 'rep' }; return; }
  if (G.give) return;
  /* A lone king against one to three pieces that include a king: 5 moves each (16 against three) and it is a draw */
  const lim = w === 1 && c.wk === 1 && c.bk > 0 && b <= 3 ? (b === 3 ? 32 : 10) : b === 1 && c.bk === 1 && c.wk > 0 && w <= 3 ? (w === 3 ? 32 : 10) : 0;
  if (!lim) return;
  let j = G.cur; const s = G.plies[j].sig; while (j > 0 && G.plies[j - 1].sig === s) j--;
  if (G.cur - j >= lim) G.over = { r: 'd', why: 'endg' };
}

/* ---------- Engine jobs (Worker, with a same-thread fallback) ---------- */
const WSRC = 'var E=(' + SlyCheckersEngine.toString() + ')(),RK="";onmessage=function(e){var q=e.data;if(q.rk!==RK){E.setRules(q.rules);RK=q.rk;}E.setFen(q.fen);for(var i=0;i<q.moves.length;i++)E.make(q.moves[i]);var lines=[],ex=[];for(var k=0;k<q.multi;k++){var r=E.think({depth:q.opts.depth,time:q.opts.time?(k?q.opts.time/2:q.opts.time):0,noise:q.opts.noise,cap:q.opts.cap,rand:q.opts.rand,bold:q.opts.bold,exclude:ex,onInfo:k?null:function(x){postMessage({id:q.id,info:x});},onRoot:(k||!q.opts.tree)?null:function(d,m,s,b){postMessage({id:q.id,root:[d,E.note(m),s,b]});}});if(!r)break;lines.push(r);ex.push(r.move.k);}postMessage({id:q.id,lines:lines});};';
let worker = null, wurl = null, job = null, jid = 0, noWorker = false, syncE = null, syncRk = '';
function mkWorker() {
  if (noWorker) return null;
  try {
    wurl = wurl || URL.createObjectURL(new Blob([WSRC], { type: 'text/javascript' }));
    const w = new Worker(wurl);
    w.onmessage = e => { const d = e.data; if (!job || d.id !== job.id) return; if (d.root) { if (job.onRoot) job.onRoot(d.root); return; } if (d.info) { if (job.onInfo) job.onInfo(d.info); return; } const j = job; job = null; j.cb(d); };
    w.onerror = () => { noWorker = true; worker = null; log('worker blocked, using main thread'); if (job) runSync(job); };
    return w;
  } catch (e) { noWorker = true; return null; }
}
function runSync(j) {
  setTimeout(() => {
    if (job !== j) return;
    const X = syncE || (syncE = SlyCheckersEngine()), q = j.q, lines = [], ex = [];
    if (q.rk !== syncRk) { X.setRules(q.rules); syncRk = q.rk; }
    X.setFen(q.fen); for (const m of q.moves) X.make(m);
    for (let k = 0; k < q.multi; k++) { const r = X.think({ depth: Math.min(q.opts.depth || 8, 8), time: q.opts.time ? Math.min(q.opts.time, 1500) / (k ? 2 : 1) : 0, noise: q.opts.noise, cap: q.opts.cap, rand: q.opts.rand, bold: q.opts.bold, exclude: ex, onInfo: k ? null : j.onInfo }); if (!r) break; lines.push(r); ex.push(r.move.k); }
    job = null; j.cb({ lines });
  }, 40);
}
function cancelJob() { if (job) { job = null; if (worker) { worker.terminate(); worker = null; } } }
function ask(opts, multi, cb, onInfo, upto) {
  cancelJob();
  const id = ++jid, n = upto == null ? G.cur : upto;
  job = { id, cb, onInfo, onRoot: opts.tree ? treeRoot : null, q: { id, rk: ruleNow, rules: { size: G.size, giveaway: G.give }, fen: G.plies[0].fen, moves: G.plies.slice(1, n + 1).map(p => p.m), opts, multi } };
  log('> position ' + G.plies[n].fen); log('> go depth ' + (opts.depth || '-') + (opts.time ? ' movetime ' + Math.round(opts.time) : '') + (opts.noise ? ' noise ' + opts.noise : '') + (multi > 1 ? ' multipv ' + multi : ''));
  if (!worker) worker = mkWorker();
  if (worker) worker.postMessage(job.q); else runSync(job);
}

/* ---------- Nerd log ---------- */
const logLines = [];
function log(s) { logLines.push(s); if (logLines.length > 70) logLines.shift(); const el = $('#term'); el.textContent = logLines.join('\n'); el.scrollTop = el.scrollHeight; }
function fmtScore(s) { if (s > E.MATE - 200) return '#' + Math.ceil((E.MATE - s) / 2); if (s < -E.MATE + 200) return '-#' + Math.ceil((E.MATE + s) / 2); return (s > 0 ? '+' : '') + (s / 100).toFixed(1); }
function logInfo(r) { log('info depth ' + r.depth + ' score ' + fmtScore(r.score) + ' nodes ' + r.nodes + ' knps ' + (r.ms ? Math.round(r.nodes / r.ms) : '-') + ' pv ' + r.pv.slice(0, 8).map(mvStr).join(' ')); }

/* ---------- Search tree (nerd mode): what the engine tries at the root, and what it throws away ---------- */
let tree = null, treeRaf = 0;
function treeStart() { tree = isNerd() ? { d: 0, rows: [], pv: '' } : null; return !!tree; }
function treeRoot(a) {
  if (!tree) return;
  if (a[0] !== tree.d) { tree.d = a[0]; tree.rows = []; }
  if (a[3]) tree.rows.forEach(r => { if (r.b) { r.b = false; r.old = true; } });
  tree.rows.push({ n: a[1], s: a[2], b: a[3] });
  if (!treeRaf) treeRaf = requestAnimationFrame(drawTree);
}
function treeInfo(r) { logInfo(r); if (tree) { tree.pv = r.pv.slice(1, 7).map(mvStr).join(' '); if (!treeRaf) treeRaf = requestAnimationFrame(drawTree); } }
function drawTree() {
  treeRaf = 0; const el = $('#tree');
  if (!tree || !tree.rows.length) { el.textContent = t('trIdle'); return; }
  const rows = tree.rows.slice().sort((x, y) => (y.b ? 1 : 0) - (x.b ? 1 : 0)).slice(0, 18); let o = t('trDepth') + ' ' + tree.d + ' · ' + tree.rows.length + '\n';
  rows.forEach((r, i) => {
    const lastRow = i === rows.length - 1;
    o += (lastRow ? '└─ ' : '├─ ') + (r.n + '          ').slice(0, 10) + (r.b ? fmtScore(r.s) + '  ◀ ' + t('trBest') : r.old ? fmtScore(r.s) + '  ' + t('trOld') : '✗ ' + t('trCut')) + '\n';
    if (r.b && tree.pv) o += (lastRow ? '   ' : '│  ') + '└─ ' + tree.pv + '\n';
  });
  el.textContent = o;
}

/* ---------- Computer ---------- */
function timeFor(L) {
  if (!L.time) return 0; let x = L.time;
  if (G.clockOn) x = Math.min(x, Math.max(80, clock.t[E.side() === 1 ? 0 : 1] / 40 + G.inc * 600));
  return x;
}
function cpuTurn() {
  const seq = turnSeq, L = specFor(E.side()), t0 = performance.now();
  const want = S.think ? (G.clockOn ? Math.min(S.think * 1000, Math.max(80, clock.t[E.side() === 1 ? 0 : 1] / 40 + G.inc * 600)) : S.think * 1000) : 0;
  thinking = true; renderStatus();
  const play = (m, score) => setTimeout(() => {
    if (seq !== turnSeq) return;
    thinking = false;
    if (score != null) { cpuScore = score; setEval(E.side() === 1 ? score : -score); }
    log('bestmove ' + mvStr(m)); doMove(m, 'cpu');
  }, Math.max(0, (want || (G.opp === 'demo' ? 800 : 450)) - (performance.now() - t0)));
  /* The first moves of a game: every root move gets a full search and a pinch of noise, so games do not all start alike */
  const opening = L.vary && G.cur < 4 && isStart() && !G.give;
  const o = opening ? { depth: 6, cap: 6, noise: 12, tree: treeStart() } : { depth: L.depth, time: L.noise ? 0 : want || timeFor(L), noise: L.noise, rand: L.rand, bold: L.bold, tree: treeStart() };
  ask(o, 1, r => { if (seq !== turnSeq) return; const ln = r.lines[0]; if (!ln) { thinking = false; return; } if (o.noise) logInfo(ln); play(ln.move, ln.random ? null : ln.score); }, treeInfo);
}
function bgEval() {
  if ((!S.evalbar && !S.coach) || !LM.length) return;
  const seq = turnSeq;
  ask({ depth: 12, time: 700 }, 1, r => { if (seq !== turnSeq || !r.lines[0]) return; pre = { seq, lines: r.lines }; setEval(E.side() === 1 ? r.lines[0].score : -r.lines[0].score); });
}
function next() {
  if (G.cur !== last() || G.over) { if (S.evalbar && !G.over) bgEval(); return; }
  if (cpuToMove()) { if (!clock.paused) cpuTurn(); } else bgEval();
}

/* ---------- Moves and navigation ---------- */
function doMove(m, how) {
  const sBest = pre && pre.seq === turnSeq && pre.lines[0] ? pre.lines[0].score : null;
  const skip = Math.min(part.length, m.path.length - 1), capP = m.caps.map(c => E.at(c)), wasMan = Math.abs(E.at(m.from)) === 1;
  G.an = null; turnSeq++; cancelJob(); thinking = false;
  if (G.cur < last()) { G.plies.length = G.cur + 1; G.over = null; }
  G.shared = false;
  const mover = E.side() === 1 ? 0 : 1, san = E.note(m, LD);
  E.make(m);
  if (G.clockOn && G.plies.length > 1) clock.t[mover] += G.inc * 1000;
  G.plies.push({ fen: E.fen(), m, cp: capP, san, sig: sig(), t: clock.t.slice() }); G.cur++;
  hint = null; pre = null; sel = -1; part = []; near = -1; clock.last = performance.now();
  LM = E.routes(); LD = E.legal(); judge();
  const crowned = wasMan && Math.abs(E.at(m.to)) === 2;
  sfx(G.over ? (G.over.r === 'd' ? 'end' : 'win') : crowned ? 'king' : m.caps.length ? 'cap' : 'move');
  if (isNerd() && !G.over) { if (m.caps.length >= 3) toast(t('jMulti', { n: m.caps.length })); else if (crowned && !G.jKing) { G.jKing = 1; toast(t('jKing')); } }
  animMs = how === 'cpu' ? 380 : 220;
  render({ m, skip, capP, slide: !(how === 'drag' && m.path.length - skip <= 1) }); save();
  if (G.over) finish(); else if (how !== 'cpu' && S.coach) coach(sBest); else next();
}
function gotoPly(i) {
  if (i === G.cur || i < 0 || i > last()) return;
  turnSeq++; cancelJob(); thinking = false; closeCoach(); coaching = false;
  if (G.opp === 'demo' && i < last() && !G.over) clock.paused = true;
  G.cur = i; clock.t = G.plies[i].t.slice(); clock.last = performance.now();
  hint = null; pre = null; sel = -1; part = []; if (i < last()) evalW = null;
  load(); render(null); save(); next();
}
function undo() { let i = G.cur - 1; while (i > 0 && !humanTurn(i)) i--; gotoPly(Math.max(0, i)); }
function redo() { let i = G.cur + 1; while (i < last() && !humanTurn(i)) i++; gotoPly(Math.min(i, last())); }
function finish() {
  cancelJob(); thinking = false;
  if (G.opp === 'cpu' && !G.counted) {
    G.counted = true;
    const k = statKey(), st = S.stats[k] || (S.stats[k] = { w: 0, d: 0, l: 0 });
    if (G.over.r === 'd') st.d++; else if ((G.over.r === 'w') === (G.human === 1)) { st.w++; if (lvFor(1) === 6 && !useCustom(1) && isNerd() && !S.secret) { S.secret = true; renderSettings(); toast(t('unlock')); } } else st.l++;
  }
  save(); render(null);
}
function newGame(o) {
  turnSeq++; cancelJob(); thinking = false;
  const clockOn = S.clk !== 'off', mi = S.clk === 'custom' ? [S.min, S.inc] : clockOn ? S.clk.split('+').map(Number) : [10, 0];
  const human = S.color === 'r' ? (Math.random() < 0.5 ? 1 : -1) : S.color === 'b' ? -1 : 1;
  const g = buildGame(Object.assign({ size: S.size, give: S.give, opp: S.opp, human, clockOn, min: mi[0], inc: mi[1], flip: S.opp === 'cpu' && human === -1 }, o || {}));
  if (!g) return false;
  G = g; startGame(); return true;
}
function startGame() {
  closeCoach(); coaching = false;
  clock.t = G.plies[G.cur].t.slice(); clock.paused = (G.clockOn || G.opp === 'demo') && G.plies.length > 1 && !G.over; clock.last = performance.now();
  hint = null; pre = null; sel = -1; part = []; evalW = null; cpuScore = null; expl = null;
  load(); judge(); ready = true; renderRules(); render(null); save();
  if (!clock.paused) next();
}

/* ---------- Clock ---------- */
function clockRunning() { return G.clockOn && !G.over && G.cur === last() && G.plies.length > 1 && !clock.paused && !coaching; }
function fmtClock(ms) {
  if (ms < 0) ms = 0;
  if (ms < 20000) return (Math.floor(ms / 100) / 10).toFixed(1);
  const s = Math.ceil(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), ss = String(s % 60).padStart(2, '0');
  return h ? h + ':' + String(m).padStart(2, '0') + ':' + ss : m + ':' + ss;
}
function drawClocks() {
  const bot = G.flip ? -1 : 1;
  [['#barBot', bot], ['#barTop', -bot]].forEach(([id, s]) => {
    const el = $(id + ' .clk'); el.hidden = !G.clockOn; if (!G.clockOn) return;
    const ms = clock.t[s === 1 ? 0 : 1]; el.textContent = fmtClock(ms);
    el.classList.toggle('act', clockRunning() && E.side() === s); el.classList.toggle('low', ms < 20000 && E.side() === s && clockRunning());
  });
}
setInterval(() => {
  const now = performance.now();
  if (G && clockRunning()) {
    const i = E.side() === 1 ? 0 : 1; clock.t[i] -= now - clock.last;
    if (clock.t[i] <= 0) { clock.t[i] = 0; turnSeq++; G.over = { r: i === 0 ? 'b' : 'w', why: 'time' }; sfx('end'); finish(); }
    drawClocks();
  }
  clock.last = now;
}, 100);

/* ---------- Blunder coach: after your move, before the reply, compare it with the best move ---------- */
function closeCoach() { if (coachEl) { coachEl.remove(); coachEl = null; } }
function coach(sBest) {
  const seq = turnSeq; coaching = true; renderStatus();
  const done = () => { closeCoach(); coaching = false; renderStatus(); paintMarks(); next(); };
  const verdict = (best, a) => {
    if (seq !== turnSeq) return;
    const mine = -a.score, loss = Math.min(best, 1500) - mine, mated = mine < -E.MATE + 200 && best > -E.MATE + 200;
    if (!mated && loss < 80) return done();
    coachEl = document.createElement('div'); coachEl.className = 'coach';
    const reply = ' ' + t('coachReply', { m: '<b>' + mvStr(a.move) + '</b>' });
    coachEl.innerHTML = '<p>' + (mated ? t('coachMate') : t('coachWarn', { w: t('cw')[loss >= 350 ? 3 : loss >= 250 ? 2 : loss >= 150 ? 1 : 0] })) + reply + '</p><div class="row"><button type="button" class="btn primary">' + t('coachBack') + '</button><button type="button" class="btn">' + t('coachGo') + '</button></div>';
    coachEl.addEventListener('pointerdown', e => e.stopPropagation());
    const bs = coachEl.querySelectorAll('button');
    bs[0].onclick = () => { const i = G.cur - 1; gotoPly(i); G.plies.length = i + 1; G.over = null; render(null); save(); next(); };
    bs[1].onclick = done;
    board.appendChild(coachEl); bs[0].focus();
    arrows.innerHTML = arrow(a.move, 'var(--bad)', false, '', 0.9);
    sfx('king');
  };
  ask({ depth: 10, time: 450 }, 1, rA => {
    if (seq !== turnSeq) return;
    const a = rA.lines[0]; if (!a) return done();
    if (sBest != null) return verdict(sBest, a);
    ask({ depth: 10, time: 450 }, 1, rB => { if (seq !== turnSeq) return; const b = rB.lines[0]; if (!b) return done(); verdict(b.score, a); }, null, G.cur - 1);
  });
}

/* ---------- Analysis after the game ---------- */
function plyLabel(k) {
  const no = 1 + Math.floor((k - 1 + (sideAt(0) === -1 ? 1 : 0)) / 2);
  return no + (sideAt(k - 1) === 1 ? '. ' : '... ') + G.plies[k].san;
}
function analyse() {
  if (!G.over || job) return;
  const seq = turnSeq, n = last(), V = [], BM = [], out = $('#anOut'); let i = 0;
  const clip = v => Math.max(-1500, Math.min(1500, v));
  const fin = () => {
    const loss = [0]; for (let k = 1; k <= n; k++) loss[k] = Math.max(0, clip(V[k - 1]) + clip(V[k]));
    const rows = (G.opp === 'cpu' ? [G.human] : [1, -1]).map(sd => {
      let worst = 0, best = 0, bg = -1e9, low = 0, bl = 0, mi = 0, sum = 0, cnt = 0, okN = 0;
      for (let k = 1; k <= n; k++) {
        if (sideAt(k - 1) !== sd) continue;
        cnt++; sum += loss[k]; if (loss[k] < 40) okN++; if (loss[k] >= 150) bl++; else if (loss[k] >= 70) mi++;
        if (loss[k] >= 40 && (!worst || loss[k] > loss[worst])) worst = k;
        if (!low || loss[k] < loss[low]) low = k;
        const gain = -clip(V[k]) - (k >= 3 ? -clip(V[k - 2]) : 0);
        if (loss[k] <= 25 && gain > bg) { bg = gain; best = k; }
      }
      const bm = worst ? BM[worst - 1] : null, better = bm && bm.k !== G.plies[worst].m.k ? mvStr(bm) : '';
      return { sd, best: best || low, worst, better, bl, mi, avg: cnt ? sum / cnt : 0, ftr: cnt ? Math.round(100 * okN / cnt) : 100 };
    });
    G.an = { loss, rows }; renderMoves();
  };
  const step = () => {
    if (seq !== turnSeq) { out.textContent = ''; return; }
    if (i > n) return fin();
    out.textContent = t('anBusy', { a: i, b: n });
    ask({ depth: 10, time: 300 }, 1, r => {
      if (seq !== turnSeq) return;
      const l = r.lines[0];
      if (l) { V[i] = l.score; BM[i] = l.move; } else { V[i] = G.give ? E.MATE : -E.MATE; BM[i] = null; }   // nothing to move there
      i++; step();
    }, null, i);
  };
  step();
}
function renderAnalysis() {
  const out = $('#anOut'); $('#bAnalyse').hidden = !G.over;
  if (!G.an) { if (!job) out.textContent = ''; return; }
  out.innerHTML = G.an.rows.map(r => '<div class="an"><b>' + (G.opp === 'cpu' ? t('anYou') : colName(r.sd)) + '</b>'
    + (r.best ? '<a data-i="' + r.best + '" href="#">' + t('anBest') + ': <span>' + plyLabel(r.best) + '</span></a>' : '')
    + (r.worst ? '<a data-i="' + r.worst + '" href="#">' + t(isNerd() ? 'anRoot' : 'anWorst') + ': <span>' + plyLabel(r.worst) + (G.an.loss[r.worst] >= 150 ? '??' : '?') + '</span> ' + t('anCost', { x: (G.an.loss[r.worst] / 100).toFixed(1) }) + (r.better ? ', ' + t('anBetter', { m: r.better }) : '') + '</a>' : '<span>' + t('anNone') + '</span>')
    + '<small>' + t('anSum', { f: r.ftr, b: r.bl, m: r.mi, x: (r.avg / 100).toFixed(2) }) + '</small></div>').join('');
}

/* ---------- Sound (synthesised, no files) ---------- */
let ac = null;
function sfx(kind) {
  if (!S.sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const tone = (f, at, d, type, v) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(v, ac.currentTime + at); g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + d); o.connect(g); g.connect(ac.destination); o.start(ac.currentTime + at); o.stop(ac.currentTime + at + d + 0.02); };
    if (isNerd()) {   // 8-bit: square waves and a little tune when the game is decided
      const sq = (f, at, d) => tone(f, at, d, 'square', 0.05);
      if (kind === 'move') sq(523, 0, 0.04);
      else if (kind === 'cap') { sq(196, 0, 0.05); sq(131, 0.05, 0.08); }
      else if (kind === 'king') { sq(784, 0, 0.05); sq(1047, 0.06, 0.05); sq(1319, 0.12, 0.09); }
      else if (kind === 'win') [523, 659, 784, 1047, 784, 1047, 1319, 1568].forEach((f, i) => sq(f, i * 0.1, i === 7 ? 0.35 : 0.09));
      else if (kind === 'end') [392, 330, 262].forEach((f, i) => sq(f, i * 0.14, 0.13));
      return;
    }
    if (kind === 'win') kind = 'end';
    if (kind === 'move') tone(240, 0, 0.07, 'triangle', 0.12);
    else if (kind === 'cap') { tone(150, 0, 0.09, 'square', 0.06); tone(95, 0.03, 0.1, 'triangle', 0.12); }
    else if (kind === 'king') { tone(660, 0, 0.08, 'triangle', 0.1); tone(880, 0.09, 0.12, 'triangle', 0.1); }
    else if (kind === 'end') { tone(523, 0, 0.14, 'triangle', 0.1); tone(659, 0.14, 0.14, 'triangle', 0.1); tone(784, 0.28, 0.3, 'triangle', 0.1); }
  } catch (e) {}
}

/* ---------- Board ---------- */
function disp(s) { const c = E.col(s), r = E.row(s); return [G.flip ? NN - 1 - c : c, G.flip ? NN - 1 - r : r]; }
/* A capture can be stepped through: sel is the piece, part the squares it has landed on so far */
function curSq() { return part.length ? part[part.length - 1] : sel; }
function cands() { return sel < 0 ? [] : LM.filter(m => m.from === sel && part.every((q, i) => m.path[i] === q)); }
function paintMarks() {
  const lm = G.plies[G.cur].m, can = canMove(), C = cands(), k = part.length, cur = curSq(), must = can && S.must && mustCap();
  const tg = {}; if (sel >= 0 && S.dots) for (const m of C) { const v = m.caps.length ? 2 : 1; tg[m.to] = v; if (m.path[k] != null) tg[m.path[k]] = v; }
  const mov = {}; if (can) for (const m of LM) mov[m.from] = 1;
  const taken = {}; if (k && C.length) C[0].caps.slice(0, k).forEach(c => { taken[c] = 1; });
  const th = S.threat && isNerd(), tw = th ? E.threat(1) : [], tb = th ? E.threat(-1) : [];
  const hp = {}; if (hint && hint.lines && S.hd === 1) hint.lines.slice(0, S.hc).forEach(l => { hp[l.move.from] = 1; });
  for (let s = 0; s < sqEl.length; s++) {
    const c = sqEl[s].classList;
    c.toggle('last', !!lm && (s === lm.from || s === lm.to)); c.toggle('sel', sel >= 0 && s === cur);
    c.toggle('tgt', !!tg[s]); c.toggle('cap', tg[s] === 2); c.toggle('near', s === near); c.toggle('own', !!mov[s] || (k > 0 && s === cur));
    c.toggle('must', must && !!mov[s] && sel < 0); c.toggle('taken', !!taken[s]); c.toggle('hintp', !!hp[s]); c.toggle('xsq', !!(expl && expl.x && expl.x[s]));
    c.toggle('thw', tw.indexOf(s) >= 0); c.toggle('thb', tb.indexOf(s) >= 0);
  }
}
function renderBoard(anim) {
  const k = part.length, cur = curSq(), fly = k > 0 && sel >= 0, ply = G.plies[G.cur], out = {};
  if (S.caught && ply.m && !fly) ply.m.caps.forEach((c, i) => { out[c] = ply.cp[i]; });
  for (let s = 0; s < sqEl.length; s++) {
    const el = sqEl[s], d = disp(s); let p = E.at(s); const gone = p ? 0 : out[s] || 0;
    if (fly) { if (s === sel) p = 0; if (s === cur) p = E.at(sel); }
    el.style.gridColumn = d[0] + 1; el.style.gridRow = d[1] + 1;
    el.firstChild.textContent = S.nums ? s + 1 : '';
    el.lastChild.innerHTML = p ? pieceHtml(p) : gone ? caughtHtml(gone) : '';
    el.setAttribute('aria-label', (s + 1) + (p ? ', ' + colName(p > 0 ? 1 : -1).toLowerCase() + ' ' + t('pieces')[Math.abs(p)] : gone ? ', ' + t('wasCaught') + ': ' + colName(gone > 0 ? 1 : -1).toLowerCase() + ' ' + t('pieces')[Math.abs(gone)] : ''));
    el.classList.remove('lift', 'flash');
  }
  paintMarks();
  if (anim && !matchMedia('(prefers-reduced-motion:reduce)').matches) animate(anim);
}
/* The piece hops along the squares it landed on; each captured piece fades as it is passed, or gets its cross then */
function animate(an) {
  const m = an.m, rest = m.path.slice(an.skip), start = an.skip ? m.path[an.skip - 1] : m.from, sz = board.clientWidth / NN, to = disp(m.to), dest = sqEl[m.to];
  const pc = dest.lastChild.firstChild, total = animMs * rest.length;
  if (pc && an.slide && pc.animate) {
    const pts = [start].concat(rest).map(q => { const d = disp(q); return { transform: 'translate(' + (d[0] - to[0]) * sz + 'px,' + (d[1] - to[1]) * sz + 'px)' }; });
    dest.style.zIndex = 4;
    pc.animate(pts, { duration: total, easing: rest.length > 1 ? 'linear' : 'ease-out' });
    setTimeout(() => { dest.style.zIndex = ''; }, total + 30);
  }
  m.caps.forEach((c, i) => {
    if (i < an.skip) return;
    const h = sqEl[c].lastChild, delay = an.slide ? Math.round((i - an.skip + 0.7) * animMs) : 0;
    if (S.caught) { const x = h.firstChild; if (x) { x.classList.add('going'); x.style.setProperty('--wait', delay + 'ms'); } return; }
    h.innerHTML = pieceHtml(an.capP[i]); const g = h.firstChild;
    g.classList.add('gone'); g.style.animationDelay = delay + 'ms';
    setTimeout(() => { if (g.parentNode === h) h.textContent = ''; }, delay + 300);
  });
}

/* Pointer: tap-tap or drag. While dragging, the nearest possible square lights up and the piece snaps to it. */
function sqAt(x, y) {
  const r = board.getBoundingClientRect(), s = r.width / NN, c = Math.floor((x - r.left) / s), w = Math.floor((y - r.top) / s);
  if (c < 0 || c >= NN || w < 0 || w >= NN) return -1;
  const bc = G.flip ? NN - 1 - c : c, br = G.flip ? NN - 1 - w : w;
  return (br + bc) % 2 ? br * (NN / 2) + (bc >> 1) : -1;
}
function flashMust() {
  const f = {}; LM.forEach(m => { f[m.from] = 1; });
  for (const s in f) sqEl[s].classList.add('must', 'flash');
  setTimeout(() => { for (const s in f) if (sqEl[s]) sqEl[s].classList.remove('flash'); paintMarks(); }, 1100);
}
/* A square was chosen (tap, drop or Enter): select a piece, take one step of a capture, or play the move */
function pick(sq, how) {
  if (sq < 0 || !canMove()) return false;
  const k = part.length;
  if (sel >= 0) {
    const C = cands(), step = C.filter(m => m.path[k] === sq), fin = C.filter(m => m.to === sq), one = L => L.length > 0 && L.every(m => m.k === L[0].k);
    if (one(fin) && step.every(m => m.k === fin[0].k)) { doMove(step.find(m => m.to === sq && m.path.length === k + 1) || fin[0], how); return true; }
    if (step.length) { part.push(sq); const R = cands(); if (one(R)) doMove(R[0], 'click'); else renderBoard(null); return true; }
    if (fin.length) { toast(t('pickPath')); return true; }
  }
  if (LM.some(m => m.from === sq)) { sel = sq; part = []; renderBoard(null); return true; }
  const had = sel >= 0; sel = -1; part = [];
  if (had) renderBoard(null); else paintMarks();
  if (E.at(sq) * E.side() > 0 && mustCap()) { toast(t('mustCapT')); flashMust(); }
  return false;
}
board.addEventListener('pointerdown', e => {
  if (e.button) return;
  if (clock.paused) { togglePause(); return; }
  const sq = sqAt(e.clientX, e.clientY); if (sq < 0 || !canMove()) return;
  e.preventDefault();
  const k = part.length, inFlight = sel >= 0 && k > 0 && sq === curSq(), target = sel >= 0 && cands().some(m => m.path[k] === sq || m.to === sq);
  if (inFlight || (!target && LM.some(m => m.from === sq))) {
    const was = !inFlight && sel === sq;
    if (!inFlight) { sel = sq; part = []; }
    near = -1; renderBoard(null);
    drag = { sq, x: e.clientX, y: e.clientY, moved: false, was, id: e.pointerId, touch: e.pointerType === 'touch' };
    try { board.setPointerCapture(e.pointerId); } catch (_) {}
  } else pick(sq, 'click');
});
board.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  if (!drag.moved) {
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 6) return;
    drag.moved = true; ghost = document.createElement('div'); ghost.className = 'ghost'; ghost.innerHTML = pieceHtml(E.at(sel)); board.appendChild(ghost); sqEl[drag.sq].classList.add('lift');
  }
  const r = board.getBoundingClientRect(), s = r.width / NN, gx = e.clientX, gy = e.clientY - (drag.touch ? s * 0.8 : 0), k = part.length, seen = {};
  ghost.style.transform = 'translate(' + (gx - r.left - board.clientLeft - s / 2) + 'px,' + (gy - r.top - board.clientTop - s / 2) + 'px) scale(' + (drag.touch ? 1.6 : 1.15) + ')';
  let best = -1, bd = s * 0.95;
  for (const m of cands()) for (const to of [m.to, m.path[k]]) {
    if (to == null || seen[to]) continue; seen[to] = 1;
    const d = disp(to), dist = Math.hypot(r.left + (d[0] + 0.5) * s - gx, r.top + (d[1] + 0.5) * s - gy);
    if (dist < bd) { bd = dist; best = to; }
  }
  if (best !== near) { near = best; paintMarks(); }
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const d = drag; drag = null;
  if (ghost) { ghost.remove(); ghost = null; }
  if (sqEl[d.sq]) sqEl[d.sq].classList.remove('lift');
  if (d.moved) { const to = near; near = -1; if (e.type === 'pointerup' && to >= 0) pick(to, 'drag'); else paintMarks(); }
  else if (d.was) { sel = -1; part = []; renderBoard(null); }
}
board.addEventListener('pointerup', endDrag); board.addEventListener('pointercancel', endDrag);
board.addEventListener('contextmenu', e => e.preventDefault());
board.addEventListener('keydown', e => {
  const el = e.target.closest('.sq.d'); if (!el) return;
  const s = +el.dataset.sq, d = disp(s), mv = { ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [d[1] % 2 ? 1 : -1, -1], ArrowDown: [d[1] % 2 ? 1 : -1, 1] }[e.key];
  if (mv) {
    e.preventDefault(); e.stopPropagation();
    let c = d[0] + mv[0]; const w = d[1] + mv[1];
    if (w < 0 || w >= NN) return;
    if (c < 0 || c >= NN) c = d[0] - mv[0];
    if (c < 0 || c >= NN) return;
    const bc = G.flip ? NN - 1 - c : c, br = G.flip ? NN - 1 - w : w, n = br * (NN / 2) + (bc >> 1);
    el.tabIndex = -1; sqEl[n].tabIndex = 0; sqEl[n].focus();
  } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(s, 'click'); if (sqEl[s]) sqEl[s].focus(); }
});

/* ---------- Hints ---------- */
function hintOk() { return LM.length && !cpuToMove() && !thinking && (G.cur < last() || !G.over); }
function askHint() {
  if (!hintOk()) { toast(t('hintNone')); return; }
  const need = Math.min(S.hc, LD.length);
  if (hint && !hint.busy && hint.lines.length >= need) { renderHint(); return; }
  if (pre && pre.seq === turnSeq && need === 1) { hint = { lines: pre.lines }; countHint(); renderHint(); return; }
  hint = { busy: true }; renderHint();
  const seq = turnSeq;
  ask({ depth: 14, time: 1200, tree: treeStart() }, need, r => {
    if (seq !== turnSeq) return;
    hint = { lines: r.lines }; countHint();
    if (r.lines[0]) setEval(E.side() === 1 ? r.lines[0].score : -r.lines[0].score);
    renderHint();
  }, treeInfo);
}
function countHint() { if (G.hinted.indexOf(G.cur) < 0) { G.hinted.push(G.cur); G.hints++; save(); } }
/* An arrow along the squares a move lands on */
function arrow(m, col, dashed, label, op) {
  const P = [m.from].concat(m.path).map(q => { const d = disp(q); return [d[0] * 100 + 50, d[1] * 100 + 50]; }), n = P.length;
  const unit = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; };
  const u0 = unit(P[0], P[1]), u1 = unit(P[n - 2], P[n - 1]), sx = P[0][0] + u0[0] * 24, sy = P[0][1] + u0[1] * 24, x2 = P[n - 1][0], y2 = P[n - 1][1], ex = x2 - u1[0] * 34, ey = y2 - u1[1] * 34, w = dashed ? 11 : 15;
  const line = [[sx, sy]].concat(P.slice(1, n - 1)).concat([[ex, ey]]).map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ');
  let h = '<g opacity="' + op + '"><polyline points="' + line + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dashed ? ' stroke-dasharray="4 20"' : '') + '/>';
  h += '<polygon fill="' + col + '" points="' + (x2 - u1[0] * 8) + ',' + (y2 - u1[1] * 8) + ' ' + (ex - u1[1] * 24) + ',' + (ey + u1[0] * 24) + ' ' + (ex + u1[1] * 24) + ',' + (ey - u1[0] * 24) + '"/>';
  if (label) h += '<circle cx="' + sx + '" cy="' + sy + '" r="17" fill="' + col + '"/><text x="' + sx + '" y="' + (sy + 7) + '" text-anchor="middle" font-size="22" font-weight="700" font-family="var(--font-mono)" fill="#fff">' + label + '</text>';
  return h + '</g>';
}
function cpuMoved() { return G.cur > 0 && (G.opp === 'demo' || (G.opp === 'cpu' && sideAt(G.cur - 1) !== G.human)); }
function renderHint() {
  const out = $('#hintOut'); let svg = '', html = '';
  $$('#hintTicks span').forEach((s, i) => s.classList.toggle('on', i + 1 === S.hd));
  $('#hintUsed').textContent = G.hints ? t('hintUsed', { n: G.hints }) : '';
  $('#bHintOff').disabled = !hint;
  if (!hint) html = '<p class="hint">' + t('hintIdle') + '</p>';
  else if (hint.busy) html = t('hintBusy') + '<span class="think"></span>';
  else if (!hint.lines.length) html = t('hintNone');
  else {
    const cols = ['var(--arr1)', 'var(--alt2)', 'var(--alt3)'];
    hint.lines.slice(0, S.hc).forEach((ln, i) => {
      const n = S.hd === 2 ? 1 : S.hd === 3 ? 2 : 5;
      if (S.hd === 1) { html += '<div class="ln"><i></i><span>' + t('hintPiece', { p: t('pieces')[Math.abs(E.at(ln.move.from))] || t('pieces')[1], s: '<b>' + (ln.move.from + 1) + '</b>' }) + '</span></div>'; return; }
      const pv = ln.pv.slice(0, n);
      html += '<div class="ln"><i></i><b>' + pv.map(mvStr).join(' ') + '</b><small>' + fmtScore(ln.score) + '</small></div>';
      const steps = i === 0 ? pv.length : 1;
      for (let k = 0; k < steps; k++) svg += arrow(pv[k], cols[i], k % 2 === 1, steps > 2 ? k + 1 : '', k === 0 ? 0.9 : 0.6);
    });
  }
  if (!svg && S.arrow && cpuMoved() && !coachEl) svg = arrow(G.plies[G.cur].m, 'var(--alt2)', false, '', 0.55);
  out.innerHTML = html; arrows.innerHTML = svg; paintMarks();
}

/* ---------- Evaluation bar ---------- */
function setEval(w) { evalW = w; drawEval(); }
function drawEval() {
  const el = $('#evalbar'); el.hidden = !S.evalbar; if (!S.evalbar) return;
  el.classList.toggle('flip', G.flip);
  const w = evalW == null ? 0 : evalW, pct = w > E.MATE - 200 ? 100 : w < -E.MATE + 200 ? 0 : 50 + 50 * (2 / (1 + Math.exp(-w / 220)) - 1);
  el.firstChild.style.height = pct + '%'; el.lastChild.textContent = evalW == null ? '' : fmtScore(w);
}

/* ---------- Rendering ---------- */
function resultText() {
  const o = G.over, win = o.r === 'w' ? 1 : -1, v = { c: colName(win), l: colName(-win) };
  if (o.why === 'wipe' || o.why === 'block') return t((o.why === 'wipe' ? 'rWipe' : 'rBlock') + (G.give ? 'G' : ''), v);
  if (o.why === 'time') return t('rTime', v);
  if (o.why === 'resign') return t('rResign', v);
  return t({ moves: 'rMoves', rep: 'rRep', endg: 'rEndg', agree: 'rAgree' }[o.why]);
}
/* ---------- Why did the game end: written out, and the stuck pieces marked on the board ---------- */
let expl = null;
function explain() {
  const o = G.over, sd = E.side(), win = o.r === 'w' ? 1 : -1, res = { html: '', x: {} };
  const key = o.why === 'wipe' || o.why === 'block' ? (o.why === 'wipe' ? 'xWipe' : 'xBlock') + (G.give ? 'G' : '') : { moves: 'xMoves', rep: 'xRep', endg: 'xEndg', time: 'xTime', resign: 'xResign', agree: 'xAgree' }[o.why];
  res.html = '<p>' + t(key, { s: colName(sd), l: colName(-win), c: colName(win) }) + '</p>';
  if (o.why === 'block' && !LM.length) for (let s = 0; s < sqEl.length; s++) if (E.at(s) * sd > 0) res.x[s] = 1;
  return res;
}
function drawExplain() {
  const el = $('#explain'); el.hidden = !expl; $('#bWhy').setAttribute('aria-expanded', !!expl);
  if (!expl) return;
  expl = explain(); el.innerHTML = expl.html; paintMarks();
}
function toggleExplain() { if (!G.over) return; const was = expl; expl = expl ? null : {}; drawExplain(); if (was) paintMarks(); else $('#explain').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
function renderStatus() {
  const st = $('#status'), tx = $('#statusText'), sub = $('#statusSub'), atEnd = G.cur === last();
  st.classList.toggle('end', !!G.over && atEnd);
  if (G.over && atEnd) {
    tx.textContent = resultText();
    sub.textContent = G.shared ? resStr(G.over.r) : G.opp === 'cpu' ? (G.over.r === 'd' ? t('itsDraw') : (G.over.r === 'w') === (G.human === 1) ? t('youWin') : t('youLose')) : resStr(G.over.r);
  } else {
    if (coaching) tx.innerHTML = t('coachBusy') + '<span class="think"></span>';
    else if (thinking) tx.innerHTML = t('thinking') + '<span class="think"></span>';
    else tx.textContent = G.opp === 'cpu' && !cpuToMove() ? t('yourMove') + ' (' + colName(E.side()).toLowerCase() + ')' : t('toMove', { c: colName(E.side()) });
    sub.textContent = G.shared ? t('sharedGame') : !atEnd ? t('browsing', { a: G.cur, b: last() }) : !cpuToMove() && mustCap() ? t('mustCap') : isNerd() && curSet() === 'pixel' ? t('nerdCol') : cpuMoved() ? t('cpuPlayed', { m: G.plies[G.cur].san }) : G.cur ? t('moveNo', { n: Math.ceil(G.cur / 2) }) : G.give ? t('giveTag') : '';
  }
  $('#bWhy').hidden = !(G.over && atEnd); if (!(G.over && atEnd) && expl) { expl = null; $('#explain').hidden = true; }
  $('#bShare').hidden = !(G.over && atEnd) || G.shared;
  veil.hidden = !clock.paused; veil.textContent = t('paused');
  $('#bUndo').disabled = $('#bFirst').disabled = G.cur === 0; $('#bRedo').disabled = $('#bLast').disabled = atEnd;
  $('#bHint').disabled = $('#bHint2').disabled = !hintOk();
  $('#bPause').disabled = !(G.clockOn || G.opp === 'demo') || !!G.over || (G.opp !== 'demo' && G.plies.length < 2); $('#bPause i').textContent = clock.paused ? t('resume') : t('pause'); $('#bPause').classList.toggle('on', clock.paused);
  $('#bResign').disabled = $('#bDraw').disabled = G.opp === 'demo' || !!G.over || !atEnd || G.plies.length < 2;
}
function renderBars() {
  const c = E.count(), bot = G.flip ? -1 : 1, lead = (c.wm + 3 * c.wk) - (c.bm + 3 * c.bk);
  [['#barBot', bot], ['#barTop', -bot]].forEach(([id, s]) => {
    const bar = $(id); $('.dotc', bar).className = 'dotc' + (s === 1 ? '' : ' b');
    $('.who', bar).innerHTML = G.opp === 'human' ? colName(s) : G.opp === 'demo' ? t('computer') + ' <small>· ' + lvLabel(s) + '</small>' : s === G.human ? t(G.shared ? 'player' : 'you') : t('computer') + ' <small>· ' + lvLabel(s) + '</small>';
    const men = s === 1 ? c.wm : c.bm, kings = s === 1 ? c.wk : c.bk, d = lead * s;
    $('.cap', bar).innerHTML = pieceHtml(s) + '<b>' + men + '</b>' + (kings ? pieceHtml(2 * s) + '<b>' + kings + '</b>' : '') + (d > 0 ? '<b class="lead">+' + d + '</b>' : '');
  });
  drawClocks();
}
function renderMoves() {
  const el = $('#moves'); let h = '', no = 1;
  const blackFirst = sideAt(0) === -1;
  for (let i = 1; i <= last(); i++) {
    const white = sideAt(i - 1) === 1;
    if (white || i === 1) h += '<span class="n">' + no + '.</span>';
    if (i === 1 && blackFirst) h += '<span class="m">...</span>';
    h += '<span class="m' + (i === G.cur ? ' cur' : i > G.cur ? ' fut' : '') + '" data-i="' + i + '">' + G.plies[i].san + (G.an && G.an.loss[i] >= 150 ? '??' : G.an && G.an.loss[i] >= 70 ? '?' : '') + '</span>';
    if (!white) no++;
  }
  el.innerHTML = h;
  const c = $('.cur', el); if (c) el.scrollTop = Math.max(0, c.offsetTop - el.offsetTop - el.clientHeight / 2);
  renderAnalysis();
}
function renderStats() {
  const st = S.stats[statKey()] || { w: 0, d: 0, l: 0 };
  $('#stat').innerHTML = '<div><b>' + st.w + '</b><span>' + t('won') + '</span></div><div><b>' + st.d + '</b><span>' + t('drawn') + '</span></div><div><b>' + st.l + '</b><span>' + t('lost') + '</span></div>';
  $('#statLv').textContent = (useCustom(1) ? t('custom7') : t('level') + ' ' + lvFor(1) + ' · ' + t('lv')[lvFor(1)]) + ' · ' + G.size + '×' + G.size + (G.give ? ' · ' + t('giveTag') : '');
}
function renderRules() {
  const L = t('rules').slice(); if (G.give) L[5] = t('rulesGive');
  $('#rules').innerHTML = L.map(x => '<li>' + x + '</li>').join('');
}
function render(anim) { renderBoard(anim); renderBars(); renderStatus(); renderMoves(); renderHint(); drawEval(); renderStats(); drawExplain(); }

/* ---------- Settings panel ---------- */
function renderSettings() {
  $$('#segOpp button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === S.opp));
  $$('#segColor button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === S.color));
  $$('#segSize button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === S.size));
  $('#sizeNote').textContent = t(S.size === 8 ? 'sizeNote8' : 'sizeNote10'); $('#oGive').checked = S.give;
  $('#lvWrap').hidden = S.opp === 'human'; $('#fldColor').hidden = S.opp !== 'cpu'; $('#fldLv2').hidden = S.opp !== 'demo';
  $('[data-step="lv2"] output').textContent = S.level2 + ' · ' + t('lv')[S.level2]; $('#oCoach').checked = S.coach; $('label[for="oCoach"]').textContent = t(isNerd() ? 'oCoachN' : 'oCoach'); $('#oArrow').checked = S.arrow;
  $('#selThink').innerHTML = [0, 1, 2, 3, 5, 10, 20, 30].map(v => '<option value="' + v + '"' + (v === S.think ? ' selected' : '') + '>' + (v ? v + ' s' : t('thinkAuto')) + '</option>').join(''); $('#fldThink').hidden = $('#thinkNote').hidden = S.opp === 'human';
  const lvs = maxLv() === 7 ? [1, 2, 3, 4, 5, 6, 7] : [1, 2, 3, 4, 5, 6], curLv = Math.min(S.level, maxLv());
  $('#levels').style.gridTemplateColumns = 'repeat(' + lvs.length + ',1fr)';
  $('#levels').innerHTML = lvs.map(i => '<button type="button" class="lv" data-lv="' + i + '" aria-pressed="' + (i === curLv) + '" title="' + t('level') + ' ' + i + '">' + lvIcon(i) + '<span>' + t('lv')[i] + '</span></button>').join('');
  $('#oThreat').checked = S.threat; $('#kUse').checked = S.custom;
  $$('[data-k]').forEach(inp => { const k = inp.dataset.k; inp.value = S[k]; inp.nextElementSibling.textContent = k === 'ct' ? (S.ct / 10).toFixed(1) + ' s' : k === 'cr' ? S.cr + '%' : S[k]; });
  $('#lvDesc').textContent = t('lvd')[curLv]; $('#lvName').textContent = S.opp === 'cpu' ? t('level') + ' ' + curLv + '/6' : S.opp === 'demo' ? t('white') + ' ' + curLv + ' · ' + t('black') + ' ' + S.level2 : '';
  $('#selClock').innerHTML = CLOCKS.map(c => { const p = c.split('+'); return '<option value="' + c + '"' + (c === S.clk ? ' selected' : '') + '>' + (c === 'off' ? t('noClock') : c === 'custom' ? t('custom') : p[0] + ' ' + t('minShort') + (+p[1] ? ' + ' + p[1] + ' s' : '') + (c === '10+0' ? ' (' + t('std') + ')' : '')) + '</option>'; }).join('');
  $('#clockCustom').hidden = S.clk !== 'custom';
  $('[data-step="min"] output').textContent = S.min + ' ' + t('minShort'); $('[data-step="inc"] output').textContent = S.inc + ' s'; $('[data-step="hc"] output').textContent = S.hc;
  $('#rngHint').value = S.hd;
  $('#oSound').checked = S.sound; $('#oDots').checked = S.dots; $('#oMust').checked = S.must; $('#oCaught').checked = S.caught; $('#oNums').checked = S.nums; $('#oEval').checked = S.evalbar; $('#cli').placeholder = t('cliPh');
  $('#selSet').innerHTML = ['auto', 'classic', 'pixel', 'letters'].map(v => '<option value="' + v + '"' + (v === S.set ? ' selected' : '') + '>' + t('set' + v[0].toUpperCase() + v.slice(1)) + '</option>').join('');
}
function applyLang() {
  root.lang = S.lang; document.title = t('title');
  $$('[data-i18n]').forEach(e => { e.textContent = t(e.dataset.i18n); });
  $$('[data-i18n-html]').forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
  $$('[data-i18n-title]').forEach(e => { e.title = t(e.dataset.i18nTitle); });
  $$('[data-i18n-aria]').forEach(e => { e.setAttribute('aria-label', t(e.dataset.i18nAria)); });
  $$('[data-lang-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.langSet === S.lang));
  renderSettings(); if (ready) { renderRules(); render(null); }
}
/* Nerd mode: a command line for the engine */
$('#cli').addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const raw = e.target.value.trim(); e.target.value = ''; if (!raw) return;
  log('$ ' + raw);
  const a = raw.split(/\s+/), c = a[0].toLowerCase();
  if (c === 'help') log(t('cliHelp'));
  else if (c === 'sudo' && a[1] === 'unlock') { S.secret = true; save(); renderSettings(); log(t('cliUnlock')); }
  else if (c === 'sudo') log(t('cliSudo')); else if (c === 'xyzzy') log(t('cliXyzzy')); else if (c === 'whoami') log(t('cliWho')); else if (c === 'exit' || c === 'quit') log(t('cliExit'));
  else if (c === 'about') log(t('cliAbout')); else if (c === 'kaizen') log(t('cliKaizen')); else if (c === 'gemba') log(t('cliGemba')); else if (c === 'pdca') log(t('cliPdca')); else if (c === '5s') log(t('cli5s'));
  else if (c === 'undo') undo(); else if (c === 'redo') redo(); else if (c === 'flip') $('#bFlip').click(); else if (c === 'new') newGame(); else if (c === 'hint' || c === 'go') askHint();
  else if (c === 'fen') log(G.plies[G.cur].fen);
  else if (c === 'eval') log('static eval (side to move): ' + fmtScore(E.evaluate()));
  else if (c === 'moves') log(LD.map(m => E.note(m, LD)).join(' ') || '-');
  else if (c === 'level' && +a[1] >= 1 && +a[1] <= 6) { S.level = +a[1]; renderSettings(); renderBars(); renderStats(); save(); log('level ' + S.level + ' ' + t('lv')[S.level]); }
  else if (c === 'perft' && +a[1] >= 1 && +a[1] <= 8) { const t0 = performance.now(), n = E.perft(+a[1]); log('perft(' + a[1] + ') = ' + n + ' in ' + Math.round(performance.now() - t0) + ' ms'); }
  else if (c === 'board') { let o = ''; for (let r = 0; r < NN; r++) { for (let f = 0; f < NN; f++) o += (r + f) % 2 ? ' ' + 'Xx.oO'[E.at(r * (NN / 2) + (f >> 1)) + 2] : '  '; o += '\n'; } log(o + 'o O = ' + t('white').toLowerCase() + ' · x X = ' + t('black').toLowerCase()); }
  else {
    const m = /^\d+\s*[-x]\s*\d+(\s*x\s*\d+)*$/i.test(raw) ? E.find(raw) : null;
    if (m && canMove()) doMove(m, 'click'); else log(t('cliBad') + raw);
  }
});

/* ---------- Sharing: the whole game lives in the part of the link after #, which browsers never send to a server ---------- */
const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwx';      // one character per square
function encMoves(n) { return G.plies.slice(1, n + 1).map(p => { const a = (p.san.match(/\d+/g) || []).map(q => AB[q - 1]).join(''); return a.length > 2 ? '-' + a + '-' : a; }).join(''); }
function decMoves(s) {
  const out = []; let i = 0;
  while (i < s.length && out.length < 2000) {
    let chunk;
    if (s[i] === '-') { const j = s.indexOf('-', i + 1); if (j < 0) break; chunk = s.slice(i + 1, j); i = j + 1; } else { chunk = s.slice(i, i + 2); i += 2; }
    const a = chunk.split('').map(ch => AB.indexOf(ch) + 1); if (a.length < 2 || a.indexOf(0) >= 0) break;
    out.push(a);
  }
  return out;
}
function shareUrl(res) {
  const p = new URLSearchParams(), n = res ? last() : G.cur;
  if (G.size === 8 || G.give) p.set('v', (G.size === 8 ? 's' : 'i') + (G.give ? 'g' : ''));
  if (!isStart()) p.set('f', G.plies[0].fen);
  p.set('m', encMoves(n));
  p.set('o', G.opp === 'cpu' ? 'c' + S.level + (G.human === 1 ? 'w' : 'b') : G.opp === 'demo' ? 'd' + S.level + S.level2 : 'h');
  if (G.clockOn) { p.set('t', G.min + '-' + G.inc); const c = n === last() ? clock.t : G.plies[n].t; p.set('k', Math.round(c[0] / 1000) + '-' + Math.round(c[1] / 1000)); }
  if (res && G.over) { p.set('r', G.over.why + '.' + G.over.r); p.set('h', G.hints); }
  return location.origin + location.pathname + '#' + p.toString();
}
function shareResult() {
  if (!G.over) return;
  const z = Math.ceil(last() / 2), h = G.hints ? t('shHints', { k: G.hints }) : t('shNoHint'), v = { n: S.level, l: t('lv')[S.level], z, h, r: resStr(G.over.r) };
  const line = G.opp !== 'cpu' ? t('sh2p', v) : G.over.r === 'd' ? t('shDraw', v) : (G.over.r === 'w') === (G.human === 1) ? t('shWon', v) : t('shLost', v);
  const url = shareUrl(true), text = line + ' ' + t('shSee');
  if (navigator.share && matchMedia('(pointer:coarse)').matches) navigator.share({ title: 'SlyCheckers', text, url }).catch(() => {});
  else copy(text + ' ' + url + '\n' + t('shBy'), t('resCopied'));
}
function fromShare(hash) {
  const p = new URLSearchParams(String(hash).replace(/^#/, ''));
  if (!p.has('m') && !p.has('f')) return null;
  const v = p.get('v') || 'i', o = p.get('o') || 'c3w', tt = (p.get('t') || '').split('-').map(Number), k = (p.get('k') || '').split('-').map(Number);
  const g = { size: v[0] === 's' ? 8 : 10, give: v.indexOf('g') > 0, f: p.get('f') || '', us: decMoves(p.get('m') || ''), opp: o[0] === 'h' ? 'human' : o[0] === 'd' ? 'demo' : 'cpu', human: o[2] === 'b' ? -1 : 1, clockOn: tt.length === 2 && tt[0] > 0, min: Math.min(180, tt[0] || 10), inc: Math.min(60, tt[1] || 0) };
  g.flip = g.opp === 'cpu' && g.human === -1;
  const rr = (p.get('r') || '').split('.');
  if (rr.length === 2 && WHYS.indexOf(rr[0]) >= 0 && 'wbd'.indexOf(rr[1]) >= 0 && rr[1].length === 1) { g.over = { r: rr[1], why: rr[0] }; g.shared = true; g.counted = true; g.hints = Math.max(0, Math.min(999, parseInt(p.get('h'), 10) || 0)); }
  const built = buildGame(g); if (!built) return null;
  if (o[0] !== 'h' && +o[1] >= 1 && +o[1] <= 6) S.level = +o[1];
  if (o[0] === 'd' && +o[2] >= 1 && +o[2] <= 6) S.level2 = +o[2];
  if (built.clockOn && k.length === 2 && k[0] >= 0 && k[1] >= 0) built.plies.forEach(x => { x.t = [k[0] * 1000, k[1] * 1000]; });
  S.opp = built.opp; S.size = built.size; S.give = built.give;
  return built;
}
/* PDN: the usual file format for draughts games */
function pdn() {
  const d = new Date(), names = s => G.opp === 'human' ? (s === 1 ? 'White' : 'Black') : G.opp === 'cpu' && s === G.human ? 'Player' : 'SlyCheckers level ' + lvFor(s) + ' (' + T.en.lv[lvFor(s)] + ')';
  const res = G.over && G.cur === last() ? resStr(G.over.r) : '*';
  let h = '[Event "SlyCheckers' + (G.give ? ' (giveaway)' : '') + '"]\n[Site "slysolutions.nl/checkers"]\n[Date "' + d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0') + '"]\n[White "' + names(1) + '"]\n[Black "' + names(-1) + '"]\n[Result "' + res + '"]\n[GameType "' + (G.size === 8 ? '26,W,8,8,N2,0' : '20') + '"]\n';
  if (G.clockOn) h += '[TimeControl "' + G.min * 60 + (G.inc ? '+' + G.inc : '') + '"]\n';
  if (!isStart()) h += '[FEN "' + G.plies[0].fen + '"]\n';
  let no = 1, body = '';
  for (let i = 1; i <= last(); i++) { const w = sideAt(i - 1) === 1; if (w) body += no + '. '; else if (i === 1) body += no + '... '; body += G.plies[i].san + ' '; if (!w) no++; }
  return h + '\n' + body + res + '\n';
}
function copy(text, msg) {
  const done = () => toast(msg || t('copied'));
  const fb = () => { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} ta.remove(); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fb); else fb();
}
let toastT; function toast(msg) { let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); } el.textContent = msg; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { el.hidden = true; }, 3200); }

/* ---------- Controls ---------- */
function togglePause() {
  if (!(G.clockOn || G.opp === 'demo') || G.over) return; clock.paused = !clock.paused; clock.last = performance.now();
  if (G.opp === 'demo' && clock.paused) { turnSeq++; cancelJob(); thinking = false; }
  if (!clock.paused && G.opp === 'demo' && G.cur < last()) { gotoPly(last()); return; }
  renderStatus(); paintMarks(); drawClocks(); if (!clock.paused && !thinking && !job) next();
}
function twoStep(btn, key, sureKey, fn, need) {
  let armed = 0;
  btn.addEventListener('click', () => {
    const lab = btn.querySelector('i') || btn;
    if (need() && !armed) { armed = setTimeout(() => { armed = 0; lab.textContent = t(key); }, 3000); lab.textContent = t(sureKey); return; }
    clearTimeout(armed); armed = 0; lab.textContent = t(key); fn();
  });
}
$('#bUndo').onclick = undo; $('#bRedo').onclick = redo;
$('#bFirst').onclick = () => { let i = 0; while (i < last() && !humanTurn(i)) i++; gotoPly(i); };
$('#bLast').onclick = () => gotoPly(last());
$('#bFlip').onclick = () => { G.flip = !G.flip; render(null); save(); };
$('#bHint').onclick = $('#bHint2').onclick = askHint;
$('#bHintOff').onclick = () => { hint = null; renderHint(); };
$('#bPause').onclick = togglePause;
twoStep($('#bResign'), 'resign', 'sure', () => {
  if (G.over || G.cur !== last()) return;
  const loser = G.opp === 'cpu' ? G.human : E.side(); turnSeq++;
  G.over = { r: loser === 1 ? 'b' : 'w', why: 'resign' }; sfx('end'); finish();
}, () => true);
twoStep($('#bNew'), 'newGame', 'newSure', () => newGame(), () => G.plies.length > 2 && !G.over);
$('#bDraw').onclick = () => {
  if (G.over || G.cur !== last()) return;
  if (G.opp === 'cpu' && !(cpuScore != null && (cpuScore < -40 || (Math.abs(cpuScore) < 25 && G.plies.length > 70)))) { toast(t('drawNo')); return; }
  if (G.opp === 'cpu') toast(t('drawYes'));
  turnSeq++; G.over = { r: 'd', why: 'agree' }; sfx('end'); finish();
};
const segSet = (id, key, num) => { $(id).onclick = e => { const b = e.target.closest('button'); if (!b) return; S[key] = num ? +b.dataset.v : b.dataset.v; renderSettings(); save(); }; };
segSet('#segOpp', 'opp'); segSet('#segColor', 'color'); segSet('#segSize', 'size', true);
$('#oGive').onchange = e => { S.give = e.target.checked; save(); };
$('#levels').onclick = e => { const b = e.target.closest('.lv'); if (!b) return; S.level = +b.dataset.lv; renderSettings(); renderBars(); renderStats(); save(); };
$('#selClock').onchange = e => { S.clk = e.target.value; renderSettings(); save(); };
$$('.step').forEach(st => st.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = +b.dataset.d, k = st.dataset.step;
  if (k === 'min') S.min = Math.max(1, Math.min(180, S.min + d * (S.min >= 20 && !(S.min === 20 && d < 0) ? 5 : 1)));
  if (k === 'lv2') { S.level2 = Math.max(1, Math.min(6, S.level2 + d)); if (ready) renderBars(); }
  if (k === 'inc') S.inc = Math.max(0, Math.min(60, S.inc + d));
  if (k === 'hc') { S.hc = Math.max(1, Math.min(3, S.hc + d)); if (hint && (hint.busy || hint.lines.length < Math.min(S.hc, LD.length))) askHint(); else renderHint(); }
  renderSettings(); save();
}));
$('#rngHint').oninput = e => { S.hd = +e.target.value; renderHint(); save(); };
$('#oSound').onchange = e => { S.sound = e.target.checked; save(); if (S.sound) sfx('move'); };
$('#oDots').onchange = e => { S.dots = e.target.checked; paintMarks(); save(); };
$('#oMust').onchange = e => { S.must = e.target.checked; paintMarks(); save(); };
$('#oCaught').onchange = e => { S.caught = e.target.checked; renderBoard(null); save(); };
$('#oNums').onchange = e => { S.nums = e.target.checked; renderBoard(null); save(); };
$('#oEval').onchange = e => { S.evalbar = e.target.checked; drawEval(); save(); if (S.evalbar && !job && !thinking) bgEval(); };
$('#bShare').onclick = shareResult; $('#bWhy').onclick = toggleExplain;
$('#oCoach').onchange = e => { S.coach = e.target.checked; save(); if (S.coach && !job && !thinking && !coaching) bgEval(); };
$('#bAnalyse').onclick = analyse;
$('#oThreat').onchange = e => { S.threat = e.target.checked; paintMarks(); save(); };
$('#kUse').onchange = e => { S.custom = e.target.checked; renderBars(); renderStats(); save(); };
$$('[data-k]').forEach(inp => inp.addEventListener('input', () => { S[inp.dataset.k] = +inp.value; renderSettings(); save(); }));
$('#selThink').onchange = e => { S.think = +e.target.value; save(); };
$('#oArrow').onchange = e => { S.arrow = e.target.checked; renderHint(); save(); };
$('#anOut').onclick = e => { const a = e.target.closest('[data-i]'); if (!a) return; e.preventDefault(); gotoPly(+a.dataset.i); };
$('#selSet').onchange = e => { S.set = e.target.value; renderSettings(); render(null); save(); };
$('#moves').onclick = e => { const m = e.target.closest('[data-i]'); if (!m) return; const i = +m.dataset.i; gotoPly(humanTurn(i) || i === last() ? i : Math.min(i + 1, last())); };
$('#bLink').onclick = () => copy(shareUrl(), t('linkCopied'));
$('#bPgn').onclick = () => copy(pdn());
$('#bPgnDl').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([pdn()], { type: 'application/x-pdn' })); a.download = 'slycheckers.pdn'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
$('#bFenCopy').onclick = () => copy(G.plies[G.cur].fen);
$('#bFenLoad').onclick = () => { const v = $('#inFen').value.trim(); if (!v || !newGame({ f: v })) { load(); render(null); toast(t('badFen')); next(); } else $('#inFen').value = ''; };
$('#bStatReset').onclick = () => { S.stats = {}; renderStats(); save(); };
$('#bPerft').onclick = () => { const X = SlyCheckersEngine(); X.setRules({ size: G.size }); const t0 = performance.now(), n = X.perft(6), want = G.size === 8 ? 0 : 167140; log('perft(6) = ' + n + (want ? (n === want ? ' ok' : ' MISMATCH, expected ' + want) : '') + ' in ' + Math.round(performance.now() - t0) + ' ms'); };
$$('[data-lang-set]').forEach(b => b.addEventListener('click', () => { S.lang = b.dataset.langSet; applyLang(); save(); }));
const themeBtns = $$('[data-theme-set]');
function setTheme(th, store) {
  if (th === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', th);
  themeBtns.forEach(b => b.setAttribute('aria-pressed', b.dataset.themeSet === th));
  if (store) try { localStorage.setItem('bb_theme', JSON.stringify(th)); } catch (e) {}
  if (ready) { renderSettings(); render(null); }
}
themeBtns.forEach(b => b.addEventListener('click', () => setTheme(b.dataset.themeSet, true)));
document.addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
  if (e.key === 'ArrowLeft') { e.preventDefault(); undo(); } else if (e.key === 'ArrowRight') { e.preventDefault(); redo(); }
  else if (e.key === 'h' || e.key === 'H') askHint(); else if (e.key === 'f' || e.key === 'F') $('#bFlip').click();
});
document.addEventListener('visibilitychange', () => { if (document.hidden && G) save(); });
window.addEventListener('pagehide', () => { if (G) save(); });
window.addEventListener('hashchange', () => { const g = fromShare(location.hash); if (!g) { if (G) { load(); render(null); } return; } G = g; clearHash(); renderSettings(); startGame(); toast(t(g.shared ? 'loadedShared' : 'loaded')); });
function clearHash() { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} }

/* ---------- Start ---------- */
let saved = null;
try { saved = JSON.parse(localStorage.getItem(LS) || 'null'); } catch (e) {}
if (saved && saved.S) { for (const k in DEF) if (typeof saved.S[k] === typeof DEF[k]) S[k] = saved.S[k]; if (!(S.level >= 1 && S.level <= 7)) S.level = 3; if ([0, 1, 2, 3, 5, 10, 20, 30].indexOf(S.think) < 0) S.think = 0; if (!(S.level2 >= 1 && S.level2 <= 6)) S.level2 = 5; if (['cpu', 'human', 'demo'].indexOf(S.opp) < 0) S.opp = 'cpu'; if (CLOCKS.indexOf(S.clk) < 0) S.clk = '10+0'; if (S.size !== 8) S.size = 10; if (['nl', 'en'].indexOf(S.lang) < 0) S.lang = DEF.lang; }
setTheme(root.getAttribute('data-theme') || 'auto', false);
let msg = '';
const shared = fromShare(location.hash);
if (shared) { G = shared; clearHash(); msg = shared.shared ? 'loadedShared' : 'loaded'; }
else if (saved && saved.G) { try { G = buildGame(saved.G); if (G && G.plies.length > 1) msg = 'resumed'; } catch (e) { G = null; } }
applyLang();
log('SlyCheckers engine ready · own code, no libraries'); log('net: no requests to others · CSP default-src \'none\' · storage: localStorage only');
if (G) startGame(); else newGame();
if (msg) toast(t(msg));
/* The service worker (sw.js) says when a newer page has been stored: offer it, never reload by itself (a game may be on). */
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => {
  if (!e.data || e.data.type !== 'updated' || $('#updbtn')) return;
  const b = document.createElement('button'); b.id = 'updbtn'; b.type = 'button'; b.className = 'btn primary upd'; b.dataset.i18n = 'updReady'; b.textContent = t('updReady');
  b.addEventListener('click', () => location.reload()); document.body.appendChild(b);
});
window.SlyCheckersDebug = { E, get G() { return G; }, get S() { return S; }, pick, doMove, shareUrl, pdn };
})();
