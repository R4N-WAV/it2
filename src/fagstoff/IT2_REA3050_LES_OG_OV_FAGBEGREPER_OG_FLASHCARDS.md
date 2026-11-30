# IT2 – FAGBEGREPER OG FLASHCARDS TIL «LES OG ØV»

**Formål:** Lokalt innholdsgrunnlag for en eksamensrettet Les og øv-del i IT2-appen. Materialet skal brukes til å lage søkbar ordliste, aktive flashcards og muntlig gjenhenting.

**Viktig:** Definisjoner av programmeringssyntaks kan variere mellom språk. Kodeeksempler må tilpasses språkvalget i brukerens app eller eksamensmateriale. Ikke presenter pseudokode som kjørbar kode.

---

# DEL 1 – KORT FAGLIG LESEGUIDE

## 1. Programmering er problemløsing

Programmering handler ikke først og fremst om å huske kommandoer. Det handler om å beskrive en løsning på et problem så presist at en datamaskin kan utføre den. Før du skriver kode, bør du finne ut hva problemet ber om, hvilke data du får, hva som skal komme ut, og hvilke regler løsningen må følge.

En nyttig modell er **input → behandling → output**. Input er data programmet mottar, for eksempel en varepris og et antall. Behandling er operasjonene programmet utfører, for eksempel å multiplisere pris med antall. Output er resultatet, for eksempel totalprisen som vises til brukeren.

En **algoritme** er en avgrenset og systematisk framgangsmåte for å løse et problem. Den kan forklares med vanlig språk, tegnes som flytskjema eller skrives som pseudokode. Et **program** er en implementasjon av en løsning i et programmeringsspråk. Algoritmen beskriver framgangsmåten; programmet gjør den kjørbar.

Når du får en oppgave, kan du tenke slik:
1. Hva er målet?
2. Hvilke data trenger jeg?
3. Hvilke steg må utføres?
4. Hvilke valg må programmet ta?
5. Hva må gjentas?
6. Hva skal resultatet bli?
7. Hvordan kan jeg teste at løsningen virker?

## 2. Variabler og datatyper

En **variabel** er et navngitt sted i programmet der en verdi kan lagres og brukes. Tenk på den som en merket beholder. Hvis `antall = 4`, er variabelnavnet `antall`, og verdien er 4. En variabel kan få en ny verdi senere.

En **datatype** beskriver hva slags verdi noe er, og hvilke operasjoner som gir mening. Vanlige datatyper er heltall (integer/int), desimaltall (float/double), tekst (string), og sann/usann (boolean/bool). Eksempel: pris kan være desimaltall, varenavn tekst, og `erTilgjengelig` en boolsk verdi.

En **konstant** er en verdi som etter hensikten ikke skal endres etter at den er definert. Noen språk håndhever dette med egne nøkkelord, andre har ulike mønstre. Bruk en konstant for verdier som en fast momssats eller en konfigurasjonsverdi.

Ikke bland **tilordning** med **sammenligning**. Tilordning betyr å lagre en verdi i en variabel. Sammenligning betyr å undersøke om to verdier er like eller om den ene er større enn den andre. Skrivemåten varierer mellom språk; i mange språk brukes `=` for tilordning og `==` for likhetssammenligning.

## 3. Betingelser og boolsk logikk

En **betingelse** lar programmet velge hva det skal gjøre. En `if`-setning undersøker om et uttrykk er sant. Dersom det er sant, kjøres én kodeblokk. `else` kan angi hva som skjer dersom betingelsen er usann. `else if` eller `elif` brukes til flere mulige tilfeller.

En **boolsk verdi** er enten sann eller usann. Sammenligninger som «lagerantall er større enn null» gir en boolsk verdi. Logiske operatorer kombinerer betingelser: OG krever at begge er sanne, ELLER krever minst én sann, og IKKE snur sannhetsverdien.

Eksempel på tankeprosess: Hvis lagerantall er større enn null, kan varen selges. Ellers må programmet gi beskjed om at varen er utsolgt. En god løsning må også vurdere ugyldig input, som et negativt antall.

## 4. Løkker og lister

En **løkke** gjentar en kodeblokk. En `for`-løkke brukes ofte når du går gjennom elementer i en samling eller vet omtrent hvor mange repetisjoner som trengs. En `while`-løkke gjentar så lenge en betingelse er sann. Pass på at while-betingelsen kan bli usann; ellers kan du få en uendelig løkke.

En **liste** eller **array** lagrer flere verdier i én struktur. Da kan programmet behandle mange varer uten å opprette én separat variabel for hver vare. Elementer identifiseres ofte med en indeks. I mange språk starter indeksen på 0. En indeks utenfor gyldig område kan gi en indeksfeil.

Løkker og lister brukes ofte sammen: gå gjennom alle varer, les prisen, legg prisen til en sum, eller finn en vare som oppfyller en betingelse.

## 5. Funksjoner og metoder

En **funksjon** er en navngitt del av programmet som utfører en avgrenset oppgave. En **metode** er vanligvis en funksjon som hører til en klasse eller et objekt. Funksjoner og metoder gjør programmet mer strukturert, reduserer gjentakelser og gjør det lettere å teste deler separat.

