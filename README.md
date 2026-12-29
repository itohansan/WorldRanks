# WorldRanks

A country explorer. Browse, sort and filter the world's countries, then open one to see its details and neighbours.

**Live demo:** https://world-ranks-puce-nu.vercel.app/

## Features

- Search countries by name
- Sort by population, area or name
- Filter by one or more regions, by independence or by UN membership
- Country page with capital, languages, currencies, neighbouring countries and photos
- Layouts for desktop, tablet and mobile

## Built with

- React 19 and Vite
- React Router
- Tailwind CSS
- Axios
- [Pixabay API](https://pixabay.com/api/docs/) for photos

## Country data

Country data is a snapshot in `public/data/countries.json`, taken in December 2026. The app used to call the REST Countries API, whose older versions have been shut down.

- **Country details:** [mledoze/countries](https://github.com/mledoze/countries), under the [Open Database License](https://opendatacommons.org/licenses/odbl/1-0/)
- **Population:** [World Bank](https://data.worldbank.org/indicator/SP.POP.TOTL) figures for 2025, under CC BY 4.0
- **Population for 34 territories not in the World Bank data:** [GeoNames](https://www.geonames.org/), under CC BY 4.0
- **Flags:** [Flagcdn](https://flagcdn.com/)

## Run it locally

You need Node.js and a free Pixabay API key for the photos.

```bash
git clone https://github.com/itohansan/WorldRanks.git
cd WorldRanks
npm install
```

Create a `.env.local` file in the project root:

```bash
VITE_PIXABAY_API_KEY=
```

```bash
npm run dev
```

Open http://localhost:5173.

Vite includes every `VITE_` variable in the browser code, so visitors can read this key. Use a free key with no billing attached.

## Known issues

- The search box mentions regions and subregions but only matches country names.
- There are no automated tests.

## Credits

Design from a [devChallenges.io](https://devchallenges.io/) challenge.
