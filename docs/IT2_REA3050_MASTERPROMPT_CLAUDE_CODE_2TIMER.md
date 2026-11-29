# MASTERPROMPT TIL CLAUDE CODE – BYGG OM IT2-APPEN TIL EN MÅLRETTET REA3050-EKSAMENSTRENER

**Versjon:** 29. november 2026  
**Fag:** Informasjonsteknologi 2 – muntlig-praktisk (REA3050)  
**Eksamenssituasjon:** Eksamen er oppgitt å være mandag 30. november 2026. Bekreft datoen mot brukerens eksamensinformasjon dersom prosjektet viser noe annet.  
**Reell studietid brukeren har oppgitt:** Søndag 29. november kl. 17:30–19:30, totalt to timer.  
**Mål:** Maksimere sjansen for å vise nok kompetanse til å bestå. Ingen garanti om karakter.

---

## 0. Kortversjonen av oppdraget

Du skal **bygge om brukerens eksisterende IT2-app** til en intensiv, praktisk og muntlig eksamenstrener for REA3050. Ikke lag en ny app ved siden av den eksisterende. Ikke bruk tid på å bygge en stor læringsplattform. Undersøk kodebasen, forstå hvordan appen fungerer, behold det som er nyttig, og endre den direkte.

Brukeren har ikke gjennomført tidligere planlagt lesing eller øving og starter i praksis fra null i programmering. De har kun én realistisk økt på to timer før eksamen. De lærer raskt når begreper og mønstre forklares tydelig, men gjenkjenning er ikke nok: de må selv kunne planlegge en enkel løsning, skrive kode, lese kode, finne feil, teste, forklare og vurdere alternativer.

**Det sentrale produktkravet:** Appen skal gjøre brukeren aktiv. Den skal ikke la dem få en falsk mestringsfølelse gjennom korte sammendrag, flervalg eller ved å vise fasiten for tidlig.

Les hele denne prompten og den separate fagfilen før du endrer appen:

- `IT2_REA3050_PENSUM_OG_2TIMERS_EKSAMENSTRENING.md` – primærkilden for undervisning, kodeeksempler, oppgaver, muntlige spørsmål, fasit og vurderingsrubrikk.

Bruk gjerne eksisterende lokale fagfiler som supplerende stoff, særlig `IT2_REA3050_FAGSTOFF_OG_HELGEPRAKSIS_28-29_NOV.md` og `IT2_FULLSTENDIG_FAGKOMPENDIUM_REA3049_REA3050.docx`, dersom de finnes i prosjektet. **Den nye 2-timersplanen i denne prompten overstyrer alle gamle datoer og planer.** Ikke vis gammel helgeplan som om den fortsatt er aktuell.

## 1. Brukerprofil og pedagogiske føringer

Utform opplevelsen for en intelligent nybegynner:

- Brukeren har ikke jobbet systematisk med IT2 før denne økten.
- Brukeren må ikke forventes å kunne variabler, datatyper, betingelser, løkker, funksjoner, lister, klasser, objekter, arv eller konstruktører på forhånd.
- Brukeren har tidligere sett helt grunnleggende Java-eksempler. **Java kan være foreløpig eksempelspråk dersom språk ikke kan identifiseres**, men du skal først undersøke eksisterende app, brukerens oppsett og eksisterende oppgaver etter hvilket språk som er brukt.
- Ikke lær bort flere programmeringsspråk parallelt. Hvis appen allerede er satt opp med et bestemt språk, bruk det. Hvis språket er ukjent, bruk pseudokode til å lære logikken og ett konsekvent språk (Java som foreløpig valg); merk tydelig at språket ikke nødvendigvis er et eksamenskrav.
- Bruk norsk bokmål i all undervisning, UI, forklaring, oppgaver, hint og muntlig trening. Behold engelske kodeord der de er en del av programmeringsspråket.
- Forklar fagbegreper med konkret hverdagseksempel, deretter faglig definisjon, så et lite kodeeksempel.
- Ikke bruk lange akademiske tekstblokker uten kontrollspørsmål. Men ikke gjør «Les»-innholdet overfladisk: forklaringene skal være grundige nok til at en nybegynner kan forstå stoffet uten å måtte søke andre steder.
- Ikke overless brukeren med 30 kapitler. Prioriter det de faktisk kan anvende i løpet av to timer.
- Ikke si at brukeren garantert består. Vis realistisk progresjon og kunnskapshull.

