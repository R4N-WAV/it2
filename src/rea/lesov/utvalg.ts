/* Utvalg av flashcards til en økt, og enkle statistikker. Ren logikk – testes i src/test/lesov.test.ts. */
import { kortStatus, type KortFremdrift } from './okt';
import type { Kategori, Kort, KortStatus } from './typer';

export type Filter = 'anbefalt' | 'alle' | 'maa' | 'programmering' | 'vanskelige' | `kat:${Kategori}` | `kap:${string}`;
export const FILTER_NAVN: Record<string, string> = {
  anbefalt: 'Start her (anbefalt bunke)',
  alle: 'Alle temaer',
  maa: 'Kun MÅ KUNNE',
  programmering: 'Kun programmering',
  vanskelige: 'Kun vanskelige',
};

export function iFilter(k: Kort, f: Filter, fremdrift: Record<string, KortFremdrift>): boolean {
  if (f === 'alle') return true;
  if (f === 'anbefalt') return !!k.bunke1;
  if (f === 'maa') return k.prio === 'MÅ';
  if (f === 'programmering') return k.kategori === 'programmering' || ((k.type === 'kode' || k.type === 'feil') && k.kategori !== 'data');
  if (f === 'vanskelige') return kortStatus(fremdrift[k.id]) === 'vanskelig';
  if (f.startsWith('kat:')) return k.kategori === f.slice(4);
  if (f.startsWith('kap:')) return k.kapittel === f.slice(4);
  return false;
}

const STATUS_REKKEFOLGE: Record<KortStatus, number> = { vanskelig: 0, ny: 1, husket: 2, mestret: 3 };

/**
 * Velger inntil n kort: vanskelige først, så nye, så husket, så mestret. Med «bland» blandes rekkefølgen
 * innenfor hver gruppe, og den endelige bunken blandes, slik at like temaer ikke kommer etter hverandre.
 */
export function velgKort(alle: Kort[], f: Filter, n: number, fremdrift: Record<string, KortFremdrift>, bland: boolean, tilfeldig: () => number = Math.random): string[] {
  const pool = alle.filter((k) => iFilter(k, f, fremdrift));
  const nokkel = new Map(pool.map((k) => [k.id, tilfeldig()]));
  const sortert = [...pool].sort((a, b) => {
    const d = STATUS_REKKEFOLGE[kortStatus(fremdrift[a.id])] - STATUS_REKKEFOLGE[kortStatus(fremdrift[b.id])];
    if (d !== 0) return d;
    return bland ? nokkel.get(a.id)! - nokkel.get(b.id)! : 0;
  });
  const valgt = sortert.slice(0, n);
  if (!bland) return valgt.map((k) => k.id);
  return valgt.map((k) => k.id).sort((a, b) => nokkel.get(a)! - nokkel.get(b)!);
}

export function telleStatus(kortListe: Kort[], fremdrift: Record<string, KortFremdrift>): Record<KortStatus, number> {
  const t: Record<KortStatus, number> = { ny: 0, vanskelig: 0, husket: 0, mestret: 0 };
  for (const k of kortListe) t[kortStatus(fremdrift[k.id])]++;
  return t;
}
