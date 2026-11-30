# ENDRINGSPROMPT TIL CLAUDE CODE – LEGG TIL «LES OG ØV» I IT2-APPEN

**Dato:** 30. november 2026  
**Fag:** Informasjonsteknologi 2 – REA3050 muntlig-praktisk  
**Hastegrad:** Høy – eksamen er i dag.  
**Oppdrag:** Utvid den eksisterende IT2-appen med en fullverdig, offline-fungerende seksjon som heter **LES OG ØV**. Dette er en målrettet videreutvikling av appen, ikke en ny app.

---

## 1. Oppdraget – les nøye før du koder

Brukeren trenger nå å lære og huske mest mulig av IT2-pensum før eksamen i dag. Brukeren lærer særlig godt gjennom flashcards, men trenger også ordentlig lesestoff og trening i å forklare fagbegreper med egne ord.

Bygg derfor en ny, lett tilgjengelig hovedseksjon kalt **Les og øv** som kombinerer:

1. **Les pensum:** sammenhengende, forståelige og tilstrekkelig grundige forklaringer – ikke bare korte sammendrag.
2. **Lær fagbegrepene:** tydelig ordliste med presise definisjoner, eksempler og forskjeller mellom begreper som lett blandes.
3. **Flashcards:** aktiv gjenhenting der svaret er skjult fram til brukeren prøver selv.
4. **Husk og forklar:** korte oppgaver der brukeren må formulere svar med egne ord, forklare kode og gi eksempler.
5. **Sjekk deg selv:** blandede kontrollspørsmål og minioppgaver som viser hva brukeren faktisk husker.

Det er avgjørende at dette er reell undervisning og ikke en pen samling med tomme kort. Brukeren skal kunne lære direkte fra denne delen uten å måtte søke på nettet. Innholdet skal være på norsk bokmål, med programmeringsord på engelsk der det er standard.

**Ikke bygg om resten av appen unødvendig.** Behold eksisterende funksjoner, navigasjon, innhold og progresjon. Legg til den nye seksjonen og koble den til eksisterende system på en ryddig måte. Ikke slett eller nullstill lokale brukerdata.

## 2. Les prosjektets lokale fagmateriale først

Før implementering skal du undersøke prosjektmappen og lese de lokale fagfilene som faktisk finnes. Prioriter:

- `IT2_REA3050_PENSUM_OG_2TIMERS_EKSAMENSTRENING.md`
- `IT2_REA3050_PENSUM_OG_HELGEPRAKSIS_28-29_NOV.md`
- `IT2_REA3050_FAGSTOFF_OG_HELGEPRAKSIS_28-29_NOV.md`
- `IT2_REA3050_FAGSTOFF_OG_EKSAMENSPAKKE.md`
- `IT2_FULLSTENDIG_FAGKOMPENDIUM_REA3049_REA3050.docx` eller tilsvarende Markdown-versjon
- `IT2_REA3050_LES_OG_OV_FAGBEGREPER_OG_FLASHCARDS.md` (nytt innholdsgrunnlag dersom filen er lagt i prosjektmappen)

Filnavnene kan variere. Finn filene som faktisk finnes; ikke anta at alle ligger der. Den nyeste REA3050-tilpassede fagfilen skal prioriteres for eksamensrelevans, mens det større kompendiet kan brukes for å utdype forklaringer og breddetemaer.

Hvis denne endringsprompten og eldre filer har ulike datoer, planer eller tidsrammer, skal du ignorere gamle studieplaner. Brukeren skal kunne begynne med Les og øv umiddelbart.

Ikke stol blindt på overskrifter eller eksisterende korte sammendrag. Les selve innholdet, kontroller at hver forklaring er faglig sammenhengende, og bygg ut områder der materialet er tynt.

## 3. Kartlegg appen og implementer direkte

1. Undersøk rammeverk, navigasjon, eksisterende designsystem, datamodeller, lagringsmekanisme og hvordan appen startes.
2. Finn hvor en ny seksjon passer best. Legg «Les og øv» synlig i hovednavigasjonen eller på startsiden.
3. Gjenbruk eksisterende komponenter, stil og lokal lagring der det er fornuftig.
4. Lag en kort intern implementeringsplan, og fortsett direkte med koding. Ikke stopp for å be brukeren godkjenne planen.
5. Sørg for at alt faginnhold er tilgjengelig offline. Ikke gjør at lesing, kort eller progresjon krever API, konto eller internett.
6. Test bygg, navigasjon, innholdsvisning, flashcards, progresjon og refresh. Ikke rapporter at noe er testet dersom det ikke er testet.

