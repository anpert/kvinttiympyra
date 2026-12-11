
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
