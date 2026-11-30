%%% algoritme | Algoritme | algorithm | programmering | k-algoritmer | topp
%% def: En endelig, presis og trinnvis framgangsmåte for å løse et problem eller utføre en oppgave.
%% enkelt: En oppskrift som sier nøyaktig hvilke steg som skal gjøres, i hvilken rekkefølge.
%% eks: Trinnene for å finne den billigste varen i en liste: anta at første er billigst, sammenlign med resten, oppdater ved lavere pris.
%% ikke: Program – programmet er algoritmen implementert i et bestemt programmeringsspråk.
%% spm: Beskriv en algoritme for å finne ut om et ord finnes i en liste.
%% svar: Gå gjennom ordene ett for ett; hvis ordet er likt søkeordet, svar «funnet». Hvis løkken blir ferdig uten treff, svar «ikke funnet».

%%% program | Program | program | programmering | k-algoritmer
%% def: Et sett instruksjoner skrevet i et programmeringsspråk som en datamaskin kan utføre.
%% enkelt: Algoritmen skrevet slik at datamaskinen faktisk kan kjøre den.
%% eks: En Java-fil med en `main`-metode som regner ut totalpris.
%% ikke: Algoritme – algoritmen er framgangsmåten, programmet er implementasjonen.
%% spm: Kan samme algoritme bli til flere ulike programmer?
%% svar: Ja, samme algoritme kan implementeres i Java, Python eller JavaScript – og på flere måter i hvert språk.

%%% pseudokode | Pseudokode | pseudocode | programmering | k-algoritmer | topp
%% def: En strukturert, språknøytral beskrivelse av en algoritme som ikke følger syntaksen til et bestemt programmeringsspråk.
%% enkelt: «Nesten-kode» på vanlig språk som viser logikken, men som ikke kan kjøres.
%% eks: `FOR hver vare i listen: HVIS pris < 50: skriv ut navn`.
%% ikke: Kjørbar kode – pseudokode kan ikke kjøres av en datamaskin.
%% spm: Hvorfor skriver man pseudokode før man koder?
%% svar: For å planlegge og kontrollere logikken uten å tenke på syntaks.

%%% flytskjema | Flytskjema | flowchart | programmering | k-algoritmer
%% def: En grafisk framstilling av en algoritme med symboler for start/slutt, handlinger, valg og piler for rekkefølge.
%% enkelt: En tegning av stegene i en algoritme.
%% eks: En rute (diamant) med «lager > 0?» og to piler: «ja → selg», «nei → utsolgt».
%% ikke: UML-klassediagram – det viser klasser og relasjoner, ikke steg i en algoritme.
%% spm: Hvilket symbol brukes for et valg i et flytskjema?
%% svar: En rute/diamant med et ja/nei-spørsmål.

%%% ipo | Input, behandling, output | input, processing, output | programmering | p-ipo | topp
%% def: Modell der input er data programmet mottar, behandling er operasjonene som utføres, og output er resultatet.
%% enkelt: Inn – gjøre noe – ut.
%% eks: Pris og antall inn, multipliser, vis totalpris.
%% ikke: Output er ikke bare skjermtekst – en returverdi eller en fil er også output.
%% spm: Hva er input, behandling og output i en BMI-kalkulator?
%% svar: Input: vekt og høyde. Behandling: vekt / høyde². Output: BMI-verdien.

%%% variabel | Variabel | variable | programmering | p-variabler | topp
%% def: Et navngitt lagringssted for en verdi som kan brukes og endres mens programmet kjører.
%% enkelt: En merket boks der programmet legger en verdi.
%% eks: `int antall = 4;` lagrer verdien 4 under navnet `antall`.
%% ikke: Konstant – en konstant skal ikke endres etter at den er satt.
%% spm: Hva er verdien av `antall` etter `antall = 3; antall = antall + 2;`?
%% svar: 5. Høyresiden regnes ut først og lagres i variabelen.

%%% konstant | Konstant | constant | programmering | p-variabler
%% def: En navngitt verdi som etter hensikten ikke skal endres etter at den er definert.
%% enkelt: En fast verdi med navn, som momssatsen.
%% eks: `final double MOMS = 0.25;` i Java.
%% ikke: Variabel – en variabel kan få ny verdi underveis.
%% spm: Hvorfor bruke en konstant i stedet for å skrive 0.25 mange steder?
%% svar: Koden blir lettere å lese, og satsen endres ett sted hvis den endres.
%% sprak: ja

%%% tilordning | Tilordning | assignment | programmering | p-variabler | topp
%% def: Å lagre en verdi i en variabel. I mange språk skrives det med `=`.
%% enkelt: Å legge noe i boksen.
%% eks: `pris = 49.90;`
%% ikke: Sammenligning (`==`) – den spør om to verdier er like og gir sann/usann.
%% spm: Hva er forskjellen på `x = 5` og `x == 5`?
%% svar: `x = 5` lagrer 5 i x (tilordning). `x == 5` spør om x er 5 (sammenligning) og gir true/false.
%% sprak: ja

%%% datatype | Datatype | data type | programmering | p-variabler | topp
%% def: Beskriver hva slags verdi en variabel eller et uttrykk har, og hvilke operasjoner som er gyldige.
%% enkelt: Hva slags «ting» verdien er: heltall, desimaltall, tekst eller sann/usann.
%% eks: `int` for antall, `double` for pris, `String` for navn, `boolean` for «er tilgjengelig».
%% ikke: Verdi – datatypen er typen (int), verdien er innholdet (4).
%% spm: Hvilken datatype passer for et telefonnummer, og hvorfor?
%% svar: Tekst (String), fordi man ikke regner med det, og fordi ledende null og mellomrom skal beholdes.

%%% heltall | Heltall | integer, int | programmering | p-variabler
%% def: Datatype for hele tall uten desimaler.
%% enkelt: Tall uten komma: 0, 7, −12.
%% eks: Lagerantall: `int lager = 12;`
%% ikke: Desimaltall (double/float) – kan ha desimaler.
%% spm: Hva blir `7 / 2` med heltall i Java?
%% svar: 3 – heltallsdivisjon kutter desimalene.
%% sprak: ja

%%% desimaltall | Desimaltall | float, double | programmering | p-variabler
%% def: Datatype for tall med desimaler (flyttall).
%% enkelt: Tall med komma, som 24,90.
%% eks: `double pris = 24.90;`
%% ikke: Heltall – har ingen desimaler.
%% spm: Hvorfor bør pris være desimaltall og ikke heltall?
%% svar: Fordi priser kan ha øre/desimaler, f.eks. 24,90.

%%% streng | Tekst (streng) | string | programmering | p-variabler
%% def: Datatype for tekst – en sekvens av tegn.
%% enkelt: Ord og setninger, skrevet i anførselstegn.
%% eks: `String navn = "Melk";`
%% ikke: Tallet 5 og teksten `"5"` er ikke det samme; `"5" + 5` gir `"55"` i Java.
%% spm: Hvordan sammenligner du to tekster i Java?
%% svar: Med `.equals()`, f.eks. `navn.equals("Melk")`, ikke med `==`.
%% sprak: ja

%%% boolsk | Boolsk verdi | boolean | programmering | p-operatorer | topp
%% def: En verdi som bare kan være sann eller usann (`true`/`false`).
%% enkelt: Et ja/nei-svar.
%% eks: `boolean erUtsolgt = lager == 0;`
%% ikke: Teksten `"true"` er en streng, ikke en boolsk verdi.
%% spm: Hva blir `5 > 3 && 2 > 4`?
%% svar: false – OG krever at begge er sanne, og 2 > 4 er usant.

