%%% d-data | Data, informasjon, datasett, datatyper og datakvalitet | BØR | data
%% kobling: d-analyse, d-formater, s-personvern
%% hva
IT handler om å samle inn, lagre, behandle og presentere data. Men data er ikke automatisk nyttige eller riktige. Dette kapitlet forklarer hva data, informasjon og datasett er – og hvorfor **datakvalitet** avgjør om en analyse kan stoles på.
%% forklaring
**Data** er rå, ubearbeidede fakta: tall, tekst, målinger, klikk. `23`, `"Oslo"`, `2026-11-30`. Alene betyr de lite.

**Informasjon** er data som er satt i en sammenheng og tolket, slik at de gir mening. «Temperaturen i Oslo 30. november var 23 grader» er informasjon – og den virker merkelig, noe som kan tyde på en feil i dataene. Man sier ofte at data + kontekst = informasjon, og at informasjon som brukes til å forstå og handle, gir **kunnskap**.

Et **datasett** er en organisert samling data om et tema, ofte i tabellform: hver **rad** er én observasjon eller post (ett salg, én elev), og hver **kolonne** er én egenskap (dato, pris, kategori). Et datasett kan ligge i et regneark, en CSV-fil, en database eller komme fra et API.

Data har **datatyper** også i datasett: tall (heltall/desimaltall), tekst, datoer, sann/usann og kategorier (f.eks. «matvare», «elektronikk»). Riktig type er viktig for analysen: postnummeret 0150 er tekst, ikke et tall – ellers forsvinner nullen foran, og det gir ikke mening å regne gjennomsnittet av postnumre.

**Datakvalitet** beskriver hvor godt dataene egner seg til formålet. Viktige aspekter:

- **Korrekthet**: stemmer verdiene med virkeligheten?
- **Fullstendighet**: mangler det verdier (tomme celler)?
- **Konsistens**: er samme ting skrevet likt? («Oslo», «oslo», «OSLO» er tre ulike verdier for en datamaskin.)
- **Aktualitet**: er dataene oppdaterte?
- **Relevans**: måler dataene det vi faktisk vil vite?
- **Ingen duplikater**: er samme post registrert to ganger?

Dårlig datakvalitet gir misvisende resultater – «*garbage in, garbage out*». Derfor bør man alltid undersøke og rense et datasett før analyse: finne manglende verdier, fjerne duplikater, rette formater og vurdere ekstreme verdier (*uteliggere*). Man bør også vurdere om datasettet er **representativt**: en spørreundersøkelse bare blant 3STA sier lite om hele skolen.

Data om personer er **personopplysninger** og krever ekstra varsomhet (se kapitlet om personvern).
%% definisjon
Data er rå fakta. Informasjon er data satt i en sammenheng som gir mening. Et datasett er en organisert samling data, ofte med rader (poster) og kolonner (egenskaper). Datakvalitet er hvor godt dataene egner seg til formålet – korrekthet, fullstendighet, konsistens, aktualitet og relevans.
%% eksempel
En nettbutikk har et datasett med salg: dato, vare, kategori, pris og antall. Før analysen oppdager man at noen rader mangler pris, at «Elektronikk» og «elektronikk» står som to kategorier, og at ett salg er registrert to ganger. Uten rensing ville salget per kategori blitt feil.
%% kode
Et lite datasett (CSV) med kvalitetsproblemer:

```csv
dato;vare;kategori;pris;antall
2026-11-28;Melk;Mat;24.90;2
2026-11-28;Melk;Mat;24.90;2
2026-11-29;Lader;elektronikk;;1
2026-11-29;Lader;Elektronikk;199;-1
```

