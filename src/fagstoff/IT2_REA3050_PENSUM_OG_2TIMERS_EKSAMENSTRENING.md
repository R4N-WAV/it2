# IT2 – PENSUM OG 2-TIMERS EKSAMENSTRENING

**Fagkode:** REA3050 – Informasjonsteknologi 2, muntlig-praktisk  
**Dato for denne planen:** Søndag 29. november 2026  
**Planlagt økt:** 17:30–19:30  
**Mål:** Øve på å vise grunnleggende, selvstendig kompetanse i praktisk programmering og muntlig faglig resonnering.  
**Viktig:** Dette er en intensiv treningspakke, ikke en garanti for bestått karakter og ikke en offisiell sensorveiledning.

---

# DEL 1 – SLIK SKAL DU BRUKE DETTE PENSUMET

Du har svært lite tid. Ikke les alt passivt. Les en kort fagdel, lukk eller skjul forklaringen, prøv å hente kunnskapen fram fra hukommelsen, og gjør oppgaven uten å se på fasiten. Det er bedre å klare én liten oppgave selv og forklare den enn å lese ti ferdige løsninger.

Bruk denne syklusen for hvert tema:

1. **Les og forstå:** Hva betyr begrepet, og hvilket problem løser det?
2. **Si det med egne ord:** Forklar uten å lese.
3. **Forutsi:** Hva tror du programmet gjør?
4. **Skriv eller fullfør:** Ikke kopier hele løsningen.
5. **Test:** Bruk konkret input og skriv forventet resultat.
6. **Forklar:** Hva gjør koden, og hvorfor fungerer den?
7. **Vurder alternativ:** Hvordan kunne du løst det annerledes?

Når du står fast, ikke start med «jeg kan ikke». Start med å dele opp problemet. Det viser hvordan du tenker, og hjelper deg å finne neste steg.

## Prioriteringsnivåer

- **MÅ KUNNE:** grunnleggende programmering, kodelesing, if/else, løkker, lister, funksjoner/metoder, enkel feilsøking/testing, klasse/objekt og muntlig forklaring.
- **BØR KUNNE:** UML/objektorientert modellering, gjenbrukbar kode, dataformater, enkel dataanalyse, personvern/sikkerhet, brukervennlighet og alternative løsninger.
- **KJENNE IGJEN:** mer omfattende systemutviklingsmetoder, avanserte databasekonsepter, API-er, større arkitekturer og detaljerte rammeverk. Forstå hovedideen, ikke prøv å lære alle detaljer nå.

## 2-timersplanen

| Tid | Tema | Gjør dette aktivt |
|---|---|---|
| 17:30–17:38 | Diagnostikk | Forklar input → behandling → output; les og forutsi en kort kodebit |
| 17:38–18:03 | Kode fra null | Variabler, datatyper, regning, if/else, løkke, liste |
| 18:03–18:28 | Funksjoner, kodelesing og feilsøking | Skriv en funksjon, spor variabler, rett feil, lag testtabell |
| 18:28–18:48 | Objektorientering | Klasse, objekt, attributt, konstruktør, metode, arv/komposisjon |
| 18:48–19:08 | Integrert oppgave | Bygg et lite lagersystem, test og forklar |
| 19:08–19:25 | Muntlig sensor og faglig bredde | Forklar kodevalg, testing, personvern, datasett og brukervennlighet |
| 19:25–19:30 | Avsluttende gjenhenting | Løs en oppgave fra blankt ark og noter de største hullene |

Hvis du begynner senere, forkort ikke kodearbeidet først. Behold minst 40–45 minutter aktiv programmering og minst 15 minutter muntlig forklaring. Lesing skal støtte handlingen, ikke erstatte den.

---

# DEL 2 – DET VIKTIGSTE DU MÅ FORSTÅ I PROGRAMMERING

## 1. Programmering som problemløsing

Et program er en presis instruksjon til en datamaskin. Datamaskinen gjetter ikke hva du mener. Den utfører instruksjonene i den rekkefølgen og med den logikken som er skrevet.

Når du får en oppgave, del den i tre hoveddeler:

- **Input:** informasjonen programmet får inn. Det kan være tekst fra en bruker, tall, en fil eller data fra en sensor.
- **Behandling:** reglene og beregningene programmet utfører.
- **Output:** resultatet, for eksempel en utskrift, en beregnet verdi, en lagret post eller en melding.

Eksempel: Et program skal beregne totalsummen for et kjøp.

- Input: pris per vare og antall.
- Behandling: pris ganger antall.
- Output: totalsummen.

Før du skriver kode, kan du formulere løsningen i vanlig språk:

1. Hent pris.
2. Hent antall.
3. Gang pris med antall.
4. Vis totalen.

Dette er en enkel algoritme. En algoritme er en avgrenset og tydelig framgangsmåte for å løse et problem.

### Pseudokode

Pseudokode beskriver logikken uten å være bundet til et bestemt programmeringsspråk. Den hjelper deg å tenke før du håndterer syntaks.

```text
LES pris
LES antall
total = pris * antall
SKRIV total
```

Du kan bruke pseudokode når du vet hva programmet skal gjøre, men er usikker på nøyaktig syntaks. Det er ikke det samme som kjørbar programkode, men det viser at du kan planlegge logikken.

## 2. Variabler og datatyper – MÅ KUNNE

En variabel er et navngitt sted der programmet lagrer en verdi. Tenk på en merket boks: navnet beskriver hva boksen inneholder.

Eksempler:

```java
int antall = 4;
double pris = 29.90;
String varenavn = "Kaffe";
boolean erTilgjengelig = true;
```

- `int`: heltall, som 4 eller 120.
- `double`: desimaltall, som 29.90.
- `String`: tekst, som `"Kaffe"`.
- `boolean`: sann/usann, `true` eller `false`.

Variabelnavn bør forklare innholdet. `totalPris` er bedre enn `x` når du regner ut en pris.

I Java må datatypen normalt deklareres. I andre språk kan syntaksen være annerledes, men ideen er den samme: programmet må håndtere verdien som riktig type.

### Tilordning og sammenligning

`=` betyr vanligvis at en verdi tilordnes en variabel:

```java
int antall = 5;
antall = 6;
```

Etter den andre linjen er `antall` lik 6.

`==` brukes til å sammenligne om to verdier er like i mange språk:

```java
if (antall == 6) {
    System.out.println("Seks varer");
}
```

Ikke bland sammen tilordning (`=`) og sammenligning (`==`). I Java sammenlignes tekstinnhold normalt med `.equals()` og ikke `==`.

### Vanlige operatorer

| Operator | Betydning | Eksempel |
|---|---|---|
| `+` | addisjon | `3 + 2` gir 5 |
| `-` | subtraksjon | `5 - 2` gir 3 |
| `*` | multiplikasjon | `4 * 3` gir 12 |
| `/` | divisjon | `8 / 2` gir 4 |
| `%` | rest etter divisjon | `7 % 2` gir 1 |
| `>` | større enn | `pris > 100` |
| `<` | mindre enn | `antall < 5` |
| `>=` | større enn eller lik | `alder >= 18` |
| `<=` | mindre enn eller lik | `saldo <= 0` |
| `!=` | ikke lik | `status != 0` |

