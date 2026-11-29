/*
 * Mestringsskala 0–4 per kjerneområde (masterprompt §9):
 *  0 Ikke prøvd · 1 Gjenkjenner · 2 Med støtte · 3 Selvstendig · 4 Overfører.
 * «Selvstendig» gis KUN når oppgaven er løst uten hint og uten at fasit er sett.
 */
import type { HelgForsok } from '../helg/typer';
import { KRISE_OPPGAVER, OMRADER, type Omr } from './oppgaver';
import { ALLE_SENSOR, DELER, GJENHENT, sensorSpm } from './plan';
import type { KriseData, SensorSvar } from './store';

export type Niva = 0 | 1 | 2 | 3 | 4;
export const NIVA_NAVN = ['Ikke prøvd', 'Gjenkjenner', 'Med støtte', 'Selvstendig', 'Overfører'] as const;
export type Losning = 'ikke' | 'forsokt' | 'fasit' | 'stottet' | 'selvstendig';

/** Hvordan ble oppgaven løst? */
export function losning(f?: HelgForsok): Losning {
  if (!f) return 'ikke';
  const forsokt = f.forsok > 0 || !!f.kode?.trim() || !!f.svar?.trim() || f.hint > 0 || f.fasitSett;
  if (f.fasitSett) return 'fasit';
  if (!f.lost) return forsokt ? 'forsokt' : 'ikke';
  if (f.hint > 0 || f.muntlig?.[-1]?.selv === 0) return 'stottet';
  return 'selvstendig';
}
const NIVA_FRA: Record<Losning, Niva> = { ikke: 0, forsokt: 1, fasit: 1, stottet: 2, selvstendig: 3 };

export function sensorLosning(s?: SensorSvar): Losning {
  if (!s || !s.svar.trim()) return 'ikke';
  if (s.selv === null) return 'forsokt';
  if (s.selv === 2 && !s.stuck) return 'selvstendig';
  if (s.selv >= 1) return 'stottet';
  return 'forsokt';
}

export interface Element { id: string; tittel: string; omr: Omr; los: Losning; overforing: boolean; kjort?: boolean; type: 'oppgave' | 'sensor' }

export function elementer(helg: Record<string, HelgForsok> | undefined, k: KriseData): Element[] {
  const opp: Element[] = KRISE_OPPGAVER.map((o) => ({
    id: o.id, tittel: o.tittel, omr: o.omr, type: 'oppgave', los: losning(helg?.[o.id]),
    overforing: o.trinn === 'overfor' || o.trinn === 'endre' || o.trinn === 'alternativ',
    kjort: helg?.[o.id]?.kjort,
  }));
  const sens: Element[] = ALLE_SENSOR.map((s) => ({ id: s.id, tittel: s.sporsmal, omr: s.omr, type: 'sensor', los: sensorLosning(k.sensor[s.id]), overforing: false }));
  return [...opp, ...sens];
}

export interface OmrStatus { omr: Omr; navn: string; prio: string; niva: Niva; antall: number; selvstendig: number }

export function omradeStatus(el: Element[], k?: KriseData): OmrStatus[] {
  return OMRADER.map((o) => {
    const mine = el.filter((e) => e.omr === o.id);
    const selv = mine.filter((e) => e.los === 'selvstendig');
    let niva: Niva = Math.max(0, ...mine.map((e) => NIVA_FRA[e.los])) as Niva;
    // Gjenhenting (fritekst skrevet før fasit) viser minst «gjenkjenner».
    if (niva === 0 && k && Object.entries(GJENHENT).some(([nr, g]) => g.omr === o.id && (k.gjenhent[nr]?.tekst.trim().length ?? 0) > 10)) niva = 1;
    if (selv.length >= 2 && selv.some((e) => e.overforing)) niva = 4;
    return { omr: o.id, navn: o.navn, prio: o.prio, niva, antall: mine.length, selvstendig: selv.length };
  });
}

/** Status for én del: ikke startet / pågår / gjennomført. */
export function delStatus(k: KriseData, helg: Record<string, HelgForsok> | undefined, delId: string): 'ikke' | 'pagar' | 'ferdig' {
  if (k.ferdig.includes(delId)) return 'ferdig';
  const del = DELER.find((d) => d.id === delId)!;
  const berort = del.steg.some((s) => (s.type === 'oppgave' && losning(helg?.[s.id]) !== 'ikke')
    || (s.type === 'sensor' && s.ids.some((i) => sensorLosning(k.sensor[i]) !== 'ikke'))
    || (s.type === 'les' && !!k.gjenhent[s.seksjon]?.tekst));
  return berort || !!k.delStart[delId] ? 'pagar' : 'ikke';
}

export interface Rapport {
  selvstendig: Element[]; stottet: Element[]; fasit: Element[]; forsokt: Element[];
  ikkeKjort: Element[];
  prioriter: OmrStatus[]; ikkeRukket: { del: string; tittel: string }[]; omrader: OmrStatus[];
  usikkerhet: string;
}

export function lagRapport(helg: Record<string, HelgForsok> | undefined, k: KriseData): Rapport {
  const el = elementer(helg, k);
  const omrader = omradeStatus(el, k);
  const prioriter = [...omrader].sort((a, b) => (a.prio === b.prio ? 0 : a.prio === 'MÅ KUNNE' ? -1 : 1) || a.niva - b.niva).filter((o) => o.niva < 3).slice(0, 3);
  const ikkeRukket = DELER.filter((d) => delStatus(k, helg, d.id) === 'ikke').map((d) => ({ del: d.id, tittel: `Del ${d.nr}: ${d.tittel}` }));
  const selvstendig = el.filter((e) => e.los === 'selvstendig');
  const maSelv = omrader.filter((o) => o.prio === 'MÅ KUNNE' && o.niva >= 3).length;
  const maTot = omrader.filter((o) => o.prio === 'MÅ KUNNE').length;
  const ikkeKjort = selvstendig.filter((e) => e.type === 'oppgave' && e.kjort === false && KRISE_OPPGAVER.find((o) => o.id === e.id)?.utskrift && !KRISE_OPPGAVER.find((o) => o.id === e.id)?.svar);
  const usikkerhet = [
    `Du har vist selvstendig nivå (3–4) på ${maSelv} av ${maTot} MÅ KUNNE-områder.`,
    maSelv < maTot ? 'Områdene under nivå 3 er reelle hull – på eksamen må du kunne bruke dem uten hjelp.' : 'Det er et godt utgangspunkt, men én økt gir ustabil mestring: det du klarte i kveld kan være vanskeligere i morgen under press.',
    ikkeKjort.length ? `${ikkeKjort.length} kodeoppgave(r) er løst uten at koden ble kjørt – de er sjekket mot struktur, ikke mot faktisk utskrift.` : '',
    'Selvvurderingen av muntlige svar er din egen. En sensor kan vurdere annerledes.',
    'Ingen treningsøkt kan garantere bestått. Det er kompetansen du viser på eksamensdagen som vurderes.',
  ].filter(Boolean).join(' ');
  return {
    selvstendig, stottet: el.filter((e) => e.los === 'stottet'), fasit: el.filter((e) => e.los === 'fasit'), forsokt: el.filter((e) => e.los === 'forsokt'),
    ikkeKjort, prioriter, ikkeRukket, omrader, usikkerhet,
  };
}

export const elementTittel = (e: Element) => (e.type === 'sensor' ? `Muntlig: ${sensorSpm(e.id)?.sporsmal ?? e.id}` : e.tittel);
