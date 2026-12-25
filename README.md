# Dropcord.localinference.eu

Statický web projektu Dropcord, hostovaný na GitHub Pages.

- **Web:** https://dropcord.localinference.eu
- **Repozitář:** https://github.com/Staticke-weby/Dropcord.localinference.eu
- **DNS:** `dropcord.localinference.eu` už míří na `staticke-weby.github.io`

## Hotovo

- [x] Vytvořit web
- [x] Přidat soubor `CNAME` s obsahem `dropcord.localinference.eu`
- [x] Nahrát do repozitáře
- [x] Zapnout GitHub Pages v nastavení repozitáře

## Úpravy

- Každé nahrání do větve `main` web hned vystaví, postup je v `.github/workflows/pages.yml`.
- Web je čisté HTML a CSS, jen úvodní stránka má malý skript `site.js`. Z cizí adresy se načítá jen měření návštěvnosti Umami (`navstevnost.pikapod.net`). Vkládá ho `web/build.mjs`, místní náhled se nepočítá a část adresy za `#` se neposílá.
- **Stránky HTML, `sitemap.xml` a `robots.txt` neupravujte ručně.** Vytváří je `web/build.mjs` ve vývojovém repozitáři, příští sestavení by změny přepsalo. Ručně se upravuje jen `style.css`, `site.js` a `img`.
- Obrázky v `img` ukazují skutečné okno aplikace s vymyšlenými daty.