%%% typekonvertering | Typekonvertering | type conversion, casting | programmering | p-variabler
%% def: Å gjøre om en verdi fra én datatype til en annen.
%% enkelt: Gjøre teksten «5» om til tallet 5, eller omvendt.
%% eks: `int antall = Integer.parseInt("5");`
%% ikke: Validering – konvertering endrer typen, validering sjekker om verdien er gyldig.
%% spm: Hva skjer hvis du prøver å konvertere «abc» til heltall?
%% svar: Det gir en kjøretidsfeil (NumberFormatException i Java).
%% sprak: ja

%%% operator | Operator | operator | programmering | p-operatorer
%% def: Et symbol som utfører en operasjon på verdier, f.eks. regning, sammenligning eller logikk.
%% enkelt: Tegn som +, *, >, == og &&.
%% eks: `pris * antall` bruker operatoren `*`.
%% ikke: Operand – verdiene operatoren virker på (pris og antall).
%% spm: Hva gjør modulo-operatoren `%`?
%% svar: Gir resten etter heltallsdivisjon, f.eks. 17 % 5 = 2.

%%% logisk-operator | Logiske operatorer | logical operators | programmering | p-operatorer
%% def: Operatorer som kombinerer boolske uttrykk: OG, ELLER og IKKE.
%% enkelt: OG = begge må stemme. ELLER = minst én må stemme. IKKE = snu svaret.
%% eks: `alder >= 18 && harBillett` (Java).
%% ikke: OG og ELLER blandes ofte – les kravet nøye.
%% spm: Hva blir `!(lager > 0)` når lager er 0?
%% svar: true – `lager > 0` er usant, og IKKE snur det til sant.
%% sprak: ja

%%% betingelse | Betingelse (if/else) | condition, if statement | programmering | p-betingelser | topp
%% def: En kontrollstruktur som velger hvilken kodeblokk som kjøres basert på om et boolsk uttrykk er sant.
%% enkelt: «Hvis dette stemmer, gjør det; ellers gjør noe annet.»
%% eks: Hvis lager > 0, selg varen; ellers vis «utsolgt».
%% ikke: Løkke – en betingelse velger, en løkke gjentar.
%% spm: I en kjede med `if / else if / else`: hvor mange blokker kjøres?
%% svar: Nøyaktig én – den første der betingelsen er sann (eller else).

%%% lokke | Løkke | loop | programmering | p-lokker | topp
%% def: En kontrollstruktur som gjentar en kodeblokk flere ganger.
%% enkelt: «Gjør dette for hver vare» eller «gjør dette så lenge …».
%% eks: Gå gjennom alle prisene og legg dem sammen.
%% ikke: Betingelse – den velger én vei, løkken gjentar.
%% spm: Når bør du bruke en løkke?
%% svar: Når en operasjon skal gjentas, f.eks. for alle elementer i en liste.

%%% for-lokke | For-løkke | for loop | programmering | p-lokker | topp
%% def: En løkke som typisk brukes når antall gjentakelser er kjent, eller for å gå gjennom alle elementer i en samling.
%% enkelt: «Gjør dette 10 ganger» eller «for hver vare».
%% eks: `for (int i = 0; i < 5; i++)` kjører 5 ganger.
%% ikke: While-løkke – gjentar så lenge en betingelse er sann, når antallet ikke er kjent.
%% spm: Hvor mange ganger kjører `for (int i = 0; i < 3; i++)`?
%% svar: 3 ganger (i = 0, 1, 2).

%%% while-lokke | While-løkke | while loop | programmering | p-lokker | topp
%% def: En løkke som gjentar så lenge en betingelse er sann.
%% enkelt: «Fortsett så lenge …».
%% eks: Spør om PIN så lenge PIN er feil og forsøk < 3.
%% ikke: For-løkke – brukes typisk når antall runder er kjent.
%% spm: Hva må skje inni en while-løkke for at den skal stoppe?
%% svar: Noe må endre seg slik at betingelsen etter hvert blir usann.

%%% uendelig-lokke | Uendelig løkke | infinite loop | testing | p-lokker
%% def: En løkke som aldri avsluttes fordi stoppbetingelsen aldri blir usann.
%% enkelt: En løkke som går og går, så programmet henger.
%% eks: `while (lager > 0) { System.out.println(lager); }` – lager endres aldri.
%% ikke: Kjøretidsfeil som krasjer – en uendelig løkke krasjer ikke nødvendigvis, den blir bare aldri ferdig.
%% spm: Hvordan retter du en uendelig while-løkke?
%% svar: Sørg for at løkkevariabelen oppdateres inni løkken, slik at betingelsen kan bli usann.

%%% liste | Liste / array | list, array | programmering | p-lister | topp
%% def: En datastruktur som lagrer flere elementer i en bestemt rekkefølge, der hvert element hentes med en indeks.
%% enkelt: Én variabel som holder mange verdier på rad.
%% eks: `String[] varer = {"Melk", "Brød", "Ost"};`
%% ikke: Enkeltvariabel – holder bare én verdi.
%% spm: Hva er forskjellen på en array og en ArrayList i Java?
%% svar: En array har fast lengde; en ArrayList kan vokse og krympe.
%% sprak: ja

%%% indeks | Indeks | index | programmering | p-lister | topp
%% def: Posisjonen som brukes for å hente et element i en liste eller array. Starter på 0 i mange språk.
%% enkelt: Plassnummeret i listen, der første plass er 0.
%% eks: `varer[0]` er det første elementet.
%% ikke: Verdi – indeksen er plassen, verdien er det som ligger der.
%% spm: En liste har 3 elementer. Hvilke indekser er gyldige?
%% svar: 0, 1 og 2. Indeks 3 gir feil.

%%% gjennomlop | Gjennomløping (iterasjon) | iteration, traversal | programmering | p-lister
%% def: Å gå gjennom elementene i en samling ett for ett, vanligvis med en løkke.
%% enkelt: Se på hvert element i listen etter tur.
%% eks: `for (double p : priser) sum += p;`
%% ikke: Sortering – gjennomløping endrer ikke rekkefølgen.
%% spm: Hvilket mønster bruker du for å telle varer under 50 kr?
%% svar: Teller på 0 før løkken, gå gjennom listen, øk telleren når prisen er under 50.

%%% funksjon | Funksjon | function | programmering | p-funksjoner | topp
%% def: En navngitt, avgrenset kodeblokk som utfører en oppgave, kan ta imot parametere og kan returnere et resultat.
%% enkelt: En liten maskin: noe inn, jobb gjøres, noe ut.
%% eks: `beregnTotal(pris, antall)` returnerer `pris * antall`.
%% ikke: Klasse – en klasse samler både data og flere metoder.
%% spm: Nevn to grunner til å bruke funksjoner.
%% svar: Gjenbruk (slipper kopiering) og testbarhet (kan testes alene). Også bedre oversikt.

%%% metode | Metode | method | oop | o-attributt | topp
%% def: En funksjon som hører til en klasse eller et objekt og beskriver en handling objektet kan utføre.
%% enkelt: Noe objektet kan gjøre, som `vare.selg(2)`.
%% eks: `registrerSalg()` i klassen Vare.
%% ikke: Attributt – data objektet har. Metode = handling, attributt = data.
%% spm: Er `pris` eller `beregnRabatt()` en metode?
%% svar: `beregnRabatt()` er en metode; `pris` er et attributt.

