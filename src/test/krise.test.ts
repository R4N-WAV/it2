import { beforeEach, describe, expect, it } from 'vitest';
import { utskriftStemmer } from '../rea/helg/mestring';
import type { HelgForsok } from '../rea/helg/typer';
import { lagRapport, losning, omradeStatus, elementer } from '../rea/krise/mestring';
import { KRISE_OPPGAVER, OMRADER, kriseOppgave } from '../rea/krise/oppgaver';
import { DELER, GJENHENT, PENSUM, sensorSpm } from '../rea/krise/plan';
import { _settKrise, hentKrise, lagreSensor, nullstillKrise, tomKrise } from '../rea/krise/store';
import { _settData, hent, lagreHelg, tomData, tomtForsok } from '../rea/store';

const f = (x: Partial<HelgForsok>): HelgForsok => ({ ...tomtForsok(), tid: 1, ...x });

describe('Kriseøkt – innhold', () => {
  it('sju deler som summerer til 120 minutter, med riktige klokkeslett', () => {
    expect(DELER.length).toBe(7);
    expect(DELER.reduce((s, d) => s + d.min, 0)).toBe(120);
    expect(DELER[0].fra).toBe('17:30');
    expect(DELER[6].til).toBe('19:30');
  });
  it('alle steg peker på eksisterende oppgaver, seksjoner og sensorspørsmål', () => {
    for (const d of DELER) for (const s of d.steg) {
      if (s.type === 'oppgave') expect(kriseOppgave(s.id), s.id).toBeTruthy();
      if (s.type === 'les') { expect(PENSUM.find((p) => p.nr === s.seksjon), s.seksjon).toBeTruthy(); expect(GJENHENT[s.seksjon], s.seksjon).toBeTruthy(); }
      if (s.type === 'sensor') for (const i of s.ids) expect(sensorSpm(i), i).toBeTruthy();
    }
    expect(DELER[6].steg.some((s) => s.type === 'rapport')).toBe(true);
  });
  it('pensumfilen deles i 19 seksjoner, og fasit for minioppgaver er fjernet fra lesestoffet', () => {
    expect(PENSUM.map((p) => p.nr)).toEqual(Array.from({ length: 19 }, (_, i) => String(i + 1)));
    for (const p of PENSUM) { expect(p.tekst).not.toMatch(/\*\*Fasit:\*\*/); expect(p.tekst.length, p.nr).toBeGreaterThan(200); }
    expect(PENSUM.find((p) => p.nr === '2')!.prio).toBe('MÅ KUNNE');
    expect(PENSUM.find((p) => p.nr === '14')!.prio).toBe('BØR KUNNE');
    for (const nr of Object.keys(GJENHENT)) expect(PENSUM.find((p) => p.nr === nr), nr).toBeTruthy();
  });
  it('oppgavene har unike k-id-er, tre hint, fasit, og kan løses ærlig', () => {
    expect(new Set(KRISE_OPPGAVER.map((o) => o.id)).size).toBe(KRISE_OPPGAVER.length);
    for (const o of KRISE_OPPGAVER) {
      expect(o.id.startsWith('k-'), o.id).toBe(true);
      expect(o.hint.length, o.id).toBe(3);
      expect(o.fasit.length, o.id).toBeGreaterThan(40);
      expect(!!o.svar || !!o.utskrift || !!o.sjekk, o.id).toBe(true);
    }
  });
  it('alle tolv kjerneområder dekkes', () => {
    const dekket = new Set([...KRISE_OPPGAVER.map((o) => o.omr), ...DELER.flatMap((d) => d.steg.flatMap((s) => (s.type === 'sensor' ? s.ids.map((i) => sensorSpm(i)!.omr) : [])))]);
    for (const o of OMRADER) expect(dekket.has(o.id), o.id).toBe(true);
  });
  it('strukturkravene godtar løsningen og avviser startkoden', () => {
    for (const o of KRISE_OPPGAVER) for (const [re] of o.krav ?? []) {
      if (o.fasitKode) expect(new RegExp(re).test(o.fasitKode), `${o.id}: ${re}`).toBe(true);
    }
    for (const o of KRISE_OPPGAVER.filter((x) => x.kode && x.krav && (x.trinn === 'fullfor' || x.trinn === 'rett' || x.trinn === 'endre'))) {
      expect((o.krav ?? []).some(([re]) => !new RegExp(re).test(o.kode!)), `${o.id}: startkoden skal ikke bestå`).toBe(true);
    }
  });
  it('forventet utskrift sjekkes linje for linje', () => {
    expect(utskriftStemmer('Gjennomsnitt: 3.3333333333333335', 'Gjennomsnitt: 3.33')).toBe(true);
    expect(utskriftStemmer('29', '100')).toBe(false);
  });
});

