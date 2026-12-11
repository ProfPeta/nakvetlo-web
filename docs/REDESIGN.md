# Nakvetlo.cz – redesign: rešerše a rozhodnutí

_Stav k 11. 12. 2026 · v0.2_

## 1. Audit současného webu
| Problém | Dopad |
|---|---|
| Úvodní stránka obsahuje jen fotku na pozadí. Chybí H1, text i CTA. | Návštěvník nepozná, kde květinářství je, kdy má otevřeno a co nabízí. Google nemá co indexovat. |
| 8 stránek služeb obsahuje jen galerii, žádný text. | Web nerankuje na „květinářství Praha 6“, „smuteční věnce Praha 6“ a podobné dotazy. |
| `<title>Nakvetlo.cz</title>`, meta description je prázdná, chybí schema.org. | Ve výsledcích vyhledávání se nezobrazí adresa, otevírací doba ani rich snippet. |
| Font Amatic SC je použitý pro všechno včetně textu. Patička je nečitelná přes fotku. | Horší čitelnost a přístupnost (kontrast). |
| Chybí zmínka o rozvozu, přitom firma rozváží přes Wolt (9,4/10). | Web nevyužívá nejsilnější prodejní kanál. |
| Překlep „Sledujta nás“. Patička odkazuje na WebRedakce/NETservis. | Web působí neprofesionálně. |

## 2. Co víme o firmě
- Nakvetlo s.r.o., IČO 09623051, založena 10/2020. Jednatelé jsou Petr Procházka a Romana Procházková.
- Prodejna: Evropská 200a/28, Praha 6 – Liboc, parkování před prodejnou. Otevřeno Po–Pá 8–19, So–Ne 9–17.
- Hodnocení: firmy.cz 4,0 (7 recenzí, 4. místo v Praze 6), Wolt 9,4/10 (20 hodnocení). Hodnocení na Google nebylo možné ověřit.
- Ceny podle Woltu: kytice 650–2 500 Kč, boxy 450–1 300 Kč.
- Hlavní konkurence:
  - Růže Michael (Evropská 53): e-shop, expresní rozvoz.
  - Kytky od Pepy / Divoká Šárka: řetězec, asi 1 km.
  - KvětinyExpres: landing pages pro jednotlivé čtvrti Prahy 6.
- Recenze chválí milou obsluhu, pěkné květiny a dobré ceny. Výtky se týkají flexibility u zakázek na míru a trvanlivosti rostlin.

## 3. Techstack
**Astro 5 (statický web) + Tailwind CSS 4 + TypeScript. Hosting Cloudflare Pages nebo Netlify (zdarma).**

| Volba | Proč | Zvažované alternativy |
|---|---|---|
| Astro, statický výstup | Rychlé načítání (0 kB JS kromě tří malých skriptů), výborné SEO, automatická optimalizace obrázků (WebP/AVIF, srcset), žádný server ani údržba | **WordPress**: zbytečná údržba a bezpečnostní riziko na 10 stránek. **Next.js**: overkill. **Shoptet**: řešit až pro e-shop |
| Tailwind 4 | Design tokeny na jednom místě (`global.css`), rychlé iterace | – |
| Data v `src/data/site.ts` | Adresa, telefon a hodiny jsou na jednom místě a propisují se do patičky, kontaktu, schema.org i odznaku „Teď otevřeno“ | – |
| Formulář: Web3Forms | Zdarma, bez backendu, posílá na info@ | Formspree, Netlify Forms |
| Rozvoz: odkaz na Wolt | Už funguje a má hodnocení 9,4. Vlastní e-shop dává smysl až s vlastním rozvozem | Shoptet, Shopify |
| CMS (fáze 2): **Keystatic** nebo Decap | Majitelka sama přidá fotky a změní hodiny. Data zůstávají v gitu, zdarma | Sanity (placené nad limit) |

## 4. Design
- **Koncept:** „květinářství za rohem“. Teplý kraftový papír, zemitá hnědá z původního loga, hlavní roli mají fotky. Fotky klienta jsou kvalitní a konzistentní (šedá zeď, dřevěný stolek), takže je stačí ukázat ve velkém.
- **Barvy:**
  - papír `#F7F1E8`
  - inkoust `#2B1A10`
  - značková hnědá `#4E250A` (z původního webu)
  - akcent pivoňka `#A8325E`
  - šalvěj `#66745A`