Ikke bruk tid på et stort redesign, animasjoner, poengvaluta, avatarer, innlogging eller nye backend-tjenester. Lesbarhet, innhold og fungerende øving har høyeste prioritet.

## 4. Nøyaktig struktur i «Les og øv»

Lag disse fire tydelige underdelene:

### A. LES PENSUM

En kapitteloversikt med progresjon og prioritet. Bruk minimum følgende emner:

**DEL 1 – Programmeringsgrunnlaget (MÅ KUNNE)**
- Problemløsing og algoritmisk tenkning
- Input, behandling og output
- Variabler, tilordning, datatyper og konvertering
- Operatorer, sammenligninger og boolske uttrykk
- Betingelser: `if`, `else if`/`elif`, `else`
- Løkker: `for` og `while`
- Lister/arrayer, indeksering og gjennomløping
- Funksjoner/metoder, parametere, argumenter og returverdi
- Kodeforståelse: følg verdier, rekkefølge og forventet output

**DEL 2 – Objektorientering (MÅ KUNNE)**
- Klasse og objekt
- Attributter og metoder
- Konstruktør og initialisering
- Innkapsling og ansvar
- Arv og komposisjon – når og hvorfor de brukes
- Enkel objektorientert modellering og UML-klassediagram

**DEL 3 – Kvalitet og utvikling (MÅ KUNNE / BØR KUNNE)**
- Algoritmer, pseudokode og strukturert problemløsing
- Gjenbrukbar, modulær og lesbar kode
- Testing: testtilfeller, forventet resultat, normaltilfeller, grenseverdier og ugyldig input
- Feilsøking: syntaksfeil, kjøretidsfeil og logiske feil
- Validering og feilhåndtering
- Systemutvikling, iterasjon, smidig utvikling og versjonskontroll
- Alternativer, avveininger og begrunnede teknologivalg

**DEL 4 – Data og informasjonsflyt (BØR KUNNE)**
- Data, informasjon, datasett, datatyper og datakvalitet
- Innhenting, sortering, filtrering, enkel analyse og visualisering
- CSV, JSON og XML – hva de er og når de brukes
- Database, tabell, rad, kolonne, primærnøkkel og relasjon
- Grunnleggende SQL: `SELECT`, `WHERE`, `INSERT`, `UPDATE`
- API og datautveksling dersom det dekkes av det lokale pensummaterialet

**DEL 5 – Ansvarlig teknologi (BØR KUNNE)**
- Personopplysninger, personvern og dataminimering
- Informasjonssikkerhet: konfidensialitet, integritet og tilgjengelighet
- Autentisering vs. autorisering
- Kryptering vs. hashing
- Tilgangskontroll, sikker lagring og sikkerhetskopi
- Etikk, algoritmisk skjevhet, kunstig intelligens og samfunnskonsekvenser
- Brukervennlighet, universell utforming og tilgjengelighet
- Bærekraft og konsekvenser av digitale løsninger

Ikke presenter listen som en garanti for at alle detaljene blir spurt om. Bruk den som en faglig dekningsstruktur og knytt innholdet til læreplanens kompetansemål og eksisterende lokale kilder.

#### Krav til hvert lesekapittel

Hvert kapittel må inneholde, der det er relevant:

1. **Hva handler dette om?** En enkel inngang som gjør temaet forståelig for en nybegynner.
2. **Grundig forklaring:** Nok sammenhengende tekst til å lære temaet uten eksterne kilder. Som tommelfingerregel 250–500 ord for et stort kjerneemne og 150–300 ord for et mindre begrep. Ikke fyll på med gjentakelser bare for å nå et ordtall.
3. **Faglig definisjon:** En presis formulering brukeren kan bruke muntlig på eksamen.
4. **Eksempel:** Et konkret IT-eksempel fra f.eks. butikk, lager, nettside, spill, brukerregistrering eller databehandling.
5. **Kode eller pseudokode:** Bare når det faktisk hjelper. Bruk samme programmeringsspråk som appen/eksamensmaterialet dersom dette er kjent. Ikke bland Java, Python og JavaScript vilkårlig. Hvis språk er uavklart, forklar logikken med pseudokode og merk tydelig at det ikke er direkte kjørbar kode.
6. **Vanlige misforståelser:** Hva nybegynnere ofte blander sammen.
7. **Hva sensor kan spørre om:** 2–4 naturlige muntlige spørsmål.
8. **Sjekk at du husker:** 2–4 aktive spørsmål uten synlig svar før brukeren forsøker.
9. **Koble videre:** Vis hvilke andre emner dette henger sammen med.

