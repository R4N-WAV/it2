/*
 * KRISEØKT – 2 TIMER (søndag 29.11, 17:30–19:30).
 * Oppgavene bygger på IT2_REA3050_PENSUM_OG_2TIMERS_EKSAMENSTRENING.md (DEL 2–4 og DEL 9).
 * Java er treningsspråk (appen og fagfilen bruker Java) – ikke et eksamenskrav.
 * Alle fasitKode-programmer kjøres med ekte Java i src/test/java.test.ts.
 * Id-er starter med «k-» slik at kriseøkten kan nullstilles uten å røre Kodelab-historikken.
 */
import { java, main, medKlasser } from '../helg/java';
import type { HelgOppgave } from '../helg/typer';

/** De tolv kjerneområdene som spores separat (masterprompt §9). */
export type Omr = 'var' | 'if' | 'lokke' | 'liste' | 'metode' | 'spor' | 'feiltest' | 'oop' | 'uml' | 'data' | 'etikk' | 'ux';
export const OMRADER: { id: Omr; navn: string; prio: 'MÅ KUNNE' | 'BØR KUNNE' }[] = [
  { id: 'var', navn: 'Variabler, datatyper og uttrykk', prio: 'MÅ KUNNE' },
  { id: 'if', navn: 'If/else og boolsk logikk', prio: 'MÅ KUNNE' },
  { id: 'lokke', navn: 'Løkker', prio: 'MÅ KUNNE' },
  { id: 'liste', navn: 'Lister og arrayer', prio: 'MÅ KUNNE' },
  { id: 'metode', navn: 'Funksjoner/metoder', prio: 'MÅ KUNNE' },
  { id: 'spor', navn: 'Kodelesing og sporing', prio: 'MÅ KUNNE' },
  { id: 'feiltest', navn: 'Feilsøking og testing', prio: 'MÅ KUNNE' },
  { id: 'oop', navn: 'Klasse, objekt, konstruktør, metode', prio: 'MÅ KUNNE' },
  { id: 'uml', navn: 'Modellering og UML', prio: 'BØR KUNNE' },
  { id: 'data', navn: 'Dataformater og datasett', prio: 'BØR KUNNE' },
  { id: 'etikk', navn: 'Etikk, personvern og sikkerhet', prio: 'BØR KUNNE' },
  { id: 'ux', navn: 'Brukervennlighet, systemutvikling og alternativer', prio: 'BØR KUNNE' },
];
export const omrNavn = (o: Omr) => OMRADER.find((x) => x.id === o)!.navn;

const AL = 'import java.util.ArrayList;';
const BLANK = 'public class Main {\n    public static void main(String[] args) {\n        \n    }\n}';

type KO = HelgOppgave & { omr: Omr };

const VARE_ENKEL = `class Vare {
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
}`;

const LAGER_MAIN = `ArrayList<Vare> varer = new ArrayList<>();
varer.add(new Vare("Kaffe", 40.0, 12));
varer.add(new Vare("Brød", 29.0, 8));
varer.add(new Vare("Melk", 22.5, 5));

for (Vare vare : varer) {
    System.out.println(vare.navn + " - " + vare.antall + " stk");
}
System.out.println("Lagerverdi: " + beregnLagerverdi(varer));

selg(varer, "Kaffe", 3);
selg(varer, "Melk", 10);
selg(varer, "Te", 1);
System.out.println("Lagerverdi: " + beregnLagerverdi(varer));`;

const LAGER_SELG = `static void selg(ArrayList<Vare> varer, String navn, int antall) {
    Vare funnet = finnVare(varer, navn);
    if (funnet == null) {
        System.out.println(navn + ": varen finnes ikke");
    } else if (funnet.selg(antall)) {
        System.out.println(navn + ": salg registrert, " + funnet.antall + " igjen");
    } else {
        System.out.println(navn + ": salget avvist");
    }
}`;

const LAGER_STUBBER = `static double beregnLagerverdi(ArrayList<Vare> varer) {
    // TODO: gå gjennom alle varene og summer vare.lagerverdi()
    return 0;
}

static Vare finnVare(ArrayList<Vare> varer, String navn) {
    // TODO: gå gjennom listen og returner varen som har riktig navn
    return null;
}`;

const LAGER_LOSNING = `static double beregnLagerverdi(ArrayList<Vare> varer) {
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
}`;

const lager = (metoder: string) => `${AL}\n\npublic class Main {\n    public static void main(String[] args) {\n${LAGER_MAIN.split('\n').map((l) => (l ? '        ' + l : l)).join('\n')}\n    }\n\n${(LAGER_SELG + '\n\n' + metoders(metoder)).split('\n').map((l) => (l ? '    ' + l : l)).join('\n')}\n}\n\n${VARE_ENKEL}`;
const metoders = (m: string) => m;

