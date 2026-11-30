%%% k01 | begrep | programmering | MÅ | k-algoritmer | b1
%% q
Hva er en algoritme?
%% a
En algoritme er en systematisk, trinnvis framgangsmåte for å løse et problem eller utføre en oppgave. Den kan beskrives med tekst, pseudokode eller flytskjema før den implementeres i kode.
%% e
En oppskrift med presise steg i riktig rekkefølge.
%% x
Finn billigste vare: anta at første er billigst, gå gjennom resten, oppdater ved lavere pris.

%%% k02 | skill | programmering | MÅ | k-algoritmer | b1
%% q
Hva er forskjellen på en **algoritme** og et **program**?
%% a
Algoritmen beskriver framgangsmåten for å løse problemet. Programmet er instruksjonene implementert i et programmeringsspråk slik at en datamaskin kan utføre dem.
%% e
Algoritmen er ideen/oppskriften; programmet er oppskriften skrevet i Java (eller et annet språk).
%% x
«Summer alle prisene» er en algoritme. En Java-metode med en for-løkke som gjør det, er et program.

%%% k03 | begrep | programmering | MÅ | p-ipo | b1
%% q
Hva betyr **input → behandling → output**?
%% a
Input er data programmet mottar. Behandling er beregningene eller valgene programmet gjør. Output er resultatet det produserer.
%% e
Inn – gjør noe – ut.
%% x
Pris og antall (input), multipliser (behandling), vis totalpris (output).

%%% k04 | begrep | programmering | MÅ | p-variabler | b1
%% q
Hva er en variabel?
%% a
En variabel er et navngitt sted der programmet lagrer en verdi som kan brukes og ofte endres.
%% e
En merket boks: navnet på utsiden, verdien inni.
%% x
`int antall = 4;` lagrer verdien 4 under navnet `antall`.

%%% k05 | begrep | programmering | MÅ | p-variabler | b1
%% q
Hva er en datatype?
%% a
En datatype beskriver hvilken type verdi en variabel eller et uttrykk har, og hvilke operasjoner som er meningsfulle. Eksempler er heltall, desimaltall, tekst og boolsk verdi.
%% e
Hva slags «ting» verdien er – det gir mening å gange tall, men ikke tekst.
%% x
`int lager`, `double pris`, `String navn`, `boolean tilgjengelig`.

%%% k06 | skill | programmering | MÅ | p-variabler | b1
%% q
Hva er forskjellen på en **variabel** og en **konstant**?
%% a
En variabel kan få ny verdi underveis. En konstant er ment å beholde samme verdi etter at den er definert.
%% e
Variabelen kan endres; konstanten er fast.
%% x
`int lager = 12;` (endres ved salg) vs. `final double MOMS = 0.25;` (fast sats brukt flere steder).

%%% k07 | skill | programmering | MÅ | p-operatorer | b1
%% q
Hva er forskjellen på **tilordning** og **sammenligning**?
%% a
Tilordning lagrer en verdi i en variabel. Sammenligning undersøker forholdet mellom verdier og gir sann/usann. I mange språk (bl.a. Java) brukes `=` til tilordning og `==` til likhetssammenligning.
%% e
`=` legger noe i boksen. `==` spør om to ting er like.
%% x
`lager = 0;` setter lager til 0. `if (lager == 0)` spør om lager er 0.

%%% k08 | begrep | programmering | MÅ | p-operatorer | b1
%% q
Hva er en boolsk verdi?
%% a
En boolsk verdi har bare to muligheter: sann eller usann (`true` eller `false`). Den brukes blant annet i betingelser og sammenligninger.
%% e
Et ja/nei-svar.
%% x
`boolean erUtsolgt = lager == 0;`

%%% k09 | begrep | programmering | MÅ | p-betingelser | b1
%% q
Hva gjør en **if/else**-setning?
%% a
Den lar programmet velge mellom ulike kodeblokker basert på om en betingelse er sann eller usann.
%% e
«Hvis dette stemmer, gjør A – ellers gjør B.» Bare én av blokkene kjøres.
%% x
Hvis lagerantall er større enn null, tillat salg; ellers vis «utsolgt».

%%% k10 | praksis | programmering | MÅ | p-lokker | b1
%% q
Når bør du bruke en løkke?
%% a
Når en operasjon skal gjentas, for eksempel når programmet skal gå gjennom alle varer i en liste, summere priser eller behandle flere registreringer. En løkke unngår at samme kode må skrives mange ganger.
%% e
Når du ellers ville kopiert samme linje mange ganger.
%% x
Vise alle 20 varene i en nettbutikk med én løkke i stedet for 20 utskriftslinjer.

%%% k11 | skill | programmering | MÅ | p-lokker | b1
%% q
Hva er den vanlige forskjellen på en **for-løkke** og en **while-løkke**?
%% a
En for-løkke brukes ofte når du går gjennom en samling eller har et tydelig antall repetisjoner. En while-løkke fortsetter så lenge en betingelse er sann. I en while-løkke må du passe på at betingelsen etter hvert kan bli usann.
%% e
For = «for hver / N ganger». While = «så lenge …».
%% x
For: gå gjennom alle varene. While: spør om PIN så lenge den er feil.

%%% k12 | begrep | programmering | MÅ | p-lokker | b1
%% q
Hva er en uendelig løkke?
%% a
En løkke som aldri avsluttes fordi stoppbetingelsen aldri blir usann eller fordi løkkevariabelen ikke oppdateres riktig. Den kan gjøre at programmet henger eller bruker unødvendige ressurser.
%% e
Løkken går og går – programmet blir aldri ferdig.
%% x
`while (lager > 0) { System.out.println(lager); }` – lager endres aldri inni løkken.

%%% k13 | begrep | programmering | MÅ | p-lister | b1
%% q
Hva er en liste eller array?
%% a
En datastruktur som lagrer flere elementer i en bestemt rekkefølge, slik at programmet kan behandle dem samlet.
%% e
Én variabel som holder mange verdier på rad.
%% x
`double[] priser = {20.0, 35.5, 10.0};`

%%% k14 | begrep | programmering | MÅ | p-lister | b1
%% q
Hva er en indeks i en liste?
%% a
En indeks er posisjonen som brukes for å hente et element i en liste eller array. Mange språk (bl.a. Java) starter på indeks 0. En indeks som ikke finnes, gir en feil.
%% e
Plassnummeret – og første plass er 0.
%% x
`varer[0]` er første vare. I en liste med 3 elementer er siste indeks 2.

%%% k15 | begrep | programmering | MÅ | p-funksjoner | b1
%% q
Hva er en funksjon?
%% a
En funksjon er en navngitt, avgrenset kodeblokk som utfører en oppgave. Den kan ta imot input gjennom parametere og returnere et resultat. Funksjoner gjør kode mer gjenbrukbar og lettere å teste.
%% e
En liten maskin: noe inn, jobben gjøres, noe ut.
%% x
`beregnTotal(pris, antall)` returnerer `pris * antall`.

%%% k16 | skill | programmering | MÅ | p-funksjoner | b1
%% q
Hva er forskjellen på **parameter** og **argument**?
%% a
Parameteren er variabelen som står i funksjonens definisjon. Argumentet er den konkrete verdien som sendes inn når funksjonen kalles.
%% e
Parameter = plassholder. Argument = faktisk verdi.
%% x
I `double beregnTotal(double pris, int antall)` er `pris` og `antall` parametere. I kallet `beregnTotal(50, 3)` er 50 og 3 argumenter.

