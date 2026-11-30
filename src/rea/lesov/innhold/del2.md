%%% o-klasse | Klasse og objekt | MÅ | oop
%% kobling: o-attributt, o-konstruktor, o-uml
%% hva
**Objektorientert programmering (OOP)** organiserer programmet rundt «ting» – objekter – som samler data og handlinger som hører sammen. Det første du må kunne, er forskjellen på en **klasse** (oppskriften) og et **objekt** (det som lages fra oppskriften).
%% forklaring
I et lagersystem finnes det mange varer. Hver vare har navn, pris og lagerantall, og hver vare kan selges og fylles på. I stedet for å ha løse variabler spredt rundt i programmet, beskriver vi én gang hva en vare *er* – i en **klasse** – og lager så så mange vare-**objekter** vi trenger.

En **klasse** er en mal, en beskrivelse eller en «byggetegning». Den sier hvilke data (attributter) og hvilke handlinger (metoder) hvert objekt av typen skal ha. Klassen i seg selv er ikke en vare; den beskriver hva en vare er.

Et **objekt** er en konkret **instans** av klassen, med egne verdier. «Melk, 24,90 kr, 12 på lager» er ett objekt; «Brød, 39,00 kr, 4 på lager» er et annet. Begge er laget fra samme klasse, men har hver sin **tilstand** (sine egne attributtverdier). Endrer du lageret til melken, påvirker det ikke brødet.

I Java lages et objekt med `new`: `Vare melk = new Vare("Melk", 24.90, 12);`. Variabelen `melk` *refererer* til objektet. Deretter kan du kalle metoder på objektet: `melk.selg(2);`.

En god analogi: klassen er pepperkakeformen, objektene er pepperkakene. Én form, mange kaker – og hver kake kan pyntes forskjellig.

**Hvorfor OOP?**

- **Struktur**: data og handlinger som hører sammen, ligger samlet. Koden for en vare ligger i `Vare`-klassen.
- **Modellering**: koden ligner på virkeligheten den beskriver (kunde, ordre, vare), og blir lettere å diskutere med andre.
- **Gjenbruk**: klassen skrives én gang og brukes til mange objekter.
- **Innkapsling**: objektet kan beskytte sine egne data mot ugyldige endringer.

OOP er ikke alltid nødvendig. Et lite skript som regner ut én sum trenger ingen klasser. Men når programmet har flere typer «ting» med egne data og regler – varer, kunder, bestillinger – gjør klasser koden mer oversiktlig.

> EKSAMEN: En sikker muntlig formulering: «Klassen er malen som beskriver hvilke attributter og metoder objektene har. Objektet er en konkret instans av klassen med egne verdier.»
%% definisjon
En klasse er en mal som beskriver hvilke attributter (data) og metoder (handlinger) objekter av en type skal ha. Et objekt er en konkret instans av klassen, med egne verdier for attributtene.
%% eksempel
Klassen `Elev` beskriver at en elev har navn, klasse og en liste med karakterer, og at man kan beregne snittet. Objektene er de konkrete elevene: «Ida, 3STA» og «Omar, 3STB». Hver elev har sine egne karakterer.
%% kode
```java
public class Vare {
    String navn;
    double pris;
    int lager;

    Vare(String navn, double pris, int lager) {
        this.navn = navn;
        this.pris = pris;
        this.lager = lager;
    }

    void selg(int antall) {
        lager = lager - antall;
    }
}

// I main:
Vare melk = new Vare("Melk", 24.90, 12);   // objekt 1
Vare brod = new Vare("Brød", 39.00, 4);    // objekt 2
melk.selg(2);
System.out.println(melk.lager + " " + brod.lager); // 10 4
```
%% misforstaelser
- Klassen er ikke selve tingen – den er beskrivelsen. Objektet er tingen.
- To objekter av samme klasse deler ikke attributtverdier (med mindre attributtet er `static`).
- «Instans» og «objekt» betyr i praksis det samme.
- En klasse er ikke det samme som en funksjon: en klasse samler både data og flere metoder.
%% sensor
- Hva er forskjellen på en klasse og et objekt?
- Hvorfor valgte du å lage en klasse her?
- Hvilke andre klasser kunne systemet hatt?
- Når ville du *ikke* brukt objektorientering?
%% sjekk
- Forklar klasse og objekt med et eksempel fra en skole. :: Klassen `Elev` er malen som sier at elever har navn og karakterer. Hver konkrete elev (f.eks. «Ida») er et objekt – en instans med egne verdier.
- Hva gjør `new` i Java? :: Lager et nytt objekt (en instans) av klassen og kaller konstruktøren for å gi det startverdier.
- Hvis `melk.selg(2)` kalles, endres lageret til `brod`? :: Nei. Hvert objekt har sin egen tilstand; bare melk-objektets lager endres.

