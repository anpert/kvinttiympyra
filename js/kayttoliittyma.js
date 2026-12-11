function kontrastivari(hex) {
    const rgb = [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)/255)
        .map(v => v <= 0.04045 ? v/12.92 : ((v+0.055)/1.055)**2.4);
    const l = 0.2126*rgb[0]+0.7152*rgb[1]+0.0722*rgb[2];
    return l > Math.sqrt(0.0525)-0.05 ? "#000000" : "#ffffff";
}
let viivastotNakyvissa = asetukset.nuottiviivasto.nayta;

        function vaihdaViivastot() {

            viivastotNakyvissa = !viivastotNakyvissa;
            paivitaViivastot();
        }

        function paivitaViivastot() {

            document.querySelectorAll(".nuottiviivasto")
                .forEach(viivasto => {
                    viivasto.style.display =
                        viivastotNakyvissa ? "" : "none";
                });

            document.getElementById("viivastoPainike").textContent =
                viivastotNakyvissa
                    ? kaanna("hide")
                    : kaanna("show");
}



    
let aktiivinenVarikartta = "alkuperainen";
let omaVarisarja = [];

function vaihdaVarikartta() {
    const valinta = document.getElementById("varikartta").value;
    if (valinta === "custom") {
        muokkaaVarikarttaa();
        return;
    }
    aktiivinenVarikartta = valinta;
    paivitaVarit();
}

function paivitaVarit() {
    const polut = svg.querySelectorAll(".varisektori");
    let varit = [];
    if (aktiivinenVarikartta === "custom") {
        varit = omaVarisarja;
    } else if (aktiivinenVarikartta !== "alkuperainen") {
        varit = varikartat[aktiivinenVarikartta].duuri;
    }
    polut.forEach(polku => {
        const i = Number(polku.dataset.indeksi);
        const rivi = sektorit[i];
        let duurivari;
        let mollivari;
        if (aktiivinenVarikartta === "alkuperainen") {
            duurivari = rivi[2];
            mollivari = rivi[3];
        } else {
            duurivari = varit[i % varit.length];
            const mollit = varikartat[aktiivinenVarikartta]?.molli;
            mollivari = mollit?.length ? mollit[i % mollit.length] : vaalennaVari(duurivari, 25);
        }
        const vari = polku.dataset.tyyppi === "duuri" ? duurivari : mollivari;
        polku.setAttribute("fill", vari);
        const nimi = svg.querySelector(`.savelnimi[data-tyyppi="${polku.dataset.tyyppi}"][data-indeksi="${i}"]`);
        if (nimi) nimi.setAttribute("fill", asetukset.automaattinenTekstivari ? kontrastivari(vari) : asetukset.tekstivari);
    });
}

function vaalennaVari(vari, prosentti) {
    const kerroin = prosentti / 100;
    const rgb = [1, 3, 5].map(i => {
        const arvo = parseInt(vari.substring(i, i + 2), 16);
        return Math.round(arvo + (255 - arvo) * kerroin);
    });
    return "#" + rgb.map(arvo => arvo.toString(16).padStart(2, "0")).join("");
}

function kaytaOmaaVarikarttaa() {
    const teksti = document.getElementById("omaVarikartta").value;
    const varit = teksti.trim().split(/\s+/);
    const kelvollinen = varit.every(vari => /^#[0-9a-fA-F]{6}$/.test(vari));
    if (!kelvollinen) {
        document.getElementById("variVirhe").textContent = kaanna("invalid");
        return;
    }
    omaVarisarja = varit;
    aktiivinenVarikartta = "custom";
    document.getElementById("varikartta").value = "custom";
    document.getElementById("variVirhe").textContent = "";
    document.getElementById("variDialogi").close();
    paivitaVarit();
}

async function lueVarikartta(input) {
    const tiedosto = input.files[0];
    if (!tiedosto) return;
    document.getElementById("omaVarikartta").value = await tiedosto.text();
    input.value = "";
}

function peruVarikartta() {
    document.getElementById("variDialogi").close();
    document.getElementById("varikartta").value = aktiivinenVarikartta;
}

document.getElementById("variDialogi").addEventListener("cancel", peruVarikartta);

function muokkaaVarikarttaa() {
    const dialogi = document.getElementById("variDialogi");
    document.getElementById("omaVarikartta").value = omaVarisarja.join(" ");
    document.getElementById("variVirhe").textContent = "";
    if (!dialogi.open) dialogi.showModal();
}

function vaihdaNakymat() {
    asetukset.nakymat = document.getElementById("nakymavalitsin").value;
    piirraYmpyra();
}

function vaihdaSavelnimisto() {
    asetukset.savelnimisto = document.getElementById("savelnimisto").value;
    piirraYmpyra();
}

document.getElementById("savelnimisto").value = asetukset.savelnimisto;
document.getElementById("nakymavalitsin").value = asetukset.nakymat;
piirraYmpyra();

rakennaVarikarttavalikko();
vaihdaKieli(aktiivinenKieli, false);

function rakennaVarikarttavalikko() {
    const valikko = document.getElementById("varikartta");
    valikko.replaceChildren();
    for (const [id, kartta] of Object.entries(varikartat)) {
        const opt = new Option(kartta.nimiavain ? kaanna(kartta.nimiavain) : kartta.nimi, id);
        if (kartta.nimiavain) opt.dataset.i18n = kartta.nimiavain;
        valikko.add(opt);
    }
    const oma = new Option(kaanna("custom"), "custom");
    oma.dataset.i18n = "custom";
    valikko.add(oma);
    valikko.value = aktiivinenVarikartta;
}