### Minioppgave

Du har `pris = 150` og `antall = 4`. Hva blir `total` hvis `total = pris * antall`? Skriv både regnestykket og verdien.

**Fasit:** `150 * 4 = 600`.

## 3. Input og output

Input er data som kommer inn i programmet. Output er det programmet gir fra seg.

Java-eksempel:

```java
Scanner scanner = new Scanner(System.in);
System.out.print("Hva heter varen? ");
String navn = scanner.nextLine();
System.out.println("Du skrev: " + navn);
```

- `Scanner` leser input fra brukeren.
- `nextLine()` leser en tekstlinje.
- `System.out.println()` skriver ut tekst og går til neste linje.

Hvis brukeren skriver `Brød`, blir output `Du skrev: Brød`.

I en muntlig forklaring kan du si: «Programmet tar imot et varenavn som input, lagrer det i en String-variabel og skriver det tilbake som output.»

## 4. Betingelser – if / else – MÅ KUNNE

En betingelse lar programmet velge mellom ulike handlinger. Det er som en beslutning: hvis noe er sant, gjør A; ellers gjør B.

```java
int alder = 19;

if (alder >= 18) {
    System.out.println("Voksen");
} else {
    System.out.println("Under 18");
}
```

Slik leses koden:

1. Programmet lagrer 19 i `alder`.
2. Det sjekker om `alder >= 18`.
3. 19 er større enn eller lik 18, så betingelsen er sann.
4. Programmet skriver `Voksen`.
5. `else`-delen hoppes over.

### Flere valg med else if

```java
int poeng = 72;

if (poeng >= 90) {
    System.out.println("A");
} else if (poeng >= 60) {
    System.out.println("Bestått");
} else {
    System.out.println("Ikke bestått");
}
```

Programmet sjekker betingelsene i rekkefølge. 72 er ikke minst 90, men er minst 60. Output blir `Bestått`.

### Logiske operatorer

- `&&` betyr OG: begge betingelsene må være sanne.
- `||` betyr ELLER: minst én betingelse må være sann.
- `!` betyr IKKE: snur sann/usann.

```java
if (lagerAntall > 0 && pris > 0) {
    System.out.println("Varen kan selges");
}
```

Dette krever at varen finnes på lager og at prisen er over null.

### Vanlige feil

- Bruke `=` i stedet for `==` der språket krever sammenligning.
- Glemme klammeparenteser eller innrykk der syntaksen krever det.
- Bruke feil sammenligningsoperator: `>` i stedet for `>=`.
- Glemme at rekkefølgen på `if` / `else if` påvirker resultatet.

## 5. Løkker – gjenta kode – MÅ KUNNE

En løkke gjentar en kodeblokk. Den er nyttig når du skal behandle mange varer eller gjenta en handling til et vilkår endres.

### For-løkke

```java
for (int i = 0; i < 3; i++) {
    System.out.println(i);
}
```

Output:

```text
0
1
2
```

For-løkken har tre viktige deler:

1. `int i = 0`: startverdi.
2. `i < 3`: fortsett så lenge betingelsen er sann.
3. `i++`: øk `i` med 1 etter hver runde.

Når `i` blir 3, er `i < 3` usann og løkken stopper.

### While-løkke

```java
int teller = 0;
while (teller < 3) {
    System.out.println(teller);
    teller++;
}
```

`while` gjentar så lenge betingelsen er sann. Hvis variabelen aldri endres slik at betingelsen blir usann, kan du få en uendelig løkke.

### Typisk eksamensforklaring

«Jeg bruker en løkke fordi jeg skal gjøre samme operasjon for flere elementer. I stedet for å skrive den samme koden mange ganger, lar jeg programmet gå gjennom samlingen. Det gjør løsningen kortere og enklere å vedlikeholde.»

### Vanlige feil

- Glemme å øke telleren i en `while`-løkke.
- Bruke `i <= liste.length` i stedet for `i < liste.length` og dermed gå utenfor siste gyldige indeks.
- Starte på feil indeks.
- Endre samlingen mens du går gjennom den uten å tenke på konsekvensene.

## 6. Lister og arrayer – MÅ KUNNE

En array eller liste lagrer flere verdier samlet under ett navn. I stedet for å ha `pris1`, `pris2` og `pris3`, kan du samle prisene i én liste.

```java
int[] priser = {20, 35, 50};
System.out.println(priser[0]);
```

Output er `20`, fordi indeksering i Java starter på 0:

- `priser[0]` er første element.
- `priser[1]` er andre element.
- `priser[2]` er tredje element.

En enkel summering:

```java
int[] priser = {20, 35, 50};
int sum = 0;

for (int i = 0; i < priser.length; i++) {
    sum = sum + priser[i];
}

System.out.println(sum);
```

Summen blir 105.

En `ArrayList` kan vokse og krympe, mens en vanlig array har fast lengde etter opprettelse. Du trenger ikke lære alle detaljene nå; forstå hvorfor man velger en samling: man skal håndtere flere verdier av samme type.

### Minioppgave

Listen er `[4, 8, 10]`. Hva er verdien av indeks 1? Hva er summen?

**Fasit:** Indeks 1 er 8. Summen er 22.

## 7. Funksjoner og metoder – MÅ KUNNE

En funksjon/metode er en navngitt kodeblokk som utfører en oppgave. Den gjør det mulig å dele programmet i mindre deler og gjenbruke kode.

Tenk på en funksjon som en liten maskin: du gir den input, den gjør en jobb, og den kan gi et resultat tilbake.

```java
public static double beregnTotal(double pris, int antall) {
    double total = pris * antall;
    return total;
}
```

- `beregnTotal`: navnet på metoden.
- `double pris` og `int antall`: parametere, altså input metoden får.
- `double`: typen på verdien metoden returnerer.
- `return total`: sender resultatet tilbake til den som kalte metoden.

Bruk:

```java
double sum = beregnTotal(150, 4);
System.out.println(sum);
```

Output er 600.0.

### Parameter vs. argument

- Parameter: variabelen som står i definisjonen av metoden, for eksempel `pris`.
- Argument: den konkrete verdien du sender inn, for eksempel `150`.

### Return vs. print

- `return` sender en verdi tilbake slik at programmet kan bruke den videre.
- `print` viser tekst eller resultat på skjermen.

En metode trenger ikke alltid returnere en verdi. I Java brukes `void` når metoden ikke returnerer noe.

### Hvorfor er metoder nyttige?

- Gjenbruk: samme beregning kan kalles flere steder.
- Lesbarhet: hvert metode-navn forklarer en del av programmet.
- Testing: du kan teste én liten del isolert.
- Vedlikehold: en endring i logikken kan gjøres ett sted.

### Oppgave

Skriv en metode som tar inn pris og antall og returnerer totalsummen. Ikke vis fasit før du har prøvd.

## 8. Feilsøking – MÅ KUNNE

En feil betyr at programmet ikke gjør det du forventer. Du må skille mellom ulike feil:

