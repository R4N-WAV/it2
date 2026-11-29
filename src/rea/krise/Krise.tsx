/*
 * KRISEØKT – 2 TIMER: startside, selve økten (sju deler, ett steg om gangen), lesestoff med aktiv gjenhenting,
 * muntlig sensor (ett spørsmål om gangen) og diagnostisk sluttrapport.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { Fremdrift } from '../../components';
import { SvarBoks } from '../felles';
import { Oppgave } from '../helg/Kodelab';
import { Md } from '../Tekst';
import type { AppData } from '../typer';
import { useData } from '../store';
import { delStatus, elementTittel, lagRapport, losning, NIVA_NAVN, omradeStatus, elementer, sensorLosning, type Element, type Losning } from './mestring';
import { kriseOppgave } from './oppgaver';
import {
  DELER, GJENHENT, KILDER, KOMPETANSEMAL_OVERSIKT, PENSUM, SVAR_REKKEFOLGE, SVARRAMME_KRISE, seksjon, sensorSpm, type Del, type Steg,
} from './plan';
import {
  avsluttKrise, gaTilSteg, lagreGjenhent, lagreSensor, nullstillKrise, settDelFerdig, startKrise, useKrise, type KriseData,
} from './store';
import './krise.css';

type Apne = (tittel: string, lag: (lukk: () => void) => ReactNode) => void;

const fmtMin = (ms: number) => { const s = Math.max(0, Math.floor(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const klokke = (t: number) => new Date(t).toLocaleTimeString('nb-NO', { hour: '2-digit', minute: '2-digit' });
function useNaa(ms = 1000) {
  const [n, setN] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setN(Date.now()), ms); return () => clearInterval(t); }, [ms]);
  return n;
}
const STATUS_TEKST = { ikke: ['Ikke startet', ''], pagar: ['Pågår', 'midt'], ferdig: ['Gjennomført', 'ok'] } as const;
const LOS_TEKST: Record<Losning, [string, string]> = {
  ikke: ['Ikke prøvd', ''], forsokt: ['Forsøkt, ikke løst', 'nei'], fasit: ['Fasit sett', 'nei'], stottet: ['Med støtte', 'midt'], selvstendig: ['Selvstendig', 'ok'],
};

function stegNavn(s: Steg): string {
  if (s.type === 'les') return `Les og gjenhent: ${seksjon(s.seksjon)?.tittel ?? s.seksjon}`;
  if (s.type === 'tekst') return s.tittel;
  if (s.type === 'oppgave') return kriseOppgave(s.id)?.tittel ?? s.id;
  if (s.type === 'sensor') return s.tittel;
  return 'Diagnostisk rapport';
}
function stegFerdig(s: Steg, k: KriseData, d: AppData): boolean {
  if (s.type === 'les') return !!k.gjenhent[s.seksjon]?.vist;
  if (s.type === 'oppgave') { const l = losning(d.helg?.[s.id]); return l === 'selvstendig' || l === 'stottet' || l === 'fasit'; }
  if (s.type === 'sensor') return s.ids.every((i) => sensorLosning(k.sensor[i]) !== 'ikke' && k.sensor[i]?.selv !== null);
  return false;
}

/* ======================= STARTSIDE ======================= */
export function KriseSide({ d, apne }: { d: AppData; apne: Apne }) {
  const k = useKrise();
  const [fane, setFane] = useState<'okt' | 'laer' | 'mestring'>('okt');
  const startet = !!k.startet;
  const aktivDel = DELER[k.del] ?? DELER[0];
  const ferdigeDeler = DELER.filter((x) => delStatus(k, d.helg, x.id) === 'ferdig').length;

  const apneOkt = (del?: number, steg?: number) => {
    startKrise();
    const di = del ?? k.del; const si = steg ?? (del === undefined ? k.steg : 0);
    gaTilSteg(di, si, DELER[di].id);
    apne('KRISEØKT – 2 timer', (lukk) => <KriseOkt lukk={lukk} />);
  };
  const apneRapport = () => apne('Diagnostisk rapport', (lukk) => <div className="fokus-innhold bred"><Rapport /><button className="knapp" onClick={lukk}>Tilbake</button></div>);

  return (
    <div className="stack krise">
      <section className="helt" aria-labelledby="krise-tittel">
        <p className="etikett lys">Søndag 29. november · én intensiv økt · REA3050 mandag 30. november</p>
        <h1 id="krise-tittel">KRISEØKT – 2 TIMER</h1>
        <p className="helt-tekst">Målet er ikke å lese alt. Målet er å <b>bruke</b> programmering selv – skrive, lese, feilsøke og teste kode – og <b>forklare</b> det muntlig.</p>
        <div className="helt-fremdrift"><Fremdrift verdi={ferdigeDeler / DELER.length} /><span>{ferdigeDeler} av 7 deler gjennomført</span></div>
        <div className="neste">
          <div className="neste-info"><div>
            <p className="etikett lys">{startet ? `Fortsett der du slapp · startet kl. ${klokke(k.startet!)}` : 'Planlagt 17:30–19:30 · starter du senere, regnes tiden fra du trykker Start'}</p>
            <p className="neste-tittel">{startet ? `Del ${aktivDel.nr}: ${aktivDel.tittel}` : 'Del 1: Rask diagnose og arbeidsmåte'}</p>
          </div></div>
          <button className="knapp stor lys-knapp" onClick={() => apneOkt()}>{startet ? 'Fortsett der jeg slapp' : 'Start økten'}</button>
        </div>
      </section>

      <div className="rad faner" role="tablist">
        {([['okt', 'Økten (7 deler)'], ['laer', 'Lær (oppslag)'], ['mestring', 'Mestring og rapport']] as const).map(([id, n]) => (
          <button key={id} role="tab" aria-selected={fane === id} className={`knapp ${fane === id ? '' : 'sek'}`} onClick={() => setFane(id)}>{n}</button>
        ))}
      </div>

      {fane === 'okt' && (
        <>
          <section className="flate">
            <h2 className="seksjon-tittel">Øktens sju deler</h2>
            <div className="krise-deler">
              {DELER.map((del, i) => {
                const st = delStatus(k, d.helg, del.id);
                return (
                  <div key={del.id} className={`krise-del ${i === k.del && startet ? 'aktiv' : ''}`}>
                    <div className="krise-del-tid"><b>{del.fra}–{del.til}</b><span className="liten dempet">{del.min} min</span></div>
                    <div className="krise-del-tekst"><b>{del.nr}. {del.tittel}</b><span className="liten">Du skal kunne vise: {del.leveranse}</span></div>
                    <div className="krise-del-handling"><span className={`chip ${STATUS_TEKST[st][1]}`}>{STATUS_TEKST[st][0]}</span>
                      <button className="knapp sek liten-knapp" onClick={() => apneOkt(i, 0)}>Åpne</button></div>
                  </div>
                );
              })}
            </div>
            <p className="liten dempet">Timeren veileder, den avbryter ingenting. Henger du etter: kutt lesing før du kutter koding – behold minst 40–45 min aktiv programmering og 15 min muntlig forklaring.</p>
          </section>
          <SvarrammeBoks />
          <details className="flate">
            <summary><b>Kilder, eksamensforbehold og de 11 kompetansemålene</b></summary>
            <p>REA3050 er <b>muntlig-praktisk, lokalt utarbeidet og lokalt sensurert</b>. Det finnes ikke ett nasjonalt standardspørsmål eller ett bestemt programmeringsspråk. Oslo kommune oppgir at muntlig-praktisk eksamen kan vare inntil 45 minutter, og at oppgave/tema organiseres lokalt. Forberedelsestid, hjelpemidler og struktur må du sjekke i <b>dine egne eksamenspapirer</b> – de gjelder foran appen.</p>
            <ul className="liste">{KILDER.map(([n, u]) => <li key={u}><a href={u} target="_blank" rel="noreferrer">{n}</a></li>)}</ul>
            <p className="liten dempet">Oppgavene er egenlagde treningsoppgaver, ikke ekte eksamensoppgaver. Java er treningsspråk, ikke et eksamenskrav.</p>
            <Md tekst={KOMPETANSEMAL_OVERSIKT} />
          </details>
          <div className="rad">
            <button className="knapp sek liten-knapp" onClick={() => { if (confirm('Nullstille KRISEØKTEN? Øktstatus, svar og kriseoppgavene slettes. Resten av appen (Kodelab, muntlig, simulator, feillogg) beholdes.')) nullstillKrise(); }}>Nullstill kriseøkten</button>
          </div>
        </>
      )}

      {fane === 'laer' && (
        <section className="stack">
          <p className="flate fremhevet">Oppslagsverk fra fagfilen. Les én seksjon, trykk «Skjul og hent fram», og svar fra hukommelsen. I økten kommer de viktigste seksjonene automatisk på riktig sted.</p>
          {(['MÅ KUNNE', 'BØR KUNNE'] as const).map((p) => (
            <section key={p} className="flate">
              <h2 className="seksjon-tittel">{p}</h2>
              {PENSUM.filter((s) => s.prio === p).map((s) => (
                <button key={s.nr} className="valgknapp flate" onClick={() => apne(`${s.nr}. ${s.tittel}`, (l) => <div className="fokus-innhold"><LesSteg nr={s.nr} /><button className="knapp" onClick={l}>Tilbake</button></div>)}>
                  <b>{s.nr}. {s.tittel}</b>
                  <span className="liten dempet">{k.gjenhent[s.nr]?.vist ? 'Gjenhentet ✓' : 'Ikke gjenhentet'}</span>
                </button>
              ))}
            </section>
          ))}
          <section className="flate"><h2 className="seksjon-tittel">KJENNE IGJEN</h2><p>Mer omfattende systemutviklingsmetoder, avanserte databasekonsepter, API-er, større arkitekturer og detaljerte rammeverk. Forstå hovedideen, ikke prøv å lære alle detaljer nå.</p></section>
        </section>
      )}

      {fane === 'mestring' && (
        <section className="stack">
          <MestringTabell />
          <button className="knapp stor" onClick={apneRapport}>Vis diagnostisk rapport</button>
        </section>
      )}
    </div>
  );
}

