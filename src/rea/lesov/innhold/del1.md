%%% p-problem | Problemløsing og algoritmisk tenkning | MÅ | programmering
%% kobling: p-ipo, k-algoritmer, p-kodeforstaelse
%% hva
Programmering handler ikke først og fremst om å huske kommandoer. Det handler om å forstå et problem så godt at du kan beskrive løsningen steg for steg – så presist at en datamaskin kan utføre den. Dette kapitlet handler om *hvordan du tenker* før du skriver kode.
%% forklaring
**Algoritmisk tenkning** er evnen til å bryte et problem ned i små, presise steg. Datamaskinen gjetter ikke hva du mener; den gjør nøyaktig det du ber om, i den rekkefølgen du ber om det. Derfor må du selv avklare hva som skal skje i alle situasjoner – også når noe går galt.

En god arbeidsmåte er å stille seg sju spørsmål før man koder:

1. **Hva er målet?** Hva skal programmet faktisk løse?
2. **Hvilke data trenger jeg?** Hvilken input kommer inn, og hva må lagres?
3. **Hvilke steg må utføres?** I hvilken rekkefølge?
4. **Hvilke valg må programmet ta?** Her trenger du betingelser (`if`).
5. **Hva må gjentas?** Her trenger du løkker.
6. **Hva skal resultatet bli?** Hvilken output skal brukeren se?
7. **Hvordan kan jeg teste at løsningen virker?** Hvilke tilfeller må prøves?

Fire tankeverktøy går igjen i algoritmisk tenkning:

- **Dekomponering**: å dele et stort problem i mindre delproblemer. «Lag en nettbutikk» er for stort; «regn ut totalpris for én handlekurv» er håndterbart.
- **Mønstergjenkjenning**: å se at et delproblem ligner noe du har løst før. Å finne billigste vare og å finne eldste person er samme mønster: gå gjennom alle og husk den beste så langt.
- **Abstraksjon**: å fjerne detaljer som ikke betyr noe for løsningen. For et lagerprogram er varens navn, pris og antall viktig – fargen på esken er det ikke.
- **Algoritmer**: å beskrive løsningen som en avgrenset, trinnvis framgangsmåte.

Når du forklarer muntlig på eksamen, vil sensor gjerne høre at du **planlegger før du koder**: at du kan si hva input og output er, beskrive stegene med pseudokode og vite hvordan du vil teste. Det viser at du forstår problemet – ikke bare at du kan skrive syntaks.

> HUSK: Det er helt vanlig å skrive løsningen med vanlige ord eller pseudokode først. Først når logikken er riktig, oversetter du den til et programmeringsspråk.
%% definisjon
Algoritmisk tenkning er å analysere et problem, dele det opp i mindre delproblemer og beskrive en presis, trinnvis løsning som kan gjennomføres av en datamaskin.
%% eksempel
**Problem:** En nettbutikk vil vise totalprisen for en handlekurv.

- Mål: vise riktig totalpris.
- Data: en liste med varer, hver med pris og antall.
- Steg: start med sum 0, gå gjennom alle varene, legg til pris × antall.
- Valg: hvis antall er negativt, er input ugyldig.
- Gjentakelse: én gang per vare i kurven.
- Resultat: totalprisen vises.
- Test: tom kurv (0 kr), én vare, flere varer, ugyldig antall.
%% kode
Pseudokode (ikke kjørbar kode – den viser logikken):

```text
sum ← 0
FOR hver vare i handlekurven
    HVIS vare.antall < 0
        gi feilmelding og stopp
    sum ← sum + vare.pris * vare.antall
SLUTT FOR
vis sum
```
%% misforstaelser
- «Programmering er å kunne mange kommandoer.» Nei – det viktigste er å forstå problemet og logikken. Syntaks kan slås opp.
- «Jeg begynner å kode med en gang, så ser jeg.» Det gir ofte rotete kode og logiske feil. Planlegg først, særlig på eksamen.
- «Datamaskinen skjønner hva jeg mener.» Den gjør nøyaktig det du skriver – ikke det du mente.
%% sensor
- Hvordan gikk du fram for å løse oppgaven før du begynte å kode?
- Kan du dele dette problemet opp i mindre delproblemer?
- Hvilke situasjoner må programmet ditt håndtere som ikke er det «normale» tilfellet?
%% sjekk
- Nevn minst fire av spørsmålene du bør stille deg før du koder. :: Hva er målet, hvilke data trengs (input), hvilke steg, hvilke valg (if), hva må gjentas (løkker), hva er resultatet (output), og hvordan tester jeg det.
- Hva betyr dekomponering? :: Å dele et stort problem opp i mindre, håndterbare delproblemer som kan løses hver for seg.
- Hvorfor er abstraksjon nyttig? :: Fordi du fjerner detaljer som ikke betyr noe for løsningen, slik at du kan konsentrere deg om dataene og stegene som faktisk trengs.

%%% p-ipo | Input, behandling og output | MÅ | programmering
%% kobling: p-problem, p-variabler, p-funksjoner
%% hva
Nesten alle programmer kan beskrives med tre ord: **input → behandling → output**. Programmet tar imot data, gjør noe med dem, og produserer et resultat. Modellen er et enkelt, men svært nyttig verktøy for å forstå og forklare et program.
%% forklaring
**Input** er data programmet mottar. Det kan komme fra en bruker som skriver i et skjema, fra en fil, fra en database, fra en sensor eller fra en annen tjeneste via et API. I et kassasystem er varens pris og antall input.

