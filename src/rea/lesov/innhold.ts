/*
 * Leser innholdsfilene for LES OG ØV (markdown med enkle %%%-/%%-markører) og gjør dem om til typede data.
 * Filene importeres med ?raw og bygges inn i JavaScript-pakken – alt virker offline.
 *
 * Format:  %%% id | felt | felt …     starter en ny blokk
 *          %% navn                    starter et flerlinjers felt
 *          %% navn: tekst             et enlinjers felt
 */
import del1 from './innhold/del1.md?raw';
import del2 from './innhold/del2.md?raw';
import del3 from './innhold/del3.md?raw';
import del4 from './innhold/del4.md?raw';
import del5 from './innhold/del5.md?raw';
import begreperMd from './innhold/begreper.md?raw';
import kortMd from './innhold/kort.md?raw';
import forklarMd from './innhold/forklar.md?raw';
import eksamenMd from './innhold/eksamen.md?raw';
import type {
  Begrep, EksamenOmrade, EksamenSpm, ForklarOppgave, ForklarType, Kapittel, Kategori, Kort, KortType, Prio, Sjekk,
} from './typer';

interface Blokk { hode: string[]; felt: Record<string, string> }

export function parseBlokker(md: string): Blokk[] {
  const ut: Blokk[] = [];
  let b: Blokk | null = null;
  let felt: string | null = null;
  for (const linje of md.replace(/\r/g, '').split('\n')) {
    if (linje.startsWith('%%% ')) {
      b = { hode: linje.slice(4).split('|').map((s) => s.trim()), felt: {} };
      ut.push(b);
      felt = null;
      continue;
    }
    const m = /^%% (\w+)(?::\s?(.*))?$/.exec(linje);
    if (m && b) { felt = m[1]; b.felt[felt] = m[2] ?? ''; continue; }
    if (b && felt) b.felt[felt] += (b.felt[felt] ? '\n' : '') + linje;
  }
  for (const x of ut) for (const k of Object.keys(x.felt)) x.felt[k] = x.felt[k].trim();
  return ut;
}

const punkter = (s = '') => s.split('\n').map((l) => l.trim()).filter((l) => l.startsWith('- ')).map((l) => l.slice(2).trim());
const PRIOER: Prio[] = ['MÅ', 'BØR', 'KJENNE'];
const KATEGORIER: Kategori[] = ['programmering', 'oop', 'testing', 'data', 'sikkerhet', 'etikk', 'systemutvikling'];
function sjekkPrio(p: string, kontekst: string): Prio {
  if (!PRIOER.includes(p as Prio)) throw new Error(`Ugyldig prioritet «${p}» i ${kontekst}`);
  return p as Prio;
}
function sjekkKat(k: string, kontekst: string): Kategori {
  if (!KATEGORIER.includes(k as Kategori)) throw new Error(`Ugyldig kategori «${k}» i ${kontekst}`);
  return k as Kategori;
}

/* ---------------- Kapitler ---------------- */
function lagKapitler(): Kapittel[] {
  const ut: Kapittel[] = [];
  [del1, del2, del3, del4, del5].forEach((md, i) => {
    for (const b of parseBlokker(md)) {
      const [id, tittel, prio, kategori] = b.hode;
      const f = b.felt;
      ut.push({
        id, tittel, del: (i + 1) as Kapittel['del'], prio: sjekkPrio(prio, id), kategori: sjekkKat(kategori, id),
        hva: f.hva ?? '', forklaring: f.forklaring ?? '', definisjon: f.definisjon ?? '', eksempel: f.eksempel ?? '',
        kode: f.kode || undefined,
        misforstaelser: punkter(f.misforstaelser), sensor: punkter(f.sensor),
        sjekk: punkter(f.sjekk).map((p): Sjekk => { const [s, svar] = p.split(' :: '); return { s: s.trim(), svar: (svar ?? '').trim() }; }),
        kobling: (f.kobling ?? '').split(',').map((s) => s.trim()).filter(Boolean),
      });
    }
  });
  return ut;
}
export const KAPITLER: Kapittel[] = lagKapitler();
const kapMap = new Map(KAPITLER.map((k) => [k.id, k]));
export const kapittelLO = (id?: string | null) => (id ? kapMap.get(id) : undefined);