En funksjon kan ta imot **parametere**, altså variabler som står i funksjonsdefinisjonen. Når funksjonen kalles, sender du inn **argumenter**, altså de konkrete verdiene. En funksjon kan returnere en **returverdi** som resten av programmet kan bruke. Å skrive ut en verdi til skjermen er ikke det samme som å returnere den.

Eksempel: En metode `beregnTotal(pris, antall)` kan returnere `pris * antall`. Den skriver ikke nødvendigvis noe ut selv. Kallende kode kan bruke returverdien videre, for eksempel til å regne ut moms eller vise en kvittering.

## 6. Objektorientert programmering

**Objektorientert programmering (OOP)** organiserer programmet rundt objekter som samler data og funksjonalitet. En **klasse** er en beskrivelse eller mal for objekter. Et **objekt** er en konkret instans av en klasse. En klasse `Vare` kan beskrive at hver vare har navn, pris og lagerantall. En bestemt vare, for eksempel «Melk», er et objekt av klassen.

**Attributter** er data som hører til et objekt, som navn og pris. **Metoder** er handlinger objektet kan utføre, som å registrere salg eller sjekke lagerstatus. En **konstruktør** brukes når et objekt opprettes og initialiserer vanligvis startverdiene.

**Innkapsling** handler om å samle data og funksjonalitet og kontrollere hvordan objektets interne tilstand kan endres. Det kan hindre at lagerantall settes til en ugyldig verdi fra tilfeldig kode. **Arv** lar en klasse bygge videre på en annen klasse når det finnes et reelt «er-en»-forhold. **Komposisjon** betyr at et objekt består av eller bruker andre objekter – et «har-en»-forhold. Komposisjon er ofte mer fleksibelt enn å lage mange arvenivåer.

## 7. Testing og feilsøking

**Testing** undersøker om løsningen oppfører seg som forventet. Et **testtilfelle** beskriver input, handling og forventet resultat. Du bør teste et normalt tilfelle, en grenseverdi og ugyldig input. For et salgssystem kan du teste salg når det finnes nok varer, salg når lageret er tomt, og forsøk på å selge flere enn det som finnes.

**Feilsøking** er arbeidet med å finne og rette feil. En **syntaksfeil** betyr at koden bryter med reglene i språket. En **kjøretidsfeil** oppstår mens programmet kjører, for eksempel ved ugyldig indeks eller deling på null. En **logisk feil** betyr at programmet kjører, men gir feil resultat.

En systematisk metode er: gjenskap feilen, finn hvor den skjer, undersøk verdiene, isoler problemet, gjør én endring om gangen, test på nytt og kontroller at rettingen ikke har ødelagt noe annet.

## 8. Data, lagring og utveksling

Et **datasett** er en samling data som kan undersøkes. Data bør være relevante, tilstrekkelig korrekte og forståelige. Før analyse bør man undersøke manglende verdier, duplikater, formater og mulige skjevheter.

**CSV** er et tekstformat der verdier ofte skilles med komma eller semikolon, og hver linje representerer gjerne en rad. **JSON** organiserer data med nøkler og verdier og passer godt til strukturerte data som utveksles mellom programmer. **XML** bruker tagger for å beskrive struktur.

En **database** lagrer data strukturert. En relasjonsdatabase består typisk av tabeller med rader og kolonner. En **primærnøkkel** identifiserer en rad unikt. **SQL** brukes til å spørre og endre data i relasjonsdatabaser. `SELECT` henter data, `WHERE` filtrerer, `INSERT` legger til og `UPDATE` endrer.

Et **API** er et definert grensesnitt som gjør at programvare kan be om eller sende data og funksjoner til en annen tjeneste. Et API er ikke det samme som databasen; API-et kan være inngangen til tjenesten som bruker databasen.

## 9. Sikkerhet og personvern

**Informasjonssikkerhet** handler blant annet om å beskytte informasjonens konfidensialitet, integritet og tilgjengelighet. Konfidensialitet betyr at bare autoriserte personer får tilgang. Integritet betyr at data ikke endres urettmessig. Tilgjengelighet betyr at systemet og dataene kan brukes når de trengs.

**Autentisering** handler om å kontrollere hvem en bruker er. **Autorisering** handler om hva brukeren har lov til å gjøre. Det er ikke nok å vite hvem som logger inn; systemet må også begrense tilgangen til riktige funksjoner og data.

**Kryptering** gjør data uleselige uten riktig nøkkel og kan reverseres av noen som har nøkkelen. **Hashing** lager en kontrollsum/verdi fra data og er normalt enveis. Hashing brukes blant annet i passordlagring, med en egnet passordhash-funksjon og salt – ikke med en rask, enkel hash alene.

**Personvern** handler om menneskers kontroll over og vern av personopplysninger. Gode prinsipper er å samle inn minst mulig data, ha et tydelig formål, begrense tilgang, lagre sikkert og ikke beholde data lenger enn nødvendig. Informasjonssikkerhet og personvern overlapper, men er ikke identiske.

## 10. Etikk, brukervennlighet og utvikling

**Etikk** handler om å vurdere hva som er riktig og forsvarlig. Digitale løsninger kan gi nytte, men også føre til overvåking, diskriminering, avhengighet, datalekkasjer eller urettferdige avgjørelser. Algoritmer kan arve skjevheter fra dataene de trenes på eller reglene mennesker lager.