%%% k17 | skill | programmering | MÅ | p-funksjoner | b1
%% q
Hva er forskjellen på **print** og **return**?
%% a
Print viser tekst eller en verdi til brukeren/konsollen. Return sender en verdi tilbake fra funksjonen slik at resten av programmet kan bruke den videre. Utskrift er ikke automatisk en returverdi.
%% e
Print = vis det. Return = gi det tilbake så det kan brukes.
%% x
`double t = beregnTotal(50, 3);` virker bare hvis metoden returnerer verdien – ikke hvis den bare skriver den ut.

%%% k18 | muntlig | programmering | MÅ | k-algoritmer | b1
%% q
Forklar hva **pseudokode** er, og hvorfor det kan være nyttig.
%% a
Pseudokode beskriver algoritmens steg med et enkelt, strukturert språk uten å følge alle syntaksreglene i et bestemt programmeringsspråk. Det gjør det lettere å planlegge og kontrollere logikken før man koder.
%% e
«Nesten-kode» på vanlig språk – ikke kjørbar.
%% x
`FOR hver vare: HVIS lager = 0: skriv «utsolgt»`.

%%% k19 | begrep | programmering | BØR | p-funksjoner
%% q
Hva er **scope** (virkeområde) for en variabel?
%% a
Scope beskriver hvor i programmet en variabel er tilgjengelig. En lokal variabel kan bare brukes inne i funksjonen eller kodeblokken der den er definert.
%% e
Hvor variabelen «finnes».
%% x
En variabel laget inne i `beregnTotal` kan ikke brukes i `main`.

%%% k20 | begrep | testing | BØR | k-validering
%% q
Hva er **validering** av input?
%% a
Validering er å kontrollere at data som kommer inn følger kravene før programmet bruker dem.
%% e
Sjekke at input er gyldig før du bruker det.
%% x
Kontrollere at antall er et positivt heltall og at e-postfeltet ikke er tomt.

%%% k21 | begrep | oop | MÅ | o-klasse | b1
%% q
Hva er objektorientert programmering (OOP)?
%% a
En programmeringsmåte der programmet organiseres rundt objekter som samler data (attributter) og funksjonalitet (metoder).
%% e
Programmet bygges av «ting» som vet noe og kan gjøre noe.
%% x
Et lagersystem med klassene `Vare`, `Lager` og `Kunde`.

%%% k22 | skill | oop | MÅ | o-klasse | b1
%% q
Hva er forskjellen på en **klasse** og et **objekt**?
%% a
Klassen er malen eller definisjonen. Objektet er en konkret instans laget fra klassen, med egne verdier.
%% e
Klassen er pepperkakeformen; objektene er pepperkakene.
%% x
Klassen `Vare` beskriver hvilke data en vare har; objektet `melk` (Melk, 24,90 kr, 12 stk) er én bestemt vare.

%%% k23 | begrep | oop | MÅ | o-attributt | b1
%% q
Hva er et attributt?
%% a
Et attributt er data eller en egenskap som tilhører et objekt og beskriver tilstanden dets.
%% e
Noe objektet vet om seg selv.
%% x
`navn`, `pris` og `lager` i et Vare-objekt.

%%% k24 | begrep | oop | MÅ | o-attributt | b1
%% q
Hva er en metode?
%% a
En metode er en funksjon som hører til en klasse eller et objekt. Den beskriver en handling eller operasjon objektet kan utføre.
%% e
Noe objektet kan gjøre.
%% x
`melk.selg(2)` – metoden `selg` trekker 2 fra lageret til melk-objektet.

%%% k25 | begrep | oop | MÅ | o-konstruktor | b1
%% q
Hva er en konstruktør?
%% a
En konstruktør er en spesiell del av en klasse som kjøres når et objekt opprettes. Den setter startverdier for objektets attributter. I Java har den samme navn som klassen og ingen returtype.
%% e
Koden som «setter opp» et nytt objekt.
%% x
`new Vare("Melk", 24.90, 12)` kjører konstruktøren, som lagrer navn, pris og lager i objektet.

%%% k26 | begrep | oop | MÅ | o-innkapsling | b1
%% q
Hva betyr **innkapsling**?
%% a
Innkapsling betyr å samle data og funksjonalitet i en enhet og kontrollere hvordan den interne tilstanden kan leses eller endres. Det beskytter mot ugyldige endringer og gjør ansvar tydeligere.
%% e
Objektet passer på egne data; andre må gå via metodene.
%% x
`private int lager;` + `selg()` som nekter å gjøre lageret negativt.

%%% k27 | skill | oop | MÅ | o-arv | b1
%% q
Hva er forskjellen på **arv** og **komposisjon**?
%% a
Arv uttrykker vanligvis et «er-en»-forhold: en undertype er en spesialisert type av en annen. Komposisjon uttrykker et «har-en»-forhold: et objekt består av eller bruker andre objekter. Komposisjon er ofte et mer fleksibelt valg når det ikke er et ekte «er-en»-forhold.
%% e
«Er en» → arv. «Har en» → komposisjon.
%% x
Arv: en `Matvare` er et `Produkt`. Komposisjon: en `Ordre` har en `Kunde` og en liste med varer.

%%% k28 | begrep | oop | BØR | o-klasse
%% q
Hva er en **instans**?
%% a
En instans er et konkret objekt opprettet fra en klasse.
%% e
Et annet ord for objekt.
%% x
«`melk` er en instans av klassen `Vare`.»

%%% k29 | begrep | oop | BØR | o-uml
%% q
Hva viser et **UML-klassediagram**?
%% a
Det viser klasser, sentrale attributter og metoder, samt relasjoner mellom klasser (f.eks. arv og «har-en» med multiplisitet). Det brukes for å planlegge eller forklare strukturen i et objektorientert system.
%% e
Et kart over klassene og hvordan de henger sammen.
%% x
Boksen `Vare` med `- pris : double` og `+ selg(antall: int)`, og en strek `Lager 1 —— * Vare`.

%%% k30 | muntlig | oop | BØR | o-arv
%% q
Når kan **komposisjon** være bedre enn **arv**?
%% a
Når et objekt trenger å bruke andre objekter uten å være en spesialisert type av dem. Komposisjon kan gjøre løsningen mer fleksibel og redusere sterk kobling mellom klasser.
%% e
Hvis «er en» ikke stemmer, bruk «har en».
%% x
`Lager` bør ha en privat `ArrayList<Vare>` i stedet for å arve fra `ArrayList` – da bestemmer lageret selv hvilke operasjoner som er lov.

%%% k31 | begrep | testing | MÅ | k-testing | b1
%% q
Hva er et **testtilfelle**?
%% a
Et testtilfelle beskriver en bestemt input eller situasjon, hva som skal skje, og hvilket resultat som forventes. Det gjør det mulig å kontrollere om programmet oppfører seg riktig.
%% e
«Når jeg gjør dette, skal dette skje.»
%% x
Lager 10, selg 2 → forventet: salget godkjennes og lager blir 8.