%%% o-attributt | Attributter og metoder | MÅ | oop
%% kobling: o-klasse, o-innkapsling, p-funksjoner
%% hva
Et objekt består av to ting: det det **vet** (attributter) og det det **kan gjøre** (metoder). Å kunne skille disse – og å velge gode attributter og metoder – er kjernen i objektorientert modellering.
%% forklaring
Et **attributt** (også kalt felt, egenskap eller instansvariabel) er data som hører til hvert objekt. For en vare: `navn`, `pris` og `lager`. Attributtene beskriver objektets **tilstand** – hvordan objektet «er» akkurat nå. Tilstanden kan endre seg: når en vare selges, endres `lager`.

En **metode** er en funksjon som hører til klassen. Den beskriver en handling objektet kan utføre, ofte ved å bruke eller endre sine egne attributter. For en vare: `selg(antall)`, `fyllPa(antall)`, `erTilgjengelig()`, `lagerverdi()`.

En nyttig huskeregel når du modellerer fra en oppgavetekst:

- **Substantiver** («en vare har et *navn* og en *pris*») blir ofte klasser eller attributter.
- **Verb** («varen kan *selges*») blir ofte metoder.

Metoder kan deles i tre typer:

1. **Metoder som endrer tilstand**: `selg(2)` trekker fra lageret.
2. **Metoder som svarer på spørsmål**: `erTilgjengelig()` returnerer `true` eller `false` uten å endre noe.
3. **Get- og set-metoder** (*getters/setters*): `getPris()` leser et attributt, `setPris(...)` endrer det – gjerne med kontroll av at verdien er gyldig.

Inne i en metode kan objektet bruke sine egne attributter direkte. I Java brukes `this` for å vise at man mener *dette objektets* attributt – nyttig når en parameter har samme navn: `this.pris = pris;`. (I Python heter det tilsvarende `self`.)

En metode skal helst ha **ett tydelig ansvar** og passe til klassen den ligger i. `lagerverdi()` hører hjemme i `Vare` fordi den bruker varens egne data (pris × lager). En metode som sender e-post til kunder, hører ikke hjemme i `Vare`.

Når du kaller en metode, skriver du objektet, punktum og metodenavnet: `melk.selg(2)`. Da er det *melk-objektets* lager som endres.
%% definisjon
Attributter er dataene som hører til et objekt og beskriver tilstanden dets. Metoder er funksjoner i klassen som beskriver hva objektet kan gjøre, ofte ved å lese eller endre attributtene.
%% eksempel
Klassen `Konto` i en bank-app: attributter `kontonummer`, `eier` og `saldo`. Metoder `settInn(belop)`, `taUt(belop)` (som nekter uttak større enn saldo) og `getSaldo()`.
%% kode
```java
public class Konto {
    private String eier;      // attributt
    private double saldo;     // attributt

    public Konto(String eier) {
        this.eier = eier;
        this.saldo = 0;
    }

    public void settInn(double belop) {    // endrer tilstand
        if (belop > 0) {
            saldo += belop;
        }
    }

    public boolean taUt(double belop) {    // endrer tilstand og svarer
        if (belop <= 0 || belop > saldo) {
            return false;
        }
        saldo -= belop;
        return true;
    }

    public double getSaldo() {             // leser tilstand
        return saldo;
    }
}
```
%% misforstaelser
- Et attributt er data; en metode er en handling. `pris` er attributt, `beregnPris()` er metode.
- Attributter er ikke det samme som lokale variabler i en metode – attributtene lever så lenge objektet lever.
- `this` (Java) / `self` (Python) betyr «dette objektet», ikke klassen.
%% sensor
- Hvilke attributter og metoder ville du gitt klassen?
- Hvorfor hører denne metoden hjemme i denne klassen?
- Hva betyr `this` i koden din?
%% sjekk
- Er `lager` et attributt eller en metode i klassen Vare? Hva med `selg()`? :: `lager` er et attributt (data/tilstand). `selg()` er en metode (handling som endrer lageret).
- Foreslå to attributter og to metoder for en klasse `Bok` i et bibliotek. :: Attributter: tittel, forfatter, erUtlant. Metoder: lanUt(), leverInn() – f.eks. med kontroll av at boka ikke allerede er utlånt.
- Hva er tilstanden til et objekt? :: Verdiene objektets attributter har akkurat nå.