| Feiltype | Hva betyr det? | Eksempel |
|---|---|---|
| Syntaksfeil | Koden bryter språkets skriveregler | Manglende `)` eller `;` i Java |
| Kjøretidsfeil | Feil oppstår mens programmet kjører | Dele på null eller bruke ugyldig indeks |
| Logisk feil | Programmet kjører, men resultatet er feil | Bruke `+` i stedet for `*` i totalsum |
| Typefeil | Verdier brukes med feil datatype | Forsøke å behandle tekst som et tall uten konvertering |

### Systematisk feilsøkingsmetode

1. Gjenskap feilen.
2. Les feilmeldingen og finn linjen den peker på.
3. Sjekk verdiene i variablene.
4. Del programmet i mindre deler.
5. Test én endring om gangen.
6. Kjør testen på nytt.
7. Kontroller at du ikke har introdusert en ny feil.

### Debugging med utskrift

Hvis du er usikker på hva en variabel inneholder, skriv den ut:

```java
System.out.println("antall = " + antall);
```

Da kan du undersøke om variabelen har verdien du forventer.

### Oppgave: finn logisk feil

```java
int pris = 25;
int antall = 4;
int total = pris + antall;
System.out.println(total);
```

Programmet skal beregne totalpris. Hva er feil?

**Fasit:** Det bruker `+` i stedet for `*`. Riktig total er 100, ikke 29.

## 9. Testing – MÅ KUNNE

Testing undersøker om programmet oppfører seg som forventet. Det er ikke nok at programmet starter.

Test alltid minst tre typer tilfeller:

1. **Normaltilfelle:** vanlig gyldig input.
2. **Grenseverdi:** akkurat ved en grense, for eksempel 0, 1 eller maksimum.
3. **Ugyldig input:** noe systemet ikke skal godta, for eksempel negativt antall.

Testtabell:

| Test | Input | Forventet resultat | Hvorfor teste? |
|---|---|---|---|
| Normal | pris 20, antall 3 | total 60 | Sjekker vanlig bruk |
| Grense | antall 0 | total 0 eller avvist, etter krav | Sjekker grense |
| Ugyldig | antall -2 | Avvist | Hindrer meningsløst lager |

Begrepene:

- **Forventet resultat:** det du mener programmet skal gjøre.
- **Faktisk resultat:** det programmet faktisk gjør.
- **Testtilfelle:** kombinasjonen av input og forventet resultat.
- **Enhetstest:** test av en liten funksjon eller komponent isolert.
- **Integrasjonstest:** test av at flere deler fungerer sammen.

Muntlig svar: «Jeg tester både normale verdier, grenseverdier og ugyldig input. Da undersøker jeg ikke bare om løsningen fungerer når alt er ideelt, men også om den håndterer feil og uvanlige situasjoner.»

## 10. Objektorientert programmering – MÅ KUNNE

Objektorientering (OOP) er en måte å strukturere program på ved å samle data og funksjoner som hører sammen i objekter.

Bruk en bil som analogi:

- Klassen `Bil` beskriver hva en bil har og kan gjøre.
- Et objekt er en bestemt bil, for eksempel en rød Toyota.
- Attributter er egenskaper, for eksempel farge, merke og hastighet.
- Metoder er handlinger, for eksempel `akselerer()` eller `brems()`.
- Konstruktøren er en spesiell metode som brukes når objektet opprettes og gir det startverdier.

### Klasse og objekt

```java
class Bil {
    String merke;
    int hastighet;

    Bil(String merke) {
        this.merke = merke;
        this.hastighet = 0;
    }

    void akselerer() {
        hastighet = hastighet + 10;
    }
}
```

Opprette og bruke et objekt:

```java
Bil minBil = new Bil("Toyota");
minBil.akselerer();
System.out.println(minBil.hastighet);
```

Etter ett metodekall er hastigheten 10.

### Hva betyr `this`?

`this` viser til det aktuelle objektet. I konstruktøren betyr `this.merke` objektets attributt, mens `merke` er parameteren som ble sendt inn.

### Innkapsling

Innkapsling betyr at objektets interne data beskyttes og styres gjennom definerte metoder. For eksempel kan et lagerobjekt kontrollere at lagerantallet aldri blir negativt i stedet for å la alle deler av programmet endre tallet fritt.

### Arv

Arv lar en klasse bygge videre på en annen klasse. En underklasse arver egenskaper og metoder fra en superklasse.

Eksempel: `Elbil` kan arve fra `Bil` fordi en elbil er en type bil. Arv passer når forholdet er **er-en**.

Fordel: felles kode kan gjenbrukes. Ulempe: for mye arv kan skape tett kobling og gjøre systemet vanskeligere å endre.

### Komposisjon

Komposisjon betyr at et objekt består av eller inneholder andre objekter. For eksempel kan `Bil` ha et `Batteri`. Forholdet er **har-en**.

Arv: `Elbil` er en `Bil`.  
Komposisjon: `Bil` har et `Batteri`.

Ikke bruk arv bare fordi det går an. Velg den modellen som best beskriver virkeligheten og gjør koden lett å vedlikeholde.

## 11. Objektorientert modellering og UML – BØR KUNNE

En modell forenkler et system slik at vi kan planlegge strukturen før vi programmerer. UML er et standardisert visuelt modelleringsspråk.

Et klassediagram kan vise:

- Klassenavn.
- Attributter (data/egenskaper).
- Metoder (handlinger).
- Relasjoner mellom klasser.

Eksempel på enkel tekstlig modell:

```text
Klasse: Vare
- navn: tekst
- pris: desimaltall
- antall: heltall
+ beregnVerdi(): desimaltall
+ registrerSalg(antall): boolsk
```

`-` betyr ofte privat og `+` betyr offentlig i UML-notasjon. Et diagram er en plan; det er ikke et kjørende program.

Før du lager klasser, spør:

1. Hvilke ting eller begreper finnes i problemet?
2. Hvilke data må vi lagre om hver ting?
3. Hvilke handlinger hører til hver ting?
4. Hvilke relasjoner finnes mellom tingene?

Ikke lag en klasse for alt. Bruk klasser når de gjør modellen mer forståelig og samler tilhørende data og handlinger.

## 12. Gjenbrukbar kode – BØR KUNNE

Gjenbrukbar kode er kode som kan brukes flere steder i programmet eller i andre programmer uten å skrives på nytt.

Du kan oppnå gjenbruk med:

- metoder/funksjoner
- klasser
- moduler/biblioteker
- generelle løsninger med parametere i stedet for hardkodede verdier

Dårlig løsning:

```java
double total1 = 20 * 2;
double total2 = 40 * 3;
double total3 = 15 * 5;
```

Mer gjenbrukbar løsning:

```java
static double beregnTotal(double pris, int antall) {
    return pris * antall;
}
```

Den samme metoden kan kalles for ulike varer.

## 13. Data, lagring og utveksling – BØR KUNNE

Data kan lagres på ulike måter. Valget avhenger av hvordan dataene skal brukes.

### CSV

CSV (Comma-Separated Values) lagrer ofte én rad per post og felt atskilt med komma eller et annet skilletegn.

```csv
navn,pris,antall
Kaffe,39.9,12
Brød,29.0,8
```

