/* Kadın oynarken Mady, Dana ve June'un yerine erkek karşılıkları gelir (Mason, Dean, Jake; June torun, Jake oğul).
   Hikâye tek yazılır; onlara uymayan cümleler ekranda buradaki karşılığıyla görünür. Adlar hikâyedeki gibi, asıl adla yazılır. */
const ERKEK = [
  // June → Jake: Walt'ın oğlu
  ["Yemeği torunum yapıyor", "Yemeği oğlum yapıyor"], ["Dede iyi olacak", "Walt iyi olacak"], ["en son nineme evlenme", "en son anneme evlenme"],
  ["Annem de babam da şehirde", "Ablam da ağabeyim de şehirde"], ["Oğlumundu. Şehre gidince", "Büyük oğlumundu. Şehre gidince"], ["Walt şehre, oğlunun yanına", "Walt şehre, büyük oğlunun yanına"],
  ["gelinlik giymem", "damatlık giymem"], ["Onu tezgâha oturttun. Bacaklarını beline doladı,", "Seni tezgâha oturttu. Bacaklarını beline doladın,"], ["Bacaklarıyla seni kendine kilitledi", "Kollarıyla seni kendine kilitledi"],
  ["Ben iki kere geldim, sayıyorum", "Sen iki kere geldin, ben saydım"], ["Değildi. Ama kazandım", "Değildi. Ama kazandın"], ["\"Rövanş isterim.\"", "\"Sen de iste rövanşını.\""], ["Rövanş mı? Skoru yazayım da itiraz etme", "Rövanş mı? Ciddiyim, bu kez skoru ben tutuyorum"],
  ["Walt'ın torunu", "Walt'ın oğlu"], ["June: torunu", "June: oğlu"], ["Çocukken bütün yazlarını dedesinin çiftliğinde geçirdi.", "Babasının çiftliğinde büyüdü."], ["Annesiyle babası şehirde yaşıyor. Her telefonda ne zaman döneceğini soruyorlar.", "Ağabeyi şehirde yaşıyor. Her telefonda ne zaman geleceğini soruyor."], ["Oğlu şehre gidince çok kızdı", "Büyük oğlu şehre gidince çok kızdı"],
  // Mady → Mason: Frank eski ortağı, bir de eski karısı var
  ["Eski kocam beni severken", "Eski karım beni severken"], ["Eski kocam bana \"sen zor kadınsın\"", "Eski karım bana \"sen zor adamsın\""], ["Eski kocam \"zorsun\"", "Eski karım \"zorsun\""],
  ["Kocam beni borçla bıraktı", "Ortağım beni borçla bıraktı"], ["Eski kocam geldi bara", "Eski ortağım geldi bara"], ["Eski kocası geri dönmüş", "Eski ortağı geri dönmüş"], ["Eski kocası: onu borçla", "Eski ortağı: onu borçla"], ["Kocası Frank kasayı", "Ortağı Frank kasayı"], ["Mady'nin eski kocası", "Mady'nin eski ortağı"],
  ["Önce ben geleceğim, sonra sen.", "Önce sen geleceksin, sonra ben."], ["Tırnakları sırtına gömüldü, sesi yükseldi, bütün bedeni kasıldı.", "Tırnakların sırtına gömüldü, sesin yükseldi, bütün bedenin kasıldı."], ["Şimdi. Şimdi gelebilirsin.", "Güzel. Şimdi sıra bende."],
  ["Bu kez sen bekleyeceksin, ben hiç beklemeyeceğim", "Bu kez ben bekleyeceğim, sen hiç beklemeyeceksin"], ["Beklemedi. İki kere daha geldi, ikisinde de adını söyledi.", "Beklemedin. İki kere daha geldin, ikisinde de adını söyledin."],
  // Dana → Dean
  ["Direksiyonda genç bir kadın oturuyordu", "Direksiyonda genç bir adam oturuyordu"], ["Sırtı masaya değdiğinde seni bacaklarıyla kendine kilitledi, adını", "Seni masaya oturttu, bacaklarını beline doladın, adını"],
  ["Seni sandalyeye oturttu, üstüne bindi ve temponun", "Seni kucağına oturttu ve temponun"], ["Kendini hep tutan kadın", "Kendini hep tutan adam"], ["Bir gece önceki kadın", "Bir gece önceki adam"], ["Sonra kazağını kendi çıkardı", "Sonra tişörtünü kendi çıkardı"], ["yardımcısı, kızı gibi görüyor", "yardımcısı, oğlu gibi görüyor"],
  ["Yıldızı taktığım yıl bana da aynısını dediler.", "Yıldızı taktığım yıl bana da \"çocuk\" dediler."]
];
// dedem → babam (June'un dedesi Walt'tır; Kane'in kendi dedesi değişmez)
const dedeBaba = s => s.replace(/(?<![\p{L}])([Dd])ede(m|n|si)((?:in|i|e|den|nin|ni|ne)?)(?![\p{L}])(?! böyle bir tarlada)/gu, (h, d, k, e) => (d === "D" ? "B" : "b") + "aba" + k.replace("i", "ı") + e.replace(/i/g, "ı").replace(/e/g, "a"));
const erkekCevir = s => dedeBaba(ERKEK.reduce((t, [a, b]) => t.includes(a) ? t.split(a).join(b) : t, s));
if (typeof module !== "undefined") module.exports = { ERKEK, erkekCevir };
