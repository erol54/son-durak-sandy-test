/* Oyun motoru: story.js içindeki senaryoyu okur ve oynatır. */
{
const $ = i => document.getElementById(i);
const KEY = "sandytest-kayit", GKEY = "sandytest-galeri", AKEY = "sandytest-ayar", YKEY = "sandytest-yuva-", BKEY = "sandytest-bolum", OKEY = "sandytest-okunan", EKEY = "sandytest-onceki", YUVA = 6;
const oku = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

// senaryoyu sahnelere ayır
const SAHNE = {}; let cur;
for (let l of STORY.split("\n")) { l = l.trim(); if (!l) continue; if (l.startsWith("# ")) SAHNE[cur = l.slice(2)] = []; else SAHNE[cur].push(l); }

// ilerleme çubuğu: sahnenin baştan uzaklığı ile sona uzaklığı. Yalnız bulunduğun yere bakar, bu yüzden hiçbir yerde takılmaz ve hep ileri gider.
const BOY = {}, ONCE = {}, SONRA = {}, KOMSU = {};
for (const [id, L] of Object.entries(SAHNE)) { BOY[id] = 0; KOMSU[id] = new Set(); for (const l of L) { const t = l.replace(/^\[.*?\]\s*/, ""); if (t.startsWith("? ")) KOMSU[id].add(t.split(" -> ")[1].split(";")[0].trim()); else if (t.startsWith("-> ")) KOMSU[id].add(t.slice(3).trim()); else if (t[0] !== "@") BOY[id] += l[0] === "[" ? .4 : 1; } }
{ const sira = [], hal = {}, GERI = {}; (function gez(id) { hal[id] = 1; for (const k of KOMSU[id]) { if (hal[k] === 1) { KOMSU[id].delete(k); GERI[id] = k; } else if (!hal[k]) gez(k); } hal[id] = 2; sira.push(id); })("basla"); // akşam seçimi ve yan sahneler geldikleri yere döner: kalan yolları döndükleri sahneninkidir
  for (const tur of [1, 2]) { const o = { ...SONRA }; for (const id of sira) SONRA[id] = BOY[id] + Math.max(tur === 2 && !KOMSU[id].size && GERI[id] ? o[GERI[id]] : 0, ...[...KOMSU[id]].map(k => SONRA[k])); }
  ONCE.basla = 0; for (const id of sira.reverse()) for (const k of KOMSU[id]) ONCE[k] = Math.max(ONCE[k] || 0, ONCE[id] + BOY[id]); }
// kısa bir dalda satırlar daha hızlı ilerler; böylece dallar birleşirken çubuk ne takılır ne sıçrar
const ARA = id => KOMSU[id].size ? Math.min(...[...KOMSU[id]].map(k => ONCE[k])) - ONCE[id] : BOY[id];
function yuzde(s = S, ince) { if (s.bitti) return 100; let o = (ONCE[s.id] || 0) + ARA(s.id) * Math.min(1, s.i / (SAHNE[s.id].length || 1)); if (s.v.ilkaksam) o = Math.max(o, ONCE.amila_mesaj); const t = Math.max(o, (ONCE[s.id] || 0) + SONRA[s.id]); const y = 100 * o / (t || 1); s.iler = Math.max(s.iler || 0, Math.min(99, y)); return ince ? s.iler : Math.floor(s.iler); }
// Oyuncunun kendi bulduğu izler; "Babamın izi" penceresinde görünür
const IPUC = {
  ip_foto: ["Resmin arkası", "Babamın resminin arkasında “Sandy, 2012. S.C. ile.” yazıyor."],
  ip_motel: ["Cuma telefonları", "Babam altı ay boyunca her cuma bu motelden bizi aramış."],
  ip_simon: ["Simon'un yalanı", "Simon babamı tanımadığını söyledi. Elleri ve garajın duvarı başka şey söylüyor."],
  ip_kursun: ["Kapıdaki delik", "Deponun kapısının iç yüzünde bir kurşun deliği var. Bize iş kazası denmişti."],
  ip_varil: ["Varil kapağı", "Kullanılmayan deponun arkasında taze kamyon izleri ve “KANE MADENCİLİK” yazılı bir kapak vardı."],
  ip_cip: ["Siyah cip", "Boş bir depoyu geceleri hâlâ biri kolluyor."],
  ip_sayfa: ["Kesilen sayfa", "2013 gazetesinin o haftası jiletle kesilmiş. Ciltleri en son Kane Vakfı almış."],
  ip_serif: ["Şerif Kane", "Babam öldüğünde kasabanın şerifi Victor Kane'miş. Kaza açıklamasını o yapmış."],
  ip_defter: ["Kayıp defter", "Babam sürekli küçük bir deftere yazıyormuş. Eşyalarının arasından çıkmadı. Kane hâlâ onu arıyor olabilir."],
  ip_rapor: ["Eksik rapor", "Ölüm raporu iki sayfa. Dosyada yalnız ilki var."],
  ip_rapor2: ["Raporun ikinci sayfası", "“Göğüste tek kurşun yarası.” Altında Şerif V. Kane'in imzası var."],
  ip_kart: ["Kane'in kartı", "Kane oda numaramı biliyordu. Hoş geldin kartını kendi eliyle yazmış."],
  ip_imza: ["Aynı imza", "Karttaki el yazısı, akademi kurulundaki ret imzasıyla aynı."],
  ip_foto2: ["Üç kişilik fotoğraf", "Eski bir fotoğrafta, deponun önünde duranlardan biri babama benziyor."],
  ip_walt: ["Verandadaki adam", "Walt eskiden verandasında benim gibi duran birini hatırlıyor."],
  ip_tas: ["Camdan giren taş", "“Baban gibi yapma” yazıyordu. Yazan, babamın ne yaptığını biliyor."],
  ip_kayit: ["Gece 02.10", "Dana'nın kaydındaki ses “Depodayım. Acele edin.” diyordu. Ses tanıdıktı."],
  ip_yukari: ["“Yukarı baksınlar”", "Babam Tommy'nin annesine “Bir şey olursa yukarı baksınlar” demiş."],
  ip_ok: ["Duvardaki ok", "Depo duvarına “E.C.” ve yukarıyı gösteren bir ok kazınmış. Ucunda gökyüzü ve su kulesi var."],
  ip_lydia: ["Lydia'nın listesi", "Lydia hangi varilin hangi gece gömüldüğünü bir peçeteye yazdı."]
};
const PUAN = { para: "Para", vicdan: "Vicdan", saygi: "Saygı", dost: "Dostluk" };
const EK = { june: ["June'u", "June'a", "June'un", "June'la", "June'dan"], vera: ["Mady'yi", "Mady'ye", "Mady'nin", "Mady'yle", "Mady'den"], daniel: ["Daniel'ı", "Daniel'a", "Daniel'ın", "Daniel'la", "Daniel'dan"], dana: ["Dana'yı", "Dana'ya", "Dana'nın", "Dana'yla", "Dana'dan"], amila: ["Amila'yı", "Amila'ya", "Amila'nın", "Amila'yla", "Amila'dan"] };
const dolar = n => (n || 0).toLocaleString("tr-TR") + " $", deger = (k, n) => k === "para" ? dolar(n) : n || 0;
const BASARIM = [
  ["Aşağı bakma", "Su kulesine kendin çıktın.", v => v.cesur],
  ["Çan sesi", "Yangında herkesi kurtardın.", v => v.herkes],
  ["Ortak", "Sevgilinle güveniniz sarsılmadı.", v => ILISKI.oku(S, "guven") >= 8 && v.ask !== "bitti" && v.ask !== "yok"],
  ["Yemin", "Kimseye âşık olmadan sona ulaştın.", v => v.ask === "yok"],
  ["Aynı kapı", "İhanetin iki tarafını da yaşadın.", v => v.aldattin && v.ihanet],
  ["İkinci bardak", "Giden, geri döndü.", v => v.baris],
  ["Üç imza", "Zor gününde dostunu yarı yolda bırakmadın, o da hayatta.", v => v.ryandost && !v.ryanoldu],
  ["Özür dilerim", "Birinin kapısını çalıp özür diledin.", v => v.s_ozur_ryan || v.s_ozur_tommy || v.s_ozur_walt || v.s_ozur_vera],
  ["Herkesin dostu", "Beş kişiyle ilişkin “Çok iyi” oldu.", () => ILISKI.taninan(S).filter(i => ILISKI.durum(S, i).n === 5).length >= 5],
  ["Dürüst ağız", "Hiç yalan söylemeden bitirdin.", () => !(S.iz || []).some(x => x.t === "yalan")],
  ["Babanın izi", "Gerçeği kimse söylemeden kendin buldun.", v => v.cozdu],
  ["Boş cep", "Oyunu cebinde 3.000 dolardan az parayla bitirdin.", v => v.para < 3000],
  ["Altı numara", "Bir yabancıyla tek bir gece geçirdin.", v => v.yabancigece]
];

let S = null, yazi = 0, tam = "", hazir = [], otoZ = 0;
const AYAR = { hiz: "2", boyut: "2", parlak: 100, efekt: true, kamera: true, oto: false, sure: "35", kufur: false, muzik: 50, ses: 70, bildirim: true, otohiz: "2", sessiz: false, cinsel: true, karakter: "gercek", ekran: "oto", mini: true };
const AYAR0 = { ...AYAR }; Object.assign(AYAR, oku(AKEY));
// daha önce okunmuş satırlar: ikinci oynayışta "Okunanı geç" bunların üstünden atlar
const OKUNAN = new Set(oku(OKEY) || []); let okunanZ = 0, atliyor = false;
const ozet = l => { let h = 5381; for (let i = 0; i < l.length; i++) h = h * 33 + l.charCodeAt(i) | 0; return h; };
function okundu(h) { if (OKUNAN.has(h)) return; OKUNAN.add(h); clearTimeout(okunanZ); okunanZ = setTimeout(() => yaz(OKEY, [...OKUNAN]), 1500); }
const G = () => oku(GKEY) || { son: [], bas: [] };

const { parca } = ILISKI, kosul = t => ILISKI.kosul(t, S), uygun = q => ILISKI.uygun(q, S);
const KUFUR = /(?<![\p{L}])(siktir|sikti\p{L}*|orospu|piç|şerefsiz\p{L}*|götü|düzdü\p{L}*|düzüyorum|boktan|lan|lanet)(?![\p{L}])/giu;
// Kadın oynarken arkadaşlar Adriana ve Valerie, sevgili adayları Jake, Mason ve Dean'dir; ilk aşk Logan seçildiyse onun ve çevresinin adı da değişir. Ekler yeni ada göre kurulur.
const CEV = { ryan: ["Adriana", "adriana"], samuel: ["Valerie", "valerie"], amila: ["Logan", "ben"], kyle: ["Kylie", "kylie"], derek: ["Delia", "delia"], june: ["Jake", "jake"], vera: ["Mason", "mason"], dana: ["Dean", "dean"] };
// Erkek oynarken kasabanın doktoru Daniela'dır.
const CEV_E = { daniel: ["Daniela", "daniela"] };
// Kadınla başlayan yeni oyunlarda kötü karakter Laura, kocası Victor'dır (laura.js)
const CEV_L = { kane: ["Kane", "lydia"], lydia: ["Lydia", "kane"] };
const cevKisi = k => S?.v?.laura && CEV_L[k] ? CEV_L[k] : S?.v?.cins !== "k" ? (S && CEV_E[k]) || null : CEV[k] && (k === "ryan" || k === "samuel" || S.v.ilk === "logan") ? CEV[k] : null;
const adi = k => { if (S?.v?.laura && k === "lydia") return "Victor:o"; const c = cevKisi(k)?.[1] || k; return c === "ben" ? "Logan:a" : ADLAR.sabit(c, S?.ad); };
const cevir = s => { if (typeof s !== "string") return s; const l = S?.v?.laura; if (l) s = lauraCevir(s); s = ADLAR.cevir(S?.v?.cins === "k" ? erkekCevir(s) : s, adi); return ADLAR.soyadCevir(l ? lauraSon(s) : s, S?.soyad); };
const kisiAd = k => k === "ben" ? S.ad : cevir(CHARS[k].ad);
const VIC_TAKIM = /^(vic_tanik|son_adalet)$/; // Victor yalnız mahkemede takım elbiselidir
const kisiYuz = k => IMG.kisi[k === "ben" ? benim() : k === "lydia" && S?.v?.laura && !VIC_TAKIM.test(S.id) ? "kane-sivil" : k === "dana" && danaSivil() ? (S.v.cins === "k" ? "dean-sivil" : "dana-sivil") : cevKisi(k)?.[1] || k];
const filtre = z => sansur(cevir(z));
const sansur = s => AYAR.kufur ? s.replace(KUFUR, x => x[0] + "*".repeat(x.length - 1)) : s;
// Saç rengi mektup sahnesinde seçilir; ilk aşkın saçı hep mavidir. Boyamayan kendi rengiyle (-eski) kalır.
const SACAD = { mavi: "mavi", kizil: "kızıl", yesil: "yeşil", siyah: "siyah", dogal: "kumral" }, SACEK = { kizil: "-kizil", yesil: "-yesil", siyah: "-siyah", dogal: "-eski" };
const FOTO = /\s*(?:\[foto:(\w+)\]|\{foto:(\w+)\})\s*/, fotoAyir = t => { const m = t.match(FOTO); return m ? [t.replace(FOTO, " ").trim(), m[1] || m[2]] : [t]; }; // mesajla giden fotoğraf
const metin = s => filtre(ham(s));
const ham = s => { const e = S.v.eski, b = EK[e] || [], z = S.v.flort, y = EK[z] || []; return s.replace(/\{(\w+)\}/g, (_, k) => ({ ad: S.ad, sac: SACAD[S.v.sac] || "mavi", Sac: (x => x[0].toLocaleUpperCase("tr") + x.slice(1))(SACAD[S.v.sac] || "mavi"), sev: e ? CHARS[e].ad : "", sevi: b[0], seve: b[1], sevin: b[2], sevle: b[3], sevden: b[4], giz: z ? CHARS[z].ad : "", gizi: y[0], gize: y[1], gizin: y[2], gizle: y[3], gizden: y[4] })[k] ?? ""); };

function etki(q, neden) {
  for (const b of ILISKI.etki(q, S, neden)) {
    if (b.ipucu) { bildir("Yeni ipucu: " + IPUC[b.ipucu][0], "ipucu"); continue; }
    if (b.puan) { if (PUAN[b.puan]) bildir(`${PUAN[b.puan]} ${b.n > 0 ? "+" : "−"}${deger(b.puan, Math.abs(b.n))}`); continue; }
    if (b.kisi === "ethan" || b.n === 0) continue; const a = CHARS[b.kisi].ad;
    bildir(b.yeni ? `${a}: ilişkiniz artık “${b.yeni}”` : b.n > 0 ? `${a} bunu hatırlayacak` : `${a} bunu unutmayacak`, b.n > 0 ? "iyi" : "kotu");
    SES.efekt(b.n > 0 ? "iyi" : "kotu");
  }
  ogren();
}
// tanıdıkça açılan karakter hikâyeleri
const bilgiler = i => (KIMDIR[i]?.h || []).filter(([k]) => uygun(k)).map(x => x[1]);
function ogren() {
  S.ogr ||= {}; for (const i of Object.keys(KIMDIR)) { if (!S.r?.[i]?.tan) continue; const n = bilgiler(i).length, yeni = S.ogr[i] !== undefined && n > S.ogr[i]; if (yeni && i !== "ethan" && S.sag?.[0] !== i && S.tel?.k !== i) continue; /* kişi karşında değilse bildirim onu göreceğin ana kalır */ if (yeni) bildir(`${CHARS[i].ad} hakkında yeni bir şey öğrendin`, "ipucu"); S.ogr[i] = n; }
}
function bildir(t, s = "") { if (atliyor || !AYAR.bildirim && s !== "ipucu") return; const p = document.createElement("p"); p.textContent = filtre(t); p.className = s; $("not").append(p); setTimeout(() => p.remove(), 3000); }

// Mekânların temizlenmiş hâli hep img/cizgi içinden gelir. Kişiler ayara göre: gerçekçiler img, çizgi roman hâlleri img/cizgi içinde aynı adla durur
const MEKANLAR = new Set(Object.values(IMG.bg)), klasor = y => MEKANLAR.has(y) || AYAR.karakter === "cizgi" ? "img/cizgi/" : "img/";
const img = (y, c) => `<img src="${klasor(y)}${y}" alt="" class="${c}" draggable="false">`;
// Üniforma yalnız mesaide: aşağıdaki sahneler dışında (ev, bar, gezi, akşam, başkasının işi) Logan kendi kıyafetiyledir.
const MESAI_LA = /^(ilk_yil\w*|polis_ev\w*|polis_ortiz|polis_kamyon\w*|polis_arsiv\w*|polis_amir|polis_masa|polis_veda)$/;
const MESAI = /^(polis[1-5]\w*|polis_(sorgu\w*|yol|iyi|kotu|tommy|sert|iki|itiraf)|yakin_polis[12]|dev_\w+|f_polis|dana_gece|baskin2?|kirli_pazarlik|sert_\w+|son_(serif2?|nobet|kirli)|nobet_\w+|t_polis2?)$/;
const gorevde = () => S.v.memur === "evet" ? MESAI_LA.test(S.id) : S.v.is === "polis" && !S.v.istifa && S.bg !== "montana" && MESAI.test(S.id);
const COCUK = /^(basla|cam_\w+|kilit|baba_ogut|kayip|ciftlik_yillari)$/, LISE = /^(okul|lise|lise_\w+|mektup)$/; // 9 ve 12 yaş; sonra saçını boyamadan önceki lise yılları
// Dana görevde üniformalı, evde ve buluşmalarda sivil
const DANA_EV = /^(birlikte|ozel|yakinlik|gizli|gelecek|santaj_red|uc_arama|ara_|t_giz|t_sev)/;
const danaSivil = () => !!S?.v && !MESAI.test(S.id) && (DANA_EV.test(S.id) || /^(ev|motel|sahne_ask_(ev|motel))/.test(S.bg || "") || S.id === "epilog" && S.v.ask === "dana");
const benim = () => (S.v.cins === "k" ? "kadin" : "ben") + (COCUK.test(S.id) ? "-cocuk" : LISE.test(S.id) ? "-eski" : (SACEK[S.v.sac] || "") + (gorevde() ? "-gorev" : ""));
// ifadeli büyük resim varsa (june-uzgun.webp) o, yoksa her zamanki
const dosya = (kim, ruh) => { const f = kisiYuz(kim), a = f?.replace(".webp", ""); return (ruh && IMG.kisi[a + "-" + ruh]) || f; };
const resim = (kim, ruh) => kisiYuz(kim) ? img(dosya(kim, ruh), "foto") : "";
// bütün fotoğraflar baştan belleğe alınır, sahne açılırken boşluk görünmez
let bellek = [], bellekK = ""; const bellekAl = () => { if (bellekK === AYAR.karakter) return; bellekK = AYAR.karakter; bellek = [...Object.values(IMG.kisi), ...Object.values(IMG.bg)].map(y => { const e = new Image(); e.src = klasor(y) + y; if (!MEKANLAR.has(y)) e.decode?.().catch(() => {}); return e; }); };
// Büyük ekranda (2K, 4K) yazı, telefon, düğme ve karakterler pencereyle orantılı büyür
function olcek() { const w = innerWidth, h = innerHeight, oto = w > 1100 && h > 640 ? Math.min(3, Math.max(1, Math.min(w / 1600, h / 880))) : 1, o = +AYAR.ekran && oto > 1 ? Math.min(+AYAR.ekran, oto * 1.3) : oto, k = document.documentElement; k.style.setProperty("--o", o.toFixed(3)); k.classList.toggle("buyuk", o !== 1); }
addEventListener("resize", olcek);
function gorunumUygula() { bellekAl(); for (const r of document.querySelectorAll('img[src^="img/"]')) { const d = r.getAttribute("src").split("/").pop(), y = klasor(d) + d; if (y !== r.getAttribute("src")) r.src = y; } }
// anlatımda ekranda kimin duracağı: cümle birini anlatıyorsa o görünür, zaman ya da yer değiştiyse sahne boşalır
const ANILAN = { Amila: "amila", Ryan: "ryan", Samuel: "samuel", June: "june", Mady: "vera", Daniel: "daniel", Kane: "kane", Simon: "silas", Dana: "dana", Grant: "grant", Tommy: "tommy", Walt: "walt", Lydia: "lydia", Annen: "clara", Baban: "ethan", Kyle: "kyle", Derek: "derek", Ortiz: "ortiz", Marsh: "marsh", Brandt: "brandt", Dobbs: "dobbs", Pete: "pete", Frank: "frank", Harlan: "harlan", Rahibe: "rahibe", "Hâkim": "hakim", Cole: "cole", Nora: "nora", Luca: "luca" };
const ANAD = Object.keys(ANILAN).join("|"), OZNE = new RegExp(`^(?:[^\\s"]+ ){0,4}?(${ANAD})(?=[ ,.])`), BASTA = new RegExp(`^(${ANAD})(?=[' ,.])`);
const GECIS = /^(Ertesi|Sabah|Akşam|Gece|Yıllar|Aylar|Haftalar|Günler|Bahar|Kış|Yaz |O (gece|akşam|sabah|gün|günden|salı|hafta|kış|yıl|sonbahar)|Son akşam|(Bir|İki|Üç|Dört|Beş|Altı|Yedi|İkinci|Üçüncü|Dördüncü|Altıncı|Birinci) (gün|gece|sabah|akşam|hafta|ay|yıl|kış)\S*)[ ,]/;
function anlatim(t) {
  if (S.tut) { S.tut = false; return; }
  const m = t.match(S.id.startsWith("epilog") ? BASTA : OZNE), k = m && ANILAN[m[1]];
  if (k) { if (S.sag?.[0] !== k) S.sag = [k, ""]; } else if (GECIS.test(t) || S.id.startsWith("epilog")) S.sag = S.sol = null;
}
// her mekânın ışığı ve havası: [karakter ışığı, parçacık]
const HAVA = { yatak_odasi: ["#ffb870", ""], yalniz_ev: ["#ffb870", "toz"], yalniz_ev_gece: ["#6a62a8", ""], motel_giris: ["#ff80a0", ""], amir_montana: ["#c8b0e0", ""], arsiv: ["#ffc080", "toz"], yurt_salon: ["#ffc080", ""], ryan_ev: ["#ffb060", ""], sahne_ask_serif: ["#ffb060", ""], sahne_ask_klinik: ["#ffc890", ""], sahne_ask_ahir: ["#ffb060", ""], sahne_ask_motel: ["#ff5050", ""], sahne_ask_ev: ["#ffb060", ""], sahne_ask_yurt: ["#80a8ff", ""], sahne_kapi: ["#ffb870", ""], sahne_kapi_l: ["#ffb870", ""], sahne_kule: ["#ff9a80", "toz"], sahne_kane: ["#7a80b0", "toz"], sahne_kane_l: ["#7a80b0", "toz"], sahne_ilkgece: ["#ffb870", ""], sahne_ilkgece_k: ["#ffb870", ""], mutfak: ["#ffcf90", ""], okul_koridor: ["#c8d8ff", ""], motel_yangin: ["#ff7a40", "kor"], amir_oda: ["#d8a080", ""], otobus: ["#ffb27a", "toz"], duvar: ["#ffc890", "toz"], duvar_gece: ["#6a5ab0", ""], devriye: ["#7a80b0", ""], sorgu: ["#b0b8c8", ""], bakkal: ["#ffc890", "toz"], kutuphane: ["#ffd08a", "toz"], camasirhane: ["#ffe0b0", ""], galeri: ["#ffe6c0", ""], akademi: ["#ffb890", ""], kampus: ["#ffd8a0", ""], yurt: ["#ffc080", ""], kurul: ["#e8f0ff", ""], mahkeme: ["#ffcf90", "toz"], ev_gri_gece: ["#6a62a8", ""], montana_kis: ["#8fa8e0", "kar"], yol: ["#ffb27a", "toz"], yol_gece: ["#5a5aa8", "toz"], kasaba: ["#ffc890", "toz"], kasaba_gece: ["#6a5ab0", "toz"], ciftlik_gece: ["#5a70b0", ""], ev_gece: ["#6a62a8", ""], serif_gece: ["#6a78a8", ""], la: ["#c070c0", ""], bar: ["#ffa070", "toz"], garaj: ["#ffc080", "toz"], depo: ["#7a90c0", "toz"], konak: ["#ff9a60", "kor"], panayir: ["#ff9ac0", "kor"], kule: ["#ff9a80", "toz"], hapis: ["#8aa0b0", "toz"], yangin: ["#ff7a40", "kor"], mezarlik: ["#c8c0c0", ""], gunbatimi: ["#ff9a70", "toz"] };
let parca2 = [], tur = "";
const tuv = $("hava"), cx = tuv.getContext("2d"), az = matchMedia("(prefers-reduced-motion:reduce)").matches;
function hava(b) {
  const [isik, t] = HAVA[b] || ["#ffffff", ""]; document.documentElement.style.setProperty("--isik", isik); tur = az || !AYAR.efekt ? "" : t;
  parca2 = tur ? Array.from({ length: { kar: 130, yagmur: 150, toz: 45, kor: 60 }[tur] }, () => ({ x: Math.random(), y: Math.random(), s: .4 + Math.random() })) : [];
  cx.clearRect(0, 0, tuv.width, tuv.height);
}
function kare(z) {
  if (tur && !document.hidden) {
    const w = tuv.width = innerWidth, h = tuv.height = innerHeight;
    for (const p of parca2) {
      if (tur === "kar") { p.y += p.s * .0022; p.x += Math.sin(z / 1500 + p.s * 9) * .0004; cx.fillStyle = "#fffc"; cx.beginPath(); cx.arc(p.x * w, p.y * h, p.s * 3, 0, 7); cx.fill(); }
      else if (tur === "yagmur") { p.y += .02 + p.s * .012; cx.strokeStyle = "#b9c8f040"; cx.beginPath(); cx.moveTo(p.x * w, p.y * h); cx.lineTo(p.x * w - 4, p.y * h + 22 * p.s); cx.stroke(); }
      else if (tur === "toz") { p.x += p.s * .0005; p.y += Math.sin(z / 2600 + p.s * 20) * .0003; cx.fillStyle = "#ffe6b455"; cx.beginPath(); cx.arc(p.x * w, p.y * h, p.s * 2, 0, 7); cx.fill(); }
      else { p.y -= p.s * .0024; p.x += Math.sin(z / 500 + p.s * 12) * .0007; cx.fillStyle = `rgba(255,${140 + p.s * 70 | 0},70,.8)`; cx.beginPath(); cx.arc(p.x * w, p.y * h, p.s * 2.2, 0, 7); cx.fill(); }
      if (p.y > 1.03) p.y = -.03; if (p.y < -.03) p.y = 1.03; if (p.x > 1.02) p.x = -.02;
    }
  }
  requestAnimationFrame(kare);
}
requestAnimationFrame(kare);

let cizili = {};
function koy(yer, kim, ruh) {
  const k = kim ? kim + ruh + (kim === "ben" ? benim() : "") : ""; if (cizili[yer] === k) return; cizili[yer] = k;
  $(yer).innerHTML = kim ? `<div class="nefes" style="--g:${-(performance.now() % 76000 | 0)}ms">${resim(kim, ruh)}</div>` : "";
  $(yer).dataset.ruh = ruh || "";
}
function arka(b) { if (b === "sahne_kane" && S?.v?.laura) b = "sahne_kane_l"; if (cizili.bg !== b) { cizili.bg = b; $("bg").innerHTML = img(IMG.bg[b + "-" + (S?.v?.cins || "e") + "-" + S?.v?.sac] || IMG.bg[b + "-" + S?.v?.sehir] || IMG.bg[b] || IMG.bg.gunbatimi, ""); hava(b); SES.ortam(b, S && !$("oyun").hidden && (b === S.bg || b === "sahne_kane_l") ? S.muz : ""); } }
// sahne_ ile başlayan mekânlar kişilerin zaten içinde olduğu tam resimlerdir
const film = () => $("oyun").classList.toggle("film", !!S.bg?.startsWith("sahne_"));
// Telefonda karşındaki kişiyle Logan yan yana durur: konuşuyorsa, birazdan konuşacaksa ya da karar verecekse
const TELEFON = matchMedia("(max-width:760px),(orientation:landscape) and (max-height:520px)"); TELEFON.addEventListener("change", () => { if (S && !$("oyun").hidden) kisiler(); });
const yanyana = () => { if (!TELEFON.matches || !S.sag || S.sag[0] === "ben" || !IMG.kisi[S.sag[0]]) return false; if (S.sol) return true; const L = SAHNE[S.id] || []; for (let i = S.i; i < L.length && !L[i].startsWith("@bg "); i++) if (/^(\[[^\]]*\]\s*)?(\? |ben(\(\w+\))?: )/.test(L[i])) return true; return false; };
function kisiler() {
  film(); const iki = yanyana(); $("oyun").classList.toggle("ikili", iki);
  koy("sag", S.sag?.[0], S.sag?.[1]); koy("sol", S.sol || iki ? "ben" : "", S.sol?.[1]);
  const konusan = S.son?.k;
  $("sag").classList.toggle("sus", konusan === "ben"); $("sol").classList.toggle("sus", !!konusan && konusan !== "ben" || !konusan && !!S.sag);
}
function puanlar() { $("puan").replaceChildren(...Object.entries(PUAN).map(([k, a]) => { const d = document.createElement("div"), t = document.createElement("dt"), e = document.createElement("dd"); t.textContent = a; e.textContent = deger(k, S.v[k]); d.append(t, e); return d; })); const y = yuzde(); $("dolu").style.width = yuzde(S, true) + "%"; $("yuzde").textContent = "%" + y; $("cubuk").setAttribute("aria-valuenow", y); }