Fordeler: enkelt, lett å åpne i regneark og lett å lese for mennesker. Begrensninger: håndtering av tekst med skilletegn kan være krevende, og formatet beskriver ikke komplekse relasjoner særlig godt.

### JSON

JSON lagrer strukturerte data med nøkkel/verdi-par og lister.

```json
{
  "navn": "Kaffe",
  "pris": 39.9,
  "antall": 12
}
```

Fordeler: egner seg godt til datautveksling mellom systemer og kan representere nøstede strukturer. Begrensninger: man må validere innhold og datatyper; JSON gir ikke automatisk en database eller sikker lagring.

### XML

XML bruker elementer og tagger til å strukturere data. Det er mer tekstlig og tagg-basert enn JSON. Det brukes blant annet i eldre integrasjoner og dokumentformater.

### Database og SQL

En database lagrer data organisert slik at de kan søkes opp, oppdateres og håndteres kontrollert. En relasjonsdatabase organiserer ofte data i tabeller med rader og kolonner.

En enkel SQL-spørring:

```sql
SELECT navn, pris
FROM Vare
WHERE antall > 0;
```

Dette henter navn og pris for varer som er på lager.

Viktige begreper:

- Tabell: samling av data om en type ting.
- Rad/post: én registrering.
- Kolonne/felt: én type verdi.
- Primærnøkkel: identifiserer en rad unikt.
- Fremmednøkkel: peker på en rad i en annen tabell.

Ikke bruk en database når en liten lokal fil er nok. Ikke bruk en enkel CSV-fil når mange brukere skal oppdatere relaterte data samtidig og systemet trenger transaksjoner og avanserte søk.

### Standarder og kompatibilitet

Standarder gjør at ulike systemer kan forstå hverandres data. Det kan handle om filformater, tegnkoding, datoformat, nettverksprotokoller eller API-strukturer.

UTF-8 er en vanlig tegnkoding som kan representere tekst fra mange språk. Hvis tegnkoding ikke håndteres likt, kan æ, ø og å bli vist feil.

## 14. Informasjonssikkerhet og personvern – BØR KUNNE

Personvern handler om menneskers kontroll over opplysninger om seg selv. Informasjonssikkerhet handler om å beskytte data og systemer mot uautorisert tilgang, endring, tap eller misbruk.

Tre sentrale mål:

- **Konfidensialitet:** bare personer med riktig tilgang skal kunne se informasjonen.
- **Integritet:** informasjonen skal være korrekt og ikke endres uautorisert.
- **Tilgjengelighet:** informasjon og tjenester skal være tilgjengelige for dem som trenger dem.

### Praktiske tiltak

- Sterk autentisering og gode passord.
- Autorisasjon: gi brukere bare tilgang de trenger.
- Kryptering ved lagring eller overføring.
- Sikkerhetskopier.
- Oppdateringer og sårbarhetshåndtering.
- Logging av viktige hendelser.
- Dataminimering: ikke samle inn mer persondata enn nødvendig.
- Tydelig formål og sletting når opplysninger ikke lenger trengs.

### Personopplysninger

Personopplysninger er opplysninger som kan knyttes til en identifisert eller identifiserbar person. Eksempler kan være navn, kontaktinformasjon, lokasjonsdata eller identifikatorer. Sensitive opplysninger krever særlig varsom behandling.

Når du drøfter personvern, spør:

1. Hvilke opplysninger samles inn?
2. Hvorfor trenger systemet dem?
3. Hvem får tilgang?
4. Hvor lenge lagres de?
5. Hvordan sikres de?
6. Kan samme formål oppnås med mindre data?

### Kryptering vs. hashing

- Kryptering gjør data uleselige uten riktig nøkkel og kan reverseres av noen som har nøkkelen.
- Hashing lager en fast representasjon av data. Det er vanligvis ikke ment å kunne reverseres. Passord lagres normalt med egnet, saltet passord-hash, ikke som klartekst.

Ikke si at et passord er sikkert bare fordi det er «kryptert». Beskriv det konkrete tiltaket og risikoen det reduserer.

## 15. Etikk, samfunn og teknologi – BØR KUNNE

Teknologi påvirker hvem som får tilgang til tjenester, hvem som overvåkes, hvordan beslutninger tas og hvilke data som samles inn.

Eksempel: Et system som bruker ansiktsgjenkjenning til adgangskontroll.

**Mulige fordeler:** rask adgang, mindre behov for kort, enklere oversikt og mulig bedre sikkerhet.  
**Mulige ulemper:** biometriske data er svært personlige, feil kan stenge ute uskyldige, datalekkasje kan få store konsekvenser, og brukere kan oppleve overvåking.  
**Interessenter:** brukere, ansatte, virksomhet, personer som feilidentifiseres, og samfunnet.  
**Vurdering:** Kan formålet nås med mindre inngripende metode, for eksempel adgangskort? Hvis biometriske data likevel brukes, krever det sterk sikring, tydelig formål, tilgangskontroll og sletting.

En god drøfting har fire deler:

1. Presenter problemstillingen.
2. Vis argumenter for og imot.
3. Forklar hvem som påvirkes og hvilke konsekvenser som kan oppstå.
4. Begrunn en konklusjon eller et kompromiss.

Unngå enkle svar som «teknologi er bra» eller «overvåking er alltid feil». Vis at du ser flere perspektiver.

## 16. Brukervennlighet og universell utforming – BØR KUNNE

Brukervennlighet handler om hvor enkelt og effektivt en bruker kan nå målet sitt med et system.

Se etter:

- Tydelig navigasjon og forståelige ord.
- Konsistent layout og knapper.
- Synlig tilbakemelding etter handling.
- Gode feilmeldinger som sier hva som gikk galt og hvordan det kan løses.
- Få unødvendige steg.
- Forutsigbar oppførsel.
- God lesbarhet og kontrast.
- Tilgjengelighet for personer med ulike funksjonsvariasjoner.

Universell utforming handler om at løsninger så langt som mulig skal kunne brukes av flest mulig. Eksempler er tastaturnavigasjon, alternativ tekst, god kontrast, skjermleserstøtte, teksting og ikke å formidle informasjon bare med farge.

En konkret forbedring er bedre enn å si «gjør det mer brukervennlig». Si for eksempel: «Jeg ville vist en tydelig bekreftelse etter lagring og gitt en feilmelding hvis antallet er negativt, slik at brukeren forstår hva som må rettes.»

## 17. Systemutvikling og samarbeid – BØR KUNNE

Systemutvikling er arbeidet med å planlegge, lage, teste, levere og vedlikeholde et informasjonssystem.

En enkel arbeidsflyt:

1. Behov og krav: Hva skal systemet løse?
2. Analyse: Hvem bruker det, og hvilke data trengs?
3. Design/modellering: Hvordan skal systemet bygges opp?
4. Implementering: Skriv kode og bygg grensesnitt.
5. Testing: Undersøk om kravene er oppfylt.
6. Levering: Gjør systemet tilgjengelig.
7. Vedlikehold: Rett feil og forbedre funksjoner.

### Smidig utvikling

Smidig utvikling deler arbeidet i korte iterasjoner. Teamet lager en liten del, får tilbakemelding og justerer. Det gjør det mulig å oppdage misforståelser tidlig.