%%% parameter | Parameter | parameter | programmering | p-funksjoner | topp
%% def: En variabel i funksjonsdefinisjonen som tar imot en verdi når funksjonen kalles.
%% enkelt: Plassholderen i definisjonen.
%% eks: `pris` og `antall` i `double beregnTotal(double pris, int antall)`.
%% ikke: Argument – den faktiske verdien som sendes inn i kallet.
%% spm: Hva er parameterne i `static int dobbel(int x)`?
%% svar: `x` er parameteren.

%%% argument | Argument | argument | programmering | p-funksjoner | topp
%% def: Den konkrete verdien som sendes inn når en funksjon kalles.
%% enkelt: Den faktiske verdien i kallet.
%% eks: `50` og `3` i `beregnTotal(50, 3)`.
%% ikke: Parameter – variabelen i definisjonen.
%% spm: I `dobbel(7)` – hva er argumentet?
%% svar: 7 – den konkrete verdien som sendes inn i kallet.

%%% returverdi | Returverdi | return value | programmering | p-funksjoner | topp
%% def: Verdien en funksjon sender tilbake til koden som kalte den, med `return`.
%% enkelt: Svaret funksjonen gir tilbake, så resten av programmet kan bruke det.
%% eks: `double t = beregnTotal(50, 3);` – t får returverdien 150.0.
%% ikke: Utskrift (print) – vises bare på skjermen og kan ikke brukes videre i programmet.
%% spm: Hva er forskjellen på print og return?
%% svar: Return gir verdien tilbake til programmet; print viser den bare til brukeren.

%%% scope | Scope (virkeområde) | scope | programmering | p-funksjoner
%% def: Den delen av programmet der en variabel er tilgjengelig.
%% enkelt: Hvor variabelen «finnes». En lokal variabel finnes bare inni blokken der den er laget.
%% eks: En variabel laget inni en metode kan ikke brukes i `main`.
%% ikke: Attributt – lever så lenge objektet lever, ikke bare i én metode.
%% spm: Kan en variabel deklarert inni en for-løkke brukes etter løkken i Java?
%% svar: Nei, den er lokal for løkkeblokken.

%%% sporingstabell | Sporingstabell | trace table | programmering | p-kodeforstaelse
%% def: En tabell der man fører opp variabelverdier steg for steg for å følge og forutsi hva koden gjør.
%% enkelt: Et regneark på papir for å «kjøre» koden selv.
%% eks: Kolonner `i` og `sum`, én rad per runde i løkken.
%% ikke: Testtabell – den beskriver testtilfeller med forventet og faktisk resultat.
%% spm: Når er en sporingstabell nyttig?
%% svar: Når du skal forutsi output eller finne en logisk feil i en løkke eller betingelse.

%%% oop | Objektorientert programmering | object-oriented programming, OOP | oop | o-klasse | topp
%% def: En måte å programmere på der programmet organiseres rundt objekter som samler data (attributter) og funksjonalitet (metoder).
%% enkelt: Programmet bygges av «ting» som vet noe og kan gjøre noe.
%% eks: Et lagersystem med klassene Vare, Lager og Kunde.
%% ikke: Prosedyrebasert programmering – der er funksjoner og data mer adskilt.
%% spm: Nevn to fordeler med OOP.
%% svar: Data og handlinger som hører sammen ligger samlet, og innkapsling beskytter objektenes tilstand. Også gjenbruk.

%%% klasse | Klasse | class | oop | o-klasse | topp
%% def: En mal som beskriver hvilke attributter og metoder objekter av en type skal ha.
%% enkelt: Oppskriften eller byggetegningen.
%% eks: Klassen `Vare` beskriver at hver vare har navn, pris og lager.
%% ikke: Objekt – en konkret instans laget fra klassen.
%% spm: Er «Melk, 24,90 kr» en klasse eller et objekt?
%% svar: Et objekt – en konkret vare laget fra klassen Vare.

%%% objekt | Objekt | object | oop | o-klasse | topp
%% def: En konkret instans av en klasse, med egne verdier for attributtene.
%% enkelt: Én bestemt ting laget fra oppskriften.
%% eks: `Vare melk = new Vare("Melk", 24.90, 12);`
%% ikke: Klasse – malen objektet lages fra.
%% spm: Kan to objekter av samme klasse ha ulike verdier?
%% svar: Ja, hvert objekt har sin egen tilstand.

%%% instans | Instans | instance | oop | o-klasse
%% def: Et konkret objekt opprettet fra en klasse.
%% enkelt: Et annet ord for objekt.
%% eks: «melk er en instans av Vare».
%% ikke: Klasse.
%% spm: Hva betyr «å instansiere en klasse»?
%% svar: Å lage et nytt objekt av klassen (i Java med `new`).

%%% attributt | Attributt | attribute, field | oop | o-attributt | topp
%% def: Data eller en egenskap som tilhører et objekt og beskriver tilstanden dets.
%% enkelt: Noe objektet vet om seg selv.
%% eks: `navn`, `pris` og `lager` i en Vare.
%% ikke: Metode – en handling objektet kan utføre.
%% spm: Foreslå tre attributter for klassen `Elev`.
%% svar: F.eks. navn, klasse og en liste med karakterer.

%%% tilstand | Tilstand | state | oop | o-attributt
%% def: Verdiene et objekts attributter har på et gitt tidspunkt.
%% enkelt: Hvordan objektet «er» akkurat nå.
%% eks: Melk-objektet har tilstanden lager = 10 etter at 2 er solgt.
%% ikke: Klasse – klassen beskriver hvilke attributter som finnes, ikke verdiene.
%% spm: Hva skjer med tilstanden når `selg(2)` kalles?
%% svar: Lagerattributtet reduseres med 2, så tilstanden endres.

%%% konstruktor | Konstruktør | constructor | oop | o-konstruktor | topp
%% def: En spesiell metode som kjøres automatisk når et objekt opprettes, og som gir attributtene startverdier.
%% enkelt: Koden som «setter opp» et nytt objekt.
%% eks: `public Vare(String navn, double pris, int lager) { this.navn = navn; ... }`
%% ikke: Vanlig metode – kalles når man vil og har returtype.
%% spm: Når kjøres konstruktøren?
%% svar: Automatisk, én gang, når objektet lages (med `new` i Java).

%%% this | this / self | this, self | oop | o-konstruktor
%% def: En referanse til objektet som metoden kjøres på. Java bruker `this`, Python `self`.
%% enkelt: «Meg selv» – dette objektet.
%% eks: `this.pris = pris;` lagrer parameteren i objektets attributt.
%% ikke: Klassen – `this` er det konkrete objektet.
%% spm: Hvorfor trengs `this` i `this.pris = pris`?
%% svar: For å skille objektets attributt fra parameteren med samme navn.
%% sprak: ja

%%% innkapsling | Innkapsling | encapsulation | oop | o-innkapsling | topp
%% def: Å samle data og metoder i en klasse og skjule den interne tilstanden, slik at den bare kan endres gjennom kontrollerte metoder.
%% enkelt: Objektet passer på sine egne data; andre må «spørre pent» via metoder.
%% eks: `private int lager;` og en `selg()`-metode som nekter negativt lager.
%% ikke: Kryptering – innkapsling handler om kodestruktur, ikke om å beskytte data mot angrep.
%% spm: Hvordan hindrer innkapsling at lageret blir negativt?
%% svar: Lager-attributtet er private, og den eneste måten å endre det på er en metode som sjekker at verdien er gyldig.

%%% tilgangsmodifikator | Tilgangsmodifikator | access modifier | oop | o-innkapsling
%% def: Nøkkelord som bestemmer hvor et attributt eller en metode kan brukes fra, f.eks. `private` og `public`.
%% enkelt: Skilt som sier «bare for klassen» eller «for alle».
%% eks: `private double saldo;` `public double getSaldo()`.
%% ikke: Autorisering – tilgangsmodifikatorer gjelder kode, ikke brukere.
%% spm: Hva betyr `private` i Java?
%% svar: At attributtet/metoden bare kan brukes inne i klassen selv.
%% sprak: ja

