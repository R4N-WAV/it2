%%% e-kode1 | kode
%% q
Skriv (eller forklar med pseudokode) en metode `finnBilligste` som tar en liste med priser og returnerer den laveste prisen. Forklar hvordan den virker.
%% m
```java
static double finnBilligste(double[] priser) {
    double minst = priser[0];
    for (double p : priser) {
        if (p < minst) {
            minst = p;
        }
    }
    return minst;
}
```
Jeg antar at første pris er den billigste, og går gjennom alle prisene. Hver gang jeg finner en lavere pris, oppdaterer jeg `minst`. Til slutt returneres den laveste. Metoden returnerer verdien i stedet for å skrive den ut, så den kan brukes videre. Den forutsetter at listen ikke er tom – en tom liste ville gitt kjøretidsfeil, så det bør sjekkes eller testes.
%% f
Hva skjer hvis listen er tom, og hvordan ville du håndtert det?

%%% e-kode2 | kode
%% q
Hva skrives ut, og hvorfor?

```java
int sum = 0;
for (int i = 1; i <= 4; i++) {
    if (i % 2 == 0) {
        sum += i;
    }
}
System.out.println(sum);
```
%% m
`6`. Løkken går for i = 1, 2, 3, 4. `i % 2 == 0` er sant for partall, så bare 2 og 4 legges til summen: 2 + 4 = 6. `sum` er en akkumulator som starter på 0 før løkken, og `%` gir resten ved divisjon med 2.
%% f
Hvordan ville du endret koden for å summere oddetallene i stedet?

%%% e-kode3 | kode
%% q
Skriv en metode `antallUtsolgt` som tar en array med lagerantall og returnerer hvor mange varer som har lager 0. Forklar valget av løkke.
%% m
```java
static int antallUtsolgt(int[] lager) {
    int teller = 0;
    for (int antall : lager) {
        if (antall == 0) {
            teller++;
        }
    }
    return teller;
}
```
Jeg bruker en for-each-løkke fordi jeg skal gå gjennom alle elementene og ikke trenger indeksen. En teller starter på 0 og økes når lageret er 0. Metoden returnerer svaret. Tester: `{5, 0, 8}` → 1, `{0, 0}` → 2, tom liste → 0.
%% f
Hvorfor returnerer du antallet i stedet for å skrive det ut?

%%% e-kode4 | kode
%% q
Forklar hva koden gjør og hva den skriver ut:

```java
String[] varer = {"Melk", "Brød", "Ost"};
for (int i = varer.length - 1; i >= 0; i--) {
    System.out.print(varer[i] + " ");
}
```
%% m
Løkken går baklengs gjennom listen: den starter på siste indeks (`varer.length - 1`, altså 2) og teller ned til 0. Utskriften blir `Ost Brød Melk `. Indeksene starter på 0, så siste gyldige indeks er lengden minus 1 – starter man på `varer.length`, blir det en indeksfeil.
%% f
Hvilken feil får du hvis løkken starter på `i = varer.length`?

%%% e-oop1 | oop
%% q
Lag en klasse `Vare` med navn, pris og lagerantall, en konstruktør og en metode som selger et antall. Forklar valgene dine.
%% m
```java
public class Vare {
    private String navn;
    private double pris;
    private int lager;

    public Vare(String navn, double pris, int lager) {
        this.navn = navn;
        this.pris = pris;
        this.lager = lager;
    }

    public boolean selg(int antall) {
        if (antall <= 0 || antall > lager) return false;
        lager -= antall;
        return true;
    }

    public double lagerverdi() { return pris * lager; }
}
```
Klassen er malen for alle varer. Attributtene er private (innkapsling), så lageret bare kan endres via `selg`, som nekter ugyldige salg. Konstruktøren gir startverdier når objektet lages med `new`. `selg` returnerer true/false så kallende kode vet om salget gikk.
%% f
Hvordan ville du lagt til en Matvare med holdbarhetsdato – arv eller komposisjon?

