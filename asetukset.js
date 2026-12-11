const asetukset = {
    halkaisija: 1100,
    ulkosade: 380,
    sisasade: 260,

    taustavari: "#ffffff",
    reunavari: "#222222",
    reunapaksuus: 2,

    fontti: "Arial",
    duurifontti: 40,
    mollifontti: 30,
    tekstivari: "#000000",

    nuottiviivasto: {
        nayta: true,
        sade: 470,
        leveys: 110,
        viivavali: 9,
        viivapaksuus: 1,
        viivavari: "#000000",
        taustavari: "#ffffff",
        taustamarginaali: 5,
        kierto: 0,
        tangentiaalinen: false,

        avain: "G",
        avainkoko: 46,
        avainvari: "#000000",
        avainX: 3,
        avainY: -14,
        // nuottiavaimen kierto
        avainKierto: 5,

        etumerkkiKoko: 23,
        //  nuottiavaimen ja ensimmäisen etumerkin välinen etäisyys
        etumerkkiX: 31,
        // etumerkkien pystysäätö
        ylennysY: -3,
        alennusY: -5,
        etumerkkiVali: 10,
        etumerkkiVari: "#000000"
    },

    enharmoniset: {
        nayta: true,
        asettelu: "paallekkain",
        etaisyys: 60,
        toinenKoko: 1.0
    },

    tallennus: {
        tiedostonimi: "kvinttiympyra",
        pngKerroin: 2,
        lapinakyvaTausta: false
    }
};

const sektorit = [
    // Duuri, molli, duurivari, mollivari, etumerkit

    ["C",      "Am",  "#ef5555", "#eed74b", [0]],
    ["G",      "Em",  "#f18348", "#a9d85b", [1]],
    ["D",      "Hm",  "#f5b64a", "#61cb72", [2]],
    ["A",      "F♯m", "#eed74b", "#49b9aa", [3]],
    ["E",      "C♯m", "#a9d85b", "#54b9db", [4]],
    ["H",      "G♯m", "#61cb72", "#648de0", [5]],
    ["F♯/G♭",  "D♯m", "#49b9aa", "#9579d5", [6, -6]],
    ["D♭/Cis", "Bm",  "#54b9db", "#c479cf", [-5, 7]],
    ["A♭/Gis", "Fm",  "#648de0", "#e981b2", [-4, 8]],
    ["E♭/Dis", "Cm",  "#9579d5", "#ef5555", [-3, 9]],
    ["B",      "Gm",  "#c479cf", "#f18348", [-2]],
    ["F",      "Dm",  "#e981b2", "#f5b64a", [-1]]
];

const varikartat = {
    sininen: "#a4b9d1 #b1c5db #bfd0e1 #cddbe8 #dbe5ef #e7eef5 #d5e2ef #c5d5e6 #b5c8dc #a5bbd3 #95aec9 #89a3c0",
    pastelli: "#e8b8b8 #e9c5ad #ecd6ad #e9e4b4 #d3e2b5 #b9dbbf #b2dcd7 #b7d9eb #bfc9ea #d0c0e8 #dfbde0 #e8bed0",
    harmaa: "#b0b0b0 #bcbcbc #c8c8c8 #d4d4d4 #e0e0e0 #ececec #e0e0e0 #d4d4d4 #c8c8c8 #bcbcbc #b0b0b0 #a4a4a4",
    mustavalkoinen: "#ffffff"
};

// ========================================
// VÄRIKARTAT
// ========================================

let aktiivinenVarikartta = "alkuperainen";
let omaVarisarja = [];

function vaihdaVarikartta() {

    const valinta =
        document.getElementById("varikartta").value;

    if (valinta === "custom") {
        document.getElementById("variDialogi").showModal();
        return;
    }

    aktiivinenVarikartta = valinta;

    paivitaVarit();
}


function paivitaVarit() {

    const polut =
        svg.querySelectorAll(".varisektori");

    let varit = [];

    if (aktiivinenVarikartta === "custom") {

        varit = omaVarisarja;

    } else if (aktiivinenVarikartta !== "alkuperainen") {

        varit = varikartat[aktiivinenVarikartta]
            .trim()
            .split(/\s+/);
    }

    sektorit.forEach((rivi, i) => {

        let duurivari;
        let mollivari;

        if (aktiivinenVarikartta === "alkuperainen") {

            duurivari = rivi[2];
            mollivari = rivi[3];

        } else {

            duurivari = varit[i % varit.length];
            mollivari = vaalennaVari(duurivari, 25);
        }

        polut[i * 2].setAttribute("fill", duurivari);
        polut[i * 2 + 1].setAttribute("fill", mollivari);
    });
}


function vaalennaVari(vari, prosentti) {

    const kerroin = prosentti / 100;

    const rgb = [1, 3, 5].map(i => {

        const arvo = parseInt(
            vari.substring(i, i + 2), 16
        );

        return Math.round(
            arvo + (255 - arvo) * kerroin
        );
    });

    return "#" + rgb.map(arvo =>
        arvo.toString(16).padStart(2, "0")
    ).join("");
}


function kaytaOmaaVarikarttaa() {

    const teksti =
        document.getElementById("omaVarikartta").value;

    const varit = teksti.trim().split(/\s+/);

    const kelvollinen = varit.every(vari =>
        /^#[0-9a-fA-F]{6}$/.test(vari)
    );

    if (!kelvollinen) {

        document.getElementById("variVirhe").textContent =
            "Tarkista HEX-värikoodit.";

        return;
    }

    omaVarisarja = varit;
    aktiivinenVarikartta = "custom";

    document.getElementById("variVirhe").textContent = "";
    document.getElementById("variDialogi").close();

    paivitaVarit();
}


async function lueVarikartta(input) {

    const tiedosto = input.files[0];

    if (!tiedosto) return;

    document.getElementById("omaVarikartta").value =
        await tiedosto.text();

    input.value = "";
}


function peruVarikartta() {

    document.getElementById("variDialogi").close();

    document.getElementById("varikartta").value =
        aktiivinenVarikartta;
}

document.getElementById("variDialogi")
    .addEventListener("cancel", peruVarikartta);