Ikke vis hele kapitlet som en vegg av tekst. Bruk overskrifter, avsnitt, korte eksempler og tydelige definisjoner. Men ikke kort ned selve forklaringene så mye at lesingen blir verdiløs.

#### Prioritering og leseflyt

Merk hvert kapittel med:
- **MÅ KUNNE:** grunnleggende ferdigheter som brukeren bør kunne forklare og bruke.
- **BØR KUNNE:** temaer brukeren bør kunne forklare på et grunnleggende nivå.
- **KJENNE IGJEN:** bredde eller detaljer det er nyttig å kjenne igjen, men som ikke skal ta tid fra grunnleggende ferdigheter.

Ha en «Start her – viktigst før eksamen»-rute som automatisk prioriterer programmeringsgrunnlaget, kodeforståelse, testing/feilsøking og objektorientering. Deretter skal brukeren få en kort rute for data, sikkerhet, etikk og brukervennlighet.

### B. FAGBEGREPER

Lag en egen søkbar ordliste, og knytt ordene til lesekapitlene og flashcards.

Hvert ord skal ha:
- Begrep på norsk og eventuelt vanlig engelsk term i parentes.
- Kort, presis faglig definisjon.
- Forklaring med enklere ord.
- Konkret eksempel.
- «Ikke forveksle med» når to begreper ofte blandes.
- Ett kort spørsmål som sjekker om brukeren kan bruke begrepet.

Ordlisten må minst dekke begrepene som er listet i den separate begreps-/flashcard-filen og de sentrale fagbegrepene i de lokale pensumfilene. Ikke lag falske eller oppdiktede definisjoner. Hvis et begrep er språkavhengig, merk det.

Søk skal fungere på både begrep og definisjon. Legg til kategorifilter: Programmering, objektorientering, testing, data, sikkerhet/personvern, etikk/design og systemutvikling.

### C. FLASHCARDS – HOVEDFUNKSJON

Flashcards skal være en sentral og gjennomarbeidet funksjon, ikke en liten ekstradel.

#### Korttyper

Bland minst disse korttypene:
1. **Begrep → forklaring:** «Hva er en algoritme?»
2. **Forklaring → begrep:** vis definisjonen og be brukeren navngi begrepet.
3. **Skill mellom:** «Hva er forskjellen på parameter og argument?»
4. **Bruk i praksis:** «Når ville du brukt en løkke?»
5. **Kodeforståelse:** vis 3–8 kodelinjer og spør hva de gjør eller hva output blir.
6. **Feilsøking:** vis en liten feil og spør hvilken type feil det er eller hvordan den rettes.
7. **Muntlig forklaring:** «Forklar innkapsling som om du svarer sensor.»

#### Interaksjon

- Vis kun forsiden først. Ikke avslør svaret automatisk.
- Brukeren skal tenke eller formulere et eget svar før svaret kan avsløres.
- Etter avsløring skal svaret vise en definisjon, enkel forklaring og eksempel – ikke bare ett ord.
- Brukeren vurderer egen mestring med fire valg: **Husket ikke**, **Vanskelig**, **Husket**, **Lett**.
- Vis gjerne en valgfri knapp «Jeg svarte med egne ord» eller et lite tekstfelt. Ikke krev at brukeren skriver lange svar på hvert kort.
- Etter kortet: vis neste kort umiddelbart.
- Ha «Bland kort», «Kun vanskelige», «Kun MÅ KUNNE», «Kun programmering» og «Alle temaer».
- Ha en rask økt på 10 kort og en lengre økt på 25 kort.
- Ikke gi poeng for raske klikk eller bare å flippe kort. Progresjon skal belønne selvstendig gjenhenting.

#### Repetisjon og læringslogikk

Eksamen er i dag. Prioriter derfor **repetisjon innenfor samme økt** framfor langsiktig spaced repetition:
- Kort brukeren ikke husker, legges i en «Prøv igjen snart»-bunke og kommer tilbake etter 3–5 andre kort.
- «Vanskelig» kommer tilbake senere i samme økt.
- «Husket» markeres som mestret foreløpig, men kan komme tilbake i blandet repetisjon.
- «Lett» trenger ikke gjentas med én gang.
- Avslutt økten med en blandet runde av vanskelige kort og kort fra MÅ KUNNE.
- Vis tydelig hvilke kort som er nye, vanskelige, husket og mestret. Ikke påstå at et begrep er lært bare fordi brukeren åpnet kortet.

