/*
 * LES OG ØV – lesekapitler, ordliste, flashcards, Husk og forklar og en kort eksamensrunde.
 * Alt innhold er lokalt (bygget inn), og fremdriften lagres i localStorage (se store.ts).
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Fremdrift } from '../../components';
import { Inline, Md } from '../Tekst';
import {
  BEGREPER, DEL_NAVN, FORKLAR, KAPITLER, KORT, KORT_RUTE, LESEREKKEFOLGE, LOYPE_BEGREPER, START_HER, begrep, eksamenSpm,
  kapittelLO, kort as hentKort, kortPrio, sjekkNokkelord, trekkEksamen,
} from './innhold';
import { kortStatus, oppsummer, provIgjen } from './okt';
import {
  avsluttEksamen, avsluttOkt, gaEksamen, lagreBegrep, lagreEksamenSvar, lagreForklar, lagreScroll, lagreSjekk, markerLestKap,
  hentLesOv, settLoypeSteg, settSisteKapittel, startEksamen, startLoype, startOkt, useLesOv, vurderKort, type LesOvData, type TekstSvar,
} from './store';
import {
  EKSAMEN_NAVN, FORKLAR_NAVN, KATEGORI_NAVN, KORTTYPE_NAVN, PRIO_NAVN, RUBRIKK_NAVN, STATUS_NAVN, VURD_NAVN,
  type Kapittel, type Kategori, type Kort, type Prio, type Rubrikk, type Vurd,
} from './typer';
import { FILTER_NAVN, telleStatus, velgKort, type Filter } from './utvalg';
import './lesov.css';

/* ---------- Navigasjon innen Les og øv (hash: #lesov/<del>) ---------- */
const ga = (p?: string) => {
  const h = p ? `lesov/${p}` : 'lesov';
  if (location.hash.slice(1) !== h) location.hash = h;
  window.scrollTo(0, 0);
};

const FANER: [string, string][] = [['start', 'Start'], ['les', 'Les pensum'], ['begreper', 'Fagbegreper'], ['kort', 'Flashcards'], ['forklar', 'Husk og forklar'], ['eksamen', 'Eksamensrunde']];

export function LesOgOvSide({ param }: { param?: string }) {
  const d = useLesOv();
  const kap = kapittelLO(param);
  const fane = kap ? 'les' : param === 'topp' ? 'begreper' : FANER.some(([f]) => f === param) ? param : 'start';
  return (
    <div className="stack lesov">
      <nav className="lo-faner" aria-label="Les og øv">
        {FANER.map(([f, navn]) => (
          <button key={f} className={`lo-fane ${fane === f ? 'aktiv' : ''}`} aria-current={fane === f ? 'page' : undefined} onClick={() => ga(f === 'start' ? undefined : f)}>{navn}</button>
        ))}
      </nav>
      {kap ? <KapittelVisning key={kap.id} k={kap} d={d} />
        : param === 'les' ? <KapittelListe d={d} />
        : param === 'begreper' || param === 'topp' ? <Ordliste d={d} bareTopp={param === 'topp'} />
        : param === 'kort' ? <Flashcards d={d} />
        : param === 'forklar' ? <HuskOgForklar d={d} />
        : param === 'eksamen' ? <Eksamensrunde d={d} />
        : param === 'bredde' ? <Bredde d={d} />
        : param === 'siste' ? <SisteRepetisjon d={d} />
        : <Oversikt d={d} />}
    </div>
  );
}

const PrioChip = ({ p }: { p: Prio }) => <span className={`lo-prio lo-prio-${p === 'MÅ' ? 'maa' : p === 'BØR' ? 'bor' : 'kj'}`}>{PRIO_NAVN[p]}</span>;
const sjekkNokkel = (kapId: string, i: number) => `${kapId}#${i}`;
function sjekkStatus(d: LesOvData, k: Kapittel) {
  const svar = k.sjekk.map((_, i) => d.sjekk[sjekkNokkel(k.id, i)]);
  return { besvart: svar.filter((s) => s?.vist).length, god: svar.filter((s) => s?.selv === 'god').length, antall: k.sjekk.length };
}

/* ======================= OVERSIKT + LÆRINGSLØYPE ======================= */
interface LoypeSteg { id: string; nr: number; tittel: string; min: number; tekst: string; apne: (d: LesOvData) => void; fremdrift: (d: LesOvData) => number }
const LES1 = START_HER.filter((id) => id.startsWith('p-'));
const LES2 = ['o-klasse', 'o-attributt', 'o-konstruktor', 'o-innkapsling', 'o-arv', 'k-testing', 'k-feilsok'];
const BREDDE = ['d-formater', 'd-database', 's-personvern', 's-cia', 's-autent', 's-krypt', 's-etikk', 's-uu'];
const andelLest = (d: LesOvData, ids: string[]) => ids.filter((id) => d.lest[id]).length / ids.length;
function forsteUleste(d: LesOvData, ids: string[]) { return ids.find((id) => !d.lest[id]) ?? ids[0]; }

const LOYPE: LoypeSteg[] = [
  { id: 'les1', nr: 1, tittel: 'Les smart – programmeringsgrunnlaget', min: 20, tekst: 'Variabler, betingelser, løkker, lister, funksjoner og kodeforståelse. Svar på kontrollspørsmålene i hvert kapittel.',
    apne: (d) => ga(forsteUleste(d, LES1)), fremdrift: (d) => andelLest(d, LES1) },
  { id: 'begreper', nr: 2, tittel: 'De viktigste fagbegrepene', min: 10, tekst: `${LOYPE_BEGREPER.length} kjernebegreper. Prøv å forklare hvert begrep før du ser definisjonen, og merk «kan» eller «usikker».`,
    apne: () => ga('topp'), fremdrift: (d) => Math.min(1, LOYPE_BEGREPER.filter((id) => d.begrep[id]).length / 20) },
  { id: 'kort', nr: 3, tittel: 'Flashcards – 10 til 25 kort', min: 15, tekst: 'Start-bunken: programmering, OOP, testing og feilsøking. Kort du ikke husker, kommer tilbake i samme økt.',
    apne: () => ga('kort'), fremdrift: (d) => Math.min(1, KORT.filter((k) => k.bunke1 && d.kort[k.id]).length / 15) },
  { id: 'les2', nr: 4, tittel: 'Les videre – OOP, testing og feilsøking', min: 15, tekst: 'Klasse og objekt, konstruktør, innkapsling, arv/komposisjon, testtilfeller og feiltyper.',
    apne: (d) => ga(forsteUleste(d, LES2)), fremdrift: (d) => andelLest(d, LES2) },
  { id: 'bredde', nr: 5, tittel: 'Bredde – data, sikkerhet, etikk og brukervennlighet', min: 10, tekst: 'Kort rute: definisjoner og kontrollspørsmål for de viktigste breddetemaene, med lenke til hele kapitlet.',
    apne: () => ga('bredde'), fremdrift: (d) => BREDDE.filter((id) => d.lest[id] || sjekkStatus(d, kapittelLO(id)!).besvart > 0).length / BREDDE.length },
  { id: 'siste', nr: 6, tittel: 'Siste repetisjon – vanskelige kort + 5 muntlige spørsmål', min: 10, tekst: 'Øv på kortene du har merket som vanskelige, og ta en eksamensrunde med fem spørsmål.',
    apne: () => ga('siste'), fremdrift: (d) => (d.eksamenHistorikk.length > 0 ? 1 : d.eksamen ? 0.5 : 0) },
];
const stegFerdig = (d: LesOvData, s: LoypeSteg) => d.loype.ferdig.includes(s.id) || s.fremdrift(d) >= 1;