### Fossefallsmodell

Fossefallsmodellen organiserer arbeidet mer sekvensielt, der en fase i hovedsak fullføres før neste begynner. Den kan passe når kravene er stabile og må dokumenteres, men endringer sent i prosessen kan bli dyre.

### Versjonskontroll

Git er et verktøy for å lagre historikk over endringer i kode, samarbeide og gå tilbake til tidligere versjoner. En commit er et lagret sett med endringer. En branch lar utviklere arbeide på en egen utviklingsgren.

Du trenger ikke kunne alle Git-kommandoer. Forstå hvorfor versjonskontroll er nyttig: sporbarhet, samarbeid, sikkerhet og mulighet til å sammenligne eller gjenopprette endringer.

## 18. Datasett og enkel dataanalyse – BØR KUNNE

Et datasett er en samling data som kan undersøkes for å finne mønstre eller besvare spørsmål.

En enkel arbeidsflyt:

1. Innhent data.
2. Undersøk struktur og datakvalitet.
3. Rydd ugyldige eller manglende verdier.
4. Filtrer relevante rader.
5. Beregn sum, gjennomsnitt, antall eller maksimum/minimum.
6. Presenter resultatet i tabell eller diagram.
7. Vurder hva resultatet forteller – og hva det ikke forteller.

Eksempeldatasett:

| Dag | Besøkende |
|---|---:|
| Mandag | 40 |
| Tirsdag | 55 |
| Onsdag | 35 |
| Torsdag | 70 |

Sum: 200. Gjennomsnitt: 50. Torsdag hadde flest besøkende.

Vær kritisk: Fire dager er et lite datasett. Det viser ikke nødvendigvis en langsiktig trend. Du bør spørre om dataene er representative, om målingene er korrekte, og om noe mangler.

### Gjennomsnitt

Gjennomsnitt = summen av verdiene delt på antall verdier.

For 40, 55, 35 og 70:

\[(40 + 55 + 35 + 70) / 4 = 50\]

## 19. Alternative løsninger og begrunnelser – MÅ KUNNE I MUNTLIG FORM

Du skal kunne forklare hvorfor du valgte én løsning og hva som kunne vært gjort annerledes.

Eksempel: Tre varer skal behandles.

- Alternativ A: tre separate variabler.
- Alternativ B: en liste/array med tre elementer.

Alternativ A kan være enklest når det alltid er nøyaktig tre faste verdier, men blir tungvint når antallet endres. En liste er mer fleksibel og kan brukes sammen med en løkke.

Eksempel: Et lager skal lagres.

- CSV kan være enkelt for en liten fil og manuell kontroll.
- JSON kan passe for strukturerte data med nøstede felt.
- Database passer bedre når det er mange poster, relasjoner, søk, samtidige brukere og behov for kontrollert oppdatering.

Bruk denne strukturen:

«Jeg valgte ___ fordi ___. En annen løsning kunne vært ___. Den alternative løsningen er bedre når ___, men har ulempen ___. I denne oppgaven er mitt valg hensiktsmessig fordi ___.»

---

# DEL 3 – PRAKTISKE ØVELSER MED GRADVIS STØTTE

## Oppgave 1 – Regn ut et kjøp

**Krav:** Et produkt koster 150 kroner. Kunden kjøper 4. Lag variabler og beregn totalen.

1. Hvilke variabler trenger du?
2. Hvilke datatyper passer?
3. Hvilken operator trenger du?
4. Skriv koden selv.
5. Hva blir output?

**Hint 1:** Du trenger én variabel for pris, én for antall og én for total.  
**Hint 2:** Totalen er pris multiplisert med antall.  
**Hint 3:** Bruk `int` for antall, `double` for pris og `double total = pris * antall;`.

**Eksempelløsning:**

```java
double pris = 150.0;
int antall = 4;
double total = pris * antall;
System.out.println(total);
```

**Forklaring:** Programmet lagrer pris og antall i variabler, multipliserer dem og skriver resultatet. Output er 600.0.

**Sensoroppfølging:** Hva skjer hvis antall er 0? Hvordan ville du hindre negativt antall?

## Oppgave 2 – If/else for lagerstatus

**Krav:** En vare har `antall = 3`. Hvis antall er større enn 0, skriv «På lager». Ellers skriv «Utsolgt».

**Hint:** Bruk en boolsk betingelse `antall > 0`.

**Eksempelløsning:**

```java
int antall = 3;
if (antall > 0) {
    System.out.println("På lager");
} else {
    System.out.println("Utsolgt");
}
```

**Test:** Prøv 3, 1 og 0. Forklar hva som skjer i hvert tilfelle. Hva med -2? Bør systemet tillate det?

## Oppgave 3 – Løkke gjennom priser

**Krav:** Beregn summen av prisene 20, 35 og 50.

```java
int[] priser = {20, 35, 50};
int sum = 0;

for (int i = 0; i < priser.length; i++) {
    sum = sum + priser[i];
}

System.out.println(sum);
```

**Din oppgave:** Ikke bare kopier. Skriv hva `sum` er etter hver runde:

| Runde | i | priser[i] | sum etter runden |
|---|---:|---:|---:|
| Start | – | – | 0 |
| 1 | 0 | 20 | ? |
| 2 | 1 | 35 | ? |
| 3 | 2 | 50 | ? |

**Fasit:** 20, 55, 105. Output er 105.

**Sensoroppfølging:** Hvorfor er grensen `i < priser.length` og ikke `i <= priser.length`?

## Oppgave 4 – Skriv en metode

**Krav:** Lag en metode som tar inn pris og antall og returnerer totalpris.

**Startpunkt:**

```java
static double beregnTotal(double pris, int antall) {
    // skriv logikken her
}
```

**Fasit:**

```java
static double beregnTotal(double pris, int antall) {
    return pris * antall;
}
```

Kall metoden slik:

```java
double resultat = beregnTotal(25.0, 4);
System.out.println(resultat);
```

Output: 100.0.

**Sensoroppfølging:** Hva er parametere? Hva er returverdi? Hvorfor er det nyttig å plassere beregningen i en metode?

## Oppgave 5 – Les koden og forutsi resultatet

```java
int x = 2;
int y = 5;

if (x < y) {
    x = x + 3;
} else {
    y = y + 3;
}

System.out.println(x);
System.out.println(y);
```

Svar før du ser fasit:

1. Hva er startverdien til `x` og `y`?
2. Er `x < y` sann eller usann?
3. Hvilken blokk kjøres?
4. Hva blir sluttverdien?

**Fasit:** `x < y` er sann, så `x` blir 5. `y` forblir 5. Output er 5 og 5.

## Oppgave 6 – Finn og rett to feil

```java
int[] antall = {3, 5, 2};
int sum = 0;

for (int i = 0; i <= antall.length; i++) {
    sum = sum + antall[i];
}

System.out.println("Gjennomsnitt: " + sum / antall.length);
```

Oppgaven er å finne mulige problemer.

**Fasit:**

- `i <= antall.length` går én indeks for langt. Siste gyldige indeks er `length - 1`. Bruk `i < antall.length`.
- Hvis heltallsdivisjon ikke er ønsket, konverter til desimaltall: `(double) sum / antall.length`.
- Riktig gjennomsnitt er 10/3 ≈ 3,33.

