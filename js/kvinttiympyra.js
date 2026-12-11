function elementti(nimi, ominaisuudet) {
        const e = document.createElementNS(ns, nimi);

        for (const [avain, arvo] of Object.entries(ominaisuudet)) {
          e.setAttribute(avain, arvo);
        }

        svg.appendChild(e);
        return e;
      }

      function piste(sade, kulma) {
        const rad = (kulma * Math.PI) / 180;

        return [keskus + sade * Math.cos(rad), keskus + sade * Math.sin(rad)];
      }

      function sektori(r1, r2, kulma, leveys, vari, tyyppi, indeksi) {
        const a = kulma - leveys / 2;
        const b = kulma + leveys / 2;

        const p1 = piste(r2, a);
        const p2 = piste(r2, b);
        const p3 = piste(r1, b);
        const p4 = piste(r1, a);

        let d = `
        M ${p1.join(" ")}
        A ${r2} ${r2} 0 0 1 ${p2.join(" ")}
        L ${p3.join(" ")}
    `;

        if (r1 > 0) {
          d += `
            A ${r1} ${r1} 0 0 0 ${p4.join(" ")}
        `;
        }

        d += " Z";

       elementti("path", {
            class: "varisektori",
            "data-tyyppi": tyyppi,
            "data-indeksi": indeksi,
          d: d,
          fill: vari,
          stroke: asetukset.reunavari,
          "stroke-width": asetukset.reunapaksuus,
        });
      }

      function teksti(sisalto, sade, kulma, fonttikoko, tyyppi, indeksi) {
        const [x, y] = piste(sade, kulma);

        const e = elementti("text", {
          class: "savelnimi",
          "data-tyyppi": tyyppi,
          "data-indeksi": indeksi,
          x: x,
          y: y,
          "text-anchor": "middle",
          "dominant-baseline": "central",
          "font-family": asetukset.fontti,
          "font-size": fonttikoko,
          fill: asetukset.tekstivari,
        });

        e.textContent = sisalto;
      }
