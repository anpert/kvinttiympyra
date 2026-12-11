function piirraNuottiviivasto(
    kulma,
    etumerkit = 0,
    dx = 0,
    dy = 0,
    sadeMuutos = 0,
    skaala = 1
) {
    const n = asetukset.nuottiviivasto;

    if (!n.nayta) return;

    const [px, py] = piste(n.sade + sadeMuutos, kulma);
    const x = px + dx;
    const y = py + dy;

    let kierto = n.kierto;

    if (n.tangentiaalinen) {
        kierto += kulma + 90;

        if (kulma > 0 && kulma < 180) {
            kierto += 180;
        }
    }

    const ryhma = elementti("g", {
        class: "nuottiviivasto",
        transform: `
            translate(${x}, ${y})
            rotate(${kierto})
            scale(${skaala})
        `
    });

    function osa(nimi, ominaisuudet) {
        const e = document.createElementNS(ns, nimi);

        for (const [avain, arvo] of Object.entries(ominaisuudet)) {
            e.setAttribute(avain, arvo);
        }

        ryhma.appendChild(e);
        return e;
    }

    const korkeus = 4 * n.viivavali;
    const marginaali = n.taustamarginaali;

    // Viivaston tausta
    osa("rect", {
        x: -n.leveys / 2 - marginaali,
        y: -korkeus / 2 - marginaali,
        width: n.leveys + 2 * marginaali,
        height: korkeus + 2 * marginaali,
        fill: n.taustavari
    });

    // Viisi nuottiviivaa
    for (let i = 0; i < 5; i++) {
        const y = (i - 2) * n.viivavali;

        osa("line", {
            x1: -n.leveys / 2,
            x2: n.leveys / 2,
            y1: y,
            y2: y,
            stroke: n.viivavari,
            "stroke-width": n.viivapaksuus
        });
    }

    // G-avain
    if (n.avain === "G") {
        const ax = -n.leveys / 2 + n.avainX;
        const ay = n.viivavali + n.avainY;

        const avain = osa("text", {
            x: ax,
            y: ay,
            "font-size": n.avainkoko,
            "font-family": "Segoe UI Symbol",
            "dominant-baseline": "central",
            transform: `rotate(${n.avainKierto}, ${ax}, ${ay})`,
            fill: n.avainvari
        });

        avain.textContent = "𝄞";
    }

    // Etumerkkien korkeudet G-avaimella
    const ylennykset = [
        -2, -0.5, -2.5, -1, 0.5, -1.5, 0
    ];

    const alennukset = [
        0, -1.5, 0.5, -1, 1, -0.5, 1.5
    ];

    const sijainnit = etumerkit > 0
        ? ylennykset
        : alennukset;

    const maara = Math.abs(etumerkit);

    // Kaksoisylennykset ja kaksoisalennukset
    const kaksoismerkit = Math.max(0, maara - 7);
    const merkkeja = Math.min(maara, 7);

    for (let i = 0; i < merkkeja; i++) {

        // Teoreettisissa sävellajeissa kaksoismerkit
        // sijoitetaan ennen yksinkertaisia merkkejä.
        const kaksois = i < kaksoismerkit;

        let merkki;

        if (etumerkit > 0) {
            merkki = kaksois ? "𝄪" : "♯";
        } else {
            merkki = kaksois ? "𝄫" : "♭";
        }

        const x = -n.leveys / 2
            + n.etumerkkiX
            + i * n.etumerkkiVali;

        const y = sijainnit[i] * n.viivavali + (etumerkit > 0 ? n.ylennysY : n.alennusY);

        const e = osa("text", {
            x: x,
            y: y,
            "font-size": n.etumerkkiKoko,
            "font-family": "Segoe UI Symbol",
            "text-anchor": "middle",
            "dominant-baseline": "central",
            fill: n.etumerkkiVari
        });

        e.textContent = merkki;
    }
}
