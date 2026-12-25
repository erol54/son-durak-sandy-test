/* Mini oyunlar: hikâyedeki "@oyun tür | başlık | açıklama | kazanınca | kaybedince | kapalıyken" satırı buradan oynanır.
   ara: karanlıkta eşya topla   sessiz: doğru anda adım at   kilit: yolu birleştir   plaka: gör ve aklında tut */
const MINI = (() => {
  const el = (t, c = "", x = "") => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }, rast = n => Math.random() * n | 0, kar = a => { for (let i = a.length; i-- > 1;) { const j = rast(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const ses = a => { try { SES.efekt(a); } catch {} };
  // karanlıkta aranan eşyalar (24x24 çizimler)
  const CIZ = {
    kupe: ["Küpe", '<circle cx="12" cy="6" r="2.4" fill="none" stroke="#ffe9a8" stroke-width="1.6"/><path d="M12 9v3" stroke="#ffe9a8" stroke-width="1.6"/><path d="M12 12c4 3 4.5 8 0 9-4.5-1-4-6 0-9z" fill="#ffd36b"/>'],
    dugme: ["Kol düğmesi", '<rect x="5" y="5" width="14" height="14" rx="3" fill="#ffd36b"/><rect x="8" y="8" width="8" height="8" rx="1.5" fill="#8a5a12"/>'],
    ruj: ["Ruj", '<rect x="8" y="12" width="8" height="9" rx="1" fill="#d8d2dc"/><path d="M9.5 12V6l5-3v9z" fill="#ff4d66"/>'],
    mendil: ["Mendil", '<path d="M3 8l9-5 9 5-3 11-6 2-6-2z" fill="#e8ecff"/><path d="M12 3v18M3 8l9 4 9-4" stroke="#9aa6d8" stroke-width="1.2" fill="none"/>'],
    kibrit: ["Motel kibriti", '<rect x="4" y="7" width="16" height="11" rx="1.5" fill="#ff8a5c"/><rect x="4" y="15" width="16" height="3" fill="#5a2a1a"/><path d="M7 7V3M11 7V2M15 7V3" stroke="#ffe2b8" stroke-width="1.8"/>'],
    anahtar: ["Oda anahtarı", '<circle cx="7" cy="12" r="4" fill="none" stroke="#ffd36b" stroke-width="2.4"/><path d="M11 12h10M17 12v4M20.5 12v3" stroke="#ffd36b" stroke-width="2.4"/>'],
    fis: ["Oda fişi", '<path d="M6 2h12v20l-3-2-3 2-3-2-3 2z" fill="#f4f0e4"/><path d="M9 7h6M9 11h6M9 15h4" stroke="#8a8272" stroke-width="1.3"/>']
  };
  const TUR = {
    // Fener parmağı ya da fareyi izler; yalnız aydınlanan eşya alınır
    ara: { sure: 22, kur(alan, bit, ip) {
      const L = (ip === "v" ? ["dugme", "mendil", "kibrit", "anahtar", "fis"] : ["kupe", "ruj", "kibrit", "anahtar", "fis"]).slice(0, 4), oda = el("div", "moda"), liste = el("p", "mlis"); let kalan = L.length;
      const bg = document.querySelector("#bg img")?.src; if (bg) oda.style.backgroundImage = `url("${bg}")`; const kar_ = el("div", "mkaranlik"), yer = kar([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]);
      const E = L.map((k, i) => { const e = el("div", "mesya"), h = yer[i]; e.innerHTML = `<svg viewBox="0 0 24 24">${CIZ[k][1]}</svg>`; e.x = (h % 4 + .28 + Math.random() * .44) * 25; e.y = ((h / 4 | 0) + .3 + Math.random() * .4) * 33.3; e.style.cssText = `left:${e.x}%;top:${e.y}%;rotate:${rast(300)}deg`; oda.append(e); const s = el("span", "", CIZ[k][0]); liste.append(s); e.ad = s; return e; });
      oda.append(kar_); alan.append(liste, oda); const isik = (x, y) => { kar_.style.setProperty("--x", x + "%"); kar_.style.setProperty("--y", y + "%"); }; isik(50, 50);
      const nokta = e => { const r = oda.getBoundingClientRect(); return [100 * (e.clientX - r.left) / r.width, 100 * (e.clientY - r.top) / r.height, r]; };
      oda.onpointermove = e => { const [x, y] = nokta(e); isik(x, y); }; oda.onpointerdown = e => { e.preventDefault(); const [x, y, r] = nokta(e); isik(x, y); let y_ = null, d_ = Math.max(26, r.width * .045);
        for (const n of E) if (!n.al) { const d = Math.hypot((n.x - x) * r.width, (n.y - y) * r.height) / 100; if (d < d_) { d_ = d; y_ = n; } }
        if (y_) { y_.al = 1; y_.classList.add("alindi"); y_.ad.classList.add("oldu"); ses("sec"); if (!--kalan) bit(true); } };
    } },
    // Gösterge yeşildeyken adım atılır; üç gıcırtıda yakalanılır
    sessiz: { sure: 30, kur(alan, bit) {
      const cub = el("div", "mcub"), yes = el("i", "myes"), ib = el("i", "mibre"), ad = el("div", "madim"), b = el("button", "main", "Adım at"), D = [], can = el("p", "mcan"); let n = 0, hata = 0, t = Math.random() * 6, z = 0, g = 0, son = 0, dur = false; const N = 5;
      for (let i = 0; i < N; i++) { const x = el("i"); D.push(x); ad.append(x); } cub.append(yes, ib); alan.append(ad, cub, can, b); b.focus();
      const yaz_ = () => { can.textContent = hata ? "Gıcırtı: " + hata + " / 3" : "Hiç ses çıkmadı"; can.classList.toggle("kotu", hata > 1); }, bolge = () => { g = 24 - n * 2.4; z = 4 + Math.random() * (92 - g); yes.style.cssText = `left:${z}%;width:${g}%`; }; bolge(); yaz_();
      const yer = () => 50 - 49 * Math.cos(t); let raf = requestAnimationFrame(function f(a) { if (son) t += Math.min(50, a - son) / 1000 * (2 + n * .28); son = a; ib.style.left = yer() + "%"; if (!dur) raf = requestAnimationFrame(f); });
      const at = () => { if (dur) return; const p = yer(); if (p >= z - 1 && p <= z + g + 1) { D[n++].className = "oldu"; ses("sec"); if (n === N) { dur = true; return bit(true); } bolge(); } else { hata++; ses("kotu"); cub.classList.remove("sars"); void cub.offsetWidth; cub.classList.add("sars"); yaz_(); if (hata > 2) { dur = true; bit(false); } } };
      b.onpointerdown = e => { e.preventDefault(); at(); }; b.onclick = e => { if (!e.detail) at(); }; cub.onpointerdown = at; return () => { dur = true; cancelAnimationFrame(raf); };
    } },
    // Parçalar döndürülür, soldan sağa kesintisiz yol kurulur
    kilit: { sure: 45, kur(alan, bit) {
      const W = 5, H = 4, K = [[0, -1], [1, 0], [0, 1], [-1, 0]], g = el("div", "mkilit"), C = Array.from({ length: W * H }, () => ({ k: 0 })), y0 = rast(H), y1 = rast(H); let x = 0, y = y0, gel = 3;
      while (true) { const git = x === W - 1 && y === y1 ? 1 : (() => { if (x === W - 1) return y1 > y ? 2 : 0; const h = [1]; if (gel !== 2 && y < H - 1) h.push(2); if (gel !== 0 && y > 0) h.push(0); return h[rast(h.length)]; })(); C[y * W + x].k |= 1 << gel | 1 << git; if (x === W - 1 && y === y1 && git === 1) break; x += K[git][0]; y += K[git][1]; gel = (git + 2) % 4; }
      const don = k => (k << 1 | k >> 3) & 15, D = [3, 5, 3, 10, 6]; for (const c of C) { if (!c.k) c.k = D[rast(5)]; }
      const akis = () => { const S = new Set(); let i = y0 * W, gir = 3; for (let n = 0; n < 40; n++) { const c = C[i]; if (!(c.k >> gir & 1) || S.has(i)) return [S, false]; S.add(i); const cik = [0, 1, 2, 3].find(d => d !== gir && c.k >> d & 1), X = i % W + K[cik][0], Y = (i / W | 0) + K[cik][1]; if (X === W && Y === y1) return [S, true]; if (X < 0 || Y < 0 || X >= W || Y >= H) return [S, false]; i = Y * W + X; gir = (cik + 2) % 4; } return [S, false]; };
      do for (const c of C) { c.r = 0; for (let i = rast(4); i--;) c.k = don(c.k); } while (akis()[0].size > 1);
      const ciz = () => { const [S, ok] = akis(); C.forEach((c, i) => c.e.classList.toggle("akar", S.has(i))); g.classList.toggle("bitti", ok); return ok; };
      C.forEach(c => { const b = c.e = el("button"); b.type = "button"; b.setAttribute("aria-label", "Parçayı döndür"); const Y = ["M50 50V0", "M50 50H100", "M50 50V100", "M50 50H0"].filter((_, d) => c.k >> d & 1).join(""); b.innerHTML = `<svg viewBox="0 0 100 100"><path d="${Y}"/><circle cx="50" cy="50" r="11"/></svg>`; b.onclick = () => { if (g.classList.contains("bitti")) return; c.k = don(c.k); c.r += 90; b.firstChild.style.rotate = c.r + "deg"; ses("sec"); if (ciz()) bit(true); }; g.append(b); });
      const gi = el("i", "mgir"), ck = el("i", "mcik"); gi.style.top = (y0 + .5) * 100 / H + "%"; ck.style.top = (y1 + .5) * 100 / H + "%"; const k = el("div", "mkk"); k.append(gi, g, ck); alan.append(k); ciz();
    } },
    // Plaka kısa süre görünür, sonra harf harf yazılır
    plaka: { sure: 28, kur(alan, bit) {
      const A = kar([..."ABCDEFGHJKLMNPRSTVXZ"]), R = kar([..."23456789"]), P = [R[0], A[0], A[1], A[2], R[1], R[2], R[3]], t = el("div", "mplaka"), T = P.map(c => { const s = el("b", "", c); t.append(s); return s; }), tus = el("div", "mtus"), not_ = el("p", "mcan", "Aklında tut..."); let n = 0, hata = 0;
      alan.append(t, not_, tus); const z = setTimeout(() => { T.forEach(s => s.textContent = ""); T[0].className = "sira"; not_.textContent = "Sırayla bas. Bir yanlış hakkın var.";
        for (const c of kar([...P, A[3], A[4], R[4]])) { const b = el("button", "", c); b.type = "button"; b.onclick = () => { if (b.disabled || n >= P.length) return; if (c === P[n]) { T[n].textContent = c; T[n].className = "oldu"; b.disabled = true; ses("sec"); if (++n === P.length) return bit(true); T[n].className = "sira"; } else { hata++; ses("kotu"); not_.textContent = "Yanlış. Bir daha yanılırsan plaka gider."; not_.classList.add("kotu"); if (hata > 1) bit(false); } }; tus.append(b); } }, 3600); return () => clearTimeout(z);
    } }
  };
  let acik = false;
  function oyna(tur, bas, acik_, ip, son) {
    if (acik) return; acik = true; const d = document.getElementById("dmini"), ic = document.getElementById("mic"), M = TUR[tur]; d.querySelector("h2").textContent = bas; const a = el("p", "macik", acik_), alan = el("div", "malan"), cu = el("div", "msure"), dol = el("i"), dug = el("div", "mdug"), basla = el("button", "main", "Başla"), gec = el("button", "", "Bırak"); cu.append(dol);
    dug.append(basla, gec); ic.replaceChildren(a, dug); let kap = null, z = 0, bitti = false; d.showModal(); basla.focus();
    const kapat = k => { acik = false; d.close(); son(k); };
    const bit = k => { if (bitti) return; bitti = true; clearInterval(z); kap?.(); cu.style.visibility = "hidden"; alan.classList.add("dondu"); ses(k ? "iyi" : "kotu"); const s = el("p", "mson " + (k ? "iyi" : "kotu"), k ? "Başardın." : "Olmadı."); ic.append(s); setTimeout(() => kapat(k), 1300); };
    gec.onclick = () => { if (!bitti) { bitti = true; clearInterval(z); kap?.(); kapat(false); } };
    basla.onclick = () => { ic.replaceChildren(a, cu, alan); kap = M.kur(alan, bit, ip); const t0 = performance.now(); z = setInterval(() => { const o = 1 - (performance.now() - t0) / 1000 / M.sure; dol.style.width = Math.max(0, o * 100) + "%"; cu.classList.toggle("az", o < .3); if (o <= 0) bit(false); }, 100); };
  }
  document.getElementById("dmini")?.addEventListener("cancel", e => e.preventDefault());
  return { oyna, TUR, get acik() { return acik; } };
})();
