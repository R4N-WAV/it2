/*
 * Øktplanen for KRISEØKT – 2 TIMER (masterprompt §3) og innholdet som ikke er kodeoppgaver:
 * lesestoff (fra pensumfilen), gjenhentingsspørsmål og muntlige sensorspørsmål med modellsvar.
 */
import pensumMd from '../../fagstoff/IT2_REA3050_PENSUM_OG_2TIMERS_EKSAMENSTRENING.md?raw';
import type { Omr } from './oppgaver';

/* ---------------- Lesestoff fra pensumfilen ---------------- */
export interface PensumSeksjon { nr: string; tittel: string; prio: 'MÅ KUNNE' | 'BØR KUNNE' | 'KJENNE IGJEN'; tekst: string }

/**
 * Deler DEL 2 av pensumfilen i nummererte seksjoner («## 1. …» – «## 19. …»).
 * Minioppgaver med fasit fjernes fra lesestoffet – de finnes som aktive oppgaver i økten (fasit skjult).
 */
export function lesPensum(md: string): PensumSeksjon[] {
  const ut: PensumSeksjon[] = [];
  const linjer = md.replace(/\r/g, '').split('\n');
  let cur: { nr: string; tittel: string; linjer: string[] } | null = null;
  const lukk = () => {
    if (!cur) return;
    const tekst = fjernFasit(cur.linjer.join('\n')).trim();
    const prio = /BØR KUNNE/.test(cur.tittel) ? 'BØR KUNNE' : /MÅ KUNNE/.test(cur.tittel) ? 'MÅ KUNNE' : Number(cur.nr) <= 9 ? 'MÅ KUNNE' : 'BØR KUNNE';
    ut.push({ nr: cur.nr, tittel: cur.tittel.replace(/\s*–\s*(MÅ|BØR) KUNNE.*$/, '').trim(), prio, tekst });
    cur = null;
  };
  for (const l of linjer) {
    const m = /^## (\d+)\. (.+)$/.exec(l);
    if (m) { lukk(); cur = { nr: m[1], tittel: m[2], linjer: [] }; continue; }
    if (/^#{1,2} /.test(l) || /^---\s*$/.test(l)) { lukk(); continue; }
    cur?.linjer.push(l);
  }
  lukk();
  return ut;
}

/** Fjerner «### Minioppgave»/«### Oppgave …»-avsnitt og «**Fasit:**»-linjer fra lesestoffet. */
function fjernFasit(t: string): string {
  const ut: string[] = [];
  let hopp = false;
  for (const l of t.split('\n')) {
    if (/^### /.test(l)) hopp = /^### (Minioppgave|Oppgave)/.test(l);
    if (hopp) continue;
    if (/^\*\*Fasit:\*\*/.test(l)) continue;
    ut.push(l);
  }
  return ut.join('\n');
}

export const PENSUM = lesPensum(pensumMd);
export const seksjon = (nr: string) => PENSUM.find((s) => s.nr === nr);
export const PENSUM_KILDER = (() => {
  const i = pensumMd.indexOf('# DEL 10');
  return i >= 0 ? pensumMd.slice(i).replace(/^# DEL 10[^\n]*\n/, '') : '';
})();
export const KOMPETANSEMAL_OVERSIKT = (() => {
  const i = pensumMd.indexOf('# DEL 8');
  const j = pensumMd.indexOf('# DEL 9');
  return i >= 0 && j > i ? pensumMd.slice(i, j).replace(/^# DEL 8[^\n]*\n/, '').replace(/\n---\s*$/, '') : '';
})();

/** Aktiv gjenhenting etter hver leseseksjon: skjul teksten, svar fra hukommelsen, sammenlign. */
export const GJENHENT: Record<string, { sporsmal: string; fasit: string; omr: Omr }> = {
  '1': { omr: 'var', sporsmal: 'Hva er input, behandling og output? Gi et eget eksempel (ikke totalpris).', fasit: 'Input er data programmet får inn (tall, tekst, fil). Behandling er reglene/beregningene. Output er resultatet (utskrift, lagret verdi, melding). Eksempel: BMI-kalkulator – input: vekt og høyde; behandling: vekt / (høyde · høyde); output: BMI-tallet. En **algoritme** er en tydelig, avgrenset framgangsmåte, og **pseudokode** beskriver logikken uten et bestemt språk.' },
  '2': { omr: 'var', sporsmal: 'Hva er en variabel? Nevn fire datatyper i Java med et eksempel på hver. Hva er forskjellen på = og ==?', fasit: 'En variabel er en navngitt «boks» som lagrer en verdi. `int` (heltall, 4), `double` (desimaltall, 29.90), `String` (tekst, "Kaffe"), `boolean` (true/false). `=` tilordner (legger en verdi i variabelen), `==` sammenligner. Tekst sammenlignes med `.equals()`.' },
  '3': { omr: 'var', sporsmal: 'Hva gjør Scanner, nextLine() og System.out.println()?', fasit: '`Scanner` leser input fra brukeren, `nextLine()` leser én tekstlinje, `System.out.println()` skriver ut og går til ny linje.' },
  '4': { omr: 'if', sporsmal: 'Hva brukes if/else til? Hva betyr &&, || og !? Hvorfor betyr rekkefølgen på else if noe?', fasit: 'if/else lar programmet velge mellom handlinger ut fra om en betingelse er sann. `&&` = OG (begge må være sanne), `||` = ELLER (minst én), `!` = IKKE. Betingelsene sjekkes ovenfra og ned, og bare den første sanne blokken kjøres – derfor må den strengeste betingelsen stå først.' },
  '5': { omr: 'lokke', sporsmal: 'Hva er de tre delene i en for-løkke? Når bruker du while? Hva er en uendelig løkke?', fasit: 'for (startverdi; betingelse; oppdatering), f.eks. `int i = 0; i < 3; i++`. `while` gjentar så lenge en betingelse er sann – nyttig når du ikke vet antall runder på forhånd. Uendelig løkke: betingelsen blir aldri usann, f.eks. fordi telleren aldri økes.' },
  '6': { omr: 'liste', sporsmal: 'Hva er en array/liste, og hva er indeksen til første og siste element i en array med 5 elementer?', fasit: 'En array/liste lagrer flere verdier under ett navn. Indeks starter på 0: første er [0], siste er [4] (length − 1). ArrayList kan vokse og krympe; en vanlig array har fast lengde.' },
  '7': { omr: 'metode', sporsmal: 'Hva er en metode? Forklar parameter, argument, returverdi og forskjellen på return og print.', fasit: 'En metode er en navngitt kodeblokk som gjør én oppgave og kan gjenbrukes. Parameter = variabelen i definisjonen (`pris`); argument = verdien du sender inn (`150`); returverdi = det metoden sender tilbake med `return`. `return` gir verdien tilbake til programmet; `print` bare viser den på skjermen. `void` = returnerer ingenting.' },
  '8': { omr: 'feiltest', sporsmal: 'Nevn fire feiltyper med et eksempel på hver, og beskriv hvordan du går fram når programmet ikke virker.', fasit: 'Syntaksfeil (manglende `;`), kjøretidsfeil (ugyldig indeks, dele på null), logisk feil (`+` i stedet for `*`), typefeil (tekst brukt som tall). Framgang: gjenskap feilen → les feilmeldingen og linjen → sjekk variabelverdier (utskrift) → del opp → én endring om gangen → test igjen.' },
  '9': { omr: 'feiltest', sporsmal: 'Hvilke tre typer testtilfeller bør du alltid ha? Hva er forventet vs. faktisk resultat?', fasit: 'Normaltilfelle, grenseverdi og ugyldig input. Forventet resultat er det du mener programmet skal gjøre; faktisk er det det gjør. En enhetstest tester én metode isolert; en integrasjonstest tester at flere deler fungerer sammen.' },
  '10': { omr: 'oop', sporsmal: 'Forklar klasse, objekt, attributt, metode og konstruktør med et eget eksempel. Hva er forskjellen på arv og komposisjon?', fasit: 'Klasse = mal (Hund). Objekt = konkret eksemplar (`new Hund("Rex")`). Attributt = egenskap (navn, alder). Metode = handling (bjeff()). Konstruktør = kjøres ved `new` og gir startverdier. Arv = «er-en» (Elbil er en Bil); komposisjon = «har-en» (Bil har et Batteri). Innkapsling = objektet beskytter egne data via metoder.' },
  '11': { omr: 'uml', sporsmal: 'Hva viser et UML-klassediagram? Hvilke fire spørsmål stiller du før du lager klasser?', fasit: 'Klassenavn, attributter, metoder og relasjoner (`-` privat, `+` offentlig). Spørsmål: Hvilke ting finnes i problemet? Hvilke data om hver? Hvilke handlinger hører til hver? Hvilke relasjoner finnes?' },
  '12': { omr: 'metode', sporsmal: 'Hva er gjenbrukbar kode, og hvordan oppnår du det?', fasit: 'Kode som kan brukes flere steder uten å skrives på nytt – med metoder, klasser, moduler/biblioteker og parametere i stedet for hardkodede verdier.' },
  '13': { omr: 'data', sporsmal: 'Sammenlign CSV, JSON og database. Hva er en primærnøkkel?', fasit: 'CSV: én rad per post, enkelt og regnearkvennlig, svakt for relasjoner. JSON: nøkkel/verdi og lister, godt for utveksling mellom systemer og nøstede data. Database: mange poster, søk, samtidige brukere, kontrollerte oppdateringer. Primærnøkkel identifiserer en rad unikt; fremmednøkkel peker til en rad i en annen tabell.' },
  '14': { omr: 'etikk', sporsmal: 'Hva betyr konfidensialitet, integritet og tilgjengelighet? Nevn tre praktiske sikkerhetstiltak. Hvorfor hashes passord?', fasit: 'K: bare de med tilgang ser dataene. I: dataene er korrekte og ikke endret uautorisert. T: tjenesten er tilgjengelig når den trengs. Tiltak: sterk autentisering, autorisasjon (minste tilgang), kryptering, backup, oppdateringer, logging, dataminimering. Passord lagres som saltet hash fordi hashing ikke skal kunne reverseres – lekker databasen, får ikke angriperen klartekst-passordene.' },
  '15': { omr: 'etikk', sporsmal: 'Hvilke fire deler har en god etisk drøfting?', fasit: '1) Presenter problemstillingen. 2) Argumenter for og imot. 3) Hvem påvirkes, og hvilke konsekvenser? 4) Begrunnet konklusjon eller kompromiss. Unngå svart-hvitt-svar.' },
  '16': { omr: 'ux', sporsmal: 'Nevn fire kjennetegn på god brukervennlighet og to eksempler på universell utforming.', fasit: 'Tydelig navigasjon, konsistent layout, synlig tilbakemelding, gode feilmeldinger, få steg, god kontrast. Universell utforming: tastaturnavigasjon, alternativ tekst, skjermleserstøtte, teksting, ikke bare farge som informasjon.' },
  '17': { omr: 'ux', sporsmal: 'Hva er forskjellen på smidig utvikling og fossefall? Hvorfor bruker team Git?', fasit: 'Smidig: korte iterasjoner med tilbakemelding og justering. Fossefall: faser i rekkefølge, passer når kravene er stabile, men sene endringer blir dyre. Git gir historikk, samarbeid via brancher, mulighet til å gå tilbake og sammenligne.' },
  '18': { omr: 'data', sporsmal: 'Beskriv arbeidsflyten for enkel dataanalyse, og regn ut gjennomsnittet av 40, 55, 35 og 70.', fasit: 'Innhent → undersøk struktur og kvalitet → rydd → filtrer → beregn (sum, snitt, min/maks) → presenter → vurder kritisk (representativt? mangler noe?). Snitt = 200 / 4 = 50.' },
  '19': { omr: 'ux', sporsmal: 'Hvordan begrunner du et valg mellom to løsninger? Bruk liste vs. tre variabler som eksempel.', fasit: '«Jeg valgte ___ fordi ___. En annen løsning er ___. Den er bedre når ___, men har ulempen ___.» Tre variabler er enkelt når det alltid er nøyaktig tre verdier; en liste er fleksibel og kan brukes med løkke når antallet kan endres.' },
};

/* ---------------- Muntlig sensor ---------------- */
export interface SensorSpm { id: string; sporsmal: string; omr: Omr; modell: string; oppfolging: string; seksjon?: string; hjelp: string }

export const SENSOR: SensorSpm[] = [
  { id: 's-lokke', omr: 'lokke', seksjon: '5', sporsmal: 'Du brukte en løkke i lagersystemet. Hvorfor?', hjelp: 'Hva ville du måttet skrive hvis det var 100 varer og ingen løkke?',
    modell: '«Jeg bruker en løkke fordi jeg skal utføre samme operasjon for flere varer. Den lar meg gå gjennom hvert element i listen uten å skrive samme kode på nytt. Det gjør løsningen kortere, lettere å lese og lettere å utvide hvis det kommer flere varer.»',
    oppfolging: 'Hva kan gå galt med løkkegrensen, og hvordan ville du testet det?' },
  { id: 's-metode', omr: 'metode', seksjon: '7', sporsmal: 'Hvorfor la du beregningen av lagerverdi i en egen metode?', hjelp: 'Tenk på gjenbruk, testing og hva som skjer hvis beregningen må endres.',
    modell: '«Jeg la beregningen i en egen metode fordi den kan brukes flere steder og testes isolert. Metodenavnet forklarer hva koden gjør, og hvis beregningen endrer seg, trenger jeg bare å oppdatere ett sted.»',
    oppfolging: 'Hva er forskjellen på en parameter og en returverdi i den metoden?' },
  { id: 's-test', omr: 'feiltest', seksjon: '9', sporsmal: 'Hvordan vet du at løsningen din fungerer?', hjelp: 'Hvilke tre typer testtilfeller lærte du? Gi ett konkret eksempel på hver.',
    modell: '«Jeg testet først et vanlig gyldig tilfelle, deretter en grenseverdi og til slutt ugyldig input – for eksempel salg av 3 når lageret er 10, salg av hele lageret, og salg av −2. Jeg sammenlignet forventet og faktisk resultat for hver test.»',
    oppfolging: 'Hvorfor er grenseverdien den viktigste testen?' },
  { id: 's-feil', omr: 'feiltest', seksjon: '8', sporsmal: 'Programmet ditt gir feil svar. Hva gjør du?', hjelp: 'Start med: «Først ville jeg prøvd å gjenskape feilen …»',
    modell: '«Jeg ville først gjenskapt feilen og lest feilmeldingen og linjen den peker på. Så ville jeg sjekket verdiene i variablene, for eksempel med utskrift, isolert den delen som feiler, testet én endring om gangen og kjørt testene på nytt for å se at jeg ikke har laget en ny feil.»',
    oppfolging: 'Hva er forskjellen på en syntaksfeil, en kjøretidsfeil og en logisk feil?' },
  { id: 's-klasse', omr: 'oop', seksjon: '10', sporsmal: 'Hvorfor laget du en klasse Vare?', hjelp: 'Hvilke data hører sammen for én vare? Og hvilke handlinger?',
    modell: '«En vare har flere egenskaper som hører sammen – navn, pris og lagerantall – og handlinger som å beregne lagerverdi og selge. Ved å samle data og handlinger i en klasse blir hvert objekt en samlet representasjon av én vare. I tillegg kan `selg` passe på at lageret aldri blir negativt (innkapsling).»',
    oppfolging: 'Hva er forskjellen mellom klassen Vare og objektet kaffe?' },
  { id: 's-arv', omr: 'oop', seksjon: '10', sporsmal: 'Butikken vil skille mellom vanlige varer og kjølevarer med utløpsdato. Hvordan ville du modellert det?', hjelp: 'Er en kjølevare EN vare? Hva har den ekstra?',
    modell: '«En kjølevare *er en* vare, så `Kjolevare extends Vare` kan passe: den arver navn, pris, antall og `selg`, og legger til attributtet `utlopsdato`. Alternativt kan `Vare` ha et valgfritt felt for utløpsdato – enklere, men alle varer får et felt de ikke trenger. Arv gir gjenbruk, men tettere kobling.»',
    oppfolging: 'Når er komposisjon («har-en») et bedre valg enn arv?' },
  { id: 's-data', omr: 'data', seksjon: '13', sporsmal: 'Hva er forskjellen på CSV og JSON, og når ville du valgt en database?', hjelp: 'Tenk på hvordan dataene ser ut i hver, og hvor mange som bruker systemet.',
    modell: '«CSV lagrer én rad per post med felt atskilt med komma – enkelt og fint i regneark. JSON lagrer nøkkel/verdi-par og lister, og passer for nøstede data og utveksling mellom systemer. En database velger jeg når det er mange poster, relasjoner, søk og flere brukere som oppdaterer samtidig.»',
    oppfolging: 'Hva er en primærnøkkel, og hvilken primærnøkkel ville du brukt for varer?' },
  { id: 's-personvern', omr: 'etikk', seksjon: '14', sporsmal: 'Butikken vil lagre kundenes navn, telefonnummer og kjøpshistorikk. Hva må de tenke på?', hjelp: 'Hvilke spørsmål stiller du om persondata: hva, hvorfor, hvem, hvor lenge, hvordan sikres?',
    modell: '«Dette er personopplysninger. Butikken må ha et tydelig formål, samle inn minst mulig (dataminimering), bestemme hvem som får tilgang (autorisasjon), sikre dataene (sterk innlogging, kryptering, backup) og slette dem når de ikke trengs. Jeg ville spurt om formålet kan nås med mindre data, f.eks. uten full kjøpshistorikk.»',
    oppfolging: 'Hva er forskjellen på autentisering og autorisasjon?' },
  { id: 's-sikkerhet', omr: 'etikk', seksjon: '14', sporsmal: 'Hvorfor skal passord ikke lagres i klartekst?', hjelp: 'Hva skjer hvis databasen lekker? Hva er forskjellen på kryptering og hashing?',
    modell: '«Hvis databasen lekker, får angriperen alle passordene direkte – og mange bruker samme passord flere steder. Passord lagres derfor som en saltet passord-hash, som ikke er ment å kunne reverseres. Kryptering kan reverseres med nøkkel, så det passer for data som skal leses igjen, ikke for passord.»',
    oppfolging: 'Hva betyr konfidensialitet, integritet og tilgjengelighet?' },
  { id: 's-etikk', omr: 'etikk', seksjon: '15', sporsmal: 'En skole vil bruke ansiktsgjenkjenning ved inngangen. Drøft.', hjelp: 'Bruk fire deler: problemstilling, for og imot, hvem påvirkes, konklusjon.',
    modell: '«Fordeler: rask adgang og bedre oversikt. Ulemper: biometriske data er svært personlige, feil kan stenge ute elever, lekkasje får store konsekvenser, og mange vil oppleve overvåking. Berørt er elever, ansatte, foresatte og de som feilidentifiseres. Jeg mener formålet kan nås med adgangskort, som er mindre inngripende. Velger de likevel biometri, krever det streng sikring, tydelig formål, tilgangskontroll og sletting.»',
    oppfolging: 'Hvordan kan teknologi skape digitalt utenforskap?' },
  { id: 's-ux', omr: 'ux', seksjon: '16', sporsmal: 'Lagersystemet viser bare «Feil!» når et salg avvises. Hvordan ville du forbedret det?', hjelp: 'En god feilmelding sier hva som gikk galt og hva brukeren kan gjøre.',
    modell: '«Jeg ville skrevet hva som gikk galt og hvordan det kan rettes, f.eks. «Salget ble avvist: bare 4 stk Melk på lager.» I tillegg tydelig bekreftelse etter vellykket salg, god kontrast og at informasjon ikke bare vises med farge (universell utforming).»',
    oppfolging: 'Hva er universell utforming? Gi to eksempler.' },
  { id: 's-system', omr: 'ux', seksjon: '17', sporsmal: 'Hvorfor er det viktig å avklare krav før man programmerer, og hvordan jobber et smidig team?', hjelp: 'Hva skjer hvis du bygger feil ting? Hva betyr iterasjon?',
    modell: '«Uklare krav gjør at man kan bygge feil løsning, og feil som oppdages sent er dyre å rette. Et smidig team jobber i korte iterasjoner: lager en liten del, viser den til brukerne, får tilbakemelding og justerer. Git brukes for å samarbeide og ha historikk over endringer.»',
    oppfolging: 'Når kan fossefallsmodellen passe bedre enn smidig?' },
  { id: 's-dataset', omr: 'data', seksjon: '18', sporsmal: 'Besøkstallene var 40, 55, 35 og 70. Hva er gjennomsnittet, og hva kan du (ikke) konkludere?', hjelp: 'Gjennomsnitt = sum / antall. Er fire dager nok til å si noe om en trend?',
    modell: '«Summen er 200, delt på 4 gir gjennomsnitt 50. Torsdag hadde flest. Men fire dager er et lite datasett – det viser ikke nødvendigvis en langsiktig trend. Jeg ville spurt om dataene er representative og korrekt målt, og om noe mangler.»',
    oppfolging: 'Hvordan ville du programmert dette i Java?' },
  { id: 's-alternativ', omr: 'ux', seksjon: '19', sporsmal: 'Hva er en alternativ løsning til din, og hva ville du forbedret med mer tid?', hjelp: '«Jeg valgte ___ fordi ___. En annen løsning er ___ …»',
    modell: '«Jeg kunne lagret varene i en enkel tabell eller CSV-fil. Det er mindre komplisert for en liten løsning, men en database er bedre hvis flere skal bruke systemet samtidig. Med mer tid ville jeg lagt til permanent lagring, validering av pris og bedre feilmeldinger.»',
    oppfolging: 'Hvilken begrensning har løsningen din i dag?' },
];

/** Ekspress repetisjon i siste del: kort gjenhenting (fritekst) – ikke erstatning for koding. */
export const EKSPRESS: SensorSpm[] = [
  { id: 'e-param', omr: 'metode', seksjon: '7', sporsmal: 'Hva er forskjellen på en parameter og en returverdi?', hjelp: 'Hva går INN i metoden, og hva kommer UT?', modell: 'Parameteren er input metoden tar imot (variabelen i definisjonen). Returverdien er resultatet metoden sender tilbake med `return`.', oppfolging: 'Hva betyr `void`?' },
  { id: 'e-index', omr: 'liste', seksjon: '6', sporsmal: 'Hva er feil med `i <= array.length` når du går gjennom alle elementene?', hjelp: 'Hva er siste gyldige indeks?', modell: 'Siste gyldige indeks er `length - 1`. Med `<=` prøver løkken `array[length]`, som ikke finnes → ArrayIndexOutOfBoundsException (off-by-one).', oppfolging: 'Hvilken feiltype er det?' },
  { id: 'e-new', omr: 'oop', seksjon: '10', sporsmal: 'Hva skjer når du skriver `new Vare("Kaffe", 40, 5)`?', hjelp: 'Hvilken spesiell metode kalles?', modell: 'Et nytt objekt av klassen Vare opprettes, og konstruktøren kjøres med argumentene. Den setter attributtene navn = "Kaffe", pris = 40 og antall = 5.', oppfolging: 'Hva betyr `this` i konstruktøren?' },
  { id: 'e-test', omr: 'feiltest', seksjon: '9', sporsmal: 'Hvilke tre typer testtilfeller bør du minimum tenke på?', hjelp: 'Vanlig, ved grensen og …?', modell: 'Normaltilfelle, grenseverdi og ugyldig input.', oppfolging: 'Gi et eksempel på en grenseverdi i lagersystemet.' },
  { id: 'e-pers', omr: 'etikk', seksjon: '14', sporsmal: 'Nevn to tiltak for å beskytte personopplysninger.', hjelp: 'Tenk tilgang og mengde data.', modell: 'For eksempel dataminimering (samle bare det som trengs), tilgangskontroll/autorisasjon, kryptering, sterk autentisering, sletting når formålet er oppfylt.', oppfolging: 'Hva betyr dataminimering?' },
];

/** Setningsramme når brukeren står fast (masterprompt §8). Hjelp, ikke manus. */
export const SVARRAMME_KRISE = '«Jeg vil først dele opp problemet. Input er ___. Resultatet vi ønsker er ___. Jeg ville lagret ___ i ___. Deretter ville jeg brukt ___ for å ___. Jeg kan teste løsningen med ___, og jeg forventer ___. En alternativ løsning er ___; fordelen er ___, mens ulempen er ___.»';
export const SVAR_REKKEFOLGE = [
  'Forstå og gjenta oppgaven med egne ord.',
  'Avklar input, output og eventuelle begrensninger.',
  'Del problemet i små steg.',
  'Velg datastruktur og kontrollstruktur.',
  'Skriv/endre kode eller beskriv pseudokode.',
  'Forklar viktige linjer.',
  'Test normaltilfelle, grenseverdi og ugyldig input.',
  'Sammenlign en alternativ løsning.',
  'Nevn én begrensning og én forbedring.',
];

/* ---------------- Øktplanen ---------------- */
export type Steg =
  | { type: 'les'; seksjon: string }
  | { type: 'tekst'; tittel: string; tekst: string }
  | { type: 'oppgave'; id: string }
  | { type: 'sensor'; tittel: string; ids: string[]; ekspress?: boolean }
  | { type: 'rapport' };

export interface Del { id: string; nr: number; fra: string; til: string; min: number; tittel: string; leveranse: string; steg: Steg[] }

export const KRAVDOKUMENT = `**Lagersystem for en liten butikk**

En liten butikk trenger et enkelt program for å holde oversikt over varene på lager. Programmet skal kunne registrere varer, vise dem, beregne samlet lagerverdi og håndtere salg. Programmet skal **aldri** godta et salg som gjør lagerantallet negativt.

**Krav**

1. Registrer minst tre varer.
2. Hver vare har navn, pris og antall på lager.
3. Vis alle varene.
4. Beregn samlet lagerverdi.
5. Finn en vare basert på navn.
6. Registrer salg av en vare.
7. Avvis salg hvis varen ikke finnes eller antallet er større enn lageret.

**Arbeidsmåte (som på eksamen):** plan (input/behandling/output) → datastruktur → pseudokode → kode → test med minst tre tilfeller → forklar. Du bygger løsningen stegvis i de neste oppgavene. Ingen ferdig løsning vises før du har prøvd.`;

export const ARBEIDSMATE = `**Slik jobber du i kveld:** Les kort → **skjul teksten og hent fram fra hukommelsen** → gjør oppgaven uten fasit → forklar høyt.

- Det er bedre å klare **én** liten oppgave selv og forklare den enn å lese ti ferdige løsninger.
- Hint er trinnvise (idé → struktur → nesten løsning). Bruk dem heller enn fasiten.
- Fasit vises bare når du ber om det – og da registreres oppgaven som «fasitbasert», ikke selvstendig.
- Står du fast: ikke «jeg kan ikke». Del opp problemet, skriv pseudokode, prøv syntaksen.
- **Java** er treningsspråket i appen (du har sett Java før). Det er **ikke** sikkert at eksamen krever Java – sjekk eksamensinformasjonen din. Logikken er den samme i alle språk.
- Appen kan ikke kjøre Java selv. Har du Java på PC-en: lagre koden som \`Main.java\` og kjør \`java Main.java\`, og lim inn utskriften. Har du ikke det: spor koden på papir og trykk «Jeg kunne ikke kjøre».`;

export const DELER: Del[] = [
  { id: 'd1', nr: 1, fra: '17:30', til: '17:38', min: 8, tittel: 'Rask diagnose og arbeidsmåte', leveranse: 'Klarer å forklare input → behandling → output og lese et lite kodeuttrykk',
    steg: [{ type: 'tekst', tittel: 'Arbeidsmåten i kveld', tekst: ARBEIDSMATE }, { type: 'les', seksjon: '1' }, { type: 'oppgave', id: 'k-d1-ibo' }, { type: 'oppgave', id: 'k-d1-les' }] },
  { id: 'd2', nr: 2, fra: '17:38', til: '18:03', min: 25, tittel: 'Kode fra null', leveranse: 'Skriver egne variabler, if/else, løkke og enkel liste/array',
    steg: [{ type: 'les', seksjon: '2' }, { type: 'oppgave', id: 'k-var-forutsi' }, { type: 'oppgave', id: 'k-var-skriv' },
      { type: 'les', seksjon: '4' }, { type: 'oppgave', id: 'k-if-forutsi' }, { type: 'oppgave', id: 'k-if-skriv' },
      { type: 'les', seksjon: '5' }, { type: 'oppgave', id: 'k-lok-forutsi' }, { type: 'oppgave', id: 'k-lok-spor' },
      { type: 'les', seksjon: '6' }, { type: 'oppgave', id: 'k-lis-forutsi' }, { type: 'oppgave', id: 'k-lis-fullfor' }, { type: 'oppgave', id: 'k-del2-overfor' }] },
  { id: 'd3', nr: 3, fra: '18:03', til: '18:28', min: 25, tittel: 'Funksjoner, kodeforståelse og feilsøking', leveranse: 'Skriver en metode/funksjon, følger verdier og retter minst to feil',
    steg: [{ type: 'les', seksjon: '7' }, { type: 'oppgave', id: 'k-met-forutsi' }, { type: 'oppgave', id: 'k-met-fullfor' }, { type: 'oppgave', id: 'k-spor-if' },
      { type: 'les', seksjon: '8' }, { type: 'oppgave', id: 'k-feil-logisk' }, { type: 'oppgave', id: 'k-feil-syntaks' }, { type: 'oppgave', id: 'k-feil-to' },
      { type: 'les', seksjon: '9' }, { type: 'oppgave', id: 'k-test-tabell' }, { type: 'oppgave', id: 'k-met-overfor' }] },
  { id: 'd4', nr: 4, fra: '18:28', til: '18:48', min: 20, tittel: 'Objektorientering og modellering', leveranse: 'Lager/forstår en enkel klasse med attributter, konstruktør og metoder',
    steg: [{ type: 'les', seksjon: '10' }, { type: 'oppgave', id: 'k-oop-forutsi' }, { type: 'oppgave', id: 'k-oop-fullfor' }, { type: 'oppgave', id: 'k-oop-rett' }, { type: 'oppgave', id: 'k-oop-arv' },
      { type: 'les', seksjon: '11' }, { type: 'oppgave', id: 'k-oop-modell' }] },
  { id: 'd5', nr: 5, fra: '18:48', til: '19:08', min: 20, tittel: 'Integrert praktisk oppgave: lagersystem', leveranse: 'Lager en enkel løsning fra oppgavetekst, tester den og forklarer den',
    steg: [{ type: 'tekst', tittel: 'Kravdokument', tekst: KRAVDOKUMENT }, { type: 'oppgave', id: 'k-lag-plan' }, { type: 'oppgave', id: 'k-lag-pseudo' }, { type: 'oppgave', id: 'k-lag-klasse' },
      { type: 'oppgave', id: 'k-lag-full' }, { type: 'oppgave', id: 'k-lag-test' }, { type: 'oppgave', id: 'k-lag-alt' }] },
  { id: 'd6', nr: 6, fra: '19:08', til: '19:25', min: 17, tittel: 'Muntlig eksamensøving og faglig bredde', leveranse: 'Svarer høyt på kode-, test-, personvern-, data- og designspørsmål',
    steg: [{ type: 'sensor', tittel: 'Muntlig sensor: koden din', ids: ['s-lokke', 's-metode', 's-test', 's-feil', 's-klasse', 's-arv'] },
      { type: 'sensor', tittel: 'Muntlig sensor: faglig bredde', ids: ['s-data', 's-personvern', 's-sikkerhet', 's-etikk', 's-ux', 's-system', 's-dataset', 's-alternativ'] }] },
  { id: 'd7', nr: 7, fra: '19:25', til: '19:30', min: 5, tittel: 'Avsluttende gjenhenting', leveranse: 'Løser en kort oppgave uten hint og ser hva som fortsatt er svakt',
    steg: [{ type: 'oppgave', id: 'k-slutt-blank' }, { type: 'sensor', tittel: 'Ekspress repetisjon', ids: EKSPRESS.map((e) => e.id), ekspress: true }, { type: 'rapport' }] },
];

export const ALLE_SENSOR = [...SENSOR, ...EKSPRESS];
export const sensorSpm = (id: string) => ALLE_SENSOR.find((s) => s.id === id);

export const KILDER = [
  ['Udir – kompetansemål etter Informasjonsteknologi 2 (INF01-03)', 'https://www.udir.no/lk20/inf01-03/kompetansemaal-og-vurdering/kv978'],
  ['Udir – fagkode REA3050, muntlig-praktisk', 'https://www.udir.no/lk20/fagkoder/rea3050'],
  ['Udir – regler for muntlig og muntlig-praktisk eksamen', 'https://www.udir.no/eksamen-og-prover/eksamen/muntlig-eksamen/'],
  ['Oslo kommune – eksamen i videregående skole', 'https://www.oslo.kommune.no/skole-og-utdanning/eksamen-og-elevvurdering/eksamen/eksamen-i-videregaende-skole'],
] as const;
