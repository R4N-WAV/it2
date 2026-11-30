/*
 * LES OG ØV – datamodell. Alt innhold ligger i TypeScript-filer i denne mappen og bygges inn i appen,
 * slik at lesing, ordliste, flashcards og oppgaver virker helt offline.
 */

export type Prio = 'MÅ' | 'BØR' | 'KJENNE';
export const PRIO_NAVN: Record<Prio, string> = { MÅ: 'MÅ KUNNE', BØR: 'BØR KUNNE', KJENNE: 'KJENNE IGJEN' };

export type Kategori = 'programmering' | 'oop' | 'testing' | 'data' | 'sikkerhet' | 'etikk' | 'systemutvikling';
export const KATEGORI_NAVN: Record<Kategori, string> = {
  programmering: 'Programmering',
  oop: 'Objektorientering',
  testing: 'Testing og feilsøking',
  data: 'Data',
  sikkerhet: 'Sikkerhet og personvern',
  etikk: 'Etikk og design',
  systemutvikling: 'Systemutvikling',
};

export interface Sjekk { s: string; svar: string }

/** Ett lesekapittel. Tekstfeltene er markdown (vises med appens Md-komponent). */
export interface Kapittel {
  id: string;
  del: 1 | 2 | 3 | 4 | 5;
  tittel: string;
  prio: Prio;
  kategori: Kategori;
  /** «Hva handler dette om?» – enkel inngang. */
  hva: string;
  /** Grundig, sammenhengende forklaring (markdown). */
  forklaring: string;
  /** Presis faglig definisjon som kan sies muntlig. */
  definisjon: string;
  /** Konkret IT-eksempel (markdown). */
  eksempel: string;
  /** Kode eller pseudokode (markdown med ```java / ```text). Valgfritt. */
  kode?: string;
  misforstaelser: string[];
  sensor: string[];
  sjekk: Sjekk[];
  kobling: string[];
}

export interface Begrep {
  id: string;
  navn: string;
  en?: string;
  kategori: Kategori;
  definisjon: string;
  enkelt: string;
  eksempel: string;
  ikkeForveksle?: string;
  sporsmal: string;
  /** Kort svar på kontrollspørsmålet. */
  svar: string;
  kapittel?: string;
  sprakavhengig?: boolean;
  /** Med blant de ~25 viktigste begrepene i læringsløypa. */
  topp?: boolean;
}

export type KortType = 'begrep' | 'omvendt' | 'skill' | 'praksis' | 'kode' | 'feil' | 'muntlig';
export const KORTTYPE_NAVN: Record<KortType, string> = {
  begrep: 'Begrep → forklaring',
  omvendt: 'Forklaring → begrep',
  skill: 'Skill mellom',
  praksis: 'Bruk i praksis',
  kode: 'Kodeforståelse',
  feil: 'Feilsøking',
  muntlig: 'Muntlig forklaring',
};

export interface Kort {
  id: string;
  type: KortType;
  kategori: Kategori;
  prio: Prio;
  /** Forsiden (markdown, kan inneholde kode). */
  forside: string;
  /** Selve svaret / definisjonen. */
  svar: string;
  /** Forklaring med enklere ord. */
  enkelt?: string;
  /** Konkret eksempel (markdown). */
  eksempel?: string;
  kapittel?: string;
  /** Med i «Bunke 1 – start her». */
  bunke1?: boolean;
}

export type ForklarType = 'forklar' | 'eksempel' | 'sammenlign' | 'kode' | 'valg';
export const FORKLAR_NAVN: Record<ForklarType, string> = {
  forklar: 'Forklar med egne ord',
  eksempel: 'Gi et eksempel',
  sammenlign: 'Sammenlign',
  kode: 'Forklar kode',
  valg: 'Hva ville du valgt – og hvorfor?',
};

export interface ForklarOppgave {
  id: string;
  type: ForklarType;
  kategori: Kategori;
  prio: Prio;
  oppgave: string;
  /** Ord/uttrykk et godt svar typisk inneholder. Hvert element kan ha alternativer skilt med «|». */
  nokkelord: string[];
  modell: string;
  kapittel?: string;
}

export type EksamenOmrade = 'kode' | 'oop' | 'testing' | 'bredde' | 'alternativ';
export const EKSAMEN_NAVN: Record<EksamenOmrade, string> = {
  kode: 'Lese eller skrive kode',
  oop: 'Klasse/objekt og modellering',
  testing: 'Testing og feilsøking',
  bredde: 'Data, personvern, sikkerhet, etikk eller design',
  alternativ: 'Alternativ løsning og begrunnelse',
};
export interface EksamenSpm { id: string; omrade: EksamenOmrade; sporsmal: string; modell: string; oppfolging?: string }

export type Vurd = 'ikke' | 'vanskelig' | 'husket' | 'lett';
export const VURD_NAVN: Record<Vurd, string> = { ikke: 'Husket ikke', vanskelig: 'Vanskelig', husket: 'Husket', lett: 'Lett' };
export type KortStatus = 'ny' | 'vanskelig' | 'husket' | 'mestret';
export const STATUS_NAVN: Record<KortStatus, string> = { ny: 'Ny', vanskelig: 'Vanskelig', husket: 'Husket', mestret: 'Mestret' };

export type Rubrikk = 'mangler' | 'delvis' | 'god';
export const RUBRIKK_NAVN: Record<Rubrikk, string> = { mangler: 'Mangler', delvis: 'Delvis', god: 'God forklaring' };
