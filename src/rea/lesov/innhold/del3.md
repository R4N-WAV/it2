%%% k-algoritmer | Algoritmer, pseudokode og strukturert problemløsing | MÅ | systemutvikling
%% kobling: p-problem, p-lokker, k-testing
%% hva
En **algoritme** er oppskriften på hvordan et problem løses. **Pseudokode** og **flytskjema** er måter å skrive ned oppskriften på før den programmeres. Å kunne planlegge slik er en sentral del av IT2.
%% forklaring
En **algoritme** er en avgrenset og systematisk framgangsmåte – en endelig rekke presise steg – som løser et problem. Den har gjerne input, gir output, og hvert steg er entydig. Algoritmer finnes overalt: sortering av varer etter pris, søk etter en bruker, beregning av rute i et kart.

Et **program** er en *implementasjon* av en algoritme i et bestemt programmeringsspråk. Algoritmen er ideen; programmet gjør ideen kjørbar. Samme algoritme kan implementeres i Java, Python eller JavaScript.

Alle algoritmer bygges av tre grunnleggende **kontrollstrukturer**:

1. **Sekvens**: steg som utføres i rekkefølge.
2. **Valg** (seleksjon): `HVIS … ELLERS` – programmet velger vei.
3. **Gjentakelse** (iterasjon): `FOR hver …` / `SÅ LENGE …` – steg gjentas.

**Pseudokode** beskriver algoritmen med strukturert, språknært tekst uten å følge reglene i et bestemt programmeringsspråk. Den skal være presis nok til at hvem som helst kan oversette den til kode. Fordelen er at du kan tenke på *logikken* uten å bekymre deg for semikolon og parenteser. Pseudokode er ikke kjørbar.

Et **flytskjema** viser det samme grafisk: ovaler for start/slutt, rektangler for handlinger, ruter (diamanter) for valg, og piler for rekkefølgen.

Noen algoritmer går igjen og er lure å kunne forklare:

- **Lineært søk**: gå gjennom elementene ett for ett til du finner det du leter etter. Enkelt, men tregt for store mengder.
- **Finn største/minste**: anta at første er best, sammenlign med resten.
- **Summering/gjennomsnitt**: akkumuler, og del på antallet.
- **Sortering**: ordne elementer etter en regel. I praksis bruker man ferdige sorteringsmetoder (`Collections.sort`), men du bør forstå ideen.

Algoritmer kan være mer eller mindre **effektive**. Et lineært søk i en million elementer kan ta en million steg; et binærsøk i en *sortert* liste tar rundt 20. På IT2-nivå er det nok å forstå at valg av algoritme påvirker hvor raskt programmet blir når datamengden vokser.

**Strukturert problemløsing** betyr å jobbe i faste steg: forstå problemet → bryt det ned → skriv algoritmen i pseudokode → implementer → test → forbedre.
%% definisjon
En algoritme er en endelig, presis og trinnvis framgangsmåte for å løse et problem. Pseudokode er en strukturert, språknøytral beskrivelse av algoritmen som ikke følger syntaksen til et bestemt programmeringsspråk.
%% eksempel
**Lineært søk etter en vare:** For hver vare i lageret: hvis varenavnet er lik søkeordet, returner varen. Hvis løkken blir ferdig uten treff, returner «ikke funnet». Samme algoritme brukes når en nettside søker etter brukernavn i en liten liste.
%% kode
Pseudokode (ikke kjørbar):

```text
FUNKSJON finnVare(varer, navn)
    FOR hver vare i varer
        HVIS vare.navn = navn
            RETURNER vare
    SLUTT FOR
    RETURNER ingen
SLUTT
```

Samme algoritme i Java:

```java
static Vare finnVare(ArrayList<Vare> varer, String navn) {
    for (Vare v : varer) {
        if (v.getNavn().equals(navn)) {
            return v;
        }
    }
    return null;   // ikke funnet
}
```
%% misforstaelser
- En algoritme er ikke det samme som et program: algoritmen er framgangsmåten, programmet er implementasjonen.
- Pseudokode har ingen fasit-syntaks, men den må være presis og entydig.
- «Ikke funnet»-tilfellet glemmes ofte i søk.
%% sensor
- Hva er en algoritme? Gi et eksempel.
- Hvorfor skrev du pseudokode før du kodet?
- Hva er forskjellen på en algoritme og et program?
- Kunne algoritmen din vært mer effektiv?
%% sjekk
- Hva er de tre kontrollstrukturene alle algoritmer bygges av? :: Sekvens, valg (if/else) og gjentakelse (løkker).
- Hvorfor er pseudokode nyttig? :: Du kan planlegge og kontrollere logikken uten å tenke på syntaks, og den kan oversettes til hvilket som helst språk.
- Hva må et søk alltid håndtere i tillegg til «funnet»? :: Tilfellet der elementet ikke finnes (f.eks. returnere null/ingen eller en melding).

%%% k-gjenbruk | Gjenbrukbar, modulær og lesbar kode | BØR | systemutvikling
%% kobling: p-funksjoner, o-innkapsling, k-testing
%% hva
Kode leses mange flere ganger enn den skrives – av deg selv, av andre og av sensor. **Gjenbrukbar, modulær og lesbar** kode er lettere å forstå, teste, rette og videreutvikle.
%% forklaring
**Gjenbrukbar kode** kan brukes flere steder uten å kopieres. Det oppnås først og fremst med funksjoner/metoder og klasser. Hvis du oppdager at du har kopiert de samme fem linjene tre steder, bør de bli én metode. Prinsippet kalles **DRY** – *Don't Repeat Yourself*. Kopiert kode er farlig: finner du en feil, må du huske å rette den alle steder.

**Modulær kode** er delt opp i avgrensede deler (moduler) med hvert sitt ansvar: én klasse for varer, én for lageret, én for brukergrensesnittet, én for lagring til fil. Modulene samarbeider gjennom tydelige grensesnitt (metoder). Fordelene:

- Hver del kan forstås, testes og endres for seg.
- Flere personer kan jobbe parallelt.
- En del kan byttes ut (for eksempel lagring i fil → database) uten at resten må skrives om.

En nyttig tommelfingerregel er **ett ansvar per metode og klasse**. En metode som både leser input, regner ut, lagrer i fil og skriver ut, gjør for mye. Del den opp.

**Lesbar kode** gjør det lett å se hva koden gjør:

- **Beskrivende navn**: `totalPris`, `finnVare`, `erGyldig` – ikke `x`, `f2`, `temp`.
- **Konsistent stil**: samme innrykk og navnekonvensjon (i Java *camelCase* for variabler og metoder, *PascalCase* for klasser).
- **Korte metoder** med tydelig formål.
- **Konstanter** i stedet for «magiske tall»: `MOMS` i stedet for `0.25` spredt rundt.
- **Kommentarer** som forklarer *hvorfor*, ikke *hva* – godt navngitt kode forklarer selv hva den gjør.

Kodekvalitet handler også om **vedlikehold**: de fleste systemer endres i mange år etter at de er laget. Lesbar, modulær kode gjør endringer billigere og tryggere.

På eksamen kan du vise kvalitet ved å forklare *hvorfor* du delte opp koden slik du gjorde, og ved å peke på hva som kunne vært forbedret i din egen løsning.
%% definisjon
Gjenbrukbar kode kan brukes i flere sammenhenger uten kopiering. Modulær kode er delt i avgrensede deler med tydelig ansvar. Lesbar kode har beskrivende navn, ryddig struktur og er lett å forstå for andre.
%% eksempel
En nettbutikk har kode for å regne ut pris med moms både i handlekurven, på kvitteringen og i ordrebekreftelsen. I stedet for å kopiere formelen tre steder, lages én metode `prisMedMoms(pris)`. Når momssatsen endres, endres én konstant – og alle tre stedene blir riktige.
%% kode
Før (kopiert, uleselig):

```java
double a = p1 * q1 * 1.25;
double b = p2 * q2 * 1.25;
```

Etter (gjenbrukbar og lesbar):