**Behandling** er det programmet gjør med dataene: beregninger, sammenligninger, valg, sortering, filtrering eller lagring. I kassasystemet er behandlingen å multiplisere pris med antall og kanskje trekke fra rabatt.

**Output** er resultatet programmet produserer: tekst på skjermen, en fil som lagres, en melding som sendes, eller en verdi som returneres til en annen del av programmet. I kassasystemet er totalprisen på kvitteringen output.

Modellen hjelper deg på flere måter:

- **Når du planlegger**: Du avklarer hva som kommer inn og hva som skal ut, før du tenker på hvordan behandlingen gjøres.
- **Når du tester**: Et testtilfelle er i praksis «gitt denne inputen, forventer jeg denne outputen».
- **Når du forklarer muntlig**: Du kan raskt gi sensor oversikt: «Programmet tar inn …, regner ut …, og viser …».

Legg merke til at output fra én del av et program ofte er input til en annen. En metode som returnerer totalpris, gir output som så brukes som input i en metode som legger på moms. Store systemer er kjeder av slike steg.

Input fra brukere må alltid behandles med forsiktighet. Brukeren kan skrive bokstaver der programmet venter tall, la et felt stå tomt eller skrive et negativt antall. Derfor hører **validering** (kontroll av input) med i behandlingen. I Java kan input fra tastaturet leses med `Scanner`, og output skrives med `System.out.println`.

> EKSAMEN: Start gjerne en muntlig forklaring av et program med «input, behandling, output». Det gir sensor et tydelig overblikk på få sekunder.
%% definisjon
Input er data programmet mottar, behandling er operasjonene og valgene programmet utfører på dataene, og output er resultatet programmet produserer.
%% eksempel
**Brukerregistrering på en nettside**

- Input: navn, e-post og passord fra et skjema.
- Behandling: kontrollere at feltene ikke er tomme og at e-posten har riktig format, hashe passordet, lagre brukeren.
- Output: meldingen «Bruker opprettet» – eller en feilmelding hvis noe var ugyldig.
%% kode
Java (treningsspråket i appen):

```java
import java.util.Scanner;

public class Kasse {
    public static void main(String[] args) {
        Scanner inn = new Scanner(System.in);
        System.out.print("Pris: ");
        double pris = inn.nextDouble();          // input
        System.out.print("Antall: ");
        int antall = inn.nextInt();              // input
        double total = pris * antall;            // behandling
        System.out.println("Totalpris: " + total); // output
    }
}
```
%% misforstaelser
- «Output er bare det som vises på skjermen.» Output kan også være en returverdi, en fil eller data som sendes videre.
- «Input kommer alltid fra tastaturet.» Input kan også komme fra filer, databaser, sensorer og andre tjenester.
- «Input kan stoles på.» Nei – input fra brukere må valideres.
%% sensor
- Hva er input, behandling og output i programmet ditt?
- Hva skjer hvis brukeren skriver noe ugyldig som input?
- Kan output fra én metode være input til en annen? Gi et eksempel.
%% sjekk
- Hva er input, behandling og output i en app som regner ut BMI? :: Input: vekt og høyde. Behandling: vekt delt på høyde i andre. Output: BMI-verdien (og eventuelt en kategori) som vises.
- Hvorfor hører validering hjemme i behandlingen? :: Fordi input kan være ugyldig (tomt, feil type, negativt). Programmet må kontrollere input før det brukes, ellers kan resultatet bli feil eller programmet krasje.

%%% p-variabler | Variabler, tilordning, datatyper og konvertering | MÅ | programmering
%% kobling: p-operatorer, p-ipo, p-lister
%% hva
Et program må kunne huske verdier underveis: en pris, et navn, et antall. Til det bruker vi **variabler**. Hver verdi har også en **datatype** som avgjør hva slags verdi det er og hva du kan gjøre med den.
%% forklaring
En **variabel** er et navngitt sted i programmet der en verdi lagres. Tenk på den som en merket boks: navnet står på utsiden, verdien ligger inni. Variabelen kan få en ny verdi senere – derav navnet «variabel».

**Tilordning** betyr å legge en verdi i variabelen. I Java (og mange andre språk) skrives det med `=`:

```java
int antall = 5;      // deklarasjon + tilordning
antall = antall + 2; // ny tilordning: høyresiden regnes ut først (5 + 2), så lagres 7
```

Den andre linjen er ikke en matematisk likning. Den betyr: «ta verdien som ligger i `antall`, legg til 2, og lagre resultatet i `antall`». Høyresiden regnes alltid ut først.

En **datatype** beskriver hva slags verdi noe er, og hvilke operasjoner som gir mening. De vanligste:

| Type (Java) | Betydning | Eksempel |
|---|---|---|
| `int` | heltall | `4`, `-12` |
| `double` | desimaltall | `29.90` |
| `String` | tekst | `"Kaffe"` |
| `boolean` | sann/usann | `true`, `false` |