## 2. Oppdragsrekkefølge – ikke hopp over dette

### Steg A – Kartlegg eksisterende app

1. Finn prosjektets rotmappe og les `README`, package-/prosjektfiler, eksisterende instruksjoner og struktur.
2. Identifiser rammeverk, språk, startkommando, byggkommando, testkommando, navigasjon, datamodeller, lagring, kodeeditor/oppgavekomponenter og eksisterende læringsinnhold.
3. Start appen før endringer hvis mulig. Test de viktigste flytene. Noter kort hva som fungerer og hva som ikke fungerer.
4. Finn ut om appen har progresjonsdata eller brukerinnstillinger som må bevares. Ikke slett brukerdata eller eksisterende historikk.
5. Søk i prosjektet etter tidligere studieplaner, språkvalg, eksamensoppgaver eller andre tegn på forventet programmeringsspråk. Ikke anta at REA3050 har ett nasjonalt fastsatt programmeringsspråk.
6. Ikke bruk tid på omfattende nettlesing. Kjernepensum og kilder ligger i den lokale fagfilen. Dersom nett er tilgjengelig, bruk kun offisielle kilder for å kontrollere fakta; nettverkstilgang skal aldri være en forutsetning for at appen fungerer.

### Steg B – Lag en minimal endringsplan

Planen skal være kort og rettet mot de konkrete komponentene som må endres. Implementer umiddelbart etter kartlegging. Ikke stopp og be brukeren godkjenne en plan.

### Steg C – Implementer

Prioritert rekkefølge:

1. Appen starter på brukerens maskin.
2. Ny inngang: **«KRISEØKT – 2 TIMER»**.
3. Innhold fra fagfilen er integrert lokalt i appen eller lastes fra lokale filer på en måte som fungerer offline.
4. Lesing + aktiv gjenhenting + kodearbeid + muntlig forklaring er integrert i samme flyt.
5. Fremdrift lagres lokalt og tåler refresh/lukking.
6. Oppgaver, hint, fasit, testing og eksamenssimulator fungerer.
7. Test og bygg appen.

Ikke bruk økten på installasjonsarbeid, sky-backend, innlogging, brukerprofiler, animasjoner eller et stort visuelt redesign.

## 3. Ny brukerreise: den faktiske økten kl. 17:30–19:30

Appen skal åpne med en tydelig startside som sier at dette er én intensiv økt. Brukeren skal kunne trykke **Start økten** og komme direkte til første oppgave. Ikke krev konfigurering, onboarding, konto eller valg av tema.

Bruk denne tidsplanen som standard. Den skal være justerbar, men ikke erstattes av en flerdagersplan.

| Klokkeslett | Varighet | Fokus | Brukerens synlige leveranse |
|---|---:|---|---|
| 17:30–17:38 | 8 min | Rask diagnose og arbeidsmåte | Klarer å forklare input → behandling → output og lese et lite kodeuttrykk |
| 17:38–18:03 | 25 min | Kode fra null | Skriver egne variabler, if/else, løkke og enkel liste/array |
| 18:03–18:28 | 25 min | Funksjoner, kodeforståelse og feilsøking | Skriver en metode/funksjon, følger verdier og retter minst to feil |
| 18:28–18:48 | 20 min | Objektorientering og modellering | Lager/forstår en enkel klasse med attributter, konstruktør og metoder |
| 18:48–19:08 | 20 min | Integrert praktisk oppgave | Lager en enkel løsning fra oppgavetekst, tester den og forklarer den |
| 19:08–19:25 | 17 min | Muntlig eksamensøving og faglig bredde | Svarer høyt på kode-, test-, personvern-, data- og designspørsmål |
| 19:25–19:30 | 5 min | Avsluttende gjenhenting | Løser en kort oppgave uten hint og ser hva som fortsatt er svakt |

