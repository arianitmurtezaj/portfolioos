# PortfolioOS

PortfolioOS er et personligt portfolio med et planlagt administratorområde til projektstyring og besøgsstatistik. Backenden udvikles som eksamensprojekt med Node.js, Express og ES Modules.

## Lokal opstart

Forudsætninger: Node.js 24 og npm.

```sh
cd backend
npm ci
npm run dev
```

Serveren kører på port **5054**.

API-dokumentation og afprøvning af endpoints findes i [Swagger UI](http://localhost:5054/api-docs/).

## API

| Metode | Endpoint | Status |
| --- | --- | --- |
| GET | `/api/projects` | Implementeret |
| GET | `/api/projects/:id` | Implementeret |
| POST | `/api/projects` | Implementeret |
| PATCH | `/api/projects/:id` | Planlagt |
| DELETE | `/api/projects/:id` | Planlagt |
| POST | `/api/visits` | Planlagt |
| GET | `/api/analytics/summary` | Planlagt |
| GET | `/api/analytics/countries` | Planlagt |
| GET | `/api/analytics/projects` | Planlagt |
| POST | `/api/auth/login` | Planlagt |
| POST | `/api/auth/logout` | Planlagt |
| GET | `/api/auth/me` | Planlagt |

Planlagte endpoints er oprettet som placeholders og returnerer `501 Not Implemented`.

Projekter gemmes midlertidigt i hukommelsen og nulstilles ved genstart. Login og adgangskontrol er endnu ikke implementeret, så oprettelse af projekter er aktuelt tilgængelig uden login.

## Sikkerhedsplan

- Administratoradgang til oprettelse, redigering og sletning af projekter samt adgang til besøgsstatistik.
- Passwords gemmes som hashes og returneres ikke i API-svar.
- Validering af input på de implementerede endpoints.
- Begrænsning af gentagne loginforsøg og requests til besøgsregistrering.
- Begrænset indsamling af besøgsdata uden lagring af rå IP-adresser.

Den konkrete loginløsning og opbevaringstiden for besøgsdata er endnu ikke fastlagt.

## Planlagt udvikling

- [ ] Login og administratoradgang.
- [ ] Database til projekter og besøgsdata.
- [ ] Redigering og sletning af projekter.
- [ ] Besøgsregistrering og statistik fordelt på projekter og lande.
- [ ] Frontend til portfolio og administratorområde.
