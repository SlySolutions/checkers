# SlyCheckers

**Dammen tegen de computer, in de browser.**
Eén HTML-bestand: geen account, geen cookies, geen statistieken en er wordt niets naar wie dan ook gestuurd. Te installeren als app en werkt offline. Nederlands en Engels.

Live: **https://slysolutions.nl/checkers/** (sinds 18 december 2026).

*English: see [README.md](README.md). Ontwerpkeuzes: [docs/BESLISSINGEN.md](docs/BESLISSINGEN.md).*

## Wat het doet

- Internationaal dammen op 100 velden (20 schijven per speler), of een snel potje op 64 velden (12 schijven per speler) met dezelfde regels, zoals het in Brazilië gespeeld wordt.
- Weggevertje als extra: dezelfde regels, maar wie niet meer kan zetten, wint.
- Zes niveaus, van Schijf tot Dam. De lage niveaus kijken maar een of twee zetten vooruit en maken expres menselijke fouten; de hoge niveaus rekenen dieper en nemen meer tijd. De bedenktijd van de computer is ook zelf in te stellen.
- Drie manieren van spelen: tegen de computer, met twee spelers op één apparaat, of kijkmodus (computer tegen computer).
- Slepen of tikken. Alleen geldige zetten zijn mogelijk. Slaan is verplicht en de slag die de meeste stukken slaat gaat voor; de pagina wijst aan welke stukken moeten slaan. Een meerslag speel je door de landingsvelden een voor een aan te tikken, en hij maakt zichzelf af zodra er nog maar één uitkomst over is.
- Geslagen stukken blijven zichtbaar tot de volgende zet, vervaagd en met een rood kruis, zodat een snelle meerslag goed te volgen is. Uit te zetten bij Opties, ook tijdens een partij.
- Klok met de gebruikelijke standaardtijden en een eigen tijd, of zonder klok.
- Hints achter een schuifje, zodat niet alles meteen wordt prijsgegeven: welk stuk, de zet, de zet met het antwoord, het plan. Eén tot drie suggesties.
- Terug en vooruit door de hele partij, ook met een andere voortzetting.
- Blundercoach (optie): waarschuwt voordat een grote fout gespeeld wordt en biedt aan de zet terug te nemen.
- Analyse na afloop: beste en slechtste zet per speler, blunders en foutjes, percentage "first time right".
- Uitleg-knop aan het einde van een partij: waarom de partij voorbij is, met bij elk einde een korte uitleg van de regel (geen stukken meer, vastgezet, herhaling, 25 damzetten, de eindspelregel voor een eenzame dam, tijd, opgeven).
- De spelregels op de pagina zelf.
- Evaluatiebalk, veldnummers, een duidelijke pijl voor de zet die de computer net deed.
- Kopieer link: de hele partij gaat in het deel van de URL na `#`. Open de link waar je wilt om verder te spelen. Aan het einde van een partij is er een link om het resultaat te delen.
- PDN (kopiëren of downloaden) en een stelling als PDN-FEN (kopiëren of laden), bijvoorbeeld `W:W31-50:B1-20`.
- Nederlands en Engels. Thema's: auto, licht, donker en nerd, in de stijl van slysolutions.nl. Drie sets stukken: klassiek, pixel en letters.

### Nerd-modus

Het nerd-thema heeft pixelstukken en een paar extra's die de andere thema's niet tonen:

- `search.tree`: kijk live mee welke zetten de engine per diepte probeert, welke de beste is en welke hij verwerpt.
- Dreigingskaart: kleurt elk veld waar een stuk geslagen kan worden.
- `engine.cfg`: bouw je eigen tegenstander met zoekdiepte, tijd per zet, ruis, kans op zomaar een zet en durf.
- `engine.log` met een opdrachtregel (`help` toont de opdrachten) en een perft-knop.
- 8-bit geluid en een paar verborgen grapjes.

## De regels die erin zitten

Internationale regels (FMJD), op beide bordgroottes:

- Een schijf zet één veld vooruit en slaat vooruit en achteruit. Een dam zet en slaat over de hele diagonaal.
- Slaan is verplicht, en van meerdere slagen moet de slag die de meeste stukken slaat gespeeld worden (een dam telt als één stuk).
- Geslagen stukken gaan na de zet van het bord; over geen stuk mag twee keer gesprongen worden.
- Een schijf wordt alleen dam als de zet op de achterste rij eindigt.
- Remise: drie keer dezelfde stelling, 25 zetten elk met alleen dammen en zonder slag, of de eindspelregel voor een eenzame dam: tegen één of twee stukken waar een dam bij is, is het remise na 5 zetten elk, tegen drie zulke stukken na 16 zetten elk.
- Wie geen stukken meer heeft of niet meer kan zetten, verliest.

## Privacy als uitgangspunt

Er wordt niets naar wie dan ook gestuurd. Lettertypen, stukken en geluid zitten in het ene HTML-bestand (ongeveer 237 KB), en de code van de pagina kan zelf geen verbinding maken: de Content Security Policy is `default-src 'none'` zonder `connect-src`, dus de browser zelf houdt tegen dat er iets de pagina verlaat.