**Brukervennlighet** handler om hvor lett og effektivt en bestemt brukergruppe kan nå målene sine med et system. **Universell utforming** handler om at løsninger så langt som mulig skal kunne brukes av mennesker med ulike forutsetninger og funksjonsevner. Eksempler er tastaturnavigasjon, tekstalternativer til bilder, god kontrast, tydelige etiketter og forståelig språk.

**Iterativ utvikling** betyr å utvikle i gjentatte runder: lage en versjon, få tilbakemelding, forbedre og teste. **Versjonskontroll** holder oversikt over endringer i kode og gjør det lettere å samarbeide, sammenligne og gå tilbake til tidligere versjoner.

Når du velger en løsning, bør du begrunne den ut fra krav, brukere, sikkerhet, vedlikehold, ytelse og kompleksitet. Det finnes sjelden én løsning som er best på alle områder.

---

# DEL 2 – FLASHCARDS

Instruksjon for appen: teksten etter **Spørsmål** skal vises på kortets forside. Teksten etter **Svar** skal være skjult til brukeren har forsøkt. Ta med kategori og prioritet. Bruk korttyper som begrep, forklaring, sammenligning, kodeforståelse og muntlig svar.

## A. Programmering og algoritmisk tenkning

### Kort 1
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en algoritme?  
**Svar:** En algoritme er en systematisk, trinnvis framgangsmåte for å løse et problem eller utføre en oppgave. Eksempel: trinnene for å finne den billigste varen i en liste. En algoritme kan beskrives med tekst, pseudokode eller flytskjema før den implementeres i kode.

### Kort 2
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Sammenligning  
**Spørsmål:** Hva er forskjellen på en algoritme og et program?  
**Svar:** Algoritmen beskriver framgangsmåten for å løse problemet. Programmet er instruksjonene implementert i et programmeringsspråk slik at en datamaskin kan utføre dem.

### Kort 3
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Forklaring  
**Spørsmål:** Hva betyr input → behandling → output?  
**Svar:** Input er data programmet mottar. Behandling er beregningene eller valgene programmet gjør. Output er resultatet det produserer. Eksempel: pris og antall (input), multiplisere dem (behandling), vise totalpris (output).

### Kort 4
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en variabel?  
**Svar:** En variabel er et navngitt sted der programmet lagrer en verdi som kan brukes og ofte endres. Eksempel: `antall = 4` lagrer verdien 4 under navnet `antall`.

### Kort 5
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en datatype?  
**Svar:** En datatype beskriver hvilken type verdi en variabel eller et uttrykk har, og hvilke operasjoner som er meningsfulle. Eksempler er heltall, desimaltall, tekst og boolsk verdi.

### Kort 6
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Sammenligning  
**Spørsmål:** Hva er forskjellen på en variabel og en konstant?  
**Svar:** En variabel kan få ny verdi underveis. En konstant er ment å beholde samme verdi etter at den er definert. Eksempel på konstant: en fast sats som brukes flere steder i programmet.

### Kort 7
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Sammenligning  
**Spørsmål:** Hva er forskjellen på tilordning og sammenligning?  
**Svar:** Tilordning lagrer en verdi i en variabel. Sammenligning undersøker forholdet mellom verdier og gir typisk sann/usann. I mange språk brukes `=` til tilordning og `==` til likhetssammenligning.

### Kort 8
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en boolsk verdi?  
**Svar:** En boolsk verdi har bare to muligheter: sann eller usann (`true` eller `false`). Den brukes blant annet i betingelser og sammenligninger.

### Kort 9
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva gjør en if/else-setning?  
**Svar:** Den lar programmet velge mellom ulike kodeblokker basert på om en betingelse er sann eller usann. Eksempel: hvis lagerantall er større enn null, tillat salg; ellers vis «utsolgt».

### Kort 10
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Bruk i praksis  
**Spørsmål:** Når bør du bruke en løkke?  
**Svar:** Når en operasjon skal gjentas, for eksempel når programmet skal gå gjennom alle varer i en liste, summere priser eller behandle flere registreringer. En løkke unngår at samme kode må skrives mange ganger.

### Kort 11
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Sammenligning  
**Spørsmål:** Hva er vanlig forskjell på en for-løkke og en while-løkke?  
**Svar:** En for-løkke brukes ofte når du går gjennom en samling eller har et tydelig antall repetisjoner. En while-løkke fortsetter så lenge en betingelse er sann. I en while-løkke må du passe på at betingelsen etter hvert kan bli usann.

### Kort 12
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en uendelig løkke?  
**Svar:** En løkke som aldri avsluttes fordi stoppbetingelsen aldri blir usann eller fordi løkkevariabelen ikke oppdateres riktig. Den kan gjøre at programmet henger eller bruker unødvendige ressurser.

### Kort 13
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en liste eller array?  
**Svar:** En datastruktur som lagrer flere elementer i en bestemt rekkefølge, slik at programmet kan behandle dem samlet. Eksempel: en liste med priser eller varenavn.