function SvarrammeBoks() {
  return (
    <details className="flate">
      <summary><b>Muntlig svarramme – når du stopper opp</b> (hjelp, ikke manus)</summary>
      <p className="svarramme">{SVARRAMME_KRISE}</p>
      <ol className="liste">{SVAR_REKKEFOLGE.map((s) => <li key={s}>{s}</li>)}</ol>
      <p className="liten">Ikke lat som du kan noe du ikke kan. Er du usikker på syntaks: si hva du vil at programmet skal gjøre, skriv pseudokode, og prøv deretter å oversette til riktig syntaks.</p>
    </details>
  );
}

/* ======================= SELVE ØKTEN ======================= */
export function KriseOkt({ lukk }: { lukk: () => void }) {
  const k = useKrise();
  const d = useData();
  const naa = useNaa();
  const del: Del = DELER[k.del] ?? DELER[0];
  const steg = del.steg[Math.min(k.steg, del.steg.length - 1)];
  const brukt = k.delStart[del.id] ? naa - k.delStart[del.id] : 0;
  const over = brukt > del.min * 60_000;
  const totalt = k.startet ? naa - k.startet : 0;
  const planSlutt = k.startet ? k.startet + DELER.slice(0, k.del + 1).reduce((s, x) => s + x.min, 0) * 60_000 : 0;

  const gaTil = (di: number, si: number) => { gaTilSteg(di, si, DELER[di].id); window.scrollTo(0, 0); };
  const neste = () => {
    if (k.steg < del.steg.length - 1) return gaTil(k.del, k.steg + 1);
    settDelFerdig(del.id);
    if (k.del < DELER.length - 1) return gaTil(k.del + 1, 0);
    avsluttKrise();
  };
  const forrige = () => {
    if (k.steg > 0) return gaTil(k.del, k.steg - 1);
    if (k.del > 0) gaTil(k.del - 1, DELER[k.del - 1].steg.length - 1);
  };
  const sisteSteg = k.steg >= del.steg.length - 1;

  return (
    <div className="fokus-innhold bred krise-okt">
      <div className={`krise-mini ${over ? 'over' : ''}`} aria-hidden="true"><span>Del {del.nr}/7 · {del.tittel} · steg {k.steg + 1}/{del.steg.length}</span><span>⏱ {fmtMin(brukt)} / {del.min}:00</span></div>
      <header className="flate krise-status" aria-live="polite">
        <div className="rad mellom">
          <span className="etikett">Del {del.nr} av 7 · plan {del.fra}–{del.til} · {del.min} min satt av</span>
          <span className={`chip ${over ? 'midt' : ''}`} title="Tid brukt i denne delen">⏱ {fmtMin(brukt)} / {del.min}:00</span>
        </div>
        <h2 className="krise-del-tittel">{del.tittel}</h2>
        <p className="liten"><b>Du skal kunne vise:</b> {del.leveranse}</p>
        <div className="krise-prikker" aria-label="Steg i denne delen">
          {del.steg.map((s, i) => (
            <button key={i} className={`krise-prikk ${i === k.steg ? 'aktiv' : ''} ${stegFerdig(s, k, d) ? 'ferdig' : ''}`} onClick={() => gaTil(k.del, i)} title={stegNavn(s)} aria-label={`Steg ${i + 1}: ${stegNavn(s)}`}>{i + 1}</button>
          ))}
        </div>
        <p className="liten dempet">Steg {k.steg + 1} av {del.steg.length}: {stegNavn(steg)} · totalt {fmtMin(totalt)} brukt{planSlutt ? ` · denne delen bør være ferdig ca. kl. ${klokke(planSlutt)}` : ''}</p>
        {over && <p className="liten advar-tekst">Du har brukt mer tid enn planlagt på denne delen. Fullfør oppgaven du holder på med, og vurder å gå videre – det er viktigere å rekke koding og muntlig enn å bli ferdig med alt her.</p>}
      </header>

      <StegVisning key={`${k.del}-${k.steg}`} steg={steg} />

      <div className="rad mellom krise-nav">
        <button className="knapp sek" disabled={k.del === 0 && k.steg === 0} onClick={forrige}>← Forrige</button>
        {k.del === DELER.length - 1 && sisteSteg
          ? <button className="knapp" onClick={() => { settDelFerdig(del.id); avsluttKrise(); lukk(); }}>Avslutt økten</button>
          : <button className="knapp" onClick={neste}>{sisteSteg ? `Fullfør del ${del.nr} → del ${del.nr + 1}` : 'Neste steg →'}</button>}
      </div>
      <details className="flate"><summary className="liten">Hopp til en annen del</summary>
        <div className="stack">{DELER.map((x, i) => <button key={x.id} className="lenkeknapp venstre" onClick={() => gaTil(i, 0)}>{x.nr}. {x.tittel} ({x.fra}–{x.til})</button>)}</div>
      </details>
    </div>
  );
}

