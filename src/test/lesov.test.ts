import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  BEGREPER, EKSAMEN, FORKLAR, KAPITLER, KORT, KORT_RUTE, LESEREKKEFOLGE, LOYPE_BEGREPER, START_HER, begrep, kapittelLO, kortPrio,
  sjekkNokkelord, trekkEksamen,
} from '../rea/lesov/innhold';
import { IGJEN_SNART, SENERE, avslutningsKo, gjeldende, kortStatus, lagOkt, oppdaterFremdrift, provIgjen, vurderIOkt, type Okt } from '../rea/lesov/okt';
import { _settLesOv, hentLesOv, startOkt, tomLesOv, vurderKort, LESOV_NOKKEL } from '../rea/lesov/store';
import { velgKort } from '../rea/lesov/utvalg';
import { KATEGORI_NAVN, type Vurd } from '../rea/lesov/typer';

const ord = (s: string) => s.split(/\s+/).filter(Boolean).length;

describe('Les og øv – lesekapitler', () => {
  it('dekker alle 36 emnene i fem deler, med unike id-er', () => {
    expect(KAPITLER.length).toBe(36);
    expect(new Set(KAPITLER.map((k) => k.id)).size).toBe(36);
    expect([1, 2, 3, 4, 5].map((d) => KAPITLER.filter((k) => k.del === d).length)).toEqual([9, 6, 7, 6, 8]);
  });
  it('hvert kapittel har inngang, grundig forklaring, definisjon, eksempel, misforståelser, sensorspørsmål og 2–4 sjekkspørsmål med svar', () => {
    for (const k of KAPITLER) {
      expect(k.hva.length, k.id).toBeGreaterThan(80);
      expect(ord(k.forklaring), `${k.id} forklaring`).toBeGreaterThanOrEqual(k.prio === 'KJENNE' ? 150 : 200);
      expect(k.definisjon.length, k.id).toBeGreaterThan(60);
      expect(k.eksempel.length, k.id).toBeGreaterThan(60);
      expect(k.misforstaelser.length, k.id).toBeGreaterThanOrEqual(2);
      expect(k.sensor.length, k.id).toBeGreaterThanOrEqual(2);
      expect(k.sensor.length, k.id).toBeLessThanOrEqual(4);
      expect(k.sjekk.length, k.id).toBeGreaterThanOrEqual(2);
      expect(k.sjekk.length, k.id).toBeLessThanOrEqual(4);
      for (const s of k.sjekk) { expect(s.s.length, k.id).toBeGreaterThan(8); expect(s.svar.length, `${k.id}: ${s.s}`).toBeGreaterThan(3); }
      expect(k.kobling.length, k.id).toBeGreaterThan(0);
      for (const kob of k.kobling) expect(kapittelLO(kob), `${k.id} → ${kob}`).toBeTruthy();
    }
  });
  it('kjerneemner har minst 250 ord forklaring', () => {
    for (const id of ['p-variabler', 'p-betingelser', 'p-lokker', 'p-lister', 'p-funksjoner', 'o-klasse', 'o-innkapsling', 'o-arv', 'k-testing', 'k-feilsok']) {
      expect(ord(kapittelLO(id)!.forklaring), id).toBeGreaterThanOrEqual(250);
    }
  });
  it('kodeeksempler bruker ett språk (Java), pseudokode eller dataformater – aldri Python', () => {
    for (const k of KAPITLER) {
      const blokker = [...`${k.forklaring}\n${k.kode ?? ''}\n${k.eksempel}`.matchAll(/```(\w*)/g)].map((m) => m[1]).filter(Boolean);
      for (const b of blokker) expect(['java', 'text', 'csv', 'json', 'sql'], `${k.id}: ${b}`).toContain(b);
    }
  });
  it('Start her-ruta prioriterer programmering, kodeforståelse, testing/feilsøking og OOP; deretter kort rute', () => {
    expect(START_HER.slice(0, 9).every((id) => kapittelLO(id)!.del === 1)).toBe(true);
    for (const id of [...START_HER, ...KORT_RUTE]) expect(kapittelLO(id), id).toBeTruthy();
    expect(START_HER).toContain('k-testing');
    expect(START_HER).toContain('k-feilsok');
    expect(START_HER).toContain('o-innkapsling');
    expect(KORT_RUTE.some((id) => id.startsWith('s-'))).toBe(true);
    expect(LESEREKKEFOLGE.length).toBe(36);
  });
});

describe('Les og øv – ordliste', () => {
  it('har mange begreper med alle felt, gyldige kapittelkoblinger og alle sju kategorier', () => {
    expect(BEGREPER.length).toBeGreaterThanOrEqual(80);
    expect(new Set(BEGREPER.map((b) => b.id)).size).toBe(BEGREPER.length);
    for (const b of BEGREPER) {
      for (const f of [b.definisjon, b.enkelt, b.eksempel, b.sporsmal, b.svar]) expect(f.length, b.id).toBeGreaterThan(5);
      if (b.kapittel) expect(kapittelLO(b.kapittel), `${b.id} → ${b.kapittel}`).toBeTruthy();
    }
    for (const kat of Object.keys(KATEGORI_NAVN)) expect(BEGREPER.some((b) => b.kategori === kat), kat).toBe(true);
  });
  it('dekker begrepene som lett forveksles, med «ikke forveksle med»', () => {
    const par = ['algoritme', 'konstant', 'tilordning', 'datatype', 'for-lokke', 'liste', 'funksjon', 'parameter', 'returverdi', 'klasse',
      'attributt', 'konstruktor', 'arv', 'syntaksfeil', 'feilsoking', 'validering', 'autentisering', 'kryptering', 'personvern', 'csv',
      'database', 'brukervennlighet'];
    for (const id of par) expect(begrep(id)?.ikkeForveksle, id).toBeTruthy();
  });
  it('læringsløypas toppbegreper finnes', () => {
    expect(LOYPE_BEGREPER.length).toBeGreaterThanOrEqual(20);
    for (const id of LOYPE_BEGREPER) expect(begrep(id), id).toBeTruthy();
  });
});

describe('Les og øv – flashcards', () => {
  it('har minst 90 gjennomarbeidede kort med svar, enkel forklaring og eksempel', () => {
    expect(KORT.length).toBeGreaterThanOrEqual(90);
    expect(new Set(KORT.map((k) => k.id)).size).toBe(KORT.length);
    for (const k of KORT) {
      expect(k.forside.length, k.id).toBeGreaterThan(10);
      expect(k.svar.length, k.id).toBeGreaterThan(20);
      expect(k.enkelt, k.id).toBeTruthy();
      expect(k.eksempel, k.id).toBeTruthy();
      expect(k.forside + k.svar, k.id).not.toMatch(/forrige kort|som nevnt over/i);
      if (k.kapittel) expect(kapittelLO(k.kapittel), `${k.id} → ${k.kapittel}`).toBeTruthy();
    }
  });
  it('inneholder alle sju korttypene, og de 70 kortene fra begrepsfilen', () => {
    for (const t of ['begrep', 'omvendt', 'skill', 'praksis', 'kode', 'feil', 'muntlig']) expect(KORT.some((k) => k.type === t), t).toBe(true);
    for (let i = 1; i <= 70; i++) expect(KORT.some((k) => k.id === `k${String(i).padStart(2, '0')}`), `kort ${i}`).toBe(true);
    expect(KORT.filter((k) => k.type === 'kode' || k.type === 'feil').length).toBeGreaterThanOrEqual(20);
  });
  it('minst halvparten av startbunken er programmering, OOP, testing og feilsøking', () => {
    const b1 = KORT.filter((k) => k.bunke1);
    expect(b1.length).toBeGreaterThanOrEqual(25);
    const kjerne = b1.filter((k) => ['programmering', 'oop', 'testing'].includes(k.kategori));
    expect(kjerne.length / b1.length).toBeGreaterThanOrEqual(0.5);
  });
});

describe('Les og øv – øktlogikk (repetisjon i samme økt)', () => {
  const prio = kortPrio;
  const ids = KORT.filter((k) => k.bunke1).slice(0, 10).map((k) => k.id);
  const vurder = (o: Okt, v: Vurd) => vurderIOkt(o, v, false, prio, 1);

  it('«Husket ikke» kommer tilbake etter 4 andre kort og ligger i «Prøv igjen snart»', () => {
    let o = lagOkt(ids, 'test', 1);
    const forste = gjeldende(o)!;
    o = vurder(o, 'ikke');
    expect(o.ko.indexOf(forste)).toBe(IGJEN_SNART);
    expect(provIgjen(o)).toEqual([forste]);
    for (let i = 0; i < IGJEN_SNART; i++) o = vurder(o, 'lett');
    expect(gjeldende(o)).toBe(forste);
  });
  it('«Vanskelig» kommer tilbake senere enn «Husket ikke»; «Husket» og «Lett» går ut av køen', () => {
    let o = lagOkt(ids, 'test', 1);
    const a = gjeldende(o)!;
    o = vurder(o, 'vanskelig');
    expect(o.ko.indexOf(a)).toBe(SENERE);
    const b = gjeldende(o)!;
    o = vurder(o, 'husket');
    expect(o.ko).not.toContain(b);
    const c = gjeldende(o)!;
    o = vurder(o, 'lett');
    expect(o.ko).not.toContain(c);
  });
  it('avslutter med en blandet runde av vanskelige kort og MÅ KUNNE-kort, og blir så ferdig', () => {
    let o = lagOkt(ids.slice(0, 4), 'test', 1);
    // første kort: husket ikke, deretter husket på alle
    const vansk = gjeldende(o)!;
    o = vurder(o, 'ikke');
    let n = 0;
    while (o.fase === 'hoved' && n++ < 50) o = vurder(o, 'husket');
    expect(o.fase).toBe('avslutning');
    expect(o.ko).toContain(vansk);
    expect(o.ko.length).toBeGreaterThan(1);
    expect(o.ko.every((id) => id === vansk || prio(id) === 'MÅ')).toBe(true);
    n = 0;
    while (o.fase !== 'ferdig' && n++ < 50) o = vurder(o, 'lett');
    expect(o.fase).toBe('ferdig');
  });
  it('et kort som aldri huskes, gir ikke en uendelig økt', () => {
    let o = lagOkt(ids.slice(0, 3), 'test', 1);
    let n = 0;
    while (o.fase !== 'ferdig' && n++ < 200) o = vurder(o, 'ikke');
    expect(o.fase).toBe('ferdig');
    expect(n).toBeLessThan(60);
  });
  it('avslutningsrunden er tom når alt var lett – da er økten ferdig med en gang', () => {
    let o = lagOkt(ids.slice(0, 3), 'test', 1);
    for (let i = 0; i < 3; i++) o = vurder(o, 'lett');
    expect(o.fase).toBe('ferdig');
    expect(avslutningsKo(o, prio)).toEqual([]);
  });
});

describe('Les og øv – status og lagring', () => {
  it('status: ny → vanskelig → husket → mestret; åpning alene endrer ingenting', () => {
    expect(kortStatus(undefined)).toBe('ny');
    let f = oppdaterFremdrift(undefined, 'ikke', false, 1);
    expect(kortStatus(f)).toBe('vanskelig');
    f = oppdaterFremdrift(f, 'husket', true, 2);
    expect(kortStatus(f)).toBe('husket');
    f = oppdaterFremdrift(f, 'husket', false, 3);
    expect(kortStatus(f)).toBe('mestret');
    expect(kortStatus(oppdaterFremdrift(undefined, 'lett', false, 1))).toBe('mestret');
    expect(f.egneOrd).toBe(1);
  });
  beforeEach(() => {
    const m = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => { m.set(k, v); }, removeItem: (k: string) => { m.delete(k); }, clear: () => m.clear() });
    _settLesOv(tomLesOv());
  });
  it('vurdering i en økt lagres i localStorage under egen nøkkel', () => {
    localStorage.setItem('it2-rea3050-v2', '{"annet":"data"}');
    startOkt(['k01', 'k02'], 'test');
    vurderKort('ikke', true, kortPrio);
    const lagret = JSON.parse(localStorage.getItem(LESOV_NOKKEL)!);
    expect(lagret.kort.k01.historikk).toEqual(['ikke']);
    expect(lagret.okt.ko[0]).toBe('k02');
    expect(hentLesOv().kort.k01.egneOrd).toBe(1);
    expect(localStorage.getItem('it2-rea3050-v2')).toBe('{"annet":"data"}'); // resten av appen røres ikke
  });
});

describe('Les og øv – utvalg, husk og forklar, eksamensmodus', () => {
  it('velgKort prioriterer vanskelige og nye kort og respekterer filtre', () => {
    const fremdrift = { k05: oppdaterFremdrift(undefined, 'ikke', false, 1), k01: oppdaterFremdrift(undefined, 'lett', false, 1) };
    const valgt = velgKort(KORT, 'anbefalt', 10, fremdrift, false);
    expect(valgt.length).toBe(10);
    expect(valgt[0]).toBe('k05');
    expect(valgt).not.toContain('k01');
    expect(velgKort(KORT, 'vanskelige', 25, fremdrift, true)).toEqual(['k05']);
    expect(velgKort(KORT, 'maa', 200, {}, true).every((id) => kortPrio(id) === 'MÅ')).toBe(true);
    expect(velgKort(KORT, 'anbefalt', 25, {}, true).length).toBe(25);
  });
  it('Husk og forklar dekker alle fem oppgavetyper, og nøkkelordsjekken er en enkel tekstsjekk', () => {
    expect(FORKLAR.length).toBeGreaterThanOrEqual(22);
    for (const t of ['forklar', 'eksempel', 'sammenlign', 'kode', 'valg']) expect(FORKLAR.some((f) => f.type === t), t).toBe(true);
    for (const f of FORKLAR) { expect(f.modell.length, f.id).toBeGreaterThan(100); expect(f.nokkelord.length, f.id).toBeGreaterThanOrEqual(3); }
    expect(sjekkNokkelord('En Parameter står i definisjonen', ['parameter', 'argument|verdi'])).toEqual([{ ord: 'parameter', funnet: true }, { ord: 'argument', funnet: false }]);
  });
  it('eksamensrunden trekker ett spørsmål fra hvert av de fem områdene', () => {
    const r = trekkEksamen(() => 0.5);
    expect(r.length).toBe(5);
    expect(r.map((id) => EKSAMEN.find((e) => e.id === id)!.omrade)).toEqual(['kode', 'oop', 'testing', 'bredde', 'alternativ']);
    const r2 = trekkEksamen(() => 0, r);
    expect(r2.some((id) => r.includes(id))).toBe(false);
  });
});