Lagre progresjon lokalt og robust. Bruk en eksisterende lagringsløsning dersom den fungerer. Hvis ikke, bruk egnet nettleserlagring. Progresjon skal overleve refresh og omstart. Ikke slett gamle data eller endre eksisterende lagringsformat uten migrering.

#### Kortinnhold og kvalitet

- Start med minst 70 gjennomarbeidede kort, helst 90–120 hvis eksisterende pensum gir dekning og implementeringen kan gjøres uten å forsinke ferdigstilling.
- Minst halvparten av første anbefalte kortbunke skal være programmering, kodeforståelse, objektorientering, testing og feilsøking.
- Resten skal dekke data, sikkerhet/personvern, etikk, brukervennlighet, systemutvikling og andre relevante kompetansemål.
- Ikke lag 100 nesten identiske kort ved å omskrive samme definisjon.
- Kort må kunne brukes selvstendig. Ikke skriv «se forrige kort» eller «som nevnt over».
- Bruk den separate begreps-/flashcard-filen som konkret minimumsgrunnlag. Suppler med innhold fra kompendiet.

### D. HUSK OG FORKLAR

Lag korte aktive oppgaver som er et steg mellom lesing og eksamensprestasjon:
- «Forklar med egne ord» – brukeren forklarer et fagbegrep.
- «Gi et eksempel» – brukeren lager eget eksempel.
- «Sammenlign» – brukeren forklarer en forskjell.
- «Forklar kode» – brukeren beskriver hva kodelinjer gjør.
- «Hva ville du valgt – og hvorfor?» – brukeren begrunner en teknisk løsning.

Vis en enkel svarstruktur når brukeren står fast:
1. Hva er det?
2. Hva brukes det til?
3. Hvordan fungerer det?
4. Et konkret eksempel.
5. En fordel, ulempe eller begrensning.

Vurder svar med en enkel rubrikk: **mangler**, **delvis**, **god forklaring**. Ikke bruk falsk AI-vurdering. Dersom ingen faktisk språkmodell er integrert, bruk nøkkelord/sjekkliste eller vis et modellforslag etter selvvurdering. Ikke kall en enkel tekstsammenligning for intelligent vurdering.

## 5. Innholdet skal lære brukeren faglig språk

Dette er et eksplisitt krav. Ikke bare vis et ord med en kort oversettelse. Brukeren skal kunne si noe faglig presist på eksamen.

For hvert viktig begrep, bygg opp kunnskapen i denne rekkefølgen:
- Gjenkjenne begrepet.
- Huske definisjonen uten å se.
- Forklare det med egne ord.
- Knytte det til et praktisk eksempel.
- Bruke det når de forklarer eller vurderer en løsning.

Ta spesielt hensyn til begreper som lett forveksles:
- Algoritme vs. program
- Variabel vs. konstant
- Tilordning (`=`) vs. sammenligning (`==` i språk som bruker dette)
- Datatype vs. verdi
- `for`-løkke vs. `while`-løkke
- Liste/array vs. enkeltvariabel
- Funksjon/metode vs. klasse
- Parameter vs. argument
- `print`/utskrift vs. `return`/returverdi
- Klasse vs. objekt
- Attributt vs. metode
- Konstruktør vs. vanlig metode
- Arv vs. komposisjon
- Syntaksfeil vs. kjøretidsfeil vs. logisk feil
- Testing vs. feilsøking
- Validering vs. autentisering
- Autentisering vs. autorisering
- Kryptering vs. hashing
- Personvern vs. informasjonssikkerhet
- CSV vs. JSON
- Database vs. regneark
- Brukervennlighet vs. universell utforming

## 6. Forslag til læringsløype for brukeren akkurat nå

Vis én tydelig knapp: **Start læringsøkt**. Brukeren skal ikke fylle ut innstillinger først.

Standard løype skal være fleksibel og kunne gjennomføres på 60–90 minutter:

1. **Les smart – 20 min:** programmeringsgrunnlaget med korte kontrollspørsmål.
2. **Begreper – 10 min:** de viktigste 20–25 fagbegrepene.
3. **Flashcards – 15 min:** 10–25 kort, med vanskelige kort lagt tilbake i bunken.
4. **Les videre – 15 min:** objektorientering, testing og feilsøking.
5. **Bredde – 10 min:** data, sikkerhet, etikk og brukervennlighet.
6. **Siste repetisjon – 10 min:** vanskelige kort + 5 muntlige spørsmål.