### Kort 14
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en indeks i en liste?  
**Svar:** En indeks er posisjonen som brukes for å hente et element i en liste eller array. Mange språk starter på indeks 0. En indeks som ikke finnes, kan gi en feil.

### Kort 15
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en funksjon?  
**Svar:** En funksjon er en navngitt, avgrenset kodeblokk som utfører en oppgave. Den kan ta imot input gjennom parametere og returnere et resultat. Funksjoner gjør kode mer gjenbrukbar og lettere å teste.

### Kort 16
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Sammenligning  
**Spørsmål:** Hva er forskjellen på parameter og argument?  
**Svar:** Parameteren er variabelen som står i funksjonens definisjon. Argumentet er den konkrete verdien som sendes inn når funksjonen kalles. Parameter = plassholder; argument = faktisk verdi.

### Kort 17
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Sammenligning  
**Spørsmål:** Hva er forskjellen på print og return?  
**Svar:** Print viser tekst eller verdi til brukeren/konsollen. Return sender en verdi tilbake fra funksjonen slik at resten av programmet kan bruke den videre. Utskrift er ikke automatisk en returverdi.

### Kort 18
**Kategori:** Programmering · **Prioritet:** MÅ KUNNE · **Type:** Muntlig svar  
**Spørsmål:** Forklar hva pseudokode er, og hvorfor det kan være nyttig.  
**Svar:** Pseudokode beskriver algoritmens steg med et enkelt, strukturert språk uten å følge alle syntaksreglene i et bestemt programmeringsspråk. Det gjør det lettere å planlegge logikken før man koder.

### Kort 19
**Kategori:** Programmering · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er scope eller virkeområde for en variabel?  
**Svar:** Scope beskriver hvor i programmet en variabel er tilgjengelig. En lokal variabel kan for eksempel bare brukes inne i funksjonen eller kodeblokken der den er definert.

### Kort 20
**Kategori:** Programmering · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er validering av input?  
**Svar:** Validering er å kontrollere at data som kommer inn, følger kravene før programmet bruker dem. Eksempel: kontrollere at antall er et positivt heltall og at e-postfeltet ikke er tomt.

## B. Objektorientering og modellering

### Kort 21
**Kategori:** Objektorientering · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er objektorientert programmering (OOP)?  
**Svar:** En programmeringsmåte der programmet organiseres rundt objekter som samler data (attributter) og funksjonalitet (metoder). Målet kan være å strukturere kode rundt ting og ansvar i problemet.

### Kort 22
**Kategori:** Objektorientering · **Prioritet:** MÅ KUNNE · **Type:** Sammenligning  
**Spørsmål:** Hva er forskjellen på en klasse og et objekt?  
**Svar:** Klassen er malen eller definisjonen. Objektet er en konkret instans laget fra klassen. Klassen `Vare` beskriver for eksempel hvilke data en vare har; objektet `Melk` er én bestemt vare.

### Kort 23
**Kategori:** Objektorientering · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er et attributt?  
**Svar:** Et attributt er data eller en egenskap som tilhører et objekt, for eksempel `navn`, `pris` eller `lagerantall` i et Vare-objekt.

### Kort 24
**Kategori:** Objektorientering · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en metode?  
**Svar:** En metode er en funksjon som hører til en klasse eller et objekt. Den beskriver en handling eller operasjon objektet kan utføre, for eksempel `registrerSalg()`.

### Kort 25
**Kategori:** Objektorientering · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en konstruktør?  
**Svar:** En konstruktør er en spesiell del av en klasse som brukes når et objekt opprettes. Den setter ofte startverdier for objektets attributter.

### Kort 26
**Kategori:** Objektorientering · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva betyr innkapsling?  
**Svar:** Innkapsling betyr å samle data og funksjonalitet i en enhet og kontrollere hvordan den interne tilstanden kan leses eller endres. Det beskytter mot ugyldige endringer og gjør ansvar tydeligere.

### Kort 27
**Kategori:** Objektorientering · **Prioritet:** MÅ KUNNE · **Type:** Sammenligning  
**Spørsmål:** Hva er forskjellen på arv og komposisjon?  
**Svar:** Arv uttrykker vanligvis et «er-en»-forhold: en undertype er en spesialisert type av en annen. Komposisjon uttrykker et «har-en»-forhold: et objekt består av eller bruker andre objekter. Komposisjon er ofte et mer fleksibelt valg når det ikke er et ekte «er-en»-forhold.

### Kort 28
**Kategori:** Objektorientering · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en instans?  
**Svar:** En instans er et konkret objekt opprettet fra en klasse. «Instans av klassen Vare» betyr et bestemt Vare-objekt.

### Kort 29
**Kategori:** Objektorientering · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva viser et UML-klassediagram?  
**Svar:** Det viser klasser, sentrale attributter og metoder, samt relasjoner mellom klasser. Det brukes for å planlegge eller forklare strukturen i et objektorientert system.

### Kort 30
**Kategori:** Objektorientering · **Prioritet:** BØR KUNNE · **Type:** Muntlig svar  
**Spørsmål:** Når kan komposisjon være bedre enn arv?  
**Svar:** Når et objekt trenger å bruke andre objekter uten å være en spesialisert type av dem. Komposisjon kan gjøre løsningen mer fleksibel og redusere sterk kobling mellom klasser.

