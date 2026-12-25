/* Müzik ve ortam sesleri: ses/ klasöründeki dosyalar. SES.ortam(mekân), SES.efekt("sec"), SES.duzey(müzik, ses) */
const SES = (() => {
  const G = "gerilim", H = "huzur", U = "huzun", Y = "yolculuk", E = "senlik";
  const YEDEK = { veda: "huzun", plak: "ask", yolculuk: "huzur", senlik: "huzur" }, yok = new Set(); // dosyası olmayan parçanın yerine çalan
  // mekân: [müzik, ortam sesi]
  const MEKAN = { yatak_odasi: [U, "gece"], yalniz_ev: [U, "ruzgar"], yalniz_ev_gece: [U, "gece"], motel_giris: [U, "gece"], amir_montana: [U, ""], arsiv: [G, ""], yurt_salon: [H, ""], ryan_ev: [U, ""], ev_mavi: [H, ""], sahne_ask_serif: [U, "ruzgar"], sahne_ask_klinik: [U, ""], sahne_ask_ahir: [U, "gece"], sahne_ask_motel: [U, "gece"], sahne_ask_ev: [U, "gece"], sahne_ask_yurt: [U, "gece"], sahne_kapi: [U, "gece"], sahne_kapi_l: [U, "gece"], sahne_kule: [U, "ruzgar"], sahne_kane: [G, "gece"], sahne_kane_l: [G, "gece"], sahne_ilkgece: [U, "gece"], sahne_ilkgece_k: [U, "gece"], mutfak: [U, ""], okul_koridor: [H, ""], motel_yangin: [G, "ates"], amir_oda: [U, ""], otobus: [H, "ruzgar"], montana: [H, "ruzgar"], montana_kis: [U, "gece"], la: [Y, ""], kampus: [H, "ruzgar"], kutuphane: [H, ""], camasirhane: [H, ""], yurt: [H, ""], galeri: [H, ""], akademi: [H, "ruzgar"], kurul: [G, ""], devriye: [G, ""], yol: [Y, "ruzgar"], yol_gece: [G, "gece"], motel: [U, ""], kasaba: [H, "ruzgar"], kasaba_gece: [U, "gece"], duvar: [H, "ruzgar"], duvar_gece: [U, "gece"], bakkal: [H, ""], bar: [H, "bar"], ciftlik: [H, "ruzgar"], ciftlik_gece: [U, "gece"], klinik: [U, ""], serif: [G, ""], serif_gece: [G, ""], sorgu: [G, ""], garaj: [G, ""], buro: [H, ""], mahkeme: [G, ""], panayir: [E, "bar"], kule: [G, "ruzgar"], depo: [G, ""], konak: [G, ""], ev: [H, ""], ev_gece: [U, ""], ev_gri: [H, ""], ev_gri_gece: [U, ""], hapis: [U, ""], yangin: [G, "ates"], mezarlik: [U, "gece"], gunbatimi: [H, "ruzgar"] };
  const GUC = { huzur: .5, huzun: .5, ask: .5, veda: .5, plak: .45, yolculuk: .4, senlik: .4, gerilim: .45, ruzgar: .22, gece: .16, bar: .3, ates: .4 };
  let dM = .5, dS = .7, acik = false, ac;
  // bir kanal aynı anda tek parça çalar; değişirken ve parça sona gelince yumuşakça geçer
  function kanal(duzey, gecis) {
    let ad = "", calan = []; // e: çalar, n: parça, g: şimdiki düzey, h: hedef
    const ekle = n => { if (yok.has(n)) n = YEDEK[n]; const e = new Audio("ses/" + n + ".ogg"); e.onerror = () => { if (!YEDEK[n] || yok.has(n)) return; yok.add(n); calan = calan.filter(p => p.e !== e); }; e.volume = 0; const pr = { e, n, g: 0, h: 1 }; calan.push(pr); e.onended = () => { pr.h = pr.g = 0; }; e.play().catch(() => {}); };
    return {
      cal(n) { if (n === ad) return; ad = n; for (const p of calan) p.h = 0; if (n && acik) ekle(n); },
      adim(dt) {
        if (!acik) return; if (ad && !calan.some(p => p.h)) ekle(ad);
        for (const p of calan) {
          p.g += Math.sign(p.h - p.g) * Math.min(Math.abs(p.h - p.g), dt / gecis); p.e.volume = Math.max(0, Math.min(1, p.g * GUC[p.n] * duzey() * (document.hidden ? 0 : 1)));
          if (p.h && p.e.duration && p.e.currentTime > p.e.duration - gecis - .3) p.h = 0;
        }
        calan = calan.filter(p => { if (p.h || p.g > 0) return true; p.e.pause(); p.e.removeAttribute("src"); return false; });
      }
    };
  }
  const muzik = kanal(() => dM * 1.4, 3), cevre = kanal(() => dS, 1.8);
  let son = performance.now(); setInterval(() => { const n = performance.now(), d = Math.min(.3, (n - son) / 1000); son = n; muzik.adim(d); cevre.adim(d); }, 60);
  function ortam(b, ozel) { const [m, c] = MEKAN[b] || [H, ""]; muzik.cal(ozel || m); cevre.cal(c); }
  function duzey(m, s) { dM = m; dS = s; }
  // seçimde çok hafif, yumuşak bir tık; başka yapay ses yok
  function efekt(a) {
    if (a !== "sec" || !acik || !dS) return; ac ||= new AudioContext(); const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain(), l = ac.createBiquadFilter();
    o.frequency.setValueAtTime(320, t); o.frequency.exponentialRampToValueAtTime(180, t + .06); l.type = "lowpass"; l.frequency.value = 900; g.gain.setValueAtTime(.05 * dS, t); g.gain.exponentialRampToValueAtTime(.0001, t + .09); o.connect(l).connect(g).connect(ac.destination); o.start(t); o.stop(t + .1);
  }
  for (const x of ["pointerdown", "keydown"]) addEventListener(x, () => { acik = true; }, { capture: true, once: true });
  return { ortam, efekt, duzey };
})();