Det gir mening å gange to tall, men ikke å gange to tekster. Derfor betyr datatypen noe. I Java må typen deklareres når variabelen lages; i Python bestemmes typen av verdien. Ideen er den samme.

En **konstant** er en verdi som etter hensikten ikke skal endres, for eksempel en momssats. I Java brukes `final`: `final double MOMS = 0.25;`. Konstanter gjør koden lettere å lese og endre – satsen står ett sted.

**Typekonvertering** betyr å gjøre en verdi om til en annen type. Input fra et tekstfelt er tekst, selv om brukeren skriver et tall. Teksten `"5"` må konverteres til tallet 5 før du kan regne: `Integer.parseInt("5")`. Går det andre veien, kan tall slås sammen med tekst: `"Antall: " + 5` gir teksten `"Antall: 5"`. Hvis teksten ikke er et gyldig tall, får du en kjøretidsfeil – derfor må input valideres.

Pass på **heltallsdivisjon** i Java: `7 / 2` gir `3`, fordi begge er `int`. `7 / 2.0` gir `3.5`.

Gode **variabelnavn** forklarer innholdet: `totalPris` er bedre enn `x`.
%% definisjon
En variabel er et navngitt lagringssted for en verdi som kan endres underveis. Datatypen bestemmer hva slags verdi variabelen kan ha og hvilke operasjoner som er gyldige. Tilordning betyr å lagre en verdi i en variabel.
%% eksempel
Et lagerprogram skal lagre én vare: `String navn = "Melk";`, `double pris = 24.90;`, `int lager = 12;`, `boolean tilgjengelig = lager > 0;`. Hver variabel har en type som passer til innholdet: navn er tekst, pris er desimaltall, lagerantall er heltall, og tilgjengelighet er sann/usann.
%% kode
```java
final double MOMS = 0.25;              // konstant
String tekst = "3";                     // f.eks. input fra et tekstfelt
int antall = Integer.parseInt(tekst);   // konvertering: tekst -> heltall
double pris = 40.0;
double total = pris * antall * (1 + MOMS);
System.out.println("Total med moms: " + total); // 150.0
```
%% misforstaelser
- `antall = antall + 1` er ikke en umulig likning – det er en tilordning der høyresiden regnes ut først.
- `"5" + 5` gir teksten `"55"` i Java, ikke tallet 10. Tekst og tall oppfører seg ulikt.
- `7 / 2` blir `3` med heltall i Java. Bruk desimaltall når du trenger desimaler.
- En variabel er ikke det samme som en verdi: variabelen er «boksen», verdien er innholdet.
%% sensor
- Hvorfor valgte du den datatypen for denne variabelen?
- Hva er forskjellen på en variabel og en konstant?
- Hva skjer hvis brukeren skriver bokstaver der programmet venter et tall?
- Hva betyr `antall = antall + 1`?
%% sjekk
- Hvilke datatyper passer til varenavn, pris, lagerantall og om varen er tilgjengelig? :: Varenavn: tekst (`String`). Pris: desimaltall (`double`). Lagerantall: heltall (`int`). Tilgjengelig: boolsk (`boolean`).
- `antall = 3;` deretter `antall = antall * 2 + 1;`. Hva er `antall`? :: 7. Høyresiden regnes først: 3 * 2 + 1 = 7, og resultatet lagres i `antall`.
- Hvorfor må input fra et tekstfelt ofte konverteres? :: Fordi input kommer som tekst. For å regne med det må det gjøres om til et tall, f.eks. med `Integer.parseInt`. Ugyldig tekst gir kjøretidsfeil, så input bør valideres.

%%% p-operatorer | Operatorer, sammenligninger og boolske uttrykk | MÅ | programmering
%% kobling: p-variabler, p-betingelser, p-lokker
%% hva
Operatorer er symbolene som lar programmet regne, sammenligne og kombinere betingelser. Sammenligninger gir en **boolsk verdi** – sann eller usann – og det er dette som lar programmet ta valg.
%% forklaring
Det finnes tre grupper operatorer du må kjenne.

**Aritmetiske operatorer** regner med tall: `+` (pluss), `-` (minus), `*` (ganger), `/` (dele) og `%` (modulo – resten etter heltallsdivisjon). Modulo er nyttig: `tall % 2 == 0` betyr at tallet er partall. `17 % 5` er 2, fordi 17 = 3 · 5 + 2. Vanlig regnerekkefølge gjelder: `2 + 3 * 4` er 14, ikke 20. Bruk parenteser for å være tydelig.

**Sammenligningsoperatorer** sammenligner to verdier og gir `true` eller `false`:

| Operator | Betyr | Eksempel (lager = 3) |
|---|---|---|
| `==` | lik | `lager == 3` → true |
| `!=` | ikke lik | `lager != 0` → true |
| `>` / `<` | større / mindre enn | `lager > 5` → false |
| `>=` / `<=` | større/mindre eller lik | `lager >= 3` → true |

**Logiske operatorer** kombinerer boolske uttrykk:

- **OG** (`&&` i Java): sant bare hvis *begge* sider er sanne. `alder >= 18 && harBillett`.
- **ELLER** (`||`): sant hvis *minst én* side er sann. `erAdmin || erEier`.
- **IKKE** (`!`): snur sannhetsverdien. `!erUtsolgt`.