export const DEL_NAVN: Record<number, string> = {
  1: 'Del 1 – Programmeringsgrunnlaget',
  2: 'Del 2 – Objektorientering',
  3: 'Del 3 – Kvalitet og utvikling',
  4: 'Del 4 – Data og informasjonsflyt',
  5: 'Del 5 – Ansvarlig teknologi',
};

/** «Start her – viktigst før eksamen»: programmeringsgrunnlag → kodeforståelse → testing/feilsøking → OOP. */
export const START_HER: string[] = [
  'p-problem', 'p-ipo', 'p-variabler', 'p-operatorer', 'p-betingelser', 'p-lokker', 'p-lister', 'p-funksjoner', 'p-kodeforstaelse',
  'k-testing', 'k-feilsok', 'o-klasse', 'o-attributt', 'o-konstruktor', 'o-innkapsling', 'o-arv', 'k-algoritmer', 'k-avveining',
];
/** Kort rute etterpå: data, sikkerhet, etikk og brukervennlighet. */
export const KORT_RUTE: string[] = ['d-data', 'd-formater', 'd-database', 'd-sql', 's-personvern', 's-cia', 's-autent', 's-krypt', 's-etikk', 's-uu'];

/** Leserekkefølge: Start her, så kort rute, så resten i delrekkefølge. */
export const LESEREKKEFOLGE: string[] = [...new Set([...START_HER, ...KORT_RUTE, ...KAPITLER.map((k) => k.id)])];

/* ---------------- Begreper ---------------- */
function lagBegreper(): Begrep[] {
  return parseBlokker(begreperMd).map((b) => {
    const [id, navn, en, kategori, kapittel, flagg] = b.hode;
    const f = b.felt;
    return {
      id, navn, en: en || undefined, kategori: sjekkKat(kategori, id), kapittel: kapittel || undefined,
      definisjon: f.def ?? '', enkelt: f.enkelt ?? '', eksempel: f.eks ?? '', ikkeForveksle: f.ikke || undefined,
      sporsmal: f.spm ?? '', svar: f.svar ?? '', sprakavhengig: f.sprak === 'ja', topp: (flagg ?? '').includes('topp'),
    };
  });
}
export const BEGREPER: Begrep[] = lagBegreper();
const begMap = new Map(BEGREPER.map((b) => [b.id, b]));
export const begrep = (id: string) => begMap.get(id);

/** De ~24 viktigste begrepene i læringsløypa (steg 2). */
export const LOYPE_BEGREPER: string[] = [
  'algoritme', 'variabel', 'datatype', 'tilordning', 'boolsk', 'betingelse', 'for-lokke', 'while-lokke', 'liste', 'indeks',
  'funksjon', 'parameter', 'argument', 'returverdi', 'klasse', 'objekt', 'attributt', 'metode', 'konstruktor', 'innkapsling',
  'arv', 'komposisjon', 'testtilfelle', 'grenseverdi', 'logisk-feil',
];