function StegVisning({ steg }: { steg: Steg }) {
  if (steg.type === 'les') return <LesSteg nr={steg.seksjon} />;
  if (steg.type === 'tekst') return <section className="flate"><h2>{steg.tittel}</h2><Md tekst={steg.tekst} /></section>;
  if (steg.type === 'oppgave') {
    const o = kriseOppgave(steg.id);
    return o ? <Oppgave o={o} /> : <p>Fant ikke oppgaven.</p>;
  }
  if (steg.type === 'sensor') return <SensorSteg ids={steg.ids} ekspress={steg.ekspress} tittel={steg.tittel} />;
  return <Rapport />;
}

/* ---------- Les og gjenhent ---------- */
export function LesSteg({ nr }: { nr: string }) {
  const s = seksjon(nr);
  const k = useKrise();
  const g = k.gjenhent[nr];
  const q = GJENHENT[nr];
  const [skjult, setSkjult] = useState(!!g?.tekst && !g?.vist);
  const [tekst, setTekst] = useState(g?.tekst ?? '');
  if (!s) return <p>Fant ikke seksjonen.</p>;
  return (
    <section className="stack">
      <div className="flate">
        <div className="rad mellom"><span className="etikett">Pensum §{s.nr} · {s.prio}</span>{g?.vist && <span className="chip ok">Gjenhentet</span>}</div>
        <h2>{s.tittel}</h2>
        {skjult ? <p className="dempet">Teksten er skjult. Svar fra hukommelsen under – du lærer mer av å hente fram enn av å lese en gang til.</p> : <Md tekst={s.tekst} />}
        {skjult ? <button className="lenkeknapp venstre" onClick={() => setSkjult(false)}>Vis teksten igjen</button> : q && !g?.vist && <button className="knapp" onClick={() => setSkjult(true)}>Jeg har lest – skjul teksten og hent fram fra hukommelsen</button>}
      </div>
      {q && (skjult || g?.vist) && (
        <div className="flate stack">
          <b>Kontrollspørsmål: {q.sporsmal}</b>
          <SvarBoks verdi={tekst} settVerdi={setTekst} rader={4} plassholder="Svar med egne ord – gjerne høyt først." />
          {!g?.vist ? (
            <button className="knapp" disabled={tekst.trim().length < 15} onClick={() => lagreGjenhent(nr, { tekst, vist: true })}>Sammenlign med modellsvar</button>
          ) : (
            <>
              {tekst !== g.tekst && <button className="knapp sek liten-knapp" onClick={() => lagreGjenhent(nr, { tekst })}>Lagre endret svar</button>}
              <div className="flate losning"><b>Modellsvar</b><Md tekst={q.fasit} /><p className="liten">Mangler noe i svaret ditt? Si det manglende høyt én gang nå.</p></div>
            </>
          )}
          {!g?.vist && tekst.trim().length < 15 && <span className="liten dempet">Skriv minst én hel setning før modellsvaret vises.</span>}
        </div>
      )}
    </section>
  );
}

