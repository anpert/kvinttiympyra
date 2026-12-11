// Versioned, validated settings snapshots. Only UI-editable fields are imported.
const asetustenAvain = 'kvinttiympyra.asetukset';
function asetuskopio() {
    return { versio: 1, asetukset: Object.fromEntries(asetuskentat.map(([p]) => {
        const [o,k] = asetusKohde(p); return [p,o[k]];
    })), nakymat: asetukset.nakymat, savelnimisto: asetukset.savelnimisto,
    kieli: aktiivinenKieli, varikartta: aktiivinenVarikartta,
    omaVarisarja: [...omaVarisarja], viivastot: viivastotNakyvissa,
    pngKerroin: Number(document.getElementById('pngKerroin').value) };
}
function tarkistaAsetuskopio(s) {
    const hex = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
    if (!s || s.versio !== 1 || !s.asetukset ||
        !['duuriMolli','duurirengas','duuriympyra'].includes(s.nakymat) ||
        !Object.hasOwn(savelnimet,s.savelnimisto) || !tuettuKieli(s.kieli) ||
        !(s.varikartta === 'custom' || Object.hasOwn(varikartat,s.varikartta)) ||
        !Array.isArray(s.omaVarisarja) || !s.omaVarisarja.every(hex) ||
        (s.varikartta === 'custom' && !s.omaVarisarja.length) ||
        typeof s.viivastot !== 'boolean' || ![1,2,4].includes(s.pngKerroin)) throw Error('Invalid settings');
    for (const [p,t,min,max,step] of asetuskentat) {
        const v = s.asetukset[p];
        const ok = t === 'range' ? Number.isFinite(v) && v >= min && v <= max && Math.abs((v-min)/step-Math.round((v-min)/step)) < 1e-8 :
            t === 'checkbox' ? typeof v === 'boolean' : t === 'color' ? hex(v) :
            [...document.getElementById('asetus_'+p).options].some(o=>o.value===v);
        if (!ok) throw Error('Invalid field: '+p);
    }
    if (s.asetukset.sisasade > s.asetukset.ulkosade-20) throw Error('Invalid radii');
}
function otaAsetuskopio(s) {
    tarkistaAsetuskopio(s);
    for (const [p] of asetuskentat) { const [o,k] = asetusKohde(p); o[k]=s.asetukset[p]; }
    asetukset.nakymat=s.nakymat; asetukset.savelnimisto=s.savelnimisto;
    aktiivinenVarikartta=s.varikartta; omaVarisarja=[...s.omaVarisarja]; viivastotNakyvissa=s.viivastot;
    document.getElementById('nakymavalitsin').value=s.nakymat;
    document.getElementById('savelnimisto').value=s.savelnimisto;
    document.getElementById('varikartta').value=s.varikartta;
    document.getElementById('pngKerroin').value=s.pngKerroin;
    vaihdaKieli(s.kieli); synkronoiAsetuskentat(); piirraYmpyra();
}
function tallennaAsetuksetAutomaattisesti() {
    try { localStorage.setItem(asetustenAvain,JSON.stringify(asetuskopio())); }
    catch(e) { document.getElementById('asetustila').textContent=kaanna('storageError'); }
}
function vieAsetukset() {
    lataaTiedosto(new Blob([JSON.stringify(asetuskopio(),null,2)],{type:'application/json'}),'kvinttiympyra-asetukset.json');
}
async function tuoAsetukset(input) {
    const f=input.files[0]; if (!f) return;
    try { otaAsetuskopio(JSON.parse(await f.text())); tallennaAsetuksetAutomaattisesti(); }
    catch(e) { alert(kaanna('importError')); }
    finally { input.value=''; }
}
// Capture defaults before restoring any saved settings.
const tehdasasetukset = asetuskopio();
function palautaTehdasasetukset() {
    if (!confirm(kaanna('factoryConfirm'))) return;
    const oletukset = JSON.parse(JSON.stringify(tehdasasetukset));
    oletukset.kieli = aktiivinenKieli;
    otaAsetuskopio(oletukset);
    document.getElementById('omaVarikartta').value = '';
    document.getElementById('variVirhe').textContent = '';
    document.getElementById('asetustila').textContent = '';
    tallennaAsetuksetAutomaattisesti();
}
try { const s=localStorage.getItem(asetustenAvain); if(s) otaAsetuskopio(JSON.parse(s)); }
catch(e) { document.getElementById('asetustila').textContent=kaanna('importError'); }
// Save after existing UI handlers, including dialog apply and reset.
document.addEventListener('change',tallennaAsetuksetAutomaattisesti);
document.addEventListener('click',tallennaAsetuksetAutomaattisesti);
document.getElementById('asetuskentat').addEventListener('input',tallennaAsetuksetAutomaattisesti);