Problemer: duplikat (rad 1 og 2), manglende pris, ulik skrivemåte av kategori, negativt antall.
%% misforstaelser
- Data og informasjon er ikke det samme: informasjon krever sammenheng og tolkning.
- Mer data er ikke automatisk bedre data.
- Tall som postnummer og telefonnummer bør ofte lagres som tekst.
%% sensor
- Hva er forskjellen på data og informasjon?
- Hvorfor bør du undersøke et datasett før du analyserer det?
- Hva betyr datakvalitet? Gi eksempler.
%% sjekk
- Nevn fire aspekter ved datakvalitet. :: Korrekthet, fullstendighet, konsistens, aktualitet (også relevans og ingen duplikater).
- Hvorfor bør postnummer lagres som tekst? :: Fordi det ikke er en mengde man regner med, og fordi ledende null (0150) ellers kan forsvinne.
- Hva betyr «garbage in, garbage out»? :: At dårlige data inn gir dårlige/misvisende resultater ut, uansett hvor god analysen er.

%%% d-analyse | Innhenting, sortering, filtrering, enkel analyse og visualisering | BØR | data
%% kobling: d-data, d-formater, p-lister
%% hva
Når du har data, vil du finne ut noe: Hvilken vare selger best? Hvordan endrer salget seg over uka? Dette kapitlet handler om de grunnleggende stegene i en enkel dataanalyse – fra innhenting til en figur som forteller noe.
%% forklaring
En enkel dataanalyse følger ofte disse stegene:

1. **Innhenting**: data hentes fra en kilde – en fil (CSV/JSON), en database, et API, et skjema eller sensorer. Man bør vite hvor dataene kommer fra, om de er pålitelige, og om man har lov til å bruke dem.
2. **Rensing**: man fjerner duplikater, håndterer manglende verdier, retter formater og skrivemåter (se datakvalitet).
3. **Sortering**: rader ordnes etter en kolonne, for eksempel høyest pris først. Sortering gjør det lett å se topp og bunn.
4. **Filtrering**: man plukker ut radene som oppfyller en betingelse – bare salg i november, bare kategorien «Mat». Filtrering er i praksis en `if` i en løkke (eller `WHERE` i SQL).
5. **Gruppering og oppsummering**: man regner ut **summer**, **antall**, **gjennomsnitt**, **median**, **minimum** og **maksimum**, gjerne per gruppe (sum salg per kategori).
6. **Visualisering**: resultatet vises som en figur.
7. **Tolkning**: hva betyr resultatet, og hvor sikkert er det?

**Gjennomsnitt** er summen delt på antallet. **Median** er den midterste verdien når tallene er sortert. Medianen påvirkes mindre av ekstreme verdier: hvis fire varer koster 20, 25, 30 og 35 kr og én koster 5000 kr, blir gjennomsnittet høyt, mens medianen (30) fortsatt beskriver en «vanlig» vare.

**Visualisering** – velg figur etter hva du vil vise:
- **Stolpediagram**: sammenligne kategorier (salg per kategori).
- **Linjediagram**: utvikling over tid (salg per dag).
- **Sektordiagram (kakediagram)**: andeler av en helhet – bare med få kategorier.
- **Punktdiagram**: sammenheng mellom to variabler (pris og antall solgt).

En god figur har tittel, aksetitler med enheter og en akse som ikke villeder (en y-akse som ikke starter på 0 kan få små forskjeller til å se store ut).

**Tolkning med forsiktighet**: at to ting henger sammen (korrelasjon), betyr ikke at den ene forårsaker den andre (kausalitet). Salg av is og solbriller øker samtidig – fordi det er sommer, ikke fordi is får folk til å kjøpe solbriller.
%% definisjon
Dataanalyse er å hente inn, rense, sortere, filtrere og oppsummere data (f.eks. sum, gjennomsnitt, median) for å finne mønstre, og å presentere resultatet med en egnet visualisering som tolkes kritisk.
%% eksempel
En kantine vil vite hva som selger best. Data hentes fra kassesystemet (CSV), duplikater fjernes, salg filtreres til siste måned, grupperes per rett og summeres. Et stolpediagram viser at suppe selger best på mandager. Kantinen lager mer suppe på mandager – og følger med på om det stemmer over tid.
%% kode
Filtrering og gjennomsnitt i Java:

```java
double[] priser = {20, 25, 30, 35, 5000};
double sum = 0;
int antallBillige = 0;
for (double p : priser) {
    sum += p;
    if (p < 100) antallBillige++;     // filtrering: telle bare de som oppfyller betingelsen
}
double snitt = sum / priser.length;
System.out.println("Gjennomsnitt: " + snitt);       // 1022.0
System.out.println("Under 100 kr: " + antallBillige); // 4
// Median (sortert liste, midterste verdi) = 30
```
%% misforstaelser
- Gjennomsnitt er ikke alltid den beste «typiske verdien» – ekstreme verdier trekker det skjevt; da kan median være bedre.
- Korrelasjon er ikke det samme som årsak.
- Sektordiagram passer ikke til utvikling over tid.
%% sensor
- Hvilken type diagram ville du brukt for å vise salget per måned, og hvorfor?
- Hva er forskjellen på sortering og filtrering?
- Hvorfor kan gjennomsnittet være misvisende?
%% sjekk
- Hva er forskjellen på sortering og filtrering? :: Sortering endrer rekkefølgen på radene; filtrering plukker ut bare radene som oppfyller en betingelse.
- Hvilken figur passer for utvikling over tid? :: Linjediagram.
- Hva er medianen av 3, 9, 4, 100, 5? :: Sortert: 3, 4, 5, 9, 100. Medianen er 5.

%%% d-formater | CSV, JSON og XML – hva de er og når de brukes | BØR | data
%% kobling: d-data, d-api, k-avveining
%% hva
Når data skal lagres i filer eller sendes mellom programmer, må de ha et avtalt **format**. CSV, JSON og XML er tre vanlige tekstformater. Du bør kunne forklare hva de er, kjenne dem igjen, og begrunne hvilket som passer.
%% forklaring
Alle tre er **tekstformater**: de kan åpnes og leses i en vanlig teksteditor, og de er standardiserte slik at ulike programmer kan forstå dem.

**CSV** (*Comma-Separated Values*) lagrer tabelldata. Hver linje er én rad (post), og verdiene skilles med et skilletegn – komma, eller semikolon i norske oppsett (fordi komma brukes som desimaltegn). Første linje er ofte en overskriftsrad med kolonnenavn.

```csv
navn;pris;lager
Melk;24.90;12
Brød;39.00;4
```

CSV er **enkelt, kompakt** og kan åpnes direkte i regneark. Ulempen er at formatet er **flatt**: det passer dårlig for nøstede data (en ordre med mange ordrelinjer), og det mangler informasjon om datatyper.

**JSON** (*JavaScript Object Notation*) organiserer data med **nøkler og verdier**. Krøllparenteser `{}` er et objekt, hakeparenteser `[]` er en liste. Verdier kan være tekst, tall, `true`/`false`, `null`, objekter og lister – og de kan nøstes.

```json
{
  "ordre": 1042,
  "kunde": { "navn": "Ida", "medlem": true },
  "linjer": [
    { "vare": "Melk", "antall": 2 },
    { "vare": "Brød", "antall": 1 }
  ]
}
```

JSON er standarden for **datautveksling mellom programmer på nettet**, for eksempel i svar fra API-er. Det er lett å lese for mennesker og lett å bruke i de fleste programmeringsspråk. Det støtter nøstet struktur og navngitte felt.

**XML** (*eXtensible Markup Language*) bruker **tagger** som i HTML for å beskrive strukturen: `<vare><navn>Melk</navn><pris>24.90</pris></vare>`. XML er fleksibelt og kan valideres strengt mot et skjema, men det er mer ordrikt enn JSON. Det brukes fortsatt i mange eldre og offentlige systemer, dokumentformater og konfigurasjonsfiler.