%%% e-oop2 | oop
%% q
Et treningssenter har medlemmer, instruktører og timer (f.eks. spinning). Medlemmer kan melde seg på timer. Forklar hvordan du ville modellert dette med klasser, og tegn/beskriv et enkelt klassediagram.
%% m
Klasser: `Medlem` (navn, medlemsnummer), `Instruktor` (navn), `Time` (navn, tidspunkt, maksAntall, instruktør, liste med påmeldte). `Time` har en metode `meldPa(medlem)` som sjekker at timen ikke er full. Relasjoner: en Time har én Instruktør og mange Medlemmer (komposisjon/assosiasjon: Time * —— 1 Instruktor, Time * —— * Medlem). Medlem og Instruktør kunne arvet fra `Person` hvis de deler mye, men det er ikke nødvendig. Jeg fant klassene ved å se etter substantivene i teksten og metodene ved å se etter verbene.
%% f
Hvorfor la du `meldPa` i klassen Time og ikke i Medlem?

%%% e-oop3 | oop
%% q
Forklar forskjellen på klasse og objekt, og på konstruktør og vanlig metode, med ditt eget eksempel.
%% m
En klasse er en mal; et objekt er en konkret instans med egne verdier. Eksempel: klassen `Konto` beskriver at kontoer har eier og saldo; `idasKonto` og `omarsKonto` er objekter. Konstruktøren kjøres automatisk én gang når objektet lages og gir startverdier (`new Konto("Ida")` setter eier og saldo 0). Vanlige metoder som `settInn(500)` kalles når man vil, så mange ganger man vil, og har en returtype. I Java har konstruktøren samme navn som klassen og ingen returtype.
%% f
Hva skjer med `omarsKonto` hvis du setter inn penger på `idasKonto`?

%%% e-oop4 | oop
%% q
Når ville du brukt arv, og når komposisjon? Gi ett eksempel på hver og begrunn.
%% m
Arv når det er et ekte «er-en»-forhold og subklassene deler oppførsel: `Elbil` og `Bensinbil` er begge `Bil`, og kan overstyre en metode som `rekkevidde()`. Komposisjon når et objekt består av eller bruker andre: en `Bil` har en `Motor`. Komposisjon er ofte mer fleksibelt – motoren kan byttes og testes separat – mens arv gir sterk kobling og kan bli vanskelig å endre med mange nivåer. Når jeg er i tvil, velger jeg komposisjon.
%% f
Hva er en ulempe med et dypt arvehierarki?

%%% e-test1 | testing
%% q
Lag en testtabell for metoden `selg(antall)` i en Vare-klasse med lager 5. Ta med normaltilfelle, grenseverdier og ugyldig input.
%% m
| Test | Input | Forventet |
|---|---|---|
| Normalt | selg(2) | true, lager 3 |
| Grense: alt | selg(5) | true, lager 0 |
| Grense: én for mye | selg(6) | false, lager 5 |
| Ugyldig: null | selg(0) | false, lager 5 |
| Ugyldig: negativ | selg(-1) | false, lager 5 |

Jeg skriver forventet resultat før jeg kjører, og sammenligner med faktisk. Grenseverdiene er viktige fordi feil ofte skjer der, for eksempel `>` i stedet for `>=`.
%% f
Hvilken feil ville testen «selg(5)» avslørt hvis koden brukte `antall >= lager` som avvisningsbetingelse?

%%% e-test2 | testing
%% q
Et program regner ut gjennomsnittskarakter, men svaret blir for lavt. Forklar hvordan du ville gått fram for å finne og rette feilen, og hvilken type feil det trolig er.
%% m
Det er trolig en logisk feil: programmet kjører, men resultatet er feil. Jeg gjenskaper feilen med et lite eksempel der jeg vet svaret, for eksempel karakterene 4 og 5 som skal gi 4,5. Så følger jeg verdiene: skriver ut summen og antallet underveis. Mulige årsaker: heltallsdivisjon (`9 / 2` gir 4 i Java), at summen nullstilles i løkken, eller at det deles på feil antall. Jeg retter én ting om gangen og tester på nytt – også med én karakter og en tom liste.
%% f
Hvordan unngår du heltallsdivisjon i Java?

