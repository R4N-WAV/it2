%%% f01 | eksempel | programmering | MÅ | p-ipo
%% q
Forklar forskjellen på **input, behandling og output** med et eksempel fra en nettbutikk.
%% k: input; behandling|behandl; output; pris|vare; antall|handlekurv
%% m
Input er dataene programmet får inn, behandling er det programmet gjør med dem, og output er resultatet. I en nettbutikk er input for eksempel varene kunden legger i handlekurven, med pris og antall. Behandlingen er å regne ut pris × antall for hver vare, summere og eventuelt trekke fra rabatt. Output er totalprisen som vises i kassen – og ordrebekreftelsen som sendes på e-post.

%%% f02 | valg | programmering | MÅ | p-variabler
%% q
Du skal lagre et **varenavn**, en **pris**, et **lagerantall** og om varen er **tilgjengelig**. Hvilke datatyper passer, og hvorfor?
%% k: string|tekst; double|desimal; int|heltall; boolean|boolsk; fordi|siden
%% m
Varenavnet er tekst, så `String`. Prisen kan ha øre, så et desimaltall som `double`. Lagerantallet er alltid et helt antall, så `int`. Om varen er tilgjengelig er et ja/nei-spørsmål, så `boolean`. Riktig datatype gjør at bare meningsfulle operasjoner er mulige – jeg kan regne med pris og antall, men ikke med navnet.

%%% f03 | forklar | programmering | MÅ | p-betingelser
%% q
Beskriv med egne ord hvordan en **if/else** kan hindre salg av en vare som er utsolgt.
%% k: if|hvis; betingelse; lager; else|ellers; melding|utsolgt
%% m
Før salget sjekker programmet en betingelse: er lagerantallet større enn null (og minst like stort som antallet kunden vil kjøpe)? Hvis betingelsen er sann, kjøres koden som registrerer salget og trekker fra lageret. Hvis den er usann, kjøres else-grenen i stedet, som viser meldingen «utsolgt» og lar lageret være som det er. Slik kan lageret aldri bli negativt.

%%% f04 | forklar | programmering | MÅ | p-lokker
%% q
Du har 20 varer i en liste. Hvorfor er en **løkke** nyttig når du skal vise alle varene?
%% k: løkke|for; gjenta; hver|alle; liste; kopier|samme kode
%% m
En løkke gjentar samme kode for hvert element i listen. I stedet for å skrive 20 utskriftslinjer, skriver jeg én linje inni en for-løkke som går gjennom alle varene. Koden blir kortere, lettere å lese, og den virker uansett hvor mange varer det er – også om listen får 200 varer senere.

%%% f05 | sammenlign | programmering | MÅ | p-lokker
%% q
Forklar forskjellen på en **for-løkke** og en **while-løkke**, og gi et eksempel på hver.
%% k: for; while; antall|kjent; betingelse|så lenge; eksempel
%% m
En for-løkke brukes når antallet gjentakelser er kjent, eller når jeg går gjennom alle elementene i en samling – for eksempel for å summere prisene i en handlekurv. En while-løkke gjentar så lenge en betingelse er sann, og brukes når jeg ikke vet antallet på forhånd – for eksempel å spørre brukeren om PIN-kode til den er riktig. I en while-løkke må noe i løkken gjøre betingelsen usann, ellers blir det en uendelig løkke.

%%% f06 | forklar | programmering | MÅ | p-funksjoner
%% q
Lag en muntlig forklaring på hva en **funksjon** gjør, og hvorfor det kan være bedre enn å kopiere samme kode flere steder.
%% k: navngitt|navn; oppgave; parameter|input; return|returverdi; gjenbruk|kopier; test
%% m
En funksjon er en navngitt kodeblokk som gjør én avgrenset oppgave. Den kan ta imot verdier gjennom parametere og gi et resultat tilbake med return. Det er bedre enn å kopiere kode fordi koden da står ett sted: retter jeg en feil, er den rettet overalt. Funksjonen kan også testes alene, og hovedprogrammet blir lettere å lese fordi det består av kall med beskrivende navn.

%%% f07 | eksempel | programmering | MÅ | p-funksjoner
%% q
Forklar **parameter, argument og returverdi** med én funksjon som beregner totalpris.
%% k: parameter; argument; return|returverdi; pris; antall
%% m
I `double beregnTotal(double pris, int antall) { return pris * antall; }` er `pris` og `antall` parametere – plassholdere i definisjonen. Når jeg kaller `beregnTotal(50, 3)`, er 50 og 3 argumentene – de faktiske verdiene. Funksjonen returnerer 150.0, og returverdien kan lagres i en variabel og brukes videre, for eksempel til å legge på moms.