function Oversikt({ d }: { d: LesOvData }) {
  const neste = LOYPE.find((s) => !stegFerdig(d, s)) ?? LOYPE[LOYPE.length - 1];
  const status = telleStatus(KORT, d.kort);
  const lest = Object.keys(d.lest).filter((id) => kapittelLO(id)).length;
  const begKan = Object.values(d.begrep).filter((v) => v === 'kan').length;
  const sist = kapittelLO(d.sisteKapittel);
  const startOktNa = () => { startLoype(); neste.apne(d); };
  return (
    <>
      <section className="helt" aria-labelledby="lo-tittel">
        <p className="etikett lys">IT2 · REA3050 · alt virker offline</p>
        <h1 id="lo-tittel">Les og øv</h1>
        <p className="helt-tekst">Les pensum, lær fagbegrepene og test hukommelsen med flashcards. Svaret skjules alltid til du har prøvd selv.</p>
        <div className="neste">
          <div className="neste-info"><div>
            <p className="etikett lys">{d.loype.startet ? 'Anbefalt neste steg' : 'Læringsøkt · 60–90 min · du kan hoppe fritt mellom delene'}</p>
            <p className="neste-tittel">{neste.nr}. {neste.tittel}</p>
          </div></div>
          <button className="knapp stor lys-knapp" onClick={startOktNa}>{d.loype.startet ? 'Fortsett læringsøkta' : 'Start læringsøkt'}</button>
        </div>
      </section>

      <section className="lo-tall" aria-label="Fremdrift">
        <div className="flate"><b className="tall">{lest}/{KAPITLER.length}</b><span className="liten dempet">kapitler lest</span></div>
        <div className="flate"><b className="tall">{status.mestret + status.husket}/{KORT.length}</b><span className="liten dempet">kort husket/mestret</span></div>
        <div className="flate"><b className="tall lo-rod">{status.vanskelig}</b><span className="liten dempet">vanskelige kort</span></div>
        <div className="flate"><b className="tall">{begKan}</b><span className="liten dempet">begreper du kan</span></div>
      </section>

      {sist && <button className="flate valgknapp" onClick={() => ga(sist.id)}><span className="etikett">Fortsett å lese</span><b>{sist.tittel}</b></button>}

      <section className="stack" aria-labelledby="loype-tittel">
        <h2 id="loype-tittel">Læringsløype</h2>
        <p className="dempet liten">Ingen nedtelling. Gjør stegene i rekkefølge eller hopp – fremdriften lagres uansett.</p>
        <ol className="lo-loype">
          {LOYPE.map((s) => {
            const ferdig = stegFerdig(d, s);
            const p = s.fremdrift(d);
            return (
              <li key={s.id} className={`lo-steg ${s.id === neste.id ? 'aktiv' : ''} ${ferdig ? 'ferdig' : ''}`}>
                <span className="lo-steg-nr" aria-hidden="true">{ferdig ? '✓' : s.nr}</span>
                <div className="lo-steg-tekst">
                  <b>{s.tittel}</b> <span className="chip">{s.min} min</span>
                  <span className="liten dempet">{s.tekst}</span>
                  <Fremdrift verdi={p} label={`${Math.round(p * 100)} %`} />
                </div>
                <div className="lo-steg-knapper">
                  <button className={`knapp ${s.id === neste.id ? '' : 'sek'}`} onClick={() => { startLoype(); s.apne(d); }}>Åpne</button>
                  <button className="lenkeknapp" onClick={() => settLoypeSteg(s.id, !d.loype.ferdig.includes(s.id))}>{d.loype.ferdig.includes(s.id) ? 'Angre ferdig' : 'Merk ferdig'}</button>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="lo-delvalg" aria-label="Delene i Les og øv">
        {[['les', 'Les pensum', `${KAPITLER.length} kapitler med forklaring, eksempler og kontrollspørsmål`], ['begreper', 'Fagbegreper', `${BEGREPER.length} begreper, søkbar ordliste med kategorier`],
          ['kort', 'Flashcards', `${KORT.length} kort – sju korttyper, repetisjon i samme økt`], ['forklar', 'Husk og forklar', `${FORKLAR.length} oppgaver: forklar, sammenlign, forklar kode, velg og begrunn`],
          ['eksamen', 'Eksamensrunde', '5 blandede spørsmål, ett om gangen, modellsvar etter forsøk']].map(([p, t, b]) => (
          <button key={p} className="flate valgknapp" onClick={() => ga(p)}><b>{t}</b><span className="liten dempet">{b}</span></button>
        ))}
      </section>
    </>
  );
}

/* ======================= LES PENSUM ======================= */
function KapittelListe({ d }: { d: LesOvData }) {
  const rad = (id: string, nr?: number) => {
    const k = kapittelLO(id)!;
    const s = sjekkStatus(d, k);
    return (
      <li key={id}>
        <button className={`lo-kaprad ${d.lest[id] ? 'lest' : ''}`} onClick={() => ga(id)}>
          {nr !== undefined && <span className="lo-kapnr">{nr}</span>}
          <span className="lo-kaptittel">{k.tittel}</span>
          <span className="lo-kapmeta"><PrioChip p={k.prio} />{s.besvart > 0 && <span className="chip">{s.besvart}/{s.antall} sjekk</span>}{d.lest[id] && <span className="chip ok">Lest</span>}</span>
        </button>
      </li>
    );
  };
  const nesteStart = START_HER.find((id) => !d.lest[id]);
  return (
    <>
      <div className="side-topp"><h1>Les pensum</h1><p className="dempet">Kapitlene er merket <PrioChip p="MÅ" /> <PrioChip p="BØR" /> <PrioChip p="KJENNE" />. Programmeringseksemplene er i Java (treningsspråket i appen); pseudokode er merket.</p></div>
      <section className="flate fremhevet stack">
        <div className="rad mellom"><h2>Start her – viktigst før eksamen</h2><span className="chip">{START_HER.filter((id) => d.lest[id]).length}/{START_HER.length} lest</span></div>
        <p className="liten dempet">Programmeringsgrunnlaget, kodeforståelse, testing og feilsøking og objektorientering – i den rekkefølgen.</p>
        {nesteStart && <button className="knapp" onClick={() => ga(nesteStart)}>Les neste: {kapittelLO(nesteStart)!.tittel}</button>}
        <ol className="lo-kapliste">{START_HER.map((id, i) => rad(id, i + 1))}</ol>
        <h3>Deretter: kort rute gjennom data, sikkerhet, etikk og brukervennlighet</h3>
        <ol className="lo-kapliste">{KORT_RUTE.map((id, i) => rad(id, START_HER.length + i + 1))}</ol>
      </section>
      {[1, 2, 3, 4, 5].map((del) => (
        <section key={del} className="stack">
          <h2>{DEL_NAVN[del]}</h2>
          <ul className="lo-kapliste">{KAPITLER.filter((k) => k.del === del).map((k) => rad(k.id))}</ul>
        </section>
      ))}
    </>
  );
}

function KapittelVisning({ k, d }: { k: Kapittel; d: LesOvData }) {
  // Bevar leseposisjonen: gjenopprett ved åpning, lagre ved scrolling.
  useEffect(() => {
    settSisteKapittel(k.id);
    const y = hentLesOv().scroll[k.id];
    if (y) setTimeout(() => window.scrollTo(0, y), 60);
    let t: ReturnType<typeof setTimeout> | undefined;
    const f = () => { clearTimeout(t); t = setTimeout(() => lagreScroll(k.id, window.scrollY), 250); };
    window.addEventListener('scroll', f, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener('scroll', f); };
  }, [k.id]);
  const i = LESEREKKEFOLGE.indexOf(k.id);
  const forrige = kapittelLO(LESEREKKEFOLGE[i - 1]);
  const neste = kapittelLO(LESEREKKEFOLGE[i + 1]);
  const begreper = BEGREPER.filter((b) => b.kapittel === k.id);
  const kortHer = KORT.filter((x) => x.kapittel === k.id);
  const lest = !!d.lest[k.id];
  return (
    <article className="stack lo-kapittel">
      <button className="lenkeknapp tilbake" onClick={() => ga('les')}>← Alle kapitler</button>
      <header className="stack lo-kaphode">
        <p className="etikett">{DEL_NAVN[k.del]}{!DEL_NAVN[k.del].endsWith(KATEGORI_NAVN[k.kategori]) && ` · ${KATEGORI_NAVN[k.kategori]}`}</p>
        <h1>{k.tittel}</h1>
        <div className="rad"><PrioChip p={k.prio} />{lest && <span className="chip ok">Lest</span>}</div>
      </header>

      <section className="lo-blokk"><h2>Hva handler dette om?</h2><Md tekst={k.hva} /></section>
      <section className="lo-blokk"><h2>Forklaring</h2><Md tekst={k.forklaring} /></section>
      <section className="lo-def" aria-label="Faglig definisjon"><span className="etikett">Faglig definisjon – si det slik på eksamen</span><p><Inline tekst={k.definisjon} /></p></section>
      <section className="lo-blokk"><h2>Eksempel</h2><Md tekst={k.eksempel} /></section>
      {k.kode && <section className="lo-blokk"><h2>Kode</h2><Md tekst={k.kode} /></section>}
      <section className="lo-blokk lo-feil"><h2>Vanlige misforståelser</h2><ul className="md-liste">{k.misforstaelser.map((m, j) => <li key={j}><Inline tekst={m} /></li>)}</ul></section>
      <section className="lo-blokk"><h2>Hva sensor kan spørre om</h2><ul className="md-liste">{k.sensor.map((m, j) => <li key={j}><Inline tekst={m} /></li>)}</ul></section>

      <section className="lo-blokk stack" aria-labelledby={`sjekk-${k.id}`}>
        <h2 id={`sjekk-${k.id}`}>Sjekk at du husker</h2>
        <p className="liten dempet">Svar først – skriftlig eller muntlig. Svaret vises etter at du har prøvd.</p>
        {k.sjekk.map((s, j) => <SjekkSpm key={j} nokkel={sjekkNokkel(k.id, j)} sporsmal={s.s} svar={s.svar} lagret={d.sjekk[sjekkNokkel(k.id, j)]} />)}
      </section>

      {begreper.length > 0 && (
        <section className="lo-blokk"><h2>Fagbegreper i kapitlet</h2>
          <ul className="lo-begrepchips">{begreper.map((b) => <li key={b.id}><button className="chip" onClick={() => { sessionStorage.setItem('lo-sok', b.navn); ga('begreper'); }}>{b.navn}</button></li>)}</ul>
        </section>
      )}
      <section className="lo-blokk"><h2>Koble videre</h2>
        <div className="rad">{k.kobling.map((id) => <button key={id} className="knapp sek" onClick={() => ga(id)}>{kapittelLO(id)!.tittel}</button>)}</div>
      </section>

      <div className="flate stack">
        <div className="rad">
          <button className={`knapp ${lest ? 'sek' : 'gronn'}`} onClick={() => markerLestKap(k.id, !lest)}>{lest ? 'Merk som ulest' : 'Merk kapitlet som lest'}</button>
          {kortHer.length > 0 && <button className="knapp sek" onClick={() => { startOkt(velgKort(KORT, `kap:${k.id}`, 10, d.kort, true), `Kort fra «${k.tittel}»`); ga('kort'); }}>Øv på {Math.min(10, kortHer.length)} flashcards fra kapitlet</button>}
        </div>
        <div className="rad mellom">
          {forrige ? <button className="lenkeknapp" onClick={() => ga(forrige.id)}>← {forrige.tittel}</button> : <span />}
          {neste && <button className="knapp" onClick={() => { if (!lest) markerLestKap(k.id, true); ga(neste.id); }}>Neste: {neste.tittel} →</button>}
        </div>
      </div>
    </article>
  );
}

function SjekkSpm({ nokkel, sporsmal, svar, lagret }: { nokkel: string; sporsmal: string; svar: string; lagret?: TekstSvar }) {
  const [tekst, setTekst] = useState(lagret?.tekst ?? '');
  const vist = !!lagret?.vist;
  return (
    <div className="lo-sjekk">
      <p className="lo-sjekk-spm"><Inline tekst={sporsmal} /></p>
      {!vist ? (
        <>
          <textarea className="input" rows={2} value={tekst} placeholder="Ditt svar (valgfritt – du kan også svare høyt)" onChange={(e) => setTekst(e.target.value)} aria-label={`Ditt svar: ${sporsmal}`} />
          <div className="rad">
            <button className="knapp sek" disabled={tekst.trim().length < 3} onClick={() => lagreSjekk(nokkel, { tekst, vist: true })}>Vis svar</button>
            <button className="lenkeknapp" onClick={() => lagreSjekk(nokkel, { tekst, vist: true })}>Jeg svarte muntlig – vis svar</button>
          </div>
        </>
      ) : (
        <>
          {lagret?.tekst && <p className="liten dempet">Ditt svar: {lagret.tekst}</p>}
          <div className="lo-svar"><Inline tekst={svar} /></div>
          <RubrikkValg verdi={lagret?.selv} sett={(r) => lagreSjekk(nokkel, { selv: r })} />
        </>
      )}
    </div>
  );
}

function RubrikkValg({ verdi, sett }: { verdi?: Rubrikk; sett: (r: Rubrikk) => void }) {
  return (
    <div className="rad lo-rubrikk" role="group" aria-label="Vurder ditt eget svar">
      <span className="liten dempet">Mitt svar var:</span>
      {(['mangler', 'delvis', 'god'] as Rubrikk[]).map((r) => (
        <button key={r} className={`knapp ${verdi === r ? (r === 'god' ? 'gronn' : r === 'delvis' ? 'gul' : 'rod') : 'sek'}`} aria-pressed={verdi === r} onClick={() => sett(r)}>{RUBRIKK_NAVN[r]}</button>
      ))}
    </div>
  );
}

/* ======================= BREDDE (læringsløype steg 5) ======================= */
function Bredde({ d }: { d: LesOvData }) {
  return (
    <>
      <button className="lenkeknapp tilbake" onClick={() => ga()}>← Læringsløype</button>
      <div className="side-topp"><h1>Bredde – kort rute</h1><p className="dempet">Les definisjonen, svar på ett kontrollspørsmål, og åpne hele kapitlet hvis du er usikker.</p></div>
      {BREDDE.map((id) => {
        const k = kapittelLO(id)!;
        const s = k.sjekk[0];
        return (
          <section key={id} className="flate stack">
            <div className="rad mellom"><h2>{k.tittel}</h2><PrioChip p={k.prio} /></div>
            <p><Inline tekst={k.definisjon} /></p>
            <SjekkSpm nokkel={sjekkNokkel(k.id, 0)} sporsmal={s.s} svar={s.svar} lagret={d.sjekk[sjekkNokkel(k.id, 0)]} />
            <div className="rad"><button className="knapp sek" onClick={() => ga(id)}>Les hele kapitlet</button>{d.lest[id] && <span className="chip ok">Lest</span>}</div>
          </section>
        );
      })}
    </>
  );
}

/* ======================= SISTE REPETISJON (steg 6) ======================= */
function SisteRepetisjon({ d }: { d: LesOvData }) {
  const vansk = KORT.filter((k) => kortStatus(d.kort[k.id]) === 'vanskelig').length;
  return (
    <>
      <button className="lenkeknapp tilbake" onClick={() => ga()}>← Læringsløype</button>
      <div className="side-topp"><h1>Siste repetisjon</h1><p className="dempet">Først de vanskelige kortene, så fem muntlige spørsmål i en eksamensrunde.</p></div>
      <section className="flate stack">
        <h2>1. Vanskelige kort</h2>
        <p>{vansk > 0 ? `Du har ${vansk} kort merket som vanskelige.` : 'Ingen kort er merket vanskelige ennå – da øver du på MÅ KUNNE-kort i stedet.'}</p>
        <button className="knapp" onClick={() => { startOkt(vansk > 0 ? velgKort(KORT, 'vanskelige', 25, d.kort, true) : velgKort(KORT, 'maa', 10, d.kort, true), vansk > 0 ? 'Siste repetisjon: vanskelige kort' : 'Siste repetisjon: MÅ KUNNE'); ga('kort'); }}>
          Start {vansk > 0 ? `${Math.min(vansk, 25)} vanskelige kort` : '10 MÅ KUNNE-kort'}
        </button>
      </section>
      <section className="flate stack">
        <h2>2. Fem muntlige spørsmål</h2>
        <p>Kode, OOP, testing, bredde og alternativ løsning – ett om gangen.</p>
        <button className="knapp" onClick={() => { if (!d.eksamen || d.eksamen.ferdig) startEksamen(trekkEksamen(Math.random, d.eksamen?.ids ?? [])); ga('eksamen'); }}>{d.eksamen && !d.eksamen.ferdig ? 'Fortsett eksamensrunden' : 'Start eksamensrunde'}</button>
      </section>
    </>
  );
}

/* ======================= FAGBEGREPER ======================= */
const normal = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[`*]/g, '');

function Ordliste({ d, bareTopp }: { d: LesOvData; bareTopp: boolean }) {
  const [sok, setSok] = useState(() => { const s = sessionStorage.getItem('lo-sok') ?? ''; sessionStorage.removeItem('lo-sok'); return s; });
  const [kat, setKat] = useState<Kategori | 'alle'>('alle');
  const [apen, setApen] = useState<string | null>(null);
  const liste = useMemo(() => {
    const q = normal(sok.trim());
    const base = bareTopp ? LOYPE_BEGREPER.map((id) => begrep(id)!) : BEGREPER;
    return base.filter((b) => (kat === 'alle' || b.kategori === kat)
      && (!q || normal(`${b.navn} ${b.en ?? ''} ${b.definisjon} ${b.enkelt}`).includes(q)));
  }, [sok, kat, bareTopp]);
  const kan = LOYPE_BEGREPER.filter((id) => d.begrep[id] === 'kan').length;
  return (
    <>
      <div className="side-topp">
        <h1>{bareTopp ? 'De viktigste fagbegrepene' : 'Fagbegreper'}</h1>
        <p className="dempet">{bareTopp ? `Steg 2 i læringsløypa. Prøv å forklare begrepet høyt før du åpner det. ${kan}/${LOYPE_BEGREPER.length} merket «kan».` : `${BEGREPER.length} begreper. Søk i både begrep og definisjon.`}</p>
      </div>
      {bareTopp && <button className="lenkeknapp tilbake" onClick={() => ga('begreper')}>Vis hele ordlisten →</button>}
      <div className="stack lo-filtre">
        <input className="input" type="search" value={sok} onChange={(e) => setSok(e.target.value)} placeholder="Søk, f.eks. «parameter» eller «enveis»" aria-label="Søk i fagbegreper" />
        <div className="rad" role="group" aria-label="Kategori">
          {(['alle', ...Object.keys(KATEGORI_NAVN)] as (Kategori | 'alle')[]).map((c) => (
            <button key={c} className={`chip lo-filterchip ${kat === c ? 'aksent' : ''}`} aria-pressed={kat === c} onClick={() => setKat(c)}>{c === 'alle' ? 'Alle' : KATEGORI_NAVN[c]}</button>
          ))}
        </div>
      </div>
      <p className="liten dempet" aria-live="polite">{liste.length} treff</p>
      <ul className="lo-begreper">
        {liste.map((b) => {
          const erApen = apen === b.id || (!bareTopp && liste.length === 1);
          const merke = d.begrep[b.id];
          return (
            <li key={b.id} className={`flate lo-begrep ${merke === 'kan' ? 'kan' : merke === 'usikker' ? 'usikker' : ''}`}>
              <button className="lo-begrep-hode" aria-expanded={erApen} onClick={() => setApen(erApen ? null : b.id)}>
                <span><b>{b.navn}</b>{b.en && <span className="dempet"> ({b.en})</span>}</span>
                <span className="rad"><span className="chip">{KATEGORI_NAVN[b.kategori]}</span>{merke && <span className={`chip ${merke === 'kan' ? 'ok' : 'midt'}`}>{merke === 'kan' ? 'Kan' : 'Usikker'}</span>}</span>
              </button>
              {!erApen && !bareTopp && <p className="liten"><Inline tekst={b.definisjon} /></p>}
              {!erApen && bareTopp && <p className="liten dempet">Forklar begrepet høyt – åpne for å sjekke.</p>}
              {erApen && (
                <div className="stack lo-begrep-kropp">
                  <p><b>Definisjon:</b> <Inline tekst={b.definisjon} /></p>
                  <p><b>Enklere sagt:</b> <Inline tekst={b.enkelt} /></p>
                  <p><b>Eksempel:</b> <Inline tekst={b.eksempel} /></p>
                  {b.ikkeForveksle && <p className="lo-ikke"><b>Ikke forveksle med:</b> <Inline tekst={b.ikkeForveksle} /></p>}
                  {b.sprakavhengig && <p className="liten dempet">Merk: skrivemåten er språkavhengig – eksempelet bruker Java.</p>}
                  <BegrepSpm key={b.id} sporsmal={b.sporsmal} svar={b.svar} />
                  <div className="rad">
                    <button className={`knapp ${merke === 'kan' ? 'gronn' : 'sek'}`} aria-pressed={merke === 'kan'} onClick={() => lagreBegrep(b.id, merke === 'kan' ? null : 'kan')}>Jeg kan forklare dette</button>
                    <button className={`knapp ${merke === 'usikker' ? 'gul' : 'sek'}`} aria-pressed={merke === 'usikker'} onClick={() => lagreBegrep(b.id, merke === 'usikker' ? null : 'usikker')}>Usikker</button>
                    {b.kapittel && <button className="lenkeknapp" onClick={() => ga(b.kapittel)}>Les kapitlet</button>}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

function BegrepSpm({ sporsmal, svar }: { sporsmal: string; svar: string }) {
  const [vis, setVis] = useState(false);
  return (
    <div className="lo-sjekk">
      <p className="lo-sjekk-spm"><b>Sjekk deg selv:</b> <Inline tekst={sporsmal} /></p>
      {vis ? <div className="lo-svar"><Inline tekst={svar} /></div> : <button className="knapp sek" onClick={() => setVis(true)}>Jeg har svart – vis svar</button>}
    </div>
  );
}

/* ======================= FLASHCARDS ======================= */
const TENKETID = 4; // sekunder før «Vis svar» kan trykkes uten at du har skrevet noe

function Flashcards({ d }: { d: LesOvData }) {
  const o = d.okt;
  if (o && o.fase !== 'ferdig') return <KortOkt key={`${o.id}-${o.logg.length}`} d={d} />; // ny key = nytt kort, blanke felt
  return <KortOppsett d={d} />;
}

function KortOppsett({ d }: { d: LesOvData }) {
  const [filter, setFilter] = useState<Filter>('anbefalt');
  const [bland, setBland] = useState(true);
  const vansk = KORT.filter((k) => kortStatus(d.kort[k.id]) === 'vanskelig').length;
  const start = (n: number, f: Filter = filter) => {
    const ids = velgKort(KORT, f, n, d.kort, bland);
    if (ids.length) startOkt(ids, `${FILTER_NAVN[f] ?? f} · ${n} kort`);
    window.scrollTo(0, 0);
  };
  const ferdig = d.okt?.fase === 'ferdig' ? d.okt : null;
  const s = ferdig ? oppsummer(ferdig) : null;
  const status = telleStatus(KORT, d.kort);
  const filtre: Filter[] = ['anbefalt', 'alle', 'maa', 'programmering', 'vanskelige'];
  return (
    <>
      <div className="side-topp"><h1>Flashcards</h1><p className="dempet">Tenk eller skriv svaret først. Vurder deg selv ærlig – kort du ikke husker, kommer tilbake i samme økt.</p></div>

      {ferdig && s && (
        <section className="flate fremhevet stack" aria-labelledby="oppsum">
          <h2 id="oppsum">Økten er ferdig: {ferdig.navn}</h2>
          <p>{s.vurdert} vurderinger av {s.unike} kort · <b>Husket ikke</b> {s.ikke} · <b>Vanskelig</b> {s.vanskelig} · <b>Husket</b> {s.husket} · <b>Lett</b> {s.lett}{s.egneOrd > 0 && ` · ${s.egneOrd} ganger svart med egne ord`}</p>
          {s.fortsattVanskelig.length > 0 ? (
            <>
              <p><b>Fortsatt vanskelige:</b></p>
              <ul className="md-liste">{s.fortsattVanskelig.map((id) => <li key={id}>{kortTittel(hentKort(id)!)}</li>)}</ul>
              <button className="knapp" onClick={() => { startOkt(s.fortsattVanskelig, 'Repetisjon: fortsatt vanskelige'); }}>Øv på disse {s.fortsattVanskelig.length} igjen nå</button>
            </>
          ) : <p className="melding">Alle kortene i økten endte som husket eller lett.</p>}
          <button className="lenkeknapp" onClick={avsluttOkt}>Lukk oppsummeringen</button>
        </section>
      )}

      <section className="flate stack">
        <h2>Ny økt</h2>
        <div className="rad" role="radiogroup" aria-label="Hvilke kort">
          {filtre.map((f) => (
            <button key={f} role="radio" aria-checked={filter === f} className={`chip lo-filterchip ${filter === f ? 'aksent' : ''}`} onClick={() => setFilter(f)}>
              {FILTER_NAVN[f]}{f === 'vanskelige' ? ` (${vansk})` : ''}
            </button>
          ))}
        </div>
        <label className="sjekk"><input type="checkbox" checked={bland} onChange={(e) => setBland(e.target.checked)} /> <span>Bland kort (vanskelige og nye kort velges uansett først)</span></label>
        <div className="rad">
          <button className="knapp stor" onClick={() => start(10)} disabled={filter === 'vanskelige' && vansk === 0}>Rask økt – 10 kort</button>
          <button className="knapp stor sek" onClick={() => start(25)} disabled={filter === 'vanskelige' && vansk === 0}>Lengre økt – 25 kort</button>
        </div>
        {filter === 'vanskelige' && vansk === 0 && <p className="liten dempet">Ingen kort er merket vanskelige ennå.</p>}
      </section>

      <section className="flate stack" aria-labelledby="kortstatus">
        <h2 id="kortstatus">Status for alle {KORT.length} kort</h2>
        <div className="lo-statusrad">
          {(['ny', 'vanskelig', 'husket', 'mestret'] as const).map((st) => <span key={st} className={`lo-status lo-st-${st}`}><b>{status[st]}</b> {STATUS_NAVN[st].toLowerCase()}</span>)}
        </div>
        <p className="liten dempet">«Mestret» krever «Lett», eller «Husket» to ganger på rad. Å åpne et kort teller ikke.</p>
        <table className="lo-tabell">
          <thead><tr><th>Kategori</th><th>Kort</th><th>Vanskelige</th><th>Husket/mestret</th><th></th></tr></thead>
          <tbody>
            {(Object.keys(KATEGORI_NAVN) as Kategori[]).map((kat) => {
              const ks = KORT.filter((k) => k.kategori === kat);
              const t = telleStatus(ks, d.kort);
              return (
                <tr key={kat}>
                  <td>{KATEGORI_NAVN[kat]}</td><td>{ks.length}</td><td>{t.vanskelig}</td><td>{t.husket + t.mestret}</td>
                  <td><button className="lenkeknapp" onClick={() => { startOkt(velgKort(KORT, `kat:${kat}`, 10, d.kort, bland), `${KATEGORI_NAVN[kat]} · 10 kort`); window.scrollTo(0, 0); }}>Øv 10</button></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </>
  );
}

const kortTittel = (k: Kort) => k.forside.split('\n')[0].replace(/[*`>]/g, '').slice(0, 90);

function KortOkt({ d }: { d: LesOvData }) {
  const o = d.okt!;
  const id = o.ko[0];
  const k = hentKort(id)!;
  const [vist, setVist] = useState(false);
  const [tekst, setTekst] = useState('');
  const [egneOrd, setEgneOrd] = useState(false);
  const [sek, setSek] = useState(0);
  const [visForrige, setVisForrige] = useState(false);
  const kortRef = useRef<HTMLDivElement>(null);

  useEffect(() => { kortRef.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => { if (vist) return; const t = setInterval(() => setSek((x) => x + 1), 1000); return () => clearInterval(t); }, [vist]);

  const kanVise = tekst.trim().length >= 3 || egneOrd || sek >= TENKETID;
  const vis = () => { if (kanVise) setVist(true); };
  const vurder = (v: Vurd) => { if (vist) vurderKort(v, egneOrd || tekst.trim().length >= 3, kortPrio); };
  const forrige = o.logg.length ? o.logg[o.logg.length - 1] : null;

  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'TEXTAREA' && !(e.key === 'Enter' && (e.ctrlKey || e.metaKey))) return;
      if ((tag === 'BUTTON' || tag === 'INPUT') && (e.key === 'Enter' || e.key === ' ')) return; // la knappen selv håndtere tasten
      if (!vist && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); vis(); return; }
      if (vist) {
        const v = ({ '1': 'ikke', '2': 'vanskelig', '3': 'husket', '4': 'lett' } as Record<string, Vurd>)[e.key];
        if (v) { e.preventDefault(); vurder(v); }
      }
      if (e.key === 'ArrowLeft' && forrige) setVisForrige(true);
      if (e.key === 'ArrowRight') setVisForrige(false);
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  });

  const status = kortStatus(d.kort[id]);
  const igjenSnart = provIgjen(o).length;
  const gjort = new Set(o.logg.filter((l) => l.fase === o.fase).map((l) => l.id)).size;
  return (
    <div className="stack lo-okt">
      <div className="rad mellom lo-okt-topp">
        <span className="liten"><b>{o.fase === 'avslutning' ? 'Avslutningsrunde (blandet: vanskelige + MÅ KUNNE)' : o.navn}</b> · {o.ko.length} igjen i bunken{igjenSnart > 0 && <> · <span className="lo-rod">{igjenSnart} i «Prøv igjen snart»</span></>}</span>
        <button className="lenkeknapp" onClick={() => { if (confirm('Avslutte økten? Vurderingene du har gjort, er lagret.')) avsluttOkt(); }}>Avslutt økt</button>
      </div>
      <Fremdrift verdi={o.fase === 'avslutning' ? 1 : gjort / Math.max(1, o.storrelse)} />

      {visForrige && forrige && (() => {
        const fk = hentKort(forrige.id)!;
        return (
          <aside className="flate lo-forrige" aria-label="Forrige kort">
            <div className="rad mellom"><span className="etikett">Forrige kort – du svarte «{VURD_NAVN[forrige.v]}»</span><button className="lenkeknapp" onClick={() => setVisForrige(false)}>Lukk (→)</button></div>
            <Md tekst={fk.forside} /><div className="lo-svar"><Md tekst={fk.svar} /></div>
          </aside>
        );
      })()}

      <div className="lo-kort" ref={kortRef} tabIndex={-1} aria-live="polite">
        <div className="rad">
          <span className="chip aksent">{KORTTYPE_NAVN[k.type]}</span>
          <span className="chip">{KATEGORI_NAVN[k.kategori]}</span>
          <PrioChip p={k.prio} />
          <span className={`chip lo-st-${status}`}>{STATUS_NAVN[status]}</span>
        </div>
        <div className="lo-forside"><Md tekst={k.forside} /></div>

        {!vist ? (
          <div className="stack">
            <textarea className="input" rows={3} value={tekst} onChange={(e) => setTekst(e.target.value)} placeholder="Skriv svaret ditt her (valgfritt) – eller si det høyt" aria-label="Ditt svar" />
            <div className="rad">
              <button className="knapp stor" onClick={vis} disabled={!kanVise}>{kanVise ? 'Vis svar' : `Tenk først … (${TENKETID - sek})`}</button>
              <button className={`knapp sek ${egneOrd ? 'lo-paa' : ''}`} aria-pressed={egneOrd} onClick={() => setEgneOrd(!egneOrd)}>{egneOrd ? '✓ ' : ''}Jeg svarte med egne ord</button>
            </div>
            <p className="tast-hint liten dempet">Enter/mellomrom = vis svar · Ctrl+Enter fra tekstfeltet · ← forrige kort</p>
          </div>
        ) : (
          <div className="stack lo-bakside">
            {tekst.trim() && <p className="liten dempet"><b>Ditt svar:</b> {tekst}</p>}
            <div className="lo-svar"><span className="etikett">Svar</span><Md tekst={k.svar} /></div>
            {k.enkelt && <p><b>Enklere sagt:</b> <Inline tekst={k.enkelt} /></p>}
            {k.eksempel && <div><b>Eksempel:</b><Md tekst={k.eksempel} /></div>}
            {k.kapittel && <button className="lenkeknapp tilbake" onClick={() => ga(k.kapittel)}>Les mer: {kapittelLO(k.kapittel)?.tittel}</button>}
            <div className="lo-vurder" role="group" aria-label="Hvor godt husket du?">
              {(['ikke', 'vanskelig', 'husket', 'lett'] as Vurd[]).map((v, i) => (
                <button key={v} className={`knapp lo-v-${v}`} onClick={() => vurder(v)}><span className="lo-tast">{i + 1}</span>{VURD_NAVN[v]}</button>
              ))}
            </div>
            <p className="liten dempet">Husket ikke → tilbake om 4 kort · Vanskelig → senere i økten · Husket → ut nå, kan komme i avslutningsrunden · Lett → ikke igjen i denne økten.</p>
          </div>
        )}
      </div>
    </div>
  );
}

