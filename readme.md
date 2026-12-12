# Kvinttiympyrä / Circle of fifths

Version 1.0.0

<a href="NOTICE.md">
  <img src="assets/human-involved.webp"
       alt="Human Involved" width="100"
       align="middle">
</a>
&nbsp;&nbsp;
<a href="LICENSE">
  <img src="assets/legal-license-mit.svg"
       alt="MIT License" width = "140" align="middle">
</a>



[English](#english) · [Lisenssi / License](LICENSE)

## Käyttöönotto
Avaa `index.html` selaimessa tai käytä VS Coden Live Serveriä. Ohjelma ei tarvitse palvelinrajapintaa tai ulkoisia kirjastoja.

## Käyttö
- Valitse ympyränäkymä, sävelnimistö, värikartta ja käyttöliittymän kieli.
- Asetukset-paneelissa voit säätää geometriaa, fontteja, värejä ja nuottiviivastoja.
- Oma värikartta hyväksyy välilyönnein erotellut kuusinumeroiset HEX-koodit, esimerkiksi `#ffffff #123456`.
- SVG sopii vektorigrafiikkaan ja PNG rasterikuvaksi. PNG:n kertoimet 1, 2 ja 4 tuottavat oletusmitoilla 1100, 2200 ja 4400 pikselin neliökuvat.
- Vie asetukset JSON-tiedostoon varmuuskopioksi. Tuo asetukset palauttaa tallennetun kokonaisuuden.
- Palauta ulkoasu nollaa ulkoasusäädöt. Palauta tehdasasetukset nollaa myös valinnat ja oman värikartan, mutta säilyttää kielen.

## Tallennus ja rajoitukset
Asetukset tallentuvat selaimen localStorageen. Eri selaimet, osoitteet ja portit voivat käyttää eri tallennustilaa. Paikallisten file://-sivujen tallennuskäytös riippuu selaimesta. Käytä JSON-vientiä siirrettävään varmuuskopioon.
Äärimmäiset mitat voivat aiheuttaa tekstien ja viivastojen päällekkäisyyttä. Nuottimerkkien ulkoasu riippuu käytettävissä olevista fonteista.

## Värikarttojen kehittäminen
Lisää kartta tiedostoon `data/varikartat.js`. Duurivärit ovat `duuri`-taulukossa, valinnaiset mollivärit `molli`-taulukossa. Karttojen valikko muodostetaan automaattisesti.

## Kehitys ja tekoälyn käyttö
Ihmisen ohjaama tekoälyavusteinen projekti. Ylläpitäjä vastaa ideasta, musiikkiteoreettisista vaatimuksista, kehityksen ohjauksesta ja hyväksymistestauksesta. OpenAI ChatGPT on osallistunut merkittävästi suunnitteluun, ohjelmointiin ja dokumentointiin. Human Involved -tunnus kuvaa omaehtoista kehitysmenetelmää, ei ulkopuolista sertifiointia. Ohjelmakoodi on MIT-lisensoitu siltä osin kuin lisensoitavia oikeuksia on olemassa. Tunnuksen käyttöehdot ovat erilliset (ks. NOTICE.md).

## English
Interactive circle of fifths, version 1.0.0. Open `index.html` in a browser or use VS Code Live Server. No backend or external libraries are required.

### Usage
- Select a circle layout, note naming convention, palette and interface language.
- Adjust geometry, typography, colors and staves in the settings panel.
- Custom palettes accept space-separated six-digit HEX colors.
- Export SVG or PNG, or print using Ctrl+P.
- Export/import settings as JSON. Appearance reset restores appearance defaults; factory reset also restores selections and clears the custom palette while retaining language.
- Settings are stored locally in the browser. Storage varies by browser and origin; use JSON for portable backups. Extreme dimensions may cause overlaps; music glyphs depend on installed fonts.
- Add palettes in `data/varikartat.js` using `duuri` and optional `molli` arrays. The menu is generated automatically.

### Development and AI involvement
This is a human-led, AI-assisted software project. The maintainer is responsible for the original concept, music-theoretical requirements, development direction and acceptance testing. OpenAI ChatGPT contributed substantially to design, implementation and documentation. The Human Involved badge is a self-declaration, not third-party certification. The code is released under the MIT License to the extent that licensable rights exist. The badge has separate terms; see NOTICE.md.