%%% get-set | Get- og set-metoder | getters and setters | oop | o-innkapsling
%% def: Metoder som gir kontrollert lese- (get) og skrivetilgang (set) til private attributter.
%% enkelt: Dører inn til objektets data, gjerne med kontroll.
%% eks: `getPris()` returnerer prisen; `setPris(p)` endrer den bare hvis p >= 0.
%% ikke: Innkapsling i seg selv – en set-metode uten kontroll beskytter lite.
%% spm: Hva bør en god set-metode gjøre?
%% svar: Sjekke at den nye verdien er gyldig før den lagres.

%%% arv | Arv | inheritance | oop | o-arv | topp
%% def: At en klasse (subklasse) bygger videre på en annen (superklasse) og får dens attributter og metoder – et «er-en»-forhold.
%% enkelt: «En matvare er et produkt», så Matvare kan arve fra Produkt.
%% eks: `class Matvare extends Produkt`.
%% ikke: Komposisjon – et «har-en»-forhold der et objekt består av andre objekter.
%% spm: Passer arv mellom Bil og Motor?
%% svar: Nei – en bil er ikke en motor; en bil har en motor. Det er komposisjon.

%%% komposisjon | Komposisjon | composition | oop | o-arv | topp
%% def: At et objekt består av eller bruker andre objekter som attributter – et «har-en»-forhold.
%% enkelt: Objektet er bygget av andre objekter.
%% eks: En Ordre har en Kunde og en liste med Ordrelinjer.
%% ikke: Arv – «er-en»-forhold.
%% spm: Hvorfor er komposisjon ofte mer fleksibelt enn arv?
%% svar: Delene kan byttes ut og testes hver for seg, og koblingen mellom klassene blir svakere.

%%% overstyring | Overstyring | override | oop | o-arv
%% def: At en subklasse lager sin egen versjon av en metode den har arvet fra superklassen.
%% enkelt: Subklassen «skriver over» en arvet metode.
%% eks: `Matvare` overstyrer `beskrivelse()` for å ta med holdbarhetsdato.
%% ikke: Overlasting – flere metoder med samme navn, men ulike parametere.
%% spm: Hva er forskjellen på overstyring og overlasting?
%% svar: Overstyring: subklasse erstatter en arvet metode. Overlasting: samme navn, ulike parametere i samme klasse.

%%% polymorfisme | Polymorfisme | polymorphism | oop | o-arv
%% def: At objekter av ulike subklasser kan behandles som superklassen, mens riktig (overstyrt) metode kjøres for hvert objekt.
%% enkelt: Samme metodekall – ulik oppførsel avhengig av objektet.
%% eks: En liste med `Dyr` der `lagLyd()` gir «voff» for Hund og «mjau» for Katt.
%% ikke: Overlasting.
%% spm: Gi et eksempel på polymorfisme.
%% svar: En liste med Produkt-objekter der `beskrivelse()` gir ulik tekst for Matvare og Elektronikk.

%%% uml | UML-klassediagram | UML class diagram | oop | o-uml
%% def: En standardisert tegning som viser klasser med attributter og metoder, og relasjoner mellom klassene.
%% enkelt: Et kart over klassene i et program.
%% eks: Boksen Vare med `- pris : double` og `+ selg(antall: int)`.
%% ikke: Flytskjema – viser steg i en algoritme.
%% spm: Hva betyr `-` og `+` i et klassediagram?
%% svar: `-` er private, `+` er public.

%%% multiplisitet | Multiplisitet | multiplicity | oop | o-uml
%% def: Tall på relasjonene i et klassediagram som viser hvor mange objekter som kan være koblet sammen.
%% enkelt: «Én kunde har mange ordrer» skrevet som 1 og *.
%% eks: Ordre 1 —— * Ordrelinje.
%% ikke: Antall attributter.
%% spm: Hva betyr `0..1`?
%% svar: Ingen eller én.

%%% gjenbrukbar | Gjenbrukbar kode | reusable code | systemutvikling | k-gjenbruk
%% def: Kode utformet slik at den kan brukes flere steder uten kopiering, f.eks. via funksjoner, klasser og moduler.
%% enkelt: Skriv én gang, bruk mange ganger.
%% eks: Én metode `prisMedMoms()` brukt i handlekurv, kvittering og ordrebekreftelse.
%% ikke: Kopiert kode – må rettes mange steder.
%% spm: Hva betyr DRY?
%% svar: Don't Repeat Yourself – unngå å gjenta (kopiere) kode.

%%% modulaer | Modulær kode | modular code | systemutvikling | k-gjenbruk
%% def: Kode delt i avgrensede deler (moduler) med tydelig ansvar som samarbeider via definerte grensesnitt.
%% enkelt: Programmet bygget av klosser som hver har én jobb.
%% eks: Egne klasser for Vare, Lager, lagring og brukergrensesnitt.
%% ikke: «Mange filer» – poenget er ansvarsdeling.
%% spm: Nevn en fordel med modulær kode.
%% svar: Deler kan testes, forstås og byttes ut hver for seg.

%%% testtilfelle | Testtilfelle | test case | testing | k-testing | topp
%% def: En beskrivelse av en input eller situasjon og hvilket resultat som forventes.
%% enkelt: «Når jeg gjør dette, skal dette skje.»
%% eks: Lager 1, selg 1 → forventet: salg godkjent, lager 0.
%% ikke: Feilsøking – testtilfellet avdekker feil, feilsøking finner årsaken.
%% spm: Hva må et testtilfelle alltid inneholde?
%% svar: Input/situasjon og forventet resultat (som så sammenlignes med faktisk resultat).

%%% grenseverdi | Grenseverdi | boundary value | testing | k-testing | topp
%% def: En verdi ved eller rett ved grensen for hva systemet tillater.
%% enkelt: Akkurat på kanten: siste vare, tom liste, maks lengde.
%% eks: Passord på nøyaktig 8 tegn når kravet er minst 8.
%% ikke: Ugyldig input – en grenseverdi kan være både gyldig og ugyldig.
%% spm: Hvorfor er grenseverdier viktige å teste?
%% svar: Feil oppstår ofte ved grensene, f.eks. `>` i stedet for `>=`.

%%% normaltilfelle | Normaltilfelle | normal case | testing | k-testing
%% def: Et testtilfelle med vanlig, gyldig bruk.
%% enkelt: Slik systemet brukes de fleste gangene.
%% eks: Selg 2 av 10 varer → lager 8.
%% ikke: Grenseverdi.
%% spm: Holder det å teste bare normaltilfeller?
%% svar: Nei, man må også teste grenseverdier og ugyldig input.

%%% ugyldig-input | Ugyldig input | invalid input | testing | k-validering
%% def: Input som ikke oppfyller kravene, f.eks. feil type, utenfor gyldig område eller tomt.
%% enkelt: Noe brukeren ikke skulle ha skrevet.
%% eks: «tre» i et tallfelt, −5 varer, tomt e-postfelt.
%% ikke: Grenseverdi – kan være gyldig.
%% spm: Hvordan bør programmet reagere på ugyldig input?
%% svar: Ikke krasje; gi en forståelig melding og ikke endre data.

%%% enhetstest | Enhetstest | unit test | testing | k-testing
%% def: En test av en liten, avgrenset del av programmet, typisk én metode, for seg.
%% enkelt: Test én metode om gangen.
%% eks: Sjekke at `beregnTotal(50, 3)` gir 150.
%% ikke: Brukertest – ekte brukere prøver hele løsningen.
%% spm: Hvorfor er automatiske enhetstester nyttige?
%% svar: De kan kjøres hver gang koden endres og avslører raskt om noe er ødelagt.