## C. Testing, feilsøking og kodekvalitet

### Kort 31
**Kategori:** Testing · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er et testtilfelle?  
**Svar:** Et testtilfelle beskriver en bestemt input eller situasjon, hva som skal skje, og hvilket resultat som forventes. Det gjør det mulig å kontrollere om programmet oppfører seg riktig.

### Kort 32
**Kategori:** Testing · **Prioritet:** MÅ KUNNE · **Type:** Bruk i praksis  
**Spørsmål:** Hvilke tre typer tilfeller bør du minst tenke på når du tester?  
**Svar:** Et normalt tilfelle, en grenseverdi og ugyldig eller uventet input. Eksempel for lagersalg: nok varer, akkurat siste vare, og forsøk på å selge flere enn lageret.

### Kort 33
**Kategori:** Testing · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en syntaksfeil?  
**Svar:** En feil der koden bryter med reglene i programmeringsspråket, for eksempel manglende parentes eller feil skrevet nøkkelord. Programmet kan ofte ikke oversettes eller starte før feilen er rettet.

### Kort 34
**Kategori:** Testing · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en kjøretidsfeil?  
**Svar:** En feil som oppstår mens programmet kjører, for eksempel ved deling på null, tilgang til en indeks som ikke finnes, eller forsøk på å bruke en verdi på feil måte.

### Kort 35
**Kategori:** Testing · **Prioritet:** MÅ KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en logisk feil?  
**Svar:** Koden kjører, men gjør noe annet enn det som var ment, slik at resultatet blir feil. Eksempel: programmet legger sammen pris og antall i stedet for å multiplisere dem.

### Kort 36
**Kategori:** Testing · **Prioritet:** MÅ KUNNE · **Type:** Sammenligning  
**Spørsmål:** Hva er forskjellen på testing og feilsøking?  
**Svar:** Testing undersøker om programmet gir forventet resultat. Feilsøking er prosessen med å finne årsaken til en feil og rette den. Testing kan avdekke problemer som feilsøking deretter undersøker.

### Kort 37
**Kategori:** Testing · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en grenseverdi?  
**Svar:** En verdi ved eller nær grensen for hva systemet tillater. Slike verdier er viktige å teste fordi feil ofte oppstår rundt min-/maksverdier, tomme lister, null og siste gyldige indeks.

### Kort 38
**Kategori:** Testing · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er debugging?  
**Svar:** Debugging er feilsøking: å undersøke programmets oppførsel, følge verdier og kontrollflyt, finne årsaken til feil og rette den systematisk.

### Kort 39
**Kategori:** Testing · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er gjenbrukbar kode?  
**Svar:** Kode som er utformet slik at den kan brukes flere steder eller i flere sammenhenger uten unødvendig kopiering. Funksjoner, metoder og moduler kan bidra til gjenbruk.

### Kort 40
**Kategori:** Testing · **Prioritet:** BØR KUNNE · **Type:** Muntlig svar  
**Spørsmål:** Hvordan ville du gått fram dersom programmet ga feil resultat?  
**Svar:** Jeg ville først gjenskapt feilen og funnet inputen som utløser den. Så ville jeg fulgt verdiene og kontrollflyten, avgrenset hvor feilen oppstår, gjort én rettelse om gangen og testet på nytt med både det opprinnelige tilfellet og andre relevante tilfeller.

## D. Data, formater og databaser

### Kort 41
**Kategori:** Data · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er et datasett?  
**Svar:** En organisert samling data som kan undersøkes eller analyseres. Det kan for eksempel være en tabell med salg, datoer, priser og produktkategorier.

### Kort 42
**Kategori:** Data · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er datakvalitet?  
**Svar:** Hvor godt dataene egner seg til formålet. Relevans, korrekthet, fullstendighet, konsistens og aktualitet er eksempler på kvalitetsaspekter.

### Kort 43
**Kategori:** Data · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er CSV?  
**Svar:** Et enkelt tekstformat for tabell-lignende data. Verdier skilles av et skilletegn, ofte komma eller semikolon, og linjer representerer gjerne poster eller rader.

### Kort 44
**Kategori:** Data · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er JSON?  
**Svar:** Et tekstformat for strukturerte data som organiseres med nøkler og verdier, objekter og lister. Det brukes ofte når programmer utveksler data via webtjenester.

### Kort 45
**Kategori:** Data · **Prioritet:** BØR KUNNE · **Type:** Sammenligning  
**Spørsmål:** Hva er en viktig forskjell mellom CSV og JSON?  
**Svar:** CSV passer godt til enkle tabellrader og kolonner. JSON kan uttrykke mer nøstet struktur med objekter, lister og navngitte felt. Valget avhenger av hvordan dataene er organisert og skal brukes.

### Kort 46
**Kategori:** Data · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en database?  
**Svar:** En strukturert samling data som lagres slik at de kan søkes, leses, endres og vedlikeholdes. En relasjonsdatabase organiserer ofte data i tabeller med relasjoner mellom dem.

### Kort 47
**Kategori:** Data · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er en primærnøkkel?  
**Svar:** Et felt eller en kombinasjon av felt som identifiserer hver rad i en tabell unikt. Den hindrer at to rader forveksles.