Et **boolsk uttrykk** er et uttrykk som har verdien sann eller usann. Det kan lagres i en variabel: `boolean kanSelge = lager > 0 && !erSperret;`. Slike variabler gjør koden lettere å lese.

Den vanligste feilen er å blande **tilordning** (`=`) og **sammenligning** (`==`). `lager = 0` lagrer 0 i lager; `lager == 0` spør om lager er 0. I Java sammenlignes tekstinnhold med `.equals()`: `navn.equals("Melk")` – ikke `navn == "Melk"`, som sammenligner om det er samme objekt i minnet.

En annen vanlig feil er feil grenser: `>` og `>=` gir ulike svar akkurat på grensen. Skal en vare med 0 på lager kunne selges? `lager > 0` sier nei, `lager >= 0` sier ja. Slike detaljer er grunnen til at vi tester grenseverdier.
%% definisjon
En operator er et symbol som utfører en operasjon på verdier. Sammenligningsoperatorer gir en boolsk verdi (sann/usann), og logiske operatorer (OG, ELLER, IKKE) kombinerer boolske uttrykk.
%% eksempel
En nettbutikk gir fri frakt hvis handlekurven er over 500 kr **eller** kunden er medlem: `boolean friFrakt = sum > 500 || erMedlem;`. En billettautomat lar deg kjøpe ungdomsbillett hvis alder er minst 16 **og** under 20: `alder >= 16 && alder < 20`.
%% kode
```java
int lager = 3;
boolean erSperret = false;
System.out.println(lager > 0);                 // true
System.out.println(lager % 2 == 0);            // false (3 er oddetall)
boolean kanSelge = lager > 0 && !erSperret;
System.out.println(kanSelge);                  // true
String navn = "Melk";
System.out.println(navn.equals("Melk"));       // true – riktig måte å sammenligne tekst i Java
```
%% misforstaelser
- `=` og `==` er ikke det samme: tilordning vs. sammenligning.
- OG krever at begge er sanne; ELLER krever bare én. Mange bytter om på disse når de leser krav.
- I Java sammenlignes tekst med `.equals()`, ikke `==`.
- `%` er ikke prosent, men rest etter divisjon.
%% sensor
- Hva er en boolsk verdi, og hvor brukes den?
- Hva er forskjellen på `=` og `==`?
- Hvordan ville du sjekket om et tall er partall?
%% sjekk
- Hva blir `17 % 5`? :: 2, fordi 17 = 3 · 5 + 2. Modulo gir resten.
- `alder = 17`, `harBillett = true`. Hva blir `alder >= 18 && harBillett`? :: false. OG krever at begge er sanne, og `alder >= 18` er usant.
- Hva er forskjellen på `lager > 0` og `lager >= 0`? :: `lager > 0` er usant når lager er 0; `lager >= 0` er sant når lager er 0. Forskjellen gjelder akkurat grenseverdien.

%%% p-betingelser | Betingelser: if, else if og else | MÅ | programmering
%% kobling: p-operatorer, p-lokker, k-validering
%% hva
Betingelser lar programmet **velge** hva det skal gjøre. Uten betingelser ville et program gjøre nøyaktig det samme hver gang, uansett input. Med `if` kan det reagere på situasjonen: er varen på lager, er passordet riktig, er input gyldig?
%% forklaring
En `if`-setning undersøker et boolsk uttrykk – en **betingelse**. Hvis betingelsen er sann, kjøres kodeblokken under. Hvis den er usann, hoppes blokken over.

```java
if (lager > 0) {
    System.out.println("Varen kan selges");
}
```

Med `else` angir du hva som skal skje når betingelsen er usann. Da kjøres *nøyaktig én* av de to blokkene:

```java
if (lager > 0) {
    System.out.println("Varen kan selges");
} else {
    System.out.println("Utsolgt");
}
```

Når det finnes flere tilfeller, brukes `else if` (i Python `elif`). Betingelsene sjekkes **ovenfra og ned**, og bare den første som er sann, kjøres. Resten hoppes over. Derfor betyr rekkefølgen mye:

```java
if (poeng >= 90) {
    karakter = "A";
} else if (poeng >= 70) {
    karakter = "B";
} else {
    karakter = "C";
}
```

Hvis `poeng` er 95, er både `>= 90` og `>= 70` sanne – men bare den første blokken kjøres. Hadde du sjekket `>= 70` først, ville 95 poeng gitt B. Det er en typisk **logisk feil**.

Betingelser er også grunnlaget for **validering**: «hvis antall er negativt, vis feilmelding; ellers registrer salget». En god løsning tenker gjennom alle grener: normalt tilfelle, grensetilfelle og ugyldig input.

Betingelser kan **nøstes** (en `if` inni en annen), men dypt nøstede betingelser blir vanskelige å lese. Ofte kan du kombinere med `&&`/`||` eller avslutte tidlig med `return` når input er ugyldig.

Når du tester en betingelse, må du teste *hver gren*: et tilfelle der betingelsen er sann, et der den er usann, og verdien akkurat på grensen.