%%% brukertest | Brukertesting | user testing | systemutvikling | s-uu
%% def: At ekte brukere prøver løsningen mens man observerer om den er forståelig og nyttig.
%% enkelt: La folk prøve og se hvor de står fast.
%% eks: Fem elever prøver en ny app for å bestille skolemat.
%% ikke: Enhetstest – tester kode, ikke brukeropplevelse.
%% spm: Hva kan brukertesting avdekke som kodetester ikke finner?
%% svar: At brukerne ikke forstår navigasjonen eller språket, selv om koden virker.

%%% syntaksfeil | Syntaksfeil | syntax error | testing | k-feilsok | topp
%% def: En feil der koden bryter reglene i programmeringsspråket, slik at den ikke kan kompileres eller starte.
%% enkelt: «Grammatikkfeil» i koden.
%% eks: Manglende semikolon eller parentes.
%% ikke: Logisk feil – koden kjører, men gir feil svar.
%% spm: Når oppdages syntaksfeil i Java?
%% svar: Av kompilatoren, før programmet kjører.

%%% kjoretidsfeil | Kjøretidsfeil | runtime error | testing | k-feilsok | topp
%% def: En feil som oppstår mens programmet kjører, slik at det krasjer eller kaster et unntak.
%% enkelt: Programmet starter, men stopper brått underveis.
%% eks: Indeks utenfor listen, deling på null, `Integer.parseInt("abc")`.
%% ikke: Syntaksfeil – stopper programmet før det starter.
%% spm: Hvilken feiltype får du av `liste[8]` når listen har 3 elementer?
%% svar: Kjøretidsfeil (indeksfeil).

%%% logisk-feil | Logisk feil | logic error | testing | k-feilsok | topp
%% def: En feil der programmet kjører uten feilmelding, men gir feil resultat.
%% enkelt: Programmet gjør noe annet enn du mente.
%% eks: `pris + antall` i stedet for `pris * antall`.
%% ikke: Kjøretidsfeil – gir feilmelding/krasj.
%% spm: Hvordan oppdager du logiske feil?
%% svar: Ved å teste og sammenligne faktisk resultat med forventet resultat.

%%% unntak | Unntak | exception | testing | k-validering
%% def: Et objekt/signal som oppstår ved en kjøretidsfeil og som kan fanges og håndteres, f.eks. med try/catch.
%% enkelt: Programmets måte å si «noe gikk galt her».
%% eks: `NumberFormatException` når tekst ikke kan bli tall.
%% ikke: Syntaksfeil.
%% spm: Hva gjør try/catch?
%% svar: Fanger et unntak, slik at programmet kan håndtere feilen i stedet for å krasje.
%% sprak: ja

%%% feilsoking | Feilsøking / debugging | debugging | testing | k-feilsok | topp
%% def: Den systematiske prosessen med å finne årsaken til en feil og rette den.
%% enkelt: Detektivarbeid: gjenskap, finn hvor, undersøk verdier, rett, test igjen.
%% eks: Skrive ut mellomverdier for å se hvor summen blir feil.
%% ikke: Testing – testing avdekker at noe er galt; feilsøking finner hvorfor.
%% spm: Hva er første steg i feilsøking?
%% svar: Å gjenskape feilen – finne input som utløser den.

%%% validering | Validering | validation | testing | k-validering | topp
%% def: Å kontrollere at data som kommer inn følger kravene (type, område, format) før de brukes.
%% enkelt: Sjekke at input er gyldig.
%% eks: Kontrollere at antall er et positivt heltall og at e-postfeltet ikke er tomt.
%% ikke: Autentisering – sjekker hvem brukeren er, ikke om dataene er gyldige.
%% spm: Hvorfor er validering også et sikkerhetstiltak?
%% svar: Fordi ukontrollert input kan misbrukes, f.eks. til SQL-injeksjon.

%%% iterativ | Iterativ utvikling | iterative development | systemutvikling | k-systemutvikling
%% def: Å utvikle i gjentatte runder der man lager en versjon, tester eller får tilbakemelding og forbedrer.
%% enkelt: Lag litt, test, forbedre, gjenta.
%% eks: Versjon 1 av appen har bare søk; etter brukertest legges utlån til i versjon 2.
%% ikke: Fossefall – alle faser én gang etter hverandre.
%% spm: Hva er fordelen med iterativ utvikling?
%% svar: Feil og misforståelser oppdages tidlig, mens de er billige å rette.

%%% smidig | Smidig utvikling | agile development | systemutvikling | k-systemutvikling
%% def: En tilnærming til utvikling med korte iterasjoner, tett samarbeid, hyppige leveranser og tilpasning underveis.
%% enkelt: Jobbe i korte runder og endre kurs når man lærer noe nytt.
%% eks: Scrum med sprinter på to uker.
%% ikke: «Uten plan» – smidig planlegger i korte runder.
%% spm: Hva er en sprint i Scrum?
%% svar: En kort, fast periode (1–4 uker) der teamet lager en fungerende del av løsningen.

%%% fossefall | Fossefallsmodellen | waterfall model | systemutvikling | k-systemutvikling
%% def: En utviklingsmodell der fasene (analyse, design, koding, testing, drift) gjennomføres én etter én.
%% enkelt: Ferdig med ett steg før neste starter.
%% eks: Et system med stabile, lovpålagte krav planlegges ferdig før koding.
%% ikke: Smidig utvikling.
%% spm: Hva er en ulempe med fossefallsmodellen?
%% svar: Feil i kravene oppdages ofte sent, når det er dyrt å endre.

%%% versjonskontroll | Versjonskontroll | version control | systemutvikling | k-systemutvikling
%% def: Verktøy og arbeidsmåter som registrerer endringer i filer og kode over tid.
%% enkelt: Full historikk over koden, så man kan samarbeide og gå tilbake.
%% eks: Git med commits og brancher, lagret på GitHub.
%% ikke: Vanlig sikkerhetskopi – versjonskontroll gir også historikk og samarbeid.
%% spm: Nevn to fordeler med versjonskontroll.
%% svar: Man kan gå tilbake til tidligere versjoner, og flere kan jobbe samtidig.

%%% krav | Funksjonelle og ikke-funksjonelle krav | functional / non-functional requirements | systemutvikling | k-systemutvikling
%% def: Funksjonelle krav beskriver hva systemet skal gjøre; ikke-funksjonelle krav beskriver egenskaper som ytelse, sikkerhet og brukervennlighet.
%% enkelt: «Hva det gjør» vs. «hvordan det skal være».
%% eks: Funksjonelt: brukeren kan søke etter varer. Ikke-funksjonelt: søket tar under 1 sekund.
%% ikke: Testtilfeller – krav beskriver mål, tester sjekker om målene nås.
%% spm: Er «appen skal kunne brukes med skjermleser» funksjonelt eller ikke-funksjonelt?
%% svar: Ikke-funksjonelt (universell utforming/kvalitetsegenskap).

%%% avveining | Avveining | trade-off | systemutvikling | k-avveining | topp
%% def: En vurdering der fordeler og ulemper ved ulike løsninger veies mot hverandre.
%% enkelt: Mer av én ting gir ofte mindre av en annen.
%% eks: En database tåler mange brukere, men er mer kompleks enn en CSV-fil.
%% ikke: «Beste løsning» – sjelden én løsning som er best på alt.
%% spm: Hva bør en begrunnelse for et valg inneholde?
%% svar: Hvorfor valget passer kravene, et alternativ, og fordeler og ulemper.