describe('Kriseøkt – mestring 0–4', () => {
  it('selvstendig kun uten hint og uten fasit', () => {
    expect(losning(undefined)).toBe('ikke');
    expect(losning(f({ lost: true }))).toBe('selvstendig');
    expect(losning(f({ lost: true, hint: 1 }))).toBe('stottet');
    expect(losning(f({ lost: true, fasitSett: true }))).toBe('fasit');
    expect(losning(f({ fasitSett: true }))).toBe('fasit');
    expect(losning(f({ forsok: 2 }))).toBe('forsokt');
  });
  it('nivå 4 krever to selvstendige, minst én overføring', () => {
    const k = tomKrise();
    let om = omradeStatus(elementer({ 'k-del2-overfor': f({ lost: true }) }, k), k).find((o) => o.omr === 'lokke')!;
    expect(om.niva).toBe(3);
    om = omradeStatus(elementer({ 'k-del2-overfor': f({ lost: true }), 'k-lok-forutsi': f({ lost: true }) }, k), k).find((o) => o.omr === 'lokke')!;
    expect(om.niva).toBe(4);
    om = omradeStatus(elementer({ 'k-lok-forutsi': f({ lost: true, hint: 2 }) }, k), k).find((o) => o.omr === 'lokke')!;
    expect(om.niva).toBe(2);
  });
  it('rapporten skiller selvstendig, støttet og fasitbasert, og lover ikke bestått', () => {
    const k = tomKrise();
    k.sensor['s-test'] = { svar: 'normal grense ugyldig', oppf: 'fordi', stuck: true, selv: 2, tid: 1 };
    const r = lagRapport({ 'k-var-skriv': f({ lost: true, kjort: true }), 'k-if-skriv': f({ lost: true, hint: 2 }), 'k-lok-spor': f({ lost: true, fasitSett: true }) }, k);
    expect(r.selvstendig.map((e) => e.id)).toContain('k-var-skriv');
    expect(r.stottet.map((e) => e.id)).toEqual(expect.arrayContaining(['k-if-skriv', 's-test']));
    expect(r.fasit.map((e) => e.id)).toContain('k-lok-spor');
    expect(r.usikkerhet).toMatch(/garantere/);
    expect(r.prioriter.length).toBeGreaterThan(0);
  });
});

describe('Kriseøkt – nullstilling', () => {
  beforeEach(() => { _settData(tomData()); _settKrise(tomKrise()); });
  it('nullstiller bare kriseøkten og k-oppgavene', () => {
    lagreHelg('k-var-skriv', { lost: true, kode: 'x' });
    lagreHelg('2.1A', { lost: true, kode: 'min kodelab-kode' });
    lagreSensor('s-test', { svar: 'noe', selv: 2 });
    nullstillKrise();
    expect(hent().helg!['k-var-skriv'].lost).toBe(false);
    expect(hent().helg!['2.1A'].lost).toBe(true);
    expect(hent().helg!['2.1A'].kode).toBe('min kodelab-kode');
    expect(hentKrise().sensor).toEqual({});
  });
});