```java
static final double MOMS = 0.25;

static double linjeTotal(double pris, int antall) {
    return pris * antall * (1 + MOMS);
}

double totalMelk = linjeTotal(24.90, 2);
double totalBrod = linjeTotal(39.00, 1);
```
%% misforstaelser
- Flere kommentarer gir ikke automatisk bedre kode – gode navn er viktigere.
- Modulær betyr ikke «flest mulig filer», men tydelig ansvarsdeling.
- Kort kode er ikke alltid lesbar kode.
%% sensor
- Hvordan har du gjort koden din gjenbrukbar?
- Hva ville du forbedret i koden din hvis du hadde mer tid?
- Hvorfor er det et problem å kopiere kode?
%% sjekk
- Hva betyr DRY, og hvorfor er det viktig? :: Don't Repeat Yourself – unngå kopiert kode. Ellers må feil rettes mange steder, og koden blir vanskeligere å vedlikeholde.
- Gi to eksempler på ting som gjør kode lesbar. :: Beskrivende variabel- og metodenavn, korte metoder med ett ansvar, konstanter i stedet for magiske tall, konsistent innrykk.
- Hva er en fordel med modulær kode? :: Hver del kan forstås, testes og endres for seg, og deler kan byttes ut uten å skrive om resten.

%%% k-testing | Testing: testtilfeller, forventet resultat, normaltilfeller, grenseverdier og ugyldig input | MÅ | testing
%% kobling: k-feilsok, k-validering, p-funksjoner
%% hva
Hvordan vet du at programmet virker? Du **tester** det – systematisk. Testing betyr å kjøre programmet med bestemte input og sjekke om resultatet blir det du forventet. På eksamen er «hvordan vet du at løsningen virker?» et av de vanligste spørsmålene.
%% forklaring
**Testing** er å undersøke om programmet oppfører seg som forventet. Kjernen er **testtilfellet**: en beskrivelse av en situasjon (input/handling) og det **forventede resultatet**. Etter kjøring sammenligner du **faktisk resultat** med forventet. Er de like, består testen; er de ulike, har du funnet en feil.

Et testtilfelle bør skrives *før* du ser på resultatet – ellers er det fristende å «forvente» det programmet tilfeldigvis gjorde.

Velg testtilfeller fra minst tre kategorier:

1. **Normaltilfelle**: vanlig, gyldig bruk. Selg 2 av 10 varer → lager blir 8.
2. **Grenseverdier**: verdier akkurat på eller rett ved grensen for hva som er lov. Selg nøyaktig siste vare (1 av 1) → lager 0. Tom liste. Indeks 0 og siste indeks. Feil oppstår svært ofte nettopp ved grensene, fordi det er lett å skrive `>` i stedet for `>=`.
3. **Ugyldig input**: verdier som ikke er lov. Selg 0, selg −3, selg 11 av 10, skriv bokstaver i et tallfelt. Programmet skal håndtere dette kontrollert – ikke krasje og ikke gi feil lagerstatus.

En **testtabell** er en ryddig måte å planlegge og dokumentere på:

| Test | Input | Forventet | Faktisk | OK? |
|---|---|---|---|---|
| Normalt salg | lager 10, selg 2 | true, lager 8 | | |
| Siste vare | lager 1, selg 1 | true, lager 0 | | |
| For mange | lager 1, selg 2 | false, lager 1 | | |
| Negativt | lager 5, selg −1 | false, lager 5 | | |

Testing kan gjøres **manuelt** (du kjører og sjekker) eller **automatisert** (testkode sjekker resultatet hver gang, for eksempel med JUnit i Java). Automatiske tester gjør det trygt å endre koden senere: du ser med en gang om noe er ødelagt. Når du tester en enkelt metode for seg, kalles det **enhetstesting**. **Brukertesting** er noe annet: ekte brukere prøver løsningen, og du observerer om den er forståelig og nyttig.

Viktig poeng: testing kan vise at feil *finnes*, men aldri bevise at det *ikke* finnes feil. Derfor velger vi testtilfeller smart, så de dekker flest mulig typer situasjoner.

Testing er ikke det samme som feilsøking: testing *oppdager* at noe er galt, feilsøking *finner årsaken* og retter den.
%% definisjon
Testing er å kontrollere om et program gir forventet resultat. Et testtilfelle beskriver input/situasjon og forventet resultat. Gode tester dekker normaltilfeller, grenseverdier og ugyldig input.
%% eksempel
En nettside skal godta passord på minst 8 tegn. Testtilfeller: «hemmelig123» (normalt, godkjent), nøyaktig 8 tegn (grense, godkjent), 7 tegn (grense, avvist), tomt felt (ugyldig, avvist med melding).
%% kode
Enkle tester i Java uten rammeverk:

```java
static boolean selg(int[] lager, int antall) {   // lager[0] holder lagerantallet
    if (antall <= 0 || antall > lager[0]) return false;
    lager[0] -= antall;
    return true;
}

public static void main(String[] args) {
    int[] l = {1};
    System.out.println(selg(l, 1) + " " + l[0]);  // forventet: true 0  (grense)
    System.out.println(selg(l, 1) + " " + l[0]);  // forventet: false 0 (tomt lager)
    System.out.println(selg(l, -2) + " " + l[0]); // forventet: false 0 (ugyldig)
}
```
%% misforstaelser
- «Programmet virket da jeg prøvde én gang» er ikke testing. Du må teste flere typer tilfeller.
- Forventet resultat må bestemmes *før* testen kjøres.
- Testing beviser ikke at programmet er feilfritt.
- Testing og feilsøking er ikke det samme.
%% sensor
- Hvordan vet du at løsningen din virker?
- Hvilke testtilfeller ville du laget for denne metoden?
- Hva er en grenseverdi, og hvorfor er den viktig å teste?
- Hva er forskjellen på testing og feilsøking?
%% sjekk
- Hvilke tre typer testtilfeller bør du minst ha? :: Normaltilfelle, grenseverdi og ugyldig/uventet input.
- Et lager har 1 vare. Hvilke salgsmengder bør testes? :: 1 (siste vare), 2 (for mange), 0 og et negativt tall (ugyldig input).
- Hva er de fire kolonnene i en god testtabell (utenom navn)? :: Input, forventet resultat, faktisk resultat og om testen bestod.

%%% k-feilsok | Feilsøking: syntaksfeil, kjøretidsfeil og logiske feil | MÅ | testing
%% kobling: k-testing, p-kodeforstaelse, k-validering
%% hva
Alle programmerere lager feil. Det som skiller en god programmerer, er evnen til å **finne og rette** dem systematisk. Første steg er å vite hvilken **type** feil du har.
%% forklaring
Det finnes tre hovedtyper feil:

**1. Syntaksfeil** – koden bryter reglene i programmeringsspråket. Eksempler: manglende semikolon, parentes som ikke lukkes, feilstavet nøkkelord (`pubic` i stedet for `public`), bruk av en variabel som ikke er deklarert. I Java oppdages syntaksfeil av **kompilatoren** før programmet kan kjøre, og feilmeldingen peker som regel på linjen. Syntaksfeil er de enkleste å rette.

**2. Kjøretidsfeil** (*runtime error*) – koden er gyldig og starter, men noe går galt *mens den kjører*, og programmet krasjer eller kaster et **unntak** (*exception*). Eksempler: indeks utenfor listen (`ArrayIndexOutOfBoundsException`), heltallsdivisjon med null (`ArithmeticException`), konvertering av ugyldig tekst til tall (`NumberFormatException`), bruk av et objekt som er `null` (`NullPointerException`). Slike feil avhenger ofte av input – programmet kan virke i mange tilfeller og krasje i ett.

**3. Logisk feil** – programmet kjører uten feilmelding, men **gir feil resultat**. Eksempler: `pris + antall` i stedet for `pris * antall`, `>` i stedet for `>=`, summen nullstilles inni løkken, feil rekkefølge i en `else if`-kjede. Logiske feil er vanskeligst, fordi datamaskinen ikke sier fra. Du oppdager dem bare ved å **teste** og sammenligne med forventet resultat.

**Systematisk feilsøking** (*debugging*):

1. **Gjenskap feilen**: finn input som utløser den, hver gang.
2. **Les feilmeldingen**: den sier ofte typen feil og linjenummeret.
3. **Finn hvor den oppstår**: følg kontrollflyten. Hvor slutter det å stemme?
4. **Undersøk verdiene**: bruk midlertidige utskrifter (`System.out.println("sum=" + sum)`) eller en *debugger* med stoppunkter (*breakpoints*) for å se variabelverdiene.
5. **Isoler problemet**: lag det minste eksempelet som fortsatt feiler.
6. **Gjør én endring om gangen** og test på nytt.
7. **Test også andre tilfeller**, så du vet at rettingen ikke ødela noe annet.