%%% data | Data | data | data | d-data
%% def: Rå, ubearbeidede fakta som tall, tekst og målinger.
%% enkelt: Verdier uten sammenheng.
%% eks: `23`, `"Oslo"`, `2026-11-30`.
%% ikke: Informasjon – data satt i en sammenheng som gir mening.
%% spm: Hva skal til for at data blir informasjon?
%% svar: At de settes i en sammenheng og tolkes.

%%% informasjon | Informasjon | information | data | d-data
%% def: Data som er satt i en sammenheng og tolket, slik at de gir mening.
%% enkelt: Data med forklaring.
%% eks: «Det ble solgt 23 liter melk i Oslo 30. november.»
%% ikke: Data – rå verdier.
%% spm: Gi et eksempel på data og tilsvarende informasjon.
%% svar: Data: 38,5. Informasjon: «Pasienten har 38,5 i feber.»

%%% datasett | Datasett | dataset | data | d-data
%% def: En organisert samling data, ofte i tabellform med rader (poster) og kolonner (egenskaper).
%% enkelt: En tabell med data om et tema.
%% eks: En tabell med salg: dato, vare, pris, antall.
%% ikke: Database – et system for lagring og håndtering, som kan inneholde mange datasett.
%% spm: Hvorfor bør et datasett undersøkes før analyse?
%% svar: Det kan ha manglende verdier, duplikater, feil formater og skjevheter som gir misvisende resultater.

%%% datakvalitet | Datakvalitet | data quality | data | d-data
%% def: Hvor godt dataene egner seg til formålet, f.eks. korrekthet, fullstendighet, konsistens, aktualitet og relevans.
%% enkelt: Hvor gode og pålitelige dataene er.
%% eks: «Oslo» og «oslo» som to ulike verdier er et konsistensproblem.
%% ikke: Datamengde – mer data er ikke automatisk bedre data.
%% spm: Nevn tre aspekter ved datakvalitet.
%% svar: Korrekthet, fullstendighet og konsistens (også aktualitet og relevans).

%%% filtrering | Filtrering | filtering | data | d-analyse
%% def: Å plukke ut de radene eller elementene som oppfyller en betingelse.
%% enkelt: Vis bare det som passer.
%% eks: Bare salg i november, eller `WHERE pris < 50` i SQL.
%% ikke: Sortering – endrer rekkefølgen, fjerner ingenting.
%% spm: Hvordan filtrerer du en liste i kode?
%% svar: Gå gjennom listen med en løkke og ta bare med elementene der en if-betingelse er sann.

%%% sortering | Sortering | sorting | data | d-analyse
%% def: Å ordne elementer etter en regel, f.eks. stigende pris eller alfabetisk.
%% enkelt: Sette i rekkefølge.
%% eks: `ORDER BY pris DESC` gir dyreste først.
%% ikke: Filtrering.
%% spm: Hva betyr ASC og DESC i SQL?
%% svar: Stigende og synkende rekkefølge.

%%% median | Gjennomsnitt og median | mean, median | data | d-analyse
%% def: Gjennomsnitt er summen delt på antallet; median er den midterste verdien når tallene er sortert.
%% enkelt: Snitt = «fordelt likt». Median = «den i midten».
%% eks: 20, 25, 30, 35, 5000: snitt 1022, median 30.
%% ikke: Medianen påvirkes lite av ekstreme verdier; gjennomsnittet påvirkes mye.
%% spm: Når kan median være bedre enn gjennomsnitt?
%% svar: Når det finnes ekstreme verdier (uteliggere) som trekker gjennomsnittet skjevt.

%%% visualisering | Visualisering | visualization | data | d-analyse
%% def: Å presentere data grafisk, f.eks. som stolpe-, linje-, sektor- eller punktdiagram.
%% enkelt: Lage en figur som viser hva dataene sier.
%% eks: Linjediagram for salg per dag gjennom en måned.
%% ikke: Analyse – figuren viser resultatet, men må tolkes.
%% spm: Hvilket diagram passer for å sammenligne salg per kategori?
%% svar: Stolpediagram.

%%% csv | CSV | Comma-Separated Values | data | d-formater | topp
%% def: Et enkelt tekstformat for tabelldata der verdier skilles av et skilletegn og hver linje er en rad.
%% enkelt: En tabell lagret som ren tekst.
%% eks: `Melk;24.90;12`
%% ikke: JSON – kan uttrykke nøstet struktur med navngitte felt.
%% spm: Når er CSV et godt valg?
%% svar: For enkle, flate tabeller, f.eks. eksport til regneark.

%%% json | JSON | JavaScript Object Notation | data | d-formater | topp
%% def: Et tekstformat for strukturerte data med nøkkel–verdi-par, objekter `{}` og lister `[]`.
%% enkelt: Data med navnelapper, som kan nøstes.
%% eks: `{"navn": "Melk", "pris": 24.90}`
%% ikke: CSV – flat tabell uten nøsting.
%% spm: Hvorfor brukes JSON ofte i web-API-er?
%% svar: Det er lett å lese, støttes av nesten alle språk og kan uttrykke nøstede data.

%%% xml | XML | eXtensible Markup Language | data | d-formater
%% def: Et tekstformat som bruker tagger til å beskrive strukturen i data.
%% enkelt: Data i «HTML-lignende» tagger.
%% eks: `<vare><navn>Melk</navn></vare>`
%% ikke: JSON – mer kompakt og vanligere i moderne web-API-er.
%% spm: Nevn en ulempe med XML sammenlignet med JSON.
%% svar: XML er mer ordrikt (mer tekst for samme data).

%%% database | Database | database | data | d-database | topp
%% def: En strukturert samling data som lagres slik at de kan søkes, leses, endres og vedlikeholdes, ofte av mange brukere.
%% enkelt: Et organisert lager for data, med regler og tilgangskontroll.
%% eks: En nettbutikk med tabellene Vare, Kunde og Ordre.
%% ikke: Regneark – fint for én person og små mengder, men mangler relasjoner, samtidig tilgang og god tilgangskontroll.
%% spm: Når bør du velge database fremfor regneark?
%% svar: Ved mye data, flere samtidige brukere, relasjoner og behov for tilgangskontroll.

%%% tabell-rad-kolonne | Tabell, rad og kolonne | table, row, column | data | d-database
%% def: En tabell samler data om én type ting; hver rad er én post, og hver kolonne er én egenskap.
%% enkelt: Rad = én ting. Kolonne = én egenskap.
%% eks: Tabellen Vare: raden «Melk», kolonnen «pris».
%% ikke: Rad og kolonne byttes ofte om.
%% spm: Hva er en rad i tabellen Elev?
%% svar: Én elev med alle egenskapene sine.

%%% primaernokkel | Primærnøkkel | primary key | data | d-database | topp
%% def: Et felt (eller en kombinasjon av felt) som identifiserer hver rad i en tabell unikt.
%% enkelt: Et unikt ID-nummer for hver rad.
%% eks: `id` i tabellen Kunde.
%% ikke: Fremmednøkkel – peker til primærnøkkelen i en annen tabell.
%% spm: Hvorfor er e-post eller navn ofte dårlige primærnøkler?
%% svar: Navn kan være like; e-post kan endres. Primærnøkkelen må være unik og stabil.