/* ======================= HUSK OG FORKLAR ======================= */
const SVARSTRUKTUR = ['Hva er det?', 'Hva brukes det til?', 'Hvordan fungerer det?', 'Et konkret eksempel.', 'En fordel, ulempe eller begrensning.'];

function HuskOgForklar({ d }: { d: LesOvData }) {
  const [valgt, setValgt] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<string>('alle');
  const liste = FORKLAR.filter((f) => typeFilter === 'alle' || f.type === typeFilter);
  const oppg = valgt ? FORKLAR.find((f) => f.id === valgt) : undefined;
  if (oppg) {
    const i = liste.findIndex((f) => f.id === oppg.id);
    return <ForklarVisning key={oppg.id} id={oppg.id} lagret={d.forklar[oppg.id]} tilbake={() => setValgt(null)} neste={liste[i + 1] ? () => { setValgt(liste[i + 1].id); window.scrollTo(0, 0); } : undefined} />;
  }
  const besvart = FORKLAR.filter((f) => d.forklar[f.id]?.selv).length;
  const forsteUbesvart = liste.find((f) => !d.forklar[f.id]?.selv);
  return (
    <>
      <div className="side-topp"><h1>Husk og forklar</h1><p className="dempet">Steget mellom lesing og eksamen: forklar med egne ord, gi eksempler, sammenlign, forklar kode og begrunn valg. {besvart}/{FORKLAR.length} vurdert.</p></div>
      <div className="rad" role="group" aria-label="Oppgavetype">
        {['alle', ...Object.keys(FORKLAR_NAVN)].map((t) => <button key={t} className={`chip lo-filterchip ${typeFilter === t ? 'aksent' : ''}`} aria-pressed={typeFilter === t} onClick={() => setTypeFilter(t)}>{t === 'alle' ? 'Alle' : FORKLAR_NAVN[t as keyof typeof FORKLAR_NAVN]}</button>)}
      </div>
      {forsteUbesvart && <button className="knapp stor" onClick={() => setValgt(forsteUbesvart.id)}>Start med neste ubesvarte oppgave</button>}
      <ol className="lo-kapliste">
        {liste.map((f) => {
          const s = d.forklar[f.id]?.selv;
          return (
            <li key={f.id}><button className="lo-kaprad" onClick={() => setValgt(f.id)}>
              <span className="lo-kaptittel"><Inline tekst={f.oppgave.split('\n')[0]} /></span>
              <span className="lo-kapmeta"><span className="chip">{FORKLAR_NAVN[f.type]}</span>{s && <span className={`chip ${s === 'god' ? 'ok' : s === 'delvis' ? 'midt' : 'nei'}`}>{RUBRIKK_NAVN[s]}</span>}</span>
            </button></li>
          );
        })}
      </ol>
    </>
  );
}

