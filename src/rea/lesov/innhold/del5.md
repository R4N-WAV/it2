%%% s-personvern | Personopplysninger, personvern og dataminimering | BØR | sikkerhet
%% kobling: s-cia, s-tilgang, s-etikk, d-data
%% hva
Mange IT-systemer behandler opplysninger om mennesker: navn, adresse, helse, posisjon, kjøpshistorikk. **Personvern** handler om at mennesker skal ha vern og kontroll over opplysningene om seg selv. Som utvikler har du ansvar for å tenke personvern inn i løsningen fra starten.
%% forklaring
En **personopplysning** er enhver opplysning som kan knyttes til en enkeltperson – direkte eller indirekte. Navn, fødselsnummer og e-post er åpenbare. Men også IP-adresse, posisjonsdata, bilder, kundenummer og kombinasjoner av opplysninger kan identifisere en person («kvinne, 17 år, bor i liten bygd, går på idrettslinja»).

Noen opplysninger er ekstra **sensitive** (i regelverket kalt *særlige kategorier*), for eksempel helse, religion, politisk oppfatning, seksuell orientering og etnisitet. De krever ekstra varsomhet.

**Personvern** handler om enkeltmenneskets rett til et privatliv og kontroll over egne opplysninger. I Norge og EU reguleres dette av personvernforordningen (GDPR), og Datatilsynet fører tilsyn. Du trenger ikke kunne lovtekst på IT2-nivå, men du bør kjenne de sentrale **prinsippene** for god behandling av personopplysninger:

- **Formålsbegrensning**: opplysninger skal samles inn for et tydelig, bestemt formål og ikke brukes til noe helt annet.
- **Dataminimering**: samle inn **så lite som mulig** – bare det som faktisk trengs for formålet. En nettbutikk trenger leveringsadresse, men ikke fødselsdato for å sende en pakke.
- **Lagringsbegrensning**: ikke lagre opplysninger lenger enn nødvendig; slett dem når formålet er oppfylt.
- **Riktighet**: opplysningene skal være korrekte og oppdaterte.
- **Integritet og konfidensialitet**: opplysningene skal sikres mot uautorisert tilgang, endring og tap (her møtes personvern og informasjonssikkerhet).
- **Åpenhet**: brukeren skal få vite hva som samles inn og hvorfor.

Behandling av personopplysninger må ha et **rettslig grunnlag**, for eksempel **samtykke**. Et gyldig samtykke må være frivillig, informert og like lett å trekke tilbake som å gi. Den registrerte har også **rettigheter**, blant annet rett til innsyn, retting og (i mange tilfeller) sletting.

**Innebygd personvern** (*privacy by design*) betyr at personvern tenkes inn fra starten, ikke legges på til slutt: standardinnstillinger som deler minst mulig, pseudonymisering der det er mulig, og tilgang bare for dem som trenger det.

**Personvern vs. informasjonssikkerhet:** personvern handler om *mennesket* og om behandlingen er rimelig og lovlig. Informasjonssikkerhet handler om å *beskytte informasjonen* (konfidensialitet, integritet, tilgjengelighet). God sikkerhet er en forutsetning for personvern, men et perfekt sikret system kan likevel bryte personvernet – for eksempel hvis det samler inn langt mer enn nødvendig.
%% definisjon
En personopplysning er enhver opplysning som kan knyttes til en enkeltperson. Personvern handler om enkeltmenneskets rett til vern og kontroll over egne personopplysninger. Dataminimering betyr å samle inn og lagre bare de opplysningene som er nødvendige for et tydelig formål.
%% eksempel
En treningsapp vil registrere brukere. Med dataminimering ber den om e-post og passord – ikke telefonnummer, adresse og fødselsdato «i tilfelle». Posisjonsdeling er avslått som standard, og brukeren får tydelig vite hva som lagres. Treningsdata slettes når kontoen slettes.
%% kode
Tankeskjema (ikke kode) for et registreringsskjema:

```text
Felt              Trengs for formålet?   Beslutning
E-post            ja (innlogging)        samle inn
Passord           ja (innlogging)        lagre som hash
Fødselsdato       nei                    ikke samle inn
Telefon           nei                    valgfritt / ikke samle inn
```
%% misforstaelser
- Personvern og informasjonssikkerhet er ikke det samme, selv om de overlapper.
- Ikke bare navn og fødselsnummer er personopplysninger – IP-adresse, posisjon og bilder kan også være det.
- «Vi samler inn alt i tilfelle vi trenger det senere» bryter med dataminimering.
%% sensor
- Hva er en personopplysning? Gi eksempler.
- Hva betyr dataminimering, og hvordan har du tenkt på det i løsningen din?
- Hva er forskjellen på personvern og informasjonssikkerhet?
%% sjekk
- Er en IP-adresse en personopplysning? :: Ja, den kan ofte knyttes til en person, og regnes derfor normalt som en personopplysning.
- Forklar dataminimering med et eksempel. :: Bare samle inn det som trengs for formålet – f.eks. trenger en nettbutikk leveringsadresse, men ikke fødselsdato for å sende en pakke.
- Nevn tre prinsipper for god behandling av personopplysninger. :: Formålsbegrensning, dataminimering, lagringsbegrensning (også riktighet, sikkerhet og åpenhet).

