# nakvetlo.cz

Web květinářství Nakvetlo (Praha 6 – Liboc). Astro 5 + Tailwind 4, statický výstup.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
```

- Kontakty, otevírací doba, služby: `src/data/site.ts`
- Fotky: `src/assets/photos/<kategorie>/NN.jpg` (pořadí podle názvu)
- Barvy a fonty: `src/styles/global.css` (`@theme`)
- Formulář: nastav `PUBLIC_WEB3FORMS_KEY` v `.env` / v nastavení hostingu
- Rešerše a rozhodnutí: [`docs/REDESIGN.md`](docs/REDESIGN.md)