// ---------- Telefon: S.mes[kişi] konuşmalar, S.tel açık olan konuşma ----------
const telKim = k => k === "sev" ? S.v.eski : k === "giz" ? S.v.flort : k;
const telAd = k => k === "grup" ? "Çatı grubu" : k === "clara" ? "Annem" : kisiAd(k), telde = k => S.tel && (k === S.tel.k || S.tel.k === "grup" && (k === "ryan" || k === "samuel"));
const telYuz = k => { const f = el("span", "tyuz"); if (k === "grup") { f.classList.add("iki"); f.innerHTML = yuz("ryan") + yuz("samuel"); } else if (kisiYuz(k)) f.innerHTML = yuz(k); else f.textContent = "?"; return f; };
const okunmamis = k => (S.mes?.[k] || []).filter(m => m.y).length;
function telYaz(k, m) { S.mes ||= {}; (S.mes[k] ||= []).push({ b: S.bolumAd || "Montana", ...m }); }
function telOku(k) { for (const m of S.mes?.[k] || []) if (m.y) { delete m.y; if (m.id) S.v["okudu_" + m.id] = true; } telNokta(); }
function telAc(k, saat, bas) { S.tel = { k, s: saat, ...(bas ? { bas } : {}) }; S.mes ||= {}; S.mes[k] ||= []; telOku(k); S.sag = null; S.sol = ["ben", ""]; }
function telKapat() { if (!S.tel) return; S.tel = null; S.sol = S.sag = null; }
// silinen konuşma geri gelmez; gizli mesajları silinmeyen oyuncu yakalanabilir
function telSil(k) { delete S.mes?.[k]; for (const [i, a] of [[S.v.flort, "giz"], ["lydia", "lydia"], ["amila", "amila"]]) if (i === k && S.v[a + "mesaj"]) { S.v[a + "mesaj"] = ""; S.v[a + "sildi"] = true; } }
function telNokta() { const n = Object.keys(S?.mes || {}).reduce((a, k) => a + okunmamis(k), 0); $("telb").hidden = !Object.values(S?.mes || {}).some(x => x.length); $("telb").classList.toggle("yeni", n > 0); $("telb").setAttribute("aria-label", n ? `Telefon, ${n} okunmamış mesaj` : "Telefon"); }
function balonlar(k, L, yaziyor) {
  const o = []; let b = "", z = "", kim = "";
  L.forEach((m, i) => {
    if (m.b !== b) { b = m.b; o.push(el("p", "tbol", b)); z = ""; }
    if (m.s !== z) { z = m.s; o.push(el("p", "tsaat", z)); kim = ""; }
    const x = el("div", m.k === "ben" ? "balon ben" : "balon"); if (k === "grup" && m.k !== "ben" && m.k !== kim) x.append(el("b", "", CHARS[m.k].ad)); kim = m.k;
    if (yaziyor && i === L.length - 1) { x.classList.add("yaziyor"); x.append(...[0, 1, 2].map(() => el("i"))); } else { if (m.f) { const r = el("button", "tfoto"); r.type = "button"; r.setAttribute("aria-label", "Fotoğrafı büyüt"); r.innerHTML = img(IMG.bg[m.f], ""); r.onclick = e => { e.stopPropagation(); $("dfotoic").innerHTML = img(IMG.bg[m.f], ""); $("dfoto").showModal(); }; x.append(r); } x.append(filtre(m.t)); } o.push(x);
    if (m.g) o.push(el("p", "tgor", m.g));
  });
  return o;
}
function telCiz(t = S.tel, yaziyor) {
  $("oyun").classList.toggle("telde", !!t); $("tel").hidden = !t; telNokta(); if (!t) return;
  const L = (S.mes?.[t.k] || []).slice(0, t.n), ust = el("header"), ad = el("div"), g = el("div", "tmes"); ad.append(el("b", "", t.bas || telAd(t.k)), el("small", "", yaziyor ? "yazıyor..." : t.s)); ust.append(telYuz(t.bas ? "" : t.k), ad); g.append(...balonlar(t.k, L, yaziyor)); $("tel").replaceChildren(ust, g); g.scrollTop = 1e6;
}
function telListe() {
  $("telsil").hidden = true;
  const K = Object.keys(S.mes || {}).filter(k => S.mes[k].length).reverse().sort((a, b) => okunmamis(b) - okunmamis(a)); clearTimeout(cevapZ); $("telbas").textContent = "Telefon"; $("telgeri").hidden = $("telcev").hidden = true;
  $("telic").className = "tliste"; $("telic").replaceChildren(...(K.length ? K.map(k => { const m = S.mes[k].at(-1), n = okunmamis(k), b = el("button"), y = el("span", "tyz"); y.append(el("b", "", telAd(k)), el("span", "", (m.k === "ben" ? "Sen: " : "") + (m.f ? "Fotoğraf: " : "") + filtre(m.t))); b.append(telYuz(k), y); if (n) b.append(el("em", "", n + " yeni")); else if (cevapBekler(k)) b.append(el("em", "", "Cevap bekliyor")); b.onclick = () => telKonusma(k); return b; }) : [el("p", "", "Henüz mesajın yok.")]));
}
// Okunmamış gelen mesaja sonradan telefondan cevap yazılır (seçenekler: story.js CEVAPLAR). Konu hikâyede konuşulduysa kapanır.
const cevapBekler = k => S.tel?.k === k ? null : (S.mes?.[k] || []).filter(m => m.id && CEVAPLAR[m.id] && !S.v["cevap" + m.id] && !S.v["s_" + CEVAPLAR[m.id].son]).at(-1);
let cevapZ = 0;
function telKonusma(k, yaziyor) {
  clearTimeout(cevapZ); telOku(k); kaydet(); $("telbas").textContent = telAd(k); $("telgeri").hidden = false; $("telic").className = "tmes"; $("telic").replaceChildren(...balonlar(k, S.mes[k], yaziyor));
  const m = yaziyor ? null : cevapBekler(k), gec = S.mes[k].some(m => m.id && CEVAPLAR[m.id] && !S.v["cevap" + m.id]);
  $("telcev").hidden = false; $("telcev").replaceChildren(...(m ? [el("p", "", "Cevap yaz"), ...CEVAPLAR[m.id].sec.map(([t, e, c]) => { const b = el("button", "", filtre(t)); b.type = "button"; b.onclick = () => { S.v["cevap" + m.id] = true; telYaz(k, { k: "ben", t, s: "Daha sonra" }); telYaz(k, { k: m.k, t: c, s: "Daha sonra" }); etki(e, `${telAd(k)}: ${t}`); puanlar(); SES.efekt("sec"); telKonusma(k, true); cevapZ = setTimeout(() => { if ($("dtel").open) telKonusma(k); }, 1300); }; return b; })] : yaziyor ? [] : [el("p", "", S.tel?.k === k ? "Cevabını oyundaki seçeneklerden veriyorsun." : gec ? "Bu mesaja cevap yazmak için geç kaldın." : "Cevap bekleyen mesaj yok.")]));
  $("telic").scrollTop = 1e6; if (!yaziyor) $("telgeri").focus({ preventScroll: true });
  const d = $("telsil"); d.hidden = S.tel?.k === k; d.textContent = "Konuşmayı sil"; let emin = 0; d.onclick = () => { if (!emin) { emin = 1; d.textContent = "Geri gelmez. Silmek için tekrar bas"; return; } telSil(k); kaydet(); telNokta(); telListe(); };
}
const telefonAc = () => { if ($("telb").hidden) return; telListe(); $("dtel").showModal(); };