%%% s-cia | Informasjonssikkerhet: konfidensialitet, integritet og tilgjengelighet | BØR | sikkerhet
%% kobling: s-autent, s-krypt, s-tilgang, s-personvern
%% hva
**Informasjonssikkerhet** handler om å beskytte informasjon og systemer. Tre ord oppsummerer målene, og de bør du kunne forklare med eksempler: **konfidensialitet**, **integritet** og **tilgjengelighet** (ofte forkortet KIT, eller CIA på engelsk).
%% forklaring
**Konfidensialitet** betyr at informasjon bare er tilgjengelig for dem som har lov til å se den. Brudd: en uvedkommende leser elevenes karakterer, en database med passord lekker, noen avlytter trafikk på et åpent nett. Tiltak: tilgangskontroll, sterk autentisering, kryptering.

**Integritet** betyr at informasjonen er korrekt og fullstendig, og ikke endres på en uautorisert eller utilsiktet måte. Brudd: en elev endrer sin egen karakter, et virus endrer filer, en programfeil overskriver data, et banknummer endres underveis i en overføring. Tiltak: tilgangskontroll, validering, logging av endringer, sjekksummer/hashing, versjonskontroll og sikkerhetskopi.

**Tilgjengelighet** betyr at informasjon og systemer er tilgjengelige for autoriserte brukere **når de trenger dem**. Brudd: en nettside går ned under eksamen, et tjenestenektangrep (DDoS) overbelaster serveren, et løsepengevirus krypterer alle filene, en harddisk krasjer uten backup. Tiltak: sikkerhetskopi, reservesystemer (redundans), kapasitet, oppdatert programvare og beredskapsplaner.

De tre målene kan trekke i ulike retninger. Svært streng tilgangskontroll gir god konfidensialitet, men kan gå ut over tilgjengeligheten (legen kommer ikke inn i journalen i en nødsituasjon). God sikkerhet handler derfor om **risikovurdering**: hva er det verdt å beskytte, hvilke trusler finnes, hvor sannsynlige er de, og hva blir konsekvensen?

Vanlige **trusler** du bør kjenne igjen:
- **Phishing** (nettfiske): falske e-poster eller nettsider som lurer brukeren til å gi fra seg passord.
- **Skadevare** (malware): virus, ormer, løsepengevirus (*ransomware*).
- **Svake eller gjenbrukte passord.**
- **Uoppdatert programvare** med kjente sårbarheter.
- **Menneskelige feil**: feil person får e-posten, en minnepinne mistes.
- **Injeksjonsangrep** som SQL-injeksjon ved manglende validering.

Sikkerhet handler både om **teknologi** (kryptering, brannmur, oppdateringer), **mennesker** (opplæring, rutiner) og **organisering** (hvem har ansvar, hva gjør vi når noe skjer). Det svakeste leddet er ofte mennesket.
%% definisjon
Informasjonssikkerhet er beskyttelse av informasjon og systemer. Konfidensialitet betyr at bare autoriserte får tilgang, integritet betyr at informasjonen er korrekt og ikke endres uautorisert, og tilgjengelighet betyr at informasjon og systemer kan brukes når autoriserte trenger dem.
%% eksempel
En skoleportal: **Konfidensialitet** – bare eleven, foresatte og lærere ser karakterene. **Integritet** – bare læreren kan endre en karakter, og endringen logges. **Tilgjengelighet** – portalen må være oppe når karakterer publiseres, og data sikkerhetskopieres slik at de ikke går tapt.
%% kode
Integritetskontroll med hash (illustrasjon av idé, Java):

```java
import java.security.MessageDigest;
import java.util.HexFormat;

byte[] h = MessageDigest.getInstance("SHA-256").digest("karakter=5".getBytes());
System.out.println(HexFormat.of().formatHex(h));
// Endres én bokstav i teksten, blir hashen helt annerledes – slik kan endringer oppdages.
```
%% misforstaelser
- Tilgjengelighet i sikkerhet betyr «tilgjengelig når autoriserte trenger det» – ikke universell utforming.
- Integritet i sikkerhet handler om korrekte data, ikke om personlig ærlighet.
- Sikkerhet er ikke bare teknologi; mennesker og rutiner er like viktige.
%% sensor
- Forklar konfidensialitet, integritet og tilgjengelighet med ett eksempel hver.
- Hvilke trusler må løsningen din beskyttes mot?
- Gi et eksempel der to av målene trekker i hver sin retning.
%% sjekk
- En elev klarer å endre sin egen karakter. Hvilket mål er brutt? :: Integritet (data endret uautorisert). Ofte også et brudd på tilgangskontrollen.
- Skolens nettside er nede i to dager etter et angrep. Hvilket mål er rammet? :: Tilgjengelighet.
- Nevn to tiltak som styrker tilgjengelighet. :: Sikkerhetskopi, reservesystemer/redundans, nok kapasitet, oppdatert programvare.