### Kort 48
**Kategori:** Data · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er SQL?  
**Svar:** Et språk som brukes til å hente, legge til, endre og i noen sammenhenger definere data i relasjonsdatabaser.

### Kort 49
**Kategori:** Data · **Prioritet:** BØR KUNNE · **Type:** Kodeforståelse  
**Spørsmål:** Hva brukes `SELECT` og `WHERE` til i SQL?  
**Svar:** `SELECT` angir hvilke kolonner eller uttrykk som skal hentes. `WHERE` filtrerer hvilke rader som skal tas med, basert på en betingelse.

### Kort 50
**Kategori:** Data · **Prioritet:** KJENNE IGJEN · **Type:** Begrep  
**Spørsmål:** Hva er et API?  
**Svar:** Et definert grensesnitt som gjør at programmer kan kommunisere med en annen tjeneste eller komponent. Et API beskriver hvordan man kan be om eller sende data/funksjoner; det er ikke i seg selv det samme som databasen.

### Kort 51
**Kategori:** Data · **Prioritet:** BØR KUNNE · **Type:** Muntlig svar  
**Spørsmål:** Hvorfor bør du undersøke et datasett før du analyserer det?  
**Svar:** Fordi datasettet kan inneholde manglende verdier, duplikater, feil formater, ekstreme verdier eller skjevheter. Dårlig datakvalitet kan gi misvisende analyser og konklusjoner.

## E. Informasjonssikkerhet og personvern

### Kort 52
**Kategori:** Sikkerhet og personvern · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva betyr konfidensialitet?  
**Svar:** At informasjon bare er tilgjengelig for personer eller systemer som har lov til å se den.

### Kort 53
**Kategori:** Sikkerhet og personvern · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva betyr integritet i informasjonssikkerhet?  
**Svar:** At informasjon er korrekt og ikke endres eller ødelegges på uautorisert eller uønsket måte.

### Kort 54
**Kategori:** Sikkerhet og personvern · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva betyr tilgjengelighet i informasjonssikkerhet?  
**Svar:** At informasjon og systemer er tilgjengelige for autoriserte brukere når de trenger dem.

### Kort 55
**Kategori:** Sikkerhet og personvern · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er autentisering?  
**Svar:** Å kontrollere eller bekrefte identiteten til en bruker eller et system, for eksempel med passord eller flerfaktorautentisering.

### Kort 56
**Kategori:** Sikkerhet og personvern · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er autorisering?  
**Svar:** Å bestemme hvilke ressurser eller handlinger en innlogget bruker har tillatelse til. Identitet og tillatelser er to forskjellige spørsmål.

### Kort 57
**Kategori:** Sikkerhet og personvern · **Prioritet:** BØR KUNNE · **Type:** Sammenligning  
**Spørsmål:** Hva er forskjellen på autentisering og autorisering?  
**Svar:** Autentisering svarer på «hvem er du?». Autorisering svarer på «hva har du lov til å gjøre?». En bruker kan være korrekt innlogget, men likevel ikke ha tilgang til alle data.

### Kort 58
**Kategori:** Sikkerhet og personvern · **Prioritet:** BØR KUNNE · **Type:** Sammenligning  
**Spørsmål:** Hva er forskjellen på kryptering og hashing?  
**Svar:** Kryptering beskytter data slik at de kan gjøres lesbare igjen med riktig nøkkel. Hashing lager en enveis representasjon/kontrollverdi som normalt ikke skal kunne reverseres. Passord bør lagres med en egnet, saltet passordhash-funksjon.

### Kort 59
**Kategori:** Sikkerhet og personvern · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er dataminimering?  
**Svar:** Å begrense innsamling og bruk av personopplysninger til det som er nødvendig for et tydelig formål. Ikke samle inn informasjon bare fordi det er mulig.

### Kort 60
**Kategori:** Sikkerhet og personvern · **Prioritet:** BØR KUNNE · **Type:** Sammenligning  
**Spørsmål:** Hva er forskjellen på personvern og informasjonssikkerhet?  
**Svar:** Personvern handler om vern av mennesker og ansvarlig behandling av personopplysninger. Informasjonssikkerhet handler om å beskytte informasjon og systemer, blant annet gjennom konfidensialitet, integritet og tilgjengelighet. God sikkerhet støtter personvernet, men de to begrepene er ikke identiske.

### Kort 61
**Kategori:** Sikkerhet og personvern · **Prioritet:** BØR KUNNE · **Type:** Bruk i praksis  
**Spørsmål:** Nevn tre tiltak for å beskytte brukerdata.  
**Svar:** Eksempler: samle inn minst mulig data, bruke tilgangskontroll, kryptere data ved behov, lagre passord med egnet hashing, oppdatere programvare, ta sikkerhetskopi og begrense hvor lenge data lagres.

## F. Etikk, brukervennlighet og systemutvikling

### Kort 62
**Kategori:** Etikk og design · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva betyr etisk vurdering av en IT-løsning?  
**Svar:** Å undersøke hvem løsningen påvirker, hvilke fordeler og skader den kan føre til, hvordan data brukes, om den behandler mennesker rettferdig, og hvem som har ansvar for konsekvensene.