/* ---------- Muntlig sensor: ett spørsmål om gangen ---------- */
function SensorSteg({ ids, ekspress, tittel }: { ids: string[]; ekspress?: boolean; tittel: string }) {
  const k = useKrise();
  const forste = ids.findIndex((i) => k.sensor[i]?.selv === undefined || k.sensor[i]?.selv === null);
  const [n, setN] = useState(forste === -1 ? 0 : forste);
  const id = ids[n];
  const spm = sensorSpm(id)!;
  const lagret = k.sensor[id];
  const [svar, setSvar] = useState(lagret?.svar ?? '');
  const [oppf, setOppf] = useState(lagret?.oppf ?? '');
  const [fase, setFase] = useState<'svar' | 'oppf' | 'vurder'>(lagret?.selv != null ? 'vurder' : lagret?.oppf ? 'vurder' : lagret?.svar ? (ekspress ? 'vurder' : 'oppf') : 'svar');
  const [hjelp, setHjelp] = useState(!!lagret?.stuck);
  const besvart = ids.filter((i) => k.sensor[i]?.selv != null).length;

  const bytt = (ny: number) => {
    const l = k.sensor[ids[ny]];
    setN(ny); setSvar(l?.svar ?? ''); setOppf(l?.oppf ?? ''); setHjelp(!!l?.stuck);
    setFase(l?.selv != null || l?.oppf ? 'vurder' : l?.svar ? (ekspress ? 'vurder' : 'oppf') : 'svar');
    window.scrollTo(0, 0);
  };
  const s = spm.seksjon ? seksjon(spm.seksjon) : undefined;

  return (
    <section className="flate stack sensor">
      <div className="rad mellom"><h2>{tittel}</h2><span className="liten">Spørsmål {n + 1} av {ids.length} · {besvart} vurdert</span></div>
      {!ekspress && <p className="liten dempet">Svar høyt som til en sensor (bruk snakketimeren), og skriv deretter stikkord. Modellsvaret vises først når du har svart på både spørsmålet og oppfølgingen.</p>}
      <p className="sensor-spm"><b>Sensor:</b> {spm.sporsmal}</p>
      <SvarBoks verdi={svar} settVerdi={setSvar} rader={4} plassholder="Ditt svar …" />
      {fase === 'svar' && (
        <div className="rad">
          <button className="knapp" disabled={svar.trim().length < 15} onClick={() => { lagreSensor(id, { svar }); setFase(ekspress ? 'vurder' : 'oppf'); }}>Jeg har svart</button>
          {!hjelp && <button className="knapp sek" onClick={() => { setHjelp(true); lagreSensor(id, { stuck: true }); }}>Jeg står fast – gi meg en start</button>}
        </div>
      )}
      {hjelp && fase === 'svar' && (
        <div className="md-boks husk">
          <p><b>Lite hjelpespørsmål:</b> {spm.hjelp}</p>
          <p className="liten"><b>Startsetning:</b> {SVARRAMME_KRISE}</p>
          <p className="liten">Skriv det du faktisk vet – også halve svar. Det viser hvordan du tenker.</p>
        </div>
      )}
      {fase === 'svar' && svar.trim().length < 15 && <span className="liten dempet">Skriv minst én hel setning før du går videre.</span>}

      {(fase === 'oppf' || (fase === 'vurder' && !ekspress)) && (
        <div className="stack">
          <p className="sensor-spm"><b>Sensor følger opp:</b> {spm.oppfolging}</p>
          <SvarBoks verdi={oppf} settVerdi={setOppf} rader={3} plassholder="Svar på oppfølgingen …" />
          {fase === 'oppf' && <button className="knapp" disabled={oppf.trim().length < 10} onClick={() => { lagreSensor(id, { svar, oppf }); setFase('vurder'); }}>Vis modellsvar og vurder meg selv</button>}
        </div>
      )}

      {fase === 'vurder' && (
        <div className="stack">
          <div className="flate losning"><b>Eksempel på et godt svar</b> <span className="liten dempet">(ikke manus – forstå hvorfor det er faglig godt)</span><p>{spm.modell}</p>
            {s && <details><summary className="liten">Les mer: §{s.nr} {s.tittel}</summary><Md tekst={s.tekst} /></details>}</div>
          <p className="liten"><b>Vurder svaret ditt:</b> riktig hovedidé? fagbegreper? konkret eksempel? test/begrensning/alternativ?</p>
          <div className="rad">
            {([[0, 'Rødt – mangler mye'], [1, 'Gult – delvis'], [2, 'Grønt – godt svar']] as const).map(([v, t]) => (
              <button key={v} className={`knapp ${lagret?.selv === v ? '' : 'sek'} liten-knapp`} onClick={() => { lagreSensor(id, { svar, oppf, selv: v }); if (n < ids.length - 1) bytt(n + 1); }}>{t}</button>
            ))}
          </div>
          {lagret?.stuck && <p className="liten dempet">Du brukte startsetningen – svaret registreres høyst som «med støtte».</p>}
        </div>
      )}
      <div className="rad mellom">
        <button className="lenkeknapp" disabled={n === 0} onClick={() => bytt(n - 1)}>← Forrige spørsmål</button>
        {n < ids.length - 1 && <button className="lenkeknapp" onClick={() => bytt(n + 1)}>Neste spørsmål →</button>}
      </div>
    </section>
  );
}