%%% s-autent | Autentisering vs. autorisering | BØR | sikkerhet
%% kobling: s-tilgang, s-krypt, s-cia
%% hva
Når du logger inn på en skoleportal, skjer to ting: systemet sjekker **hvem du er** (autentisering), og bestemmer **hva du får lov til** (autorisering). Disse to ordene forveksles ofte – men de er forskjellige, og begge trengs.
%% forklaring
**Autentisering** (*authentication*) er å bekrefte en brukers (eller et systems) **identitet**. Spørsmålet er: *Er du den du utgir deg for å være?*

Autentisering bygger på én eller flere **faktorer**:
- **Noe du vet**: passord, PIN-kode.
- **Noe du har**: mobil med engangskode/app, sikkerhetsnøkkel, bankbrikke.
- **Noe du er**: fingeravtrykk, ansiktsgjenkjenning (biometri).

**Flerfaktorautentisering** (MFA/2FA) kombinerer minst to *ulike* faktorer, for eksempel passord + kode på mobilen. Da hjelper det ikke angriperen å stjele bare passordet. To passord er *ikke* to faktorer – begge er «noe du vet».

**Autorisering** (*authorization*) er å bestemme **hva en autentisert bruker har lov til å gjøre**: hvilke data de kan se, og hvilke handlinger de kan utføre. Spørsmålet er: *Hva har du tilgang til?*

I en skoleportal er alle lærere og elever autentisert, men de er autorisert ulikt:
- En **elev** kan se sine egne karakterer.
- En **lærer** kan registrere karakterer for sine egne klasser.
- En **administrator** kan opprette brukere.

Autorisering gjøres ofte med **roller** (rollebasert tilgangskontroll): rettighetene knyttes til rollen «lærer», og hver bruker får en eller flere roller. Da slipper man å gi rettigheter til hver person enkeltvis.

Rekkefølgen er alltid: **først autentisering, så autorisering**. Systemet kan ikke avgjøre hva du har lov til før det vet hvem du er. Men autentisering alene er ikke nok: en korrekt innlogget elev skal likevel ikke kunne se andres karakterer. Mange alvorlige sikkerhetshull skyldes at autoriseringen mangler – for eksempel at man kan se andres data ved å endre et nummer i adresselinjen.

**Ikke forveksle med validering**: validering sjekker at *data* er gyldige (riktig format, område). Autentisering sjekker *identitet*.

Prinsippet om **minste privilegium** sier at hver bruker bare skal ha tilgangene de faktisk trenger for jobben sin.
%% definisjon
Autentisering er å bekrefte identiteten til en bruker eller et system («hvem er du?»). Autorisering er å bestemme hvilke ressurser og handlinger en autentisert bruker har tilgang til («hva har du lov til?»).
%% eksempel
I nettbanken logger du inn med BankID (autentisering med flere faktorer). Deretter kan du se og betale fra *dine* kontoer, men ikke fra naboens – selv om dere begge er innlogget (autorisering).
%% kode
```java
// Autentisering: er brukeren den hen sier? (forenklet – ekte systemer sammenligner passordhash)
boolean innlogget = bruker != null && sjekkPassord(bruker, passordFraSkjema);

// Autorisering: har brukeren lov til å endre karakterer?
if (innlogget && bruker.getRolle().equals("laerer")) {
    registrerKarakter(elev, 5);
} else {
    System.out.println("Ingen tilgang");
}
```
%% misforstaelser
- Autentisering og autorisering er ikke synonymer: identitet vs. tillatelser.
- To passord er ikke flerfaktorautentisering – faktorene må være av ulik type.
- At en bruker er logget inn, betyr ikke at hen skal få tilgang til alt.
- Validering (sjekke data) er noe annet enn autentisering (sjekke identitet).
%% sensor
- Hva er forskjellen på autentisering og autorisering? Gi et eksempel fra en skoleportal.
- Hva er flerfaktorautentisering, og hvorfor er det sikrere?
- Hvordan ville du styrt hvem som får se hva i løsningen din?
%% sjekk
- Du logger inn med passord og kode fra mobilen. Hvilke faktorer er brukt? :: «Noe du vet» (passord) og «noe du har» (mobilen). Det er flerfaktorautentisering.
- En innlogget elev får se andre elevers karakterer. Hva har sviktet? :: Autoriseringen (tilgangskontrollen) – autentiseringen virket, men eleven fikk tilgang hen ikke skulle hatt.
- Hva betyr minste privilegium? :: At hver bruker bare får de tilgangene de trenger for oppgavene sine, ikke mer.