Wat de browser wel ophaalt, en alleen bij slysolutions.nl zelf: de pagina (`index.html`), en voor installeren en offline gebruik `manifest.webmanifest`, `sw.js` en drie pictogrammen (`icon-192.png`, `icon-512.png`, `icon-maskable-512.png`). De deelafbeelding `og-image.png` wordt opgehaald door apps die een linkvoorbeeld tonen, niet door de pagina. Dat zijn gewone bestandsverzoeken, zoals bij elke webpagina; er gaat geen partij, geen instelling en geen kenmerk mee. Met niemand anders wordt iets gedeeld.

- Instellingen, de lopende partij en de scores staan in de lokale opslag van de browser (`slycheckers_v1`). Het thema (`bb_theme`) wordt gedeeld met de andere Sly-apps.
- Een deellink draagt de partij na de `#`; dat deel stuurt een browser nooit naar een server. Jij maakt de link en jij deelt hem.
- De enige wegen de pagina uit zijn de links in de voettekst: naar slysolutions.nl en naar deze repository. Ze openen als je erop tikt, en de pagina stuurt geen referrer mee.

## Installeren en offline

Open https://slysolutions.nl/checkers/ en kies "Installeren" (Chrome, Edge) of "Zet op beginscherm" (iPhone, Android). SlyCheckers opent dan in een eigen venster, met een dam (twee gestapelde schijven) als pictogram.

Na het eerste bezoek werkt de app ook zonder verbinding. Een service worker (`sw.js`) bewaart een kopie van de pagina en toont die meteen; op de achtergrond haalt hij de pagina opnieuw op, en is die nieuwer, dan verschijnt een knop "Nieuwe versie laden". Hij herlaadt nooit uit zichzelf, dus een lopende partij wordt niet onderbroken.

Je kunt ook `site/checkers/index.html` downloaden en vanaf schijf openen: dat werkt hetzelfde, alleen zonder installeren.

## De engine

De engine in `src/engine.js` is eigen werk en heeft geen afhankelijkheden.

- Het bord bestaat uit de 50 (of 32) donkere velden, genummerd zoals in de damnotatie, met een tabel van buurvelden per richting.
- Slagen worden gevonden door elke route af te lopen; daar wordt ook de meerslagregel toegepast, en routes die dezelfde stukken slaan van en naar dezelfde velden tellen als één zet.
- Zobrist-hashing, make en unmake.
- Alpha-beta (principal variation search) met iteratief verdiepen, een transpositietabel, late move reductions, killer moves en history. Een stelling waarin geslagen kan worden wordt nooit beoordeeld: slagen worden eerst uitgespeeld.
- Evaluatie: materiaal, opmars, centrum, stukken die elkaar dekken, de achterste rij, evenwicht tussen de vleugels, en afruilen bij voorsprong.
- De zetgeneratie is gecontroleerd met perft tegen gepubliceerde aantallen: de beginstand (6.483.961 stellingen op diepte 8), een stelling met dammen en de stand van Woldouby. De regelschakelaars van de engine (bordgrootte, vliegende dam, achteruit slaan, meerslag) zijn gecontroleerd met de aantallen voor Amerikaans checkers.
- Hij draait in een Web Worker uit een blob van de pagina zelf, zodat bord en klok soepel blijven terwijl hij rekent.

Het is een kleine engine die bedoeld is om leuk tegen te spelen, geen partij voor de sterke damprogramma's.

## Bouwen

```
python3 src/make_icon.py
python3 src/build.py
python3 src/make_og.py
```

`build.py` leest `src/app_template.html`, zet de lettertypen, het logo, `engine.js` en `app.js` erin, berekent de CSP-hashes en schrijft `site/checkers/index.html`. `make_og.py` schrijft de deelafbeelding `site/checkers/og-image.png` (heeft Pillow nodig). `make_icon.py` schrijft het pictogram, een dam als twee gestapelde schijven (`src/icon-tab.png` voor het tabblad, `src/icon-touch.png` voor een snelkoppeling op een telefoon; ook Pillow); `build.py` zet beide als data-URL in de pagina. `make_icon.py` schrijft ook de drie pictogrammen van de geïnstalleerde app naar `site/checkers/`. `manifest.webmanifest`, `sw.js` en `.htaccess` in `site/checkers/` zijn met de hand geschreven. De `.htaccess` stuurt ook `Permissions-Policy` (locatie, camera, microfoon en dergelijke staan uit voor deze app), `X-Content-Type-Options` en `Referrer-Policy`. Na een wijziging aan het pictogram eerst `make_icon.py` draaien, dan `build.py`. Uitrollen: de bestanden in `site/checkers/` uploaden naar `public_html/checkers/` (na een wijziging aan de pagina alleen `index.html`).

## Licentie

CC BY-NC-SA 4.0, zie [LICENSE](LICENSE) en [NOTICE](NOTICE). De naam "SlyCheckers" en het logo van Sly Solutions vallen niet onder die licentie. De lettertypen Manrope en Space Mono houden hun eigen licentie (SIL Open Font License 1.1).

Een Sly Solutions-project · https://slysolutions.nl