> HUSK: Gjett ikke tilfeldig og endre mange ting samtidig. Da vet du ikke hvilken endring som virket – eller hva du ødela.
%% definisjon
Syntaksfeil bryter språkets regler og hindrer kompilering/kjøring. Kjøretidsfeil oppstår mens programmet kjører og får det til å krasje eller kaste unntak. Logiske feil gir feil resultat uten feilmelding. Feilsøking er den systematiske prosessen med å finne årsaken og rette feilen.
%% eksempel
En kassaapp viser 53 kr for 3 varer à 50 kr. Ingen feilmelding – altså en **logisk feil**. Du gjenskaper med pris 50 og antall 3, skriver ut mellomverdier, og ser at koden gjør `pris + antall`. Du endrer til `pris * antall`, tester igjen (150 kr), og sjekker også 0 varer og 1 vare.
%% kode
```java
int[] lager = {5, 0, 8};
int sum = 0;
for (int i = 0; i <= lager.length; i++) {   // FEIL: <= gir indeks 3 -> kjøretidsfeil
    sum = lager[i];                          // FEIL: = i stedet for += -> logisk feil
}
System.out.println(sum)                      // FEIL: mangler semikolon -> syntaksfeil

// Rettet:
// for (int i = 0; i < lager.length; i++) { sum += lager[i]; }
// System.out.println(sum);   // 13
```
%% misforstaelser
- At programmet kjører uten feilmelding betyr ikke at det er riktig (logiske feil).
- Kjøretidsfeil og syntaksfeil er ikke det samme: syntaksfeil stopper programmet før det starter.
- Feilsøking er ikke å endre ting tilfeldig til det virker.
%% sensor
- Hvilken type feil er dette, og hvordan ville du funnet den?
- Hvordan ville du gått fram hvis programmet ga feil resultat?
- Hva er forskjellen på en kjøretidsfeil og en logisk feil?
%% sjekk
- Programmet regner ut feil gjennomsnitt, men krasjer ikke. Hvilken feiltype? :: Logisk feil – koden kjører, men resultatet er feil.
- Hvilken feiltype gir `Integer.parseInt("abc")`? :: Kjøretidsfeil (NumberFormatException), fordi teksten ikke kan konverteres til et tall.
- Nevn de første tre stegene i systematisk feilsøking. :: Gjenskap feilen, les feilmeldingen, og finn hvor feilen oppstår ved å følge kontrollflyten og undersøke verdiene.

%%% k-validering | Validering og feilhåndtering | BØR | testing
%% kobling: k-testing, k-feilsok, o-innkapsling, s-cia
%% hva
Brukere skriver feil, filer mangler og nettverk faller ut. Et robust program **validerer** input før det brukes, og **håndterer feil** kontrollert i stedet for å krasje.
%% forklaring
**Validering** betyr å kontrollere at data oppfyller kravene *før* programmet bruker dem. Typiske kontroller:

- **Type**: er det et tall når det skal være et tall?
- **Område**: er antallet positivt? Er alderen mellom 0 og 130?
- **Format**: ser e-postadressen ut som en e-postadresse? Har telefonnummeret 8 sifre?
- **Påkrevd**: er obligatoriske felt fylt ut?
- **Logikk**: er sluttdato etter startdato? Finnes nok varer på lager?

Valideringen bør gi en **forståelig melding** til brukeren om hva som er feil og hvordan det rettes («Antall må være et helt tall større enn 0»), ikke bare «Feil».

Validering har også en **sikkerhetsside**: input fra brukere må aldri stoles blindt på. Ukontrollert input kan brukes til angrep, for eksempel SQL-injeksjon, der ondsinnet tekst blir tolket som en del av en databasespørring. Derfor valideres input på serveren, selv om nettsiden også sjekker i nettleseren.

**Feilhåndtering** handler om hva programmet gjør når noe likevel går galt. I Java (og Python) brukes **unntak** (*exceptions*). Kode som kan feile, legges i en `try`-blokk; i `catch`-blokken bestemmer du hva som skal skje hvis feilen oppstår:

```java
try {
    int antall = Integer.parseInt(tekst);
    System.out.println("Du valgte " + antall);
} catch (NumberFormatException e) {
    System.out.println("Skriv et helt tall, for eksempel 3");
}
```

Uten `try/catch` ville programmet krasjet med en kjøretidsfeil. Med feilhåndtering fortsetter programmet og gir brukeren en ny sjanse.

Egne metoder kan også **kaste** unntak når de får ugyldige verdier: `throw new IllegalArgumentException("Pris kan ikke være negativ");`. Det er en tydelig måte å si «dette er ikke lov» på.

Valider tidlig og nær kilden, men ikke bruk `try/catch` for å skjule feil du burde ha rettet. En tom `catch`-blokk som «svelger» feilen er dårlig praksis.

Merk forskjellen: **validering** kontrollerer at *data* er gyldige. **Autentisering** kontrollerer *hvem en bruker er*. Det er to forskjellige ting.
%% definisjon
Validering er å kontrollere at input oppfyller kravene (type, område, format, påkrevd) før det brukes. Feilhåndtering er å håndtere feil kontrollert, f.eks. med try/catch, slik at programmet ikke krasjer og brukeren får en forståelig melding.
%% eksempel
I et registreringsskjema kontrolleres at e-post inneholder «@», at passordet har minst 8 tegn og at alder er et tall mellom 13 og 120. Hvis ikke, vises en melding ved feltet som er feil, og ingenting lagres.
%% kode
```java
import java.util.Scanner;

Scanner inn = new Scanner(System.in);
int antall = -1;
while (antall <= 0) {                       // gjenta til input er gyldig
    System.out.print("Antall (større enn 0): ");
    String linje = inn.nextLine();
    try {
        antall = Integer.parseInt(linje);
        if (antall <= 0) System.out.println("Må være større enn 0.");
    } catch (NumberFormatException e) {
        System.out.println("Det var ikke et helt tall.");
    }
}
```
%% misforstaelser
- Validering og autentisering er ikke det samme: validering sjekker data, autentisering sjekker identitet.
- Validering bare i nettleseren er ikke nok – den kan omgås.
- `try/catch` skal ikke brukes til å skjule feil; feilen må håndteres meningsfullt.
%% sensor
- Hvordan sikrer du at brukeren ikke skriver inn ugyldige verdier?
- Hva skjer i programmet ditt hvis input er tomt?
- Hva er forskjellen på validering og feilhåndtering?
%% sjekk
- Nevn tre ting du kan validere i et skjema. :: At påkrevde felt er fylt ut, at tall er innenfor gyldig område, og at formatet er riktig (f.eks. e-post).
- Hva skjer med programmet hvis en kjøretidsfeil ikke fanges? Hva gjør try/catch? :: Programmet krasjer. Med try/catch fanges unntaket, og programmet kan gi en melding og fortsette.
- Hvorfor er validering også et sikkerhetstiltak? :: Fordi ukontrollert input kan misbrukes i angrep, f.eks. SQL-injeksjon. Input fra brukere må aldri stoles blindt på.

%%% k-systemutvikling | Systemutvikling, iterasjon, smidig utvikling og versjonskontroll | BØR | systemutvikling
%% kobling: k-avveining, k-testing, s-uu
%% hva
Store IT-systemer lages ikke av én person på én kveld. **Systemutvikling** handler om hvordan team planlegger, lager, tester og forbedrer programvare over tid – og hvilke arbeidsmåter og verktøy de bruker.
%% forklaring
Systemutvikling består av noen faser som går igjen uansett metode: **analyse** (hva er behovet, hvem er brukerne, hva er kravene?), **design** (hvordan skal løsningen bygges?), **implementering** (koding), **testing** og **drift/vedlikehold**.

**Krav** deles ofte i to:
- *Funksjonelle krav*: hva systemet skal gjøre («brukeren skal kunne søke etter varer»).
- *Ikke-funksjonelle krav*: hvordan det skal være («søket skal ta under ett sekund», «løsningen skal være universelt utformet»).