/* ---------------- Flashcards ---------------- */
const KORTTYPER: KortType[] = ['begrep', 'omvendt', 'skill', 'praksis', 'kode', 'feil', 'muntlig'];
function lagKort(): Kort[] {
  const fraFil: Kort[] = parseBlokker(kortMd).map((b) => {
    const [id, type, kategori, prio, kapittel, flagg] = b.hode;
    if (!KORTTYPER.includes(type as KortType)) throw new Error(`Ugyldig korttype «${type}» i ${id}`);
    const f = b.felt;
    return {
      id, type: type as KortType, kategori: sjekkKat(kategori, id), prio: sjekkPrio(prio, id), kapittel: kapittel || undefined,
      forside: f.q ?? '', svar: f.a ?? '', enkelt: f.e || undefined, eksempel: f.x || undefined, bunke1: (flagg ?? '').includes('b1'),
    };
  });
  // «Forklaring → begrep»: vis definisjonen, brukeren navngir begrepet. Lages fra ordlisten.
  const omvendt = OMVENDT_BEGREPER.map((bid): Kort => {
    const b = begMap.get(bid);
    if (!b) throw new Error(`Ukjent begrep ${bid}`);
    const maa = b.kategori === 'programmering' || b.kategori === 'oop' || b.kategori === 'testing';
    return {
      id: `kb-${b.id}`, type: 'omvendt', kategori: b.kategori, prio: maa ? 'MÅ' : 'BØR', kapittel: b.kapittel,
      forside: `Hvilket fagbegrep er dette?\n\n> ${b.definisjon}`,
      svar: `**${b.navn}**${b.en ? ` (${b.en})` : ''}. ${b.definisjon}`,
      enkelt: b.enkelt, eksempel: b.eksempel + (b.ikkeForveksle ? `\n\n> FEIL: Ikke forveksle med: ${b.ikkeForveksle}` : ''),
    };
  });
  return [...fraFil, ...omvendt];
}
const OMVENDT_BEGREPER = [
  'algoritme', 'variabel', 'parameter', 'argument', 'returverdi', 'konstruktor', 'innkapsling', 'komposisjon', 'polymorfisme',
  'testtilfelle', 'grenseverdi', 'logisk-feil', 'kjoretidsfeil', 'primaernokkel', 'dataminimering', 'autorisering', 'hashing',
  'skjevhet', 'universell-utforming', 'integritet',
];
export const KORT: Kort[] = lagKort();
const kortMap = new Map(KORT.map((k) => [k.id, k]));
export const kort = (id: string) => kortMap.get(id);
export const kortPrio = (id: string): Prio | undefined => kortMap.get(id)?.prio;

/* ---------------- Husk og forklar ---------------- */
const FTYPER: ForklarType[] = ['forklar', 'eksempel', 'sammenlign', 'kode', 'valg'];
export const FORKLAR: ForklarOppgave[] = parseBlokker(forklarMd).map((b) => {
  const [id, type, kategori, prio, kapittel] = b.hode;
  if (!FTYPER.includes(type as ForklarType)) throw new Error(`Ugyldig oppgavetype «${type}» i ${id}`);
  return {
    id, type: type as ForklarType, kategori: sjekkKat(kategori, id), prio: sjekkPrio(prio, id), kapittel: kapittel || undefined,
    oppgave: b.felt.q ?? '', modell: b.felt.m ?? '', nokkelord: (b.felt.k ?? '').split(';').map((s) => s.trim()).filter(Boolean),
  };
});

/** Enkel nøkkelordsjekk (ikke en vurdering av innholdet): hvilke nøkkelord finnes i teksten? «a|b» = a eller b. */
export function sjekkNokkelord(tekst: string, nokkelord: string[]): { ord: string; funnet: boolean }[] {
  const t = tekst.toLowerCase();
  return nokkelord.map((n) => ({ ord: n.split('|')[0], funnet: n.split('|').some((alt) => t.includes(alt.toLowerCase())) }));
}

/* ---------------- Eksamensmodus ---------------- */
const OMRADER: EksamenOmrade[] = ['kode', 'oop', 'testing', 'bredde', 'alternativ'];
export const EKSAMEN: EksamenSpm[] = parseBlokker(eksamenMd).map((b) => {
  const [id, omrade] = b.hode;
  if (!OMRADER.includes(omrade as EksamenOmrade)) throw new Error(`Ugyldig område «${omrade}» i ${id}`);
  return { id, omrade: omrade as EksamenOmrade, sporsmal: b.felt.q ?? '', modell: b.felt.m ?? '', oppfolging: b.felt.f || undefined };
});
export const eksamenSpm = (id: string) => EKSAMEN.find((e) => e.id === id);
/** Én tilfeldig oppgave fra hvert område, i fast rekkefølge (kode → OOP → testing → bredde → alternativ). */
export function trekkEksamen(tilfeldig: () => number = Math.random, unngaa: string[] = []): string[] {
  return OMRADER.map((o) => {
    const alle = EKSAMEN.filter((e) => e.omrade === o);
    const nye = alle.filter((e) => !unngaa.includes(e.id));
    const pool = nye.length ? nye : alle;
    return pool[Math.floor(tilfeldig() * pool.length)].id;
  });
}