function ForklarVisning({ id, lagret, tilbake, neste }: { id: string; lagret?: TekstSvar; tilbake: () => void; neste?: () => void }) {
  const f = FORKLAR.find((x) => x.id === id)!;
  const [tekst, setTekst] = useState(lagret?.tekst ?? '');
  const [fast, setFast] = useState(false);
  const vist = !!lagret?.vist;
  const treff = sjekkNokkelord(lagret?.tekst ?? tekst, f.nokkelord);
  return (
    <div className="stack">
      <button className="lenkeknapp tilbake" onClick={tilbake}>← Alle oppgaver</button>
      <div className="rad"><span className="chip aksent">{FORKLAR_NAVN[f.type]}</span><span className="chip">{KATEGORI_NAVN[f.kategori]}</span><PrioChip p={f.prio} /></div>
      <div className="flate lo-oppgave"><Md tekst={f.oppgave} /></div>
      {!vist ? (
        <>
          <textarea className="input" rows={7} value={tekst} onChange={(e) => setTekst(e.target.value)} onBlur={() => tekst && lagreForklar(id, { tekst })} placeholder="Skriv forklaringen din – som om du svarer sensor." aria-label="Din forklaring" />
          <div className="rad">
            <button className="knapp" disabled={tekst.trim().length < 20} onClick={() => lagreForklar(id, { tekst, vist: true })}>Sjekk svaret og vis modellforslag</button>
            <button className="lenkeknapp" onClick={() => lagreForklar(id, { tekst, vist: true })}>Jeg svarte muntlig – vis modellforslag</button>
            <button className="knapp sek" onClick={() => setFast(!fast)}>Jeg står fast</button>
          </div>
          {fast && <SvarStruktur />}
        </>
      ) : (
        <>
          {lagret?.tekst && <div className="flate"><span className="etikett">Ditt svar</span><p className="lo-egne">{lagret.tekst}</p></div>}
          {lagret?.tekst && (
            <div className="flate stack">
              <span className="etikett">Enkel nøkkelordsjekk</span>
              <p className="liten dempet">Sjekker bare om ordene finnes i teksten din – den vurderer ikke om forklaringen er riktig. Det gjør du selv under.</p>
              <ul className="lo-nokkel">{treff.map((t) => <li key={t.ord} className={t.funnet ? 'ok' : ''}>{t.funnet ? '✓' : '○'} {t.ord}</li>)}</ul>
            </div>
          )}
          <div className="lo-svar"><span className="etikett">Modellforslag – ett godt svar, ikke fasit</span><Md tekst={f.modell} /></div>
          <RubrikkValg verdi={lagret?.selv} sett={(r) => lagreForklar(id, { selv: r })} />
          <div className="rad">
            <button className="lenkeknapp" onClick={() => { lagreForklar(id, { vist: false, selv: undefined }); setTekst(lagret?.tekst ?? ''); }}>Prøv på nytt</button>
            {f.kapittel && <button className="lenkeknapp" onClick={() => ga(f.kapittel)}>Les kapitlet</button>}
            {neste && <button className="knapp" onClick={neste}>Neste oppgave →</button>}
          </div>
        </>
      )}
    </div>
  );
}

