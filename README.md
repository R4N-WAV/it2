# IT2 REA3050-trener

Personlig opplæringssystem for **IT2 muntlig-praktisk eksamen (REA3050)**, mandag 30. november 2026.
**Helgesprint: bare lørdag 28. og søndag 29. november** – appen er en praktisk ferdighetstrener, ikke en les/quiz-app. Standardoppsettet følger Oslo Privatistkontors retningslinjer (H26) –
informasjonsskrivet i Privatistportalen har alltid forrang.

**Åpne appen:** https://r4n-wav.github.io/it2/ (krever PIN-kode)

## LES OG ØV (eksamensdagen 30.11) – appen åpner her

Appen åpner nå på **Les og øv** (`#lesov`), øverst i menyen. Alt innhold er bygget inn og virker offline.

- **Start læringsøkt**: seks steg (Les smart 20 min → 25 kjernebegreper → flashcards → OOP/testing/feilsøking →
  bredde → vanskelige kort + eksamensrunde). Ingen nedtelling, fritt hopp, anbefalt neste steg vises.
- **Les pensum**: 36 kapitler i fem deler (programmering, OOP, kvalitet/utvikling, data, ansvarlig teknologi), merket
  MÅ KUNNE / BØR KUNNE / KJENNE IGJEN, med «Start her»-rute. Hvert kapittel: hva det handler om, grundig forklaring,
  definisjon, eksempel, kode (Java) eller pseudokode, misforståelser, sensorspørsmål, sjekkspørsmål med skjult svar,
  koblinger. Leseposisjonen huskes.
- **Fagbegreper**: 109 begreper, søk i begrep og definisjon, filter på sju kategorier, «ikke forveksle med».
- **Flashcards**: 134 kort i sju typer (begrep, omvendt, skill mellom, praksis, kodeforståelse, feilsøking, muntlig).
  Svaret er låst til du har skrevet noe, markert «egne ord» eller tenkt i 4 sek. Fire vurderinger; «Husket ikke»
  kommer tilbake etter 4 kort, «Vanskelig» senere, og økten slutter med en blandet runde (vanskelige + MÅ KUNNE).
  Tastatur: Enter/mellomrom, 1–4, ←/→. Økter på 10 eller 25 kort med filtre.
- **Husk og forklar**: 26 oppgaver med svarstruktur, enkel nøkkelordsjekk (ikke AI-vurdering), modellforslag og
  egenvurdering mangler/delvis/god. **Eksamensrunde**: 5 blandede spørsmål, ett om gangen.
- Innhold: `src/rea/lesov/innhold/*.md` (grunnlag: `src/fagstoff/IT2_REA3050_LES_OG_OV_FAGBEGREPER_OG_FLASHCARDS.md`
  og pensumfilene). Fremdrift: egen localStorage-nøkkel `it2-lesov-v1` (synkroniseres ikke via Gist).

## KRISEØKT – 2 TIMER (søndag 29.11 kl. 17:30–19:30) 

Appen åpner nå på **KRISEØKT – 2 timer** (`#krise`). Én knapp – **Start økten** / **Fortsett der jeg slapp** – og sju deler
med tidsbudsjett (8/25/25/20/20/17/5 min). Timeren regnes fra du trykker Start og veileder, men avbryter aldri.

- Innhold fra `src/fagstoff/IT2_REA3050_PENSUM_OG_2TIMERS_EKSAMENSTRENING.md` (lokalt/offline). Lesestoffet deles i 19
  seksjoner merket MÅ KUNNE / BØR KUNNE; fasit for minioppgaver er fjernet fra lesestoffet og gjort om til aktive oppgaver.
- Hver lesing etterfølges av **skjul teksten og hent fram fra hukommelsen** (fritekst før modellsvar).
- ~30 kriseoppgaver (`src/rea/krise/oppgaver.ts`): forutsi, spor, fullfør, feilsøk, skriv selv, forklar, alternativ, overfør
  – pluss lagersystemet bygget stegvis (plan → pseudokode → `selg` → lagerverdi/finnVare → testtabell → alternativ lagring).
  Tre trinnvise hint (skjult), fasit separat og først etter forsøk. Alle Java-fasiter kjøres i testene.
- **Muntlig sensor**: ett spørsmål om gangen, oppfølgingsspørsmål, modellsvar først etter begge svar, «Jeg står fast» gir
  hjelpespørsmål og startsetning (ikke «jeg kan ikke»).
- **Mestring 0–4** for 12 kjerneområder og **diagnostisk rapport** som skiller selvstendig / med støtte / fasitbasert, viser
  hva som bør repeteres, hva som ikke ble rukket, og en ærlig usikkerhetsvurdering. Ingen garanti om bestått.
- Fremdrift: egen localStorage-nøkkel `it2-krise-2timer-v1` + oppgaveforsøk med `k-`-id-er i hovedlagringen.
  «Nullstill kriseøkten» sletter bare kriseøkten – Kodelab-historikk og annet beholdes.
- Den gamle helgeplanen er fjernet fra menyen (finnes som arkiv på `#plan`).

## Tidligere: helgesprint 28.–29. november (Kodelab – fortsatt tilgjengelig som ekstra trening)