Ikke lås brukerens tid med en nedtelling. La vedkommende hoppe mellom delene uten å miste progresjon. Vis anbefalt neste steg, men la brukeren velge.

## 7. Eksamensmodus – avslutt med anvendelse

Etter Les og øv skal brukeren få en kort eksamensrunde som blander kunnskapen:
- ett spørsmål om å lese eller skrive kode
- ett spørsmål om klasse/objekt eller modellering
- ett spørsmål om testing/feilsøking
- ett spørsmål om data/personvern/sikkerhet/etikk/design
- ett spørsmål om alternativ løsning og begrunnelse

Still ett spørsmål om gangen. Ikke vis modellsvaret før brukeren har svart eller eksplisitt trykker «Vis eksempel på godt svar».

## 8. Brukergrensesnitt og tilgjengelighet

- Seksjonen skal hete nøyaktig **Les og øv**.
- Bruk store og tydelige tekster, korte avsnitt, god kontrast og luft.
- Gjør det lett å lese på vanlig bærbar skjerm.
- Unngå store tomme flater og unødvendig scroll mellom kort.
- Flashcards skal være behagelige å bruke med mus og tastatur. Støtt Enter/Space for å avsløre svar og piltaster for neste/forrige kort der dette passer.
- Vis tydelig hvor i pensum brukeren er, men ikke press vedkommende gjennom en rigid sekvens.
- Fargemerking skal være konsekvent og diskret: MÅ KUNNE, BØR KUNNE, KJENNE IGJEN.
- Ikke bruk store animasjoner, konfetti eller forstyrrende gamification.
- Bevar brukerens leseposisjon og progresjon når siden lastes på nytt.

## 9. Innholdsregler og faglig kvalitet

- All tekst skal være på norsk bokmål.
- Forklar avanserte ord idet de introduseres.
- Bruk konkrete og gjennomgående eksempler, gjerne fra et enkelt lagersystem eller en nettside.
- Ikke presenter språkspesifikk syntaks som universell programmeringsregel.
- Hvis et konsept har flere implementasjoner, forklar ideen først og syntaksen etterpå.
- Ikke gi uriktige juridiske garantier. For personvern, forklar prinsipper på et generelt nivå og bruk lokale fagkilder.
- Ikke bland sammen læreplanmål, mulige eksamensspørsmål og garantert eksamensinnhold.
- Ikke finn på sitater, kilder eller konkrete eksamensoppgaver.
- Bruk det lokale kompendiet som faggrunnlag, men kontroller mot gjeldende læreplanmateriale som allerede finnes lokalt dersom mulig.

## 10. Ferdigkriterier – oppdraget er ikke ferdig før alt dette virker

- [ ] «Les og øv» er synlig i appens navigasjon.
- [ ] Brukeren kan åpne og lese grundige kapitler.
- [ ] Kapitlene inneholder definisjoner, eksempler, vanlige misforståelser og aktive spørsmål.
- [ ] Ordlisten er søkbar og har kategorier.
- [ ] Det finnes minst 70 gjennomarbeidede flashcards, ikke plassholdere.
- [ ] Flashcards skjuler svaret til brukeren har forsøkt.
- [ ] Brukeren kan vurdere mestring med fire nivåer.
- [ ] Vanskelige kort kommer tilbake i samme økt.
- [ ] Brukeren kan øve på å forklare med egne ord.
- [ ] Progresjon og vanskelige kort lagres lokalt.
- [ ] Innholdet fungerer offline.
- [ ] Eksisterende appfunksjoner og data er bevart.
- [ ] Appen bygger og starter uten feil.
- [ ] De viktigste brukerreisene er testet.

## 11. Arbeidsmåte og rapport

Jobb direkte i eksisterende kodebase. Ikke lever bare en plan, skjermskisse eller TODO-liste. Bygg seksjonen og legg inn reelt innhold.

Når du er ferdig, rapporter kort:
1. Hvilke filer/komponenter du endret eller opprettet.
2. Hvor «Les og øv» finnes i appen.
3. Hvor mange kapitler og flashcards som faktisk er implementert.
4. Hvordan progresjon lagres.
5. Hvilke tester/build-kommandoer du faktisk kjørte og resultatet.
6. Eventuelle begrensninger som fortsatt finnes.

**Prioritet hvis tiden blir knapp:** Først få på plass ekte lesekapitler, begrepsordliste og et godt flashcard-sett med fungerende repetisjon. Ikke bruk tiden på pynt eller ekstra funksjoner før dette er ferdig.