function SvarStruktur() {
  return (
    <div className="md-boks tips"><b className="md-boks-navn">Svarstruktur når du står fast</b>
      <ol className="md-liste">{SVARSTRUKTUR.map((s) => <li key={s}>{s}</li>)}</ol>
    </div>
  );
}

/* ======================= EKSAMENSRUNDE ======================= */
function Eksamensrunde({ d }: { d: LesOvData }) {
  const r = d.eksamen;
  if (!r) {
    return (
      <>
        <div className="side-topp"><h1>Eksamensrunde</h1><p className="dempet">Fem spørsmål som blander kunnskapen, ett om gangen: kode, klasse/modellering, testing/feilsøking, data/personvern/sikkerhet/etikk/design og alternativ løsning. Modellsvaret vises først når du har svart eller ber om det.</p></div>
        <button className="knapp stor" onClick={() => startEksamen(trekkEksamen(Math.random, []))}>Start eksamensrunde</button>
        {d.eksamenHistorikk.length > 0 && <Historikk d={d} />}
      </>
    );
  }
  if (r.ferdig) {
    const svar = r.ids.map((id) => ({ spm: eksamenSpm(id)!, s: r.svar[id] }));
    return (
      <>
        <div className="side-topp"><h1>Eksamensrunden er ferdig</h1></div>
        <ul className="stack lo-eksoppsum">
          {svar.map(({ spm, s }) => (
            <li key={spm.id} className="flate">
              <span className="etikett">{EKSAMEN_NAVN[spm.omrade]}</span>
              <Inline tekst={spm.sporsmal.split('\n')[0]} />
              <span className={`chip ${s?.selv === 'god' ? 'ok' : s?.selv === 'delvis' ? 'midt' : s?.selv ? 'nei' : ''}`}>{s?.selv ? RUBRIKK_NAVN[s.selv] : 'Ikke vurdert'}</span>
            </li>
          ))}
        </ul>
        <p className="dempet liten">Dette er din egen vurdering etter å ha sammenlignet med modellsvaret – ikke en karakter.</p>
        <div className="rad">
          <button className="knapp" onClick={() => startEksamen(trekkEksamen(Math.random, r.ids))}>Ny runde med andre spørsmål</button>
          <button className="knapp sek" onClick={avsluttEksamen}>Lukk</button>
        </div>
      </>
    );
  }
  const id = r.ids[r.indeks];
  return <EksamenSpmVisning key={id} id={id} nr={r.indeks + 1} lagret={r.svar[id]} />;
}