### Kort 63
**Kategori:** Etikk og design · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er algoritmisk skjevhet?  
**Svar:** Når en algoritme eller modell systematisk gir skjeve eller urimelige resultater for enkelte grupper eller situasjoner. Det kan skyldes skjeve treningsdata, mål, regler eller brukskontekst.

### Kort 64
**Kategori:** Etikk og design · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er brukervennlighet?  
**Svar:** Hvor enkelt, effektivt og forståelig en bestemt brukergruppe kan bruke et system for å nå målene sine. Det avhenger av både brukerne, oppgaven og situasjonen.

### Kort 65
**Kategori:** Etikk og design · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er universell utforming?  
**Svar:** Å utforme produkter og tjenester slik at de så langt som mulig kan brukes av mennesker med ulike forutsetninger og funksjonsevner. Eksempler er god kontrast, tastaturnavigasjon, tekstalternativer og tydelige etiketter.

### Kort 66
**Kategori:** Etikk og design · **Prioritet:** BØR KUNNE · **Type:** Sammenligning  
**Spørsmål:** Er brukervennlighet og universell utforming det samme?  
**Svar:** Nei. De overlapper, men brukervennlighet handler om hvor godt en bestemt brukergruppe kan nå målene sine. Universell utforming handler om at løsningen skal kunne brukes av et bredt spekter av mennesker med ulike forutsetninger.

### Kort 67
**Kategori:** Systemutvikling · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva betyr iterativ utvikling?  
**Svar:** Å utvikle løsningen i gjentatte runder der man lager en versjon, tester eller får tilbakemelding og forbedrer den videre.

### Kort 68
**Kategori:** Systemutvikling · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er smidig utvikling?  
**Svar:** En tilnærming til utvikling der man jobber i korte iterasjoner, samarbeider tett, får tilbakemeldinger ofte og tilpasser løsningen underveis.

### Kort 69
**Kategori:** Systemutvikling · **Prioritet:** BØR KUNNE · **Type:** Begrep  
**Spørsmål:** Hva er versjonskontroll?  
**Svar:** Verktøy og arbeidsmåter som registrerer endringer i filer og kode over tid, slik at man kan samarbeide, se historikk og gå tilbake til tidligere versjoner.

### Kort 70
**Kategori:** Systemutvikling · **Prioritet:** MÅ KUNNE · **Type:** Muntlig svar  
**Spørsmål:** Hvordan begrunner du valg mellom to mulige løsninger?  
**Svar:** Knytt valget til krav og behov. Vurder for eksempel enkelhet, forståelighet, vedlikehold, sikkerhet, ytelse, kostnad og brukeropplevelse. Forklar både fordelen ved valget og en mulig ulempe.

---

# DEL 3 – KORTE AKTIVE GJENHENTINGSOPPGAVER

Disse skal vises som fritekst- eller muntlige oppgaver. Brukeren bør forsøke å svare før modellsvaret vises.

1. Forklar forskjellen på input, behandling og output med et eksempel fra en nettbutikk.
2. Du skal lagre et varenavn, en pris, et lagerantall og om varen er tilgjengelig. Hvilke datatyper passer, og hvorfor?
3. Beskriv med egne ord hvordan en if/else kan hindre salg av en vare som er utsolgt.
4. Du har 20 varer i en liste. Hvorfor er en løkke nyttig når du skal vise alle varene?
5. Forklar forskjellen på en for-løkke og en while-løkke, og gi et eksempel på hver.
6. Lag en muntlig forklaring på hva en funksjon gjør, og hvorfor det kan være bedre enn å kopiere samme kode flere steder.
7. Forklar parameter, argument og returverdi med én funksjon som beregner totalpris.
8. Forklar klasse og objekt med eksempelet `Vare` og en bestemt vare i butikken.
9. Hvilke attributter og metoder ville du gitt en klasse `Konto` eller `Vare`?
10. Forklar forskjellen på arv og komposisjon med eksempler.
11. Koden kjører, men totalprisen blir feil. Hvilken type feil kan dette være, og hvordan finner du den?
12. Hvilke tre typer testtilfeller vil du bruke for å teste en funksjon som registrerer salg?
13. Hva er forskjellen mellom å teste et program og å feilsøke det?
14. Når er CSV et praktisk format, og når kan JSON være mer egnet?
15. Hvorfor er en primærnøkkel nyttig i en database?
16. Forklar forskjellen på autentisering og autorisering med et eksempel fra en skoleportal.
17. Forklar konfidensialitet, integritet og tilgjengelighet med ett eksempel hver.
18. Hvorfor er hashing vanligvis brukt for passordlagring, mens kryptering brukes for data som må kunne leses igjen?
19. Nevn tre måter en nettside kan bli mer universelt utformet på.
20. En AI-løsning gir systematisk dårligere resultater for én gruppe. Hvilke etiske spørsmål bør undersøkes?
21. Hvorfor bør et system utvikles iterativt og testes med faktiske brukere?
22. Du må velge mellom en enkel løsning som er lett å vedlikeholde, og en mer avansert løsning som er raskere. Hvilke forhold vil du vurdere?

---

# DEL 4 – KODEKORT FOR Å FORUTSI RESULTAT