**Når bruker du hva?**
- **CSV**: enkle tabeller, eksport til/fra regneark, store mengder like rader.
- **JSON**: nøstede data, web-API-er, konfigurasjon og datautveksling mellom moderne programmer.
- **XML**: når et system eller en standard krever det, eller når streng skjemavalidering trengs.

At formatene er **standarder**, gir **kompatibilitet**: et program skrevet i Java kan lese JSON laget av et program i Python.
%% definisjon
CSV er et tekstformat for tabelldata der verdier skilles av et skilletegn og hver linje er en rad. JSON er et tekstformat med nøkkel–verdi-par, objekter og lister som støtter nøstet struktur. XML er et tekstformat som bruker tagger til å beskrive strukturen.
%% eksempel
En lærer eksporterer karakterer fra et regneark som **CSV** – enkel tabell. En vær-app henter værmeldingen fra et API som **JSON**, med nøstede data per time. En offentlig etat mottar fakturaer som **XML** fordi standarden krever det.
%% kode
Samme vare i tre formater:

```text
CSV:  Melk;24.90;12
JSON: {"navn": "Melk", "pris": 24.90, "lager": 12}
XML:  <vare><navn>Melk</navn><pris>24.90</pris><lager>12</lager></vare>
```
%% misforstaelser
- JSON er ikke bare for JavaScript – det brukes i nesten alle språk.
- CSV er ikke det samme som et Excel-ark; det er ren tekst uten formler og formatering.
- Ingen av formatene er alltid best – det avhenger av strukturen på dataene og bruken.
%% sensor
- Hva er forskjellen på CSV og JSON?
- Hvilket format ville du brukt for å lagre en ordre med flere varer, og hvorfor?
- Hvorfor er det viktig at dataformater er standardiserte?
%% sjekk
- Hva betyr `{}` og `[]` i JSON? :: `{}` er et objekt med nøkkel–verdi-par, `[]` er en liste.
- Når er CSV et praktisk format? :: For enkle, flate tabelldata, f.eks. eksport til/fra regneark, der hver rad har samme kolonner.
- Hvorfor brukes ofte semikolon i norske CSV-filer? :: Fordi komma brukes som desimaltegn på norsk, og da ville komma som skilletegn blitt tvetydig.

%%% d-database | Database, tabell, rad, kolonne, primærnøkkel og relasjon | BØR | data
%% kobling: d-sql, d-formater, s-tilgang
%% hva
Når data blir mange, deles mellom mange brukere og har sammenhenger, lagres de i en **database**. Her lærer du de grunnleggende begrepene i en **relasjonsdatabase** – den vanligste typen.
%% forklaring
En **database** er en strukturert samling data som lagres slik at de effektivt kan søkes i, leses, endres og vedlikeholdes – ofte av mange brukere samtidig. Programmet som styrer databasen, kalles et **databasehåndteringssystem** (DBMS), for eksempel MySQL, PostgreSQL eller SQLite.

I en **relasjonsdatabase** er dataene organisert i **tabeller**:
- En **tabell** samler data om én type ting, for eksempel `Vare` eller `Kunde`.
- En **kolonne** (felt/attributt) er én egenskap, med en fast datatype: `navn` (tekst), `pris` (desimaltall).
- En **rad** (post) er én forekomst – én bestemt vare.

En **primærnøkkel** er et felt (eller en kombinasjon av felt) som **identifiserer hver rad unikt**. Ofte brukes et løpenummer `id`. Navn egner seg dårlig som primærnøkkel fordi to kunder kan hete det samme. Primærnøkkelen kan aldri være tom og aldri være lik for to rader.

En **fremmednøkkel** er et felt i én tabell som peker til primærnøkkelen i en annen tabell. Det er slik tabeller kobles sammen – det kalles en **relasjon**:

```text
Kunde                     Ordre
id | navn                 id  | dato       | kunde_id
1  | Ida                  101 | 2026-11-28 | 1
2  | Omar                 102 | 2026-11-29 | 1
                          103 | 2026-11-29 | 2
```

`kunde_id` i `Ordre` er fremmednøkkel til `Kunde.id`. Ida (id 1) har to ordrer. Dette er en **én-til-mange-relasjon**: én kunde kan ha mange ordrer, men hver ordre hører til én kunde.

**Hvorfor flere tabeller?** For å unngå **redundans** (dobbeltlagring). Hvis kundens adresse sto på hver eneste ordre, måtte den endres mange steder når kunden flytter – og det oppstår lett motsigelser. Med en egen kundetabell lagres adressen ett sted.

**Database vs. regneark:** Et regneark er fint for én person og små datamengder. En database tåler store datamengder, mange samtidige brukere, relasjoner mellom tabeller, **tilgangskontroll** (hvem kan lese/endre hva) og regler som sikrer gyldige data (f.eks. at en ordre må peke til en eksisterende kunde). Til gjengjeld er den mer kompleks å sette opp.
%% definisjon
En relasjonsdatabase lagrer data i tabeller med kolonner (egenskaper) og rader (poster). En primærnøkkel identifiserer hver rad unikt, og en fremmednøkkel kobler en rad til en rad i en annen tabell, slik at det dannes en relasjon.
%% eksempel
Et skolebibliotek har tabellene `Bok` (id, tittel, forfatter), `Elev` (id, navn, klasse) og `Utlan` (id, bok_id, elev_id, dato). `Utlan` bruker fremmednøkler til både bok og elev. Slik kan biblioteket se hvem som har lånt hva, uten å lagre elevens navn på hver utlånsrad.
%% kode
Tabelldefinisjon i SQL (BØR KUNNE kjenne igjen):

```sql
CREATE TABLE Vare (
    id INTEGER PRIMARY KEY,
    navn TEXT NOT NULL,
    pris REAL,
    lager INTEGER
);
```
%% misforstaelser
- En database er ikke bare «et stort regneark» – den har relasjoner, regler, tilgangskontroll og håndterer mange samtidige brukere.
- Primærnøkkelen bør være noe som aldri gjentas – ikke navn.
- En fremmednøkkel er ikke en kopi av dataene, men en henvisning.
%% sensor
- Hva er en primærnøkkel, og hvorfor trengs den?
- Hvorfor deler man data i flere tabeller?
- Når ville du brukt en database i stedet for et regneark eller en fil?
%% sjekk
- Hva er forskjellen på en rad og en kolonne? :: En rad er én post (f.eks. én vare); en kolonne er én egenskap (f.eks. pris) for alle radene.
- Hvorfor er «navn» en dårlig primærnøkkel? :: Fordi to personer kan ha samme navn, og navn kan endres. Primærnøkkelen må være unik og stabil.
- Hva er en fremmednøkkel? :: Et felt i én tabell som refererer til primærnøkkelen i en annen tabell og kobler radene sammen.

%%% d-sql | Grunnleggende SQL: SELECT, WHERE, INSERT og UPDATE | BØR | data
%% kobling: d-database, d-analyse, k-validering
%% hva
**SQL** (*Structured Query Language*) er språket man bruker for å hente og endre data i en relasjonsdatabase. Med fire kommandoer kommer du langt: `SELECT`, `WHERE`, `INSERT` og `UPDATE`.
%% forklaring
SQL er et **deklarativt** språk: du beskriver *hva* du vil ha, og databasen finner ut *hvordan* den skal hente det. Nøkkelordene skrives ofte med store bokstaver for lesbarhet.

**SELECT – hent data.** Du angir hvilke kolonner og fra hvilken tabell:

```sql
SELECT navn, pris FROM Vare;
SELECT * FROM Vare;            -- * betyr alle kolonner
```

**WHERE – filtrer rader.** Bare radene der betingelsen er sann, tas med:

```sql
SELECT navn, pris FROM Vare WHERE pris < 50;
SELECT * FROM Vare WHERE lager = 0 AND kategori = 'Mat';
```

Tekst står i enkle anførselstegn. Likhet skrives med ett `=` i SQL (ikke `==`). `AND`, `OR` og `NOT` kombinerer betingelser.

**ORDER BY – sorter.** `SELECT * FROM Vare ORDER BY pris DESC;` gir dyreste først (`ASC` = stigende).

**INSERT – legg til en ny rad:**

```sql
INSERT INTO Vare (navn, pris, lager) VALUES ('Ost', 89.90, 6);
```

**UPDATE – endre eksisterende rader:**

```sql
UPDATE Vare SET lager = lager - 1 WHERE id = 3;
```

> FEIL: Glemmer du `WHERE` i en UPDATE, endres **alle** radene i tabellen. Det samme gjelder `DELETE FROM Vare;` – den sletter alt.

**Oppsummering** (kjenne igjen): `COUNT(*)`, `SUM(pris)`, `AVG(pris)`, `MIN`, `MAX`, gjerne med `GROUP BY` for å oppsummere per gruppe: `SELECT kategori, COUNT(*) FROM Vare GROUP BY kategori;`.

**Sikkerhet**: hvis et program bygger SQL ved å lime inn brukerens tekst direkte, kan en angriper skrive inn SQL-kode som endrer spørringen (**SQL-injeksjon**). Løsningen er **parameteriserte spørringer** (*prepared statements*), der brukerens input alltid behandles som data, aldri som kode.
%% definisjon
SQL er et språk for å hente og endre data i relasjonsdatabaser. `SELECT` henter kolonner, `WHERE` filtrerer rader etter en betingelse, `INSERT` legger til nye rader og `UPDATE` endrer eksisterende rader.
%% eksempel
En nettbutikk viser alle varer under 100 kr i kategorien «Mat», sortert etter pris: `SELECT navn, pris FROM Vare WHERE kategori = 'Mat' AND pris < 100 ORDER BY pris;`. Når en kunde kjøper en vare, kjøres `UPDATE Vare SET lager = lager - 1 WHERE id = 17;`.
%% kode
```sql
-- Hvilke varer er utsolgt?
SELECT navn FROM Vare WHERE lager = 0;

-- Ny vare
INSERT INTO Vare (navn, pris, lager, kategori) VALUES ('Eple', 6.50, 100, 'Mat');

-- Prisøkning på én vare
UPDATE Vare SET pris = 27.90 WHERE id = 1;

-- Antall varer per kategori (kjenne igjen)
SELECT kategori, COUNT(*) FROM Vare GROUP BY kategori;
```
%% misforstaelser
- `SELECT` henter kolonner; `WHERE` velger rader. Det er to ulike ting.
- `UPDATE` uten `WHERE` endrer alle rader.
- I SQL er `=` sammenligning i `WHERE`, men tilordning i `SET`.
%% sensor
- Hva gjør denne SQL-spørringen?
- Skriv en spørring som henter alle varer med lager under 5.
- Hva er SQL-injeksjon, og hvordan hindres det?
%% sjekk
- Hva gjør `SELECT navn FROM Vare WHERE pris > 100;`? :: Henter navnet på alle varer som koster mer enn 100.
- Hva skjer hvis du kjører `UPDATE Vare SET lager = 0;`? :: Alle varene får lager 0, fordi WHERE mangler.
- Skriv SQL som legger til varen «Te», pris 35, lager 10. :: `INSERT INTO Vare (navn, pris, lager) VALUES ('Te', 35, 10);`

