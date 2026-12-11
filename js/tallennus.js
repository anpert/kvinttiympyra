// ========================================
        // KUVAN TALLENTAMINEN
        // ========================================

        document.getElementById("pngKerroin").value =
            asetukset.tallennus.pngKerroin;


        function muodostaSVG() {

            const kopio = svg.cloneNode(true);

            kopio.setAttribute("xmlns", ns);
            kopio.setAttribute("width", koko);
            kopio.setAttribute("height", koko);

            kopio.style.removeProperty("background");

            if (!asetukset.tallennus.lapinakyvaTausta) {

                const tausta = document.createElementNS(ns, "rect");

                tausta.setAttribute("x", 0);
                tausta.setAttribute("y", 0);
                tausta.setAttribute("width", koko);
                tausta.setAttribute("height", koko);
                tausta.setAttribute("fill", asetukset.taustavari);

                kopio.insertBefore(tausta, kopio.firstChild);
            }

            return new XMLSerializer().serializeToString(kopio);
        }


        function lataaTiedosto(blob, tiedostonimi) {

            const url = URL.createObjectURL(blob);

            const linkki = document.createElement("a");

            linkki.href = url;
            linkki.download = tiedostonimi;

            document.body.appendChild(linkki);

            linkki.click();
            linkki.remove();

            setTimeout(() => URL.revokeObjectURL(url), 1000);
        }


        function tallennaSVG() {

            const sisalto = muodostaSVG();

            const blob = new Blob(
                [sisalto],
                { type: "image/svg+xml;charset=utf-8" }
            );

            lataaTiedosto(
                blob,
                asetukset.tallennus.tiedostonimi + ".svg"
            );
        }


        function tallennaPNG() {

            const kerroin = Number(
                document.getElementById("pngKerroin").value
            );

            const resoluutio = koko * kerroin;

            const blob = new Blob(
                [muodostaSVG()],
                { type: "image/svg+xml;charset=utf-8" }
            );

            const url = URL.createObjectURL(blob);
            const kuva = new Image();

            kuva.onload = function () {

                const canvas = document.createElement("canvas");

                canvas.width = resoluutio;
                canvas.height = resoluutio;

                const ctx = canvas.getContext("2d");

                ctx.drawImage(
                    kuva,
                    0,
                    0,
                    resoluutio,
                    resoluutio
                );

                URL.revokeObjectURL(url);

                canvas.toBlob(function (png) {

                    if (!png) {
                        alert("PNG-kuvan muodostaminen epäonnistui.");
                        return;
                    }

                    lataaTiedosto(
                        png,
                        asetukset.tallennus.tiedostonimi
                            + "_"
                            + resoluutio
                            + ".png"
                    );

                }, "image/png");
            };

            kuva.onerror = function () {

                URL.revokeObjectURL(url);

                alert("SVG-kuvan muuntaminen PNG-kuvaksi epäonnistui.");
            };

            kuva.src = url;
        }