%%% o-konstruktor | Konstruktør og initialisering | MÅ | oop
%% kobling: o-klasse, o-attributt, k-validering
%% hva
Når et objekt lages, må attributtene få startverdier. Det er jobben til **konstruktøren** – en spesiell del av klassen som kjøres automatisk idet objektet opprettes.
%% forklaring
En **konstruktør** kjøres én gang, når et nytt objekt lages med `new`. Den **initialiserer** objektet, det vil si gir attributtene startverdier slik at objektet er i en gyldig tilstand fra første stund.

I Java har konstruktøren **samme navn som klassen** og **ingen returtype** (ikke engang `void`). I Python heter den `__init__`.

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
}
```

Kallet `new Vare("Melk", 24.90, 12)` gjør tre ting: lager plass til et nytt objekt, kjører konstruktøren med argumentene, og gir tilbake en referanse til objektet.

Parameterne i konstruktøren har ofte samme navn som attributtene. Da skiller `this` dem: `this.pris` er objektets attributt, `pris` er parameteren. Glemmer du `this`, tilordner du parameteren til seg selv, og attributtet blir stående med standardverdien (0 eller `null`) – en lumsk logisk feil.

**Konstruktør vs. vanlig metode:**

| Konstruktør | Vanlig metode |
|---|---|
| Kjøres automatisk én gang når objektet lages | Kalles når du vil, så mange ganger du vil |
| Samme navn som klassen (Java) | Eget navn, gjerne et verb |
| Ingen returtype | Har returtype (eller `void`) |
| Formål: gi objektet startverdier | Formål: en handling eller beregning |

Konstruktøren er også et godt sted for **validering**: et objekt bør ikke kunne lages med negativ pris. Konstruktøren kan da kaste et unntak (`throw new IllegalArgumentException(...)`), slik at ugyldige objekter aldri oppstår.

En klasse kan ha flere konstruktører med ulike parametere (*overlasting*), for eksempel én som setter lageret til 0 hvis det ikke oppgis. Hvis du ikke skriver noen konstruktør, lager Java en tom standardkonstruktør.
%% definisjon
En konstruktør er en spesiell metode som kjøres automatisk når et objekt opprettes, og som initialiserer objektets attributter med startverdier. I Java har den samme navn som klassen og ingen returtype.
%% eksempel
Når en ny bruker registrerer seg på en nettside, lages et `Bruker`-objekt. Konstruktøren setter brukernavn og e-post fra skjemaet, setter `opprettet` til dagens dato og `erAktiv` til `true`, og nekter å lage brukeren hvis e-posten er tom.
%% kode
```java
public class Vare {
    private String navn;
    private double pris;
    private int lager;

    public Vare(String navn, double pris, int lager) {
        if (pris < 0 || lager < 0) {
            throw new IllegalArgumentException("Pris og lager kan ikke være negative");
        }
        this.navn = navn;
        this.pris = pris;
        this.lager = lager;
    }