%%% e-test3 | testing
%% q
Forklar forskjellen på syntaksfeil, kjøretidsfeil og logiske feil, med et eksempel på hver fra et lagersystem.
%% m
Syntaksfeil bryter språkets regler, så programmet ikke kan kompileres: et manglende semikolon etter `lager -= antall`. Kjøretidsfeil oppstår mens programmet kjører: å hente `varer[10]` når det bare finnes 3 varer, eller `Integer.parseInt("tre")` på brukerinput. Logisk feil: programmet kjører, men gir feil svar – lagerverdien regnes som `pris + lager` i stedet for `pris * lager`. Syntaksfeil finner kompilatoren, kjøretidsfeil gir krasj/unntak, og logiske feil finner man bare ved testing.
%% f
Hvilken av de tre er vanskeligst å oppdage, og hvorfor?

%%% e-bredde1 | bredde
%% q
Skolen vil lage en app der elever registrerer fravær med navn, klasse og årsak. Hvilke hensyn til personvern og sikkerhet må tas?
%% m
Fraværsårsak kan være helseopplysninger, som er særlig sensitive. Dataminimering: samle bare det som trengs – kanskje bare «gyldig fravær» uten detaljert årsak. Formålet må være tydelig, og elevene må få vite hva som lagres. Tilgangskontroll: eleven ser sitt eget fravær, kontaktlærer ser klassens, ikke alle lærere ser alt (autorisering, minste privilegium). Innlogging med flerfaktor (autentisering). Data krypteres under overføring (HTTPS), slettes når de ikke trengs, og det tas sikkerhetskopi for tilgjengelighet.
%% f
Hva er forskjellen på personvern og informasjonssikkerhet i dette eksempelet?

%%% e-bredde2 | bredde
%% q
Forklar forskjellen på kryptering og hashing, og hvordan begge kan brukes i en nettbutikk.
%% m
Kryptering gjør data uleselige med en nøkkel og kan reverseres av den som har nøkkelen. Hashing er enveis og kan normalt ikke reverseres. I nettbutikken krypteres all trafikk med HTTPS, så ingen kan lese kortnummer eller passord underveis. Passord lagres som saltet hash med en egnet passordhash-funksjon: ved innlogging hashes det oppgitte passordet og sammenlignes. Data som må kunne leses igjen, som en adresse eller et lagret betalingskort, kan krypteres i databasen.
%% f
Hvorfor er salt viktig?

%%% e-bredde3 | bredde
%% q
Kommunen vil bruke en algoritme som prioriterer hvem som får tilbud om leksehjelp. Drøft etiske sider ved dette.
%% m
Fordeler: raskere og mer konsekvent behandling. Risiko: algoritmisk skjevhet hvis dataene eller kriteriene (for eksempel bosted) indirekte forskjellsbehandler grupper, og at beslutningen blir vanskelig å forklare. Interessenter: elever, foresatte, kommunen. Verdier som står mot hverandre: effektivitet mot rettferdighet og åpenhet. Tiltak: teste resultatene for ulike grupper, la et menneske ta den endelige avgjørelsen, forklare kriteriene åpent og bare bruke nødvendige data. Konklusjon: forsvarlig bare med slike tiltak.
%% f
Hvem har ansvaret hvis algoritmen tar feil?

%%% e-bredde4 | bredde
%% q
Du har laget en nettside for påmelding til et skolearrangement. Hvordan sikrer du at den er brukervennlig og universelt utformet?
%% m
Brukervennlighet: få steg, tydelig knapp for påmelding, bekreftelse når påmeldingen er registrert, forståelige feilmeldinger. Universell utforming: god kontrast, alt-tekst på bilder, etiketter på alle skjemafelt, full tastaturnavigasjon, ikke bare farge som informasjon, og at siden tåler forstørret tekst. Jeg ville testet med ekte brukere – også med tastatur og skjermleser – og rettet det de sto fast på. Brukervennlighet handler om målgruppen; universell utforming om at flest mulig kan bruke den.
%% f
Hva er forskjellen på brukervennlighet og universell utforming?