Betingelser finnes i alle programmeringsspråk, men skrivemåten varierer: Java bruker parenteser og krøllparenteser (`if (x > 0) { ... }`), mens Python bruker kolon og innrykk (`if x > 0:`). Logikken er den samme.
%% definisjon
En betingelse (if-setning) lar programmet velge hvilken kodeblokk som skal kjøres, basert på om et boolsk uttrykk er sant eller usant. `else if` håndterer flere tilfeller, og `else` håndterer alt som ikke ble fanget opp.
%% eksempel
**Salg i et lagersystem:** Hvis ønsket antall er mindre enn eller lik null → «ugyldig antall». Ellers hvis ønsket antall er større enn lageret → «ikke nok på lager». Ellers → trekk fra lageret og bekreft salget. Tre grener: ugyldig input, for stort salg og normalt salg.
%% kode
```java
int lager = 5;
int onsket = 7;
if (onsket <= 0) {
    System.out.println("Ugyldig antall");
} else if (onsket > lager) {
    System.out.println("Ikke nok på lager");
} else {
    lager = lager - onsket;
    System.out.println("Solgt. Igjen: " + lager);
}
// Utskrift: Ikke nok på lager
```
%% misforstaelser
- Flere `if`-er etter hverandre er ikke det samme som `if / else if`: separate `if`-er sjekkes alle, mens i en `else if`-kjede kjøres bare den første sanne.
- Rekkefølgen i en `else if`-kjede betyr mye – den strengeste betingelsen må ofte stå først.
- `else` har ingen betingelse; den fanger alt som ikke passet over.
%% sensor
- Hvorfor brukte du `else if` her og ikke bare flere `if`-er?
- Hva skjer hvis du bytter rekkefølgen på betingelsene?
- Hvilke tilfeller må du teste for å være sikker på at betingelsen virker?
%% sjekk
- `poeng = 75`. Kjeden sjekker `>= 90` → A, `>= 70` → B, ellers C. Hva blir karakteren? :: B. `>= 90` er usant, `>= 70` er sant, så B-grenen kjøres og resten hoppes over.
- Hva skjer hvis du sjekker `poeng >= 70` før `poeng >= 90`? :: Alle med 90 eller mer får B, fordi den første sanne betingelsen (`>= 70`) kjøres. Det er en logisk feil.
- Hvilke tre grener bør et salg minst ha? :: Ugyldig antall (null/negativt), ikke nok på lager, og normalt salg der lageret oppdateres.

%%% p-lokker | Løkker: for og while | MÅ | programmering
%% kobling: p-lister, p-betingelser, p-kodeforstaelse
%% hva
En **løkke** gjentar en kodeblokk. I stedet for å skrive samme kode 20 ganger for 20 varer, skriver du den én gang og lar løkken gjenta den. Løkker er en av de viktigste byggesteinene i all programmering.
%% forklaring
Det finnes to hovedtyper løkker.

**For-løkken** brukes når du vet hvor mange ganger noe skal gjentas, eller når du skal gå gjennom alle elementene i en samling. En klassisk tellende for-løkke i Java har tre deler: startverdi, betingelse og oppdatering.

```java
for (int i = 0; i < 5; i++) {
    System.out.println(i);
}
// Skriver 0, 1, 2, 3, 4
```

Les den slik: «start med `i = 0`; så lenge `i < 5`, kjør blokken; øk `i` med 1 etter hver runde». Løkken kjører 5 ganger. Legg merke til at 5 ikke skrives ut – når `i` blir 5, er betingelsen usann.

Java har også en **for-each-løkke** som går gjennom alle elementer i en samling uten indeks: `for (double p : priser) { ... }`. Den er enkel og trygg når du bare skal lese hvert element.

**While-løkken** gjentar *så lenge en betingelse er sann*. Den brukes når du ikke vet på forhånd hvor mange runder som trengs: spør brukeren til input er gyldig, kjør spillet til spilleren taper, les linjer til filen er slutt.

```java
int lager = 10;
while (lager > 0) {
    lager = lager - 3;
}
System.out.println(lager); // -2
```

I en while-løkke må noe inni løkken endre betingelsen. Ellers får du en **uendelig løkke** – programmet blir aldri ferdig og henger.

Et svært vanlig mønster er **akkumulator**: en variabel som samler opp et resultat gjennom løkken. Summen starter på 0 *før* løkken, og hver runde legger til et bidrag. Starter du summen inni løkken, nullstilles den hver runde – en klassisk logisk feil.

Et annet vanlig mønster er **teller**: tell hvor mange elementer som oppfyller en betingelse (`if` inni løkken).

