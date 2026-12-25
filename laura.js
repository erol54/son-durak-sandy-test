/* Kadınla oynarken roller değişir: madenin sahibi ve babanın katili Laura'dır, Victor onun kocası ve o yılların şerifidir.
   Hikâye tek yazılır (Kane kötü, Lydia karısı). S.v.laura açıksa ekranda "Kane" Laura, "Lydia" Victor olur; onlara uymayan cümleler buradaki karşılığıyla görünür.
   Adlar hikâyedeki gibi asıl adla yazılır; başında § olan Kane soyadıdır (Keller). */
const LAURA = [
  // kurul
  ["Işıktaki adam ilk kez konuştu", "Işıktaki kadın ilk kez konuştu"], ["\"Carter,\" dedi adam.", "\"Carter,\" dedi kadın."], ["Işığı arkasına alan adam.", "Işığı arkasına alan kadın."], ["kuruldan arayan adsız adam", "kuruldan arayan adsız kişi"],
  // ilk karşılaşmalar
  ["Takım elbiseli iki adam ve camı yarıya inen bir üçüncüsü.", "Takım elbiseli iki adam indi. Arka koltukta lila paltolu bir kadın camı yarıya kadar açtı."], ["Bu adam sana neden bu kadar dikkat ediyordu?", "Bu kadın sana neden bu kadar dikkat ediyordu?"],
  ["Kane bu kez yalnız geldi. Şapkası elindeydi.", "Kane bu kez yalnız geldi. Eldivenleri elindeydi."], ["O adamdan korkuyor musun?", "O kadından korkuyor musun?"], ["Adamın yüzünü görecektiniz.", "Kadının yüzünü görecektiniz."], ["Yarın o adamın karşısına çıkacakmışsın.", "Yarın o kadının karşısına çıkacakmışsın."],
  ["Kane'in çizmesi tam göz hizandaydı", "Kane'in topuğu tam göz hizandaydı"], ["Sonra cipten indi, ceketini çıkardı ve lastiği", "Sonra cipten indi, paltosunu çıkardı ve lastiği"], ["Otuz yıl oldu. Unutmamışım.", "Babam öğretmişti. Unutmamışım."], ["buldun. Ceketini çıkarmıştı. Avucunda", "buldun. Paltosunu çıkarmıştı. Avucunda"],
  // şerif olan kocasıydı
  ["açıklamayı Şerif Victor Kane yaptı", "açıklamayı Şerif Lydia §Kane yaptı"], ["Kane. O yıl kasabanın şerifi oymuş.", "Lydia. Kane'in kocası. O yıl kasabanın şerifi oymuş."],
  ["kasabanın şerifi Victor Kane'miş. Kaza açıklamasını o yapmış.", "kasabanın şerifi, Kane'in kocası Lydia'ymış. Kaza açıklamasını o yapmış."], ["Şerif Kane", "Şerif Lydia"],
  ["Kane'in o yıl şerif olduğunu yazan gazete", "Lydia'nın o yıl şerif olduğunu yazan gazete"], ["Onu Kane vurdu, raporu da şerif olarak kendisi yazdı.", "Onu Kane vurdu, raporu da şerif olan kocası yazdı."], ["Babamı Kane vurdu, raporu da kendi yazdı.", "Babamı Kane vurdu, raporu da kocasına yazdırdı."],
  ["Kane o zaman şerifti. Zehirli varilleri kasabanın suyuna gömüyordu.", "O zaman şerif Kane'in kocasıydı, kimse soru soramıyordu. Kane de zehirli varilleri kasabanın suyuna gömdürüyordu."], ["O zaman şerif Kane'in kendisiydi.", "O zaman şerif onun kocasıydı."],
  ["O raporu ben yazdım. Bu kasabada doğru, altında benim imzam olan şeydir.", "O raporu kocama ben yazdırdım. Bu kasabada doğru, benim söylediğim şeydir."],
  ["ellerimi yıkadım, raporu yazdım. \"Kaza\" kelimesini iki kere yanlış yazdım. Şerif bendim, düzelten olmadı.", "ellerimi yıkadım, kocama \"yaz\" dedim. Eli titriyordu, \"kaza\" kelimesini iki kere yanlış yazdı. Şerif oydu, düzelten olmadı."],
  ["Raporu Kane'e teslim ettim. O zaman şerif oydu.", "Raporu Lydia'ya teslim ettim. O zaman şerif oydu. Sabaha karısı okumuştu."], ["Kane: ondan önceki şerif, ona güvenmiyor", "Lydia: ondan önceki şerif, ona güvenmiyor"], ["Kane'den sonra şeriflik boşalınca", "Lydia'dan sonra şeriflik boşalınca"],
  // Laura'nın sözleri ve hâli
  ["Köşedeki masada tek bir adam oturuyordu.", "Köşedeki masada tek bir kadın oturuyordu."], ["Otuz yıldır bu kasabada kimse bana bu kelimeyi söylemedi.", "On beş yıldır bu kasabada kimse bana bu kelimeyi söylemedi."], ["Kane şapkasını taktı ve gitti.", "Kane eldivenlerini giydi ve gitti."], ["Adam kendi battaniyesini dağıtamadı.", "Kadın kendi battaniyesini dağıtamadı."],
  ["bu adama ne diyeceğimi", "bu kadına ne diyeceğimi"], ["Karımın kuşağını hâlâ saklıyorum.", "Kocamın kazağını hâlâ saklıyorum."], ["Kravatı yoktu, saçını kendi taramıştı.", "Ruju yoktu, saçını kendi toplamıştı."], ["\"Üşüyorum,\" dedi. Ceketimi çıkardım.", "\"Üşüyorum,\" dedi. Paltomu çıkardım."],
  // Victor
  ["Kane'in Karısı", "Kane'in Kocası"], ["Kane'in karısıyla", "Kane'in kocasıyla"], ["Paltonda Lydia'nın parfümü vardı.", "Paltonda Lydia'nın tütün kokusu vardı."], ["Her şeyi anlatırım: morluğu, korkusunu, neden yardım ettiğimi.", "Her şeyi anlatırım: yalnızlığını, korkusunu, neden dinlediğimi."], ["Yarın ona bir kazak götürelim. Oradan elbiseyle çıkmıştır.", "Bir akşam yemeğe çağıralım. O evde kimse ona tabak koymuyordur."],
  ["Kocam dün gece sarhoştu. Babanın adını söyledi. Ethan Carter kazada ölmemiş. Simon biliyor.", "Bunu yüzüne söyleyemedim. Ethan Carter kazada ölmedi. Simon biliyor. Raporu kimin yazdığını sorarsan bana gel."],
  ["İçinizden biri kocama seni anlatıyor.", "İçinizden biri karıma seni anlatıyor."], ["Kocam kasabada seni satacak birini arıyor.", "Karım kasabada seni satacak birini arıyor."], ["Kocasına bakmadan anlattı.", "Karısına bakmadan anlattı. Kendi imzasını da anlattı, kimse sormamıştı."],
  ["Ama unutma. L.\"", "Ama unutma. V.\""], ["Boynunda ince bir zincir, ucunda o anahtar vardı.", "Ceketinin yakasında, çiçek yerine o anahtar takılıydı."], ["Masada bir küpe duruyordu. Tek. Lydia'nın küpesi.", "Masada bir kol düğmesi duruyordu. Tek. Üstünde \"V.K.\" yazıyordu."], ["Küpesi ceketinin cebine düşmüştü.", "Kol düğmesi ceketinin cebine düşmüştü."], ["Güzel küpe.", "Güzel düğme."], ["Küpeyi bulunca", "Düğmeyi bulunca"], ["Küpe cebimdeydi.", "Düğme cebimdeydi."],
  ["karısının yerdeki kuşağını aldı ve katladı", "kocasının yerdeki kazağını aldı ve katladı"], ["Duruşma günü kırmızı bir elbiseyle geldi. Kane'in hiç sevmediği renk.", "Duruşma günü kravat takmadı, kazağıyla geldi. Kane bundan hiç hoşlanmazdı."],
  ["yalnız bir gül çizimi", "yalnız bir tekne çizimi"], ["Lydia deniz kenarında bir çiçekçi açtı.", "Lydia deniz kenarında eski bir tekne aldı, boyuyor."], ["Neyin var ki elinde?", "Neyin var ki elinde, tatlım?"],
  // kişi sayfaları
  ["Victor Kane'in karısı.", "Kane'in kocası."], ["Kane: kocası, ondan korkuyor", "Kane: karısı, ondan korkuyor"], ["Lydia: karısı", "Lydia: kocası"], ["Evlenmeden önce bir çiçekçide çalışıyordu. Konağın bahçesindeki gülleri kendi elleriyle dikti.", "Eskiden kasabada herkes ona selam verirdi. Şimdi yolunu kesip karısını soruyorlar. Konağın bahçesindeki gülleri kendi elleriyle dikti."],
  ["Kocası yıllarca onun yanında rahatça konuştu.", "Karısı yıllarca onun yanında rahatça konuştu."], ["Eskiden Sandy'nin şerifiydi. Madeni de aynı yıllarda açtı.", "Madeni, kocası şerifken açtı. O yıllarda kimse soru soramadı."]
];
const lauraCevir = s => LAURA.reduce((t, [a, b]) => t.includes(a) ? t.split(a).join(b) : t, s)
  .replace(/Şerif V\. Kane/g, "Şerif V. §Kane").replace(/(?<!Şerif )V\. Kane/g, "L. §Kane").replace(/(?<!§)Kane (Vakfı|Madencilik)/g, "§Kane $1").replace(/(?<!§)KANE/g, "§KANE")
  .replace(/Victor Kane/g, "Kane §Kane").replace(/Lydia Kane/g, "Lydia §Kane").replace(/(?<![\p{L}])Victor(?![\p{L}])/gu, "Kane");
// adlar çevrildikten sonra: § işaretli olan soyadına döner
const lauraSon = s => s.replace(/§LAURA/g, "KELLER").replace(/§Laura(?:'(\p{L}+))?/gu, (h, e) => e ? "Keller'" + ADLAR.ek("Keller:e", e) : "Keller");
if (typeof module !== "undefined") module.exports = { LAURA, lauraCevir };