%%% f08 | eksempel | oop | MÅ | o-klasse
%% q
Forklar **klasse og objekt** med eksempelet `Vare` og en bestemt vare i butikken.
%% k: klasse; objekt|instans; mal|oppskrift; attributt|navn|pris; new|konkret
%% m
Klassen `Vare` er malen: den beskriver at alle varer har navn, pris og lagerantall, og at de kan selges og fylles på. Et objekt er en konkret instans laget fra klassen, for eksempel «Melk, 24,90 kr, 12 på lager». Brød er et annet objekt av samme klasse, med egne verdier. Når jeg selger melk, endres bare melk-objektets lager.

%%% f09 | valg | oop | MÅ | o-attributt
%% q
Hvilke **attributter og metoder** ville du gitt en klasse `Konto` eller `Vare`? Begrunn kort.
%% k: attributt; metode; saldo|lager|pris; private; sjekk|kontroll|gyldig
%% m
En `Konto` kan ha attributtene kontonummer, eier og saldo, alle private. Metodene kan være `settInn(belop)`, `taUt(belop)` og `getSaldo()`. `taUt` sjekker at beløpet er positivt og ikke større enn saldo, slik at saldoen aldri blir ugyldig. Attributtene er det kontoen vet; metodene er det den kan gjøre.

%%% f10 | sammenlign | oop | MÅ | o-arv
%% q
Forklar forskjellen på **arv og komposisjon** med eksempler.
%% k: arv; komposisjon; er en|er-en; har en|har-en; fleksib|kobling
%% m
Arv brukes når det er et «er-en»-forhold: en Matvare er et Produkt og arver navn og pris, men legger til holdbarhetsdato. Komposisjon brukes når det er et «har-en»-forhold: en Ordre har en Kunde og en liste med ordrelinjer. Komposisjon er ofte mer fleksibelt, fordi delene kan byttes ut og testes hver for seg, mens arv gir sterk kobling mellom superklasse og subklasser.

%%% f11 | forklar | testing | MÅ | k-feilsok
%% q
Koden kjører, men totalprisen blir feil. **Hvilken type feil** kan dette være, og hvordan finner du den?
%% k: logisk; gjenskap; verdi|utskrift|println; forventet; test
%% m
Det er en logisk feil, fordi programmet kjører uten feilmelding, men gir feil resultat. Jeg gjenskaper feilen med en input der jeg vet svaret, for eksempel pris 50 og antall 3 som skal gi 150. Så følger jeg verdiene med utskrifter eller en debugger for å se hvor resultatet avviker – kanskje brukes `+` i stedet for `*`, eller summen nullstilles i løkken. Jeg retter én ting og tester på nytt med flere tilfeller.

%%% f12 | valg | testing | MÅ | k-testing
%% q
Hvilke **tre typer testtilfeller** vil du bruke for å teste en funksjon som registrerer salg? Gi konkrete verdier.
%% k: normal; grense; ugyldig; forventet; lager
%% m
Et normaltilfelle: lager 10, selg 2 → salget godkjennes og lageret blir 8. En grenseverdi: lager 1, selg 1 → godkjent, lageret blir 0; og lager 1, selg 2 → avvist. Ugyldig input: selg 0 eller −3 → avvist, lageret uendret. For hvert tilfelle skriver jeg forventet resultat før jeg kjører, og sammenligner med faktisk resultat.

%%% f13 | sammenlign | testing | MÅ | k-testing
%% q
Hva er forskjellen mellom å **teste** et program og å **feilsøke** det?
%% k: teste|testing; feilsøk|debug; forventet; årsak|hvorfor; rette|retter
%% m
Testing betyr å kjøre programmet med bestemte input og sjekke om resultatet blir som forventet. Testing kan vise at noe er galt. Feilsøking er det som skjer etterpå: å finne årsaken til feilen og rette den, for eksempel ved å følge verdier og kontrollflyt. Etter feilsøking tester man igjen for å bekrefte at feilen er borte og at ingenting annet er ødelagt.

