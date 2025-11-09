# Express Working Hours App

A simple Express.js website with three pages and a custom middleware that restricts access to working hours (Monday–Friday, 09:00–17:00).

## Pages

- Home: `/`
- Our Services: `/services`
- Contact Us: `/contact`

Each page includes a shared navigation bar and basic CSS styling.

## Working Hours Middleware

- Access is allowed only when the server local time is a weekday (Mon–Fri) between 09:00 and 17:00 (17:00 exclusive).
- Outside those hours, users are shown a friendly "Closed" page.
- For testing, you can override behavior using environment variables:
  - `FORCE_OPEN=true` to allow access at any time
  - `FORCE_CLOSED=true` to always show the Closed page

## Run locally

```powershell
# From the project folder
npm install
npm run dev   # starts with nodemon on http://localhost:3000
# or
npm start     # starts with node on http://localhost:3000
```

If you run this outside working hours, you will see the Closed page by default.

To force the site open for testing:

```powershell
$env:FORCE_OPEN = "true"; npm start
```

To force it closed:

```powershell
$env:FORCE_CLOSED = "true"; npm start
```

## Project structure

- `server.js` – Express app, routes, and setup
- `middleware/workingHours.js` – Time gate middleware
- `views/` – EJS templates
- `public/` – Static assets (CSS)

## Notes

- Uses EJS as a simple template engine (optional per the exercise).
- Static files are served regardless of working hours so the Closed page renders with styling.