Hvordan velger du? Bruk `for` når antallet er kjent eller du går gjennom en liste. Bruk `while` når gjentakelsen avhenger av en betingelse som kan endre seg underveis.
%% definisjon
En løkke gjentar en kodeblokk. En for-løkke brukes typisk når antall gjentakelser er kjent eller når man går gjennom en samling; en while-løkke gjentar så lenge en betingelse er sann.
%% eksempel
Et lagerprogram skal finne total lagerverdi: gå gjennom alle varene med en for-løkke og legg til pris × antall i en sum. Et innloggingsskjema skal spørre om PIN til den er riktig, maks tre forsøk: en while-løkke som fortsetter så lenge PIN er feil og forsøk < 3.
%% kode
```java
double[] priser = {20.0, 35.5, 10.0};
double sum = 0;                 // akkumulator – startes FØR løkken
int dyre = 0;                   // teller
for (int i = 0; i < priser.length; i++) {
    sum = sum + priser[i];
    if (priser[i] > 15) {
        dyre++;
    }
}
System.out.println(sum);   // 65.5
System.out.println(dyre);  // 2
```
%% misforstaelser
- `i < 5` gir 5 runder (0–4), ikke 6. `i <= 5` gir 6 runder. Mange bommer med én («off by one»).
- Summen må starte *før* løkken, ellers nullstilles den hver runde.
- En while-løkke stopper ikke av seg selv – noe i løkken må gjøre betingelsen usann.
- `for` og `while` kan ofte løse samme problem; valget handler om hva som er tydeligst.
%% sensor
- Hvorfor valgte du en for-løkke og ikke en while-løkke her?
- Hva er en uendelig løkke, og hvordan unngår du den?
- Hvor mange ganger kjører denne løkken?
- Hvorfor står `sum = 0` før løkken?
%% sjekk
- Hvor mange ganger kjører `for (int i = 1; i <= 4; i++)`? :: 4 ganger: i = 1, 2, 3, 4.
- Gi et eksempel der while passer bedre enn for. :: Når antall gjentakelser ikke er kjent på forhånd, f.eks. spør brukeren om input til den er gyldig, eller la et spill gå til spilleren taper.
- Hva er en akkumulator? :: En variabel som samler opp et resultat gjennom en løkke, f.eks. en sum som starter på 0 før løkken og får et bidrag hver runde.

%%% p-lister | Lister/arrayer, indeksering og gjennomløping | MÅ | programmering
%% kobling: p-lokker, p-variabler, d-data
%% hva
Når et program skal håndtere mange verdier av samme slag – 50 varer, 30 elever, 1000 målinger – er det upraktisk med én variabel per verdi. En **liste** (eller **array**) lagrer mange verdier i én struktur, slik at du kan behandle dem med en løkke.
%% forklaring
En **array** i Java har fast lengde som bestemmes når den lages: `int[] lager = {12, 0, 5};`. En **liste** (`ArrayList`) kan vokse og krympe: du kan legge til og fjerne elementer underveis. Ideen er den samme: én variabel som holder mange elementer **i en bestemt rekkefølge**.

Hvert element har en **indeks** – posisjonen i listen. I Java, Python og JavaScript starter indeksen på **0**. En liste med 3 elementer har indeksene 0, 1 og 2. Det siste elementet har indeks `lengde - 1`.

```java
String[] varer = {"Melk", "Brød", "Ost"};
System.out.println(varer[0]);        // Melk
System.out.println(varer.length);    // 3
System.out.println(varer[varer.length - 1]); // Ost
```

Prøver du å hente en indeks som ikke finnes (for eksempel `varer[3]`), får du en **kjøretidsfeil** – i Java `ArrayIndexOutOfBoundsException`. Dette er en av de vanligste feilene i programmering.

**Gjennomløping** betyr å gå gjennom alle elementene, nesten alltid med en løkke. Med indeks: `for (int i = 0; i < varer.length; i++)`. Uten indeks (for-each): `for (String v : varer)`. Bruk indeks når du trenger posisjonen; bruk for-each når du bare trenger verdien.

Tre algoritmemønstre går igjen med lister:

1. **Summer/tell**: start på 0 og legg til eller tell opp for hvert element.
2. **Finn største/minste**: anta at det første elementet er best, og oppdater hvis et senere element er bedre.
3. **Søk**: gå gjennom til du finner elementet som oppfyller betingelsen – eller rapporter at det ikke finnes.

I en `ArrayList` brukes metoder: `liste.add("Egg")`, `liste.get(0)`, `liste.size()`, `liste.remove(0)`. Merk at en `ArrayList` bare kan holde objekter, så tall skrives som `ArrayList<Integer>`.

I objektorientert kode inneholder lister ofte **objekter**: `ArrayList<Vare> varer`. Da kan hvert element ha navn, pris og lagerantall samlet – i stedet for tre parallelle lister som lett kommer i utakt.