%%% f14 | valg | data | BØR | d-formater
%% q
Når er **CSV** et praktisk format, og når kan **JSON** være mer egnet?
%% k: csv; json; tabell|flat; nøst|struktur; api|web
%% m
CSV er praktisk for enkle, flate tabeller der hver rad har de samme kolonnene, for eksempel en prisliste eller eksport til regneark. JSON er bedre når dataene er nøstet – for eksempel en ordre med kunde og flere ordrelinjer – og når data skal utveksles mellom programmer via et web-API, fordi feltene har navn og strukturen kan uttrykkes.

%%% f15 | forklar | data | BØR | d-database
%% q
Hvorfor er en **primærnøkkel** nyttig i en database?
%% k: unik|unikt; rad; identifi; fremmednøkkel|relasjon|koble; navn
%% m
En primærnøkkel identifiserer hver rad unikt, slik at to rader aldri kan forveksles – selv om to kunder har samme navn. Den brukes også til å koble tabeller sammen: en ordre kan ha en fremmednøkkel som peker til kundens primærnøkkel. Derfor velger man ofte et løpenummer som id i stedet for navn eller e-post, som kan være like eller endres.

%%% f16 | eksempel | sikkerhet | BØR | s-autent
%% q
Forklar forskjellen på **autentisering og autorisering** med et eksempel fra en skoleportal.
%% k: autentiser; autoriser; hvem; lov|tilgang|rettighet; lærer|elev
%% m
Autentisering er å bekrefte hvem brukeren er, for eksempel med Feide-innlogging med passord og engangskode. Autorisering er å bestemme hva brukeren har lov til etterpå. I skoleportalen er både elever og lærere autentisert, men bare læreren er autorisert til å registrere karakterer, mens eleven bare kan se sine egne.

%%% f17 | eksempel | sikkerhet | BØR | s-cia
%% q
Forklar **konfidensialitet, integritet og tilgjengelighet** med ett eksempel hver.
%% k: konfidensial; integritet; tilgjengelig; uvedkommende|tilgang; endre|endret
%% m
Konfidensialitet: bare de som har lov, får se informasjonen – for eksempel at bare eleven og læreren ser karakterene. Integritet: informasjonen er korrekt og endres ikke uten lov – en elev skal ikke kunne endre sin egen karakter. Tilgjengelighet: systemet virker når det trengs – skoleportalen må være oppe når karakterene publiseres, og data må kunne gjenopprettes fra backup.

%%% f18 | forklar | sikkerhet | BØR | s-krypt
%% q
Hvorfor brukes vanligvis **hashing** for passordlagring, mens **kryptering** brukes for data som må kunne leses igjen?
%% k: enveis; nøkkel; dekrypt|reverser; salt; lekker|lekk
%% m
Systemet trenger aldri å lese passordet – bare sjekke om det som tastes inn er riktig. Derfor lagres en saltet hash fra en egnet passordhash-funksjon, og ved innlogging sammenlignes hashene. Hashing er enveis, så en lekket database avslører ikke passordene. Kryptering kan dekrypteres med nøkkelen, og brukes derfor for data som faktisk må kunne leses igjen, som meldinger eller dokumenter.

%%% f19 | valg | etikk | BØR | s-uu
%% q
Nevn **tre måter** en nettside kan bli mer universelt utformet på, og forklar hvem det hjelper.
%% k: kontrast; tastatur; alt-tekst|tekstalternativ; etikett; skjermleser|syn
%% m
God kontrast hjelper personer med nedsatt syn og alle som bruker mobilen i sollys. Full tastaturnavigasjon hjelper dem som ikke kan bruke mus. Alt-tekst på bilder gjør at skjermlesere kan lese opp hva bildet viser for blinde og svaksynte. Tydelige etiketter på skjemafelt hjelper både skjermleserbrukere og alle som skal forstå skjemaet raskt.

%%% f20 | forklar | etikk | BØR | s-etikk
%% q
En AI-løsning gir systematisk dårligere resultater for én gruppe. Hvilke **etiske spørsmål** bør undersøkes?
%% k: data|treningsdata; skjev; rettferdig; ansvar; forklar; tiltak|menneske
%% m
Jeg ville undersøkt hvilke data modellen er trent på, og om gruppen er underrepresentert eller dataene gjenspeiler gamle skjevheter. Jeg ville sett på hvilket mål modellen optimaliserer for, og om variablene indirekte forskjellsbehandler. Så: hvor alvorlig rammes gruppen, kan beslutningene forklares og overprøves av et menneske, og hvem har ansvaret? Tiltak kan være bedre data, testing av resultater per gruppe og menneskelig kontroll.