%%% s-krypt | Kryptering vs. hashing | BØR | sikkerhet
%% kobling: s-autent, s-cia, s-tilgang
%% hva
Kryptering og hashing gjør begge data «uleselige», men de brukes til helt ulike ting. Den viktigste forskjellen: kryptering kan **reverseres** med riktig nøkkel; hashing er **enveis**. Derfor lagres passord som hash, ikke kryptert.
%% forklaring
**Kryptering** gjør lesbar tekst (*klartekst*) om til uleselig tekst (*chiffertekst*) ved hjelp av en algoritme og en **nøkkel**. Med riktig nøkkel kan chifferteksten **dekrypteres** tilbake til klartekst. Kryptering brukes når data skal **beskyttes, men kunne leses igjen** av den som har lov:

- **HTTPS** krypterer trafikken mellom nettleser og nettside, slik at ingen på samme Wi-Fi kan lese passordet ditt underveis.
- Krypterte meldinger, krypterte disker på bærbare PC-er, krypterte sikkerhetskopier.

To hovedtyper (kjenne igjen):
- **Symmetrisk kryptering**: samme nøkkel brukes til å kryptere og dekryptere (f.eks. AES). Rask, men nøkkelen må deles trygt.
- **Asymmetrisk kryptering**: et nøkkelpar – en **offentlig** nøkkel som alle kan bruke til å kryptere, og en **privat** nøkkel som bare mottakeren har og som dekrypterer. Brukes blant annet for å etablere HTTPS-forbindelser og digitale signaturer.

**Hashing** bruker en **hashfunksjon** som gjør data av hvilken som helst lengde om til en verdi med fast lengde (en *hash*). Gode hashfunksjoner har tre egenskaper:
1. **Enveis**: det skal være praktisk umulig å regne seg tilbake fra hashen til originalen.
2. **Deterministisk**: samme input gir alltid samme hash.
3. **Liten endring gir helt annen hash**: én bokstav endret → helt ulik hash.

Hashing brukes til:
- **Passordlagring**: systemet lagrer hashen av passordet. Ved innlogging hashes det oppgitte passordet, og hashene sammenlignes. Lekker databasen, får angriperen bare hasher, ikke passordene.
- **Integritetskontroll**: sjekke at en fil ikke er endret, ved å sammenligne hasher.

For passord må man bruke en **egnet passordhash-funksjon** (som bcrypt, scrypt eller Argon2) som er bevisst **treg**, og **salt** – en tilfeldig verdi som legges til hvert passord før hashing. Salt gjør at to like passord får ulike hasher, og hindrer at angripere bruker ferdigberegnede tabeller. En rask, enkel hash alene (som ren SHA-256 uten salt) er ikke god nok for passord, fordi angripere kan prøve milliarder av gjetninger per sekund.

**Hvorfor ikke kryptere passord?** Fordi den som har nøkkelen (eller stjeler den), da kan dekryptere alle passordene. Systemet trenger aldri å vite selve passordet – bare om det som tastes inn er riktig. Derfor er enveis hashing riktig verktøy.
%% definisjon
Kryptering gjør data uleselige med en nøkkel, og kan reverseres (dekrypteres) av den som har riktig nøkkel. Hashing lager en verdi med fast lengde fra data med en enveisfunksjon som normalt ikke kan reverseres. Passord lagres med en egnet, saltet passordhash, ikke kryptert.
%% eksempel
Når du logger inn på en nettbutikk, sendes passordet kryptert over **HTTPS** (må kunne leses av serveren). Serveren sammenligner det med den **saltede hashen** i databasen (trenger aldri lagre passordet). Kortnummeret ditt lagres eventuelt **kryptert**, fordi det må kunne leses igjen ved betaling.
%% kode
Idé (pseudokode, ikke kjørbar):

```text
REGISTRERING
    salt ← tilfeldig verdi
    lagre(brukernavn, salt, passordhash(passord + salt))

INNLOGGING
    hent salt og lagretHash for brukernavn
    HVIS passordhash(oppgittPassord + salt) = lagretHash
        innlogging OK
```
%% misforstaelser
- Hashing er ikke kryptering: hashing kan ikke dekrypteres.
- HTTPS beskytter data underveis, ikke data lagret på serveren.
- En rask hash uten salt er ikke god passordlagring.
- Salt er ikke hemmelig nøkkel; det lagres sammen med hashen og skal bare gjøre hver hash unik.
%% sensor
- Hva er forskjellen på kryptering og hashing?
- Hvorfor lagres passord som hash og ikke kryptert?
- Hva er salt, og hvorfor brukes det?
- Når ville du brukt kryptering?
%% sjekk
- Hvilken av dem kan reverseres med en nøkkel – kryptering eller hashing? :: Kryptering. Hashing er enveis.
- Hvorfor brukes salt ved passordhashing? :: Så like passord får ulike hasher, og så angripere ikke kan bruke ferdigberegnede tabeller over vanlige passord.
- Gi ett eksempel på bruk av kryptering og ett på hashing. :: Kryptering: HTTPS eller kryptert disk. Hashing: passordlagring eller integritetskontroll av en fil.