%%% fremmednokkel | Fremmednøkkel og relasjon | foreign key, relation | data | d-database
%% def: En fremmednøkkel er et felt som refererer til primærnøkkelen i en annen tabell og kobler radene sammen i en relasjon.
%% enkelt: En henvisning til en rad i en annen tabell.
%% eks: `kunde_id` i Ordre peker til `id` i Kunde.
%% ikke: En kopi av dataene.
%% spm: Hva betyr en én-til-mange-relasjon mellom Kunde og Ordre?
%% svar: Én kunde kan ha mange ordrer, men hver ordre hører til én kunde.

%%% sql | SQL | Structured Query Language | data | d-sql | topp
%% def: Et språk for å hente, legge til, endre og definere data i relasjonsdatabaser.
%% enkelt: Språket man «spør» databasen med.
%% eks: `SELECT navn FROM Vare WHERE pris < 50;`
%% ikke: Database – SQL er språket, databasen er der dataene ligger.
%% spm: Hva gjør `SELECT` og `WHERE`?
%% svar: SELECT velger hvilke kolonner som hentes; WHERE filtrerer hvilke rader som tas med.

%%% sql-injeksjon | SQL-injeksjon | SQL injection | sikkerhet | d-sql
%% def: Et angrep der ondsinnet input blir tolket som en del av en SQL-spørring.
%% enkelt: Angriperen «smugler» SQL-kode inn via et skjemafelt.
%% eks: Et innloggingsfelt der teksten endrer spørringen så passordsjekken omgås.
%% ikke: Feil i SQL-syntaks.
%% spm: Hvordan hindres SQL-injeksjon?
%% svar: Med parameteriserte spørringer (prepared statements) og validering av input.

%%% api | API | Application Programming Interface | data | d-api
%% def: Et definert grensesnitt som lar programmer kommunisere med en annen tjeneste eller komponent.
%% enkelt: Menyen et program kan bestille data og tjenester fra.
%% eks: En vær-app henter værmeldingen som JSON fra et vær-API.
%% ikke: Database – API-et er inngangen, databasen kan ligge bak.
%% spm: Hvorfor gir man ikke klienter direkte tilgang til databasen?
%% svar: Med et API styrer tjenesten hvilke data som deles og hvem som får tilgang.

%%% personopplysning | Personopplysning | personal data | sikkerhet | s-personvern | topp
%% def: Enhver opplysning som kan knyttes til en enkeltperson, direkte eller indirekte.
%% enkelt: Info som sier noe om en person som kan identifiseres.
%% eks: Navn, e-post, IP-adresse, posisjon, bilde.
%% ikke: Anonyme data – kan ikke knyttes til en person.
%% spm: Er posisjonsdata fra en mobil personopplysninger?
%% svar: Ja, de kan knyttes til en person.

%%% personvern | Personvern | privacy, data protection | sikkerhet | s-personvern | topp
%% def: Enkeltmenneskets rett til vern og kontroll over egne personopplysninger.
%% enkelt: Din rett til å bestemme over info om deg selv.
%% eks: En app spør om samtykke før den deler posisjonen din.
%% ikke: Informasjonssikkerhet – beskyttelse av informasjon og systemer (KIT).
%% spm: Kan et sikkert system bryte personvernet?
%% svar: Ja, f.eks. hvis det samler inn langt mer data enn nødvendig.

%%% dataminimering | Dataminimering | data minimisation | sikkerhet | s-personvern | topp
%% def: Å begrense innsamling og bruk av personopplysninger til det som er nødvendig for et tydelig formål.
%% enkelt: Samle inn så lite som mulig.
%% eks: En nettbutikk spør ikke om fødselsdato for å sende en pakke.
%% ikke: Sletting – dataminimering handler om å ikke samle inn unødvendig i utgangspunktet.
%% spm: Hvorfor er dataminimering også bra for sikkerheten?
%% svar: Data du ikke har, kan heller ikke lekke.

%%% samtykke | Samtykke | consent | sikkerhet | s-personvern
%% def: En frivillig, informert og tydelig tillatelse fra en person til behandling av personopplysninger.
%% enkelt: Et ekte ja – som kan trekkes tilbake.
%% eks: En avkrysningsboks (ikke forhåndsavkrysset) for nyhetsbrev.
%% ikke: Å godta vilkår man ikke kan forstå eller si nei til.
%% spm: Hva kjennetegner et gyldig samtykke?
%% svar: Frivillig, informert, tydelig og like lett å trekke tilbake som å gi.

%%% informasjonssikkerhet | Informasjonssikkerhet | information security | sikkerhet | s-cia | topp
%% def: Beskyttelse av informasjon og systemer, særlig deres konfidensialitet, integritet og tilgjengelighet.
%% enkelt: Sørge for at data holdes hemmelige, riktige og tilgjengelige.
%% eks: Tilgangskontroll, kryptering og sikkerhetskopi i en skoleportal.
%% ikke: Personvern – handler om mennesket og rimelig behandling av personopplysninger.
%% spm: Hva står KIT for?
%% svar: Konfidensialitet, integritet og tilgjengelighet.

%%% konfidensialitet | Konfidensialitet | confidentiality | sikkerhet | s-cia | topp
%% def: At informasjon bare er tilgjengelig for personer eller systemer som har lov til å se den.
%% enkelt: Hemmelig for uvedkommende.
%% eks: Bare eleven, foresatte og lærere ser elevens karakterer.
%% ikke: Integritet – handler om at data er riktige.
%% spm: Nevn et tiltak som gir konfidensialitet.
%% svar: Tilgangskontroll eller kryptering.

%%% integritet | Integritet | integrity | sikkerhet | s-cia | topp
%% def: At informasjon er korrekt og ikke endres eller ødelegges på uautorisert eller uønsket måte.
%% enkelt: Dataene er riktige og ikke tuklet med.
%% eks: En elev skal ikke kunne endre sin egen karakter.
%% ikke: Personlig ærlighet – i sikkerhet handler integritet om dataene.
%% spm: Nevn et tiltak som styrker integritet.
%% svar: Tilgangskontroll, logging av endringer eller hash-kontroll.

%%% tilgjengelighet-sik | Tilgjengelighet (sikkerhet) | availability | sikkerhet | s-cia | topp
%% def: At informasjon og systemer er tilgjengelige for autoriserte brukere når de trenger dem.
%% enkelt: Systemet virker når det trengs.
%% eks: Eksamenssystemet må være oppe under eksamen.
%% ikke: Tilgjengelighet i betydningen universell utforming (accessibility).
%% spm: Hvilket angrep rammer særlig tilgjengelighet?
%% svar: Tjenestenektangrep (DDoS) eller løsepengevirus.

%%% autentisering | Autentisering | authentication | sikkerhet | s-autent | topp
%% def: Å bekrefte identiteten til en bruker eller et system.
%% enkelt: «Hvem er du?» – bevis det.
%% eks: Passord + engangskode på mobilen.
%% ikke: Autorisering – hva brukeren har lov til. Validering – om data er gyldige.
%% spm: Hvilke tre typer faktorer finnes?
%% svar: Noe du vet, noe du har og noe du er.

%%% autorisering | Autorisering | authorization | sikkerhet | s-autent | topp
%% def: Å bestemme hvilke ressurser og handlinger en autentisert bruker har tilgang til.
%% enkelt: «Hva har du lov til?»
%% eks: En lærer kan registrere karakterer; en elev kan bare se sine egne.
%% ikke: Autentisering – bekrefter identitet.
%% spm: Hva kommer først – autentisering eller autorisering?
%% svar: Autentisering. Systemet må vite hvem du er før det kan avgjøre hva du har lov til.

