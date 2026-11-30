/*
 * Øktlogikk for flashcards (ren logikk uten React/lagring, slik at den kan testes).
 *
 * Eksamen er i dag, så logikken prioriterer repetisjon INNENFOR samme økt:
 *  - «Husket ikke»  → legges i «Prøv igjen snart» og kommer tilbake etter 4 andre kort.
 *  - «Vanskelig»    → kommer tilbake senere i samme økt (etter 8 andre kort, eller sist).
 *  - «Husket»       → ut av køen nå, men kan komme med i avslutningsrunden (MÅ KUNNE-kort).
 *  - «Lett»         → ut av køen, gjentas ikke i denne økten.
 *  - Når køen er tom, kommer en blandet avslutningsrunde: kortene som var vanskelige + MÅ KUNNE-kort du husket.
 * Et kort teller aldri som lært bare fordi det er åpnet – bare egenvurdering etter et forsøk endrer status.
 */
import type { KortStatus, Prio, Vurd } from './typer';

export const IGJEN_SNART = 4; // «Husket ikke» kommer tilbake etter så mange andre kort
export const SENERE = 8; // «Vanskelig» kommer tilbake etter så mange andre kort
export const MAKS_OMGANGER = 3; // et kort legges maks så mange ganger tilbake i hovedrunden
export const MAKS_AVSLUTNING = 8;

export interface OktVurdering { id: string; v: Vurd; egneOrd: boolean; fase: 'hoved' | 'avslutning'; tid: number }
export interface Okt {
  id: string;
  navn: string;
  startet: number;
  storrelse: number;
  ko: string[]; // ko[0] er kortet som vises nå
  omganger: Record<string, number>;
  logg: OktVurdering[];
  fase: 'hoved' | 'avslutning' | 'ferdig';
}

export function lagOkt(ids: string[], navn: string, naa = Date.now()): Okt {
  const unike = [...new Set(ids)];
  return { id: `okt-${naa}`, navn, startet: naa, storrelse: unike.length, ko: unike, omganger: {}, logg: [], fase: unike.length ? 'hoved' : 'ferdig' };
}

export const gjeldende = (o: Okt): string | undefined => (o.fase === 'ferdig' ? undefined : o.ko[0]);

/** Kort i økten som fortsatt ligger i «Prøv igjen snart» (siste vurdering var «Husket ikke»). */
export function provIgjen(o: Okt): string[] {
  const siste = new Map<string, Vurd>();
  for (const l of o.logg) siste.set(l.id, l.v);
  return o.ko.filter((id) => siste.get(id) === 'ikke');
}

/** Bygger avslutningsrunden: vanskelige kort først, deretter MÅ KUNNE-kort som ble husket (ikke «Lett»). */
export function avslutningsKo(o: Okt, prio: (id: string) => Prio | undefined): string[] {
  const hoved = o.logg.filter((l) => l.fase === 'hoved');
  const vansk = [...new Set(hoved.filter((l) => l.v === 'ikke' || l.v === 'vanskelig').map((l) => l.id))];
  const siste = new Map<string, Vurd>();
  for (const l of hoved) siste.set(l.id, l.v);
  const maa = [...siste].filter(([id, v]) => v === 'husket' && prio(id) === 'MÅ' && !vansk.includes(id)).map(([id]) => id);
  // Blandet runde: inntil 6 vanskelige + MÅ KUNNE-kort, fyll opp med flere vanskelige hvis det er plass.
  const ut = vansk.slice(0, 6);
  for (const id of maa) { if (ut.length >= MAKS_AVSLUTNING) break; ut.push(id); }
  for (const id of vansk.slice(6)) { if (ut.length >= MAKS_AVSLUTNING) break; ut.push(id); }
  return blandStabilt(ut, o.startet);
}

function blandStabilt<T>(a: T[], frø: number): T[] {
  const b = [...a];
  let s = frø % 2147483647 || 1;
  const r = () => (s = (s * 48271) % 2147483647) / 2147483647;
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}

/** Registrerer egenvurdering av kortet som vises nå, og returnerer ny økt. */
export function vurderIOkt(o: Okt, v: Vurd, egneOrd: boolean, prio: (id: string) => Prio | undefined, naa = Date.now()): Okt {
  const id = gjeldende(o);
  if (!id || o.fase === 'ferdig') return o;
  const fase = o.fase;
  const logg = [...o.logg, { id, v, egneOrd, fase, tid: naa }];
  let ko = o.ko.slice(1);
  const omganger = { ...o.omganger };
  if ((v === 'ikke' || v === 'vanskelig') && (omganger[id] ?? 0) < MAKS_OMGANGER) {
    omganger[id] = (omganger[id] ?? 0) + 1;
    const pos = Math.min(v === 'ikke' ? IGJEN_SNART : SENERE, ko.length);
    ko = [...ko.slice(0, pos), id, ...ko.slice(pos)];
  }
  let ny: Okt = { ...o, ko, omganger, logg };
  if (ko.length === 0) {
    if (fase === 'hoved') {
      const avsl = avslutningsKo(ny, prio);
      ny = avsl.length ? { ...ny, fase: 'avslutning', ko: avsl, omganger: {} } : { ...ny, fase: 'ferdig' };
    } else ny = { ...ny, fase: 'ferdig' };
  }
  return ny;
}

export interface OktOppsummering { vurdert: number; unike: number; ikke: number; vanskelig: number; husket: number; lett: number; egneOrd: number; fortsattVanskelig: string[] }
export function oppsummer(o: Okt): OktOppsummering {
  const siste = new Map<string, Vurd>();
  for (const l of o.logg) siste.set(l.id, l.v);
  const telle = (v: Vurd) => o.logg.filter((l) => l.v === v).length;
  return {
    vurdert: o.logg.length,
    unike: siste.size,
    ikke: telle('ikke'), vanskelig: telle('vanskelig'), husket: telle('husket'), lett: telle('lett'),
    egneOrd: o.logg.filter((l) => l.egneOrd).length,
    fortsattVanskelig: [...siste].filter(([, v]) => v === 'ikke' || v === 'vanskelig').map(([id]) => id),
  };
}

/* ---------- Varig status per kort (på tvers av økter) ---------- */
export interface KortFremdrift { n: number; historikk: Vurd[]; tid: number; egneOrd: number }

export function oppdaterFremdrift(f: KortFremdrift | undefined, v: Vurd, egneOrd: boolean, naa = Date.now()): KortFremdrift {
  const g = f ?? { n: 0, historikk: [], tid: 0, egneOrd: 0 };
  return { n: g.n + 1, historikk: [...g.historikk, v].slice(-6), tid: naa, egneOrd: g.egneOrd + (egneOrd ? 1 : 0) };
}

/**
 * ny = aldri vurdert · vanskelig = siste vurdering «Husket ikke»/«Vanskelig» ·
 * mestret = siste «Lett», eller «Husket»/«Lett» to ganger på rad · husket = ellers.
 */
export function kortStatus(f: KortFremdrift | undefined): KortStatus {
  if (!f || f.historikk.length === 0) return 'ny';
  const h = f.historikk;
  const siste = h[h.length - 1];
  if (siste === 'ikke' || siste === 'vanskelig') return 'vanskelig';
  if (siste === 'lett') return 'mestret';
  const forrige = h[h.length - 2];
  return forrige === 'husket' || forrige === 'lett' ? 'mestret' : 'husket';
}
