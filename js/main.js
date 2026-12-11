const svg = document.getElementById("ympyra");
      const ns = "http://www.w3.org/2000/svg";

      const koko = asetukset.halkaisija;
      const keskus = koko / 2;

      svg.setAttribute("viewBox", `0 0 ${koko} ${koko}`);
      svg.style.background = asetukset.taustavari;

      
const ulko = asetukset.ulkosade;
      const sisa = asetukset.sisasade;
      const leveys = 360 / sektorit.length;

      // 1. Piirretään kvinttiympyrän sektorit ja tekstit

      sektorit.forEach((rivi, i) => {
        const [duuri, molli, duurivari, mollivari] = rivi;
        const kulma = -90 + i * leveys;

        sektori(sisa, ulko, kulma, leveys, duurivari);
        sektori(0, sisa, kulma, leveys, mollivari);

        teksti(
          duuri,
          (ulko + sisa) / 2,
          kulma,
          asetukset.duurifontti
        );

        teksti(
          molli,
          sisa * 0.75,
          kulma,
          asetukset.mollifontti
        );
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
