const kieliavain = "kvinttiympyra.kieli";
function tuettuKieli(kieli) {
    return typeof kieli === "string" && Object.hasOwn(kielet, kieli);
}
function aloituskieli() {
    try {
        const tallennettu = localStorage.getItem(kieliavain);
        if (tuettuKieli(tallennettu)) return tallennettu;
    } catch (virhe) { /* Tallennus ei aina ole käytettävissä. */ }
    const selain = (navigator.language || "en").toLowerCase().split("-")[0];
    return tuettuKieli(selain) ? selain : "en";
}
let aktiivinenKieli = aloituskieli();
function kaanna(avain) {
    return kielet[aktiivinenKieli][avain] ?? kielet.en[avain] ?? avain;
}
function vaihdaKieli(kieli, tallenna = true) {
    aktiivinenKieli = tuettuKieli(kieli) ? kieli : "en";
    document.documentElement.lang = aktiivinenKieli;
    document.querySelectorAll("[data-i18n]").forEach(el => {
        el.textContent = kaanna(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-label]").forEach(el => {
        el.setAttribute("aria-label", kaanna(el.dataset.i18nLabel));
    });
    document.getElementById("kielivalitsin").value = aktiivinenKieli;
    const virhe = document.getElementById("variVirhe");
    if (virhe.textContent) virhe.textContent = kaanna("invalid");
    paivitaViivastot();
    if (tallenna) {
        try { localStorage.setItem(kieliavain, aktiivinenKieli); }
        catch (virhe) { /* Kielen vaihto toimii ilman tallennusta. */ }
    }
}
