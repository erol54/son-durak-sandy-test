/* Karakter adları. Hikâye metni asıl adla (listedeki ilk ad) yazılır, oyunda ADLAR_SABIT'teki ad görünür.
   Yazım: Ad:ses  (ses = okunuştaki son ünlü; v = ünlüyle biter, s = sert ünsüzle biter). Ekler buna göre kurulur.
   Bir kişinin bütün adları aynı harfle başlar, çünkü hikâyede baş harfler ipucudur (S.C., E.C., V. Kane, "D." imzalı not). */
const ADLAR_H = {
  june: "June:u Jess:es Josie:iv Jenna:av Jade:e", vera: "Mady:iv Mia:av Maggie:iv Molly:iv Marla:av",
  daniel: "Daniel:a David:i Dominic:is Dylan:a", daniela: "Daniela:av Diana:av Dahlia:av Daisy:iv",
  amila: "Amila:av Alina:av Aria:av Ava:av Alma:av", adriana: "Adriana:av Andrea:av Alexa:av Abigail:e",
  ryan: "Ryan:a Riley:iv Rory:iv Rowan:a Reed:i", samuel: "Samuel:e Sebastian:a Scott:os Shane:e", valerie: "Valerie:iv Vanessa:av Violet:es Vivian:a",
  tommy: "Tommy:iv Toby:iv Teddy:iv Timmy:iv", walt: "Walt:as Wes:es Will:i", silas: "Simon:o Seth:es Spencer:e Stanley:iv",
  jake: "Jared:e Jake:es", mason: "Miles:os Mason:o", dean: "Dustin:i Dean:i",
  dana: "Dana:av Debra:av Donna:av Denise:is", lydia: "Lydia:av Laura:av Lorraine:e Lena:av", clara: "Clara:av Carol:o Connie:iv Christine:i",
  ethan: "Ethan:a Elliot:os Edwin:i Emmett:es", kane: "Kane:e Keller:e Kessler:e Knox:os",
  kyle: "Kyle:a Kevin:i Keith:is Kurt:us", kylie: "Kylie:iv Kelly:iv Kendra:av Kate:es", derek: "Derek:es Dustin:i Damon:o", delia: "Delia:av Daphne:iv Dorothy:iv",
  ortiz: "Ortiz:i Orozco:ov Ortega:av Olsen:e", marsh: "Marsh:as Mills:is Mercer:e Murphy:iv", brandt: "Brandt:as Boyd:o Briggs:is Barrett:es",
  dobbs: "Dobbs:os Duncan:a Dawson:o Dixon:o", pete: "Pete:is Paul:o Phil:i Percy:iv", frank: "Frank:as Floyd:o Fred:e Felix:is",
  harlan: "Harlan:a Henry:iv Howard:a Hugh:u", cole: "Cole:o Caleb:e Casey:iv Connor:o", nora: "Nora:av Naomi:iv Nina:av Nadia:av", luca: "Luca:av Leo:ov Liam:a Lorenzo:ov"
};
// bir kez rastgele çekildi, bütün oyunlarda aynı kalır
const ADLAR_SABIT = Object.fromEntries("june=Jess:es vera=Maggie:iv daniel=David:i daniela=Daisy:iv amila=Alma:av adriana=Andrea:av ryan=Rory:iv samuel=Sebastian:a valerie=Violet:es tommy=Toby:iv walt=Will:i silas=Seth:es dana=Denise:is jake=Jake:es mason=Mason:o dean=Dean:i lydia=Laura:av clara=Christine:i ethan=Elliot:os kane=Keller:e kyle=Kevin:i kylie=Kelly:iv derek=Damon:o delia=Daphne:iv ortiz=Orozco:ov marsh=Mills:is brandt=Barrett:es dobbs=Dawson:o pete=Phil:i frank=Fred:e harlan=Howard:a cole=Casey:iv nora=Nina:av luca=Lorenzo:ov".split(" ").map(x => x.split("=")));
// aynı kişinin metindeki ikinci adı: Kane, Walt'a "Walter" der; bebeğin adı babanın adından gelir
const ADLAR_ES = { Walter: ["walt", { Walt: "Walter:e", Wes: "Wesley:iv", Will: "William:a" }], Ethel: ["ethan", { Ethan: "Ethel:e", Elliot: "Ellie:iv", Edwin: "Edwina:av", Emmett: "Emma:av" }] };
const ADLAR = (() => {
  const H = Object.fromEntries(Object.entries(ADLAR_H).map(([k, s]) => [k, s.split(" ")])), KIM = {};
  for (const [k, l] of Object.entries(H)) KIM[l[0].split(":")[0]] = k;
  const dort = v => ({ a: "ı", ı: "ı", e: "i", i: "i", o: "u", u: "u", ö: "ü", ü: "ü" })[v], iki = v => "aıou".includes(v) ? "a" : "e";
  // "Ryan'ın" + yeni ad → "Riley'nin": ekin türünü bulur, yeni adın sesine göre baştan kurar
  function ek(bil, e) {
    const [, s] = bil.split(":"), v = s[0], U = s[1] === "v", T = s[1] === "s" ? "t" : "d", I = dort(v), A = iki(v);
    for (const [r, y] of [[/^n?[ıiuü]n/, (U ? "n" : "") + I + "n"], [/^y?l[ae]/, (U ? "y" : "") + "l" + A], [/^[dt][ae]n/, T + A + "n"], [/^[dt][ae]/, T + A], [/^y?[dt][ıiuü]/, (U ? "y" : "") + (U ? "d" : T) + I], [/^y?m[ıiuü]ş/, (U ? "y" : "") + "m" + I + "ş"], [/^y?[ıiuü]/, (U ? "y" : "") + I], [/^y?[ae]/, (U ? "y" : "") + A]]) {
      const m = e.match(r); if (!m) continue; let son = y.match(/[aeıiuü](?!.*[aeıiuü])/)[0], c = y, k = e.slice(m[0].length);
      if (k.startsWith("ki")) { c += "ki"; son = "i"; k = k.slice(2); }
      for (const h of k) { if ("ae".includes(h)) son = iki(son); else if ("ıiuü".includes(h)) son = dort(son); else { c += h; continue; } c += son; }
      return c;
    }
    return e;
  }
  const ASIL = [...Object.keys(KIM), ...Object.keys(ADLAR_ES)], TUM = new RegExp(`(?<![\\p{L}])(${[...ASIL, "KANE", "ETHAN"].join("|")})(?:'(\\p{L}+))?( (?:d[ae]|m[ıiuü])(?![\\p{L}']))?(?![\\p{L}])`, "gu");
  // bul(kişi) → "Ad:ses"
  function cevir(s, bul) {
    return s.replace(TUM, (h, a, e, d) => {
      const buyuk = a === "KANE" || a === "ETHAN", es = ADLAR_ES[a]; let b = es ? bul(es[0]) : bul(buyuk ? a.toLowerCase() : KIM[a]); if (!b) return h;
      if (es) b = es[1][b.split(":")[0]] || h; const ad = b.split(":")[0], y = buyuk ? ad.toUpperCase() : ad, v = b.split(":")[1]?.[0];
      const t = e ? y + "'" + ek(b, e) : y; if (!d) return t;
      const son = e ? t.toLowerCase().match(/[aeıiuüoö](?!.*[aeıiuüoö])/)[0] : v; return t + (d[1] === "d" ? " d" + iki(son) : " m" + dort(son)); // Knox'u da, Kane'i de
    });
  }
  const cek = (haric = "") => Object.fromEntries(Object.entries(H).map(([k, l]) => { const u = l.slice(1).filter(x => x.split(":")[0].toLowerCase() !== haric.toLowerCase()); return [k, u[Math.random() * u.length | 0]]; }));
  // oyuncu kendine aynı adı verirse o kişi asıl adıyla kalır
  const sabit = (k, oyuncu = "") => { const b = ADLAR_SABIT[k]; return !b || b.split(":")[0].toLowerCase() === oyuncu.trim().toLowerCase() ? H[k]?.[0] : b; };
  const dil = t => /[wqx]|th|sh|ck|ph|ll|ss|son$|y$/i.test(t) ? "en" : "tr"; // Demir → DEMİR, Smith → SMITH
  // oyuncunun yazdığı soyadı "Ad:ses" biçimine getirir: ekler doğru gelsin diye son ünlü ve son harf bulunur
  const soyad = (t = "") => { t = t.replace(/[^\p{L}\- ]/gu, "").replace(/\s+/g, " ").trim(); const k = t.toLocaleLowerCase("tr"), u = k.match(/[aeıiuüoöy](?![^]*[aeıiuüoöy])/)?.[0]; // y: Kennedy
    if (!u || k === "carter") return "Carter:a"; t = t[0].toLocaleUpperCase(dil(t)) + t.slice(1); return `${t}:${u === "y" ? "i" : u}${/[aeıiuüoöy]$/.test(k) ? "v" : /[fstkçşhp]$/.test(k) ? "s" : ""}`; };
  // metindeki Carter ve babanın baş harfleri (E.C.) oyuncunun soyadına göre değişir
  const soyadCevir = (s, b) => { if (!b || b === "Carter:a") return s; const ad = b.split(":")[0]; return s.replace(/CARTER/g, ad.toLocaleUpperCase(dil(ad))).replace(/Carter(?:'(\p{L}+))?/gu, (h, e) => e ? ad + "'" + ek(b, e) : ad).replace(/E\.C\./g, `E.${ad[0]}.`); };
  return { H, sabit, soyad, soyadCevir, ek, cevir, cek, ilk: k => H[k]?.[0] };
})();
if (typeof module !== "undefined") module.exports = { ADLAR };