// bir sonraki satıra kadar ilerle
function ilerle() {
  S.v.kapali = !AYAR.cinsel; // Ayarlar: cinsellik sahneleri kapalıysa sahne kararır, hikâye sabahtan sürer
  $("sec").replaceChildren(); hazir = [];
  for (let g = 0; g < 500; g++) {
    const L = SAHNE[S.id]; let l = L[S.i]; if (!S.i) S.v["s_" + S.id] = true;
    if (l === undefined) return;
    if (l.startsWith("? ")) return secimler();
    S.i++;
    const m = l.match(/^\[(.*?)\]\s*(.*)$/);
    if (m) { if (!uygun(m[1])) continue; l = m[2]; }
    if (l.startsWith("-> ")) { S.id = l.slice(3).trim(); S.i = 0; continue; }
    if (l.startsWith("@muzik ")) { S.muz = l.slice(7); SES.ortam(S.bg, S.muz); continue; } // sahneye özel müzik, sonraki mekâna kadar
    if (l.startsWith("@tel ")) { const [k, z, b] = l.slice(5).split("|").map(x => x.trim()); telAc(telKim(k), z, b); continue; }
    if (l === "@telkapat") { telKapat(); continue; }
    if (l.startsWith("@telsil ")) { telSil(telKim(l.slice(8))); telKapat(); continue; }
    if (l.startsWith("@mesaj ")) { const [k, z, id, t] = l.slice(7).split("|").map(x => x.trim()); telYaz(telKim(k), { k: telKim(k), t: ham(t), s: z, id, y: true }); bildir(`${telAd(telKim(k))}: yeni mesaj${CEVAPLAR[id] ? ". Telefon düğmesinden cevap yazabilirsin" : ""}`, "ipucu"); telNokta(); continue; } // okunmamış mesaj: oyuncu isterse telefondan açar
    if (/^@(bg|ch|off|end)\b/.test(l)) telKapat();
    if (l.startsWith("@bg ")) { if (S.muz) { S.muz = ""; cizili.bg = ""; } S.bg = l.slice(4); S.tut = false; S.sag = null; S.sol = null; arka(S.bg); continue; }
    if (l === "@off") { S.sag = S.sol = null; continue; }
    if (l.startsWith("@kisi ")) { const k = l.slice(6); if (k === "ben") S.sol = ["ben", ""]; else S.sag = IMG.kisi[k] ? [k, ""] : null; S.tut = true; continue; } // sonraki anlatımda kimin duracağını elle söyler
    if (l.startsWith("@olay ")) { const [e, t] = l.slice(6).split("|"); etki(e, metin(t.trim())); continue; }
    if (l.startsWith("@set ")) { etki(l.slice(5)); puanlar(); continue; }
    if (l.startsWith("@ch ")) { const [a, b] = l.slice(4).split("|"); S.son = null; bolum(a.trim(), b.trim()); return; }
    if (l.startsWith("@oyun ")) { const [tur, bas, ac_, kz, kb, kapali] = l.slice(6).split("|").map(x => x.trim()), bitti = k => { etki(k ? kz : kb); puanlar(); if (AYAR.mini) kaydet(); }; // mini oyun: sonucu etkileri belirler
      if (!AYAR.mini) { bitti(kapali === "kazan"); continue; } clearTimeout(otoZ); MINI.oyna(tur, metin(bas), metin(ac_), S.v.laura ? "v" : "", k => { bitti(k); ilerle(); }); return; }
    if (l === "@end") return bitir();
    const k = l.match(/^(\w+)(?:\((\w+)\))?:\s(.+)$/);
    let kim = k && (k[1] === "sev" ? S.v.eski : k[1] === "giz" ? S.v.flort : k[1]);
    if (S.tel && kim && kim !== "ben" && !telde(kim)) telKapat();
    if (S.tel && kim) { const [t, f] = fotoAyir(ham(k[3])); telYaz(S.tel.k, { k: kim, t, s: S.tel.s, ...(f ? { f } : {}) }); S.son = { k: kim, t, m: true }; if (kim !== "ben" && kim !== "numara") ILISKI.kisi(S, kim).tan = true; }
    else if (kim && CHARS[kim]) { if (kim === "ben") S.sol = ["ben", k[2] || ""]; else { S.sag = [kim, k[2] || ""]; ILISKI.kisi(S, kim).tan = true; } S.son = { k: kim, t: ham(k[3]) }; if (kim !== "ben") ogren(); }
    else { S.son = { k: "", t: ham(l) }; if (!S.tel) anlatim(S.v.laura ? lauraCevir(S.son.t).replace(/§/g, "") : S.son.t); }
    S.son.h = ozet(L[S.i - 1]);
    S.log.push(S.son.m ? [S.son.k, S.son.t, "tel"] : [S.son.k, S.son.t]); S.gec.push({ ...S.son, bg: S.bg, sag: S.sag, sol: S.sol, tel: S.tel ? { ...S.tel, n: S.mes[S.tel.k].length } : null });
    if (!atliyor) { goster(); kaydet(); } return;
  }
}
// okunmuş satırları seçime, yeni bölüme ya da hiç okunmamış bir satıra kadar geçer
function atla() {
  if (!S || bakis || $("sec").children.length) return; clearInterval(yazi); yazi = 0; atliyor = true;
  for (let g = 0; g < 600; g++) {
    let i = S.i; const L = SAHNE[S.id]; while (L[i]?.startsWith("[") && !uygun(L[i].match(/^\[(.*?)\]/)[1])) i++;
    if (!L[i] || L[i].startsWith("? ") || AYAR.mini && /^(\[[^\]]*\]\s*)?@oyun /.test(L[i])) break; ilerle();
    if (!$("bolum").hidden || !$("son").hidden || $("sec").children.length) break; if (!OKUNAN.has(S.son?.h)) break;
  }
  atliyor = false; if ($("bolum").hidden && $("son").hidden) { goster(true); kaydet(); }
}
function etiket(k) { $("isim").hidden = !k; $("isim").textContent = k ? kisiAd(k) : ""; if (k) $("isim").style.background = CHARS[k].col;
  $("metin").className = k ? "" : "an"; }