**Fossefallsmodellen** gjennomfører fasene én etter én: først all analyse, så alt design, så all koding, så all testing. Den er oversiktlig og passer når kravene er stabile og godt kjent. Ulempen er at feil i kravene ofte oppdages sent – når det er dyrt å endre.

**Iterativ utvikling** betyr å utvikle i gjentatte runder (iterasjoner). Hver runde lager en fungerende versjon som testes og får tilbakemelding, og neste runde forbedrer den. Man lærer underveis.

**Smidig utvikling** (*agile*) bygger på iterasjoner og vektlegger tett samarbeid med brukerne, korte runder, hyppige leveranser og evne til å endre seg. **Scrum** er en kjent smidig metode: arbeidet deles i *sprinter* på 1–4 uker, med en prioritert liste over oppgaver (*product backlog*), korte daglige møter og en gjennomgang og evaluering etter hver sprint. **Kanban** visualiserer oppgavene på en tavle (å gjøre – pågår – ferdig).

**Brukermedvirkning** og **brukertesting** er sentralt: ekte brukere prøver prototyper tidlig, slik at man oppdager problemer før de er dyre å rette.

**Versjonskontroll** er verktøy som registrerer alle endringer i koden over tid. Det mest brukte er **Git**, ofte sammen med en tjeneste som GitHub. Viktige begreper:
- **Commit**: et lagret øyeblikksbilde av endringer, med en beskrivelse.
- **Historikk**: du kan se hvem som endret hva og når, og gå tilbake til tidligere versjoner.
- **Branch** (gren): en parallell utviklingslinje for en ny funksjon, som senere slås sammen (*merge*).

Versjonskontroll gjør samarbeid tryggere (flere kan jobbe samtidig), gir sikkerhetskopi av historikken og gjør det mulig å angre feil.
%% definisjon
Systemutvikling er prosessen med å analysere behov, designe, implementere, teste og vedlikeholde IT-systemer. Iterativ og smidig utvikling skjer i korte runder med hyppig tilbakemelding. Versjonskontroll registrerer endringer i kode over tid, slik at man kan samarbeide, se historikk og gå tilbake.
%% eksempel
Et team lager en app for skolebiblioteket med Scrum. Sprint 1: søk etter bøker. Elevene tester og sier at søket må tåle skrivefeil. Sprint 2: forbedret søk + utlån. Koden ligger i Git; hver funksjon utvikles i egen branch og slås sammen etter testing.
%% kode
Typisk arbeidsflyt med Git (kommandoer i terminalen):

```text
git add Vare.java
git commit -m "Legg til validering i selg()"
git log            # se historikken
git checkout -b sok    # ny gren for søkefunksjonen
```
%% misforstaelser
- Smidig betyr ikke «uten plan» – det betyr planlegging i korte runder med mulighet til å endre retning.
- Versjonskontroll er ikke bare sikkerhetskopi; det er historikk og samarbeid.
- Fossefall er ikke «feil», men passer best når kravene er stabile.
%% sensor
- Hva er forskjellen på fossefallsmodellen og smidig utvikling?
- Hvorfor bør et system utvikles iterativt og testes med brukere?
- Hva er versjonskontroll, og hvorfor brukes det?
%% sjekk
- Hva er en fordel med iterativ utvikling? :: Man får tilbakemelding tidlig og ofte, slik at feil og misforståelser oppdages før de blir dyre å rette.
- Forklar funksjonelle og ikke-funksjonelle krav med ett eksempel hver. :: Funksjonelt: «brukeren kan legge varer i handlekurven». Ikke-funksjonelt: «siden skal lastes på under 2 sekunder» eller «skal kunne brukes med tastatur».
- Hva er en commit? :: Et lagret øyeblikksbilde av endringer i versjonskontroll (Git), med en melding som beskriver endringen.

%%% k-avveining | Alternativer, avveininger og begrunnede teknologivalg | MÅ | systemutvikling
%% kobling: o-arv, d-formater, k-systemutvikling
%% hva
Det finnes nesten aldri én løsning som er best på alt. Sensor vil gjerne høre at du kan **foreslå alternativer**, **veie fordeler mot ulemper** og **begrunne valget ditt** ut fra kravene. Dette er en egen ferdighet – og den kan øves.
%% forklaring
En **avveining** (*trade-off*) betyr at du får mer av én egenskap ved å gi opp noe av en annen. En svært rask løsning kan være vanskelig å forstå. En svært fleksibel løsning kan være mer kompleks. Den sikreste løsningen kan være mindre brukervennlig.