%%% s-tilgang | Tilgangskontroll, sikker lagring og sikkerhetskopi | BØR | sikkerhet
%% kobling: s-autent, s-krypt, s-cia, d-database
%% hva
Dette kapitlet samler de praktiske tiltakene som beskytter data i et system: hvem som får tilgang, hvordan data lagres trygt, og hvordan man unngår å miste alt hvis noe går galt.
%% forklaring
**Tilgangskontroll** er mekanismene som avgjør hvem som får lese, endre eller slette hvilke data. Den bygger på autentisering (hvem er du) og autorisering (hva har du lov til). Viktige prinsipper:

- **Minste privilegium**: brukere og programmer får bare de tilgangene de trenger. En kantineansatt trenger ikke tilgang til elevenes helseopplysninger.
- **Rollebasert tilgang**: rettigheter knyttes til roller (elev, lærer, admin), ikke enkeltpersoner.
- **Fjern tilgang** når den ikke lenger trengs (en ansatt slutter, en elev bytter skole).
- **Logging**: registrer hvem som gjorde hva og når. Det gjør det mulig å oppdage og etterforske misbruk.

**Sikker lagring** handler om hvordan data oppbevares:

- **Passord** lagres som saltet passordhash, aldri i klartekst.
- **Sensitive data** kan krypteres på disken og i databasen.
- **Hemmeligheter** som API-nøkler og databasepassord skal ikke ligge i kildekoden eller i versjonskontroll.
- **Dataminimering**: data du ikke lagrer, kan heller ikke lekke.
- **Oppdatert programvare**: sikkerhetsoppdateringer tetter kjente hull.

**Sikkerhetskopi** (*backup*) er kopier av data som kan brukes til å gjenopprette dem etter tap – ved maskinvarefeil, sletting ved et uhell, brann eller løsepengevirus. En kjent tommelfingerregel er **3-2-1**: minst **3** kopier, på **2** ulike typer lagring, og **1** kopi et annet sted (utenfor huset/i en annen sky, gjerne frakoblet). En sikkerhetskopi som aldri er **testet**, er ikke til å stole på – man bør jevnlig prøve å gjenopprette.

Merk: en vanlig synkronisert skymappe er ikke en fullgod backup. Slettes eller krypteres en fil lokalt, kan endringen synkroniseres til skyen også. En god backup har **versjoner** og helst en kopi som ikke kan endres av en angriper.

Disse tiltakene støtter alle tre sikkerhetsmålene: tilgangskontroll og kryptering gir **konfidensialitet**, logging og tilgangskontroll gir **integritet**, og sikkerhetskopi gir **tilgjengelighet**. De er også sentrale for **personvern**, fordi personopplysninger skal sikres.
%% definisjon
Tilgangskontroll er mekanismer som bestemmer hvem som kan lese, endre eller slette hvilke data, basert på autentisering, autorisering og prinsippet om minste privilegium. Sikkerhetskopi er kopier av data som gjør det mulig å gjenopprette dem etter tap.
%% eksempel
En liten nettbutikk: kundene ser bare egne ordrer; lageransatte kan endre lagerantall, men ikke se betalingsinformasjon; bare to administratorer kan slette data. Databasen tas backup av hver natt til en annen skyleverandør, med 30 dagers versjoner, og gjenoppretting testes hver måned.
%% kode
Rollebasert tilgang (illustrasjon i Java):

```java
enum Rolle { KUNDE, LAGER, ADMIN }

static boolean kanEndreLager(Rolle r) {
    return r == Rolle.LAGER || r == Rolle.ADMIN;
}
static boolean kanSletteData(Rolle r) {
    return r == Rolle.ADMIN;
}
```
%% misforstaelser
- Synkronisering til sky er ikke det samme som en god sikkerhetskopi.
- En backup som aldri er testet, kan vise seg å være ubrukelig.
- «Alle ansatte får tilgang til alt, så slipper vi å administrere det» bryter med minste privilegium.
%% sensor
- Nevn tre tiltak for å beskytte brukerdata i løsningen din.
- Hva er prinsippet om minste privilegium?
- Hvordan ville du laget en god rutine for sikkerhetskopi?
%% sjekk
- Hva betyr 3-2-1-regelen for backup? :: Minst 3 kopier, på 2 ulike typer lagring, og 1 kopi et annet sted.
- Hvorfor skal API-nøkler ikke ligge i kildekoden? :: Fordi kildekoden deles og lagres i versjonskontroll, så nøkkelen kan lekke og misbrukes.
- Nevn tre tiltak for å beskytte brukerdata. :: F.eks. tilgangskontroll med minste privilegium, passord som saltet hash, kryptering, dataminimering, oppdatert programvare, testet sikkerhetskopi.

