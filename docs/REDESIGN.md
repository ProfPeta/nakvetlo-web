# Nakvetlo.cz – redesign: rešerše a rozhodnutí

_Stav k 11. 12. 2026_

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

## 7. Otázky pro klienta (před spuštěním)
1. Logo ve vektoru (SVG/AI)? Zatím je místo něj typografický wordmark.
2. Rozvozy mimo Wolt (vlastní, svatby, pohřby)? Zdarma od nějaké částky?
3. Smí se zveřejnit ceny („kytice od 650 Kč“)?
4. Fotky prodejny a týmu pro sekci O nás (zvyšuje důvěru)
5. Firemní zákazníci (pravidelné květiny do kanceláří)? Potenciální nová sekce.
6. Kdo bude web aktualizovat → podle toho CMS

## 8. Roadmapa
- **Fáze 1 (teď):** dodělat texty s klientem, Web3Forms klíč, deploy na Cloudflare Pages, přepnout DNS, Google Search Console.
- **Fáze 2:**
  - Keystatic CMS
  - recenze z Google na webu
  - Instagram feed
  - landing pages „Květiny Vokovice / Ruzyně / letiště“
  - stránka pro firmy
- **Fáze 3:** online objednávka kytice (výběr velikosti a ceny, datum, platba přes GoPay nebo Stripe). Dává smysl až s vlastním rozvozem.