Vurder løsninger etter kriterier som:

- **Krav**: løser den det som faktisk er bedt om?
- **Enkelhet og forståelighet**: kan andre lese og forstå den?
- **Vedlikehold**: er den lett å endre og utvide senere?
- **Ytelse**: hvor rask er den, og hvordan oppfører den seg med mye data?
- **Sikkerhet og personvern**: hvilke data samles, og hvordan beskyttes de?
- **Brukervennlighet og universell utforming**: hvem kan bruke den?
- **Kostnad og tid**: hva koster det å lage og drifte?
- **Skalerbarhet**: tåler løsningen mange flere brukere?

Typiske valg du kan bli spurt om:

| Valg | Alternativ A | Alternativ B | Det avhenger av |
|---|---|---|---|
| Datastruktur | array (fast lengde) | ArrayList (kan vokse) | om antallet endrer seg |
| Løkke | for | while | om antall runder er kjent |
| Klassestruktur | arv | komposisjon | «er-en» eller «har-en» |
| Lagring | CSV-fil | database | datamengde, relasjoner, flere brukere samtidig |
| Dataformat | CSV | JSON | flat tabell eller nøstet struktur |

En god muntlig mal:

> EKSAMEN: «Jeg valgte **A** fordi den løser kravene på en enkel og forståelig måte. Et alternativ er **B**. B ville vært bedre hvis …, men ulempen er … . Siden kravet her er …, mener jeg A passer best.»

Poenget er ikke å finne «fasitløsningen», men å vise at du **vet at det finnes valg**, kan **sammenligne** dem og **knytter valget til kravene og situasjonen**. Nevn alltid minst én ulempe ved din egen løsning – det viser modenhet.

Teknologivalg handler også om konsekvenser utover koden: en skyløsning kan være billig og skalerbar, men kan reise spørsmål om hvor personopplysninger lagres. En app som krever nyeste mobil, kan utelukke brukere.
%% definisjon
En avveining er en vurdering der fordeler og ulemper ved ulike løsninger veies mot hverandre. Et begrunnet teknologivalg knytter valget til krav og situasjon, og vurderer for eksempel enkelhet, vedlikehold, ytelse, sikkerhet, brukervennlighet og kostnad.
%% eksempel
Et lite lagersystem for én butikk kan lagre varene i en **CSV-fil**: enkelt, lesbart og nok for noen hundre varer. Hvis butikken får flere avdelinger som må oppdatere lageret samtidig, er en **database** bedre: den håndterer samtidig tilgang, relasjoner og tilgangskontroll – men er mer kompleks å sette opp.
%% kode
Samme oppgave, to løsninger – begge riktige:

```java
// A: lagerverdi med for-each – enkel og lesbar
double sum = 0;
for (Vare v : varer) sum += v.lagerverdi();

// B: med strømmer (streams) – kort, men krever mer forkunnskap
double sum2 = varer.stream().mapToDouble(Vare::lagerverdi).sum();
```
%% misforstaelser
- «Min løsning er best på alt.» Nesten alle løsninger har ulemper – nevn dem.
- Det mest avanserte valget er ikke automatisk det beste.
- En begrunnelse må knyttes til kravene, ikke bare til hva du liker.
%% sensor
- Hvorfor valgte du denne løsningen?
- Hvilken alternativ løsning kunne du brukt?
- Hva er en ulempe med løsningen din?
- Hvordan ville du endret løsningen hvis antall brukere ble 100 ganger større?
%% sjekk
- Nevn fem kriterier for å vurdere en løsning. :: F.eks. krav, enkelhet, vedlikehold, ytelse, sikkerhet, brukervennlighet, kostnad, skalerbarhet.
- Når passer en database bedre enn en CSV-fil? :: Når det er mye data, relasjoner mellom data, flere brukere samtidig eller behov for tilgangskontroll.
- Hva bør en god begrunnelse alltid inneholde? :: Hvorfor valget passer kravene, et alternativ, og minst én fordel og én ulempe.