- **Typografie:**
  - Fraunces (variabilní serif, osa SOFT, kurzíva pro akcenty) místo Amatic SC
  - Inter na text
  - oba fonty jsou self-hosted, takže se nic nenačítá z Google Fonts (GDPR)
- **Prvky:** obloukové výřezy fotek (odkaz na okno a vázu), zaoblené karty, ikony Lucide.
- **Konverze:**
  - telefon v hlavičce na každé stránce
  - „Teď otevřeno · do 19:00“ podle pražského času, včetně svátků
  - Navigovat
  - poptávkový formulář s předvyplněným tématem (`?tema=svatba`)
  - Wolt
- **Sezónní banner** (advent 1. 11.–24. 12.) se zapíná podle data bez nového buildu.

## 5. SEO
- 301 přesměrování ze všech starých URL (`astro.config.mjs` → `redirects`)
- schema.org `Florist`: adresa, GPS, otevírací doba včetně svátků, sameAs; `BreadcrumbList` na službách
- unikátní title a description, H1 na každé stránce, sitemap, robots, OG obrázky 1200×630
- **TODO:** sjednotit NAP na Google Business Profile, firmy.cz a Wolt; požádat spokojené zákazníky o Google recenze

## 6. Co je hotové (v0.1)
- `/`: hero, sezónní banner, nabídka, o nás, svatby, galerie, návštěva + mapa
- `/sluzby` a 8 detailů služeb (text, galerie s lightboxem, CTA)
- `/galerie`, `/kontakt` (formulář), `/ochrana-osobnich-udaju`, `/404`

## 6b. Rozhodnutí klienta (11. 12. 2026)
- **Objednávky:** jen poptávkový formulář a Wolt. Ceny na webu **neuvádíme**.
- **Rozvoz:** výhradně Wolt. Na úvodu je samostatná sekce, CTA v hero a na stránce kytic.
- **Brand:** zachovat původní ručně psané logo. Převedeno do SVG (potrace z originálních PNG): `public/brand/wordmark.svg` a `badge.svg`. Vykresluje se přes CSS mask, takže jde přebarvit.
- **Provoz:** web spravuje Better Digital přes git, bez CMS. Hosting Cloudflare Pages (`public/_redirects` pro 301, `_headers` pro cache).

## 6c. Motion (principy E. Kowalského)
- Vlastní křivky `--ease-out` a `--ease-in-out`, nikde se nepoužívá `ease-in` ani `transition: all`.
- Tlačítka mají při stisku `scale(0.97)` za 160 ms. Hover efekty běží jen na zařízeních s myší (Tailwind 4 `hover:`).
- Mobilní menu vyjíždí z rohu, kde je tlačítko (`transform-origin: top right`). Je ve vstupní fázi `@starting-style`, zavírá se klikem mimo nebo Escape.
- Lightbox:
  - vstup 240 ms, výstup 150 ms
  - šipky a klávesy přepínají fotky okamžitě, bez animace
  - swipe reaguje na rychlost švihnutí (> 0,11 px/ms), ne jen na ujetou vzdálenost
- Odhalení při scrollu: jednou, stagger 60 ms, fotky se odhalují přes `clip-path`. Respektuje `prefers-reduced-motion`.
- Tlačítko formuláře mění text přes krátký blur, takže změna stavu působí jako jedna proměna.

## 7. Otázky pro klienta (před spuštěním)
1. Má klient originální vektorové logo? Trasovaná verze je věrná, ale originál je vždy lepší.
2. Fotky prodejny a týmu pro sekci O nás (zvyšuje důvěru)
3. Firemní zákazníci (pravidelné květiny do kanceláří)? Potenciální nová sekce.
4. Web3Forms access key pro info@nakvetlo.cz (registrace na e-mail klienta)

## 8. Roadmapa
- **Fáze 1 (teď):**
  - odsouhlasit texty s klientem
  - Web3Forms klíč
  - Cloudflare Pages napojit na GitHub (build `npm run build`, výstup `dist`)
  - přepnout DNS
  - Google Search Console a Google Business Profile
- **Fáze 2:**
  - recenze z Google na webu
  - Instagram feed
  - landing pages „Květiny Vokovice / Ruzyně / letiště“
  - stránka pro firmy
- **Fáze 3:** pouze pokud vznikne vlastní rozvoz – online objednávka s platbou.