%%% s-etikk | Etikk, algoritmisk skjevhet, kunstig intelligens og samfunnskonsekvenser | BØR | etikk
%% kobling: s-personvern, d-data, s-uu, s-baerekraft
%% hva
Teknologi er aldri helt nøytral. Digitale løsninger påvirker mennesker – noen positivt, andre negativt. **Etikk** i IT handler om å vurdere hva som er riktig og forsvarlig, og om å kunne drøfte dilemmaer med argumenter for og mot.
%% forklaring
**Etikk** er systematisk refleksjon over hva som er rett og galt, godt og dårlig. Et **etisk dilemma** er en situasjon der viktige verdier står mot hverandre, slik at ethvert valg har en kostnad. For eksempel: kameraovervåking kan gi trygghet, men går ut over privatlivet.

En fast **drøftingsmodell** hjelper deg å svare strukturert:

1. **Beskriv situasjonen** og teknologien.
2. **Hvem påvirkes** (interessenter)? Brukere, ikke-brukere, bedriften, samfunnet, sårbare grupper.
3. **Fordeler**: hvilke gode konsekvenser gir løsningen?
4. **Ulemper og risiko**: hvem kan bli skadet, og hvordan?
5. **Verdier som står mot hverandre**: trygghet vs. personvern, effektivitet vs. rettferdighet.
6. **Tiltak**: hvordan kan ulempene reduseres?
7. **Konklusjon**: ta stilling og begrunn – gjerne «det kommer an på …».

**Algoritmisk skjevhet** (*bias*) oppstår når et system systematisk gir skjeve eller urettferdige resultater for enkelte grupper. Årsaker:
- **Skjeve treningsdata**: et ansiktsgjenkjenningssystem trent mest på lyse ansikter gjør flere feil på mørke ansikter. Et rekrutteringssystem trent på tidligere ansettelser kan videreføre gamle forskjeller.
- **Valg av mål og variabler**: hvis et system skal forutsi «gode kunder» basert på postnummer, kan det indirekte diskriminere etter bosted og økonomi.
- **Regler mennesker lager**, og **brukskonteksten** systemet settes inn i.

**Kunstig intelligens** (KI) er systemer som utfører oppgaver vi forbinder med menneskelig intelligens, som å gjenkjenne bilder, forstå språk eller ta beslutninger. Mye moderne KI er **maskinlæring**: systemet lærer mønstre fra store mengder data i stedet for å følge regler en programmerer har skrevet. Det gjør KI kraftig, men også vanskelig å forklare («svart boks»), og det arver dataenes skjevheter. KI-generert tekst kan også inneholde feil som høres overbevisende ut.

Sentrale etiske spørsmål ved KI og automatiserte beslutninger: Er resultatene **rettferdige** for alle grupper? Kan beslutningen **forklares**? **Hvem har ansvar** når systemet tar feil? Kan mennesker **overprøve** beslutningen? Hvilke **data** er brukt, og er de samlet inn lovlig?

Andre **samfunnskonsekvenser** av IT: overvåking, spredning av falske nyheter, filterbobler og polarisering, avhengighet og skjermtid, endringer i arbeidslivet, digitalt utenforskap, og makt samlet hos store teknologiselskaper. Men også store fordeler: tilgang til informasjon, helse, effektivitet og kommunikasjon. En god drøfting viser begge sider.
%% definisjon
Etikk er refleksjon over hva som er riktig og forsvarlig. Algoritmisk skjevhet er når en algoritme eller modell systematisk gir skjeve eller urettferdige resultater for enkelte grupper, ofte på grunn av skjeve data, mål eller regler.
%% eksempel
En kommune vil bruke KI til å prioritere hvilke søknader om hjemmetjenester som behandles først. Fordel: raskere behandling. Risiko: hvis treningsdataene gjenspeiler tidligere skjeve prioriteringer, kan noen grupper systematisk komme bakerst. Tiltak: teste resultatene for ulike grupper, la en saksbehandler ta den endelige beslutningen, og forklare søkerne hvordan prioriteringen gjøres.
%% kode
Drøftingsskjema (tekst):