Rettet kode:

```java
int[] antall = {3, 5, 2};
int sum = 0;

for (int i = 0; i < antall.length; i++) {
    sum = sum + antall[i];
}

double gjennomsnitt = (double) sum / antall.length;
System.out.println("Gjennomsnitt: " + gjennomsnitt);
```

## Oppgave 7 – Lag en klasse

**Krav:** Lag en klasse `Vare` med navn, pris og antall på lager. Den skal ha en konstruktør og en metode som beregner verdien av varen på lager.

**Tenk først:**

- Hvilke attributter trenger objektet?
- Hva skal konstruktøren motta?
- Hvilken metode kan regne ut lagerverdien?

**Eksempelløsning:**

```java
class Vare {
    String navn;
    double pris;
    int antall;

    Vare(String navn, double pris, int antall) {
        this.navn = navn;
        this.pris = pris;
        this.antall = antall;
    }

    double beregnLagerverdi() {
        return pris * antall;
    }
}
```

Bruk:

```java
Vare kaffe = new Vare("Kaffe", 39.90, 12);
System.out.println(kaffe.beregnLagerverdi());
```

**Forklaring:** `Vare` er klassen. `kaffe` er et objekt. `navn`, `pris` og `antall` er attributter. `beregnLagerverdi()` er en metode. Konstruktøren setter startverdier når objektet opprettes.

---

# DEL 4 – INTEGRERT HOVEDOPPGAVE: LAGERSYSTEM

Denne oppgaven er viktigere enn å gjøre mange små quizzer. Du skal planlegge, lage, teste og forklare en enkel løsning.

## Oppgavetekst

En liten butikk trenger et enkelt program for å holde oversikt over varene på lager. Programmet skal kunne registrere varer, vise dem, beregne samlet lagerverdi og håndtere salg. Programmet skal aldri godta et salg som gjør lagerantallet negativt.

### Krav

1. Registrer minst tre varer.
2. Hver vare har navn, pris og antall på lager.
3. Vis alle varene.
4. Beregn samlet lagerverdi.
5. Finn en vare basert på navn.
6. Registrer salg av en vare.
7. Avvis salg hvis varen ikke finnes eller antallet er større enn lageret.

## Trinn 1 – Planlegg før koding

Skriv svar på disse punktene:

- Hva er input?
- Hva er output?
- Hvilke data må lagres?
- Hvilke handlinger må programmet kunne utføre?
- Hvilke feil må det hindre?

Eksempel:

- Input: varens navn, pris, lagerantall og ønsket salgsantall.
- Output: vareliste, total lagerverdi, salg bekreftet/avvist.
- Data: liste over vareobjekter eller tilsvarende struktur.
- Handlinger: registrere, vise, beregne, finne, selge.
- Begrensninger: pris må ikke være negativ, antall må ikke være negativt, man kan ikke selge mer enn lagerbeholdningen.

## Trinn 2 – Pseudokode

```text
OPPRETT liste med varer

FOR hver vare i listen:
    VIS navn, pris og antall
    totalLagerverdi = totalLagerverdi + pris * antall

VIS totalLagerverdi

NÅR salg registreres:
    FINN varen
    HVIS varen ikke finnes:
        VIS feilmelding
    ELLERS HVIS salgsantall <= 0:
        VIS feilmelding
    ELLERS HVIS salgsantall > antall på lager:
        VIS feilmelding
    ELLERS:
        reduser lagerantallet
        VIS bekreftelse
```

## Trinn 3 – Lag en enkel datastruktur

Du kan starte med en liste over vareobjekter eller en enkel tabell/array. Ikke bygg mer enn oppgaven krever.

En mulig klasse:

```java
class Vare {
    String navn;
    double pris;
    int antall;

    Vare(String navn, double pris, int antall) {
        this.navn = navn;
        this.pris = pris;
        this.antall = antall;
    }

    double lagerverdi() {
        return pris * antall;
    }

    boolean selg(int salgsAntall) {
        if (salgsAntall <= 0 || salgsAntall > antall) {
            return false;
        }
        antall = antall - salgsAntall;
        return true;
    }
}
```

Dette er bare én mulig modell. Du må kunne forklare hvorfor metoden `selg` kontrollerer at salget er gyldig før den endrer lageret.

## Trinn 3B – Mulig komplett Java-løsning (fasit – se først etter eget forsøk)

Denne løsningen viser én måte å sette sammen klasse, liste, løkke, metode, betingelse og returverdi på. Den er mer omfattende enn du må klare å skrive uten hjelp etter to timer. Bruk den til å forstå hvordan delene samarbeider, og skriv heller en mindre versjon selv først.

```java
import java.util.ArrayList;

class Vare {
    String navn;
    double pris;
    int antall;

    Vare(String navn, double pris, int antall) {
        this.navn = navn;
        this.pris = pris;
        this.antall = antall;
    }

    double lagerverdi() {
        return pris * antall;
    }

    boolean selg(int salgsAntall) {
        if (salgsAntall <= 0 || salgsAntall > antall) {
            return false;
        }
        antall = antall - salgsAntall;
        return true;
    }
}

public class Lagersystem {
    public static void main(String[] args) {
        ArrayList<Vare> varer = new ArrayList<>();
        varer.add(new Vare("Kaffe", 39.90, 12));
        varer.add(new Vare("Brød", 29.00, 8));
        varer.add(new Vare("Melk", 22.50, 5));

        for (Vare vare : varer) {
            System.out.println(vare.navn + " - " + vare.antall + " stk");
        }

        System.out.println("Lagerverdi: " + beregnLagerverdi(varer));

        Vare funnet = finnVare(varer, "Kaffe");
        if (funnet != null) {
            boolean godkjent = funnet.selg(3);
            if (godkjent) {
                System.out.println("Salg registrert");
            } else {
                System.out.println("Salget kunne ikke gjennomføres");
            }
        } else {
            System.out.println("Varen finnes ikke");
        }
    }

    static double beregnLagerverdi(ArrayList<Vare> varer) {
        double sum = 0;
        for (Vare vare : varer) {
            sum = sum + vare.lagerverdi();
        }
        return sum;
    }

    static Vare finnVare(ArrayList<Vare> varer, String navn) {
        for (Vare vare : varer) {
            if (vare.navn.equalsIgnoreCase(navn)) {
                return vare;
            }
        }
        return null;
    }
}
```

### Slik forklarer du hoveddelene

- `ArrayList<Vare>` er en liste som kan inneholde flere `Vare`-objekter.
- `new Vare(...)` oppretter et nytt objekt og kaller konstruktøren.
- `for (Vare vare : varer)` går gjennom hvert objekt i listen.
- `beregnLagerverdi` tar imot listen, summerer lagerverdien for hver vare og returnerer summen.
- `finnVare` leter gjennom listen. Hvis navnet samsvarer, returnerer metoden objektet. Hvis ingen vare finnes, returnerer den `null`.
- `selg` kontrollerer salgsantallet før lageret reduseres. `false` betyr at salget ikke ble godtatt, `true` betyr at det ble gjennomført.