function goster(aninda) {
  const { k, t } = S.son || { k: "", t: "" };
  const gelen = !!S.son?.m && k !== "ben" && !aninda && !az && AYAR.hiz !== "4"; telCiz(S.tel, gelen); $("oyun").classList.toggle("mesajda", !!S.son?.m);
  kisiler(); puanlar(); $("kutu").scrollTop = 0; $("atla").hidden = !S.son?.h || !OKUNAN.has(S.son.h); if (S.son?.h) okundu(S.son.h);
  const ruh = k === "ben" ? S.sol?.[1] : k ? S.sag?.[1] : "";
  $("sahne").classList.toggle("yakin", !!k && ruh === "uzgun"); // hüzünlü sözlerde kamera yaklaşır
  if (!az && AYAR.efekt && !aninda && ruh === "kizgin") { $("oyun").classList.remove("sars"); void $("oyun").offsetWidth; $("oyun").classList.add("sars"); SES.efekt("gerilim"); }
  if (!aninda && /telefon\S* çaldı|ikincisi çaldı|Telsiz/i.test(t)) SES.efekt("telefon");
  etiket(k); oncekiDugme(); $("ileri").hidden = false;
  clearInterval(yazi); yazi = 0; tam = filtre(t);
  if (gelen) { $("metin").textContent = tam; yazi = setTimeout(() => { yazi = 0; telCiz(); sonra(); }, 450 + Math.min(900, tam.length * 14)); return; }
  if (S.son?.m || aninda || AYAR.hiz === "4" || az) { $("metin").textContent = tam; return sonra(); }
  let n = 0; $("metin").textContent = "";
  yazi = setInterval(() => { n += +AYAR.hiz; $("metin").textContent = tam.slice(0, n); if (n >= tam.length) { clearInterval(yazi); yazi = 0; sonra(); } }, 32);
}
function otoKur() { clearTimeout(otoZ); if (AYAR.oto) otoZ = setTimeout(() => { if (AYAR.oto && !$("oyun").hidden && $("bolum").hidden && $("son").hidden && !document.querySelector("dialog[open]")) tikla(); }, ({ 1: 2400, 2: 1400, 3: 700 }[AYAR.otohiz] || 1400) + tam.length * ({ 1: 65, 2: 45, 3: 28 }[AYAR.otohiz] || 45)); }
// satır bitince arkasında seçim varsa hemen göster
function sonra() { otoKur(); let i = S.i; const L = SAHNE[S.id]; while (L[i]?.startsWith("[") && !uygun(L[i].match(/^\[(.*?)\]/)[1])) i++; if (L[i]?.startsWith("? ")) { S.i = i; secimler(); } }
let hazirZ = [];
// süre dolunca seçilecek olan: kimseye zarar vermeyen, hikâyeyi en az değiştiren seçenek
const zarar = e => (e || "").split(/\s+/).filter(Boolean).reduce((n, x) => n + (x.startsWith("tepki=") ? 0 : /^para-/.test(x) ? 1 : /^iz:(yalan|ihanet)/.test(x) || /^(flort|dev)=/.test(x) ? 3 : /^iz:sir/.test(x) ? 1 : /-\d+$/.test(x) ? +x.match(/\d+$/)[0] : /\.q\+\d+$/.test(x) ? +x.match(/\d+$/)[0] : /^[a-z_]+$/.test(x) ? .5 : 0), 0);
function secimler() {
  if ($("sec").children.length) return;
  if (S.son?.m && !S.tel) { S.son = { k: "", t: "" }; $("oyun").classList.remove("mesajda"); etiket(""); $("metin").textContent = tam = ""; kisiler(); } telCiz();
  $("ileri").hidden = true; $("atla").hidden = true; hazir = []; hazirZ = []; const acildi = performance.now(); // hızlı tıklarken yanlış seçime basılmasın
  const L = SAHNE[S.id];
  for (let i = S.i; L[i]?.startsWith("? "); i++) {
    const [a, b] = L[i].slice(2).split(" -> "), [git, etk, sart] = b.split(";").map(x => x.trim());
    const eksik = parca(sart).filter(t => !kosul(t)), puanli = eksik.map(t => t.match(/^(\w+)>=(\d+)$/));
    if (eksik.length && !puanli.every(m => m && PUAN[m[1]])) continue;
    const d = document.createElement("button"); d.textContent = metin(fotoAyir(a)[0]);
    if (eksik.length) { d.disabled = true; const s = document.createElement("small"); s.textContent = puanli.map(m => m[1] === "para" ? `En az ${dolar(+m[2])} gerekli` : `${PUAN[m[1]]} ${m[2]} gerekli`).join(", "); d.append(s); }
    else { const f = () => { if (!az && performance.now() - acildi < 450) return; sec(metin(fotoAyir(a)[0]), git, etk, ham(a)); }; d.onclick = e => { e.stopPropagation(); f(); }; hazir.push(f); hazirZ.push([zarar(etk), metin(fotoAyir(a)[0])]); }
    $("sec").append(d);
  }
  sureKur(L);
}
// Seçim süresi: yuvarlak geri sayım. Pencere açıkken, eski söz okunurken ya da oyun arkadayken durur.
let sureZ = 0, sureYer = "", sureKalan = 0;
const BUYUK = /\b(sac|son|is|ask|sehir|bebek|terk|cocuk|gelecek|teklif|annekal|lydiatanik|kanesoz|danielis|montanagel|evkarar)\b(?!\.)/;
const KADER = /^(baskin|kirli_pazarlik|son_|polis_(iki|sert)|f_|saygin_|kral_gece|kostebek_gece|dava_son|seytan_imza|toprak_sabah|kuyu_imza|kule2|karar|satis_secim|yakinlik|birlikte_(gece|iki|uc|opus|kadin)|yabanci_(gece|iki|uc)|dana_(gece|iki|uc)|lydia_(gece|iki|uc)|vic_(araba|konus|oda|iki|konak|yuz|karar|veda)|yasak_konak|ozel_son|amila_(an|ilk)|logan_an)/; // kaderi belirleyen sahnelerde süre yok
function sureKur(L) {
  clearInterval(sureZ); const k = $("sure"), top = +AYAR.sure; k.hidden = true; if (!top || hazir.length < 2) return;
  if (KADER.test(S.id)) return; for (let i = S.i; L[i]?.startsWith("? "); i++) if (/ -> (son_|epilog)/.test(L[i]) || BUYUK.test(L[i].split(";")[1] || "")) return;
  const yer = S.id + ":" + S.i; if (yer !== sureYer || sureKalan <= 0 || sureKalan > top) { sureYer = yer; sureKalan = top; }
  const ciz = () => { k.style.setProperty("--p", sureKalan / top); k.firstChild.textContent = Math.ceil(sureKalan); k.classList.toggle("az", sureKalan <= 10); };
  ciz(); k.hidden = false; let once = performance.now();
  sureZ = setInterval(() => {
    const an = performance.now(), gecen = (an - once) / 1000; once = an;
    if (!$("sec").children.length || $("oyun").hidden) { clearInterval(sureZ); k.hidden = true; return; }
    if (document.querySelector("dialog[open]") || document.hidden || bakis) return;
    sureKalan -= Math.min(gecen, 1); ciz();
    if (sureKalan <= 0) { clearInterval(sureZ); let i = 0; hazirZ.forEach((z, j) => { if (z[0] <= hazirZ[i][0]) i = j; }); bildir("Süre doldu: " + hazirZ[i][1], "ipucu"); hazir[i]?.(); }
  }, 100);
}
function sec(a, git, etk, ilk = a) {
  clearInterval(sureZ); sureYer = ""; $("sure").hidden = true;
  SES.efekt("sec"); S.gec = [];
  if (S.tel) { const c = ilk.match(/"([^"]+)"/), f = fotoAyir(ilk)[1], L = S.mes[S.tel.k]; if (c) telYaz(S.tel.k, { k: "ben", t: c[1], s: S.tel.s, ...(f ? { f } : {}) }); else if (L.length) L.at(-1).g = "Görüldü"; } // tırnaklı seçenek cevap olarak gider, öbürü "Görüldü" bırakır
  S.log.push(["*", a, S.bolumAd]); etki(etk, a); if (git === "ates_iki") S.v.herkes = true;
  S.id = git; S.i = 0; ilerle();
}
// Seçimler geri alınmaz. Yalnız son seçimden beri okunan satırlara dönüp bakılabilir (bakis: kaç satır geride).
let bakis = 0;
function bak(yon) {
  const n = S?.gec?.length || 0, y = Math.max(0, Math.min(n - 1, bakis + yon)); if (y === bakis) return;
  clearInterval(yazi); yazi = 0; clearTimeout(otoZ); bakis = y; $("oyun").classList.toggle("geride", y > 0);
  if (!y) { arka(S.bg); goster(true); oncekiDugme(); return; }
  const x = S.gec[n - 1 - y], simdi = { bg: S.bg, sag: S.sag, sol: S.sol, son: S.son };
  telCiz(x.tel || null); $("oyun").classList.toggle("mesajda", !!x.m); Object.assign(S, { bg: x.bg, sag: x.sag, sol: x.sol, son: { k: x.k, t: x.t } }); $("sec").replaceChildren(); hazir = []; $("sure").hidden = true;
  arka(S.bg); kisiler(); etiket(x.k); $("metin").textContent = filtre(x.t); $("ileri").hidden = false; Object.assign(S, simdi); oncekiDugme();
}
function oncekiDugme() { const n = S.gec.length; $("onceki").hidden = n < 2; $("onceki").disabled = bakis >= n - 1; $("ileri").textContent = (bakis ? "İleri" : "Devam") + (matchMedia("(pointer:coarse)").matches ? " için dokun" : " için tıkla"); }
const BOLUMBG = { Montana: "montana", "Los Angeles": "la", Mavi: "kutuphane", "Kurul Kararı": "mahkeme", Kurul: "kurul", Missoula: "kampus", "Mavi Duvar": "duvar", Sandy: "otobus", "Yol Ayrımı": "yol", Yıldız: "serif", "Gece İşi": "garaj", "Tozlu Büro": "buro", Toprak: "ciftlik", "Panayır Gecesi": "panayir", "İki Kişilik": "ev", "Tek Kişilik": "ev", "Kane'in Karısı": "bar", "Kane'in Kocası": "bar", Hesap: "ev_gece", "S.C.": "kule", Ateş: "yangin", "Son Durak": "yol_gece", "Sonra ne oldu?": "gunbatimi" };
function bolum(a, b) { $("bust").textContent = a; $("bad").textContent = cevir(b); $("bolum").hidden = false; S.bekle = [a, b]; S.bolumAd = b; S.gec = []; puanlar(); SES.efekt("bolum"); const x = oku(BKEY) || {}; x[b] = { ust: a, ad: cevir(b), bg: BOLUMBG[b] || S.bg, veri: JSON.stringify({ ...S, gec: [], log: [] }) }; yaz(BKEY, x); kaydet(); }
function bolumKapat() { $("bolum").hidden = true; S.bekle = null; ilerle(); }
function bitir() {
  const g = G(), id = S.v.son, yeni = BASARIM.map((b, i) => b[2](S.v) && !g.bas.includes(i) ? i : -1).filter(i => i >= 0);
  if (!g.son.includes(id)) g.son.push(id); g.bas.push(...yeni); yaz(GKEY, g); S.bitti = true; puanlar(); kaydet();
  $("sayi").textContent = `${g.son.length} / ${Object.keys(ENDINGS).length} son bulundu`; $("sadi").textContent = cevir(ENDINGS[id][0]); $("sacik").textContent = cevir(ENDINGS[id][1]);
  $("sbas").textContent = yeni.length ? "Yeni başarım: " + yeni.map(i => BASARIM[i][0]).join(", ") : ""; $("son").hidden = false; $("syeni").focus();
}
function kaydet() { yaz(KEY, S); }

// eski sürüm kayıtlarını yeni ilişki sistemine taşır
function tasi() { const e = S.v;
  if (!e.sac && (S.id === "mektup" ? S.i > 7 : e.s_mektup || !COCUK.test(S.id) && !LISE.test(S.id) && S.id !== "ciftlik_yillari")) { if (S.id === "mektup") S.i = 3; else e.sac = "mavi"; } // 3.9.0 öncesinde saç hep maviydi
  if (/^dana_firtina/.test(S.id)) { S.id = "t_polis"; S.i = 0; } // 3.12.0'da kalkan sahne: fırtına gecesinden sonrasından sürer
  { const L = SAHNE[S.id]; if (L && S.i >= L.length && !S.bekle && !S.bitti) { const i = L.findIndex(l => l.startsWith("? ")); S.i = i < 0 ? L.length - 1 : i; } } // sahnesi kısalmış eski kayıt takılmasın
  if (e.cins === "k" && e.ilk !== "logan") { e.ilk = "logan"; if (S.ad?.toLocaleLowerCase("tr") === "logan") S.ad = "Elena"; } // 3.7.0: kadın oynarken ilk aşk hep Logan
  if (!e.dolar) { e.para = Math.max(0, e.para || 0) * 300; e.dolar = true; } // 3.4.0 öncesi kayıtlarda para puandı
  if (e.s_la_ihanet && !e.mavi) Object.assign(e, { mavi: "aldatti", kiminle: "kyle", yemin: true, sehir: "la", akademi: "red" }); S.r ||= {}; S.iz ||= []; if (S.r.dana && !S.r.grant) S.r.grant = JSON.parse(JSON.stringify(S.r.dana)); // 3.11.0: şerif artık Grant, Dana yardımcısı
  if (e.kiminle && !S.r[e.kiminle]) { // 3.2.1 öncesi kayıtlar: aldatma ilişkilere tam işlenmemişti
    ILISKI.etki(`${e.kiminle}.g-9 ${e.kiminle}.a-8 ${e.kiminle}.s-3`, S, "Seni sevgilinle aldattı."); const a = S.r.amila; if (a && a.g > -4 && e.ask !== "amila") { a.gec.push({ m: "Seni aldattı, güven kırıldı.", d: { g: -4 - a.g }, b: "Los Angeles" }); a.g = -4; } } if (S.v.guven !== undefined) { if (S.v.eski) ILISKI.kisi(S, S.v.eski).g = S.v.guven; delete S.v.guven; } delete S.geri; if (!Array.isArray(S.gec)) S.gec = S.son ? [{ ...S.son, bg: S.bg, sag: S.sag, sol: S.sol }] : []; }