Øktens nøyaktige klokkeslett må ikke låse appen. Dersom brukeren starter senere, skal timeren kunne starte relativt fra start, mens rekkefølgen og tidsvektingen bevares.

## 4. Pedagogisk modell – obligatorisk for alle kodeemner

Hvert kodeemne skal følge denne progresjonen. Ikke hopp rett til en ferdig løsning.

1. **Forklar:** Grundig, kortfattet forklaring med ett konkret hverdagsbilde.
2. **Vis:** Lite kodeeksempel, med forklaring av hver linje og viktige symboler.
3. **Forutsi:** Brukeren skal skrive hva de tror blir resultatet før det vises.
4. **Spor:** Brukeren følger variabler og kontrollflyt trinn for trinn.
5. **Fullfør:** Brukeren fyller inn manglende linjer eller uttrykk.
6. **Feilsøk:** Brukeren finner og forklarer en feil.
7. **Skriv selv:** Brukeren skriver en liten løsning fra blankt felt.
8. **Forklar:** Brukeren forklarer sin løsning med egne ord.
9. **Vurder alternativ:** Brukeren foreslår en annen løsning og sier hva som blir bedre/dårligere.
10. **Overfør:** En ny oppgave med et annet tema, men samme programmeringsidé.

### Hint-system

Ha tre trinnvise hint:

- Hint 1: peker på hvordan problemet kan deles opp.
- Hint 2: peker på relevant struktur eller kodebegrep.
- Hint 3: viser nesten hele løsningen, men krever at brukeren fyller inn siste del.

Hint må være skjult som standard. Fasiten må være separat fra hintene og skjult til brukeren ber om den. Registrer om brukeren løste oppgaven uten hint, med hint eller etter å ha sett fasit.

## 5. Appens moduser og skjermbilder

Bygg om eksisterende navigasjon der det er mulig. Minstekrav:

### A. «KRISEØKT – 2 TIMER»

- Én primær knapp: Start økten.
- Synlig oversikt over øktens sju deler og tidsbruk.
- Vis at hovedmålet er selvstendig anvendelse og muntlig forklaring, ikke å lese alt.
- Vis status: ikke startet / pågår / gjennomført.
- Tilby «Fortsett der jeg slapp» dersom lokal progresjon finnes.

### B. «LÆR» – faktiske forklaringer

- Bruk fagfilen som autoritativt innhold.
- Hvert prioritert tema skal ha forståelig forklaring, begreper, eksempel, vanlige feil, praktisk relevans og kontrollspørsmål.
- Ikke kutt tekst ned til én setning eller noen få flashcards.
- Lag en tydelig merking av **MÅ KUNNE**, **BØR KUNNE** og **KJENNE IGJEN**.

### C. «KODELAB» – reell aktiv trening

- Et stort, tydelig skrivefelt eller kodeeditor, tilpasset brukerens skjerm.
- Vis kun én oppgave om gangen.
- Støtt å skrive fra blankt ark, fullføre manglende kode, rette feil og endre eksisterende løsning.
- Ha knapper for hint 1, hint 2, hint 3, «Sjekk svaret», «Vis eksempel på løsning» og «Forklar med egne ord».
- Dersom eksisterende app har en trygg, fungerende lokal kodekjører for det valgte språket, bruk den. Ikke installer eller bygg et usikkert generelt kodekjøringsmiljø i siste liten.
- Hvis ekte kjøring ikke er mulig, vær ærlig: bruk statisk kontroll, testtabell og sporingsoppgaver. Ikke kall pseudokode for kjørbar kode.
- Fasit skal forklare logikken og vanligste feil, ikke bare gi endelig kode.

### D. «LES OG FORKLAR KODE»

- Vis et lite kodeprogram.
- Still spørsmål om variabelverdier etter hver linje, rekkefølge, løkkeantall, betingelse og output.
- Gi mulighet for å svare fritekst, ikke bare flervalg.
- Etter svar: forklar både riktig resonnering og vanlige misforståelser.

### E. «FEILSØKER»