- **Kodelab**: ~95 praktiske oppgaver (alle oppgavene i helgepraksisfilen + egne varianter) i læringsstigen
  Se → Forutsi → Spor → Fullfør → Rett → Endre → Skriv selv → Forklar → Alternativ → Overfør, for variabler, if/else,
  løkker, lister, metoder og OOP – pluss UML, feilsøking, testing, data, alternativer og muntlig bredde (alle 11 mål).
  Moduser: Lær kode fra null, Les og forklar kode, Feilsøker, Bygg fra oppgavetekst (plan/pseudokode først),
  Alternative løsninger, Kritiske svakheter og Alle oppgaver.
- Hver oppgave: stor oppgavetekst, kodeeditor, tre hintnivåer (idé → syntaks → nesten løsning), fasit skjult til du ber
  om den, kjør koden selv og lim inn utskriften (sjekkes linje for linje), og muntlige spørsmål etter oppgaven – ett om
  gangen med egenvurdering og svarramme.
- **Streng målestokk**: grønn = løst uten hint og uten fasit, og koden er kjørt med riktig utskrift. Hint eller ikke kjørt
  = gul. Fasit sett først = rød. En ferdighet er grønn først etter to grønne varianter (minst én praktisk). «I dag» viser
  «IKKE KLAR – øv på dette nå» så lenge kode, OOP, feilsøking eller testing ikke er grønt.
- **Helgeplan**: bare 28. og 29. november med klokkeslett, avkrysning og 4-timers redningsplan. Den gamle 23.–27.-planen
  er fjernet.
- **Språk**: Java som treningsspråk (helgepraksisfilen bruker Java; ikke et eksamenskrav). Appen kan ikke kjøre Java selv –
  kjør `java Main.java` på egen maskin. Alle løsningsforslag kjøres og sjekkes mot forventet utskrift i testene
  (`src/test/java.test.ts`, hoppes over hvis Java mangler).

## Øvrige funksjoner

- **I dag – «Er jeg klar?»**: dager igjen, dagens plan og neste blokk, status per kompetansemål (bare vurderte svar
  teller – «lest» teller ikke som mestring), gjentakende feil, repetisjon som forfaller, siste simulering og en streng
  beredskapskontroll med åtte vilkår og konkret prioritering.
- **Plan**: dag-for-dag-planen 23.–29.11 fra fagstoffpakken, koblet til øktene, med 90-minutters kortversjon og
  eksamensdag-sjekkliste.
- **Les**: hele fagstoffpakken ordrett, delt i kapitler/delkapitler med innholdsfortegnelse, fordypning, kodeblokker med
  kopiknapp og UML-/flytdiagrammer. Hvert kapittel har i tillegg læringsmål, flere eksempler, gjennomarbeidet eksempel,
  praktisk demonstrasjon, muntlig modellforklaring, sensoroppfølging, oppgaver på tre nivåer med låste løsningsforslag,
  vanlige feil og huskeliste. «Forklar med egne ord» etter hvert delkapittel og kapittelkontroll til slutt.
- **Muntlig**: sensorsamtale ett spørsmål om gangen, snakketimer, begrepssjekk, hint og nytt forsøk ved svakt svar,
  eksempelsvar først etter forsøk, rubrikk 0–4 på sju dimensjoner og oppfølgingsspørsmål.
- **Verksted**: praktiske mikrooppgaver, feilsøking/kodeforståelse (noen med automatisk sjekk) og hele caser.
- **Simulator**: trekk én av 8 originale caser, 30 min forberedelse med notatark, startforklaring eller fagsamtale,
  praktisk demonstrasjon, ukjent tilleggsoppgave fra andre mål, rubrikkvurdering og neste økt fra svakhetene.
- **Oppgavebank** (87 muntlige, 31 praktiske, 21 feilsøking, 8 caser, 13 tilleggsoppgaver, 15 drøftinger) og **feillogg**.

Rubrikken er en intern treningsrubrikk, ikke Udirs sensorveiledning. Ingen app kan garantere en karakter.
Casene er originale treningsoppgaver – Oslo publiserer ikke tidligere muntlige oppgaver.

## Offline, fremdrift og synkronisering

Alt innhold ligger lokalt i appen, og en service worker gjør at den virker uten nett etter første besøk. Fremdriften
lagres i nettleseren (localStorage).

**Synk mellom enheter** (én bruker): *Innstillinger → Synkronisering*. Lag en GitHub-token med bare `gist`-tilgang og
lim den inn på hver enhet. Fremdriften lagres i en privat Gist på din konto og synkes automatisk ved oppstart, når
appen får fokus, noen sekunder etter hver endring og hvert 2. minutt. Endringer fra flere enheter (også offline)
slås sammen uten at noe overskrives (`src/rea/synk.ts`). Manuell sikkerhetskopi som JSON finnes fortsatt.

## Utvikling

```bash
npm install
npm run dev      # utviklingsserver (legg til ?dato=2026-11-25 for å simulere en dag)
npm test         # tester: pensum, oppgavebanker, helgeplan, Kodelab-mestring, og kjører alle Java-fasitene
npm run build    # produksjonsbygg til dist/
```

Innhold: `src/rea/helg/` (Kodelab: oppgaver, mestring, UI), `src/fagstoff/` (fagstoffpakken ordrett, helgebootcampen og tilleggsstoff per kapittel) og `src/rea/data/` (oppgavebanker, plan,
kompetansemål). Logikk: `src/rea/pensum.ts` (deler opp fagstoffet), `src/rea/vurdering.ts` (rubrikk, repetisjon,
beredskap). Den tidligere REA3049-versjonen (Java) finnes i git-historikken.