function ac(aninda) {
  tasi(); bakis = 0; telCiz(S.tel || null); $("oyun").classList.remove("mesajda"); $("not").replaceChildren(); $("oyun").classList.remove("geride");
  $("title").hidden = $("kur").hidden = true; $("oyun").hidden = false; cizili = {}; arka(S.bg || "montana"); puanlar(); $("sec").replaceChildren();
  if (S.bitti) return kisiler(), bitir();
  if (S.bekle) return bolum(...S.bekle);
  if (S.son) goster(aninda); else ilerle();
}
function ana() { clearInterval(yazi); yazi = 0; document.querySelectorAll("dialog[open]").forEach(d => d.close()); $("oyun").hidden = $("son").hidden = $("bolum").hidden = $("kur").hidden = true; $("title").hidden = false; cizili = {}; arka("gunbatimi"); $("devam").hidden = !oku(KEY); $("yeni").classList.toggle("main", !oku(KEY)); $("hero").innerHTML = img(IMG.kisi.kadin, "foto") + img(IMG.kisi.ben, "foto"); }
// Kayıtlar, bölümler, sonlar ve başarımlar tek pencerede, alt alta
function arsivAc(sekme) {
  const g = G(), oyunda = $("title").hidden, bol = Object.entries(oku(BKEY) || {}), L = $("arsivliste"), B = $("arsivbilgi");
  sekme ||= (yuvalar().some(Boolean) || oku(EKEY)) && !oyunda ? "kayit" : "sonlar";
  document.querySelectorAll(".sekme button").forEach(b => { const s = b.dataset.s; b.hidden = oyunda && (s === "kayit" || s === "bolumler"); b.setAttribute("aria-selected", s === sekme); b.onclick = () => arsivAc(s); });
  const dizi = (x) => { const u = document.createElement("ul"); u.className = "satirlar"; u.innerHTML = x.map(([ac, a, b], i) => `<li class="${ac ? "ac" : "kapali"}"><em>${i + 1}</em><b>${ac ? a : "Kilitli"}</b><span>${b}</span></li>`).join(""); return u; };
  if (sekme === "kayit") { yuvaKip = "yukle"; B.textContent = yuvalar().some(Boolean) ? "Açmak istediğin kayda bas." : "Henüz elle aldığın bir kayıt yok. Oyun içinde Menü'den kaydedebilirsin."; const d = document.createElement("div"); d.className = "satirlar"; d.replaceChildren(...yuvaSatir()); const o = oku(EKEY); if (o) { const p = JSON.parse(o.veri); d.prepend(satir("Önceki oyunun", `${p.ad} Carter, ${tarih(o.an)}. Yeni oyuna başlarken saklandı.`, p.bg, () => yukleDurum(o.veri))); } L.replaceChildren(d); }
  else if (sekme === "bolumler") {
    const acik = g.son.length && bol.length; B.textContent = acik ? "Ulaştığın bölümü, o ana kadarki kararlarınla baştan oynarsın." : "Bölümler bir hayatı sonuna kadar yaşayınca açılır.";
    const d = document.createElement("div"); d.className = "satirlar"; d.id = "bolumliste"; if (acik) d.replaceChildren(...bol.map(([ad, x]) => satir(x.ad || ad, x.ust, x.bg, () => yukleDurum(x.veri)))); L.replaceChildren(d);
  } else if (sekme === "sonlar") { B.textContent = `${Object.keys(ENDINGS).length} sondan ${g.son.length} tanesini gördün.`; L.replaceChildren(dizi(Object.entries(ENDINGS).map(([k, [a, b]]) => [g.son.includes(k), a, g.son.includes(k) ? b : "Bu sona henüz ulaşmadın."]))); }
  else { B.textContent = `${BASARIM.length} başarımdan ${g.bas.length} tanesini aldın.`; L.replaceChildren(dizi(BASARIM.map((b, i) => [g.bas.includes(i), b[0], g.bas.includes(i) ? b[1] : "Nasıl alındığını oynayarak bulacaksın."]))); }
  if (!$("darsiv").open) $("darsiv").showModal(); $("darsiv").scrollTop = 0;
}
function satir(a, s, bg, f) { const b = document.createElement("button"), i = document.createElement("i"), t = document.createElement("b"), u = document.createElement("span"); if (IMG.bg[bg]) i.style.backgroundImage = `url("${klasor(IMG.bg[bg])}${IMG.bg[bg]}")`; t.textContent = a; u.textContent = s; b.append(i, t, u); b.onclick = f; return b; }
const tarih = an => new Date(an).toLocaleString("tr-TR", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" });
const yuvalar = () => Array.from({ length: YUVA }, (_, i) => oku(YKEY + i));
let yuvaKip = "kaydet", emin = -1;
const kapatHepsi = () => document.querySelectorAll("dialog[open]").forEach(d => d.close());
function yukleDurum(veri) { clearInterval(yazi); yazi = 0; S = JSON.parse(veri); kaydet(); kapatHepsi(); $("son").hidden = $("bolum").hidden = true; ac(true); }
function yuvaSatir() {
  return yuvalar().map((y, i) => {
    const b = satir(y ? y.baslik : `Boş yuva ${i + 1}`, emin === i ? "Bu kaydın üzerine yazmak için tekrar bas" : y ? `${y.ad} ${y.soyad || "Carter"}, %${y.yuz}, ${tarih(y.an)}` : yuvaKip === "kaydet" ? "Buraya kaydet" : "", y?.bg, () => {
      if (yuvaKip === "yukle") return yukleDurum(y.veri);
      if (y && emin !== i) { emin = i; yuvaCiz(); return $("yuva" + i).focus(); }
      emin = -1; let tamam = true; try { localStorage.setItem(YKEY + i, JSON.stringify({ baslik: cevir(S.bolumAd) || "Montana", ad: S.ad, soyad: S.soyad?.split(":")[0], yuz: yuzde(), an: Date.now(), bg: S.bg, veri: JSON.stringify(S) })); } catch { tamam = false; }
      yuvaCiz(); $("ydurum").textContent = tamam ? "Kaydedildi." : "Kaydedilemedi: bilgisayarda yer kalmamış olabilir.";
    });
    b.id = "yuva" + i; b.disabled = yuvaKip === "yukle" && !y; return b;
  });
}
function yuvaCiz() { $("yb").textContent = yuvaKip === "kaydet" ? "Oyunu kaydet" : "Kayıt yükle"; $("yuvalar").replaceChildren(...yuvaSatir()); }
function yuvaAc(kip) { $("arsivliste").replaceChildren(); yuvaKip = kip; emin = -1; $("ydurum").textContent = ""; yuvaCiz(); $("dyuva").showModal(); }
function ayarUygula() {
  document.documentElement.classList.toggle("kamera", AYAR.kamera);
  const k = document.documentElement; k.style.setProperty("--yazi", { 1: "17px", 2: "20px", 3: "24px", 4: "28px" }[AYAR.boyut]); k.style.setProperty("--parlak", AYAR.parlak / 100);
  $("ahiz").value = AYAR.hiz; $("aboyut").value = AYAR.boyut; $("agorunum").value = AYAR.karakter; $("aekran").value = AYAR.ekran; $("amini").checked = AYAR.mini; olcek(); gorunumUygula(); for (const x of ["parlak", "muzik", "ses"]) { $("a" + x).value = AYAR[x]; $("a" + x + "d").textContent = "%" + AYAR[x]; }
  $("aefekt").checked = AYAR.efekt; $("akamera").checked = AYAR.kamera; $("aoto").checked = AYAR.oto; $("akufur").checked = AYAR.kufur; $("acinsel").checked = AYAR.cinsel; $("asure").value = AYAR.sure; $("abildirim").checked = AYAR.bildirim; $("aotohiz").value = AYAR.otohiz; $("asessiz").checked = AYAR.sessiz; $("atam").checked = !!document.fullscreenElement;
  document.body.classList.toggle("sade", !AYAR.efekt); hava(cizili.bg || "gunbatimi"); SES.duzey(AYAR.sessiz ? 0 : AYAR.muzik / 100, AYAR.sessiz ? 0 : AYAR.ses / 100);
}
const ayarAc = () => { ayarUygula(); $("adurum").textContent = ""; $("averi").hidden = $("title").hidden; $("dayar").showModal(); };
$("dayar").addEventListener("input", e => { if (e.target.id === "atam") return; AYAR.hiz = $("ahiz").value; AYAR.boyut = $("aboyut").value; AYAR.karakter = $("agorunum").value; AYAR.ekran = $("aekran").value; AYAR.mini = $("amini").checked; for (const x of ["parlak", "muzik", "ses"]) AYAR[x] = +$("a" + x).value; AYAR.efekt = $("aefekt").checked; AYAR.kamera = $("akamera").checked; AYAR.oto = $("aoto").checked; AYAR.kufur = $("akufur").checked; AYAR.cinsel = $("acinsel").checked; if (S) S.v.kapali = !AYAR.cinsel; AYAR.sure = $("asure").value; AYAR.bildirim = $("abildirim").checked; AYAR.otohiz = $("aotohiz").value; AYAR.sessiz = $("asessiz").checked; yaz(AKEY, AYAR); ayarUygula(); });
$("avarsay").onclick = () => { Object.assign(AYAR, AYAR0); yaz(AKEY, AYAR); ayarUygula(); $("adurum").textContent = "Ayarlar ilk hâline döndü."; };
// kayıtları başka bilgisayara taşıma ve bütün ilerlemeyi silme
const oyunAnahtar = () => Object.keys(localStorage).filter(k => k.startsWith("sandytest-"));
$("aaktar").onclick = () => { const v = JSON.stringify({ oyun: "Son Durak Sandy", an: Date.now(), kayit: Object.fromEntries(oyunAnahtar().map(k => [k, localStorage.getItem(k)])) }), a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([v], { type: "application/json" })); a.download = "son-durak-sandy-kayit.json"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); $("adurum").textContent = "Kayıt dosyan hazır. Öbür bilgisayarda “Dosyadan yükle” ile açabilirsin."; };
$("ayukle").onclick = () => $("adosya").click();
$("adosya").onchange = async e => { const f = e.target.files[0]; e.target.value = ""; if (!f) return; try { const d = JSON.parse(await f.text()); if (d.oyun !== "Son Durak Sandy") throw 0; for (const [k, v] of Object.entries(d.kayit)) if (k.startsWith("sandytest-") && typeof v === "string") { JSON.parse(v); localStorage.setItem(k, v); } S = null; location.reload(); } catch { $("adurum").textContent = "Bu dosya bir Son Durak Sandy kaydı değil."; } };
let silEmin = 0; $("asil").onclick = () => { if (Date.now() - silEmin > 6000) { silEmin = Date.now(); $("asil").textContent = "Emin misin? Silmek için tekrar bas"; setTimeout(() => { $("asil").textContent = "Bütün ilerlemeyi sil"; }, 6000); return; } S = null; clearTimeout(okunanZ); oyunAnahtar().filter(k => k !== AKEY).forEach(k => localStorage.removeItem(k)); location.reload(); };
$("nasil").onclick = $("mnasil").onclick = () => { $("dnasil").showModal(); $("dnasil").scrollTop = 0; }; $("hakkinda").onclick = () => { $("hsurum").textContent = typeof SURUM === "string" ? "Sürüm " + SURUM : ""; $("gdurum").hidden = true; $("dhakkinda").showModal(); };
$("yenilikler").onclick = () => { $("ylist").replaceChildren(...YENILIK.flatMap(([s, t, b, l]) => { const u = el("ul", "yen"); u.append(...l.map(x => el("li", "", x))); const h = el("h3", "", `${s}: ${b}`); return [h, el("small", "", t), u]; })); $("dhakkinda").close(); $("dyenilik").showModal(); $("dyenilik").scrollTop = 0; };
$("atla").onclick = e => { e.stopPropagation(); atla(); };
$("atam").onchange = () => ($("atam").checked ? document.documentElement.requestFullscreen() : document.exitFullscreen()).catch(() => { $("atam").checked = !!document.fullscreenElement; });
document.addEventListener("fullscreenchange", () => $("atam").checked = !!document.fullscreenElement);
$("mkaydet").onclick = () => yuvaAc("kaydet"); $("arsiv").onclick = () => { $("yuvalar").replaceChildren(); arsivAc(); }; $("myukle").onclick = () => yuvaAc("yukle"); $("mayar").onclick = $("ayarlar").onclick = ayarAc;
// Güncelleme: "Sonra" denince de ana ekranda Güncelle düğmesi kalır. SandyPC yeni masaüstü, SandyApp telefon uygulamasıdır; eski masaüstü kabuğu yeni sürümü yeniden açılınca kullanır.
const MASA = /Electron/.test(navigator.userAgent), GADRES = "https://raw.githubusercontent.com/erol54/son-durak-sandy-indir/main/surum.json"; let gsurum = null;
const dahaYeni = (a, b) => { const x = a.split(".").map(Number), y = b.split(".").map(Number); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i]; return false; };
async function gSor() {
  try {
    if (window.SandyApp?.sor) return await new Promise((ok, k) => { window.guncelCevap = t => ok(t ? JSON.parse(t) : null); setTimeout(() => k(), 15000); SandyApp.sor(); });
    if (window.SandyPC) return await SandyPC.sor();
    if (MASA) { const y = await fetch(GADRES, { cache: "no-store" }); return y.ok ? await y.json() : null; }
  } catch {} return null;
}
async function gBak() {
  const b = await gSor(); if (!b?.surum) return null; const var_ = dahaYeni(b.surum, SURUM); gsurum = var_ ? b : null;
  $("guncel").hidden = !var_; if (var_) $("guncel").textContent = "Güncelle: " + b.surum; return var_;
}
$("guncel").onclick = () => {
  const oto = !!(window.SandyPC || window.SandyApp?.guncelle); $("gb").textContent = "Yeni sürüm: " + gsurum.surum; $("gnot").textContent = gsurum.not || "";
  $("gbilgi").textContent = oto ? "Kaldığın yer kayıtlı. İnmesi internetine göre birkaç dakika sürebilir." : "Kaldığın yer kayıtlı. Oyunu kapatıp yeniden aç, yeni sürüm kendiliğinden açılır. Eski sürüm açılırsa 1-2 dakika bekleyip bir daha dene.";
  $("gyap").textContent = oto ? "Şimdi güncelle" : "Oyunu kapat"; $("gyap").disabled = $("gsonra").disabled = false; $("dguncel").showModal();
};
const gHata = () => { $("gbilgi").textContent = "İndirilemedi. İnternetini denetleyip yeniden dene."; $("gyap").disabled = $("gsonra").disabled = false; }; window.guncelHata = gHata;
$("gyap").onclick = async () => {
  if (!window.SandyPC && !window.SandyApp?.guncelle) return window.close();
  $("gyap").disabled = true; $("gbilgi").textContent = "İndiriliyor. Bitince oyun kendiliğinden yeniden açılacak."; if (window.SandyApp) return SandyApp.guncelle();
  try { if (!await SandyPC.guncelle()) gHata(); } catch { gHata(); }
};
$("gbak").onclick = async () => { const d = $("gdurum"); d.hidden = false; d.textContent = "Bakılıyor..."; const v = await gBak(); if (v) { $("dhakkinda").close(); $("guncel").click(); } else d.textContent = v === null ? "Şu an bakılamadı. İnternetini denetle." : "Oyun güncel."; };
if (MASA || window.SandyApp?.sor) { $("gbak").hidden = false; setTimeout(gBak, 1500); setInterval(gBak, 30 * 60e3); }
if (/Electron/.test(navigator.userAgent)) { $("cik").hidden = false; $("cik").onclick = () => window.close(); }
// ---------- İlişkilerim ----------
const yuz = i => kisiYuz(i) ? img(kisiYuz(i), "") : "";
const RENK = ["", "#e2566b", "#e98a5c", "#c9b8d6", "#8fdca8", "#ffb55c"];
const el = (t, c, m) => { const e = document.createElement(t); if (c) e.className = c; if (m !== undefined) e.textContent = cevir(m); return e; };
const askVar = i => ["june", "vera", "daniel", "dana", "amila", "lydia"].includes(i);
const cubuk = (ad, n, sifir, renk = "#ff8fb0") => { const d = el("div", "olc"), b = el("div", "ray"), i = el("i"), p = sifir ? Math.round(Math.max(0, n) / ILISKI.SINIR * 100) : Math.round(50 + n / ILISKI.SINIR * 50); i.style.cssText = sifir ? `left:0;width:${p}%;background:${renk}` : `left:${Math.min(50, p)}%;width:${Math.abs(p - 50)}%;background:${n < 0 ? "#e2566b" : "#8fdca8"}`; if (sifir) b.classList.add("sifir"); b.append(i); b.setAttribute("role", "img"); b.setAttribute("aria-label", `${ad} yüzde ${p}`); d.append(el("span", "", ad), b, el("b", "", "%" + p)); return d; };
function hikayesi(i) { // "Kimdir" bölümü: necidir, bildiklerin ve henüz öğrenmediklerin
  const K = KIMDIR[i]; if (!K) return []; const b = bilgiler(i), kalan = K.h.length - b.length, u = el("div", "kimdir");
  u.append(el("b", "", K.is), ...b.map(t => el("p", "", t))); if (kalan) u.append(el("p", "kilit", kalan === 1 ? "Onu tanıdıkça bir şey daha öğreneceksin." : `Onu tanıdıkça ${kalan} şey daha öğreneceksin.`));
  return [el("h4", "", "Kimdir?"), u];
}
const digerleri = () => Object.keys(KIMDIR).filter(i => !ILISKI.KISI.includes(i) && (KIMDIR[i].gor ? uygun(KIMDIR[i].gor) : S.r?.[i]?.tan));
function kartlar() {
  const D = digerleri(); $("idiger").hidden = !D.length; $("idigerl").replaceChildren(...D.map(i => { const d = el("div", "dk"), f = el("span", "yuz"), y = el("div"); f.innerHTML = yuz(i); y.append(el("b", "", CHARS[i].ad), el("span", "", KIMDIR[i].is), ...bilgiler(i).map(t => el("p", "", t))); d.append(f, y); return d; }));
  const l = ILISKI.taninan(S); $("idetay").hidden = true; $("iliste").hidden = false; $("ibos").hidden = !!l.length;
  $("iliste").replaceChildren(...l.sort((a, b) => ILISKI.durum(S, b).n - ILISKI.durum(S, a).n).map(i => {
    const d = ILISKI.durum(S, i), b = el("button"), f = el("span", "yuz"), y = el("span", "yz"), s = el("span", "drm", ILISKI.oldu(S, i) ? "Hayatta değil" : d.ad); b.id = "kart-" + i; f.innerHTML = yuz(i); if (ILISKI.oldu(S, i)) b.classList.add("oldu");
    s.style.background = RENK[d.n]; y.append(el("b", "", CHARS[i].ad), el("span", "", ILISKI.tur(S, i)), s); if (!ILISKI.oldu(S, i)) { const c = el("span", "kcub"), n = el("i"), t = ILISKI.yon(S, i); n.style.width = ILISKI.duzey(S, i) + "%"; n.style.background = RENK[d.n]; c.append(n); y.append(c, el("span", "yon", t > 0 ? "▲ Son olayda yakınlaştınız" : t < 0 ? "▼ Son olayda uzaklaştınız" : "Henüz bir şey değişmedi")); } b.append(f, y); b.onclick = () => detay(i); return b;
  }));
}
function detay(i) {
  const p = ILISKI.kisi(S, i), d = ILISKI.durum(S, i), k = $("idetay"), ust = el("div", "ust"), f = el("span", "yuz"), y = el("div"), s = el("span", "drm", d.ad); f.innerHTML = yuz(i); s.style.background = RENK[d.n];
  const geri = el("button", "", "Tüm karakterler"); geri.id = "igeri"; geri.onclick = () => { kartlar(); $("kart-" + i)?.focus(); };
  y.append(el("h3", "", CHARS[i].ad), el("p", "", ILISKI.tur(S, i)), s, el("p", "", ILISKI.oldu(S, i) ? "" : d.m)); ust.append(f, y);
  const puan = el("div", "olcler"); puan.append(cubuk("Güven", p.g), cubuk("Arkadaşlık", p.a), cubuk("Saygı", p.s || 0)); if (askVar(i) && ILISKI.askOlur(S, i)) puan.append(cubuk("Aşk", p.r, true)); puan.append(cubuk("Şüphe", p.q || 0, true, "#e9a05c"));
  const dus = el("ul", "dus"); dus.append(...ILISKI.dusunce(S, i).map(t => el("li", "", t)));
  const gec = el("ol", "gec"); gec.append(...p.gec.slice().reverse().map(x => { const li = el("li"), t = Object.entries(x.d); li.append(el("span", "", x.m), el("small", "", x.b + ": " + t.map(([a, n]) => `${ILISKI.ALAN[a]} ${n > 0 ? "+" : "−"}${Math.abs(n)}`).join(", "))); li.className = ILISKI.toplam(x.d) < 0 ? "k" : ""; return li; }));
  const bag = ILISKI.baglar(S, i), B = el("ul", "dus"); B.append(...bag.map(t => el("li", "", t)));
  k.replaceChildren(geri, ust, puan, el("h4", "", "Senin hakkında"), dus, ...hikayesi(i), ...(bag.length ? [el("h4", "", "Diğerleriyle arası"), B] : []), el("h4", "", "İlişkinizin geçmişi"), p.gec.length ? gec : el("p", "", "Henüz ilişkinizi değiştiren bir şey olmadı."));
  $("iliste").hidden = $("idiger").hidden = true; k.hidden = false; $("diliski").scrollTop = 0; geri.focus();
}
const iliskiAc = () => { kartlar(); $("diliski").showModal(); };
$("iliski").onclick = iliskiAc; $("telb").onclick = telefonAc; $("telgeri").onclick = telListe;
function izAc() {
  const v = S.v, l = Object.keys(IPUC).filter(k => v[k]); $("izbilgi").textContent = l.length ? `${l.length} ipucu buldun. Parçaları birleştirmek sana kalmış.` : "Henüz bir iz bulmadın.";
  $("izler").replaceChildren(...l.map(k => { const li = document.createElement("li"), b = document.createElement("b"); b.textContent = cevir(IPUC[k][0]); li.append(b, cevir(IPUC[k][1])); return li; })); $("diz").showModal();
}
$("miz").onclick = izAc;
$("mkarar").onclick = () => {
  const iz = S.iz || [], sc = S.log.filter(x => x[0] === "*");
  $("kararlar").replaceChildren(...Object.entries(ILISKI.IZ).flatMap(([t, ad]) => { const l = iz.filter(x => x.t === t); if (!l.length) return []; const u = el("ul", "dus"); u.append(...l.map(x => { const li = el("li", "", x.m); li.append(el("small", "", x.b)); return li; })); return [el("h3", "", ad), u]; }), el("h3", "", "Bütün seçimlerin"), (() => { const u = el("ol", "gec"); u.append(...sc.map(x => { const li = el("li"); li.append(el("span", "", x[1]), el("small", "", x[2] || "Montana")); return li; })); return sc.length ? u : el("p", "", "Henüz seçim yapmadın."); })());
  $("dkarar").showModal();
};
function onizle() { $("onizle").innerHTML = img($("ck").checked ? IMG.kisi.kadin : IMG.kisi.ben, "foto"); const k = $("ck").checked, a = $("ad"); if (["Logan", "Elena", ""].includes(a.value.trim())) a.value = k ? "Elena" : "Logan"; }
$("yeni").onclick = () => { $("kur").hidden = false; onizle(); if (!matchMedia("(pointer:coarse)").matches) $("ad").focus(); };
$("vazgec").onclick = () => $("kur").hidden = true;
$("kurf").onchange = onizle;
$("kurf").onsubmit = e => {
  e.preventDefault();
  const kadin = $("ck").checked; let ad = $("ad").value.trim() || (kadin ? "Elena" : "Logan"); if (kadin && ad.toLocaleLowerCase("tr") === "logan") ad = "Elena"; // iki Logan karışmasın
  const eskiS = oku(KEY); if (eskiS && !eskiS.bitti && (eskiS.log || []).length > 15) yaz(EKEY, { an: Date.now(), veri: JSON.stringify(eskiS) }); // yeni oyun eskisini silmesin
  S = { ad, soyad: ADLAR.soyad($("soyad").value), id: "basla", i: 0, bg: "montana", v: { para: 200, dolar: true, vicdan: 2, saygi: 0, dost: 1, cins: kadin ? "k" : "e", ...(kadin ? { ilk: "logan", laura: true } : {}) }, log: [], gec: [] };
  ac();
};
$("devam").onclick = () => { S = oku(KEY); ac(true); };
$("mson").onclick = () => arsivAc("sonlar");
const tikla = () => { if (!S || $("oyun").hidden || MINI.acik) return; if (bakis) return bak(-1); if (yazi) { clearInterval(yazi); yazi = 0; $("metin").textContent = tam; if (S.son?.m) telCiz(); sonra(); } else if (!$("sec").children.length) ilerle(); };
$("kutu").onclick = $("sahne").onclick = tikla; $("bolum").onclick = bolumKapat;
$("menu").onclick = () => { $("mbil").textContent = `${cevir(S.bolumAd) || "Montana"}, hikâyenin %${yuzde()} kadarı tamamlandı`; $("dmenu").showModal(); };
$("syeni").onclick = () => { ana(); $("yeni").click(); }; $("onceki").onclick = e => { e.stopPropagation(); bak(1); };
addEventListener("wheel", e => { if (!S || $("oyun").hidden || !$("bolum").hidden || !$("son").hidden || document.querySelector("dialog[open]") || Math.abs(e.deltaY) < 20 || e.timeStamp - (bak.an || 0) < 160) return; if (e.deltaY < 0 || bakis) { bak.an = e.timeStamp; bak(e.deltaY < 0 ? 1 : -1); } }, { passive: true });
$("mana").onclick = $("sana").onclick = ana;
$("mlog").onclick = () => { $("gecmis").replaceChildren(...S.log.map(([k, t, z]) => { const tl = z === "tel" && k !== "*", p = document.createElement("p"); if (k === "*") { p.className = "s"; p.textContent = "Seçimin: " + filtre(t); } else { if (k) { const b = document.createElement("b"); b.textContent = kisiAd(k) + (tl ? " (mesaj): " : ": "); p.append(b); } p.append(filtre(t)); } return p; })); $("dlog").showModal(); $("dlog").scrollTop = 1e6; };
document.querySelectorAll("[data-k]").forEach(b => b.onclick = () => b.closest("dialog").close());
document.querySelectorAll("dialog").forEach(d => d.addEventListener("close", () => { if (S && !$("oyun").hidden && !yazi) otoKur(); }));
// Telefon uygulaması: geri tuşu önce açık pencereyi kapatır, sonra menüyü açar; ana ekrandaysa uygulama kapanır (false)
if (window.SandyApp) document.querySelectorAll(".masaustu").forEach(e => e.hidden = true);
window.geriTusu = () => {
  const d = [...document.querySelectorAll("dialog[open]")].pop(); if (d?.id === "dmini") return true; if (d) { d.close(); return true; }
  if (!$("kur").hidden) { ana(); return true; } if (!$("oyun").hidden) { if ($("bolum").hidden && $("son").hidden) $("menu").click(); else if (!$("son").hidden) ana(); return true; }
  return false;
};
addEventListener("keydown", e => {
  if (e.repeat || document.querySelector("dialog[open]") || $("oyun").hidden || !$("son").hidden) return;
  if (e.key === "Escape") { e.preventDefault(); return $("menu").click(); }
  if (e.key.toLowerCase() === "m") { AYAR.sessiz = !AYAR.sessiz; yaz(AKEY, AYAR); ayarUygula(); return bildir(AYAR.sessiz ? "Ses kapandı" : "Ses açıldı", "ipucu"); }
  if (e.key.toLowerCase() === "g" && !$("atla").hidden && $("bolum").hidden) return atla();
  if (e.key === "ArrowLeft" && $("bolum").hidden) return bak(1); if (e.key === "ArrowRight" && bakis) return bak(-1);
  const ok = e.key === " " || e.key === "Enter";
  if (!$("bolum").hidden) { if (ok) { e.preventDefault(); bolumKapat(); } return; }
  if (e.key.toLowerCase() === "b" && e.target.tagName !== "INPUT") return izAc();
  if (e.key.toLowerCase() === "i" && e.target.tagName !== "INPUT") return iliskiAc();
  if (e.key.toLowerCase() === "t" && e.target.tagName !== "INPUT") return telefonAc();
  if (/^[1-9]$/.test(e.key) && hazir[e.key - 1]) hazir[e.key - 1]();
  else if (ok && e.target.tagName !== "BUTTON") { e.preventDefault(); tikla(); }
});
/* Kontrol paneli: yalnız test sürümünde. arac/test/yap.sh bu dosyayı game.js'in içine ekler, ana oyunda bulunmaz. */
const PKEY = "sandytest-kontrol", PK = oku(PKEY) || {}, pyaz = () => yaz(PKEY, PK); // sahne → { d: iyi|kotu, n: not, s: söz, k: koşullar, t: tür }
const E = (t, o = {}, ...c) => { const e = document.createElement(t); for (const [k, v] of Object.entries(o)) k in e ? e[k] = v : e.setAttribute(k, v); e.append(...c.filter(x => x != null)); return e; };
if (!oku(AKEY)) { AYAR.sure = "0"; AYAR.hiz = "4"; }

