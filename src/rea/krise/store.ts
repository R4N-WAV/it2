/*
 * Lokal lagring for KRISEØKT – 2 TIMER. Egen localStorage-nøkkel, slik at økten kan nullstilles uten å røre
 * resten av appens historikk. Selve oppgaveforsøkene (kode, hint, fasit) lagres i hovedstoren under «helg» med
 * id-er som starter med «k-» (og synkroniseres dermed som før).
 */
import { useSyncExternalStore } from 'react';
import { nullstillHelgIds } from '../store';
import { KRISE_OPPGAVER } from './oppgaver';

export const KRISE_NOKKEL = 'it2-krise-2timer-v1';

export interface GjenhentSvar { tekst: string; vist: boolean; tid: number }
export interface SensorSvar { svar: string; oppf: string; stuck: boolean; selv: number | null; tid: number }
export interface KriseData {
  versjon: 1;
  startet: number | null;
  avsluttet: number | null;
  del: number; // indeks i DELER
  steg: number; // indeks i delens steg
  delStart: Record<string, number>; // når delen ble åpnet første gang
  ferdig: string[]; // del-id-er markert gjennomført
  gjenhent: Record<string, GjenhentSvar>;
  sensor: Record<string, SensorSvar>;
}

export const tomKrise = (): KriseData => ({ versjon: 1, startet: null, avsluttet: null, del: 0, steg: 0, delStart: {}, ferdig: [], gjenhent: {}, sensor: {} });

function last(): KriseData {
  try {
    const raw = localStorage.getItem(KRISE_NOKKEL);
    return raw ? { ...tomKrise(), ...JSON.parse(raw) } : tomKrise();
  } catch { return tomKrise(); }
}

let data: KriseData = typeof localStorage === 'undefined' ? tomKrise() : last();
const lyttere = new Set<() => void>();
function lagre(ny: KriseData) {
  data = ny;
  try { localStorage.setItem(KRISE_NOKKEL, JSON.stringify(data)); } catch { /* privat modus */ }
  lyttere.forEach((l) => l());
}

export const hentKrise = () => data;
export function useKrise(): KriseData {
  return useSyncExternalStore((cb) => { lyttere.add(cb); return () => lyttere.delete(cb); }, () => data);
}

export function startKrise() {
  lagre({ ...data, startet: data.startet ?? Date.now(), avsluttet: null });
}
export function gaTilSteg(del: number, steg: number, delId: string) {
  lagre({ ...data, del, steg, delStart: data.delStart[delId] ? data.delStart : { ...data.delStart, [delId]: Date.now() } });
}
export function settDelFerdig(delId: string, ferdig = true) {
  const f = ferdig ? [...new Set([...data.ferdig, delId])] : data.ferdig.filter((x) => x !== delId);
  lagre({ ...data, ferdig: f });
}
export function avsluttKrise() { lagre({ ...data, avsluttet: Date.now() }); }
export function lagreGjenhent(id: string, endring: Partial<GjenhentSvar>) {
  const g = data.gjenhent[id] ?? { tekst: '', vist: false, tid: 0 };
  lagre({ ...data, gjenhent: { ...data.gjenhent, [id]: { ...g, ...endring, tid: Date.now() } } });
}
export function lagreSensor(id: string, endring: Partial<SensorSvar>) {
  const g = data.sensor[id] ?? { svar: '', oppf: '', stuck: false, selv: null, tid: 0 };
  lagre({ ...data, sensor: { ...data.sensor, [id]: { ...g, ...endring, tid: Date.now() } } });
}

/** Nullstiller BARE kriseøkten: øktstatus, gjenhenting, sensorsvar og «k-»-oppgavene. */
export function nullstillKrise() {
  nullstillHelgIds(KRISE_OPPGAVER.map((o) => o.id));
  lagre(tomKrise());
}

/** Kun for tester. */
export function _settKrise(k: KriseData) { data = k; }
