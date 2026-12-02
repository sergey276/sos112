# 112 SOS – implementovaný prototyp

Webový prototyp aplikácie na nahlásenie mimoriadnej udalosti na linku 112 (React + HTML + CSS).
Predmet UX2, 3. odovzdávka. Autor: Serhii Semenov.

## Inštalácia a spustenie

Potrebujete Node.js 18 alebo novší.

```bash
git clone https://github.com/sergey276/sos112.git
cd sos112
npm install
npm run dev
```

Aplikácia beží na adrese, ktorú vypíše terminál (štandardne http://localhost:5173).

Produkčný build: `npm run build`, náhľad buildu: `npm run preview`.

### Ako prejsť scenáre

- **Hlavný scenár:** vyberte typ udalosti → počkajte na načítanie GPS a popíšte orientačné body → odpovedzte na otázku o zranených → *Odoslať Núdzový Signál* → potvrdenie s pokynmi.
- **Problémový scenár (zlyhanie GPS):** pod aplikáciou zaškrtnite *Simulovať zlyhanie GPS* (alebo otvorte adresu s `?gps=fail`). V kroku 2 sa zobrazí varovanie, tlačidlo *Skúsiť znova* a *Rýchle Volanie 112*; hlásenie sa dá dokončiť iba so slovným popisom miesta.
- **Neštandardný stav:** pokus pokračovať bez popisu orientačných bodov zobrazí chybovú správu pri poli.
- **Responzivita:** zmeňte šírku okna – od 768 px sa rozloženie mení (4 karty v rade, mapa vedľa formulára).

GPS a odoslanie hlásenia sú simulované lokálne, prototyp nemá backend. Hlasový vstup používa skutočné rozpoznávanie reči prehliadača (Web Speech API, mikrofón zariadenia); v prehliadačoch bez podpory sa ako náhrada vloží ukážkový text. Vďaka `server.host` sa dá prototyp otvoriť aj z telefónu alebo tabletu v rovnakej Wi-Fi sieti (adresu „Network“ vypíše terminál po `npm run dev`).

## Videoprezentácia

Verejné video (YouTube, Unlisted, max. 3 minúty) ukazuje hlavný scenár, problémový scenár so zlyhaním GPS, chybový stav povinného poľa a responzivitu.

Odkaz: **DOPLNIŤ**

## Reflexia

### Najdôležitejšie zmeny oproti digitálnemu prototypu

- Zlyhanie GPS už nie je samostatná statická obrazovka, ale stav kroku 2: pribudlo vysvetlenie, čo sa stalo, a tlačidlo *Skúsiť znova*.
- Výstražný pruh používa farby dizajnového systému (`#c72835` na svetlom podklade) namiesto čistej červenej `#f40b0b` s čiernym textom.
- Zvolená odpoveď na otázku o zranených je zvýraznená modrým rámom a pozadím; v návrhu sa líšila iba hrúbkou sivého rámu.
- Povinné pole s orientačnými bodmi má chybovú správu pri pokuse pokračovať naprázdno.
- Zapracované zistenia z prvého testovania digitálneho prototypu: výrazné varovanie o zlyhaní GPS (účastník 4), hlasový vstup pri popise miesta (účastník 2), tlačidlo *Rýchle Volanie 112* hneď na prvej obrazovke (účastník 3) a prepínač SK/EN (účastník 1).
- Pribudlo rozloženie pre tablet a desktop, viditeľný fokus pre klávesnicu a tlačidlo *Nové hlásenie* na potvrdení.

### Ktoré pôvodné rozhodnutie sa ukázalo ako nesprávne

Problémový scenár bol navrhnutý ako kópia obrazovky s červeným pruhom a obrázkom nefunkčnej mapy. Používateľ sa z neho nedozvedel, čo má urobiť, a nemal možnosť zistenie polohy zopakovať. Až pri implementácii sa ukázalo, že zlyhanie GPS je stav, z ktorého sa treba vedieť vrátiť, nie samostatná obrazovka.

### Ktorý problém zostal nevyriešený

- Poloha a odoslanie hlásenia sú simulované; skutočné správanie (povolenia prehliadača, presnosť GPS) nie je overené.
- Rozpoznávanie reči vyžaduje podporovaný prehliadač a zabezpečený kontext (https alebo localhost); inde sa použije len náhradný ukážkový text.
- Prototyp nerieši výpadok internetového pripojenia pri odosielaní hlásenia.
- Prepínač jazyka je dostupný iba na prvej obrazovke.
- Zapracované zistenia z prvého testovania som po implementácii znova s používateľmi neoveril; druhé používateľské testovanie implementovaného prototypu som nerobil, takže nemám výsledky na porovnanie.

### Čo by som testoval alebo zmenil v ďalšej iterácii

- Či povinný popis orientačných bodov nezdržiava používateľa v hlavnom scenári, keď GPS funguje.
- Zrozumiteľnosť stavu zlyhania GPS s používateľmi v časovej tiesni (čas do odoslania hlásenia, počet chýb).
- Skutočné rozhranie Geolocation API a záložné odoslanie hlásenia cez SMS pri výpadku dát.

## Deklarácia použitia generatívnej AI

Pri tvorbe prototypu bola použitá generatívna AI:

- **Figma Make** – vytvorenie hlavnej štruktúry obrazoviek a komponentov.
- **Claude (Anthropic)** – prepis návrhu z Figma Design do React komponentov a CSS, návrh štruktúry projektu a koncept textu README.

Vygenerovaný kód som skontroloval, spustil a upravil; za výsledok zodpovedám ja. Pravidlá predmetu: https://kurzy.kpi.fei.tuke.sk/ux/ai.html

## Nepovinné podklady

- Figma Design: https://www.figma.com/design/vAB0izn9Lhq0DWLAzocL75/UX2-Semenov-Serhii

### Štruktúra kódu

```
src/
  components/   opakovane použiteľné komponenty (Button, TextAreaField, LocationMap…)
  screens/      štyri obrazovky scenára
  hooks/        simulované GPS, fokus po zmene obrazovky
  i18n/         texty SK/EN a jazykový kontext
  data/         simulované lokálne dáta
  styles/       dizajnové tokeny, základ, štýly komponentov
```

### Prehľad zmien

| Problém alebo zistenie | Vykonaná zmena | Zdroj rozhodnutia | Stav overenia |
| --- | --- | --- | --- |
| Zlyhanie GPS nemalo cestu späť | Tlačidlo *Skúsiť znova* a vysvetľujúci text | Implementácia | Implementované, overené v kóde a buildom |
| Výstražný pruh mimo farebnej palety | Farby z dizajnových tokenov | Kontrola konzistentnosti | Implementované (`--color-danger` v `tokens.css`) |
| Nevýrazný stav zvolenej odpovede | Modrý rám a pozadie | Kontrola prístupnosti | Implementované, bez používateľského testovania |
| Chýbala spätná väzba pri prázdnom povinnom poli | Chybová správa a fokus na pole | Implementácia | Implementované, overené v kóde a buildom |
| Účastník 4 – chyba GPS nebola na prvý pohľad zrejmá (🔴 vysoká) | Výrazný banner „VAROVANIE: Zlyhanie GPS“ a preškrtnutý červený marker na mape | 1. používateľské testovanie | Implementované, opätovne neotestované |
| Účastník 2 – písanie v strese je pomalé (🔴 vysoká) | Hlasový vstup (mikrofón) pri popise polohy | 1. používateľské testovanie | Implementované, opätovne neotestované |
| Účastník 3 – SOS chýbalo na úvodnej obrazovke (🔴 vysoká) | Tlačidlo *Rýchle Volanie 112* na prvej obrazovke | 1. používateľské testovanie | Implementované, opätovne neotestované |
| Účastník 1 – potreboval aplikáciu v angličtine (🟡 stredná) | Anglická verzia s prepínačom SK/EN | 1. používateľské testovanie | Implementované, opätovne neotestované |