export const KRISE_OPPGAVER: KO[] = [
  /* ================= DEL 1 – DIAGNOSE ================= */
  {
    id: 'k-d1-ibo', omr: 'var', ferdighet: 'variabler', trinn: 'forklar', tittel: 'Input → behandling → output', kilde: 'Pensum DEL 2 §1',
    oppgave: `Et program skal regne ut hva en kinotur koster for en vennegjeng. Billetten koster 120 kr. Grupper på 5 eller flere får 10 % rabatt.

Skriv (uten å se i teksten over):

1. **Input** – hva programmet får inn.
2. **Behandling** – reglene/beregningen, gjerne som nummererte steg (en algoritme).
3. **Output** – hva programmet gir ut.
4. Ett konkret testeksempel: input og forventet output.`,
    hint: ['Spør deg selv: hvilke tall MÅ programmet vite før det kan regne?', 'Input er to tall. Behandlingen har en betingelse (5 eller flere?).', 'Input: billettpris og antall personer. Behandling: total = pris * antall; HVIS antall >= 5: total = total * 0.9. Output: … (fyll inn selv)'],
    fasit: `- **Input:** billettpris (120) og antall personer.
- **Behandling:** 1) total = pris × antall. 2) Hvis antall ≥ 5: total = total × 0,9 (10 % rabatt).
- **Output:** totalprisen som skal betales.
- **Test:** 4 personer → 480 kr (ingen rabatt). 5 personer → 600 × 0,9 = 540 kr (grenseverdien 5 gir rabatt).

**Vanlig feil:** å glemme betingelsen, eller å teste bare ett «vanlig» tilfelle. Grenseverdien (akkurat 5) er den viktigste testen.`,
    sjekk: ['Jeg nevnte begge inputene (pris og antall).', 'Behandlingen har en betingelse for rabatten.', 'Jeg skrev et konkret testeksempel med forventet resultat.'],
    muntlig: ['Forklar høyt: hva er en algoritme? Bruk kinoturen som eksempel.'],
  },
  {
    id: 'k-d1-les', omr: 'spor', ferdighet: 'variabler', trinn: 'forutsi', tittel: 'Les et lite kodeuttrykk', kilde: 'Egenlaget',
    oppgave: 'Les koden. **Uten å kjøre den:** hva skrives ut? Husk at datamaskinen gjør ganging før pluss, akkurat som i matte.',
    kode: main('int a = 4;\nint b = 3;\nint svar = a * b + 2;\nSystem.out.println(svar);'),
    hint: ['Finn verdiene til a og b først.', 'Regn a * b først, deretter + 2.', '4 * 3 = 12. 12 + 2 = ?'],
    svar: { sporsmal: 'Hva skrives ut?', godta: ['14'] },
    fasit: '`a * b + 2` = `4 * 3 + 2` = `12 + 2` = **14**. Ganging regnes før pluss. Variabelen `svar` får verdien 14, og `println` skriver den ut.',
    fasitKode: main('int a = 4;\nint b = 3;\nint svar = a * b + 2;\nSystem.out.println(svar);'), utskrift: '14',
    muntlig: ['Hva er input, behandling og output i denne lille koden?'],
  },

  /* ================= DEL 2 – KODE FRA NULL ================= */
  {
    id: 'k-var-forutsi', omr: 'var', ferdighet: 'variabler', trinn: 'forutsi', tittel: 'Forutsi: totalpris', kilde: 'Pensum §2 minioppgave',
    oppgave: 'Du har `pris = 150` og `antall = 4`. Hva blir `total` når `total = pris * antall`? Skriv tallet.',
    kode: main('int pris = 150;\nint antall = 4;\nint total = pris * antall;\nSystem.out.println(total);'),
    hint: ['`*` betyr ganging.', 'Regn 150 * 4.', '150 * 4 = 600'],
    svar: { sporsmal: 'Hva er verdien av total?', godta: ['600'] },
    fasit: '`150 * 4 = 600`. `=` betyr: regn ut høyre side, og legg resultatet i variabelen til venstre.',
    fasitKode: main('int pris = 150;\nint antall = 4;\nint total = pris * antall;\nSystem.out.println(total);'), utskrift: '600',
    muntlig: ['Hva er forskjellen på `=` og `==`?'],
  },
  {
    id: 'k-var-skriv', omr: 'var', ferdighet: 'variabler', trinn: 'skriv', tittel: 'Skriv selv: regn ut et kjøp', kilde: 'Pensum DEL 3 oppgave 1',
    oppgave: `**Krav:** Et produkt koster 150 kroner. Kunden kjøper 4. Lag variabler og beregn totalen.

Tenk først (si det høyt): Hvilke variabler trenger du? Hvilke datatyper passer (\`int\`, \`double\`)? Hvilken operator?

Skriv koden inne i \`main\` fra blankt ark. Kjør den (\`java Main.java\`) og lim inn utskriften – eller trykk «Jeg kunne ikke kjøre» hvis du ikke har Java tilgjengelig.`,
    hint: ['Du trenger én variabel for pris, én for antall og én for total.', 'Totalen er pris multiplisert med antall. Skriv den ut med System.out.println(...).', 'double pris = 150.0;\nint antall = 4;\ndouble total = ______;\nSystem.out.println(total);'],
    fasit: java(main('double pris = 150.0;\nint antall = 4;\ndouble total = pris * antall;\nSystem.out.println(total);')) + `

**Logikken:** pris og antall lagres i variabler (input), de multipliseres (behandling), og resultatet skrives ut (output). Output er \`600.0\` fordi \`double\` alltid vises med desimal.

**Vanlige feil:** glemme \`;\`, skrive \`Double\`/\`INT\` med feil store bokstaver, eller bruke \`+\` i stedet for \`*\`.`,
    fasitKode: main('double pris = 150.0;\nint antall = 4;\ndouble total = pris * antall;\nSystem.out.println(total);'), utskrift: '600.0',
    krav: [['(int|double)\\s+\\w+\\s*=', 'Lag minst én variabel med datatype (int/double).'], ['\\*', 'Du må gange (*) pris og antall.'], ['System\\.out\\.println', 'Skriv ut resultatet med System.out.println.']],
    muntlig: ['Hvorfor valgte du `int` for antall og `double` for pris?', 'Hva skjer hvis antall er 0? Hvordan ville du hindret negativt antall?'],
  },
  {
    id: 'k-if-forutsi', omr: 'if', ferdighet: 'if', trinn: 'forutsi', tittel: 'Forutsi: else if i riktig rekkefølge', kilde: 'Pensum §4',
    oppgave: 'Programmet sjekker betingelsene **ovenfra og ned** og stopper ved den første som er sann. Hva skrives ut?',
    kode: main('int poeng = 72;\n\nif (poeng >= 90) {\n    System.out.println("A");\n} else if (poeng >= 60) {\n    System.out.println("Bestått");\n} else {\n    System.out.println("Ikke bestått");\n}'),
    hint: ['Er 72 >= 90?', 'Nei. Gå videre til neste betingelse: er 72 >= 60?', 'Ja – da kjøres den blokken, og resten hoppes over.'],
    svar: { sporsmal: 'Hva skrives ut?', godta: ['Bestått'] },
    fasit: '72 er ikke ≥ 90, så første blokk hoppes over. 72 er ≥ 60, så programmet skriver **Bestått**, og `else` hoppes over. Rekkefølgen betyr noe: hvis `poeng >= 60` stod først, ville også 95 poeng gitt «Bestått».',
    fasitKode: main('int poeng = 72;\n\nif (poeng >= 90) {\n    System.out.println("A");\n} else if (poeng >= 60) {\n    System.out.println("Bestått");\n} else {\n    System.out.println("Ikke bestått");\n}'), utskrift: 'Bestått',
    muntlig: ['Hva ville skjedd med poeng = 60? Og med 59? Hvorfor er det viktig å teste nettopp disse?'],
  },
  {
    id: 'k-if-skriv', omr: 'if', ferdighet: 'if', trinn: 'skriv', tittel: 'Skriv selv: lagerstatus med if/else', kilde: 'Pensum DEL 3 oppgave 2',
    oppgave: `**Krav:** En vare har \`antall = 3\`. Hvis antall er større enn 0, skriv \`På lager\`. Ellers skriv \`Utsolgt\`.

Skriv fra blankt ark. Når det virker: endre \`antall\` til 1, 0 og -2 og se hva som skjer. Bør systemet tillate -2?`,
    hint: ['Programmet skal velge mellom to utskrifter – det er et if/else.', 'Betingelsen er antall > 0. Syntaks: if (betingelse) { ... } else { ... }', 'int antall = 3;\nif (antall > 0) {\n    System.out.println("På lager");\n} else {\n    ______\n}'],
    fasit: java(main('int antall = 3;\nif (antall > 0) {\n    System.out.println("På lager");\n} else {\n    System.out.println("Utsolgt");\n}')) + `

**Test:** 3 → På lager. 1 → På lager (grense rett over 0). 0 → Utsolgt (grenseverdi). -2 → «Utsolgt», men et negativt lager er egentlig en **feil i dataene** – systemet burde hindre at antall noen gang blir negativt (validering).

**Vanlige feil:** \`antall >= 0\` (da blir 0 «På lager»), glemt klammeparentes, eller \`=\` i stedet for \`>\`.`,
    fasitKode: main('int antall = 3;\nif (antall > 0) {\n    System.out.println("På lager");\n} else {\n    System.out.println("Utsolgt");\n}'), utskrift: 'På lager',
    krav: [['if\\s*\\(', 'Du trenger en if-setning.'], ['else', 'Du trenger en else-del for «Utsolgt».'], ['>\\s*0', 'Betingelsen bør være antall > 0.']],
    muntlig: ['Hvilke tre testverdier ville du brukt, og hvorfor?'],
  },
  {
    id: 'k-lok-forutsi', omr: 'lokke', ferdighet: 'lokker', trinn: 'forutsi', tittel: 'Forutsi: når stopper løkken?', kilde: 'Pensum §5',
    oppgave: 'Les for-løkken. Den har tre deler: startverdi, betingelse og oppdatering. **Hvor mange linjer** skrives ut?',
    kode: main('for (int i = 0; i < 3; i++) {\n    System.out.println(i);\n}'),
    hint: ['i starter på 0.', 'Løkken fortsetter så lenge i < 3. i øker med 1 hver runde.', 'i = 0, 1, 2 skrives ut. Når i = 3 er i < 3 usann.'],
    svar: { sporsmal: 'Hvor mange linjer skrives ut?', godta: ['3', 'tre'] },
    fasit: 'Utskriften er `0`, `1`, `2` – **tre linjer**. Når `i` blir 3, er `i < 3` usann og løkken stopper. Løkken starter på 0, ikke 1.',
    fasitKode: main('for (int i = 0; i < 3; i++) {\n    System.out.println(i);\n}'), utskrift: '0\n1\n2',
    muntlig: ['Hva er de tre delene i en for-løkke, og hva gjør hver del?'],
  },
  {
    id: 'k-lok-spor', omr: 'spor', ferdighet: 'lokker', trinn: 'spor', tittel: 'Spor: summen bygges opp', kilde: 'Pensum DEL 3 oppgave 3',
    oppgave: `Ikke bare kopier – **spor** koden. Lag tabellen på papir og fyll ut \`sum\` etter hver runde:

| Runde | i | priser[i] | sum etter runden |
|---|---:|---:|---:|
| Start | – | – | 0 |
| 1 | 0 | 20 | ? |
| 2 | 1 | 35 | ? |
| 3 | 2 | 50 | ? |`,
    kode: main('int[] priser = {20, 35, 50};\nint sum = 0;\n\nfor (int i = 0; i < priser.length; i++) {\n    sum = sum + priser[i];\n}\n\nSystem.out.println(sum);'),
    hint: ['Etter runde 1: sum = 0 + 20.', 'Runde 2 bruker den NYE summen: sum = 20 + 35.', 'Etter runde 2 er sum 55. Runde 3: 55 + 50 = ?'],
    svar: { sporsmal: 'Hva er sum etter runde 2? (og hva blir utskriften til slutt – tenk det, men skriv bare tallet etter runde 2)', godta: ['55'] },
    fasit: `| Runde | i | priser[i] | sum |
|---|---:|---:|---:|
| Start | – | – | 0 |
| 1 | 0 | 20 | 20 |
| 2 | 1 | 35 | 55 |
| 3 | 2 | 50 | 105 |

Utskrift: **105**. \`sum = sum + priser[i]\` betyr: ta den gamle summen, legg til neste pris, og lagre resultatet som ny sum.

**Sensoroppfølging:** Grensen er \`i < priser.length\` fordi siste gyldige indeks er \`length - 1\` (2). \`i <= priser.length\` ville prøvd \`priser[3]\` og krasjet.`,
    fasitKode: main('int[] priser = {20, 35, 50};\nint sum = 0;\n\nfor (int i = 0; i < priser.length; i++) {\n    sum = sum + priser[i];\n}\n\nSystem.out.println(sum);'), utskrift: '105',
    muntlig: ['Hvorfor er grensen `i < priser.length` og ikke `i <= priser.length`?'],
  },
  {
    id: 'k-lis-forutsi', omr: 'liste', ferdighet: 'lister', trinn: 'forutsi', tittel: 'Forutsi: indeks starter på 0', kilde: 'Pensum §6 minioppgave',
    oppgave: 'Arrayen er `{4, 8, 10}`. Hva skrives ut?',
    kode: main('int[] tall = {4, 8, 10};\nSystem.out.println(tall[1]);'),
    hint: ['Første element har indeks 0.', 'tall[0] er 4. Hva er tall[1]?', 'Indeks 1 er det ANDRE elementet.'],
    svar: { sporsmal: 'Hva skrives ut?', godta: ['8'] },
    fasit: '`tall[1]` er det **andre** elementet: **8**. Indeks 0 er 4, indeks 1 er 8, indeks 2 er 10. Summen av alle er 22.',
    fasitKode: main('int[] tall = {4, 8, 10};\nSystem.out.println(tall[1]);'), utskrift: '8',
    muntlig: ['Hvorfor bruker vi en array i stedet for tre variabler `tall1`, `tall2`, `tall3`?'],
  },
  {
    id: 'k-lis-fullfor', omr: 'liste', ferdighet: 'lister', trinn: 'fullfor', tittel: 'Fullfør: summen av en array', kilde: 'Pensum §6',
    oppgave: 'Fyll inn de to tomme feltene (`______`) slik at programmet skriver ut `Sum: 22`. Kjør det og lim inn utskriften.',
    kode: main('int[] tall = {4, 8, 10};\nint sum = 0;\n\nfor (int i = 0; i < ______; i++) {\n    sum = ______;\n}\n\nSystem.out.println("Sum: " + sum);'),
    hint: ['Løkken skal gå gjennom alle elementene i arrayen.', 'Lengden på en array får du med tall.length. Elementet i runde i er tall[i].', 'for (int i = 0; i < tall.length; i++) {\n    sum = sum + ______;\n}'],
    fasit: java(main('int[] tall = {4, 8, 10};\nint sum = 0;\n\nfor (int i = 0; i < tall.length; i++) {\n    sum = sum + tall[i];\n}\n\nSystem.out.println("Sum: " + sum);')) + '\n\n`tall.length` er 3, så i blir 0, 1 og 2. Hver runde legges `tall[i]` til summen. **Vanlig feil:** `sum = tall[i]` – da overskrives summen og du får bare siste tall (10).',
    fasitKode: main('int[] tall = {4, 8, 10};\nint sum = 0;\n\nfor (int i = 0; i < tall.length; i++) {\n    sum = sum + tall[i];\n}\n\nSystem.out.println("Sum: " + sum);'), utskrift: 'Sum: 22',
    krav: [['tall\\.length', 'Bruk tall.length som grense.'], ['sum\\s*=\\s*sum\\s*\\+\\s*tall\\[i\\]|sum\\s*\\+=\\s*tall\\[i\\]', 'Summen må bygges opp: sum = sum + tall[i].'], ['^(?![\\s\\S]*______)', 'Det står fortsatt ______ i koden.']],
    muntlig: ['Hva ville skjedd hvis du skrev `sum = tall[i];`?'],
  },
  {
    id: 'k-del2-overfor', omr: 'lokke', ferdighet: 'lokker', trinn: 'overfor', tittel: 'Overfør: tell dager med besøk', kilde: 'Egenlaget',
    oppgave: `Ny situasjon, samme idé (løkke + liste + if):

Et bibliotek har registrert antall besøkende fire dager: \`{12, 7, 0, 5}\`. Skriv et program som **teller** hvor mange dager som hadde minst én besøkende, og skriver ut:

\`\`\`text
Dager med besøk: 3
\`\`\`

Skriv fra blankt ark. Si først høyt: hva er input, behandling og output?`,
    hint: ['Du trenger en array, en tellervariabel som starter på 0, og en løkke.', 'Inne i løkken: if (besok[i] > 0) { teller = teller + 1; }', 'int[] besok = {12, 7, 0, 5};\nint teller = 0;\nfor (int i = 0; i < besok.length; i++) {\n    if (______) {\n        teller++;\n    }\n}\nSystem.out.println("Dager med besøk: " + teller);'],
    fasit: java(main('int[] besok = {12, 7, 0, 5};\nint teller = 0;\n\nfor (int i = 0; i < besok.length; i++) {\n    if (besok[i] > 0) {\n        teller++;\n    }\n}\n\nSystem.out.println("Dager med besøk: " + teller);')) + '\n\n**Mønsteret «tell de som oppfyller et krav»:** teller = 0 før løkken, if inni løkken, skriv ut etter løkken. Samme mønster brukes til å telle varer på lager, elever over 18 osv. **Vanlig feil:** å skrive ut inne i løkken (gir fire linjer).',
    fasitKode: main('int[] besok = {12, 7, 0, 5};\nint teller = 0;\n\nfor (int i = 0; i < besok.length; i++) {\n    if (besok[i] > 0) {\n        teller++;\n    }\n}\n\nSystem.out.println("Dager med besøk: " + teller);'), utskrift: 'Dager med besøk: 3',
    krav: [['\\{\\s*12\\s*,\\s*7\\s*,\\s*0\\s*,\\s*5\\s*\\}', 'Lag arrayen {12, 7, 0, 5}.'], ['for\\s*\\(', 'Bruk en løkke.'], ['if\\s*\\(', 'Bruk en if inne i løkken.']],
    muntlig: ['Hvordan ville du endret programmet til å regne ut gjennomsnittlig antall besøkende?'],
  },

  /* ================= DEL 3 – FUNKSJONER, KODELESING, FEILSØKING ================= */
  {
    id: 'k-met-forutsi', omr: 'metode', ferdighet: 'metoder', trinn: 'forutsi', tittel: 'Forutsi: to metodekall', kilde: 'Egenlaget',
    oppgave: 'Metoden `doble` tar inn et tall (parameter) og **returnerer** dobbelt så mye. Hva skrives ut?',
    kode: main('System.out.println(doble(3) + doble(4));', '', 'static int doble(int x) {\n    return x * 2;\n}'),
    hint: ['Regn ut hvert kall for seg.', 'doble(3) returnerer 6. Hva returnerer doble(4)?', '6 + 8 = ?'],
    svar: { sporsmal: 'Hva skrives ut?', godta: ['14'] },
    fasit: '`doble(3)` returnerer 6 og `doble(4)` returnerer 8. Returverdiene brukes videre i uttrykket: 6 + 8 = **14**. `3` og `4` er **argumenter**; `x` er **parameteren**.',
    fasitKode: main('System.out.println(doble(3) + doble(4));', '', 'static int doble(int x) {\n    return x * 2;\n}'), utskrift: '14',
    muntlig: ['Hva er forskjellen på parameter og argument?', 'Hva er forskjellen på `return` og `println`?'],
  },
  {
    id: 'k-met-fullfor', omr: 'metode', ferdighet: 'metoder', trinn: 'fullfor', tittel: 'Fullfør: metoden beregnTotal', kilde: 'Pensum DEL 3 oppgave 4',
    oppgave: '**Krav:** Metoden skal ta inn pris og antall og **returnere** totalprisen. Skriv logikken der kommentaren står. Programmet skal skrive ut `100.0`.',
    kode: main('double resultat = beregnTotal(25.0, 4);\nSystem.out.println(resultat);', '', 'static double beregnTotal(double pris, int antall) {\n    // skriv logikken her\n}'),
    hint: ['Metoden må sende et svar tilbake – hvilket nøkkelord gjør det?', 'return + et uttrykk som bruker parameterne pris og antall.', 'return pris * ______;'],
    fasit: java(main('double resultat = beregnTotal(25.0, 4);\nSystem.out.println(resultat);', '', 'static double beregnTotal(double pris, int antall) {\n    return pris * antall;\n}')) + '\n\n`double` foran metodenavnet er **returtypen**. `pris` og `antall` er **parametere**; 25.0 og 4 er **argumenter**. `return` sender verdien tilbake til linjen som kalte metoden, der den lagres i `resultat`. **Vanlig feil:** å skrive `System.out.println(pris * antall)` inne i metoden i stedet for `return` – da får du kompileringsfeil fordi metoden lover å returnere en `double`.',
    fasitKode: main('double resultat = beregnTotal(25.0, 4);\nSystem.out.println(resultat);', '', 'static double beregnTotal(double pris, int antall) {\n    return pris * antall;\n}'), utskrift: '100.0',
    krav: [['return\\s+pris\\s*\\*\\s*antall|return\\s+antall\\s*\\*\\s*pris|return\\s+\\w+', 'Metoden må ha en return-setning.']],
    muntlig: ['Hvorfor er det nyttig å legge beregningen i en egen metode?'],
  },
  {
    id: 'k-spor-if', omr: 'spor', ferdighet: 'if', trinn: 'spor', tittel: 'Spor: hvilken blokk kjøres?', kilde: 'Pensum DEL 3 oppgave 5',
    oppgave: `Svar på papir før du skriver svaret:

1. Hva er startverdien til \`x\` og \`y\`?
2. Er \`x < y\` sann eller usann?
3. Hvilken blokk kjøres?
4. Hva blir sluttverdiene?`,
    kode: main('int x = 2;\nint y = 5;\n\nif (x < y) {\n    x = x + 3;\n} else {\n    y = y + 3;\n}\n\nSystem.out.println(x);\nSystem.out.println(y);'),
    hint: ['x = 2 og y = 5. Er 2 < 5?', 'Ja – da kjøres bare if-blokken. else hoppes over.', 'x blir 2 + 3. y endres ikke.'],
    svar: { sporsmal: 'Hva skrives ut? (skriv x og y med mellomrom)', godta: ['5 5'] },
    fasit: '`x < y` (2 < 5) er **sann**, så `x = x + 3` kjøres og x blir 5. `else`-blokken hoppes over, så y forblir 5. Utskrift: **5** og **5**.',
    fasitKode: main('int x = 2;\nint y = 5;\n\nif (x < y) {\n    x = x + 3;\n} else {\n    y = y + 3;\n}\n\nSystem.out.println(x);\nSystem.out.println(y);'), utskrift: '5\n5',
    muntlig: ['Hvordan sporer du kode du ikke forstår? Beskriv metoden.'],
  },
  {
    id: 'k-feil-logisk', omr: 'feiltest', ferdighet: 'feil', trinn: 'rett', tittel: 'Feilsøk: logisk feil i totalpris', kilde: 'Pensum §8',
    oppgave: `Programmet skal beregne totalprisen for 4 varer à 25 kr. Det **kjører**, men svaret er feil.

1. Hva skriver programmet ut nå?
2. Hvilken **feiltype** er dette (syntaks, kjøretid, logisk, type)? Hvorfor?
3. Rett koden i editoren.
4. Beskriv en test som ville avslørt feilen.`,
    kode: main('int pris = 25;\nint antall = 4;\nint total = pris + antall;\nSystem.out.println(total);'),
    hint: ['Regn ut hva programmet faktisk skriver ut: 25 + 4.', 'Programmet kjører uten feilmelding – men resultatet er feil. Hvilken feiltype er det?', 'Bytt operatoren på linje 3: int total = pris ______ antall;'],
    fasit: java(main('int pris = 25;\nint antall = 4;\nint total = pris * antall;\nSystem.out.println(total);')) + '\n\nProgrammet skrev **29** i stedet for **100**. Det er en **logisk feil**: koden er gyldig Java og kjører, men logikken er feil (`+` i stedet for `*`). **Test som avslører den:** pris 25, antall 4 → forventet 100. Sammenlign forventet og faktisk resultat.',
    fasitKode: main('int pris = 25;\nint antall = 4;\nint total = pris * antall;\nSystem.out.println(total);'), utskrift: '100',
    krav: [['pris\\s*\\*\\s*antall|antall\\s*\\*\\s*pris', 'Totalen må være pris * antall.']],
    muntlig: ['Hva er forskjellen på en logisk feil og en syntaksfeil?'],
  },
  {
    id: 'k-feil-syntaks', omr: 'feiltest', ferdighet: 'feil', trinn: 'rett', tittel: 'Feilsøk: to syntaksfeil', kilde: 'Egenlaget',
    oppgave: 'Programmet kompilerer ikke. Det er **to syntaksfeil** (brudd på Javas skriveregler). Finn begge, rett dem og si hva feilmeldingen sannsynligvis ville pekt på. Riktig utskrift er `Antall: 5`.',
    kode: main('int antall = 5\nSystem.out.println("Antall: " + antall;'),
    hint: ['Se på slutten av hver linje.', 'Hver instruksjon i Java slutter med ; – og hver ( må ha en ).', 'Linje 1 mangler ;. Linje 2 mangler en ) før ;.'],
    fasit: java(main('int antall = 5;\nSystem.out.println("Antall: " + antall);')) + '\n\nFeil 1: manglende `;` etter `int antall = 5`. Feil 2: manglende `)` i `println(...)`. Kompilatoren skriver noe som `\';\' expected` eller `\')\' expected` og peker på linjen. **Syntaksfeil** stopper programmet før det i det hele tatt kjører.',
    fasitKode: main('int antall = 5;\nSystem.out.println("Antall: " + antall);'), utskrift: 'Antall: 5',
    krav: [['int antall\\s*=\\s*5\\s*;', 'Linje 1 mangler fortsatt semikolon.'], ['\\+\\s*antall\\s*\\)\\s*;', 'println-linjen mangler fortsatt en ) før ;.']],
    muntlig: ['Hvordan går du systematisk fram når programmet ikke virker?'],
  },
  {
    id: 'k-feil-to', omr: 'feiltest', ferdighet: 'feil', trinn: 'rett', tittel: 'Feilsøk: indeksfeil og heltallsdivisjon', kilde: 'Pensum DEL 3 oppgave 6',
    oppgave: `Programmet skal skrive ut gjennomsnittet av \`{3, 5, 2}\` (riktig svar ≈ 3,33). Det har **to problemer**:

1. Ett gir en **kjøretidsfeil** (programmet krasjer). Hvilken linje, og hvorfor?
2. Ett gir et **feil svar** selv når krasjet er rettet. Hvorfor?

Rett begge i editoren.`,
    kode: main('int[] antall = {3, 5, 2};\nint sum = 0;\n\nfor (int i = 0; i <= antall.length; i++) {\n    sum = sum + antall[i];\n}\n\nSystem.out.println("Gjennomsnitt: " + sum / antall.length);'),
    hint: ['Hvilke indekser finnes i en array med 3 elementer? Hvilke indekser prøver løkken?', 'i <= antall.length går til i = 3. Og: int delt på int i Java gir et heltall (10 / 3 = 3).', 'Bruk i < antall.length, og (double) sum / antall.length.'],
    fasit: java(main('int[] antall = {3, 5, 2};\nint sum = 0;\n\nfor (int i = 0; i < antall.length; i++) {\n    sum = sum + antall[i];\n}\n\ndouble gjennomsnitt = (double) sum / antall.length;\nSystem.out.println("Gjennomsnitt: " + gjennomsnitt);')) + '\n\n1. `i <= antall.length` går én indeks for langt (**off-by-one**). Siste gyldige indeks er 2, men løkken prøver `antall[3]` → `ArrayIndexOutOfBoundsException` (kjøretidsfeil).\n2. `sum / antall.length` er `int / int` = **heltallsdivisjon**: 10 / 3 = 3. `(double) sum` gjør beregningen med desimaler: 3,333…\n\n**Test:** grenseverdien (siste element) og et datasett der gjennomsnittet ikke er et heltall.',
    fasitKode: main('int[] antall = {3, 5, 2};\nint sum = 0;\n\nfor (int i = 0; i < antall.length; i++) {\n    sum = sum + antall[i];\n}\n\ndouble gjennomsnitt = (double) sum / antall.length;\nSystem.out.println("Gjennomsnitt: " + gjennomsnitt);'), utskrift: 'Gjennomsnitt: 3.33',
    krav: [['i\\s*<\\s*antall\\.length', 'Løkkegrensen må være i < antall.length.'], ['\\(double\\)', 'Konverter til double før du deler.']],
    muntlig: ['Hva er en off-by-one-feil?', 'Hvorfor tester du grenseverdier?'],
  },
  {
    id: 'k-test-tabell', omr: 'feiltest', ferdighet: 'testing', trinn: 'skriv', tittel: 'Lag en testtabell', kilde: 'Pensum §9',
    oppgave: `Metoden \`erGyldigAntall(int antall)\` skal returnere \`true\` når antallet er mellom 1 og 100 (begge inkludert), ellers \`false\`.

Lag en testtabell med **minst fire** testtilfeller: input, forventet resultat og hvorfor du tester akkurat det. Ha med **normaltilfelle**, **grenseverdier** og **ugyldig input**.

| Test | Input | Forventet | Hvorfor |
|---|---|---|---|`,
    hint: ['Tre typer: vanlig, akkurat ved grensen, og noe som ikke skal godtas.', 'Grensene er 1 og 100. Test både rett innenfor og rett utenfor.', 'Normal: 50 → true. Grense: 1 → true, 0 → false, 100 → ?, 101 → ? Ugyldig: -5 → ?'],
    fasit: `| Test | Input | Forventet | Hvorfor |
|---|---|---|---|
| Normal | 50 | true | Vanlig bruk |
| Grense nedre | 1 | true | Minste gyldige verdi |
| Rett under | 0 | false | Ugyldig, rett utenfor grensen |
| Grense øvre | 100 | true | Største gyldige verdi |
| Rett over | 101 | false | Ugyldig, rett utenfor grensen |
| Ugyldig | -5 | false | Negativt antall gir ikke mening |

**Hvorfor grenseverdier?** De fleste feil ligger akkurat ved grensen (\`<\` i stedet for \`<=\`). En **enhetstest** tester én metode isolert slik.`,
    sjekk: ['Jeg har minst ett normaltilfelle.', 'Jeg har testet begge grensene (1 og 100).', 'Jeg har ugyldig input (0, 101 eller negativt).', 'Hver rad har forventet resultat.'],
    muntlig: ['Hvordan kan du teste en metode uten å teste hele appen?', 'Hvordan vet du at løsningen din fungerer?'],
  },
  {
    id: 'k-met-overfor', omr: 'metode', ferdighet: 'metoder', trinn: 'overfor', tittel: 'Overfør: metoden beregnRabatt', kilde: 'Egenlaget',
    oppgave: `Skriv en metode \`beregnRabatt(double pris)\` som returnerer prisen med 20 % rabatt (\`pris * 0.8\`) hvis prisen er **over 500**, ellers den vanlige prisen.

Metoden skal stå **utenfor** \`main\`, men inne i \`class Main\`. Bruk denne koden i \`main\`:

\`\`\`java
System.out.println(beregnRabatt(1000));
System.out.println(beregnRabatt(300));
\`\`\`

Forventet utskrift: \`800.0\` og \`300.0\`.`,
    hint: ['Metoden trenger en parameter, en betingelse og return.', 'static double beregnRabatt(double pris) { if (pris > 500) { return ...; } return ...; }', 'static double beregnRabatt(double pris) {\n    if (pris > 500) {\n        return pris * 0.8;\n    }\n    return ______;\n}'],
    fasit: java(main('System.out.println(beregnRabatt(1000));\nSystem.out.println(beregnRabatt(300));', '', 'static double beregnRabatt(double pris) {\n    if (pris > 500) {\n        return pris * 0.8;\n    }\n    return pris;\n}')) + '\n\nMetoden kombinerer **parameter**, **if** og **return**. Den andre `return` nås bare når betingelsen er usann. **Testforslag:** 500 (grense – skal IKKE gi rabatt) og 501. **Alternativ:** `return pris > 500 ? pris * 0.8 : pris;` – kortere, men vanskeligere å lese for nybegynnere.',
    fasitKode: main('System.out.println(beregnRabatt(1000));\nSystem.out.println(beregnRabatt(300));', '', 'static double beregnRabatt(double pris) {\n    if (pris > 500) {\n        return pris * 0.8;\n    }\n    return pris;\n}'), utskrift: '800.0\n300.0',
    krav: [['static\\s+double\\s+beregnRabatt\\s*\\(\\s*double\\s+\\w+\\s*\\)', 'Lag metoden: static double beregnRabatt(double pris)'], ['return', 'Metoden må returnere en verdi.'], ['if\\s*\\(', 'Du trenger en betingelse (if).']],
    muntlig: ['Hva skjer med pris = 500? Er det riktig etter kravet?'],
  },

  /* ================= DEL 4 – OBJEKTORIENTERING ================= */
  {
    id: 'k-oop-forutsi', omr: 'oop', ferdighet: 'oop', trinn: 'forutsi', tittel: 'Forutsi: objektet husker verdien', kilde: 'Pensum §10',
    oppgave: 'Klassen `Bil` er en **mal**. `minBil` er et **objekt** laget fra malen. Konstruktøren setter hastighet til 0. Hva skrives ut etter to kall på `akselerer()`?',
    kode: medKlasser('class Bil {\n    String merke;\n    int hastighet;\n\n    Bil(String merke) {\n        this.merke = merke;\n        this.hastighet = 0;\n    }\n\n    void akselerer() {\n        hastighet = hastighet + 10;\n    }\n}', 'Bil minBil = new Bil("Toyota");\nminBil.akselerer();\nminBil.akselerer();\nSystem.out.println(minBil.hastighet);'),
    hint: ['Etter new Bil("Toyota") er hastighet 0.', 'Hvert kall på akselerer() legger til 10 – og objektet husker verdien.', '0 + 10 + 10 = ?'],
    svar: { sporsmal: 'Hva skrives ut?', godta: ['20'] },
    fasit: '`new Bil("Toyota")` kaller **konstruktøren**: merke = "Toyota", hastighet = 0. Hvert `akselerer()` endrer objektets **attributt** `hastighet`: 10, så **20**. Objektet tar vare på tilstanden sin mellom metodekallene.',
    fasitKode: medKlasser('class Bil {\n    String merke;\n    int hastighet;\n\n    Bil(String merke) {\n        this.merke = merke;\n        this.hastighet = 0;\n    }\n\n    void akselerer() {\n        hastighet = hastighet + 10;\n    }\n}', 'Bil minBil = new Bil("Toyota");\nminBil.akselerer();\nminBil.akselerer();\nSystem.out.println(minBil.hastighet);'), utskrift: '20',
    muntlig: ['Hva er forskjellen mellom klasse og objekt? Bruk Bil som eksempel.'],
  },
  {
    id: 'k-oop-fullfor', omr: 'oop', ferdighet: 'oop', trinn: 'fullfor', tittel: 'Fullfør: klassen Vare', kilde: 'Pensum DEL 3 oppgave 7',
    oppgave: `**Krav:** Klassen \`Vare\` har navn, pris og antall på lager. Fullfør:

1. **Konstruktøren** – sett de tre attributtene (bruk \`this\`).
2. **Metoden** \`beregnLagerverdi()\` – returner pris ganget med antall.

Forventet utskrift: \`Kaffe: 300.0\``,
    kode: medKlasser('class Vare {\n    String navn;\n    double pris;\n    int antall;\n\n    Vare(String navn, double pris, int antall) {\n        // sett attributtene her (bruk this)\n    }\n\n    double beregnLagerverdi() {\n        // returner pris ganget med antall\n    }\n}', 'Vare kaffe = new Vare("Kaffe", 25.0, 12);\nSystem.out.println(kaffe.navn + ": " + kaffe.beregnLagerverdi());'),
    hint: ['Konstruktøren skal kopiere parameterne over i objektets attributter.', 'this.navn betyr objektets attributt; navn alene er parameteren. Metoden trenger return.', 'this.navn = navn;\nthis.pris = pris;\nthis.antall = ______;\n…\nreturn ______;'],
    fasit: java(medKlasser('class Vare {\n    String navn;\n    double pris;\n    int antall;\n\n    Vare(String navn, double pris, int antall) {\n        this.navn = navn;\n        this.pris = pris;\n        this.antall = antall;\n    }\n\n    double beregnLagerverdi() {\n        return pris * antall;\n    }\n}', 'Vare kaffe = new Vare("Kaffe", 25.0, 12);\nSystem.out.println(kaffe.navn + ": " + kaffe.beregnLagerverdi());')) + '\n\n`Vare` er **klassen**, `kaffe` er et **objekt**. `navn`, `pris`, `antall` er **attributter**. `beregnLagerverdi()` er en **metode**. **Konstruktøren** kjøres av `new` og gir objektet startverdier. 25 × 12 = 300.',
    fasitKode: medKlasser('class Vare {\n    String navn;\n    double pris;\n    int antall;\n\n    Vare(String navn, double pris, int antall) {\n        this.navn = navn;\n        this.pris = pris;\n        this.antall = antall;\n    }\n\n    double beregnLagerverdi() {\n        return pris * antall;\n    }\n}', 'Vare kaffe = new Vare("Kaffe", 25.0, 12);\nSystem.out.println(kaffe.navn + ": " + kaffe.beregnLagerverdi());'), utskrift: 'Kaffe: 300.0',
    krav: [['this\\.navn\\s*=\\s*navn', 'Konstruktøren må sette this.navn = navn.'], ['this\\.antall\\s*=\\s*antall', 'Konstruktøren må sette this.antall = antall.'], ['return\\s+pris\\s*\\*\\s*antall|return\\s+antall\\s*\\*\\s*pris|return\\s+this\\.pris', 'beregnLagerverdi må returnere pris * antall.']],
    muntlig: ['Hva gjør konstruktøren, og når kjøres den?', 'Hva betyr `this`?'],
  },
  {
    id: 'k-oop-rett', omr: 'oop', ferdighet: 'oop', trinn: 'rett', tittel: 'Feilsøk: «null 0.0»', kilde: 'Egenlaget',
    oppgave: 'Programmet skal skrive `Melk 22.5`, men skriver `null 0.0`. Koden kompilerer. Hva er feilen, og hvorfor skjer det? Rett den.',
    kode: medKlasser('class Vare {\n    String navn;\n    double pris;\n\n    Vare(String navn, double pris) {\n        navn = navn;\n        pris = pris;\n    }\n}', 'Vare melk = new Vare("Melk", 22.5);\nSystem.out.println(melk.navn + " " + melk.pris);'),
    hint: ['Inne i konstruktøren finnes det to ting som heter navn: parameteren og attributtet.', '`navn = navn` setter parameteren lik seg selv. Attributtet endres aldri, og beholder standardverdien (null / 0.0).', 'Skriv this.navn = navn; og this.pris = ______;'],
    fasit: java(medKlasser('class Vare {\n    String navn;\n    double pris;\n\n    Vare(String navn, double pris) {\n        this.navn = navn;\n        this.pris = pris;\n    }\n}', 'Vare melk = new Vare("Melk", 22.5);\nSystem.out.println(melk.navn + " " + melk.pris);')) + '\n\nUten `this` refererer `navn` til **parameteren**, så `navn = navn` gjør ingenting med objektet. Attributtene beholder standardverdiene `null` og `0.0`. Det er en **logisk feil** – programmet kjører, men resultatet er feil.',
    fasitKode: medKlasser('class Vare {\n    String navn;\n    double pris;\n\n    Vare(String navn, double pris) {\n        this.navn = navn;\n        this.pris = pris;\n    }\n}', 'Vare melk = new Vare("Melk", 22.5);\nSystem.out.println(melk.navn + " " + melk.pris);'), utskrift: 'Melk 22.5',
    krav: [['this\\.navn\\s*=\\s*navn', 'Bruk this.navn = navn.'], ['this\\.pris\\s*=\\s*pris', 'Bruk this.pris = pris.']],
    muntlig: ['Hva betyr innkapsling, og hvordan kunne `Vare` beskyttet prisen mot negative verdier?'],
  },
  {
    id: 'k-oop-arv', omr: 'oop', ferdighet: 'oop', trinn: 'forklar', tittel: 'Arv (er-en) eller komposisjon (har-en)?', kilde: 'Pensum §10',
    oppgave: `For hvert par: er forholdet **arv** («er-en») eller **komposisjon** («har-en»)? Begrunn kort.

1. \`Elbil\` og \`Bil\`
2. \`Bil\` og \`Batteri\`
3. \`Elev\` og \`Person\`
4. \`Skole\` og \`Elev\`
5. \`Bok\` og \`Bibliotek\``,
    hint: ['Les parene som setninger: «En elbil ER EN bil?» eller «En bil HAR ET batteri?»', 'Arv = underklassen er en spesiell type av superklassen. Komposisjon = ett objekt inneholder et annet.', '1 arv, 2 komposisjon … gjør resten selv.'],
    fasit: `1. **Arv:** en elbil *er en* bil (\`class Elbil extends Bil\`).
2. **Komposisjon:** en bil *har et* batteri.
3. **Arv:** en elev *er en* person.
4. **Komposisjon:** en skole *har* elever (en liste med \`Elev\`-objekter).
5. **Komposisjon:** et bibliotek *har* bøker. En bok er ikke et bibliotek.

**Fordel med arv:** felles kode gjenbrukes. **Ulempe:** tett kobling – endringer i superklassen påvirker alle underklasser. Ikke bruk arv bare fordi det går an.`,
    sjekk: ['Jeg brukte «er-en»/«har-en»-testen på hvert par.', 'Jeg kan si én fordel og én ulempe med arv.'],
    muntlig: ['Når gir arv mening, og når er komposisjon bedre?'],
  },
  {
    id: 'k-oop-modell', omr: 'uml', ferdighet: 'uml', trinn: 'skriv', tittel: 'Fra krav til klasser (enkel UML)', kilde: 'Pensum §11',
    oppgave: `**Krav:** Et lite bibliotek skal registrere **bøker** (tittel, forfatter, om den er utlånt) og **medlemmer** (navn, medlemsnummer). Et medlem kan låne og levere bøker.

Lag en tekstlig klassemodell, slik:

\`\`\`text
Klasse: ___
- attributt: type
+ metode(parameter): returtype
\`\`\`

Svar også: Hvilken **relasjon** er det mellom klassene (har-en / er-en)?`,
    hint: ['Finn substantivene i kravet – de er kandidater til klasser. Verbene er kandidater til metoder.', 'To klasser: Bok og Medlem. «Låne» og «levere» er handlinger.', 'Klasse: Bok\n- tittel: tekst\n- forfatter: tekst\n- erUtlant: boolsk\n+ lanUt(): boolsk\nKlasse: Medlem … (fyll inn)'],
    fasit: `\`\`\`text
Klasse: Bok
- tittel: tekst
- forfatter: tekst
- erUtlant: boolsk
+ lanUt(): boolsk        (false hvis allerede utlånt)
+ lever(): void

Klasse: Medlem
- navn: tekst
- medlemsnummer: heltall
- lan: liste av Bok
+ lan(bok: Bok): boolsk
+ lever(bok: Bok): void
\`\`\`

**Relasjon:** Medlem *har* en liste med lånte bøker (komposisjon/assosiasjon, «har-en»). \`-\` betyr privat og \`+\` offentlig. **Fremgangsmåte:** substantiver → klasser/attributter, verb → metoder, «har» → relasjon. Et diagram er en plan, ikke et kjørende program.`,
    sjekk: ['Jeg har to klasser med attributter og datatyper.', 'Låne/levere er metoder i en av klassene.', 'Jeg har beskrevet relasjonen mellom klassene.'],
    muntlig: ['Hva kan et UML-klassediagram vise?', 'Hvordan gikk du fram for å finne klassene?'],
  },

  /* ================= DEL 5 – INTEGRERT LAGERSYSTEM ================= */
  {
    id: 'k-lag-plan', omr: 'uml', ferdighet: 'uml', trinn: 'skriv', tittel: 'Lagersystem 1/5: planlegg før koding', kilde: 'Pensum DEL 4 trinn 1', plan: false,
    oppgave: `Les kravdokumentet over én gang til. **Ikke kod ennå.** Skriv svar på:

- Hva er **input**?
- Hva er **output**?
- Hvilke **data** må lagres, og i hvilken **datastruktur**?
- Hvilke **handlinger** må programmet kunne utføre?
- Hvilke **feil** må det hindre?`,
    hint: ['Gå gjennom kravene 1–7 ett for ett og spør: er dette data, handling eller begrensning?', 'Hver vare har tre data. Mange varer → en liste. Handlinger er verb: vise, beregne, finne, selge.', 'Input: navn, pris, antall, salgsantall. Data: liste med Vare-objekter. Handlinger: … Feil: …'],
    fasit: `- **Input:** varens navn, pris, lagerantall og ønsket salgsantall.
- **Output:** vareliste, total lagerverdi, salg bekreftet/avvist.
- **Data:** en liste (\`ArrayList<Vare>\`) med vareobjekter; hver \`Vare\` har navn, pris og antall.
- **Handlinger:** registrere, vise, beregne lagerverdi, finne vare, selge.
- **Feil som må hindres:** vare som ikke finnes, salgsantall ≤ 0, salg større enn lageret (lageret må aldri bli negativt), negativ pris.`,
    sjekk: ['Jeg har skilt input, output og data.', 'Jeg har valgt en datastruktur og kan begrunne den.', 'Jeg har listet minst to feil som må hindres.'],
    muntlig: ['Hvordan delte du opp problemet?'],
  },
  {
    id: 'k-lag-pseudo', omr: 'if', ferdighet: 'if', trinn: 'skriv', tittel: 'Lagersystem 2/5: pseudokode for salg', kilde: 'Pensum DEL 4 trinn 2',
    oppgave: `Skriv **pseudokode** for det som skjer når et salg registreres. Bruk ord som \`FINN\`, \`HVIS\`, \`ELLERS HVIS\`, \`ELLERS\`, \`VIS\`.

Det skal dekke: varen finnes ikke, salgsantall ≤ 0, salgsantall større enn lageret, og vanlig salg.`,
    hint: ['Først må varen finnes. Deretter sjekker du at salget er gyldig. Bare til slutt endrer du lageret.', 'Tre feiltilfeller → HVIS / ELLERS HVIS / ELLERS HVIS, og vanlig salg i ELLERS.', 'FINN varen\nHVIS varen ikke finnes:\n    VIS feilmelding\nELLERS HVIS salgsantall <= 0:\n    …'],
    fasit: `\`\`\`text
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
\`\`\`

**Poenget:** lageret endres **først etter** at alle kontrollene er bestått. Da kan antallet aldri bli negativt.`,
    sjekk: ['Pseudokoden sjekker at varen finnes.', 'Den avviser salgsantall ≤ 0 og for stort salg.', 'Lageret reduseres bare i det gyldige tilfellet.'],
    muntlig: ['Hvorfor er pseudokode nyttig når du er usikker på syntaksen?'],
  },
  {
    id: 'k-lag-klasse', omr: 'oop', ferdighet: 'oop', trinn: 'fullfor', tittel: 'Lagersystem 3/5: metoden selg', kilde: 'Pensum DEL 4 trinn 3',
    oppgave: `Oversett pseudokoden til Java i metoden \`selg\`. Den skal returnere \`false\` (og ikke endre lageret) hvis salgsantallet er ≤ 0 eller større enn lageret. Ellers reduseres lageret og metoden returnerer \`true\`.

Forventet utskrift:
\`\`\`text
true
7
false
7
false
\`\`\``,
    kode: medKlasser('class Vare {\n    String navn;\n    double pris;\n    int antall;\n\n    Vare(String navn, double pris, int antall) {\n        this.navn = navn;\n        this.pris = pris;\n        this.antall = antall;\n    }\n\n    boolean selg(int salgsAntall) {\n        // 1) avvis ugyldig salg (return false)\n        // 2) reduser antall og return true\n    }\n}', 'Vare kaffe = new Vare("Kaffe", 40.0, 10);\nSystem.out.println(kaffe.selg(3));\nSystem.out.println(kaffe.antall);\nSystem.out.println(kaffe.selg(20));\nSystem.out.println(kaffe.antall);\nSystem.out.println(kaffe.selg(-2));'),
    hint: ['To deler: først kontrollen, deretter endringen.', 'if (salgsAntall <= 0 || salgsAntall > antall) { return false; }  – || betyr ELLER.', 'if (salgsAntall <= 0 || salgsAntall > antall) {\n    return false;\n}\nantall = antall - ______;\nreturn true;'],
    fasit: java(medKlasser('class Vare {\n    String navn;\n    double pris;\n    int antall;\n\n    Vare(String navn, double pris, int antall) {\n        this.navn = navn;\n        this.pris = pris;\n        this.antall = antall;\n    }\n\n    boolean selg(int salgsAntall) {\n        if (salgsAntall <= 0 || salgsAntall > antall) {\n            return false;\n        }\n        antall = antall - salgsAntall;\n        return true;\n    }\n}', 'Vare kaffe = new Vare("Kaffe", 40.0, 10);\nSystem.out.println(kaffe.selg(3));\nSystem.out.println(kaffe.antall);\nSystem.out.println(kaffe.selg(20));\nSystem.out.println(kaffe.antall);\nSystem.out.println(kaffe.selg(-2));')) + '\n\n`selg` kontrollerer salget **før** lageret endres. `||` betyr ELLER: én ugyldig betingelse er nok til å avvise. Returverdien `boolean` forteller den som kaller metoden om salget gikk gjennom. Dette er **innkapsling**: objektet passer selv på at lageret aldri blir negativt.',
    fasitKode: medKlasser('class Vare {\n    String navn;\n    double pris;\n    int antall;\n\n    Vare(String navn, double pris, int antall) {\n        this.navn = navn;\n        this.pris = pris;\n        this.antall = antall;\n    }\n\n    boolean selg(int salgsAntall) {\n        if (salgsAntall <= 0 || salgsAntall > antall) {\n            return false;\n        }\n        antall = antall - salgsAntall;\n        return true;\n    }\n}', 'Vare kaffe = new Vare("Kaffe", 40.0, 10);\nSystem.out.println(kaffe.selg(3));\nSystem.out.println(kaffe.antall);\nSystem.out.println(kaffe.selg(20));\nSystem.out.println(kaffe.antall);\nSystem.out.println(kaffe.selg(-2));'), utskrift: 'true\n7\nfalse\n7\nfalse',
    krav: [['if\\s*\\(', 'Du trenger en if som avviser ugyldig salg.'], ['return\\s+false', 'Ugyldig salg skal gi return false.'], ['return\\s+true', 'Gyldig salg skal gi return true.'], ['antall\\s*=\\s*antall\\s*-\\s*salgsAntall|antall\\s*-=\\s*salgsAntall', 'Lageret må reduseres: antall = antall - salgsAntall.']],
    muntlig: ['Hva returnerer `selg`, og hvorfor er det nyttig?', 'Hvordan hindrer løsningen negativ lagerbeholdning?'],
  },
  {
    id: 'k-lag-full', omr: 'metode', ferdighet: 'metoder', trinn: 'endre', tittel: 'Lagersystem 4/5: beregn lagerverdi og finn vare', kilde: 'Pensum DEL 4 trinn 3B',
    oppgave: `Nå settes delene sammen. \`Vare\`-klassen og \`main\` er ferdige. Du skal skrive innholdet i **to metoder** (der det står TODO):

1. \`beregnLagerverdi\` – gå gjennom listen og summer \`vare.lagerverdi()\`.
2. \`finnVare\` – gå gjennom listen og returner varen med riktig navn, ellers \`null\`.

Tips: \`for (Vare vare : varer)\` går gjennom hvert objekt i listen. Tekst sammenlignes med \`.equals()\` eller \`.equalsIgnoreCase()\`, ikke \`==\`.

Forventet utskrift:
\`\`\`text
Kaffe - 12 stk
Brød - 8 stk
Melk - 5 stk
Lagerverdi: 824.5
Kaffe: salg registrert, 9 igjen
Melk: salget avvist
Te: varen finnes ikke
Lagerverdi: 704.5
\`\`\``,
    kode: lager(LAGER_STUBBER),
    hint: ['Begge metodene bruker samme mønster: en løkke over listen.', 'beregnLagerverdi: sum = 0; for (Vare vare : varer) { sum = sum + …; } return sum;  finnVare: if (vare.navn.equalsIgnoreCase(navn)) return vare;', 'static Vare finnVare(ArrayList<Vare> varer, String navn) {\n    for (Vare vare : varer) {\n        if (______) {\n            return vare;\n        }\n    }\n    return null;\n}'],
    fasit: java(LAGER_LOSNING) + `

- \`beregnLagerverdi\` tar imot listen, summerer lagerverdien for hver vare og **returnerer** summen (480 + 232 + 112,5 = 824,5).
- \`finnVare\` leter gjennom listen. Treff → returnerer objektet. Ingen treff → \`null\`, og \`selg\` i main skriver «varen finnes ikke».
- Melk avvises fordi 10 > 5 på lager. Etter salget av 3 kaffe er lagerverdien 704,5.

**Begrensninger (si dette selv på eksamen):** ingen permanent lagring, ingen validering av pris, ingen tilgangskontroll. **Vanlig feil:** \`vare.navn == navn\` – sammenligner referanser, ikke tekstinnhold.`,
    fasitKode: lager(LAGER_LOSNING), utskrift: 'Kaffe - 12 stk\nBrød - 8 stk\nMelk - 5 stk\nLagerverdi: 824.5\nKaffe: salg registrert, 9 igjen\nMelk: salget avvist\nTe: varen finnes ikke\nLagerverdi: 704.5',
    krav: [['for\\s*\\(\\s*Vare\\s+\\w+\\s*:\\s*varer\\s*\\)[\\s\\S]*for\\s*\\(\\s*Vare\\s+\\w+\\s*:\\s*varer\\s*\\)[\\s\\S]*for\\s*\\(\\s*Vare\\s+\\w+\\s*:\\s*varer\\s*\\)', 'Begge metodene trenger en løkke over varer (for (Vare vare : varer)).'], ['\\.equals(IgnoreCase)?\\s*\\(', 'Sammenlign navn med .equals() eller .equalsIgnoreCase().'], ['^(?![\\s\\S]*return 0;)', 'beregnLagerverdi returnerer fortsatt 0 – returner summen.']],
    muntlig: ['Hvorfor brukte du en liste i stedet for tre separate variabler?', 'Hva ville skjedd hvis varen ikke fantes?'],
  },
  {
    id: 'k-lag-test', omr: 'feiltest', ferdighet: 'testing', trinn: 'skriv', tittel: 'Lagersystem 5/5: test løsningen', kilde: 'Pensum DEL 4 trinn 4',
    oppgave: `Lag en testtabell for \`selg\` med **minst tre** testtilfeller (gjerne fem). Kjør gjerne testene ved å endre tallene i \`main\`.

| Test | Startlager | Salgsantall | Forventet resultat |
|---|---:|---:|---|`,
    hint: ['Tenk normal, grense og ugyldig.', 'Grensen er når salget er akkurat like stort som lageret.', 'Vanlig: 10 / 3 → godkjent, 7 igjen. Selg alt: 5 / 5 → ? For stort: 4 / 6 → ? Negativt: …'],
    fasit: `| Test | Startlager | Salgsantall | Forventet resultat |
|---|---:|---:|---|
| Vanlig salg | 10 | 3 | Godkjent, nytt lager 7 |
| Selg alt (grense) | 5 | 5 | Godkjent, nytt lager 0 |
| For stort salg | 4 | 6 | Avvist, lager fortsatt 4 |
| Negativt salg | 4 | -2 | Avvist, lager fortsatt 4 |
| Null | 4 | 0 | Avvist (etter vårt krav) |
| Manglende vare | – | 2 | Avvist med forståelig melding |

Sammenlign **forventet** og **faktisk** resultat for hver rad.`,
    sjekk: ['Jeg har normaltilfelle, grenseverdi og ugyldig input.', 'Hver test har forventet resultat – også at lageret IKKE endres ved avvisning.'],
    muntlig: ['Hvilke tester gjennomførte du, og hvorfor akkurat de?'],
  },
  {
    id: 'k-lag-alt', omr: 'data', ferdighet: 'alternativ', trinn: 'alternativ', tittel: 'Lagersystem ekstra: alternativ lagring', kilde: 'Pensum DEL 4 «Mulige alternativer»',
    oppgave: `Lagersystemet ditt glemmer alt når programmet lukkes. Sammenlign **to** måter å lagre varene permanent på (velg blant CSV-fil, JSON-fil og database).

Bruk strukturen: «Jeg ville valgt ___ fordi ___. En annen løsning er ___. Den er bedre når ___, men har ulempen ___.»

Nevn også **ett sikkerhetstiltak** hvis flere ansatte skal bruke systemet.`,
    hint: ['Tenk på størrelse: én butikk og én PC, eller mange ansatte samtidig?', 'CSV: enkelt, åpnes i regneark. Database: mange brukere, søk, samtidige endringer, tilgangskontroll.', '«Jeg ville valgt CSV fordi systemet er lite … En database er bedre når …»'],
    fasit: `**Eksempel:** «For én liten butikk ville jeg valgt en **CSV-fil** (\`navn,pris,antall\`) fordi den er enkel og kan åpnes i regneark. En **database** er bedre når mange ansatte skal oppdatere lageret samtidig, når det er mange varer og når man trenger søk og kontrollerte oppdateringer – men den er mer kompleks å sette opp. **JSON** passer hvis dataene skal sendes til en annen tjeneste/app.»

**Sikkerhet:** innlogging (autentisering) og roller (autorisasjon) – f.eks. at bare leder kan endre priser; logging av endringer; sikkerhetskopi.`,
    sjekk: ['Jeg sammenlignet to konkrete alternativer med fordel og ulempe.', 'Jeg begrunnet valget ut fra situasjonen.', 'Jeg nevnte ett sikkerhetstiltak.'],
    muntlig: ['Hvordan kunne data blitt lagret etter at programmet lukkes?', 'Hvordan ville du beskyttet systemet hvis flere ansatte skulle bruke det?'],
  },

  /* ================= DEL 7 – AVSLUTTENDE GJENHENTING ================= */
  {
    id: 'k-slutt-blank', omr: 'lokke', ferdighet: 'lokker', trinn: 'overfor', tittel: 'Fra blankt ark – uten hint', kilde: 'Pensum DEL 9 minioppgave',
    oppgave: `**Prøv uten hint.** Skriv pseudokode **eller** Java for dette:

- Du har en liste med tre priser: 40, 35 og 50.
- Beregn summen.
- Hvis summen er over 100, skriv «Over 100», ellers skriv «100 eller mindre».
- Skriv til slutt hvordan du ville testet løsningen (minst to testtilfeller).`,
    hint: ['Del opp: liste → sum med løkke → betingelse.', 'sum = 0 før løkken, sum = sum + pris i løkken, HVIS etter løkken.', 'sum = 0\nFOR hver pris i prislisten:\n    sum = sum + pris\nHVIS ______:'],
    fasit: `\`\`\`text
sum = 0
FOR hver pris i prislisten:
    sum = sum + pris

HVIS sum > 100:
    SKRIV "Over 100"
ELLERS:
    SKRIV "100 eller mindre"
\`\`\`

Java:
${java(main('int[] priser = {40, 35, 50};\nint sum = 0;\nfor (int i = 0; i < priser.length; i++) {\n    sum = sum + priser[i];\n}\nif (sum > 100) {\n    System.out.println("Over 100");\n} else {\n    System.out.println("100 eller mindre");\n}'))}

40 + 35 + 50 = 125 → «Over 100». **Test:** {40, 35, 50} → Over 100; {50, 30, 20} = 100 → «100 eller mindre» (grenseverdi!); {0, 0, 0} → 100 eller mindre.`,
    fasitKode: main('int[] priser = {40, 35, 50};\nint sum = 0;\nfor (int i = 0; i < priser.length; i++) {\n    sum = sum + priser[i];\n}\nif (sum > 100) {\n    System.out.println("Over 100");\n} else {\n    System.out.println("100 eller mindre");\n}'),
    sjekk: ['Jeg har en løkke som bygger opp summen.', 'Jeg har en betingelse etter løkken.', 'Jeg har minst to testtilfeller – ett ved grensen 100.'],
    muntlig: ['Forklar løsningen din høyt: hva inneholder listen, hva gjør løkken, hva sjekker betingelsen?'],
  },
];

/** Kodeoppgaver der brukeren starter med blankt Main-skjelett (skriv/overfor uten kode). */
export const BLANK_START = BLANK;

const idx = new Map(KRISE_OPPGAVER.map((o) => [o.id, o]));
export const kriseOppgave = (id: string) => idx.get(id);