En liste er ikke det samme som en enkeltvariabel: en enkeltvariabel holder én verdi, en liste holder mange og har en lengde.
%% definisjon
En liste eller array er en datastruktur som lagrer flere elementer i en bestemt rekkefølge. Hvert element hentes med en indeks, som i Java starter på 0. En array har fast lengde; en ArrayList kan endre størrelse.
%% eksempel
En nettbutikk lagrer prisene i handlekurven i en liste `[199.0, 49.5, 20.0]`. Totalprisen finnes med en løkke som summerer alle elementene. Den dyreste varen finnes ved å starte med første pris og oppdatere hver gang en høyere pris dukker opp.
%% kode
```java
import java.util.ArrayList;

ArrayList<Integer> lager = new ArrayList<>();
lager.add(12);
lager.add(0);
lager.add(5);
int storst = lager.get(0);
for (int antall : lager) {
    if (antall > storst) {
        storst = antall;
    }
}
System.out.println("Størst lager: " + storst); // 12
System.out.println("Antall varer: " + lager.size()); // 3
```
%% misforstaelser
- Første element har indeks 0, ikke 1.
- Siste gyldige indeks er `lengde - 1`. `i <= liste.length` i løkken gir indeksfeil.
- En array i Java kan ikke vokse; bruk `ArrayList` hvis antallet endrer seg.
- `.length` (array) og `.size()` (ArrayList) er ikke det samme i Java.
%% sensor
- Hvorfor bruker du en liste her i stedet for flere variabler?
- Hva skjer hvis du bruker en indeks som ikke finnes?
- Hvordan ville du funnet den dyreste varen i listen?
%% sjekk
- En liste har 5 elementer. Hvilken indeks har det siste? :: 4. Indeksene er 0–4, fordi de starter på 0.
- Beskriv algoritmen for å finne største verdi i en liste. :: Sett «største» til første element. Gå gjennom resten; hvis et element er større enn «største», oppdater «største». Til slutt holder variabelen den største verdien.
- Hvilken feiltype får du av `varer[3]` når listen har tre elementer? :: En kjøretidsfeil (indeksfeil, i Java `ArrayIndexOutOfBoundsException`), fordi gyldige indekser er 0–2.

%%% p-funksjoner | Funksjoner/metoder, parametere, argumenter og returverdi | MÅ | programmering
%% kobling: k-gjenbruk, o-attributt, k-testing
%% hva
En **funksjon** (i Java kalt **metode**) er en navngitt kodeblokk som gjør én avgrenset oppgave. Du kan kalle den så mange ganger du vil. Funksjoner er det viktigste verktøyet for å gjøre kode oversiktlig, gjenbrukbar og testbar.
%% forklaring
Tenk på en funksjon som en liten maskin: du putter noe inn, den gjør jobben sin, og den gir noe tilbake. I Java ser det slik ut:

```java
static double beregnTotal(double pris, int antall) {
    return pris * antall;
}
```

Her er de viktigste ordene:

- **Funksjonsdefinisjon**: koden over, der funksjonen lages. Den kjøres ikke før noen kaller den.
- **Parametere**: variablene i parentesen i definisjonen (`pris` og `antall`). De er plassholdere for verdier som kommer inn.
- **Funksjonskall**: når funksjonen brukes: `beregnTotal(50, 3)`.
- **Argumenter**: de konkrete verdiene som sendes inn i kallet (`50` og `3`). Argumentene kopieres inn i parameterne.
- **Returverdi**: verdien funksjonen sender tilbake med `return`. Her 150.0. `return` avslutter også funksjonen med en gang.
- **Returtype**: i Java står typen foran navnet (`double`). `void` betyr at funksjonen ikke returnerer noe.

**Return er ikke det samme som print.** `System.out.println` viser noe til brukeren, men verdien forsvinner for resten av programmet. `return` gir verdien tilbake til den som kalte funksjonen, slik at den kan brukes videre: lagres, sammenlignes eller sendes til en annen funksjon. En god regel: la beregningsfunksjoner *returnere* svaret, og la en annen del av programmet bestemme om det skal skrives ut.

**Hvorfor bruke funksjoner?**

1. **Gjenbruk**: samme kode trenger ikke kopieres flere steder. Retter du en feil, rettes den alle steder.
2. **Oversikt**: hovedprogrammet blir en lesbar oppskrift: `les input → beregn total → vis kvittering`.
3. **Testbarhet**: en funksjon med input og returverdi kan testes alene: `beregnTotal(50, 3)` skal gi 150.
4. **Abstraksjon**: den som bruker funksjonen trenger ikke vite hvordan den virker inni.

Variabler som lages inni en funksjon, er **lokale** – de finnes bare der (se *scope*). En **metode** er en funksjon som hører til en klasse eller et objekt, som `vare.selg(2)`. I Java er alle funksjoner metoder fordi de ligger i en klasse; `static` betyr at metoden ikke trenger et objekt.

Et godt funksjonsnavn er et verb som beskriver hva den gjør: `beregnTotal`, `finnVare`, `erGyldigEpost`.
%% definisjon
En funksjon/metode er en navngitt, avgrenset kodeblokk som utfører én oppgave. Parametere er variablene i definisjonen, argumenter er verdiene som sendes inn ved kallet, og returverdien er resultatet funksjonen sender tilbake med `return`.
%% eksempel
I en nettbutikk kalles `beregnTotal(pris, antall)` for hver linje i handlekurven. Resultatet brukes videre av `leggPaMoms(total)` og til slutt vises det på kvitteringen. Hver metode gjør én ting og kan testes for seg.
%% kode
```java
public class Kasse {
    static double beregnTotal(double pris, int antall) { // parametere: pris, antall
        return pris * antall;                              // returverdi
    }
    public static void main(String[] args) {
        double t = beregnTotal(50, 3);                     // argumenter: 50, 3
        double medMoms = t * 1.25;                         // returverdien brukes videre
        System.out.println("Total: " + t);                 // Total: 150.0
        System.out.println("Med moms: " + medMoms);        // Med moms: 187.5
    }
}
```
%% misforstaelser
- Parameter og argument er ikke det samme: parameteren står i definisjonen, argumentet er verdien i kallet.
- `println` inni en funksjon er ikke en returverdi. Verdien kan ikke brukes videre.
- En funksjon gjør ingenting før den kalles.
- Kode etter `return` i samme blokk kjøres ikke.
%% sensor
- Hvorfor laget du en egen metode for dette?
- Hva er forskjellen på parameter og argument?
- Hvorfor returnerer metoden verdien i stedet for å skrive den ut?
- Hvordan ville du testet denne metoden?
%% sjekk
- I `beregnTotal(50, 3)`: hva er argumentene, og hva er returverdien? :: Argumentene er 50 og 3. Returverdien er 150.0 (pris × antall).
- Hva er forskjellen på `return` og `println`? :: `return` gir verdien tilbake til koden som kalte funksjonen, slik at den kan brukes videre. `println` viser bare verdien på skjermen.
- Nevn tre grunner til å bruke funksjoner. :: Gjenbruk (slipper å kopiere kode), oversikt/lesbarhet, og at hver funksjon kan testes for seg.