// her sahnenin bölümü ve okuma sırası
const PSIRA = [], PBOL = {}, POLU = [];
{ const g = new Set(), ch = k => SAHNE[k].map(l => l.replace(/^\[.*?\]\s*/, "")).find(l => l.startsWith("@ch "))?.slice(4).split("|").map(x => x.trim());
  const git = k => SAHNE[k].flatMap(l => { const t = l.replace(/^\[.*?\]\s*/, ""); return t.startsWith("? ") ? [t.split(" -> ")[1].split(";")[0].trim()] : t.startsWith("-> ") ? [t.slice(3).trim()] : []; }).filter(k => SAHNE[k]);
  var PGIT = Object.fromEntries(Object.keys(SAHNE).map(k => [k, [...new Set(git(k))]])), PGEL = {}; for (const k in PGIT) for (const x of PGIT[k]) (PGEL[x] ||= []).push(k);
  (function gez(k) { g.add(k); for (const x of [...PGIT[k]].reverse()) if (!g.has(x)) gez(x); PSIRA.unshift(k); })("basla");
  let son = ["Bölüm 1", "Montana"]; const yer = {}; for (const k of PSIRA) { const a = ch(k), b = (PGEL[k] || []).filter(x => PBOL[x]).sort((x, y) => yer[y] - yer[x])[0]; PBOL[k] = a || PBOL[b] || son; yer[k] = PSIRA.indexOf(k); }
  POLU.push(...Object.keys(SAHNE).filter(k => !g.has(k))); }
// metin, seçilen karaktere göre oyundaki adlarla gösterilir
const pcev = (t, c) => { const e = S; S = { ad: c === "k" ? "Elena" : "Logan", v: { cins: c, ilk: c === "k" ? "logan" : "", laura: c === "k" } }; try { return cevir(t); } finally { S = e; } };
const ptemiz = (t, c = "e") => pcev(t, c).replace(/[\[{]foto:(\w+)[\]}]/, "(fotoğraf: $1)").replace(/\{(\w+)\}/g, (_, k) => ({ ad: c === "k" ? "Elena" : "Logan", sac: "(saç rengi)", Sac: "(Saç rengi)" })[k] || "(sevgili)");