%%% d-api | API og datautveksling | KJENNE | data
%% kobling: d-formater, d-database, s-autent
%% hva
Moderne programmer snakker sammen. Vær-appen på mobilen lager ikke værmeldingen selv – den spør en tjeneste via et **API**. Du bør kunne forklare hva et API er, og hvordan det henger sammen med dataformater som JSON.
%% forklaring
Et **API** (*Application Programming Interface*) er et **definert grensesnitt** som gjør at et program kan be om data eller tjenester fra et annet program. API-et beskriver *hvilke forespørsler* som er mulige, *hva som må sendes med*, og *hva man får tilbake* – uten at man trenger å vite hvordan tjenesten fungerer inni.

En god analogi er en restaurant: Du (klienten) bestiller fra menyen (API-et) via servitøren. Du går ikke inn på kjøkkenet (databasen og koden). Menyen bestemmer hva du kan bestille og hvordan.

**Web-API-er** brukes over internett med HTTP, ofte etter en stil som kalles REST:
- Klienten sender en **forespørsel** (*request*) til en adresse (*endepunkt*), f.eks. `GET https://api.eksempel.no/varer/17`.
- Tjenesten sender et **svar** (*response*), ofte i **JSON**, med en **statuskode**: 200 betyr OK, 404 betyr ikke funnet, 401/403 betyr ikke tilgang, 500 betyr feil på serveren.
- Vanlige metoder: `GET` (hent), `POST` (opprett), `PUT`/`PATCH` (endre), `DELETE` (slett).

Et **API er ikke det samme som en database**. API-et er inngangsdøren; bak den kan det ligge en database, men klienten får aldri direkte tilgang til den. Det gir **kontroll og sikkerhet**: tjenesten bestemmer hvilke data som deles, sjekker hvem som spør (ofte med en **API-nøkkel** eller innlogging – autentisering) og hva de har lov til (autorisering).

**Fordeler med API-er:** gjenbruk av tjenester (kart, betaling, innlogging), samspill mellom systemer laget i ulike språk, og at systemer kan endres internt uten at klientene må endres så lenge API-et er det samme.

**Ulemper/risiko:** man blir avhengig av en ekstern tjeneste (den kan endres, koste penger eller være nede), og data som sendes til andre, må vurderes med tanke på personvern.

API-er finnes også *inne i* programmer: Java-biblioteket har et API (for eksempel `ArrayList`-metodene `add`, `get`, `size`) – det er beskrivelsen av hva du kan gjøre med klassene.
%% definisjon
Et API er et definert grensesnitt som lar programmer kommunisere med en annen tjeneste eller komponent ved å sende forespørsler og få svar, uten å kjenne den interne løsningen. Web-API-er bruker ofte HTTP og JSON.
%% eksempel
En reise-app henter avganger fra et kollektivselskaps API. Appen sender `GET /avganger?stopp=Jernbanetorget`, og får et JSON-svar med en liste over avganger. Appen viser dem pent for brukeren. Kollektivselskapet bestemmer hvilke data som deles, og kan endre databasen sin uten at appen merker det.
%% kode
Eksempel på forespørsel og JSON-svar (illustrasjon):

```text
GET https://api.eksempel.no/varer/17

200 OK
{"id": 17, "navn": "Melk", "pris": 24.90, "lager": 12}
```
%% misforstaelser
- Et API er ikke databasen – det er grensesnittet foran tjenesten.
- API betyr ikke bare web-tjenester; også programbiblioteker har API-er.
- At data er tilgjengelig via et API, betyr ikke at det er fritt fram å bruke dem til alt.
%% sensor
- Hva er et API? Gi et eksempel.
- Hvorfor gir man ikke klienter direkte tilgang til databasen?
- Hvilke ulemper kan det ha å være avhengig av et eksternt API?
%% sjekk
- Forklar API med en analogi. :: Som menyen og servitøren på en restaurant: du bestiller det menyen tilbyr, og får svar, uten å gå inn på kjøkkenet (databasen/koden).
- Hvilket dataformat brukes ofte i svar fra web-API-er? :: JSON.
- Hva betyr statuskode 404? :: At ressursen ikke ble funnet.