%%% p-kodeforstaelse | Kodeforståelse: følg verdier, rekkefølge og forventet output | MÅ | programmering
%% kobling: p-lokker, k-feilsok, k-testing
%% hva
På eksamen kan du bli bedt om å lese kode og forklare hva den gjør, eller forutsi hva den skriver ut. Det krever at du kan **spore** koden: følge verdiene til variablene linje for linje, slik datamaskinen gjør.
%% forklaring
Datamaskinen kjører koden **én linje om gangen, ovenfra og ned** – med tre unntak: betingelser hopper over blokker, løkker går tilbake og gjentar, og funksjonskall hopper inn i funksjonen og tilbake igjen.

Den sikreste teknikken er en **sporingstabell** (*trace table*): én kolonne per variabel, og én ny rad hver gang en verdi endres. Ikke gjør det i hodet – skriv det ned.

Eksempel:

```java
int sum = 0;
for (int i = 1; i <= 3; i++) {
    sum = sum + i * 2;
}
System.out.println(sum);
```

| Steg | i | sum |
|---|---|---|
| start | – | 0 |
| runde 1 | 1 | 2 |
| runde 2 | 2 | 6 |
| runde 3 | 3 | 12 |

Output: `12`.

Slik går du fram:

1. **Finn startverdiene.** Hva er variablene før noe skjer?
2. **Les én linje om gangen.** Ved tilordning: regn ut høyresiden med *nåværende* verdier, og oppdater tabellen.
3. **Ved betingelser:** regn ut betingelsen og følg bare den grenen som er sann.
4. **Ved løkker:** sjekk betingelsen før hver runde. Skriv én rad per runde. Stopp når betingelsen blir usann.
5. **Ved utskrift:** noter nøyaktig hva som skrives, i riktig rekkefølge.

Vanlige feller: å glemme at betingelsen sjekkes *før* hver runde, å telle én runde for mye eller for lite, å bruke den gamle verdien etter at variabelen er oppdatert, og heltallsdivisjon (`7 / 2` er 3 i Java).

Når du **forklarer kode muntlig**, start med helheten («Koden summerer de doble verdiene av 1 til 3») og gå deretter linje for linje. Bruk fagord: «variabelen `sum` er en akkumulator som starter på 0», «løkken kjører tre ganger», «betingelsen er usann, så else-grenen kjøres».

Kodeforståelse henger tett sammen med feilsøking: når du kan forutsi hva koden *skal* gjøre, ser du raskere hvor den gjør noe annet.
%% definisjon
Kodeforståelse er å kunne lese kode og forutsi hva den gjør ved å følge kontrollflyten (rekkefølge, valg, gjentakelse og funksjonskall) og variabelverdiene steg for steg, for eksempel med en sporingstabell.
%% eksempel
Sensor viser en metode som finner laveste pris i en liste og spør: «Hva skrives ut hvis listen er `{40, 25, 60}`?» Du lager en sporingstabell med `minst` og elementet som sjekkes: 40 → 25 → 25. Svar: 25 – og du kan forklare hvorfor.
%% kode
```java
int x = 10;
int y = 3;
if (x > 5) {
    y = y + x;     // y blir 13
} else {
    y = 0;
}
x = x - y;         // x blir 10 - 13 = -3
System.out.println(x + " " + y); // -3 13
```
%% misforstaelser
- Å lese koden «slik den burde virke» i stedet for slik den faktisk står.
- Å bruke gamle verdier etter at en variabel er endret.
- Å glemme at en løkke sjekker betingelsen før hver runde – og at den siste verdien ikke alltid kjøres.
- Å tro at begge grenene i en if/else kjøres.
%% sensor
- Forklar hva denne koden gjør, linje for linje.
- Hva blir output hvis vi endrer startverdien til …?
- Hvor mange ganger kjører løkken?
%% sjekk
- `int a = 4; int b = a * 2; a = b - 1;` Hva er a og b? :: a = 7 og b = 8. Først blir b = 8, deretter a = 8 - 1 = 7.
- Hva er en sporingstabell? :: En tabell med én kolonne per variabel, der du fører opp nye verdier steg for steg mens du følger koden, slik at du kan forutsi output.
- `for (int i = 0; i < 3; i++) System.out.print(i * i + " ");` Hva skrives ut? :: `0 1 4` (0·0, 1·1, 2·2).