Dette er en demonstrasjon, ikke en komplett produksjonsklar butikkapp. Den mangler blant annet permanent lagring, input-validering fra brukergrensesnitt, prisvalidering, feilhåndtering og tilgangskontroll. En god kandidat kan peke på slike begrensninger og foreslå forbedringer.

## Trinn 4 – Test løsningen

| Test | Startlager | Salgsantall | Forventet resultat |
|---|---:|---:|---|
| Vanlig salg | 10 | 3 | Godkjent, nytt lager 7 |
| Selg alt | 5 | 5 | Godkjent, nytt lager 0 |
| For stort salg | 4 | 6 | Avvist, lager fortsatt 4 |
| Negativt salg | 4 | -2 | Avvist, lager fortsatt 4 |
| Null | 4 | 0 | Avvises eller håndteres etter spesifisert krav |
| Manglende vare | – | 2 | Avvist med forståelig melding |

## Trinn 5 – Muntlig forklaring

Svar høyt:

1. Hvordan delte du opp problemet?
2. Hvorfor brukte du en liste eller samling?
3. Hvorfor samlet du varenavn, pris og antall i en `Vare`-klasse?
4. Hva gjør konstruktøren?
5. Hva returnerer `selg`?
6. Hvordan hindrer løsningen negativ lagerbeholdning?
7. Hvilke tester gjennomførte du?
8. Hva ville skjedd hvis varen ikke fantes?
9. Hvordan kunne data blitt lagret etter at programmet lukkes?
10. Hvordan ville du beskyttet systemet hvis flere ansatte skulle bruke det?

## Mulige alternativer

- Enkle lister/arrayer kan passe for en liten demonstrasjon.
- En database passer bedre hvis varene skal lagres permanent, søkes opp effektivt og oppdateres av flere brukere.
- CSV kan være nok for enkel import/eksport, men kan være svakere for flere samtidige endringer.
- En egen metode for salg kan gjenbrukes og testes separat.

---

# DEL 5 – MUNTLIG TRENING: SENSORSPØRSMÅL

Appen skal stille ett spørsmål om gangen. Brukeren må svare før modellrespons vises.

## A. Programmering

1. Hva er en variabel, og hvorfor bruker vi den?
2. Hva er forskjellen på `int`, `double`, `String` og `boolean`?
3. Hva er forskjellen på `=` og `==`?
4. Hva brukes `if/else` til?
5. Hva er forskjellen mellom en `for`-løkke og en `while`-løkke?
6. Hva er en liste/array, og hvorfor er den nyttig?
7. Hva er en funksjon/metode?
8. Hva er forskjellen på parameter og argument?
9. Hva er forskjellen mellom `return` og `print`?
10. Hva er input, behandling og output i løsningen din?

## B. Objektorientering og modellering

11. Hva er forskjellen mellom klasse og objekt?
12. Hva er et attributt?
13. Hva er en metode?
14. Hva gjør en konstruktør?
15. Hva betyr innkapsling?
16. Hva er arv, og når kan det være nyttig?
17. Hva er komposisjon?
18. Hva er forskjellen på «er-en» og «har-en»?
19. Hva kan et UML-klassediagram vise?
20. Hvordan ville du modellert et bibliotek eller et lagersystem?

## C. Feilsøking og testing

21. Hva er forskjellen på syntaksfeil, kjøretidsfeil og logisk feil?
22. Hvordan går du fram når programmet ikke virker?
23. Hvorfor tester du grenseverdier?
24. Hvordan kan du teste en metode uten å teste hele appen?
25. Hva er en off-by-one-feil?
26. Hvordan vet du at løsningen din fungerer?

## D. Data og sikkerhet

27. Hva er forskjellen på CSV og JSON?
28. Når ville du valgt en database?
29. Hva er en primærnøkkel?
30. Hva er personopplysninger?
31. Hva betyr konfidensialitet, integritet og tilgjengelighet?
32. Hva er forskjellen på autentisering og autorisasjon?
33. Hvorfor bør man ikke lagre passord i klartekst?
34. Hva betyr dataminimering?
35. Hvordan kan du beskytte data som sendes mellom klient og server?

## E. Etikk og brukervennlighet

36. Hvilke fordeler og ulemper kan et digitalt overvåkingssystem ha?
37. Hvordan kan teknologi skape digitalt utenforskap?
38. Hva gjør et program brukervennlig?
39. Hva er universell utforming?
40. Hvordan ville du forbedret et program som viser uklare feilmeldinger?

## F. Systemutvikling og alternativer

41. Hva er forskjellen på smidig utvikling og fossefallsmodellen?
42. Hvorfor bruker team versjonskontroll?
43. Hvorfor er det viktig å avklare krav før man programmerer?
44. Nevn to mulige måter å lagre data på og sammenlign dem.
45. Hva ville du forbedret i løsningen din med mer tid?

---

# DEL 6 – MODELLSVAR OG HVORDAN DU SKAL RESONNERE

Dette er ikke manus du skal pugge ordrett. Bruk dem til å forstå hvilken type forklaring som er faglig relevant.

### «Hvorfor brukte du en løkke?»

«Jeg bruker en løkke fordi jeg skal utføre samme operasjon for flere varer. Den lar meg gå gjennom hvert element i listen uten å skrive samme kode på nytt. Det gjør løsningen mer effektiv å lese og lettere å utvide.»

### «Hvorfor laget du en metode?»

«Jeg la beregningen i en egen metode fordi den kan brukes flere steder og testes isolert. Hvis beregningen endrer seg, trenger jeg bare å oppdatere ett sted.»

### «Hvordan testet du?»

«Jeg testet først et vanlig gyldig tilfelle, deretter en grenseverdi og til slutt ugyldig input. Jeg sammenlignet forventet og faktisk resultat. Da kan jeg se om løsningen håndterer både vanlig bruk og situasjoner som ellers kan gi feil.»

### «Hvorfor valgte du en klasse?»

«Vare har flere egenskaper som hører sammen, som navn, pris og lagerantall. Ved å samle data og handlinger i en klasse blir hvert vareobjekt en samlet representasjon av en vare. Det gjør strukturen enklere å forstå og vedlikeholde.»

### «Hva er en alternativ løsning?»

«Jeg kunne også lagret varene i en enkel tabell eller i en CSV-fil. Det er mindre komplisert for en liten løsning, men hvis dataene skal deles mellom flere brukere og oppdateres samtidig, ville en database vært mer egnet.»

### «Hva ville du gjort hvis koden ikke fungerte?»

«Jeg ville først forsøkt å gjenskape feilen, lest feilmeldingen og undersøkt verdiene i variablene. Så ville jeg isolert den delen som feiler, testet én endring av gangen og kontrollert at feilen er borte.»

### «Hva om du er usikker på syntaksen?»

«Jeg ville først forklart logikken og skrevet den som pseudokode. Deretter ville jeg oversatt steg for steg til språket. Da kan jeg vise at jeg forstår problemet selv om jeg må kontrollere en detalj i syntaksen.»

---

# DEL 7 – HVA DU GJØR NÅR DU STÅR FAST