```text
Situasjon:   KI sorterer jobbsøknader
Påvirkes:    søkere, bedriften, grupper som er underrepresentert
Fordeler:    sparer tid, behandler alle søknader likt etter reglene
Ulemper:     kan arve skjevhet fra tidligere ansettelser
Verdier:     effektivitet vs. rettferdighet
Tiltak:      teste for skjevhet, menneske tar endelig beslutning, åpenhet
Konklusjon:  forsvarlig bare med tiltakene over
```
%% misforstaelser
- «En algoritme er objektiv fordi den er en datamaskin.» Den er bare så rettferdig som dataene og reglene den bygger på.
- Etikk handler ikke om å finne én fasit, men om å veie hensyn og begrunne.
- Etikk og jus er ikke det samme: noe kan være lovlig, men likevel uetisk.
%% sensor
- Hvilke etiske utfordringer kan løsningen din føre til?
- Hva er algoritmisk skjevhet, og hvordan kan det oppstå?
- En AI-løsning gir dårligere resultater for én gruppe. Hva bør undersøkes?
- Hvem har ansvaret når et automatisert system tar feil?
%% sjekk
- Nevn to årsaker til algoritmisk skjevhet. :: Skjeve treningsdata, og valg av mål/variabler eller regler som indirekte forskjellsbehandler grupper.
- Hva er stegene i en god etisk drøfting? :: Beskriv situasjonen, hvem påvirkes, fordeler, ulemper/risiko, verdier som står mot hverandre, tiltak, konklusjon med begrunnelse.
- Hvorfor er KI ofte vanskelig å forklare? :: Fordi maskinlæring lærer mønstre fra data i stedet for å følge regler en person har skrevet, så det er uklart hvorfor modellen ga et bestemt svar («svart boks»).

%%% s-uu | Brukervennlighet, universell utforming og tilgjengelighet | BØR | etikk
%% kobling: s-etikk, k-systemutvikling, k-avveining
%% hva
En løsning kan være teknisk perfekt og likevel mislykkes hvis folk ikke klarer å bruke den. **Brukervennlighet** og **universell utforming** handler om å lage løsninger som fungerer for mennesker – også for dem med ulike forutsetninger.
%% forklaring
**Brukervennlighet** (*usability*) handler om hvor **enkelt, effektivt og tilfredsstillende** en bestemt brukergruppe kan nå målene sine med et system, i en bestemt situasjon. En billettapp er brukervennlig hvis en travel pendler kan kjøpe riktig billett på få sekunder uten å gjøre feil.

Kjennetegn ved god brukervennlighet:
- **Tydelig navigasjon**: brukeren vet hvor hen er og hvordan hen kommer videre.
- **Konsistens**: like ting ser like ut og virker likt.
- **Tilbakemelding**: systemet viser hva som skjer («Bestillingen er sendt»).
- **Forebygge feil og hjelpe til å rette dem**: tydelige feilmeldinger, mulighet til å angre.
- **Gjenkjenning fremfor hukommelse**: vis valgene i stedet for å kreve at brukeren husker dem.
- **Enkelt språk** og få unødvendige steg.

**Universell utforming** betyr at produkter og tjenester utformes slik at de kan brukes av **flest mulig mennesker**, uavhengig av funksjonsevne, alder og andre forutsetninger – uten behov for spesialtilpasning. I Norge er det lovpålagt for mange nettsider og apper, og Digitaliseringsdirektoratet (Uutilsynet) fører tilsyn. Retningslinjene WCAG beskriver krav.

Praktiske tiltak for universell utforming på nett:
- **God kontrast** mellom tekst og bakgrunn.
- **Tastaturnavigasjon**: alt skal kunne brukes uten mus.
- **Tekstalternativer** (alt-tekst) til bilder, så skjermlesere kan lese dem opp.
- **Tydelige etiketter** på skjemafelt.
- **Skalerbar tekst** som tåler forstørring.
- **Ikke bruk bare farge** for å formidle informasjon (rød/grønn kan ikke skilles av alle).
- **Teksting** av video og **forståelig språk**.

**Tilgjengelighet** brukes her om at løsningen er mulig å bruke for personer med funksjonsnedsettelser (*accessibility*). Ikke forveksle med tilgjengelighet i informasjonssikkerhet (at systemet er oppe og virker når det trengs).

**Forskjellen**: brukervennlighet handler om hvor godt en *bestemt brukergruppe* når målene sine. Universell utforming handler om at løsningen skal kunne brukes av *et bredest mulig spekter* av mennesker. De overlapper mye: tiltak for universell utforming gjør ofte løsningen bedre for alle (teksting hjelper også på bussen uten lyd).

Begge oppnås best ved å **involvere brukere** og **teste med ekte brukere** tidlig og ofte.
%% definisjon
Brukervennlighet er hvor enkelt, effektivt og tilfredsstillende en bestemt brukergruppe kan bruke et system for å nå målene sine. Universell utforming er å utforme løsninger slik at de kan brukes av flest mulig, uavhengig av funksjonsevne og forutsetninger, uten spesialtilpasning.
%% eksempel
En kommune lager et skjema for å søke om barnehageplass. Brukervennlighet: få steg, klar fremdriftsindikator, lagring underveis. Universell utforming: kan fylles ut med tastatur og skjermleser, god kontrast, etiketter på alle felt, feilmeldinger i tekst (ikke bare rød ramme), og et enkelt språk.
%% kode
HTML-eksempel (kjenne igjen):

