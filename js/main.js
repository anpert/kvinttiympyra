const svg = document.getElementById("ympyra");
const ns = "http://www.w3.org/2000/svg";
const koko = asetukset.halkaisija;
const keskus = koko / 2;
svg.setAttribute("viewBox", `0 0 ${koko} ${koko}`);
svg.style.background = asetukset.taustavari;

function piirraYmpyra() {
    svg.replaceChildren();
    svg.style.background = asetukset.taustavari;
    const ulko = asetukset.ulkosade;
    const sisa = asetukset.sisasade;
    const leveys = 360 / sektorit.length;
    const nakymat = asetukset.nakymat;
    const mollit = nakymat === "duuriMolli";
    const sisaraja = nakymat === "duuriympyra" ? 0 : sisa;
    sektorit.forEach((rivi, i) => {
        const [, , duurivari, mollivari] = rivi;
        const [duuri, molli] = savelnimet[asetukset.savelnimisto][i];
        const kulma = -90 + i * leveys;
        sektori(sisaraja, ulko, kulma, leveys, duurivari, "duuri", i);
        if (mollit) sektori(0, sisa, kulma, leveys, mollivari, "molli", i);
        teksti(duuri, nakymat === "duuriympyra" ? ulko * 0.75 : (ulko + sisa) / 2, kulma, asetukset.duurifontti, "duuri", i);
        if (mollit) teksti(molli, sisa * 0.75, kulma, asetukset.mollifontti, "molli", i);
    });
      // 2. Piirretään nuottiviivastot

      sektorit.forEach((rivi, i) => {
        const kulma = -90 + i * leveys;
        const etumerkit = rivi[4];
        const e = asetukset.enharmoniset;

        if (etumerkit.length === 1 || !e.nayta) {
          piirraNuottiviivasto(kulma, etumerkit[0]);
          return;
        }

        const d = e.etaisyys;

        switch (e.asettelu) {
          case "paallekkain":

            piirraNuottiviivasto(
              kulma, etumerkit[0],
              0, -d / 2
            );

            piirraNuottiviivasto(
              kulma, etumerkit[1],
              0, d / 2, 0, e.toinenKoko
            );

            break;

          case "vierekkain":

            piirraNuottiviivasto(
              kulma, etumerkit[0],
              -d / 2, 0
            );

            piirraNuottiviivasto(
              kulma, etumerkit[1],
              d / 2, 0, 0, e.toinenKoko
            );

            break;

          case "eriKehilla":

            piirraNuottiviivasto(
              kulma, etumerkit[0],
              0, 0, -d / 2
            );

            piirraNuottiviivasto(
              kulma, etumerkit[1],
              0, 0, d / 2, e.toinenKoko
            );

            break;

          default:

            piirraNuottiviivasto(kulma, etumerkit[0]);
        }
      });

    paivitaVarit();
    paivitaViivastot();
}