%%% k32 | praksis | testing | MÅ | k-testing | b1
%% q
Hvilke **tre typer tilfeller** bør du minst tenke på når du tester?
%% a
Et normalt tilfelle, en grenseverdi og ugyldig eller uventet input.
%% e
Vanlig bruk, akkurat på kanten, og noe som ikke er lov.
%% x
Lagersalg: nok varer (normalt), akkurat siste vare (grense), og forsøk på å selge flere enn lageret eller et negativt antall (ugyldig).

%%% k33 | begrep | testing | MÅ | k-feilsok | b1
%% q
Hva er en **syntaksfeil**?
%% a
En feil der koden bryter med reglene i programmeringsspråket, for eksempel manglende parentes eller feil skrevet nøkkelord. Programmet kan ofte ikke kompileres eller starte før feilen er rettet.
%% e
«Grammatikkfeil» i koden.
%% x
`System.out.println("Hei")` uten semikolon i Java.

%%% k34 | begrep | testing | MÅ | k-feilsok | b1
%% q
Hva er en **kjøretidsfeil**?
%% a
En feil som oppstår mens programmet kjører, for eksempel ved deling på null, tilgang til en indeks som ikke finnes, eller forsøk på å bruke en verdi på feil måte.
%% e
Programmet starter, men krasjer underveis.
%% x
`varer[5]` når listen har 3 elementer, eller `Integer.parseInt("abc")`.

%%% k35 | begrep | testing | MÅ | k-feilsok | b1
%% q
Hva er en **logisk feil**?
%% a
Koden kjører, men gjør noe annet enn det som var ment, slik at resultatet blir feil.
%% e
Ingen feilmelding – bare feil svar.
%% x
Programmet legger sammen pris og antall i stedet for å multiplisere dem.

%%% k36 | skill | testing | MÅ | k-testing | b1
%% q
Hva er forskjellen på **testing** og **feilsøking**?
%% a
Testing undersøker om programmet gir forventet resultat. Feilsøking er prosessen med å finne årsaken til en feil og rette den. Testing kan avdekke problemer som feilsøking deretter undersøker.
%% e
Testing: «Er noe galt?» Feilsøking: «Hvorfor, og hvordan retter jeg det?»
%% x
En test viser at totalprisen blir 53 i stedet for 150. Feilsøkingen finner at koden bruker `+` i stedet for `*`.

%%% k37 | begrep | testing | BØR | k-testing
%% q
Hva er en **grenseverdi**?
%% a
En verdi ved eller nær grensen for hva systemet tillater. Slike verdier er viktige å teste fordi feil ofte oppstår rundt min-/maksverdier, tomme lister, null og siste gyldige indeks.
%% e
Akkurat på kanten.
%% x
Kravet er «minst 8 tegn»: test 7 og 8 tegn.

%%% k38 | begrep | testing | BØR | k-feilsok
%% q
Hva er **debugging**?
%% a
Debugging er feilsøking: å undersøke programmets oppførsel, følge verdier og kontrollflyt, finne årsaken til feil og rette den systematisk.
%% e
Detektivarbeid i koden.
%% x
Sette inn `System.out.println("sum=" + sum)` i løkken for å se hvor summen blir feil, eller bruke stoppunkter i en debugger.

%%% k39 | begrep | systemutvikling | BØR | k-gjenbruk
%% q
Hva er **gjenbrukbar kode**?
%% a
Kode som er utformet slik at den kan brukes flere steder eller i flere sammenhenger uten unødvendig kopiering. Funksjoner, metoder, klasser og moduler kan bidra til gjenbruk.
%% e
Skriv én gang, bruk mange ganger.
%% x
Én metode `prisMedMoms()` brukt både i handlekurven og på kvitteringen.

%%% k40 | muntlig | testing | BØR | k-feilsok
%% q
Hvordan ville du gått fram dersom programmet ga **feil resultat**?
%% a
Først gjenskape feilen og finne inputen som utløser den. Så følge verdiene og kontrollflyten, avgrense hvor feilen oppstår, gjøre én rettelse om gangen og teste på nytt med både det opprinnelige tilfellet og andre relevante tilfeller.
%% e
Gjenskap → finn hvor → undersøk verdier → én endring → test igjen.
%% x
Totalpris blir feil for 3 varer: jeg skriver ut pris, antall og sum underveis og ser at summen nullstilles inni løkken.

%%% k41 | begrep | data | BØR | d-data
%% q
Hva er et **datasett**?
%% a
En organisert samling data som kan undersøkes eller analyseres, ofte med rader (poster) og kolonner (egenskaper).
%% e
En tabell med data om et tema.
%% x
En tabell med salg: dato, vare, pris og kategori.

%%% k42 | begrep | data | BØR | d-data
%% q
Hva er **datakvalitet**?
%% a
Hvor godt dataene egner seg til formålet. Relevans, korrekthet, fullstendighet, konsistens og aktualitet er eksempler på kvalitetsaspekter.
%% e
Hvor gode og pålitelige dataene er.
%% x
«Oslo» og «oslo» som to ulike verdier, eller tomme prisfelt, gir dårlig datakvalitet.

%%% k43 | begrep | data | BØR | d-formater
%% q
Hva er **CSV**?
%% a
Et enkelt tekstformat for tabell-lignende data. Verdier skilles av et skilletegn, ofte komma eller semikolon, og hver linje er gjerne en rad.
%% e
En tabell lagret som ren tekst.
%% x
`navn;pris;lager` og så `Melk;24.90;12`.

%%% k44 | begrep | data | BØR | d-formater
%% q
Hva er **JSON**?
%% a
Et tekstformat for strukturerte data som organiseres med nøkler og verdier, objekter og lister. Det brukes ofte når programmer utveksler data via webtjenester.
%% e
Data med navnelapper som kan nøstes.
%% x
`{"navn": "Melk", "pris": 24.90, "lager": 12}`

%%% k45 | skill | data | BØR | d-formater
%% q
Hva er en viktig forskjell mellom **CSV** og **JSON**?
%% a
CSV passer godt til enkle tabellrader og kolonner. JSON kan uttrykke mer nøstet struktur med objekter, lister og navngitte felt. Valget avhenger av hvordan dataene er organisert og skal brukes.
%% e
CSV = flat tabell. JSON = nøstet struktur med navn på feltene.
%% x
En prisliste passer i CSV. En ordre med kunde og mange ordrelinjer passer bedre i JSON.

%%% k46 | begrep | data | BØR | d-database
%% q
Hva er en **database**?
%% a
En strukturert samling data som lagres slik at de kan søkes, leses, endres og vedlikeholdes. En relasjonsdatabase organiserer data i tabeller med relasjoner mellom dem.
%% e
Et organisert lager for data – med regler, relasjoner og tilgangskontroll.
%% x
En nettbutikk med tabellene Vare, Kunde og Ordre.

%%% k47 | begrep | data | BØR | d-database
%% q
Hva er en **primærnøkkel**?
%% a
Et felt eller en kombinasjon av felt som identifiserer hver rad i en tabell unikt. Den hindrer at to rader forveksles.
%% e
Et unikt ID-nummer for hver rad.
%% x
`id` i tabellen Kunde – to kunder kan hete det samme, men har ulik id.