```text
<label for="epost">E-post</label>
<input id="epost" type="email" required>
<img src="kart.png" alt="Kart som viser veien fra stasjonen til skolen">
```
%% misforstaelser
- Brukervennlighet og universell utforming er ikke det samme, selv om de overlapper.
- Universell utforming er ikke en egen «tilpasset versjon» for noen få – målet er én løsning for flest mulig.
- Tilgjengelighet (for personer med funksjonsnedsettelse) er noe annet enn tilgjengelighet i informasjonssikkerhet.
%% sensor
- Hva er universell utforming? Gi eksempler.
- Hvordan har du tenkt på brukervennlighet i løsningen din?
- Er brukervennlighet og universell utforming det samme?
- Hvordan kan du teste om løsningen er brukervennlig?
%% sjekk
- Nevn tre måter å gjøre en nettside mer universelt utformet på. :: God kontrast, tastaturnavigasjon, alt-tekst på bilder, tydelige etiketter, ikke bare farge som informasjonsbærer.
- Hva er forskjellen på brukervennlighet og universell utforming? :: Brukervennlighet: hvor godt en bestemt brukergruppe når målene sine. Universell utforming: at løsningen kan brukes av flest mulig, uavhengig av funksjonsevne.
- Hvorfor skal man ikke bruke bare farge for å vise feil? :: Fordi ikke alle kan skille farger (f.eks. rød/grønn), og skjermlesere ser ikke farge. Bruk også tekst eller symboler.

%%% s-baerekraft | Bærekraft og konsekvenser av digitale løsninger | KJENNE | etikk
%% kobling: s-etikk, k-avveining
%% hva
Digitale løsninger kan gjøre samfunnet mer bærekraftig – men de har også et fotavtrykk: strøm, råvarer og elektronisk avfall. Du bør kunne drøfte både fordeler og ulemper.
%% forklaring
**Bærekraft** handler om å dekke dagens behov uten å ødelegge mulighetene for framtidige generasjoner. Det deles ofte i tre dimensjoner: **miljømessig**, **sosial** og **økonomisk** bærekraft.

**Hvordan IT kan bidra positivt:**
- **Effektivisering**: smart styring av strøm og varme i bygg, optimaliserte transportruter, mindre matsvinn med bedre lagerstyring.
- **Digitalisering i stedet for fysisk forbruk**: videomøter i stedet for flyreiser, digitale dokumenter i stedet for papir.
- **Overvåking av miljø**: sensorer og dataanalyse for klima, vær og forurensning.
- **Sosial bærekraft**: tilgang til utdanning, helsetjenester og informasjon for flere.

**Negative konsekvenser og fotavtrykk:**
- **Energibruk**: datasentre, nettverk og trening av store KI-modeller bruker mye strøm og kjølevann.
- **Råvarer**: elektronikk krever metaller og mineraler som kan utvinnes under dårlige arbeids- og miljøforhold.
- **Elektronisk avfall (e-avfall)**: kort levetid på mobiler og PC-er gir store mengder avfall som er vanskelig å gjenvinne.
- **Rebound-effekt**: når noe blir billigere og enklere, bruker vi mer av det, slik at gevinsten spises opp (strømmetjenester gjør det lett å strømme mye mer video).
- **Sosiale konsekvenser**: digitalt utenforskap for dem som ikke har utstyr eller ferdigheter.

**Hva kan utviklere og brukere gjøre?** Lage effektiv kode og lettere nettsider (mindre data å overføre), velge datasentre med fornybar energi, unngå unødvendig lagring av data (også et personvernpoeng), designe løsninger som virker på eldre utstyr, og reparere og bruke utstyr lenger.

På eksamen er det sjelden et poeng å kunne tall utenat. Poenget er å vise at du kan **se både positive og negative konsekvenser** og **drøfte** dem, gjerne knyttet til en konkret løsning.
%% definisjon
Bærekraft betyr å dekke dagens behov uten å ødelegge for framtidige generasjoner, med en miljømessig, sosial og økonomisk dimensjon. Digitale løsninger kan bidra til bærekraft gjennom effektivisering, men har selv et fotavtrykk gjennom energibruk, råvarer og e-avfall.
%% eksempel
En dagligvarekjede bruker dataanalyse for å forutsi etterspørsel, slik at mindre mat kastes (positivt). Samtidig krever systemet servere og sensorer som bruker strøm og må byttes ut etter noen år (negativt). Netto gevinst avhenger av hvor mye svinn som faktisk reduseres.
%% misforstaelser
- Digitalt er ikke automatisk miljøvennlig – det har et fysisk fotavtrykk.
- Bærekraft handler ikke bare om miljø, men også om sosiale og økonomiske forhold.
%% sensor
- Hvordan kan IT bidra til en mer bærekraftig utvikling?
- Hvilke negative miljøkonsekvenser har digitale løsninger?
- Hva betyr rebound-effekt?
%% sjekk
- Nevn én positiv og én negativ miljøkonsekvens av IT. :: Positiv: effektivisering (f.eks. mindre matsvinn, færre reiser). Negativ: energibruk i datasentre eller e-avfall.
- Hva er de tre dimensjonene av bærekraft? :: Miljømessig, sosial og økonomisk.