function EksamenSpmVisning({ id, nr, lagret }: { id: string; nr: number; lagret?: TekstSvar }) {
  const spm = eksamenSpm(id)!;
  const [tekst, setTekst] = useState(lagret?.tekst ?? '');
  const [fast, setFast] = useState(false);
  const vist = !!lagret?.vist;
  return (
    <div className="stack">
      <div className="rad mellom"><span className="etikett">Spørsmål {nr} av 5 · {EKSAMEN_NAVN[spm.omrade]}</span><button className="lenkeknapp" onClick={() => { if (confirm('Avbryte eksamensrunden?')) avsluttEksamen(); }}>Avbryt</button></div>
      <Fremdrift verdi={(nr - 1) / 5} />
      <div className="flate lo-oppgave"><Md tekst={spm.sporsmal} /></div>
      {!vist ? (
        <>
          <textarea className="input mono" rows={8} value={tekst} onChange={(e) => setTekst(e.target.value)} onBlur={() => tekst && lagreEksamenSvar(id, { tekst })} placeholder="Svar som til sensor – skriv kode, pseudokode eller stikkord. Du kan også svare høyt." aria-label="Ditt svar" />
          <div className="rad">
            <button className="knapp" disabled={tekst.trim().length < 10} onClick={() => lagreEksamenSvar(id, { tekst, vist: true })}>Jeg har svart – vis eksempel på godt svar</button>
            <button className="knapp sek" onClick={() => lagreEksamenSvar(id, { tekst, vist: true })}>Vis eksempel på godt svar</button>
            <button className="lenkeknapp" onClick={() => setFast(!fast)}>Jeg står fast</button>
          </div>
          {fast && <SvarStruktur />}
        </>
      ) : (
        <>
          {lagret?.tekst && <div className="flate"><span className="etikett">Ditt svar</span><p className="lo-egne">{lagret.tekst}</p></div>}
          <div className="lo-svar"><span className="etikett">Eksempel på godt svar</span><Md tekst={spm.modell} /></div>
          {spm.oppfolging && <div className="md-boks eksamen"><b className="md-boks-navn">Mulig oppfølgingsspørsmål</b><p><Inline tekst={spm.oppfolging} /></p></div>}
          <RubrikkValg verdi={lagret?.selv} sett={(r) => lagreEksamenSvar(id, { selv: r })} />
          <button className="knapp" disabled={!lagret?.selv} onClick={() => { gaEksamen(nr); window.scrollTo(0, 0); }}>{nr < 5 ? 'Neste spørsmål →' : 'Se oppsummering'}</button>
        </>
      )}
    </div>
  );
}

function Historikk({ d }: { d: LesOvData }): ReactNode {
  return (
    <section className="flate stack"><h2>Tidligere runder</h2>
      <ul className="md-liste">{d.eksamenHistorikk.slice().reverse().map((h) => <li key={h.startet}>{new Date(h.startet).toLocaleTimeString('nb-NO', { hour: '2-digit', minute: '2-digit' })}: {h.god} god · {h.delvis} delvis · {h.mangler} mangler</li>)}</ul>
    </section>
  );
}