%%% k48 | begrep | data | BØR | d-sql
%% q
Hva er **SQL**?
%% a
Et språk som brukes til å hente, legge til, endre og i noen sammenhenger definere data i relasjonsdatabaser.
%% e
Språket man «spør» databasen med.
%% x
`SELECT navn FROM Vare WHERE lager = 0;`

%%% k49 | kode | data | BØR | d-sql
%% q
Hva gjør denne spørringen?

```sql
SELECT navn, pris FROM Vare WHERE pris < 50;
```
%% a
`SELECT` angir hvilke kolonner som hentes (navn og pris). `WHERE` filtrerer hvilke rader som tas med – her bare varer som koster under 50.
%% e
SELECT = hvilke kolonner. WHERE = hvilke rader.
%% x
Resultatet er en liste med navn og pris på alle billige varer.

%%% k50 | begrep | data | KJENNE | d-api
%% q
Hva er et **API**?
%% a
Et definert grensesnitt som gjør at programmer kan kommunisere med en annen tjeneste eller komponent. Et API beskriver hvordan man kan be om eller sende data/funksjoner; det er ikke i seg selv det samme som databasen.
%% e
Menyen et program kan bestille fra – uten å gå inn på kjøkkenet.
%% x
En vær-app sender en forespørsel til et vær-API og får værmeldingen tilbake som JSON.

%%% k51 | muntlig | data | BØR | d-data
%% q
Hvorfor bør du **undersøke et datasett** før du analyserer det?
%% a
Fordi datasettet kan inneholde manglende verdier, duplikater, feil formater, ekstreme verdier eller skjevheter. Dårlig datakvalitet kan gi misvisende analyser og konklusjoner.
%% e
Dårlige data inn gir dårlige svar ut.
%% x
Et salg registrert to ganger gjør at en vare ser ut til å selge dobbelt så godt som den gjør.

%%% k52 | begrep | sikkerhet | BØR | s-cia
%% q
Hva betyr **konfidensialitet**?
%% a
At informasjon bare er tilgjengelig for personer eller systemer som har lov til å se den.
%% e
Hemmelig for uvedkommende.
%% x
Bare eleven, foresatte og lærere kan se elevens karakterer.

%%% k53 | begrep | sikkerhet | BØR | s-cia
%% q
Hva betyr **integritet** i informasjonssikkerhet?
%% a
At informasjon er korrekt og ikke endres eller ødelegges på uautorisert eller uønsket måte.
%% e
Dataene er riktige og ikke tuklet med.
%% x
En elev skal ikke kunne endre sin egen karakter; endringer logges.

%%% k54 | begrep | sikkerhet | BØR | s-cia
%% q
Hva betyr **tilgjengelighet** i informasjonssikkerhet?
%% a
At informasjon og systemer er tilgjengelige for autoriserte brukere når de trenger dem.
%% e
Systemet virker når det trengs.
%% x
Eksamenssystemet må være oppe under eksamen; backup gjør at data kan gjenopprettes.

%%% k55 | begrep | sikkerhet | BØR | s-autent
%% q
Hva er **autentisering**?
%% a
Å kontrollere eller bekrefte identiteten til en bruker eller et system, for eksempel med passord eller flerfaktorautentisering.
%% e
«Hvem er du?» – bevis det.
%% x
Innlogging med passord og engangskode på mobilen.

%%% k56 | begrep | sikkerhet | BØR | s-autent
%% q
Hva er **autorisering**?
%% a
Å bestemme hvilke ressurser eller handlinger en innlogget bruker har tillatelse til. Identitet og tillatelser er to forskjellige spørsmål.
%% e
«Hva har du lov til?»
%% x
En lærer kan registrere karakterer; en elev kan bare se sine egne.

%%% k57 | skill | sikkerhet | BØR | s-autent
%% q
Hva er forskjellen på **autentisering** og **autorisering**?
%% a
Autentisering svarer på «hvem er du?». Autorisering svarer på «hva har du lov til å gjøre?». En bruker kan være korrekt innlogget, men likevel ikke ha tilgang til alle data.
%% e
Først bevise hvem du er, så få riktige tillatelser.
%% x
I skoleportalen er både elev og lærer innlogget (autentisert), men bare læreren kan endre karakterer (autorisert).

%%% k58 | skill | sikkerhet | BØR | s-krypt
%% q
Hva er forskjellen på **kryptering** og **hashing**?
%% a
Kryptering beskytter data slik at de kan gjøres lesbare igjen med riktig nøkkel. Hashing lager en enveis representasjon/kontrollverdi som normalt ikke skal kunne reverseres. Passord bør lagres med en egnet, saltet passordhash-funksjon.
%% e
Kryptering = lås med nøkkel. Hashing = fingeravtrykk som ikke kan gjøres om.
%% x
HTTPS krypterer trafikken. Databasen lagrer passord som saltet hash.

%%% k59 | begrep | sikkerhet | BØR | s-personvern
%% q
Hva er **dataminimering**?
%% a
Å begrense innsamling og bruk av personopplysninger til det som er nødvendig for et tydelig formål. Ikke samle inn informasjon bare fordi det er mulig.
%% e
Samle inn så lite som mulig.
%% x
En nettbutikk trenger leveringsadresse, men ikke fødselsdato, for å sende en pakke.

%%% k60 | skill | sikkerhet | BØR | s-personvern
%% q
Hva er forskjellen på **personvern** og **informasjonssikkerhet**?
%% a
Personvern handler om vern av mennesker og ansvarlig behandling av personopplysninger. Informasjonssikkerhet handler om å beskytte informasjon og systemer, blant annet gjennom konfidensialitet, integritet og tilgjengelighet. God sikkerhet støtter personvernet, men begrepene er ikke identiske.
%% e
Personvern = mennesket og rettighetene. Sikkerhet = beskytte dataene.
%% x
Et godt sikret system bryter likevel personvernet hvis det samler inn langt mer data enn nødvendig.

%%% k61 | praksis | sikkerhet | BØR | s-tilgang
%% q
Nevn **tre tiltak** for å beskytte brukerdata.
%% a
For eksempel: samle inn minst mulig data, bruke tilgangskontroll, kryptere data ved behov, lagre passord med egnet hashing, oppdatere programvare, ta sikkerhetskopi og begrense hvor lenge data lagres.
%% e
Lite data, riktig tilgang, god lagring og backup.
%% x
I en treningsapp: bare e-post og passord ved registrering, passord som saltet hash, og daglig testet backup.

%%% k62 | begrep | etikk | BØR | s-etikk
%% q
Hva betyr en **etisk vurdering** av en IT-løsning?
%% a
Å undersøke hvem løsningen påvirker, hvilke fordeler og skader den kan føre til, hvordan data brukes, om den behandler mennesker rettferdig, og hvem som har ansvar for konsekvensene.
%% e
Tenke gjennom om løsningen er rett og forsvarlig – for alle som berøres.
%% x
Kameraovervåking i skolegården: trygghet mot personvern. Hvem påvirkes, hvilke tiltak trengs?

%%% k63 | begrep | etikk | BØR | s-etikk
%% q
Hva er **algoritmisk skjevhet**?
%% a
Når en algoritme eller modell systematisk gir skjeve eller urimelige resultater for enkelte grupper eller situasjoner. Det kan skyldes skjeve treningsdata, mål, regler eller brukskontekst.
%% e
Systemet behandler noen grupper dårligere – ofte uten at noen mente det.
%% x
Et rekrutteringssystem trent på gamle ansettelser foretrekker samme type søkere som før.