%%% f21 | forklar | systemutvikling | BØR | k-systemutvikling
%% q
Hvorfor bør et system utvikles **iterativt** og testes med **faktiske brukere**?
%% k: iterasjon|runder|iterativ; tilbakemelding; bruker; tidlig; billig|dyrt
%% m
Når man utvikler i korte runder og tester hver versjon med ekte brukere, oppdager man misforståelser og problemer tidlig – mens de er billige å rette. Brukere bruker ofte løsningen annerledes enn utviklerne tror, så tilbakemeldinger fra dem gjør løsningen mer brukervennlig. Alternativet, å lage alt ferdig før noen tester, gir risiko for et system som ikke løser behovet.

%%% f22 | valg | systemutvikling | MÅ | k-avveining
%% q
Du må velge mellom en **enkel løsning som er lett å vedlikeholde** og en **mer avansert løsning som er raskere**. Hvilke forhold vil du vurdere?
%% k: krav; vedlikehold; ytelse|rask; ulempe; data|brukere
%% m
Jeg ville tatt utgangspunkt i kravene: er hastigheten faktisk et problem med den datamengden og det antallet brukere vi har? Hvis den enkle løsningen er rask nok, velger jeg den fordi den er lettere å forstå, teste og endre. Den avanserte kan være riktig hvis datamengden er stor eller vil vokse mye. Jeg ville nevnt ulempen ved valget mitt og hva som skal til for å bytte senere.

%%% f23 | kode | programmering | MÅ | p-kodeforstaelse
%% q
Forklar linje for linje hva koden gjør, og hva som skrives ut:

```java
double[] priser = {20.0, 35.5, 10.0};
double sum = 0;
int dyre = 0;
for (double p : priser) {
    sum += p;
    if (p > 15) dyre++;
}
System.out.println(sum + " " + dyre);
```
%% k: array|liste; sum; løkke|for; teller|telle; 65.5; 2
%% m
Først lages en array med tre priser. `sum` er en akkumulator som starter på 0, og `dyre` er en teller. For-each-løkken går gjennom hver pris: prisen legges til summen, og hvis prisen er over 15, økes telleren. 20 og 35,5 er over 15, 10 er ikke. Til slutt skrives `65.5 2` ut.

%%% f24 | kode | oop | MÅ | o-innkapsling
%% q
Forklar hva metoden gjør, og hvorfor den er et eksempel på **innkapsling**:

```java
public boolean selg(int antall) {
    if (antall <= 0 || antall > lager) {
        return false;
    }
    lager -= antall;
    return true;
}
```
%% k: private; ugyldig|gyldig; lager; return|false; innkapsl
%% m
Metoden prøver å selge et antall varer. Først sjekker den om antallet er ugyldig – null, negativt eller større enn lageret. I så fall returnerer den false og endrer ingenting. Ellers trekkes antallet fra lageret og den returnerer true. Det er innkapsling fordi lageret er et privat attributt som bare kan endres gjennom denne metoden, som passer på at lageret aldri blir negativt.

%%% f25 | kode | testing | MÅ | k-feilsok
%% q
Forklar hva som er galt, hvilke feiltyper det er, og hvordan du retter det:

```java
int[] lager = {5, 0, 8};
int sum = 0;
for (int i = 0; i <= lager.length; i++) {
    sum = lager[i];
}
```
%% k: kjøretid; logisk; <=|mindre enn; +=|legge til; indeks
%% m
To feil. `i <= lager.length` gjør at løkken prøver indeks 3, som ikke finnes – det gir en kjøretidsfeil (indeksfeil). Det skal være `i < lager.length`. I tillegg overskriver `sum = lager[i]` summen hver runde – en logisk feil. Det skal være `sum += lager[i]`. Etter rettelsen blir summen 13.

%%% f26 | valg | data | BØR | d-database
%% q
En butikk lagrer lageret i en **CSV-fil**. Nå skal tre avdelinger oppdatere lageret samtidig. Hva ville du valgt – og hvorfor?
%% k: database; samtidig; tilgang; relasjon|tabell; ulempe|kompleks
%% m
Jeg ville gått over til en database. En database håndterer at flere brukere oppdaterer samtidig uten at endringer overskriver hverandre, den har tilgangskontroll og regler for gyldige data, og den kan koble tabeller som Vare og Avdeling. Ulempen er at den er mer kompleks å sette opp og drifte enn en fil, men med flere samtidige brukere veier fordelene tyngst.