/* ---------- Mestring og rapport ---------- */
function MestringTabell() {
  const k = useKrise();
  const d = useData();
  const om = omradeStatus(elementer(d.helg, k), k);
  return (
    <section className="flate">
      <h2 className="seksjon-tittel">Mestring per kjerneområde (0–4)</h2>
      <p className="liten dempet">0 Ikke prøvd · 1 Gjenkjenner · 2 Med støtte · 3 Selvstendig (uten hint og uten fasit) · 4 Overfører (selvstendig også på overførings-/endringsoppgave). Ingen prosentscore – bare det du faktisk har gjort.</p>
      <table className="tabell">
        <tbody>{om.map((o) => (
          <tr key={o.omr}>
            <td>{o.navn}<br /><span className="liten dempet">{o.prio}</span></td>
            <td className="tall"><span className={`chip ${o.niva >= 3 ? 'ok' : o.niva === 2 ? 'midt' : o.niva === 1 ? 'nei' : ''}`}>{o.niva} · {NIVA_NAVN[o.niva]}</span></td>
          </tr>
        ))}</tbody>
      </table>
    </section>
  );
}

function ElementListe({ el, tom }: { el: Element[]; tom: string }) {
  if (!el.length) return <p className="liten dempet">{tom}</p>;
  return <ul className="liste">{el.map((e) => <li key={e.id}><span className={`chip ${LOS_TEKST[e.los][1]}`}>{LOS_TEKST[e.los][0]}</span> {elementTittel(e)}</li>)}</ul>;
}