    public Vare(String navn, double pris) {   // overlastet konstruktør
        this(navn, pris, 0);                  // kaller den andre konstruktøren
    }
}
```
%% misforstaelser
- Konstruktøren kalles ikke som en vanlig metode (`melk.Vare(...)` finnes ikke) – den kjøres via `new`.
- Konstruktøren har ingen returtype; skriver du `void` foran, blir den en vanlig metode i Java.
- Uten `this.` i `this.pris = pris` blir attributtet ikke satt.
%% sensor
- Hva gjør konstruktøren i klassen din?
- Hva er forskjellen på en konstruktør og en vanlig metode?
- Hvordan kan konstruktøren hindre at det lages ugyldige objekter?
%% sjekk
- Når kjøres en konstruktør? :: Automatisk, én gang, når et nytt objekt opprettes (i Java med `new`).
- Hvorfor skriver vi `this.pris = pris`? :: For å skille objektets attributt (`this.pris`) fra parameteren med samme navn (`pris`), slik at parameterverdien lagres i attributtet.
- Nevn to forskjeller på konstruktør og vanlig metode. :: Konstruktøren kjøres automatisk én gang ved opprettelse og har ingen returtype; vanlige metoder kalles når man vil, har eget navn og en returtype.

%%% o-innkapsling | Innkapsling og ansvar | MÅ | oop
%% kobling: o-attributt, k-validering, s-tilgang
%% hva
**Innkapsling** betyr at et objekt tar ansvar for sine egne data: dataene skjules, og andre deler av programmet må gå via objektets metoder for å endre dem. Da kan objektet passe på at tilstanden alltid er gyldig.
%% forklaring
Tenk deg at lagerantallet til en vare kan endres fritt fra hvor som helst i programmet: `melk.lager = -50;`. Ingenting stopper det, og plutselig har lagersystemet negativt lager. Feilen kan ha oppstått hvor som helst i koden, og den er vanskelig å finne.

Innkapsling løser dette i to steg:

1. **Skjul dataene.** Attributtene gjøres `private`. Da kan bare kode inni klassen selv lese og endre dem direkte.
2. **Gi kontrollerte innganger.** Klassen tilbyr `public` metoder som er den eneste måten å endre tilstanden på – og metodene sjekker reglene.

```java
public boolean selg(int antall) {
    if (antall <= 0 || antall > lager) {
        return false;            // ugyldig: tilstanden endres ikke
    }
    lager -= antall;
    return true;
}
```

Nå *kan* ikke lageret bli negativt, uansett hvem som bruker klassen. Regelen ligger på ett sted. Det er dette vi mener med at objektet har **ansvar** for sin egen tilstand.

**Tilgangsmodifikatorer i Java:**

- `private`: bare tilgjengelig inne i klassen.
- `public`: tilgjengelig fra alle steder.
- (`protected` og standard/pakke-tilgang finnes også, men er mindre viktige her.)

Python har ikke ekte `private`; der brukes en konvensjon med understrek (`_lager`). Ideen er den samme selv om håndhevingen er ulik.

**Get- og set-metoder** gir lese- og skrivetilgang på en kontrollert måte. Merk at innkapsling ikke betyr å lage get og set for alt automatisk – en `setLager(int)` uten kontroll gir ingen beskyttelse. Lag bare metodene som trengs, og legg reglene i dem.

**Fordeler med innkapsling:**

- **Gyldig tilstand**: objektet kan ikke havne i en ulovlig tilstand.
- **Færre feil**: regler står ett sted, ikke spredt rundt.
- **Lettere å endre**: den interne representasjonen kan endres uten at koden som bruker klassen må endres.
- **Tydelig ansvar**: det er klart hvilken klasse som «eier» hvilke data.

Begrepet henger sammen med **ansvarsfordeling**: hver klasse bør ha ett tydelig ansvar (*single responsibility*). `Vare` passer på varens data; `Lager` holder oversikt over alle varene; `Kasse` håndterer kjøp.
%% definisjon
Innkapsling betyr å samle data og metoder i en klasse og skjule den interne tilstanden (f.eks. med `private`), slik at den bare kan endres gjennom kontrollerte metoder som sikrer at objektet alltid er gyldig.
%% eksempel
En bankkonto har `private double saldo`. Den eneste måten å endre saldoen på, er `settInn()` og `taUt()`. `taUt()` nekter å ta ut mer enn saldoen. Dermed kan ingen annen del av nettbanken sette saldoen direkte til en tilfeldig verdi.
%% kode
```java
public class Vare {
    private int lager;                       // skjult