// hangi sahne ve satır hangi karakterde çıkabilir: o karakterin elde edebileceği durumlar büyüdükçe yeniden taranır
const PAY = l => { const m = l.match(/^\[(.*?)\]\s*(.*)$/); return m ? [m[1], m[2]] : ["", l]; };
const PETKI = l => l.startsWith("@oyun ") ? l.split("|").slice(3, 5).join(" ") : l.startsWith("@set ") ? l.slice(5) : l.startsWith("@olay ") ? l.slice(6).split("|")[0] : l.startsWith("? ") ? l.split(" -> ")[1].split(";")[1] || "" : "";
const PHEP = new Set(Object.values(SAHNE).flat().flatMap(l => PETKI(PAY(l)[1]).trim().split(/\s+/)).map(t => t.match(/^\w+/)?.[0]).concat(Object.keys(SAHNE).map(k => "s_" + k), "cins", "ilk", "laura"));
const PDUR = {}, PULAS = {};
const polur = (q, c) => (q || "").trim().split(/\s+/).filter(Boolean).every(t => {
  if (/[<>.]/.test(t)) return true; const n = t[0] === "!", [k, x] = t.replace("!", "").split("="), D = PDUR[c]; if (!PHEP.has(k)) return true;
  const v = D.get(k), o = !!v && (x ? x.split("|").some(y => v.has(y)) : true); return n ? !(o && (k === "cins" || k === "ilk" || k === "laura")) : o; });
for (const c of ["e", "k"]) {
  const D = PDUR[c] = new Map([["cins", new Set([c])]]), G = PULAS[c] = new Set(["basla"]); if (c === "k") (D.set("ilk", new Set(["logan"])), D.set("laura", new Set([true])));
  for (let boy = -1, yeni = 0; boy !== yeni;) { boy = yeni; for (const k of G) { D.set("s_" + k, new Set(["1"]));
      for (const h of SAHNE[k]) { const [q, l] = PAY(h); if (!polur(q, c)) continue; const sec = l.startsWith("? "), p = sec ? l.split(" -> ")[1].split(";") : null; if (sec && !polur(p[2], c)) continue;
        for (const t of PETKI(l).trim().split(/\s+/)) { const m = t.match(/^(\w+)(?:=(\S+))?$/); if (m && m[2] !== "0") (D.get(m[1]) || D.set(m[1], new Set()).get(m[1])).add(m[2] || "1"); }
        const g = sec ? p[0].trim() : l.startsWith("-> ") ? l.slice(3).trim() : ""; if (SAHNE[g]) G.add(g); if (g && !sec && q.split(/\s+/).every(t => !t || /^!?(?:(?:cins|ilk)=|laura$)/.test(t))) break; } }
    yeni = G.size; for (const v of D.values()) yeni += v.size; }
}
for (const k of ["birlikte_yavas", "birlikte_atesli", "birlikte_birak", "bebek_hayir"]) PULAS.k.delete(k); // kadın karakterde yalnız 3.7.0 öncesi kayıtlarda açılır
const pkim = k => PULAS.e.has(k) ? PULAS.k.has(k) ? "" : "e" : PULAS.k.has(k) ? "k" : "", PKAD = { e: "Erkek", k: "Kadın", "": "İkisi" };
const petiket = k => E("span", { className: "kim " + (pkim(k) || "iki"), textContent: PKAD[pkim(k)], title: pkim(k) ? `Yalnız ${PKAD[pkim(k)].toLocaleLowerCase("tr")} karakterde çıkar` : "İki karakterde de çıkar" });
const pkos = (q, c) => q.trim().split(/\s+/).map(t => { const n = t[0] === "!", [k, x] = t.replace("!", "").split("="), AD = i => CHARS[i] ? pcev(CHARS[i].ad, c) : { yok: "yok", bitti: "ayrılmış" }[i] || i;
  const y = k === "cins" ? ((x === "k") !== n ? "kadın karakter" : "erkek karakter") : k === "is" && x ? "iş " + x.split("|").join(" ya da ") : k === "ask" && x ? "sevgili " + x.split("|").map(AD).join(" ya da ") : k === "flort" && x ? "yakınlaştığı " + x.split("|").map(AD).join(" ya da ") : null; return y ? (n && k !== "cins" ? "değil: " : "") + y : t; }).join(", ");
const pgor = k => pkim(k) || $("pcins")?.value || pbak, pilk = k => { const c = pgor(k), l = SAHNE[k].map(PAY).filter(([q]) => polur(q, c)).map(x => x[1]).find(l => !/^(@|\?|->)/.test(l)) || k; return ptemiz(l.replace(/^(\w+)(\(\w+\))?: /, (m, a) => a === "ben" ? "Sen: " : CHARS[a] ? CHARS[a].ad + ": " : a === "sev" ? "Sevgili: " : m), c); };
let pbak = "e"; // iki karakterde de çıkan sahnelerde gösterilen metin

// istenen sahneye gerçek seçimlerle ulaşan bir oynanış kurar
function pyol(hedef, ist) {
  const UL = new Set([hedef]); for (const q = [hedef]; q.length;) for (const x of PGEL[q.pop()] || []) if (!UL.has(x)) { UL.add(x); q.push(x); }
  const bas = performance.now(), uy = v => (!ist.is || v.is === ist.is) && (!ist.ask || (v.ask || "") === ist.ask);
  const erken = v => (!ist.is || !v.is || v.is === ist.is); let n = 0;
  while (performance.now() - bas < 2500) {
    n++; const c = ist.cins || (Math.random() < .5 ? "e" : "k");
    const s = { ad: c === "e" ? "Logan" : "Elena", id: "basla", i: 0, bg: "montana", v: { para: 200, dolar: true, vicdan: 2, saygi: 0, dost: 1, cins: c, ...(c === "e" ? {} : { ilk: "logan", laura: true }) }, r: {}, iz: [], log: [], gec: [] };
    for (let a = 0; a < 420; a++) {
      if (s.id === hedef && a) { if (uy(s.v)) return s; if (!erken(s.v)) break; }
      if (s.id === hedef && hedef === "basla") return s;
      s.v["s_" + s.id] = true; let git = null, bit = false; const o = [];
      for (let l of SAHNE[s.id]) {
        const m = l.match(/^\[(.*?)\]\s*(.*)$/); if (m) { if (!ILISKI.uygun(m[1], s)) continue; l = m[2]; }
        if (l.startsWith("-> ")) { git = l.slice(3).trim(); break; }
        if (l.startsWith("? ")) { const [a, b] = l.slice(2).split(" -> "), [t, e, q] = b.split(";").map(x => x.trim()); if (ILISKI.uygun(q, s)) o.push([t, e, a]); }
        else if (l.startsWith("@oyun ")) ILISKI.etki(l.slice(6).split("|")[Math.random() < .5 ? 3 : 4].trim(), s); else if (l.startsWith("@set ")) ILISKI.etki(l.slice(5), s); else if (l.startsWith("@olay ")) { const [e, t] = l.slice(6).split("|"); ILISKI.etki(e, s, t.trim()); }
        else if (l.startsWith("@bg ")) { s.bg = l.slice(4); s.muz = ""; } else if (l.startsWith("@muzik ")) s.muz = l.slice(7);
        else if (l.startsWith("@ch ")) s.bolumAd = l.split("|")[1].trim(); else if (l === "@end") bit = true;
        else if (l[0] !== "@") { const k = l.match(/^(\w+)(?:\(\w+\))?:\s/)?.[1], i = k === "sev" ? s.v.eski : k === "giz" ? s.v.flort : k; if (CHARS[i] && i !== "ben") ILISKI.kisi(s, i).tan = true; }
      }
      if (bit) break;
      if (!git) { let p = o.filter(x => UL.has(x[0]) && !(ist.is && /\bis=(\w+)/.test(x[1]) && RegExp.$1 !== ist.is) && !(ist.ask && /\bask=(\w+)/.test(x[1]) && RegExp.$1 !== ist.ask && Math.random() < .9)); if (!p.length) break; p = p[Math.random() * p.length | 0]; ILISKI.etki(p[1], s, p[2]); s.log.push(["*", p[2], s.bolumAd]); git = p[0]; if (git === "ates_iki") s.v.herkes = true; }
      if (!UL.has(git)) break; s.id = git;
    }
  }
  return null;
}
const pist = k => ({ cins: pgor(k), is: $("pis").value, ask: $("pask").value });
function pgit(k) {
  $("pdurum").textContent = "Yol aranıyor…"; setTimeout(() => {
    const s = pyol(k, pist(k)); $("pdurum").textContent = "";
    if (!s) return $("pdurum").textContent = "Bu seçeneklerle bu sahneye ulaşan bir yol bulamadım. Yukarıdan “fark etmez” seçip tekrar dene.";
    clearInterval(yazi); yazi = 0; S = s; kapatHepsi(); $("son").hidden = $("bolum").hidden = true; ac(); pcub();
  }, 30);
}

// Görünüm düğmesi: Ayarlar'daki seçeneği değiştirir
let pgd = null; function pgorunum(v) { if (v) { AYAR.karakter = v; yaz(AKEY, AYAR); ayarUygula(); } if (pgd) pgd.textContent = AYAR.karakter === "gercek" ? "Karakterler: gerçekçi" : "Karakterler: çizgi roman"; }

// alttaki çubuk
const cub = E("div", { id: "pdug" }), cad = E("b"); document.body.append(cub);
const oyunda = () => S && !$("oyun").hidden;
function pcub() {
  const k = oyunda() ? S.id : ""; cad.replaceChildren(k ? k : "Test sürümü", E("small", {}, k ? `${S.v.cins === "k" ? "Kadın" : "Erkek"} karakter, ${cevir(PBOL[k]?.[1] || "")}${PK[k] ? PK[k].d === "iyi" ? ", tamam" : ", sorunlu" : ""}` : "ana oyundan ayrı, kayıtların karışmaz"));
  for (const b of cub.querySelectorAll("[data-o]")) b.hidden = !k;
}
const pd = (t, f, o, c = "") => { const b = E("button", { type: "button", textContent: t, className: c }); if (o) b.dataset.o = 1; b.onclick = e => { e.stopPropagation(); f(); b.blur(); pcub(); }; return b; };
cub.append(cad,
  pd("Sorun var", () => pnot(S.id), 1, "kotu"), pd("Bu sahne tamam", () => { PK[S.id] = { d: "iyi" }; pyaz(); }, 1, "iyi"),
  pd("Sahneyi baştan", () => { const x = pbas; if (x && x[0] === S.id) { S = JSON.parse(x[1]); clearInterval(yazi); yazi = 0; $("bolum").hidden = $("son").hidden = true; ac(); } }, 1),
  pd("Seçime atla", () => { for (let i = 0; i < 300 && !S.bitti && !MINI.acik && !$("sec").children.length; i++) { if (!$("bolum").hidden) bolumKapat(); else ilerle(); } clearInterval(yazi); yazi = 0; $("metin").textContent = tam; }, 1),
  pgd = pd("Karakterler", () => pgorunum(AYAR.karakter === "gercek" ? "cizgi" : "gercek")),
  pd("Kontrol paneli", pac));
pgorunum();
let pbas = null, pson = ""; setInterval(() => { if (!oyunda()) { if (pson !== "-") { pson = "-"; pcub(); } return; } if (S.id !== pson) { pson = S.id; pbas = [S.id, JSON.stringify({ ...S, i: 0, son: null, gec: [], bekle: null, bitti: false })]; pcub(); } }, 120);

// sorun yazma penceresi
const TUR = ["Yazı hatası", "Anlamsız ya da kopuk", "Yanlış resim", "Yanlış kişi", "Ses", "Seçim yanlış yere gidiyor", "Diğer"];
const dn = E("dialog", { id: "dnot" }), nt = E("textarea", { placeholder: "Neyi yanlış, nasıl olmalı?" }), ns = E("select", {}, ...TUR.map(t => E("option", { textContent: t }))), nb = E("p"); let nk = "", nz = "";
dn.append(E("h2", { textContent: "Sorunu yaz" }), nb, E("p", {}, ns), nt, E("div", { className: "dug" }, pd("Vazgeç", () => dn.close()), pd("Kaydet", () => { PK[nk] = { d: "kotu", n: nt.value.trim(), t: ns.value, s: nz, k: nkos }; pyaz(); dn.close(); if ($("dpanel").open) pciz(); pcub(); }, 0, "main"))); document.body.append(dn);
let nkos = "";
function pnot(k) {
  const o = PK[k]?.d === "kotu" ? PK[k] : null, canli = oyunda() && S.id === k && !$("dpanel").open; nk = k;
  nz = canli && S.son ? (S.son.k ? (CHARS[S.son.k]?.ad || S.son.k) + ": " : "") + S.son.t : o?.s || ""; const v = S?.v;
  nkos = canli ? [v.cins === "k" ? "kadın" : "erkek", v.is && "iş " + v.is, v.ask && "sevgili " + (CHARS[v.ask] ? cevir(CHARS[v.ask].ad) : v.ask), "mekân " + S.bg].filter(Boolean).join(", ") : o?.k || "";
  nb.textContent = `${k}${nz ? ": “" + nz + "”" : ""}`; nt.value = o?.n || ""; ns.value = o?.t || TUR[0]; dn.showModal(); nt.focus();
}

