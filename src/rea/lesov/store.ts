/*
 * Lokal lagring for LES OG ØV. Egen localStorage-nøkkel (it2-lesov-v1), slik at resten av appens data
 * (hovedlagringen it2-rea3050-v2, kriseøkten og Kodelab) ikke røres eller migreres.
 * Alt overlever refresh og omstart av nettleseren. Ingen konto eller nett trengs.
 */
import { useSyncExternalStore } from 'react';
import { lagOkt, oppdaterFremdrift, vurderIOkt, type KortFremdrift, type Okt } from './okt';
import type { Prio, Rubrikk, Vurd } from './typer';

export const LESOV_NOKKEL = 'it2-lesov-v1';

export interface TekstSvar { tekst: string; vist: boolean; selv?: Rubrikk; tid: number }
export interface EksamenRunde { startet: number; ids: string[]; indeks: number; svar: Record<string, TekstSvar>; ferdig: boolean }

export interface LesOvData {
  versjon: 1;
  kort: Record<string, KortFremdrift>;
  okt: Okt | null;
  oktHistorikk: { navn: string; startet: number; vurdert: number; vanskelige: number }[];
  lest: Record<string, number>;
  scroll: Record<string, number>;
  sisteKapittel: string | null;
  sjekk: Record<string, TekstSvar>; // «kapittelId#n»
  begrep: Record<string, 'kan' | 'usikker'>;
  forklar: Record<string, TekstSvar>;
  eksamen: EksamenRunde | null;
  eksamenHistorikk: { startet: number; god: number; delvis: number; mangler: number }[];
  loype: { startet: number | null; ferdig: string[] };
}

export const tomLesOv = (): LesOvData => ({
  versjon: 1, kort: {}, okt: null, oktHistorikk: [], lest: {}, scroll: {}, sisteKapittel: null, sjekk: {}, begrep: {}, forklar: {},
  eksamen: null, eksamenHistorikk: [], loype: { startet: null, ferdig: [] },
});

function last(): LesOvData {
  try {
    const raw = localStorage.getItem(LESOV_NOKKEL);
    if (!raw) return tomLesOv();
    const p = JSON.parse(raw);
    return { ...tomLesOv(), ...p, loype: { ...tomLesOv().loype, ...(p.loype ?? {}) } };
  } catch { return tomLesOv(); }
}

let data: LesOvData = typeof localStorage === 'undefined' ? tomLesOv() : last();
const lyttere = new Set<() => void>();
function lagre(ny: LesOvData) {
  data = ny;
  try { localStorage.setItem(LESOV_NOKKEL, JSON.stringify(data)); } catch { /* privat modus / full lagring */ }
  lyttere.forEach((l) => l());
}

export const hentLesOv = () => data;
export function useLesOv(): LesOvData {
  return useSyncExternalStore((cb) => { lyttere.add(cb); return () => lyttere.delete(cb); }, () => data);
}

/* ---------- Flashcards ---------- */
export function startOkt(ids: string[], navn: string) { lagre({ ...data, okt: lagOkt(ids, navn) }); }
export function vurderKort(v: Vurd, egneOrd: boolean, prio: (id: string) => Prio | undefined) {
  const o = data.okt;
  if (!o || o.fase === 'ferdig') return;
  const id = o.ko[0];
  const ny = vurderIOkt(o, v, egneOrd, prio);
  let hist = data.oktHistorikk;
  if (ny.fase === 'ferdig') {
    const siste = new Map(ny.logg.map((l) => [l.id, l.v]));
    hist = [...hist, { navn: ny.navn, startet: ny.startet, vurdert: ny.logg.length, vanskelige: [...siste.values()].filter((x) => x === 'ikke' || x === 'vanskelig').length }].slice(-30);
  }
  lagre({ ...data, okt: ny, oktHistorikk: hist, kort: { ...data.kort, [id]: oppdaterFremdrift(data.kort[id], v, egneOrd) } });
}
export function avsluttOkt() { lagre({ ...data, okt: null }); }

/* ---------- Lesing ---------- */
export function markerLestKap(id: string, lest = true) {
  const l = { ...data.lest };
  if (lest) l[id] = Date.now(); else delete l[id];
  lagre({ ...data, lest: l });
}
export function lagreScroll(id: string, y: number) {
  data = { ...data, scroll: { ...data.scroll, [id]: Math.round(y) }, sisteKapittel: id }; // skrives uten å varsle (unngår ny tegning ved scroll)
  try { localStorage.setItem(LESOV_NOKKEL, JSON.stringify(data)); } catch { /* ignorer */ }
}
export function settSisteKapittel(id: string) { if (data.sisteKapittel !== id) lagre({ ...data, sisteKapittel: id }); }

const tomtSvar = (): TekstSvar => ({ tekst: '', vist: false, tid: 0 });
export function lagreSjekk(nokkel: string, e: Partial<TekstSvar>) {
  lagre({ ...data, sjekk: { ...data.sjekk, [nokkel]: { ...(data.sjekk[nokkel] ?? tomtSvar()), ...e, tid: Date.now() } } });
}
export function lagreBegrep(id: string, v: 'kan' | 'usikker' | null) {
  const b = { ...data.begrep };
  if (v) b[id] = v; else delete b[id];
  lagre({ ...data, begrep: b });
}
export function lagreForklar(id: string, e: Partial<TekstSvar>) {
  lagre({ ...data, forklar: { ...data.forklar, [id]: { ...(data.forklar[id] ?? tomtSvar()), ...e, tid: Date.now() } } });
}

/* ---------- Eksamensmodus ---------- */
export function startEksamen(ids: string[]) { lagre({ ...data, eksamen: { startet: Date.now(), ids, indeks: 0, svar: {}, ferdig: false } }); }
export function lagreEksamenSvar(id: string, e: Partial<TekstSvar>) {
  const r = data.eksamen;
  if (!r) return;
  lagre({ ...data, eksamen: { ...r, svar: { ...r.svar, [id]: { ...(r.svar[id] ?? tomtSvar()), ...e, tid: Date.now() } } } });
}
export function gaEksamen(indeks: number) {
  const r = data.eksamen;
  if (!r) return;
  if (indeks >= r.ids.length) {
    const s = Object.values(r.svar);
    const ant = (x: Rubrikk) => s.filter((v) => v.selv === x).length;
    lagre({ ...data, eksamen: { ...r, ferdig: true }, eksamenHistorikk: [...data.eksamenHistorikk, { startet: r.startet, god: ant('god'), delvis: ant('delvis'), mangler: ant('mangler') }].slice(-20) });
  } else lagre({ ...data, eksamen: { ...r, indeks } });
}
export function avsluttEksamen() { lagre({ ...data, eksamen: null }); }

/* ---------- Læringsløype ---------- */
export function startLoype() { if (!data.loype.startet) lagre({ ...data, loype: { ...data.loype, startet: Date.now() } }); }
export function settLoypeSteg(id: string, ferdig: boolean) {
  const f = ferdig ? [...new Set([...data.loype.ferdig, id])] : data.loype.ferdig.filter((x) => x !== id);
  lagre({ ...data, loype: { ...data.loype, ferdig: f } });
}

/** Nullstiller BARE Les og øv. Resten av appen røres ikke. */
export function nullstillLesOv() { lagre(tomLesOv()); }

/** Kun for tester. */
export function _settLesOv(d: LesOvData) { data = d; }