    public Vare(int lager) { this.lager = Math.max(0, lager); }

    public int getLager() { return lager; }  // lesetilgang

    public boolean selg(int antall) {        // kontrollert endring
        if (antall <= 0 || antall > lager) return false;
        lager -= antall;
        return true;
    }
}
// melk.lager = -50;   // kompilerer ikke: lager er private
```
%% misforstaelser
- Innkapsling er ikke det samme som kryptering eller sikkerhet mot hackere. Det handler om kodestruktur og kontroll innad i programmet.
- Get/set for hvert attributt uten kontroll gir nesten ingen innkapsling.
- Innkapsling handler ikke bare om `private`, men om at objektet har ansvar for sine egne regler.
%% sensor
- Forklar innkapsling som om du svarer sensor.
- Hvorfor er attributtene dine `private`?
- Hva kunne gått galt uten innkapsling?
%% sjekk
- Hva er de to delene av innkapsling? :: Skjule dataene (private attributter) og gi kontrollerte metoder som er eneste måte å endre dem på, med regelsjekk.
- Hvorfor er `public void setLager(int x) { lager = x; }` svak innkapsling? :: Fordi den lar hvem som helst sette en hvilken som helst verdi, også negativ. Det finnes ingen kontroll av regler.
- Er innkapsling det samme som informasjonssikkerhet? :: Nei. Innkapsling er et prinsipp for kodestruktur (kontroll av tilstand inni programmet), ikke beskyttelse mot angrep.

%%% o-arv | Arv og komposisjon – når og hvorfor | MÅ | oop
%% kobling: o-klasse, o-uml, k-avveining
%% hva
Klasser kan henge sammen på to hovedmåter. **Arv** brukes når én klasse er en spesialisert utgave av en annen («er-en»). **Komposisjon** brukes når et objekt består av eller bruker andre objekter («har-en»). Å velge riktig – og begrunne valget – er et typisk eksamensspørsmål.
%% forklaring
**Arv** betyr at en klasse (*subklasse*) bygger videre på en annen klasse (*superklasse*). Subklassen får automatisk superklassens attributter og metoder, og kan legge til egne eller endre (overstyre) metoder.

Eksempel: I en nettbutikk er alle produkter like på noen punkter (navn, pris), men en `Matvare` har i tillegg en holdbarhetsdato, og en `Elektronikk` har garantitid. Da kan `Matvare` og `Elektronikk` arve fra `Produkt`. I Java: `class Matvare extends Produkt`.

Testen for arv er **«er-en»**: *En matvare ER ET produkt.* Det stemmer – så arv kan passe.

**Overstyring** (*override*) betyr at subklassen lager sin egen versjon av en metode fra superklassen. Hvis `Produkt` har `beskrivelse()`, kan `Matvare` overstyre den for å ta med holdbarhetsdatoen. Når programmet går gjennom en liste med `Produkt`-objekter og kaller `beskrivelse()`, får hvert objekt riktig versjon. Dette kalles **polymorfisme**.

**Komposisjon** betyr at et objekt har andre objekter som attributter. En `Ordre` *har* en `Kunde` og *har* en liste med `Ordrelinje`-objekter. Testen er **«har-en»**: *En ordre HAR EN kunde.* En ordre er ikke en kunde – så arv vil være feil her.

**Når velger du hva?**

- Bruk **arv** når det finnes et ekte, stabilt «er-en»-forhold og subklassene virkelig deler oppførsel med superklassen.
- Bruk **komposisjon** når et objekt bruker eller består av andre objekter.
- Når du er i tvil, er komposisjon ofte det tryggere valget. Arv gir **sterk kobling**: endringer i superklassen påvirker alle subklasser, og dype arvehierarkier blir vanskelige å forstå og endre. Komposisjon er mer **fleksibel**: delene kan byttes ut og testes hver for seg.

En klassisk feil er å bruke arv bare for å «låne» kode: `class Lager extends ArrayList` gjør at lageret får alle listemetoder (også de som kan ødelegge reglene). Bedre: `Lager` *har* en `ArrayList<Vare>` privat og tilbyr bare metodene som trengs.

> EKSAMEN: Si testen høyt: «En X er en Y?» → arv. «En X har en Y?» → komposisjon. Begrunn med fleksibilitet og kobling.
%% definisjon
Arv er når en klasse bygger videre på en annen og får dens attributter og metoder – et «er-en»-forhold. Komposisjon er når et objekt består av eller bruker andre objekter som attributter – et «har-en»-forhold.
%% eksempel
**Arv:** `Hund` og `Katt` arver fra `Dyr` (en hund er et dyr), og overstyrer `lagLyd()`. **Komposisjon:** en `Bil` har en `Motor` og fire `Hjul`. En bil er ikke en motor, så arv passer ikke; men bilen bruker motoren.
%% kode
```java
// ARV: en Matvare ER ET Produkt
class Produkt {
    protected String navn;
    protected double pris;
    Produkt(String navn, double pris) { this.navn = navn; this.pris = pris; }
    String beskrivelse() { return navn + " (" + pris + " kr)"; }
}
class Matvare extends Produkt {
    private String bestFor;
    Matvare(String navn, double pris, String bestFor) {
        super(navn, pris);            // kaller superklassens konstruktør
        this.bestFor = bestFor;
    }
    @Override
    String beskrivelse() { return super.beskrivelse() + ", best før " + bestFor; }
}