%%% k64 | begrep | etikk | BØR | s-uu
%% q
Hva er **brukervennlighet**?
%% a
Hvor enkelt, effektivt og forståelig en bestemt brukergruppe kan bruke et system for å nå målene sine. Det avhenger av både brukerne, oppgaven og situasjonen.
%% e
Hvor lett det er å få gjort det man skal.
%% x
En billettapp der en travel pendler kjøper riktig billett på få sekunder.

%%% k65 | begrep | etikk | BØR | s-uu
%% q
Hva er **universell utforming**?
%% a
Å utforme produkter og tjenester slik at de så langt som mulig kan brukes av mennesker med ulike forutsetninger og funksjonsevner.
%% e
Én løsning som virker for flest mulig.
%% x
God kontrast, tastaturnavigasjon, tekstalternativer til bilder og tydelige etiketter.

%%% k66 | skill | etikk | BØR | s-uu
%% q
Er **brukervennlighet** og **universell utforming** det samme?
%% a
Nei. De overlapper, men brukervennlighet handler om hvor godt en bestemt brukergruppe kan nå målene sine. Universell utforming handler om at løsningen skal kunne brukes av et bredt spekter av mennesker med ulike forutsetninger.
%% e
Brukervennlig for målgruppen vs. brukbar for alle.
%% x
En app kan være rask og enkel for unge brukere (brukervennlig), men umulig med skjermleser (ikke universelt utformet).

%%% k67 | begrep | systemutvikling | BØR | k-systemutvikling
%% q
Hva betyr **iterativ utvikling**?
%% a
Å utvikle løsningen i gjentatte runder der man lager en versjon, tester eller får tilbakemelding og forbedrer den videre.
%% e
Lag litt, test, forbedre, gjenta.
%% x
Versjon 1 av bibliotekappen har bare søk; etter brukertest legges utlån til i versjon 2.

%%% k68 | begrep | systemutvikling | BØR | k-systemutvikling
%% q
Hva er **smidig utvikling**?
%% a
En tilnærming til utvikling der man jobber i korte iterasjoner, samarbeider tett, får tilbakemeldinger ofte og tilpasser løsningen underveis.
%% e
Korte runder og kursendring når man lærer noe nytt.
%% x
Scrum med sprinter på to uker og en prioritert oppgaveliste.

%%% k69 | begrep | systemutvikling | BØR | k-systemutvikling
%% q
Hva er **versjonskontroll**?
%% a
Verktøy og arbeidsmåter som registrerer endringer i filer og kode over tid, slik at man kan samarbeide, se historikk og gå tilbake til tidligere versjoner.
%% e
Full historikk over koden.
%% x
Git: hver `commit` er et lagret øyeblikksbilde med en beskrivelse av endringen.

%%% k70 | muntlig | systemutvikling | MÅ | k-avveining | b1
%% q
Hvordan **begrunner** du valg mellom to mulige løsninger?
%% a
Knytt valget til krav og behov. Vurder for eksempel enkelhet, forståelighet, vedlikehold, sikkerhet, ytelse, kostnad og brukeropplevelse. Forklar både fordelen ved valget og en mulig ulempe.
%% e
«Jeg valgte A fordi …; B ville vært bedre hvis …; men her passer A best fordi kravet er …»
%% x
CSV-fil holder for én liten butikk; en database er bedre hvis mange skal oppdatere lageret samtidig.

%%% kk1 | kode | programmering | MÅ | p-variabler | b1
%% q
Hva er verdien av `antall` til slutt?

```java
int antall = 3;
antall = antall + 2;
```
%% a
5. Høyresiden regnes ut først (3 + 2), og resultatet lagres i variabelen på venstre side.
%% e
`=` betyr «regn ut høyre side og legg svaret i boksen til venstre».
%% x
Samme mønster: `lager = lager - solgt;` oppdaterer lageret etter et salg.

%%% kk2 | kode | programmering | MÅ | p-betingelser
%% q
Hva skrives ut?

```java
int lager = 0;
if (lager > 0) {
    System.out.println("Kan selges");
} else {
    System.out.println("Utsolgt");
}
```
%% a
`Utsolgt`. Uttrykket `lager > 0` er usant når lager er 0, så else-grenen kjøres.
%% e
Bare én av grenene kjøres – den som passer.
%% x
Med `lager >= 0` ville «Kan selges» blitt skrevet ut – derfor må grenseverdien 0 testes.

%%% kk3 | kode | programmering | MÅ | p-lokker
%% q
Hva er sluttverdien til `teller`?

```java
String[] varer = {"Melk", "Brød", "Ost", "Egg"};
int teller = 0;
for (String v : varer) {
    teller++;
}
```
%% a
4. Løkken går én gang per element, og listen har fire elementer.
%% e
For-each-løkken besøker hvert element nøyaktig én gang.
%% x
Samme mønster brukes for å telle hvor mange varer som er utsolgt – da står `teller++` inni en `if`.

%%% kk4 | kode | programmering | MÅ | p-lister
%% q
En liste har tre elementer. Hvilke indekser er gyldige i Java (nullbasert indeksering)?
%% a
0, 1 og 2. Indeks 3 er utenfor listen og gir kjøretidsfeil.
%% e
Siste gyldige indeks er alltid lengde − 1.
%% x
`varer[varer.length - 1]` henter alltid siste element.

%%% kk5 | kode | programmering | MÅ | p-funksjoner | b1
%% q
Hva blir verdien av `t`?

```java
static int total(int pris, int antall) {
    return pris * antall;
}
// ...
int t = total(50, 3);
```
%% a
150. Argumentene 50 og 3 kopieres inn i parameterne `pris` og `antall`, og metoden returnerer produktet.
%% e
Returverdien «kommer ut» av kallet og lagres i `t`.
%% x
Returverdien kan brukes videre: `int medMoms = total(50, 3) * 125 / 100;`

%%% kk6 | feil | testing | MÅ | k-feilsok | b1
%% q
Et program skal beregne totalpris for flere like varer:

```java
double total = pris + antall;
```

Hva slags feil er dette, og hvordan rettes det?
%% a
En **logisk feil**: koden kjører, men bruker addisjon i stedet for multiplikasjon. Riktig er `pris * antall` (eventuelt med avgifter eller rabatter etter kravene).
%% e
Ingen feilmelding – bare feil svar. Oppdages ved testing.
%% x
Test: pris 50, antall 3 → forventet 150, faktisk 53. Avviket avslører feilen.

%%% kk7 | praksis | testing | BØR | k-testing
%% q
Et lager har **1 vare**. Hvilke salgsmengder bør du teste?
%% a
Minst: 1 (siste vare – grenseverdi), 2 (for stort salg), 0 (hvis null er mulig input) og et negativt tall (ugyldig input).
%% e
Test akkurat på grensen, rett over, og ugyldige verdier.
%% x
Forventet: selg 1 → OK, lager 0. Selg 2 → avvist, lager 1. Selg −1 → avvist.