Ikke svar bare «jeg vet ikke» eller «jeg kan ikke». Det betyr ikke at du skal late som. Du skal vise hva du faktisk forstår og resonnere deg videre.

Bruk denne muntlige startsetningen:

> «Jeg vil først dele opp oppgaven. Input er ___. Resultatet vi ønsker er ___. Jeg ville lagret ___ i ___. Deretter ville jeg brukt ___ for å ___. For å kontrollere løsningen ville jeg testet ___. En alternativ løsning kan være ___.»

Hvis du ikke husker en syntaksdetalj:

1. Si hva du prøver å oppnå.
2. Skriv det som pseudokode.
3. Identifiser hvilken konstruksjon du trenger: betingelse, løkke, funksjon, liste eller klasse.
4. Prøv å skrive språksyntaksen.
5. Test med et lite eksempel.

Hvis du får en uventet oppgave:

- Finn dataene du må ha.
- Finn hva som skal skje med dataene.
- Finn resultatet som skal vises eller lagres.
- Velg den enkleste løsningen som dekker kravene.
- Si hva du antar, og spør om avklaring dersom selve oppgaveteksten er tvetydig.

---

# DEL 8 – MINSTE FAGLIGE BREDDE DU BØR KUNNE VISE

Læreplanen har 11 kompetansemål. Følgende oversikt viser hva de betyr i praksis. Dette er en læringsoversettelse, ikke ordrett sitat fra Udir.

| Nr. | Kompetanseområde | Hva du bør kunne vise |
|---:|---|---|
| 1 | Muligheter, utfordringer og konsekvenser ved IT | Forklare nytte, risiko og virkninger for mennesker og samfunn |
| 2 | Etikk | Vise flere sider av et dilemma og begrunne en konklusjon |
| 3 | Alternative programløsninger | Sammenligne to design-/implementeringsvalg |
| 4 | Objektorientert modellering | Gå fra problem til klasser, attributter, metoder og relasjoner |
| 5 | Objektorientert programmering | Bruke klasser, objekter, metoder og enkel arv |
| 6 | Feilsøking og testing | Finne feil og lage relevante tester |
| 7 | Gjenbrukbar kode | Bruke funksjoner/metoder og unngå unødig gjentakelse |
| 8 | Brukervennlighet | Foreslå konkrete forbedringer og forklare hvorfor |
| 9 | Systemutvikling og samarbeid | Forklare enkel arbeidsprosess, metoder og verktøy |
| 10 | Standarder for lagring, utveksling og sikring | Forklare formater, database, tilgang og sikring |
| 11 | Programmering med reelle datasett | Innhente, analysere og presentere data og vurdere datakvalitet |

Når du får et bredt teorispørsmål, prøv å knytte svaret til et konkret system. For eksempel: et lagersystem gir mulighet til å snakke om programmering, datastrukturer, database, testing, personvern, tilgangskontroll, brukervennlighet, systemutvikling og alternativer.

---

# DEL 9 – AVSLUTTENDE SELVTEST

Ikke les fasiten før du har forsøkt å svare.

## Kodelogikk

1. Du har `int pris = 30; int antall = 3;`. Hvordan beregner du totalen?
2. Hvordan sjekker du om lagerantallet er større enn null?
3. Hvordan gjentar du en handling for alle elementer i en liste?
4. Hva skjer hvis en løkkebetingelse aldri blir usann?
5. Hva er forskjellen på en parameter og en returverdi?
6. Hvorfor starter første indeks i en Java-array på 0?
7. Hva er feil med `i <= array.length` når du går gjennom alle elementene?

## Objektorientering

8. Hva er klasse, objekt, attributt og metode?
9. Hva skjer når du bruker `new Vare("Kaffe", 40, 5)`?
10. Når gir arv mening?
11. Hva er et eksempel på komposisjon?

## Testing og faglig vurdering

12. Nevn én syntaksfeil, én kjøretidsfeil og én logisk feil.
13. Hvilke tre typer testtilfeller bør du minimum tenke på?
14. Hvorfor kan en database passe bedre enn CSV i et større lagersystem?
15. Nevn to tiltak for å beskytte personopplysninger.
16. Hvordan kan du forbedre brukervennligheten i et program?
17. Hvordan kan digitale systemer både hjelpe og skade samfunnet?

## Minioppgave fra blankt ark

Skriv pseudokode eller kode for dette:

- Du har en liste med tre priser.
- Du skal beregne summen.
- Hvis summen er over 100, skriv «Over 100», ellers skriv «100 eller mindre».
- Forklar hvordan du ville testet løsningen.

**Modelløsning i pseudokode:**

```text
sum = 0
FOR hver pris i prislisten:
    sum = sum + pris

HVIS sum > 100:
    SKRIV "Over 100"
ELLERS:
    SKRIV "100 eller mindre"
```

For en god forklaring sier du hva listen inneholder, hva løkken gjør, hvordan summen bygges opp, hva betingelsen sjekker og hvilke testverdier du bruker.

---

# DEL 10 – KILDER, AVGRENSNINGER OG FAGLIG PÅLITELIGHET

## Offisielle kilder

1. **Utdanningsdirektoratet – kompetansemål etter Informasjonsteknologi 2, læreplan INF01-03:**  
   https://www.udir.no/lk20/inf01-03/kompetansemaal-og-vurdering/kv978

2. **Utdanningsdirektoratet – REA3050, Informasjonsteknologi 2 muntlig-praktisk:**  
   https://www.udir.no/lk20/fagkoder/rea3050

3. **Utdanningsdirektoratet – regler for muntlig og muntlig-praktisk eksamen:**  
   https://www.udir.no/eksamen-og-prover/eksamen/muntlig-eksamen/

4. **Oslo kommune – eksamen i videregående skole:**  
   https://www.oslo.kommune.no/skole-og-utdanning/eksamen-og-elevvurdering/eksamen/eksamen-i-videregaende-skole

## Hva kildene fastslår

- Læreplanen INF01-03 inneholder 11 kompetansemål etter Informasjonsteknologi 2.
- REA3050 er muntlig-praktisk, lokalt utarbeidet og lokalt sensurert.
- Udir beskriver at eksamen skal gi kandidaten anledning til å vise kompetanse i så stor del av faget som eksamensformen tillater, og at oppgaver bør være åpne nok til at kandidaten kan ta egne valg.
- Oslo kommunes informasjon oppgir at muntlig-praktisk eksamen kan vare inntil 45 minutter og at tema/problemstilling/oppgave utarbeides lokalt.
- Udirs regler omtaler forberedelsesdel for LK20-fag innenfor bestemte rammer. Nøyaktig ordning og hjelpemidler må kontrolleres mot kandidatens lokale eksamensinformasjon.

## Avgrensninger

- Oppgavene i denne filen er **egenlagde treningsoppgaver**, ikke tidligere ekte Oslo-eksamensoppgaver.
- Java-kode er bare et konsekvent eksempel. Den beviser ikke at Java er språket kandidaten må bruke.
- Denne pakken er laget for å prioritere læring under ekstremt knapp tid. Den dekker ikke hvert tema like dypt.
- En vellykket treningsøkt garanterer ikke bestått. Det er kompetansen kandidaten faktisk viser på eksamensdagen som vurderes.

