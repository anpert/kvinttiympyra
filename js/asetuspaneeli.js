const asetuskentat = [["ulkosade", "range", 200, 430, 1], ["sisasade", "range", 40, 379, 1], ["duurifontti", "range", 12, 65, 1], ["mollifontti", "range", 10, 55, 1], ["fontti", "select"], ["automaattinenTekstivari", "checkbox"], ["tekstivari", "color"], ["taustavari", "color"], ["reunavari", "color"], ["reunapaksuus", "range", 0, 8, 0.5], ["nuottiviivasto.sade", "range", 300, 480, 1], ["nuottiviivasto.leveys", "range", 60, 140, 1], ["nuottiviivasto.viivavali", "range", 5, 14, 1], ["nuottiviivasto.kierto", "range", -180, 180, 1], ["nuottiviivasto.tangentiaalinen", "checkbox"], ["enharmoniset.nayta", "checkbox"], ["enharmoniset.asettelu", "select"], ["enharmoniset.etaisyys", "range", 20, 90, 1], ["tallennus.lapinakyvaTausta", "checkbox"]];
const ulkoasunOletukset = JSON.parse(JSON.stringify(asetukset));
function asetusKohde(polku, juuri = asetukset) {
    const osat = polku.split(".");
    const avain = osat.pop();
    return [osat.reduce((o,k)=>o[k],juuri),avain];
}
function synkronoiAsetuskentat() {
    for (const [polku,tyyppi] of asetuskentat) {
        const [o,k] = asetusKohde(polku);
        const el = document.getElementById("asetus_"+polku);
        if (polku === "sisasade") el.max = asetukset.ulkosade-20;
        if (tyyppi === "checkbox") el.checked = o[k];
        else el.value = o[k];
        if (tyyppi === "range") el.nextElementSibling.textContent = o[k];
        if (polku === "tekstivari") el.disabled = asetukset.automaattinenTekstivari;
    }
}
function rakennaAsetuspaneeli() {
    const alue = document.getElementById("asetuskentat");
    for (const [polku,tyyppi,min,max,step] of asetuskentat) {
        const rivi = document.createElement("label");
        const nimi = document.createElement("span");
        nimi.dataset.i18n = "setting_"+polku;
        nimi.textContent = kaanna(nimi.dataset.i18n);
        const el = document.createElement(tyyppi === "select" ? "select" : "input");
        el.id = "asetus_"+polku;
        if (tyyppi === "select") {
            const vaihtoehdot = polku === "fontti" ? ["Arial","Verdana","Georgia","Times New Roman","Courier New"] : ["paallekkain","vierekkain","eriKehilla"];
            vaihtoehdot.forEach((v,i)=>{
                const opt = new Option(v,v);
                if (polku !== "fontti") {opt.dataset.i18n = ["stacked","sideBySide","differentRadii"][i]; opt.textContent = kaanna(opt.dataset.i18n);}
                el.add(opt);
            });
        } else el.type = tyyppi;
        if (tyyppi === "range") {el.min=min;el.max=max;el.step=step;}
        rivi.append(nimi,el);
        if (tyyppi === "range") rivi.append(document.createElement("output"));
        el.addEventListener("input",()=>{
            const [o,k] = asetusKohde(polku);
            o[k] = tyyppi === "checkbox" ? el.checked : tyyppi === "range" ? Number(el.value) : el.value;
            asetukset.sisasade = Math.min(asetukset.sisasade,asetukset.ulkosade-20);
            synkronoiAsetuskentat();
            piirraYmpyra();
        });
        alue.append(rivi);
    }
    synkronoiAsetuskentat();
}
function palautaUlkoasu() {
    for (const [polku] of asetuskentat) {
        const [o,k] = asetusKohde(polku);
        const [d,dk] = asetusKohde(polku,ulkoasunOletukset);
        o[k] = d[dk];
    }
    synkronoiAsetuskentat();
    piirraYmpyra();
}
rakennaAsetuspaneeli();
piirraYmpyra();