// panel
const sel = (id, ad, o) => E("select", { id, title: ad }, ...o.map(([v, t]) => E("option", { value: v, textContent: t })));
const dp = E("dialog", { id: "dpanel" }), psol = E("div", { className: "psol" }), psag = E("div", { className: "psag" }); let psek = "bolum", psec = "basla", ptar = null;
const sekme = [["bolum", "Bölümler"], ["sorun", "Sorunlar"], ["mini", "Mini oyunlar"], ["tara", "Otomatik tarama"]].map(([k, t]) => { const b = E("button", { type: "button", textContent: t }); b.dataset.k2 = k; b.onclick = () => { psek = k; pciz(); }; return b; });
const suz = E("div", { id: "psuz" }, E("input", { id: "para2", type: "search", placeholder: "Sahne adı ya da cümle ara" }), sel("pcins", "Karakter", [["", "Karakter: fark etmez"], ["e", "Erkek"], ["k", "Kadın"]]), sel("pis", "İş", [["", "İş: fark etmez"], ["polis", "Polis"], ["illegal", "İllegal"], ["avukat", "Avukat"], ["ciftci", "Çiftçi"]]), sel("pask", "Sevgili", [["", "Sevgili: fark etmez"], ...[["june", "June"], ["vera", "Mady"], ["dana", "Dana"]].map(([k, a]) => [k, `${pcev(a, "k")} / ${pcev(a, "e")}`]), ["daniel", `${pcev("Daniel", "k")} / ${pcev("Daniel", "e")}`], ["amila", `${pcev("Amila", "k")} / ${pcev("Amila", "e")}`], ["yok", "Yalnız"], ["bitti", "Ayrılmış"]]));
const kap = E("button", { type: "button", textContent: "Kapat" }); kap.onclick = () => dp.close();
dp.append(E("header", {}, E("h2", { textContent: "Kontrol paneli" }), ...sekme, kap), suz, E("div", { className: "pgov" }, psol, psag)); document.body.append(dp); $("para2").oninput = $("pcins").onchange = () => pciz(true);
const PARA = {}, para = k => PARA[k] ||= [k, SAHNE[k].join(" "), pcev(SAHNE[k].join(" "), "e"), pcev(SAHNE[k].join(" "), "k")].join(" ").toLocaleLowerCase("tr");
function pac() { if (oyunda()) { psec = S.id; pbak = S.v.cins; if ($("pcins").value) $("pcins").value = pbak; } pciz(); if (!dp.open) dp.showModal(); psol.querySelector(".sec")?.scrollIntoView({ block: "center" }); }
const nokta = k => E("em", { className: PK[k]?.d || "" });
function psatir(k) { const b = E("button", { type: "button", className: k === psec ? "sec" : "", title: k }, nokta(k), E("i", { textContent: pilk(k) }), petiket(k)); b.onclick = () => { psec = k; psol.querySelector(".sec")?.classList.remove("sec"); b.classList.add("sec"); pdetay(); }; return b; }
function pciz() {
  sekme.forEach(b => b.setAttribute("aria-selected", b.dataset.k2 === psek)); suz.hidden = psek !== "bolum"; suz.style.display = psek !== "bolum" ? "none" : "";
  if (psek === "sorun") return psorun(); if (psek === "tara") return ptara(); if (psek === "mini") return pmini();
  const q = $("para2").value.trim().toLocaleLowerCase("tr"), G = new Map; for (const k of PSIRA) { if (q && !para(k).includes(q)) continue; const pc = $("pcins").value; if (pc && !PULAS[pc].has(k)) continue; const b = pcev(PBOL[k].join(": "), pc || "e"); G.has(b) || G.set(b, []); G.get(b).push(k); }
  psol.replaceChildren(...[...G].map(([b, L]) => { const n = L.filter(k => PK[k]).length, h = L.filter(k => PK[k]?.d === "kotu").length; return E("details", { open: !!q || L.includes(psec) }, E("summary", {}, b, E("span", { textContent: `${n}/${L.length}${h ? `, ${h} sorun` : ""}` })), ...L.map(psatir)); }));
  if (!G.size) psol.replaceChildren(E("p", { style: "padding:16px", textContent: "Bu arama için sahne yok." })); pdetay();
}
const link = k => { const b = E("button", { type: "button", className: "link", textContent: k }); b.onclick = () => { psek = "bolum"; $("para2").value = ""; psec = k; pciz(); psol.querySelector(".sec")?.scrollIntoView({ block: "center" }); }; return b; };
function pdetay() {
  const k = psec, o = PK[k], c = pgor(k), tek = pkim(k);
  const L = SAHNE[k].filter(l => { const [q, t] = PAY(l); return polur(q, c) && !(t.startsWith("? ") && !polur(t.split(" -> ")[1].split(";")[2], c)); }).map(l => { let q = ""; const m = l.match(/^\[(.*?)\]\s*(.*)$/); if (m) { q = m[1]; l = m[2]; } const qe = q ? E("small", { textContent: "yalnız: " + pkos(q, c) }) : null;
    if (l.startsWith("@")) return E("div", { className: "sat sis" }, qe, pcev(l, c).replace("@bg ", "Mekân: ").replace("@muzik ", "Müzik: ").replace("@kisi ", "Ekrandaki kişi: ").replace("@set ", "Etki: ").replace("@olay ", "Olay: ").replace("@telkapat", "Telefon kapanır").replace("@telsil ", "Konuşma silinir: ").replace("@tel ", "Telefon: ").replace("@mesaj ", "Okunmamış mesaj: ").replace("@ch ", "Bölüm: ").replace("@off", "Kişiler ekrandan çıkar").replace("@end", "Son"));
    if (l.startsWith("-> ")) return E("div", { className: "sat" }, qe, "Devamı: ", link(l.slice(3).trim()));
    if (l.startsWith("? ")) { const [a, b] = l.slice(2).split(" -> "), [g, e, s] = b.split(";").map(x => x.trim()); return E("div", { className: "sat sc" }, qe, "Seçim: " + ptemiz(a, c) + " → ", link(g), E("small", { textContent: [e && " etki " + e, s && " koşul " + pkos(s, c)].filter(Boolean).join(",") })); }
    const x = l.match(/^(\w+)(?:\((\w+)\))?:\s(.+)$/); if (x && (CHARS[x[1]] || x[1] === "sev" || x[1] === "giz")) return E("div", { className: "sat" }, qe, E("b", { textContent: (x[1] === "ben" ? "Sen" : (CHARS[x[1]] ? pcev(CHARS[x[1]].ad, c) : "Sevgili")) + (x[2] ? ` (${x[2]})` : "") + ": " }), ptemiz(x[3], c)); return E("div", { className: "sat" }, qe, ptemiz(l, c)); });
  psag.replaceChildren(E("h3", { textContent: k }), E("p", { className: "bil", textContent: pcev(PBOL[k]?.join(": ") || "", c) }),
    E("div", { className: "kimsat" }, petiket(k), tek ? `Bu sahne yalnız ${PKAD[tek].toLocaleLowerCase("tr")} karakterde çıkar.` : "İki karakterde de çıkar. Metni göster:", ...(tek ? [] : ["e", "k"].map(x => { const b = pd(PKAD[x], () => { pbak = x; if ($("pcins").value) $("pcins").value = x; pciz(); }); b.setAttribute("aria-pressed", c === x); return b; }))), o?.d === "kotu" ? E("div", { className: "pson kotu", textContent: `${o.t}: ${o.n || "not yok"}` }) : o ? E("div", { className: "pson iyi", textContent: "Kontrol edildi, tamam." }) : "",
    E("div", { className: "dug" }, pd("Bu sahneyi oyna", () => pgit(k), 0, "main"), pd("Tamam", () => { PK[k] = { d: "iyi" }; pyaz(); pciz(); }), pd("Sorun var", () => pnot(k)), o ? pd("İşareti kaldır", () => { delete PK[k]; pyaz(); pciz(); }) : ""), E("p", { id: "pdurum", role: "status" }),
    ...(PGEL[k]?.length ? [E("p", { className: "bil" }, "Buraya gelen sahneler: ", ...PGEL[k].flatMap(x => [link(x), " "]))] : []), ...L); psag.scrollTop = 0;
}
const prapor = () => { const L = PSIRA.filter(k => PK[k]?.d === "kotu"); return `Son Durak Sandy test raporu, ${new Date().toLocaleString("tr-TR")}\nKontrol edilen: ${Object.keys(PK).length}/${PSIRA.length} sahne, sorunlu: ${L.length}\n\n` + L.map((k, i) => { const o = PK[k]; return `${i + 1}. [${k}] ${pcev(PBOL[k][1], "e")} | ${o.t}\n${o.s ? `   Söz: ${o.s}\n` : ""}   Not: ${o.n || "-"}${o.k ? `\n   Durum: ${o.k}` : ""}`; }).join("\n\n"); };
function psorun() {
  const L = PSIRA.filter(k => PK[k]?.d === "kotu"), iy = PSIRA.filter(k => PK[k]?.d === "iyi").length; psol.replaceChildren(...L.map(k => { const b = E("button", { type: "button" }, nokta(k), E("i", { textContent: `${PK[k].t}: ${PK[k].n || pilk(k)}` })); b.onclick = () => link(k).onclick(); return b; }));
  if (!L.length) psol.replaceChildren(E("p", { style: "padding:16px", textContent: "Henüz işaretlediğin bir sorun yok." }));
  const t = E("textarea", { readOnly: true, value: prapor(), style: "width:100%;min-height:46vh;background:#170d1f;border:2px solid #6b4b7c;border-radius:10px;padding:12px;font:inherit" }), d = E("p", { role: "status" });
  psag.replaceChildren(E("h3", { textContent: "Rapor" }), E("p", { className: "bil", textContent: `${PSIRA.length} sahnenin ${iy} tanesi tamam, ${L.length} tanesi sorunlu. Raporu kopyalayıp Claude'a yapıştır.` }), E("div", { className: "dug" }, pd("Raporu kopyala", async () => { try { await navigator.clipboard.writeText(t.value); } catch { t.select(); document.execCommand("copy"); } d.textContent = "Kopyalandı."; }, 0, "main"), pd("Dosya olarak indir", () => { const a = E("a", { href: URL.createObjectURL(new Blob([t.value], { type: "text/plain" })), download: "sandy-test-raporu.txt" }); a.click(); })), d, t);
}
// mini oyunlar: tek tek denenir ya da geçtiği sahneye gidilir
function pmini() {
  psol.replaceChildren(E("p", { style: "padding:16px;line-height:1.5", textContent: "“Dene” yalnız mini oyunu açar, hikâyeye dokunmaz. Kazanınca ya da kaybedince ne olduğunu görmek için sahne adına bas, sonra “Bu sahneyi oyna” de." }));
  const son = E("p", { role: "status" });
  psag.replaceChildren(E("h3", { textContent: "Mini oyunlar" }), son, ...PSIRA.flatMap(k => SAHNE[k].map(l => PAY(l)[1]).filter(l => l.startsWith("@oyun ")).map(l => { const [tur, bas, ac_] = l.slice(6).split("|").map(x => x.trim()); return E("div", { className: "pson" }, E("b", { textContent: bas + " " }), link(k), " ", pd("Dene", () => MINI.oyna(tur, pcev(bas, "e"), pcev(ac_, "e"), k.startsWith("vic") ? "v" : "", s => { son.textContent = bas + (s ? ": başardın." : ": olmadı."); }))); })));
}
// kendi kendine tarama
async function ptaraYap() {
  const R = [], ek = (kotu, m, k) => R.push([kotu, m, k]), dur = m => { $("ptd").textContent = m; }, cb = x => $("pcub").firstChild.style.width = x * 100 + "%", bek = () => new Promise(r => setTimeout(r));
  dur("Sahneler ve bağlantılar okunuyor…");
  for (const k in SAHNE) { let cik = false; for (let l of SAHNE[k]) { l = l.replace(/^\[.*?\]\s*/, ""); const h = l.startsWith("? ") ? l.split(" -> ")[1]?.split(";")[0].trim() : l.startsWith("-> ") ? l.slice(3).trim() : null; if (h != null || l === "@end") cik = true; if (h != null && !SAHNE[h]) ek(1, `Seçim olmayan bir sahneye gidiyor: ${h}`, k); if (l.startsWith("@bg ") && !IMG.bg[l.slice(4)]) ek(1, `Mekânın resmi yok: ${l.slice(4)}`, k); const c = l.match(/^(\w+)(?:\(\w+\))?:\s/)?.[1]; if (c && CHARS[c] && c !== "ben" && c !== "numara" && !IMG.kisi[c]) ek(1, `Kişinin resmi yok: ${CHARS[c].ad}`, k); if (/\{\w*$|\{(?!ad|sev|giz|sac|Sac|foto)\w*\}/.test(l)) ek(1, `Bozuk işaret: ${l}`, k); } if (!cik) ek(1, "Sahne hiçbir yere gitmiyor", k); }
  for (const k of POLU) ek(1, "Bu sahneye hiçbir yerden gelinmiyor", k);
  const D = [...new Set([...Object.values(IMG.bg), ...Object.values(IMG.kisi)])]; let n = 0;
  await Promise.all(D.map(f => new Promise(r => { const i = new Image(); i.onload = () => { n++; r(); }; i.onerror = () => { ek(1, `Resim açılmıyor: ${f}`); r(); }; i.src = "img/" + f; }))); dur(`${n} resim açıldı. Hikâye oynanıyor…`);
  const gor = new Set, son = {}, N = 1500; let tak = 0;
  for (let r = 0; r < N; r++) {
    const c = Math.random(), s = { v: { para: 200, dolar: true, vicdan: 2, saygi: 0, dost: 1, cins: c < .5 ? "e" : "k", ...(c < .5 ? {} : { ilk: "logan", laura: true }) }, r: {}, iz: [] }; let id = "basla", bit = false, a = 0;
    while (!bit) { if (a++ > 420) { tak++; ek(1, "Oyun burada dönüp duruyor", id); break; } gor.add(id); s.v["s_" + id] = true; let git = null; const o = [];
      for (let l of SAHNE[id]) { const m = l.match(/^\[(.*?)\]\s*(.*)$/); if (m) { if (!ILISKI.uygun(m[1], s)) continue; l = m[2]; } if (l.startsWith("-> ")) { git = l.slice(3).trim(); break; } if (l.startsWith("? ")) { const [t, e, q] = l.split(" -> ")[1].split(";").map(x => x.trim()); if (ILISKI.uygun(q, s)) o.push([t, e]); } else if (l.startsWith("@oyun ")) ILISKI.etki(l.slice(6).split("|")[Math.random() < .5 ? 3 : 4].trim(), s); else if (l.startsWith("@set ")) ILISKI.etki(l.slice(5), s); else if (l.startsWith("@olay ")) ILISKI.etki(l.slice(6).split("|")[0], s); else if (l === "@end") bit = true; }
      if (bit) { son[s.v.son] = (son[s.v.son] || 0) + 1; break; } if (!git) { if (!o.length) { tak++; ek(1, "Burada seçilecek hiçbir şey çıkmadı", id); break; } let p = o; if (id === "karar" && Math.random() < .8) p = o.slice(0, 1); p = p[Math.random() * p.length | 0]; ILISKI.etki(p[1], s); git = p[0]; } if (!SAHNE[git]) break; id = git; }
    if (r % 25 === 0) { cb(r / N); await bek(); if (!$("ptd")) return; }
  }
  cb(1); const nad = PSIRA.filter(k => !gor.has(k)), yk = Object.keys(ENDINGS).filter(k => !son[k]);
  for (const k of yk) ek(0, `${N} oynanışta bu son hiç çıkmadı: ${ENDINGS[k][0]}`); for (const k of nad) ek(0, `${N} oynanışta bu sahne hiç çıkmadı, çok nadir olabilir`, k);
  ptar = { R, oz: `${Object.keys(SAHNE).length} sahne, ${n} resim, ${N} oynanış. ${Object.keys(son).length}/${Object.keys(ENDINGS).length} sona ulaşıldı.` }; ptara();
}
function ptara() {
  psol.replaceChildren(E("p", { style: "padding:16px;line-height:1.5", textContent: "Tarama kopuk seçimleri, eksik resimleri, çıkmaz sahneleri ve ulaşılamayan sonları bulur. Yazının anlamlı olup olmadığını, sesi ve resmin sahneye uyup uymadığını ancak sen oynayarak görebilirsin." }));
  const K = ptar?.R.filter(x => x[0]) || [], U = ptar?.R.filter(x => !x[0]) || [], sat = ([k, m, id]) => E("div", { className: "pson" + (k ? " kotu" : "") }, m, " ", id ? link(id) : "");
  psag.replaceChildren(E("h3", { textContent: "Otomatik tarama" }), E("div", { className: "dug" }, pd(ptar ? "Yeniden tara" : "Taramayı başlat", ptaraYap, 0, "main")), E("p", { id: "ptd", role: "status", textContent: ptar?.oz || "" }), E("div", { id: "pcub" }, E("i")), ...(ptar ? [E("div", { className: "pson " + (K.length ? "kotu" : "iyi"), textContent: K.length ? `${K.length} hata bulundu.` : "Hata bulunmadı." }), ...K.map(sat), ...U.map(sat)] : []));
}
pcub();
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ S: S && !$("oyun").hidden ? S : null }));
const basla = d => { ana(); ayarUygula(); if (d?.S) { S = d.S; ac(true); } };
hot?.ready ? hot.ready(basla) : basla(hot?.data ?? {});
}