%%% mfa | Flerfaktorautentisering | multi-factor authentication, MFA | sikkerhet | s-autent
%% def: Autentisering med minst to faktorer av ulik type (noe du vet, har eller er).
%% enkelt: Passord pluss noe mer, som en kode på mobilen.
%% eks: BankID med kodebrikke/app og passord.
%% ikke: To passord – begge er «noe du vet».
%% spm: Hvorfor er MFA sikrere enn bare passord?
%% svar: En angriper som har stjålet passordet, mangler fortsatt den andre faktoren.

%%% kryptering | Kryptering | encryption | sikkerhet | s-krypt | topp
%% def: Å gjøre data uleselige med en algoritme og en nøkkel, slik at bare den med riktig nøkkel kan gjøre dem lesbare igjen.
%% enkelt: Lås dataene – nøkkelen låser opp.
%% eks: HTTPS krypterer trafikken mellom nettleser og nettside.
%% ikke: Hashing – enveis, kan ikke låses opp.
%% spm: Når bruker man kryptering i stedet for hashing?
%% svar: Når dataene må kunne leses igjen av den som har lov, f.eks. meldinger eller lagrede dokumenter.

%%% hashing | Hashing | hashing | sikkerhet | s-krypt | topp
%% def: Å lage en verdi med fast lengde fra data med en enveisfunksjon som normalt ikke kan reverseres.
%% enkelt: Et «fingeravtrykk» av dataene som ikke kan gjøres om til originalen.
%% eks: Passord lagres som saltet hash; ved innlogging sammenlignes hasher.
%% ikke: Kryptering – kan dekrypteres med nøkkel.
%% spm: Hvorfor lagres passord som hash og ikke kryptert?
%% svar: Systemet trenger aldri det faktiske passordet, og en hash kan ikke dekrypteres hvis databasen lekker.

%%% salt | Salt | salt | sikkerhet | s-krypt
%% def: En tilfeldig verdi som legges til et passord før hashing, slik at like passord får ulike hasher.
%% enkelt: Tilfeldig «krydder» som gjør hver hash unik.
%% eks: To brukere med passordet «sommer2026» får helt ulike lagrede hasher.
%% ikke: Hemmelig nøkkel – salt lagres åpent sammen med hashen.
%% spm: Hva beskytter salt mot?
%% svar: Ferdigberegnede tabeller over hasher av vanlige passord, og at like passord kan gjenkjennes.

%%% tilgangskontroll | Tilgangskontroll | access control | sikkerhet | s-tilgang
%% def: Mekanismer som bestemmer hvem som kan lese, endre eller slette hvilke data og funksjoner.
%% enkelt: Regler for hvem som får gjøre hva.
%% eks: Rollene elev, lærer og admin i en skoleportal.
%% ikke: Tilgangsmodifikator i kode (private/public).
%% spm: Hva betyr minste privilegium?
%% svar: At hver bruker bare får de tilgangene de trenger.

%%% sikkerhetskopi | Sikkerhetskopi (backup) | backup | sikkerhet | s-tilgang
%% def: Kopier av data som kan brukes til å gjenopprette dem etter tap.
%% enkelt: En reservekopi i tilfelle noe går galt.
%% eks: 3-2-1-regelen: 3 kopier, 2 lagringstyper, 1 et annet sted.
%% ikke: Synkronisering – en slettet fil kan synkroniseres bort også i skyen.
%% spm: Hvorfor bør backup testes?
%% svar: For å vite at gjenoppretting faktisk virker når det trengs.

%%% phishing | Phishing (nettfiske) | phishing | sikkerhet | s-cia
%% def: Falske meldinger eller nettsider som prøver å lure brukeren til å gi fra seg passord eller annen informasjon.
%% enkelt: Svindel-e-post som later som den er fra banken.
%% eks: «Kontoen din er sperret – logg inn her» med falsk lenke.
%% ikke: Virus – phishing lurer mennesket, ikke maskinen.
%% spm: Hvilket tiltak begrenser skaden hvis passordet stjeles via phishing?
%% svar: Flerfaktorautentisering.

%%% etikk | Etikk | ethics | etikk | s-etikk
%% def: Systematisk refleksjon over hva som er riktig og forsvarlig.
%% enkelt: Å tenke gjennom om noe er rett, og hvorfor.
%% eks: Bør skolen bruke KI for å oppdage juks? Hvem rammes hvis den tar feil?
%% ikke: Jus – noe kan være lovlig, men likevel uetisk.
%% spm: Hva er et etisk dilemma?
%% svar: En situasjon der viktige verdier står mot hverandre, så alle valg har en kostnad.

%%% skjevhet | Algoritmisk skjevhet | algorithmic bias | etikk | s-etikk | topp
%% def: Når en algoritme eller modell systematisk gir skjeve eller urettferdige resultater for enkelte grupper.
%% enkelt: Systemet behandler noen grupper dårligere, ofte uten at noen mente det.
%% eks: Ansiktsgjenkjenning som gjør flere feil på mørkere hudfarge fordi treningsdataene var skjeve.
%% ikke: Tilfeldige feil – skjevhet er systematisk.
%% spm: Nevn to årsaker til algoritmisk skjevhet.
%% svar: Skjeve treningsdata og valg av mål/variabler eller regler.

%%% ki | Kunstig intelligens og maskinlæring | artificial intelligence, machine learning | etikk | s-etikk
%% def: KI er systemer som utfører oppgaver vi forbinder med menneskelig intelligens. Maskinlæring er KI som lærer mønstre fra data i stedet for å følge håndskrevne regler.
%% enkelt: Programmer som lærer av eksempler.
%% eks: Et spamfilter som lærer fra e-poster merket som spam.
%% ikke: Vanlig if/else-program – der skriver programmereren reglene selv.
%% spm: Hvorfor kan KI arve skjevheter?
%% svar: Fordi den lærer fra data, og hvis dataene er skjeve, blir modellen også skjev.

%%% brukervennlighet | Brukervennlighet | usability | etikk | s-uu | topp
%% def: Hvor enkelt, effektivt og tilfredsstillende en bestemt brukergruppe kan bruke et system for å nå målene sine.
%% enkelt: Hvor lett det er å få gjort det man skal.
%% eks: En billettapp der man kjøper riktig billett på få sekunder.
%% ikke: Universell utforming – at flest mulig kan bruke løsningen, uansett funksjonsevne.
%% spm: Nevn to kjennetegn ved god brukervennlighet.
%% svar: Tydelig navigasjon og tilbakemelding; også konsistens og gode feilmeldinger.

%%% universell-utforming | Universell utforming | universal design, accessibility | etikk | s-uu | topp
%% def: Å utforme produkter og tjenester slik at de kan brukes av flest mulig, uavhengig av funksjonsevne og forutsetninger.
%% enkelt: Én løsning som virker for alle – også med skjermleser, tastatur eller nedsatt syn.
%% eks: God kontrast, tastaturnavigasjon, alt-tekst og tydelige etiketter.
%% ikke: Brukervennlighet – hvor godt en bestemt brukergruppe når målene sine.
%% spm: Nevn tre tiltak for universell utforming.
%% svar: God kontrast, tastaturnavigasjon, alt-tekst på bilder (også etiketter og teksting).

%%% baerekraft | Bærekraft | sustainability | etikk | s-baerekraft
%% def: Å dekke dagens behov uten å ødelegge for framtidige generasjoner, med miljømessig, sosial og økonomisk dimensjon.
%% enkelt: Ikke bruke opp jorda for dem som kommer etter.
%% eks: IT kan redusere matsvinn, men datasentre bruker mye strøm.
%% ikke: Bare miljø – også sosial og økonomisk bærekraft.
%% spm: Nevn én positiv og én negativ miljøkonsekvens av IT.
%% svar: Positiv: effektivisering/færre reiser. Negativ: energibruk eller e-avfall.