export function Rapport() {
  const k = useKrise();
  const d = useData();
  const r = lagRapport(d.helg, k);
  return (
    <section className="stack">
      <div className="flate">
        <h2>Diagnostisk rapport</h2>
        <p className="liten dempet">Bygger bare på det du har gjort i økten. «Selvstendig» krever løst uten hint og uten fasit.</p>
      </div>
      <div className="flate"><h3>Dette klarte du selv ({r.selvstendig.length})</h3><ElementListe el={r.selvstendig} tom="Ingenting registrert som selvstendig ennå." />
        {r.ikkeKjort.length > 0 && <p className="liten">Merk: {r.ikkeKjort.length} av kodeoppgavene er ikke kjørt – kjør dem hvis du kan.</p>}</div>
      <div className="flate"><h3>Gikk med støtte (hint eller startsetning) ({r.stottet.length})</h3><ElementListe el={r.stottet} tom="Ingen." /></div>
      <div className="flate"><h3>Fasitbasert – ikke mestret ennå ({r.fasit.length})</h3><ElementListe el={r.fasit} tom="Ingen – bra." />
        {r.forsokt.length > 0 && <><h3>Forsøkt, men ikke fullført ({r.forsokt.length})</h3><ElementListe el={r.forsokt} tom="" /></>}</div>
      <div className="flate fremhevet"><h3>Viktigst å repetere før eksamen</h3>
        {r.prioriter.length ? <ol className="liste">{r.prioriter.map((o) => <li key={o.omr}><b>{o.navn}</b> – nå nivå {o.niva} ({NIVA_NAVN[o.niva]}). Gjør én ny oppgave i området uten hint, og forklar den høyt.</li>)}</ol>
          : <p>Alle områder er på nivå 3 eller høyere. Repeter lagersystemet muntlig én gang til fra blankt ark.</p>}</div>
      <div className="flate"><h3>Ikke rukket</h3>
        {r.ikkeRukket.length ? <ul className="liste">{r.ikkeRukket.map((x) => <li key={x.del}>{x.tittel}</li>)}</ul> : <p className="liten">Du var innom alle sju delene.</p>}
        {r.omrader.filter((o) => o.niva === 0).length > 0 && <p className="liten">Områder uten noen demonstrasjon: {r.omrader.filter((o) => o.niva === 0).map((o) => o.navn).join(', ')}.</p>}</div>
      <div className="flate"><h3>Ærlig vurdering av usikkerhet</h3><p>{r.usikkerhet}</p></div>
      <MestringTabell />
    </section>
  );
}