Appen må tilpasse syntaksen til språkvalget. Følgende er språkagnostiske oppgaver; kodevariantene er kun illustrerende pseudokode.

## Kodekort 1 – Tilordning
**Spørsmål:** Start med `antall = 3`. Deretter utføres `antall = antall + 2`. Hva er verdien av `antall` til slutt?  
**Svar:** 5. Høyresiden regnes ut først (3 + 2), og resultatet lagres i variabelen på venstre side.

## Kodekort 2 – Betingelse
**Spørsmål:** Hvis `lager = 0`, hva skjer når programmet tester `lager > 0`?  
**Svar:** Uttrykket er usant. Programmet går til grenen som håndterer at lageret ikke er større enn null.

## Kodekort 3 – Løkke
**Spørsmål:** En løkke går gjennom hvert element i en liste med fire elementer og øker en teller én gang per element. Hva blir sluttverdien dersom telleren starter på 0?  
**Svar:** 4, forutsatt at alle fire elementene behandles nøyaktig én gang.

## Kodekort 4 – Indeks
**Spørsmål:** En liste har tre elementer. Hvilke indekser er gyldige i et språk med nullbasert indeksering?  
**Svar:** 0, 1 og 2. Indeks 3 er utenfor listen.

## Kodekort 5 – Funksjon
**Spørsmål:** En funksjon mottar `pris = 50` og `antall = 3`, og returnerer produktet. Hva er returverdien?  
**Svar:** 150.

## Kodekort 6 – Logisk feil
**Spørsmål:** Et program beregner totalpris ved å gjøre `pris + antall`. Hva er sannsynlig feil dersom målet er totalpris for flere like varer?  
**Svar:** Programmet bruker addisjon i stedet for multiplikasjon. Riktig logikk er pris ganger antall, eventuelt med avgifter eller rabatter lagt til etter kravene.

## Kodekort 7 – Grenseverdi
**Spørsmål:** Et lager har 1 vare. Hvilke salgsmengder bør testes?  
**Svar:** Minst 1 (siste vare), 0 hvis null er mulig input, 2 (for stort salg), og eventuelt negativ mengde som ugyldig input.

## Kodekort 8 – Feiltyper
**Spørsmål:** Programmet forsøker å hente indeks 8 fra en liste med 3 elementer. Hvilken feiltype kan oppstå?  
**Svar:** En kjøretidsfeil, ofte en indeksfeil eller unntak, avhengig av programmeringsspråket.

---

# DEL 5 – MUNTLIGE MODELLSVAR SOM KAN ØVES

Disse er eksempler på presise, men enkle svar. Brukeren skal lære strukturen, ikke pugge ordrett.

**«Hva er en algoritme?»**  
«En algoritme er en trinnvis framgangsmåte for å løse et problem. Før jeg begynner å kode, kan jeg beskrive algoritmen med pseudokode. Da kan jeg kontrollere logikken før jeg tenker på nøyaktig syntaks.»

**«Hvorfor bruker du en funksjon?»**  
«Jeg bruker en funksjon for å samle en bestemt oppgave på ett sted. Da slipper jeg å gjenta samme kode, og jeg kan teste funksjonen separat. Den kan også gjøre hovedprogrammet lettere å lese.»

**«Hvorfor bruker du en klasse?»**  
«En klasse samler data og handlinger som hører sammen. I et lagersystem kan en Vare-klasse holde navn, pris og lagerantall, og metoder for å oppdatere lageret. Det gjør ansvaret tydeligere enn å ha alle verdiene spredt i programmet.»

**«Hvordan vet du at løsningen virker?»**  
«Jeg lager testtilfeller med forventede resultater. Jeg tester et vanlig tilfelle, grenseverdier og ugyldig input. Hvis resultatet ikke stemmer, feilsøker jeg ved å følge verdiene og kontrollflyten.»

**«Hvorfor valgte du denne løsningen?»**  
«Jeg valgte den fordi den løser kravene på en forståelig måte. En alternativ løsning kan være ___. Den kan være bedre når ___, men kan også ha ulempen ___.»

**«Hva er forskjellen på autentisering og autorisering?»**  
«Autentisering kontrollerer hvem brukeren er. Autorisering bestemmer hva brukeren har lov til å gjøre etter at identiteten er kontrollert.»

**«Hva er universell utforming?»**  
«Det handler om å utforme løsningen slik at flest mulig kan bruke den, også personer med ulike funksjonsevner. Eksempler er tastaturstøtte, god kontrast, tekstalternativer og tydelige etiketter.»

---

# DEL 6 – ANBEFALT FLASHCARD-PRIORITERING

**Bunke 1 – start med disse 25 kortene:** 1–18, 21–27, 31–36 og 70. Dersom brukeren har svært kort tid, prioriter kort 1–17, 21–27 og 31–36.

**Bunke 2 – faglig bredde:** 41–70, særlig sikkerhets- og etikkbegrepene.

**Bunke 3 – kodeforståelse:** Kodekort 1–8 og de aktive gjenhentingsoppgavene.

Et kort skal ikke regnes som mestret fordi brukeren har sett svaret. Det bør regnes som husket når brukeren først har forsøkt å hente fram svaret uten å se, og deretter vurdert at svaret var riktig.
