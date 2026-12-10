# Fjordlys Event AS

En enkel skoleapp laget med Node.js, Express og EJS. Arrangementene ligger i `data.js`. Bruk fiktive navn ved testing.

## Installasjon og oppstart

Installer Node.js (versjon 22 eller nyere) og åpne prosjektmappen i VS Code. Kjør i terminalen:

```bash
npm install
npm run dev
```

Åpne http://localhost:3000 i nettleseren. Stopp serveren med Ctrl+C. Appen er bare tilgjengelig på maskinen der den kjører.

## Ruter

| Metode | Adresse | Funksjon |
|---|---|---|
| GET | `/` | Forside |
| GET | `/arrangementer` | Liste over arrangementer |
| GET | `/arrangementer/:id` | Detaljer og skjema |
| POST | `/pamelding` | Validerer og lagrer påmelding, deretter redirect |
| GET | `/paameldte` | Navn og antall per arrangement |
| Alle | Andre adresser | Egen 404-side |

## Slik virker koden

- `app.js`: Express-serveren, rutene, validering og feilhåndtering.
- `data.js`: Array med arrangementer og en tom array for påmeldinger.
- `views/`: EJS-maler. `<% ... %>` kjører JavaScript (f.eks. if og for), `<%= ... %>` skriver ut tekst med HTML-escaping. `<%- ... %>` brukes bare til å inkludere våre egne maler, ikke til brukerdata.
- `public/style.css`: Felles utseende for alle sidene.
- `express.urlencoded()` leser POST-data fra HTML-skjemaet. Serveren sjekker at arrangementet finnes og at navnet er en tekst på 1–80 tegn etter trimming. HTML-attributtet `required` alene er ikke nok, fordi klienten kan omgå det.
- `res.redirect('/paameldte')` sender brukeren videre etter vellykket lagring. `res.status(404)` angir riktig HTTP-status.

## Git og GitHub

Tre utviklere kan dele arbeidet: én lager data og GET-ruter, én lager POST-rute og validering, én lager EJS og CSS. Alle kloner samme repo, jobber på egne branches, committer små endringer og åpner pull requests. Teamet tester og gjennomgår koden før merge til main. Trello eller GitHub Issues kan brukes til oppgavefordeling. Ikke legg passord, personopplysninger eller node_modules i Git.

Opprett et eget tomt GitHub-repo. Kjør først `git init`, `git add .` og `git commit -m "Legg til grunnversjon av Fjordlys Event"`. Koble deretter til din egen repo-URL og push etter instruksjonene på GitHub. Lag nye, ekte commits når du tester og forbedrer appen. Ikke påstå at en commit er gjort før den er utført.

## Testplan (utføres lokalt)

| Test | Forventet |
|---|---|
| Åpne `/`, `/arrangementer`, `/arrangementer/1` | 200 og riktig side |
| Åpne `/arrangementer/99`, `/arrangementer/abc`, `/ukjent` | 404 |
| Før påmelding: `/paameldte` | 0 og melding om ingen påmeldte |
| Meld på Test Person til arrangement 1 | Redirect til oversikt; antall 1 |
| Send tomt navn eller bare mellomrom | 400; ingen ny påmelding |
| POST med ugyldig arrangementId | 400; ingen ny påmelding |
| Bruk `<b>Test</b>` som navn | Vises som tekst, ikke fet HTML |

Du kan teste ugyldig POST i PowerShell med `curl.exe -i -d "arrangementId=1&navn=%20" http://localhost:3000/pamelding` og `curl.exe -i -d "arrangementId=99&navn=Test" http://localhost:3000/pamelding`.

## Avgrensninger og KI-bruk

Dette er en lokal skoleprototype, ikke et ferdig produksjonssystem. Påmeldingene ligger i minnet og forsvinner ved omstart. Oversikten har ikke autentisering; bruk kun testdata. En virkelig tjeneste trenger blant annet database, tilgangskontroll, personvernrutiner og HTTPS. Den første konsertoppføringen er fra oppgaven; de to andre er fiktive eksempler. Navn er eneste personfelt for å holde løsningen enkel.

KI (ChatGPT) ble brukt til å lage utkast til prosjektkode, CSS, README, testplan og dokumentasjon. Jeg må selv kjøre testene, forstå koden og notere hvilke endringer jeg gjør. GitHub-repo og commits må opprettes av meg. 
