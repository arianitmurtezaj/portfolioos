# PortfolioOS

Et personligt portfolio med administrator-login og projektoprettelse. Bygget med Express, Svelte og SQLite til Mandatory II.

## Lokal opstart

Forudsætninger: Node.js 24 og npm. Kør fra projektets rod:

```sh
npm --prefix backend ci
npm --prefix frontend ci
npm run setup
npm run build
npm start
```

- [Portfolio](http://localhost:5054/)
- [Admin-login](http://localhost:5054/login)
- [Swagger UI](http://localhost:5054/api-docs/)

Setup opretter `backend/.env` med en tilfældig adgangskode og sessionsnøgle samt en administrator i SQLite. Email og adgangskode findes i den lokale `.env`-fil. Filen skal ikke på GitHub.

Loginoplysninger kan ændres i `.env`. Kør derefter `npm run setup` igen for at opdatere administratoren.

`npm run dev` genstarter backenden ved kodeændringer. Efter ændringer i Svelte bygges frontend igen med `npm run build`. Alternativt kan `npm --prefix frontend run dev` bruges, mens backenden kører; Vite videresender API-requests til port 5054.

## Funktionalitet

- Administrator-login og logout med sessions.
- Beskyttet administratorside og adgangskontrol i backenden.
- Projektoprettelse med toast-notifikationer.
- Simuleret e-mail ved projektoprettelse med Nodemailer.
- Offentlig projektoversigt.

Testmails gemmes som `.eml`-filer i `backend/data/mail/`. De sendes ikke til en rigtig indbakke.

## API

| Metode | Endpoint | Status / adgang |
| --- | --- | --- |
| GET | `/api/projects` | Implementeret / offentlig |
| GET | `/api/projects/:id` | Implementeret / offentlig |
| POST | `/api/projects` | Implementeret / administrator |
| POST | `/api/auth/login` | Implementeret / offentlig |
| POST | `/api/auth/logout` | Implementeret / administrator |
| GET | `/api/auth/me` | Implementeret / administrator |
| PATCH | `/api/projects/:id` | Placeholder / administrator |
| DELETE | `/api/projects/:id` | Placeholder / administrator |
| POST | `/api/visits` | Placeholder / offentlig |
| GET | `/api/analytics/summary` | Placeholder / administrator |
| GET | `/api/analytics/countries` | Placeholder / administrator |
| GET | `/api/analytics/projects` | Placeholder / administrator |

Placeholders returnerer `501 Not Implemented` efter eventuel adgangskontrol. Signup og glemt password er ikke implementeret.

## Sikkerhed og afgrænsning

- Administratoren gemmes i SQLite med et bcrypt-hash af passwordet.
- Sessionen får et nyt ID ved login og slettes ved logout.
- Sessionscookien bruger `HttpOnly`, `SameSite=Lax` og to timers levetid. `Secure` aktiveres i produktion.
- Projektændringer og analytics kræver administratoradgang i backenden. Frontend kontrollerer også adgang til administratorsiden.
- Login begrænses til 10 mislykkede forsøg pr. IP-adresse pr. 15 minutter. Browser-requests fra andre origins afvises ved ændringer.
- SQL anvender parametre. Input valideres på serveren.
- `.env`, databasen, testmails og byggede frontendfiler udelukkes fra Git.

SQLite gemmer administratoren permanent. Projekter og sessioner ligger foreløbig i hukommelsen og nulstilles ved servergenstart. Sessionslageret skal erstattes med et varigt lager før offentlig drift, hvor HTTPS også er nødvendigt.

## Test

```sh
npm test
```

Testene bruger en separat midlertidig database og kontrollerer blandt andet hashing, login/logout, adgangskontrol, sessionsfornyelse, rate limiting, e-mailsimulering og databasepersistens.

## Senere udvikling

- [ ] Permanent lagring af projekter samt redigering og sletning.
- [ ] Besøgsregistrering og statistik.
- [ ] Varigt sessionslager og klargøring til offentlig drift.
- [ ] Sockets til det videre eksamensprojekt.