%%% kk8 | feil | testing | MÅ | k-feilsok
%% q
Programmet prøver å hente indeks 8 fra en liste med 3 elementer. Hvilken feiltype oppstår?
%% a
En **kjøretidsfeil** – en indeksfeil (i Java `ArrayIndexOutOfBoundsException`), fordi gyldige indekser bare er 0–2.
%% e
Koden er gyldig, men krasjer mens den kjører.
%% x
Typisk årsak: `for (int i = 0; i <= liste.length; i++)` – `<=` gir én runde for mye.

%%% kk9 | kode | programmering | MÅ | p-lokker
%% q
Hva skrives ut?

```java
int sum = 0;
for (int i = 1; i <= 3; i++) {
    sum = sum + i * 2;
}
System.out.println(sum);
```
%% a
`12`. Runde 1: sum = 2. Runde 2: sum = 6. Runde 3: sum = 12.
%% e
Lag en sporingstabell med `i` og `sum` – én rad per runde.
%% x
`i` = 1, 2, 3 → bidrag 2, 4, 6 → 2 + 4 + 6 = 12.

%%% kk10 | kode | programmering | MÅ | p-lokker
%% q
Hva skrives ut?

```java
int lager = 10;
while (lager > 0) {
    lager = lager - 3;
}
System.out.println(lager);
```
%% a
`-2`. Lager går 10 → 7 → 4 → 1 → −2. Da er `lager > 0` usant, og løkken stopper.
%% e
Betingelsen sjekkes før hver runde – siste runde kan «gå forbi» null.
%% x
Vil du stoppe på 0 eller over, må løkken trekke fra bare når det er nok igjen.

%%% kk11 | feil | testing | MÅ | k-feilsok
%% q
Summen blir alltid bare den **siste** prisen. Hva er feilen?

```java
double sum = 0;
for (double p : priser) {
    sum = p;
}
```
%% a
En **logisk feil**: `sum = p` overskriver summen hver runde. Det skal være `sum = sum + p` (eller `sum += p`).
%% e
En akkumulator må *legge til*, ikke erstatte.
%% x
Med priser 20, 35, 10 gir feil kode 10; riktig kode gir 65.

%%% kk12 | feil | testing | MÅ | k-feilsok
%% q
Hvilken feiltype er dette, og hvordan rettes den?

```java
System.out.println("Totalpris: " + total)
```
%% a
En **syntaksfeil**: semikolon mangler på slutten av setningen i Java. Kompilatoren stopper og viser linjen. Rett ved å legge til `;`.
%% e
Bryter språkets regler – programmet starter ikke.
%% x
Andre syntaksfeil: parentes som ikke lukkes, `Sting` i stedet for `String`.

%%% kk13 | feil | testing | MÅ | k-feilsok
%% q
Programmet krasjer på siste runde. Hvorfor?

```java
int[] lager = {5, 0, 8};
for (int i = 0; i <= lager.length; i++) {
    System.out.println(lager[i]);
}
```
%% a
Betingelsen `i <= lager.length` gir `i = 3`, men siste gyldige indeks er 2. Det gir en **kjøretidsfeil** (indeksfeil). Rett til `i < lager.length`.
%% e
«Én for mye» (off-by-one) ved grensen.
%% x
Testing av grenseverdier (siste element) avslører denne typen feil.

%%% kk14 | feil | programmering | MÅ | p-operatorer
%% q
Hvorfor skriver dette aldri ut «Riktig vare» i Java – selv når brukeren skriver «Melk»?

```java
String navn = inn.nextLine();
if (navn == "Melk") {
    System.out.println("Riktig vare");
}
```
%% a
I Java sammenligner `==` om to strenger er **samme objekt**, ikke om innholdet er likt. Tekst fra input er et nytt objekt. Bruk `navn.equals("Melk")`. Dette er en **logisk feil** (språkspesifikk for Java).
%% e
Tekst sammenlignes med `.equals()` i Java.
%% x
Riktig: `if (navn.equals("Melk"))`. I Python fungerer `==` for tekst.

%%% kk15 | feil | testing | MÅ | p-betingelser
%% q
En elev med 95 poeng får «B». Hva er feilen?

```java
if (poeng >= 70) {
    karakter = "B";
} else if (poeng >= 90) {
    karakter = "A";
}
```
%% a
En **logisk feil** i rekkefølgen: `poeng >= 70` er sant for 95, så B-grenen kjøres og resten hoppes over. Den strengeste betingelsen (`>= 90`) må sjekkes først.
%% e
I en else-if-kjede kjøres bare den første sanne grenen.
%% x
Riktig rekkefølge: `>= 90` → A, `else if >= 70` → B, `else` → C.

%%% kk16 | kode | oop | MÅ | o-klasse
%% q
Hva skrives ut?

```java
Vare melk = new Vare("Melk", 24.90, 12);
Vare brod = new Vare("Brød", 39.00, 4);
melk.selg(2);
System.out.println(melk.getLager() + " " + brod.getLager());
```
(`selg` trekker fra lageret når salget er gyldig.)
%% a
`10 4`. Hvert objekt har sin egen tilstand. Bare melk-objektets lager endres.
%% e
Samme klasse – men hver instans har egne attributtverdier.
%% x
To kontoer i en bank: innskudd på én påvirker ikke den andre.

%%% kk17 | feil | oop | MÅ | o-konstruktor
%% q
Etter `new Vare("Melk", 24.90)` er `pris` fortsatt 0.0. Hvorfor?

```java
public Vare(String navn, double pris) {
    this.navn = navn;
    pris = pris;
}
```
%% a
`pris = pris;` tilordner parameteren til seg selv. Attributtet blir aldri satt. Det skal være `this.pris = pris;`. Dette er en **logisk feil**.
%% e
`this.` betyr «objektets eget attributt».
%% x
Derfor er det god vane å alltid skrive `this.` foran attributter i konstruktøren.

%%% kk18 | kode | oop | MÅ | o-innkapsling
%% q
Hva returnerer kallene, og hva blir `lager`?

```java
// lager er private og starter på 5
public boolean selg(int antall) {
    if (antall <= 0 || antall > lager) return false;
    lager -= antall;
    return true;
}
// selg(3); selg(3); selg(-1);
```
%% a
`selg(3)` → true (lager 2). `selg(3)` → false (for få på lager, lager fortsatt 2). `selg(-1)` → false (ugyldig). Lager til slutt: **2**.
%% e
Innkapsling: metoden passer på at lageret aldri blir ugyldig.
%% x
Dette er også en god testtabell: normalt, for stort salg, ugyldig input.

%%% kk19 | kode | data | BØR | d-sql
%% q
Hva skjer når denne kjøres?

```sql
UPDATE Vare SET lager = 0;
```
%% a
**Alle** varene i tabellen får lager 0, fordi `WHERE` mangler. Riktig for én vare: `UPDATE Vare SET lager = 0 WHERE id = 3;`
%% e
UPDATE uten WHERE endrer hele tabellen.
%% x
Samme fare med `DELETE FROM Vare;` – den sletter alle rader.

%%% kk20 | kode | data | BØR | d-formater
%% q
Hvilket format er dette, og hva betyr `[]`?

