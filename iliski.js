/* İlişki ve karar hafızası. Oyunun bütün koşul ve etkileri buradan geçer; panel aynı verileri gösterir.
   Etki yazımı:  vicdan+1            genel puan            bayrak / ad=deger   durum
                 ryan.g+2 .a-1 .r+1  g güven, a arkadaşlık, r aşk, s saygı, q şüphe (sev = sevgilin, giz = yakınlaştığın ya da gizlice görüştüğün kişi, hain = seni satan kişi)
                 iz:yalan            karar defterine yazar (yalan, soz, sir, yardim, ihanet)
   guven, sevgilinin güven puanıdır; ayrı bir sayı tutulmaz. */
const ILISKI = (() => {
  const SINIR = 12, ALAN = { g: "güven", a: "arkadaşlık", r: "aşk", s: "saygı", q: "şüphe" };
  const IZ = { soz: "Verdiğin sözler", yalan: "Söylediğin yalanlar", sir: "Sakladığın sırlar", yardim: "Yardımların", ihanet: "İhanetlerin" };
  const KISI = ["june", "vera", "daniel", "amila", "ryan", "samuel", "tommy", "walt", "silas", "dana", "grant", "lydia", "clara", "ethan", "kane", "kyle", "derek"];
  const ILK = { clara: { g: 3, a: 4 }, ethan: { g: 5, a: 5 }, kane: { g: -5, a: -5 }, grant: { q: 1 }, silas: { q: 1 } };
  const ALDATMA = /seni .*aldattı/i;
  const parca = q => (q || "").trim().split(/\s+/).filter(Boolean);
  const kim = (k, v) => k === "sev" ? v.eski : k === "giz" ? v.flort : k === "hain" ? v.hain : k;
  const kisi = (S, k) => { S.r ||= {}; return S.r[k] ||= { g: 0, a: 0, r: 0, s: 0, q: 0, gec: [], ...ILK[k] }; };
  const oku = (S, ad) => { if (ad === "guven") ad = "sev.g"; const [k, x] = ad.split("."); if (!x) return S.v[k] || 0; const i = kim(k, S.v); return i ? kisi(S, i)[x] || 0 : 0; };
  function kosul(t, S) {
    let m; if (m = t.match(/^([\w.]+)(>=|<)(-?\d+)$/)) return m[2] === "<" ? oku(S, m[1]) < +m[3] : oku(S, m[1]) >= +m[3];
    const n = t[0] === "!"; if (n) t = t.slice(1); const [k, x] = t.split("="), r = x ? x.split("|").includes(S.v[k]) : !!S.v[k]; return n ? !r : r;
  }
  // aşk yalnız kadın-erkek arasında: kadın oynarken bu karakterler arkadaş kalır (eski kayıtta süren ilişki bozulmaz)
  const askOlur = (S, i) => S.v.cins !== "k" || i !== "lydia" || S.v.laura || S.v.ask === i || S.v.eski === i || S.v.flort === i;
  const uygun = (q, S) => parca(q).every(t => kosul(t, S));
  // değişiklikleri uygular; ekranda gösterilecek bildirimleri döndürür
  function etki(q, S, neden = "") {
    const bil = [], deg = {};
    for (const t of parca(q)) {
      if (t.startsWith("iz:")) { (S.iz ||= []).push({ t: t.slice(3), m: neden, b: S.bolumAd || "Montana" }); continue; }
      if (t.startsWith("ip_")) { if (!S.v[t]) { S.v[t] = true; S.v.ipuc = (S.v.ipuc || 0) + 1; bil.push({ ipucu: t }); } continue; } // babanın izi: ipuçları
      const m = t.match(/^([\w.]+)([+-]\d+)$/);
      if (!m) { const [k, x] = t.split("="); if (k === "ask" && x === "bitti" && S.v.eski) deg[S.v.eski] = { ...deg[S.v.eski], r: -7, son: "Yollarınız ayrıldı." }; S.v[k] = x === "0" ? "" : x || true; continue; }
      const ad = m[1] === "guven" ? "sev.g" : m[1], [k, x] = ad.split("."); let n = +m[2]; if (k === "para" && !x) { n = Math.max(n, -(S.v.para || 0)); if (!n) continue; } // cepte olmayan para harcanmaz
      if (!x) { S.v[k] = (S.v[k] || 0) + n; bil.push({ puan: k, n }); continue; }
      const i = kim(k, S.v); if (x === "r" && i && !askOlur(S, i) && n > 0) continue; if (i) (deg[i] ||= {})[x] = (deg[i][x] || 0) + n;
    }
    for (const [i, d] of Object.entries(deg)) {
      const p = kisi(S, i), once = durum(S, i).ad, y = {}; let top = 0;
      for (const x of "garsq") if (d[x]) { const e = p[x] || 0; p[x] = Math.max(x === "q" ? 0 : -SINIR, Math.min(SINIR, e + d[x])); if (p[x] !== e) { y[x] = p[x] - e; top += x === "q" ? -y[x] : y[x]; } }
      if (ALDATMA.test(neden) && d.g < 0 && p.g > -4) { y.g = (y.g || 0) - (p.g + 4); top -= p.g + 4; p.g = -4; } // aldatılınca güven eski puandan bağımsız çöker
      if (!top && !Object.keys(y).length) continue;
      p.gec.push({ m: d.son || neden, d: y, b: S.bolumAd || "Montana" }); p.tan = true;
      const s = durum(S, i).ad; bil.push({ kisi: i, n: top, yeni: s !== once ? s : "" });
    }
    return bil;
  }
  const oldu = (S, i) => i === "ethan" && S.v.s_kayip || S.v[i + "oldu"];
  function ortalama(S, i) { const p = kisi(S, i), ask = S.v.ask === i || S.v.eski === i || p.r > 0; return (ask ? (p.g * 2 + p.a + p.r * 2) / 4 : (p.g + p.a) / 2) + ((p.s || 0) - (p.q || 0)) / 4; }
  // seni aldatan biri, eski güzel günlerin puanıyla "Normal" görünmez: sonradan yeterince toparlamadıysa ilişki kötüdür
  function aldatti(S, i) {
    const G = kisi(S, i).gec, n = G.findLastIndex(x => ALDATMA.test(x.m || "")); if (n < 0) return false;
    return G.slice(n + 1).reduce((a, x) => a + toplam(x.d), 0) < 6;
  }
  function durum(S, i) {
    const o = ortalama(S, i);
    if (aldatti(S, i)) return o <= -5 || i === "kyle" || i === "derek" ? { ad: "Çok kötü", n: 1, m: "Seni aldattı. Aranızda güven kalmadı." } : { ad: "Kötü", n: 2, m: "Seni aldattı. Aranızdaki güven kırıldı." };
    return o >= 6 ? { ad: "Çok iyi", n: 5, m: "Aranızda güçlü bir bağ var. Sana güveniyor." } : o >= 2 ? { ad: "İyi", n: 4, m: "Sana karşı olumlu duygular besliyor." } : o > -2 ? { ad: "Normal", n: 3, m: kisi(S, i).gec.length < 3 ? "Henüz birbirinizi tam olarak tanımıyorsunuz." : "Aranız ne iyi ne kötü." } : o > -5 ? { ad: "Kötü", n: 2, m: "Aranızda sorunlar var. Sana karşı mesafeli." } : { ad: "Çok kötü", n: 1, m: "Sana güvenmiyor. İlişkiniz ciddi şekilde zarar görmüş." };
  }
  function tur(S, i) {
    const p = kisi(S, i), v = S.v, o = ortalama(S, i);
    if (i === "clara") return "Annen"; if (i === "ethan") return "Baban"; if (i === "kane") return "Düşmanın";
    if (i === "kyle") return v.kiminle === i ? "Eski dostun, seni aldattı" : v.kyle === "dost" ? "Dostun" : "Okuldan tanıdığın"; if (i === "derek") return "Galerinin sahibi, seni aldattı";
    if (v.ask === i) return v.yavas === "evet" ? "Görüşüyorsunuz" : "Sevgilin"; if (v.arkadas === i && v.ask === "yok" && i !== "amila") return "Arkadaş kaldınız"; if (i === "ryan" && v.ihanet && !v.affetti) return "Sana ihanet etti"; if (i === "amila" && v.amiladost) return "Dostun"; if (i === "amila" && v.mavi === "aldatti") return "İlk aşkın, seni aldattı"; if (v.eski === i) return "Eski sevgilin"; if (i === "amila" && (v.s_amila_opucuk || v.s_amila_sabah || v.mavi)) return !v.mavi || v.mavi === "birlikte" ? "Sevgilin" : v.mavi === "uzak" && !v.ask ? "Uzaktaki sevgilin" : v.mavi === "dost" ? "İlk aşkın, dostun" : "İlk aşkın";
    if (v.ikili && !v.gizlibitti && v.flort === i) return "Gizli ilişkin"; if (v.flort === i && !v.ask) return "Aranızda bir şey başladı"; if (i === "dana" && v.danagece) return "Bir gece yaşandı"; if (i === "lydia" && v.son === "victor") return "Sevgilin"; if (i === "lydia" && v.lydiagece) return "Gizli ilişkin"; if (v.hain === i && !v.affetti) return "Sana ihanet etti";
    if (o <= -5) return "Düşmanın"; if (o <= -2) return "Aranız bozuk"; if (p.r >= 2) return "Karmaşık"; if (o >= 6) return "Yakın dostun"; if (o >= 2) return "Arkadaşın"; return "Tanıdığın";
  }
  function dusunce(S, i) {
    const p = kisi(S, i), v = S.v, y = [], son = p.gec.at(-1), top = son ? toplam(son.d) : 0;
    if (oldu(S, i)) return [i === "ethan" ? "Onu on iki yaşında kaybettin. Öğrettikleri hâlâ seninle." : "Artık hayatta değil. Aranızda olanlar olduğu gibi kaldı."];
    if (i === "ryan" && v.ihanet) y.push(v.affetti ? "Onu affettiğine hâlâ inanamıyor." : "Yaptığından utanıyor, yüzüne bakamıyor."); else if (i === "ryan" && v.ryankus) y.push(v.ozurryan ? "Zor gününde onu bıraktın ama özrünü kabul etti." : "Zor gününde ona kapıyı kapattığını unutmadı.");
    if (i === "kyle") y.push(v.kiminle === i ? "Ona yıllarca dost dedin. Söylemeye fırsatı vardı, söylemedi." : v.kyle === "uzak" ? "Ona mesafeli durduğunu fark etti." : "Masadaki dördüncü sandalyeyi sevdi."); if (i === "derek") y.push("Senin kim olduğunu biliyordu. Yine de o kapıdan girdi.");
    if (i === "tommy" && v.tommyborc && !v.ozurtommy) y.push("Senden korkuyor. Bunu sana söylemez."); if (i === "tommy" && v.tommyhapis && !v.ozurtommy) y.push("Haklı olduğunu biliyor ama hapisteki günlerini unutmadı.");
    if (i === "amila" && v.mavi === "aldatti") y.push("Sana yaptığından pişman."); if (i === "amila" && v.mavi === "ayrildi") y.push("Gitmeseydi ne olurdu, hâlâ düşünüyor."); if (i === "amila" && v.seattle === "kal") y.push("Senin “gitme” deyişini aklından çıkaramıyor."); if (v.ask === i && (v.kafa || 0) >= 3) y.push("Aklının başka birinde olduğunu hissediyor."); if (i === "amila" && v.amilaopus && v.ask !== "amila") y.push("İskeledeki o öpücüğü unutamıyor."); if (v.ask === i && v.mavisakladi) y.push("Amila konusunda ondan bir şey sakladığını seziyor."); if (i === "silas" && v.s_kule) y.push("Hayatını babana borçlu olduğunu biliyor."); if (i === "kane") y.push(v.s_kule ? "Babanı öldürdü. Senin de aynı inadı taşıdığını düşünüyor." : "Soyadını duyunca irkildi. Senden rahatsız.");
    if (v.flort === i && v.ikili && !v.gizlibitti && v.ask !== i) y.push("Seni başkasıyla paylaşmaktan yoruldu."); if (v.flort === i && v.flort_bitti) y.push("Panayır gecesi onu geri çevirdiğini unutmadı."); if (v.ask === i && v.ikili && !v.gizlibitti) y.push("Eve geç gelişlerini saymaya başladı."); if (v.ask === i && v.askyalan && !v.yalancikti) y.push("Ona söylediğin yalanı henüz bilmiyor."); if (v.ask === i && v.yabancigece) y.push(v.yabancisoyledi ? "Moteldeki geceyi biliyor. Kalmayı seçti." : "O hafta sonu evdeki yanık kokusunu unutmadı."); if (v.ask === i && v.aldattin && v.itiraf) y.push("Lydia'yı affetmeye çalışıyor. Her sabah yeniden."); if (v.eski === i && v.ask === "bitti") y.push(v.umut ? "Gitti ama kapıyı tamamen kapatmadı." : "Seni geride bırakmaya çalışıyor.");
    if (p.g >= 6) y.push("Seni güvenilir biri olarak görüyor."); else if (p.g <= -4) y.push("Söylediklerine artık inanmıyor."); else if (p.g < 0) y.push("Sana karşı şüpheleri var.");
    if (v.ask !== i && v.eski !== i && i !== "amila" && p.r >= 1) y.push("Sana karşı arkadaşlıktan fazlasını hissediyor."); if (v.ask === i && p.r >= 8) y.push("Sana derinden bağlı.");
    if (son && top <= -2) y.push("Son yaptığından dolayı sana kırgın."); else if (son && top >= 2) y.push("Son yaptığını takdir etti.");
    if (p.gec.some(x => toplam(x.d) <= -4) && ortalama(S, i) > -2) y.push("Geçmişte yaşananları henüz unutmadı.");
    if (p.s >= 4) y.push("Sana saygı duyuyor."); else if (p.s <= -3) y.push("Sana duyduğu saygıyı kaybetti.");
    if (p.q >= 4) y.push("Bir şey sakladığını düşünüyor."); else if (p.q >= 2 && p.g < 4) y.push("Sana karşı temkinli.");
    if (!y.length) y.push("Seni tartıyor. Henüz bir karara varmadı.");
    return [...new Set(y)].slice(0, 4);
  }
  // karakterlerin kendi aralarındaki bağlar da olaylara göre değişir
  function baglar(S, i) {
    const v = S.v, B = {
      ryan: [v.ryandost && v.s_borc_uc ? "Samuel: borcunu öğrendi, birlikte çözdüler" : "Samuel: en yakın dostu" + (v.s_ryan_borc ? ", borcunu ondan saklıyor" : ""), v.s_yildonumu || v.s_yalniz ? "Tommy: motelde iş arkadaşı" : ""],
      samuel: ["Ryan: " + (v.ryanoldu ? "yasını tutuyor" : "en yakın dostu"), v.mavi === "aldatti" ? "Amila: sana yaptığını affetmedi" : v.s_amila_tani ? "Amila: kitabına balina çizdi, sevdi" : ""],
      june: ["Walt: dedesi" + (v.waltoldu ? ", onu yangında kaybetti" : ""), "Kane: çiftliği almasına izin vermeyecek"], walt: ["June: torunu", "Kane: kırk yıllık düşmanı"],
      silas: [v.s_kule ? "Ethan: hayatını ona borçlu" : "Geçmişinden söz etmiyor", "Kane: eski hesapları var"], grant: ["Kane: ondan önceki şerif, ona güvenmiyor", "Dana: yardımcısı, kızı gibi görüyor", v.s_f_polis ? "Ethan: yardım çağrısına geç kalmıştı" : ""], dana: ["Grant: işi ondan öğrendi", v.danaarsiv ? "Kane: onun kapattığı dosyaları karıştırıyor" : ""],
      vera: ["Eski kocası: onu borçla bıraktı", "Tommy: barda arada bir yardım eder"], tommy: ["Annesi: hasta, ona bakıyor", v.tommyyarali ? "Daniel: bacağını o tedavi etti" : ""], daniel: ["Kasaba: herkesin doktoru", v.lydiadost && v.s_lydia_yardim ? "Lydia: onu klinikte sakladı" : ""],
      lydia: ["Kane: kocası, ondan korkuyor"], kane: ["Lydia: karısı", v.s_kule ? "Ethan: onu öldürdü" : ""], clara: [v.s_kayip ? "Ethan: kocası, hâlâ özlüyor" : "Ethan: kocası"], ethan: ["Clara: karısı"], kyle: [v.kiminle === "kyle" ? "Amila: seni onunla aldattı" : "Ryan ve Samuel: aynı masadan dostları"], derek: ["Amila: resimlerini galerisinde sergiledi, seni onunla aldattı"], amila: [v.s_festival ? "Ryan: seni bulmasına yardım etti" : v.kiminle ? (v.kiminle === "kyle" ? "Kyle" : "Derek") + ": seni onunla aldattı" : "Ryan: onu bilardoda yendi"]
    };
    return (B[i] || []).filter(Boolean);
  }
  // karttaki çubuk (0-100) ve son olayın yönü
  const duzey = (S, i) => Math.round(Math.max(4, Math.min(100, aldatti(S, i) ? 12 + Math.max(0, ortalama(S, i)) : 50 + ortalama(S, i) * 5.5)));
  const yon = (S, i) => { const s = kisi(S, i).gec.at(-1); return aldatti(S, i) ? -1 : s ? Math.sign(toplam(s.d)) : 0; };
  const toplam = d => Object.entries(d).reduce((a, [k, n]) => a + (k === "q" ? -n : n), 0); // şüphe artışı olumsuz sayılır
  const taninan = S => KISI.filter(i => S.r?.[i]?.tan);
  return { askOlur, SINIR, ALAN, IZ, KISI, parca, kosul, uygun, etki, kisi, oku, durum, tur, dusunce, baglar, taninan, oldu, toplam, duzey, yon };
})();
if (typeof module !== "undefined") module.exports = ILISKI;