- Oppgaver som dekker syntaksfeil, kjøretidsfeil, logiske feil, datatypefeil, indeksfeil og grenseverdier.
- Brukeren må identifisere feilen, forklare hvorfor den oppstår, foreslå retting og beskrive en test.

### F. «OBJEKTORIENTERING»

- Klasse/objekt, attributt, metode, konstruktør, innkapsling, arv, komposisjon og enkel UML.
- Bruk først analogier fra reelle objekter, deretter kode og diagram.
- Minst én oppgave der brukeren går fra tekstlig krav til klasser og relasjoner.

### G. «MUNTLIG SENSOR»

- Still ett spørsmål om gangen.
- Vent på brukerens forklaring før du viser vurdering eller modellrespons.
- Spør naturlige oppfølgingsspørsmål som «Hvorfor valgte du det?», «Hva kan gå galt?», «Hvordan ville du testet dette?» og «Finnes det en annen løsning?».
- Ikke la brukeren klikke «Jeg kan ikke». Dersom de står fast, gi en nøytral startsetning eller et lite spørsmål som hjelper dem å resonnere.

### H. «EKSPRESS REPETISJON»

- Kort gjenhenting av sentrale begreper, men ikke la denne modusen erstatte koding.
- Bruk fritekst, forklaring og «hva ville du gjort?» i tillegg til flervalg.

## 6. Hva brukeren må øve på

Fagfilen inneholder detaljert pensum og oppgaver. Fordel undervisningen slik:

### Førsteprioritet – praktisk programmering

Brukeren skal kunne:

- forklare input, behandling og output
- opprette og bruke variabler
- forstå minst heltall, desimaltall, tekst og boolske verdier
- bruke regneoperatorer og sammenligninger
- skrive `if` / `else`
- bruke `for`- eller `while`-løkke
- lese og bruke en liste/array
- skrive en metode/funksjon med parameter og returverdi
- lese kode og forutsi output
- finne og rette en enkel feil
- skrive en test med forventet resultat

### Andreprioritet – objektorientering

Brukeren skal kunne:

- forklare klasse vs. objekt
- peke ut attributter og metoder
- forstå konstruktør
- opprette og bruke et objekt
- forklare arv som «er-en» og komposisjon som «har-en»
- lese/tegne et enkelt klassediagram

### Tredjeprioritet – bredde i læreplanen

Brukeren skal kunne gi en grunnleggende, faglig forklaring på:

- etiske dilemmaer og samfunnskonsekvenser
- personvern, informasjonssikkerhet og tilgangskontroll
- brukervennlighet og universell utforming
- valg mellom alternative design-/implementeringsløsninger
- systemutvikling og samarbeid
- CSV, JSON, database og grunnleggende datautveksling
- innhenting, enkel analyse og presentasjon av datasett
- gjenbrukbar kode

Appen skal synliggjøre at læreplanen har 11 kompetansemål, men ikke bruke like mye tid på alle. Praktisk programmering må ha størst tidsandel i denne nødsituasjonen.

## 7. Integrert praktisk hovedoppgave

Bruk en liten, selvstendig oppgave som kan løses på omtrent 15–20 minutter:

**Lagersystem for en liten butikk**

Systemet skal kunne:

1. lagre minst tre varer med navn, pris og antall på lager
2. vise varene
3. beregne samlet verdi av lageret
4. sjekke om en vare finnes
5. registrere et salg og redusere antallet
6. hindre salg dersom varen ikke finnes eller lagerantallet er for lavt

Oppgaven skal introduseres med et kort kravdokument. Brukeren må først beskrive input, behandling og output, deretter velge datastruktur, skrive pseudokode eller kode, teste med minst tre tilfeller og forklare løsningen. En objektorientert utvidelse kan vises som ekstra utfordring dersom tiden tillater det.

**Viktig:** Ikke gi denne oppgaven ferdig løsning fra start. Bygg den opp stegvis og la brukeren kode. Fasit finnes i fagfilen.

## 8. Muntlig svarramme – skal øves inn aktivt

Vis denne setningsrammen som hjelp når brukeren stopper opp, men ikke presenter den som et manus som må pugges ordrett:

> «Jeg vil først dele opp problemet. Input er ___. Resultatet vi ønsker er ___. Jeg ville lagret ___ i ___. Deretter ville jeg brukt ___ for å ___. Jeg kan teste løsningen med ___, og jeg forventer ___. En alternativ løsning er ___; fordelen er ___, mens ulempen er ___.»

Tren også brukeren på denne rekkefølgen:

1. Forstå og gjenta oppgaven med egne ord.
2. Avklare input, output og eventuelle begrensninger.
3. Dele problemet i små steg.
4. Velge datastruktur og kontrollstruktur.
5. Skrive/endre kode eller beskrive pseudokode.
6. Forklare viktige linjer.
7. Teste normaltilfelle, grenseverdi og ugyldig input.
8. Sammenligne en alternativ løsning.
9. Nevne én begrensning og én forbedring.

**Ikke lær brukeren å late som de kan noe de ikke kan.** Lær dem å vise reell resonnering. Når de er usikre på syntaks, kan de si hva de prøver å få programmet til å gjøre, skrive pseudokode, og deretter prøve å oversette det til korrekt syntaks.

## 9. Vurdering og fremdrift

Ikke bruk en vilkårlig prosent- eller quizscore som bevis på eksamensmestring. Vurder hvert ferdighetsområde på denne skalaen:

- **0 – Ikke prøvd:** Ingen demonstrasjon ennå.
- **1 – Gjenkjenner:** Kan kjenne igjen begrepet, men får ikke forklart eller brukt det.
- **2 – Med støtte:** Klarer det med hint eller eksempel.
- **3 – Selvstendig:** Klarer enkel ny oppgave uten hint og kan forklare den.
- **4 – Overfører:** Kan tilpasse løsningen til et nytt krav, teste og vurdere alternativer.

Kjerneområder som må spores separat:

1. Variabler/datatyper/uttrykk
2. If/else og boolsk logikk
3. Løkker
4. Lister/arrayer
5. Funksjoner/metoder
6. Kodelesing og sporing
7. Feilsøking og testing
8. Klasse/objekt/konstruktør/metode
9. Modellering/UML
10. Dataformater/datasett
11. Etikk/personvern/sikkerhet
12. Brukervennlighet/systemutvikling/alternativer

«Selvstendig» skal kun gis når brukeren faktisk har svart eller skrevet en løsning uten hint. Hvis brukeren har sett fasiten, kan den aktuelle oppgaven ikke registreres som løst selvstendig.

Avslutt økten med en liten diagnostisk rapport:

- Hva brukeren faktisk klarte selv.
- Hva som bare gikk med støtte.
- Hvilke to–tre ting som er viktigst å repetere før eksamen.
- Hvilke temaer som ikke ble rukket.
- En ærlig vurdering av usikkerhet. Ikke lov bestått.

## 10. Datamodell, lagring og robusthet

Tilpass eksisterende arkitektur i stedet for å innføre en ny. Minstekrav:

- Lagre øktstatus, siste oppgave, svar og mestringsnivå lokalt.
- Refresh skal ikke slette fremdrift.
- En knapp for å nullstille kun den nye økten må ha bekreftelse. Ikke slett annen apphistorikk.
- Faginnhold skal være lokalt tilgjengelig/offline.
- Appen skal være rask, lesbar og stabil på vanlig Windows-PC.
- Bruk eksisterende komponenter og design der de er gode nok.
- Ingen eksterne API-kall må være nødvendige for at kodeoppgaver eller faginnhold skal vises.
- Behold brukerens eksisterende filer og innhold. Ikke skriv over original fagfil.

## 11. Viktige eksamensforbehold

REA3050 er lokalt utarbeidet og lokalt sensurert. Ikke hev at det finnes ett nasjonalt standardspørsmål eller ett bestemt programmeringsspråk. Bruk offisielle sider som kilde for rammer og læreplan, ikke gjetting.

Kildene som skal gjenspeiles i appens kilde-/informasjonsside:

- Udir – kompetansemål etter Informasjonsteknologi 2 (INF01-03): https://www.udir.no/lk20/inf01-03/kompetansemaal-og-vurdering/kv978
- Udir – fagkode REA3050, muntlig-praktisk: https://www.udir.no/lk20/fagkoder/rea3050
- Udir – regler for muntlig og muntlig-praktisk eksamen: https://www.udir.no/eksamen-og-prover/eksamen/muntlig-eksamen/
- Oslo kommune – eksamen i videregående skole: https://www.oslo.kommune.no/skole-og-utdanning/eksamen-og-elevvurdering/eksamen/eksamen-i-videregaende-skole

På Udir-siden for REA3050 fremgår det at eksamen er muntlig-praktisk, lokalt utarbeidet og lokalt sensurert. Oslo kommunes side oppgir at muntlig-praktisk eksamen kan vare inntil 45 minutter og at oppgave/tema organiseres lokalt. Udir beskriver at tidsrammen for eventuell forberedelsesdel i LK20-fag avhenger av fagets vurderingsordning og fastsettes innenfor gjeldende regler. **Ikke legg inn en bestemt forberedelsestid, hjelpemiddelregel eller eksamensstruktur som universell sannhet.** Brukerens egne eksamenspapirer og informasjon fra eksamensstedet gjelder.

## 12. Designkrav

- Brukeren skal alltid se hvilken del av økten de er i, hvor lang tid som er satt av og hva de skal kunne demonstrere.
- Store, tydelige knapper. Ingen unødvendige menyer.
- God kontrast, ryddig typografi og god plass rundt kodefelt.
- Ikke bruk gamification som distraherer fra læring.
- Ikke legg inn dekorative badges overalt.
- Ikke gjør lesetekst så liten at den blir tung å lese.
- Ikke lås læringsinnhold bak en quizscore.
- Ikke la en timer automatisk avbryte oppgaver; den skal veilede, ikke straffe.

## 13. Testkrav før du er ferdig

Du skal selv gjennomføre og rapportere:

1. Appen kan starte med dokumentert kommando.
2. Bygget lykkes uten nye feil.
3. Start/fortsett økt fungerer.
4. Alle de sju øktdelene kan åpnes og fullføres.
5. Kodeoppgaver viser tekst og kode korrekt.
6. Hint er skjult og åpnes i riktig rekkefølge.
7. Fasit vises først etter brukerhandling.
8. Svar/progresjon overlever refresh.
9. Muntlig sensor stiller ett spørsmål om gangen.
10. Fremdriftsrapporten skiller mellom selvstendig, støttet og fasitbasert løsning.
11. Offline-modus fungerer dersom appen ellers er ment å være offline.
12. Ingen gammel studiedato eller helgeplan vises som kommende.

Hvis et krav ikke lar seg implementere innen rimelig tid, si konkret hva som ikke ble løst og lever det viktigste som fungerer. Ikke late som uferdig funksjonalitet er ferdig.

## 14. Tidsbudsjett for utviklingsarbeidet

Brukerens studieøkt er ekstremt kort. Ikke bruk hele økten på å bygge appen.

- Kartlegging av prosjektet: rask og målrettet.
- Implementer en fungerende minimumsversjon først.
- Gjenbruk eksisterende kodeeditor, oppgavekomponenter og navigasjon.
- Ikke refaktorer hele kodebasen.
- Ikke legg til avhengigheter uten at de er helt nødvendige.
- Hvis en funksjon er usikker eller tidkrevende, velg en enklere løsning som gir reell trening.
- Prioriter at brukeren kan begynne å lese og kode i appen fremfor at alle historiske deler av appen er perfekte.

## 15. Sluttleveranse

Når du er ferdig, gi brukeren:

1. En kort oversikt over hva du endret.
2. Hvilke eksisterende funksjoner/data du bevarte.
3. Hvordan brukeren starter appen, med eksakt kommando.
4. Hvor i appen de starter kl. 17:30.
5. Hvilke deler som faktisk er testet.
6. Eventuelle begrensninger eller feil som fortsatt finnes.

Start nå med å undersøke eksisterende app. Ikke spør brukeren om ting du kan finne i prosjektet. Ikke stopp ved forslag, skisser eller pseudokode; implementer den fungerende løsningen.