```json
{"ordre": 1042, "linjer": [{"vare": "Melk", "antall": 2}, {"vare": "Brød", "antall": 1}]}
```
%% a
**JSON**. `{}` er et objekt med nøkkel–verdi-par; `[]` er en liste. Her har ordren en liste med to ordrelinjer – en nøstet struktur som CSV ikke uttrykker like godt.
%% e
Krøll = objekt, hake = liste.
%% x
Svar fra et web-API kommer ofte i dette formatet.

%%% kk21 | kode | programmering | MÅ | p-kodeforstaelse
%% q
Hva skrives ut?

```java
int x = 10;
int y = 3;
if (x > 5) {
    y = y + x;
} else {
    y = 0;
}
x = x - y;
System.out.println(x + " " + y);
```
%% a
`-3 13`. `x > 5` er sant, så y = 3 + 10 = 13. Deretter x = 10 − 13 = −3.
%% e
Følg verdiene linje for linje og bruk alltid de *nyeste* verdiene.
%% x
Sporingstabell: (x=10, y=3) → (x=10, y=13) → (x=−3, y=13).

%%% kk22 | kode | programmering | BØR | p-variabler
%% q
Hva skrives ut i Java?

```java
System.out.println(7 / 2);
System.out.println(7 / 2.0);
System.out.println("5" + 5);
```
%% a
`3`, `3.5` og `55`. Heltall delt på heltall gir heltallsdivisjon. Med et desimaltall blir resultatet desimaltall. Tekst + tall blir tekst som slås sammen.
%% e
Datatypen bestemmer hva operatoren gjør.
%% x
Gjennomsnitt: `sum / antall` med to `int` kan gi feil svar – bruk `double`.

%%% km1 | muntlig | oop | MÅ | o-innkapsling | b1
%% q
Forklar **innkapsling** som om du svarer sensor.
%% a
«Innkapsling betyr at en klasse skjuler sine egne data, for eksempel med `private`, og at andre deler av programmet bare kan endre dem gjennom metoder. Metodene sjekker reglene. I Vare-klassen min er lageret privat, og `selg()` nekter salg som gjør lageret negativt. Da kan objektet aldri havne i en ugyldig tilstand, og reglene står ett sted.»
%% e
Skjul data + kontrollerte metoder = objektet passer på seg selv.
%% x
Bankkonto: `saldo` er privat; `taUt()` nekter uttak over saldo.

%%% km2 | muntlig | oop | MÅ | o-klasse
%% q
Sensor spør: «**Hvorfor bruker du en klasse** her?» Hva svarer du?
%% a
«En klasse samler data og handlinger som hører sammen. I et lagersystem holder Vare-klassen navn, pris og lagerantall, og har metoder for å selge og fylle på. Det gjør ansvaret tydeligere enn å ha verdiene spredt i programmet, og jeg kan lage mange vare-objekter fra samme klasse.»
%% e
Struktur, tydelig ansvar og gjenbruk.
%% x
Uten klasse: tre parallelle lister (navn, pris, lager) som lett kommer i utakt.

%%% km3 | muntlig | testing | MÅ | k-testing | b1
%% q
Sensor spør: «**Hvordan vet du at løsningen virker?**»
%% a
«Jeg lager testtilfeller med forventede resultater før jeg kjører. Jeg tester et normalt tilfelle, grenseverdier og ugyldig input. Hvis faktisk resultat ikke stemmer med forventet, feilsøker jeg ved å følge verdiene og kontrollflyten. Etter en rettelse tester jeg alle tilfellene på nytt.»
%% e
Testtilfeller: normalt, grense, ugyldig – og sammenlign forventet med faktisk.
%% x
`selg()`: lager 10 selg 2 → 8; lager 1 selg 1 → 0; selg −1 → avvist.

%%% km4 | muntlig | programmering | MÅ | p-funksjoner
%% q
Sensor spør: «**Hvorfor bruker du en funksjon/metode** her?»
%% a
«Jeg samler en bestemt oppgave på ett sted. Da slipper jeg å gjenta samme kode, jeg kan teste metoden separat, og hovedprogrammet blir lettere å lese. Metoden tar inn verdiene som parametere og returnerer resultatet, så det kan brukes videre.»
%% e
Gjenbruk, testbarhet, oversikt.
%% x
`beregnTotal(pris, antall)` brukt både i handlekurven og på kvitteringen.

%%% km5 | muntlig | sikkerhet | BØR | s-personvern
%% q
Forklar hvordan du har tenkt på **personvern** i en app der brukere registrerer seg.
%% a
«Jeg samler bare inn det som trengs for formålet – e-post og passord – ikke fødselsdato eller telefon (dataminimering). Passordet lagres som saltet hash. Bare brukeren og nødvendig personell har tilgang, og brukeren får vite hva som lagres og kan slette kontoen. Data slettes når kontoen slettes.»
%% e
Lite data, tydelig formål, sikker lagring, åpenhet og sletting.
%% x
Posisjonsdeling er avslått som standard og må aktivt slås på.

%%% km6 | muntlig | etikk | BØR | s-etikk
%% q
En KI-løsning gir systematisk dårligere resultater for én gruppe. Hvilke **etiske spørsmål** bør undersøkes?
%% a
Hvilke data modellen er trent på, og om gruppen er underrepresentert. Hvilket mål modellen optimaliserer for, og om variablene indirekte forskjellsbehandler. Hvem som rammes og hvor alvorlig. Om beslutningen kan forklares og overprøves av et menneske. Hvem som har ansvaret, og hvilke tiltak (bedre data, testing per gruppe, menneskelig kontroll) som trengs.
%% e
Data, mål, konsekvens, forklarbarhet, ansvar, tiltak.
%% x
Ansiktsgjenkjenning med flere feil for mørk hud: treningsdataene var skjeve.

%%% km7 | muntlig | sikkerhet | BØR | s-krypt
%% q
Forklar for sensor hvorfor passord **hashes** i stedet for å **krypteres**.
%% a
«Systemet trenger aldri å vite selve passordet – bare om det som tastes inn er riktig. Derfor lagres en saltet hash fra en egnet passordhash-funksjon. Ved innlogging hashes det oppgitte passordet og sammenlignes. Hashing er enveis, så hvis databasen lekker, får angriperen ikke passordene. Kryptering kan reverseres av den som har nøkkelen, og passer derfor for data som må kunne leses igjen.»
%% e
Passord: sjekkes, aldri leses → hash. Data som skal leses igjen → kryptering.
%% x
Kortnummer lagres kryptert (må brukes igjen); passord lagres som hash.

%%% km8 | muntlig | oop | MÅ | o-uml
%% q
Du får oppgaven: «Et bibliotek har bøker som lånere kan låne.» Forklar muntlig hvordan du **modellerer** dette med klasser.
%% a
«Jeg finner substantivene: bibliotek, bok og låner. De blir klasser. Bok har attributtene tittel, forfatter og hvem som har lånt den. Låner har navn og en liste med lånte bøker. Verbene låne og levere blir metoder, f.eks. `lanUt(bok, laaner)` i Bibliotek. Bibliotek har mange bøker (komposisjon), og en bok er utlånt til null eller én låner.»
%% e
Substantiver → klasser/attributter, verb → metoder, så relasjoner.
%% x
UML: `Bibliotek 1 —— * Bok`, `Laaner 0..1 —— * Bok`.