%%% e-bredde5 | bredde
%% q
En nettbutikk har salgsdata i en CSV-fil. Hvordan ville du undersøkt datakvaliteten og funnet ut hvilken kategori som selger best?
%% m
Først undersøker jeg datakvaliteten: manglende verdier (tomme prisfelt), duplikater (samme salg to ganger), ulik skrivemåte («Mat»/«mat»), og ugyldige verdier (negativt antall). Jeg renser eller utelater disse og noterer hva jeg har gjort. Så grupperer jeg salgene per kategori og summerer pris × antall – i kode med en løkke eller i SQL med `GROUP BY`. Resultatet viser jeg i et stolpediagram, fordi det sammenligner kategorier. Jeg tolker forsiktig: perioden og datakvaliteten påvirker svaret.
%% f
Hvorfor er stolpediagram bedre enn linjediagram her?

%%% e-alt1 | alternativ
%% q
Du har laget et lagersystem som lagrer varene i en ArrayList i minnet. Foreslå minst ett alternativ for lagring, og begrunn hva du ville valgt.
%% m
Med en ArrayList forsvinner dataene når programmet avsluttes. Alternativ 1: lagre til en CSV- eller JSON-fil – enkelt, lesbart og nok for én bruker og få varer. Alternativ 2: en database – håndterer mye data, flere samtidige brukere, relasjoner og tilgangskontroll, men er mer kompleks. For en liten butikk med én kasse ville jeg valgt JSON-fil, fordi den er enkel og dekker behovet. Hvis butikken får flere kasser som oppdaterer samtidig, ville jeg byttet til database. Ulempen med fil er at to programmer som skriver samtidig kan overskrive hverandre.
%% f
Hvordan ville du gjort det lett å bytte fra fil til database senere?

%%% e-alt2 | alternativ
%% q
Du har brukt en for-løkke for å finne en vare i en liste. Hvilke alternative løsninger finnes, og når ville de vært bedre?
%% m
Lineært søk med for-løkke er enkelt og godt nok for små lister. Alternativer: en `HashMap<String, Vare>` med varenavnet som nøkkel gir nesten umiddelbart oppslag, også for svært mange varer, men bruker mer minne og krever unike navn. En sortert liste med binærsøk er rask, men listen må holdes sortert. I en database kan man søke med `SELECT ... WHERE navn = ...`. Jeg ville beholdt for-løkken for noen hundre varer, fordi den er lettest å forstå og teste, og byttet hvis datamengden ble stor.
%% f
Hva er en ulempe med HashMap-løsningen?

%%% e-alt3 | alternativ
%% q
Sensor spør: «Hvorfor valgte du denne løsningen, og hva er en svakhet ved den?» Bruk en løsning du kjenner, og svar med fordel, alternativ og ulempe.
%% m
Eksempel: «Jeg valgte å lage en egen klasse `Vare` med private attributter og en `selg`-metode, fordi det samler data og regler på ett sted og hindrer ugyldig lager (innkapsling). Et alternativ var tre parallelle lister for navn, pris og lager – enklere å skrive, men de kommer lett i utakt og reglene blir spredt. En svakhet ved min løsning er at dataene bare ligger i minnet; de forsvinner når programmet avsluttes. Neste steg ville vært å lagre til fil eller database.»
%% f
Hvilket krav kunne fått deg til å velge annerledes?

%%% e-alt4 | alternativ
%% q
En skole skal velge mellom å lage en egen app for timeplan eller kjøpe en ferdig løsning. Hvilke forhold bør vurderes?
%% m
Krav og behov: dekker den ferdige løsningen det skolen trenger? Kostnad: egenutvikling krever utviklere og vedlikehold i mange år; kjøp gir lisenskostnader. Tid: ferdig løsning kan tas i bruk raskt. Personvern og sikkerhet: hvor lagres elevdataene, og har leverandøren gode rutiner? Universell utforming og brukervennlighet. Fleksibilitet: egen app kan tilpasses, men skolen blir ansvarlig for feil. Integrasjon med andre systemer. Ofte er en ferdig løsning best for standardbehov, og egenutvikling bare når behovet er spesielt.
%% f
Hvilket av forholdene ville du lagt mest vekt på, og hvorfor?