// KOMPOSISJON: en Ordre HAR EN liste med produkter
class Ordre {
    private java.util.ArrayList<Produkt> linjer = new java.util.ArrayList<>();
    void leggTil(Produkt p) { linjer.add(p); }
    double total() {
        double sum = 0;
        for (Produkt p : linjer) sum += p.pris;
        return sum;
    }
}
```
%% misforstaelser
- Arv er ikke riktig bare fordi to klasser har noen like attributter. Det må være et ekte «er-en»-forhold.
- Komposisjon er ikke «dårligere» enn arv – den er ofte mer fleksibel.
- Overstyring (override) er ikke det samme som overlasting (flere metoder med samme navn, ulike parametere).
%% sensor
- Hvorfor brukte du arv her? Kunne du brukt komposisjon i stedet?
- Hva er forskjellen på arv og komposisjon?
- Hva er en ulempe med dype arvehierarkier?
- Hva betyr det å overstyre en metode?
%% sjekk
- Arv eller komposisjon: Bibliotek og Bok? Student og Person? :: Bibliotek–Bok: komposisjon (et bibliotek har bøker). Student–Person: arv kan passe (en student er en person).
- Hvorfor er komposisjon ofte mer fleksibelt enn arv? :: Delene kan byttes ut og testes hver for seg, og det gir svakere kobling enn arv, der endringer i superklassen påvirker alle subklasser.
- Hva er polymorfisme, kort forklart? :: At objekter av ulike subklasser kan behandles som superklassen, og at riktig (overstyrt) metode kjøres for hvert objekt.

%%% o-uml | Enkel objektorientert modellering og UML-klassediagram | BØR | oop
%% kobling: o-klasse, o-arv, k-algoritmer
%% hva
Før du programmerer et objektorientert system, er det lurt å **modellere** det: finne klassene, attributtene, metodene og hvordan klassene henger sammen. Et **UML-klassediagram** er en standardisert tegning av en slik modell.
%% forklaring
**Modellering** betyr å lage en forenklet beskrivelse av virkeligheten som programmet skal håndtere. En modell tar bare med det som er relevant for oppgaven (abstraksjon).

En enkel metode for å gå fra oppgavetekst til modell:

1. **Finn substantivene** i teksten (vare, kunde, ordre, lager). De er kandidater til klasser eller attributter.
2. **Avgjør hva som er klasser og hva som er attributter.** Har tingen egne data og egen oppførsel → klasse. Er det bare én verdi → attributt (pris er et attributt, ikke en klasse).
3. **Finn verbene** (selge, bestille, fylle på). De blir metoder i klassen som har dataene som trengs.
4. **Finn relasjonene**: hvem har hvem (komposisjon/assosiasjon), og hvem er en spesialisering av hvem (arv).
5. **Sjekk modellen mot kravene**: kan alle kravene løses med klassene du har?

**UML** (*Unified Modeling Language*) er et standard tegnespråk for programvaredesign. I et **klassediagram** tegnes hver klasse som en boks med tre felt:

```text
+---------------------------+
| Vare                      |   <- klassenavn
+---------------------------+
| - navn : String           |   <- attributter
| - pris : double           |      (- betyr private)
| - lager : int             |
+---------------------------+
| + selg(antall: int): bool |   <- metoder
| + lagerverdi(): double    |      (+ betyr public)
+---------------------------+
```

`-` betyr `private`, `+` betyr `public`. Typen skrives etter kolon.

**Relasjoner** tegnes som streker mellom boksene:

- **Arv**: strek med en hul, trekantet pilspiss mot superklassen (Matvare ──▷ Produkt).
- **Assosiasjon/komposisjon**: vanlig strek, ofte med **multiplisitet** i endene: `1` (nøyaktig én), `0..1` (ingen eller én), `*` eller `0..*` (mange). «En ordre har 1..* ordrelinjer; en ordrelinje hører til nøyaktig 1 ordre.» Komposisjon kan markeres med en fylt rombe ved «helheten».

Klassediagrammet er nyttig **før** koding (planlegging og diskusjon), **under** (felles oversikt i teamet) og **på eksamen** (du kan tegne og forklare strukturen raskt).

Vanlige modellfeil: å lage klasser av ting som bare er én verdi, å legge metoder i feil klasse, å bruke arv der det er «har-en», og å lage så mange klasser at modellen blir uoversiktlig.
%% definisjon
Objektorientert modellering er å beskrive et system som klasser med attributter, metoder og relasjoner. Et UML-klassediagram viser dette grafisk: klasser som bokser med navn, attributter og metoder, og relasjoner (arv, assosiasjon/komposisjon) med multiplisitet.
%% eksempel
**Oppgavetekst:** «Et bibliotek har mange bøker. Lånere kan låne bøker. En bok kan være utlånt til én låner.» Klasser: `Bibliotek`, `Bok`, `Laaner`. Bibliotek 1 —— * Bok (komposisjon). Laaner 0..1 —— * Bok (en låner kan ha mange bøker, en bok har null eller én låner). Metoder: `lanUt(bok, laaner)`, `leverInn(bok)`.
%% kode
Klassediagram som tekst (pseudonotasjon, ikke kode):

```text
Lager 1 ◆──── * Vare          (Lager har mange Varer)
Matvare ───▷ Vare            (Matvare arver fra Vare)

Lager
  - varer : ArrayList<Vare>
  + leggTil(v: Vare)
  + finnVare(navn: String): Vare
  + totalVerdi(): double
```
%% misforstaelser
- Ikke alle substantiver skal bli klasser – mange er bare attributter.
- UML er ikke programkode; det er en modell for å planlegge og kommunisere.
- Pilspissen i arv peker mot superklassen, ikke subklassen.
%% sensor
- Tegn et klassediagram for dette systemet og forklar det.
- Hvordan fant du ut hvilke klasser systemet skulle ha?
- Hva betyr tallene (multiplisiteten) på strekene?
%% sjekk
- Hva betyr `-` og `+` i et UML-klassediagram? :: `-` betyr private, `+` betyr public.
- Hva betyr multiplisiteten `1` og `*` på en strek mellom Ordre og Ordrelinje? :: En ordre har mange (*) ordrelinjer, og hver ordrelinje hører til nøyaktig én (1) ordre.
- Hvordan finner du kandidater til klasser og metoder i en oppgavetekst? :: Substantiver er kandidater til klasser/attributter, verb er kandidater til metoder.