%%% ks1 | skill | programmering | MÅ | p-lister
%% q
Hva er forskjellen på en **liste/array** og en **enkeltvariabel**?
%% a
En enkeltvariabel holder én verdi. En liste/array holder mange verdier i en bestemt rekkefølge, hentet med indeks, og kan gjennomløpes med en løkke.
%% e
Én boks vs. en rad med bokser.
%% x
`double pris = 24.90;` vs. `double[] priser = {24.90, 39.0, 12.5};`

%%% ks2 | skill | oop | MÅ | o-attributt
%% q
Hva er forskjellen på et **attributt** og en **metode**?
%% a
Et attributt er data som hører til objektet (tilstanden). En metode er en handling objektet kan utføre, ofte ved å bruke eller endre attributtene.
%% e
Attributt = noe objektet *vet*. Metode = noe objektet *kan gjøre*.
%% x
`pris` er et attributt; `beregnRabatt()` er en metode.

%%% ks3 | skill | oop | MÅ | o-konstruktor
%% q
Hva er forskjellen på en **konstruktør** og en **vanlig metode**?
%% a
Konstruktøren kjøres automatisk én gang når objektet opprettes og gir attributtene startverdier. I Java har den samme navn som klassen og ingen returtype. En vanlig metode kalles når man vil, så mange ganger man vil, har eget navn og en returtype (eller `void`).
%% e
Konstruktør = oppstart. Metode = handling senere.
%% x
`new Vare("Melk", 24.90, 12)` kjører konstruktøren; `melk.selg(2)` er en vanlig metode.

%%% ks4 | skill | programmering | MÅ | p-funksjoner
%% q
Hva er forskjellen på en **funksjon/metode** og en **klasse**?
%% a
En funksjon/metode er én navngitt kodeblokk som gjør én oppgave. En klasse er en mal som samler både data (attributter) og flere metoder som hører sammen, og som brukes til å lage objekter.
%% e
Metode = én handling. Klasse = en hel «ting» med data og handlinger.
%% x
`selg()` er en metode; `Vare` er klassen den ligger i.

%%% ks5 | skill | testing | BØR | k-validering
%% q
Hva er forskjellen på **validering** og **autentisering**?
%% a
Validering kontrollerer at *data* er gyldige (type, format, område). Autentisering kontrollerer *hvem en bruker er* (identitet).
%% e
Er dataene riktige? vs. Er du den du sier?
%% x
Validering: e-postfeltet inneholder «@». Autentisering: passord + kode stemmer for brukeren.

%%% ks6 | skill | data | BØR | d-database
%% q
Hva er forskjellen på en **database** og et **regneark**?
%% a
Et regneark passer for én person og små datamengder. En database tåler store datamengder, mange samtidige brukere, relasjoner mellom tabeller, regler som sikrer gyldige data og tilgangskontroll – men er mer kompleks å sette opp.
%% e
Regneark = enkelt og personlig. Database = robust og delt.
%% x
Klasselisten i et regneark; nettbutikkens ordrer i en database.

%%% ks7 | skill | programmering | MÅ | p-variabler
%% q
Hva er forskjellen på **datatype** og **verdi**?
%% a
Datatypen er *typen* (hva slags verdi det er og hvilke operasjoner som gjelder). Verdien er det konkrete *innholdet*.
%% e
Type = hva slags. Verdi = hva.
%% x
I `int antall = 4;` er datatypen `int` og verdien 4.

%%% ks8 | skill | etikk | BØR | s-uu
%% q
Hva er forskjellen på **tilgjengelighet** i informasjonssikkerhet og tilgjengelighet i **universell utforming**?
%% a
I informasjonssikkerhet betyr tilgjengelighet at systemet og dataene kan brukes når autoriserte trenger dem (oppetid). I universell utforming betyr tilgjengelighet at personer med ulike funksjonsevner kan bruke løsningen.
%% e
Oppe og virker vs. brukbar for alle.
%% x
DDoS rammer tilgjengelighet (sikkerhet); manglende alt-tekst rammer tilgjengelighet (UU).

%%% kp1 | praksis | oop | MÅ | o-arv
%% q
Arv eller komposisjon? **Bil – Motor**, **Student – Person**, **Lager – Vare**.
%% a
Bil–Motor: komposisjon (en bil *har* en motor). Student–Person: arv kan passe (en student *er* en person). Lager–Vare: komposisjon (et lager *har* mange varer).
%% e
Si setningen høyt: «er en» eller «har en».
%% x
Feil: `class Lager extends Vare` – et lager er ikke en vare.

%%% kp2 | praksis | data | BØR | d-formater
%% q
Du skal lagre **en ordre med kunde og mange ordrelinjer** og sende den til et web-API. CSV eller JSON? Begrunn.
%% a
JSON, fordi dataene er nøstet (en ordre har en kunde og en liste med linjer), JSON har navngitte felt og er standard i web-API-er. CSV passer best for flate tabeller.
%% e
Nøstet + web → JSON. Flat tabell → CSV.
%% x
`{"kunde": {...}, "linjer": [{...}, {...}]}`

%%% kp3 | praksis | programmering | MÅ | p-lokker
%% q
Brukeren skal skrive inn et antall til det er et **positivt tall**. Hvilken løkke passer, og hvorfor?
%% a
En while-løkke, fordi vi ikke vet hvor mange forsøk brukeren trenger. Løkken fortsetter så lenge input er ugyldig, og stopper når betingelsen blir usann.
%% e
Ukjent antall runder → while.
%% x
`while (antall <= 0) { /* les input på nytt */ }`

%%% kp4 | praksis | sikkerhet | BØR | s-autent
%% q
I en skoleportal kan en innlogget elev se **andre elevers karakterer** ved å endre et nummer i adresselinjen. Hva har sviktet, og hvordan rettes det?
%% a
**Autoriseringen** har sviktet: eleven er autentisert, men systemet sjekker ikke om eleven har lov til å se dataene. Rett ved at serveren for hver forespørsel kontrollerer at innlogget bruker har rettighet til akkurat de dataene (rollebasert tilgangskontroll, minste privilegium).
%% e
Innlogget ≠ tilgang til alt.
%% x
Regel: elev kan bare hente karakterer der `elev_id` er sin egen id.

%%% kp5 | praksis | etikk | BØR | s-uu
%% q
Nevn **tre konkrete tiltak** som gjør en nettside mer universelt utformet.
%% a
For eksempel: god kontrast mellom tekst og bakgrunn, full tastaturnavigasjon, alt-tekst på bilder, tydelige etiketter på skjemafelt, og at farge ikke er eneste informasjonsbærer.
%% e
Se, navigere og forstå – for alle.
%% x
Feilmelding som tekst («E-post mangler») i tillegg til rød ramme.

%%% kp6 | praksis | sikkerhet | BØR | s-cia
%% q
Gi **ett eksempel hver** på brudd på konfidensialitet, integritet og tilgjengelighet.
%% a
Konfidensialitet: en uvedkommende leser elevenes karakterer. Integritet: en elev endrer sin egen karakter. Tilgjengelighet: skoleportalen er nede under eksamen på grunn av et angrep.
%% e
Lest av feil person / endret uten lov / ikke tilgjengelig.
%% x
Tiltak: tilgangskontroll (K), logging og rettigheter (I), backup og kapasitet (T).
