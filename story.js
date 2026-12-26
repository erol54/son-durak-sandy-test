/* SON DURAK SANDY - hikâye dosyası
   # sahne            sahne adı
   @tel kişi | saat   telefon açılır, konuşma balon olur (grup: Ryan ve Samuel); @telkapat kapatır, @telsil kişi siler
  @mesaj kişi | saat | ad | metin   okunmamış mesaj bırakır, okununca okudu_ad verilir
  [foto:mekân] metin   mesajın başında: fotoğraf yollar. Seçenekte {foto:mekân}: oyuncu yollar
  @oyun tür | başlık | açıklama | kazanınca etkiler | kaybedince etkiler | kapalıyken kazan ya da kaybet (mini.js)
  @bg ad             arka plan      @ch Üst | Başlık   bölüm kartı
   @kisi ad           sonraki anlatımda ekranda kim dursun (yok = kimse)
   @off               karakterleri sahneden çıkar       @set etkiler      @end son adı
   kisi(ruh): söz     ruh: mutlu, uzgun, kizgin, saskin (boş = normal). "ben" oyuncudur
   ? seçenek -> sahne ; etkiler ; koşul
   [koşul] satır      satır yalnız koşul doğruysa görünür (a=x|y, !bayrak, sayi>=3, ryan.g<2). Etkiler: iliski.js
   @olay etkiler | metin   ilişki geçmişine metniyle yazılan olay; s_sahneadi koşulu: o sahneden geçildi
   sev: / {sev} {sevi} {seve} {sevin} {sevle} {sevden}   seçilen sevgili
   -> sahne           sahneye git
   {ad} oyuncunun adı. Ada ek getirme: oyuncu adı değiştirebilir. */
const STORY = String.raw`
# basla
@ch Bölüm 1 | Montana
@bg montana
Yaz sonuydu. Baban seni ahırın yanındaki tezgâha çağırdı. Tezgâhın üstünde kırık bir cam parçası duruyordu.
ethan: Harlan'ın mutfak camı. Bu sabah kırılmış. Yanında da bunu bulmuş.
Yanına bir beyzbol topu koydu. Topun üstünde senin adının baş harfi vardı.
ethan: Sana kızmak için çağırmadım. Harlan'a ne diyeceğimi bilmem gerek. Ben birinin kapısına bilmeden gitmem.
@kisi ben
Dokuz yaşındaydın. Babanın sesi hiç yükselmezdi. O yüzden ondan bir şey saklamak daha zordu.
? "Ben kırdım. Söylemeye korktum." -> cam_dogru ; vicdan+1 ethan.g+2 ethan.s+1 clara.g+1
? "Top benim ama camı rüzgâr kırmıştır." -> cam_yalan ; saygi+1 ethan.g-1 ethan.q+2 iz:yalan
? Topa bakarım, konuşmam. -> cam_sus ; ethan.q+1 iz:sir

# cam_dogru
ethan(mutlu): İşin zor kısmı bitti. Gerisi cam ve macun.
ethan: Korkman normal. Ben de korkarım. Yine de söyledin, aklımda kalacak olan bu.
-> kilit

# cam_yalan
ethan: Rüzgâr topu da mı atmış?
Kızarmanı bekledi. Kızardın.
ethan: Yalan borç gibidir. Bugün rahatlatır, sonra faiziyle gelir. Bu seferlik ben ödüyorum. Bir daha ödemem.
-> kilit

# cam_sus
ethan: Konuşmak istemiyorsan konuşma. Ama susunca karşındaki boşluğu kendi doldurur. Çoğu zaman da kötüsüyle.
Topu avucuna bıraktı ve başka bir şey sormadı.
-> kilit

# kilit
Harlan'ın camını birlikte taktınız. Baban ölçtü, sen macunladın. Eve dönerken cebinden küçük bir asma kilit çıkardı.
ethan: Mesleğim bu. Sana bir sır vereyim: Açılmayan kilit yoktur. Sadece vakit alır.
ben: O zaman neye yarıyor?
ethan: Kilidi güvenli yapan demir değil, anahtarı kime verdiğin. Bu kutu senin. İki anahtarı var.
Kutunun içi boştu. İkinci anahtar avucunda, senin kararını bekliyordu.
? "İkisi de bende kalsın." -> baba_ogut ; kilit=kapali saygi+1 ethan.q+1
? "Birini anneme veririm." -> baba_ogut ; kilit=anne vicdan+1 clara.g+2
? "Biri sende dursun baba." -> baba_ogut ; kilit=baba dost+1 ethan.g+2 ethan.a+1

# baba_ogut
[kilit=kapali] ethan: Olur. Ama hiç kimseye vermezsen bir gün anahtarı kaybettiğinde kutuyu kırman gerekir.
[kilit=anne] ethan(mutlu): İyi seçim. Ben de öyle yapmıştım.
[kilit=baba] Anahtarı kendi anahtarlığına taktı. Evin anahtarının hemen yanına.
Üç yıl geçti. Baban altı aydır uzakta, bir depoda gece bekçiliği yapıyordu. İki haftada bir cuma günü dönerdi.
ben: Orası nasıl bir yer?
ethan: Sıcak. Kuru. Suyu kötü.
Güldü ama gözleri gülmedi. O pazar akşamı kapıda ayakkabısını her zamankinden yavaş bağladı.
ethan: Şunu unutma, evlat. İnsan iki şeyle ölçülür. Verdiği sözle ve kimse bakmazken yaptığıyla.
ethan: Cuma çatıyı yaparız. Çivileri sakla, annen süpürmesin.
ben: Söz mü?
ethan(mutlu): Söz.
Babanın tutamadığı tek söz bu oldu.
-> kayip

# kayip
@off
@bg mutfak
@muzik veda
Cuma akşamı sofraya üç tabak kondu. 20.00'de telefon çaldı.
Annen ahizeyi iki eliyle tuttu. "Evet," dedi. Sonra uzun süre hiçbir şey demedi.
clara(uzgun): Depoda bir kaza olmuş. Baban... Gel buraya. Gel.
@kisi ben
Dördüncü gün çivileri avucuna döktün. On iki tane. Yaşın kadar.
? Annemin yanına otururum. Konuşmayız. -> ciftlik_yillari ; dost+1 clara.a+2 kayip=yan
? Ahıra gider, babamın yarım bıraktığı işi bitiririm. -> ciftlik_yillari ; saygi+1 clara.s+3 kayip=is
? "Nasıl bir kaza? Nerede?" -> ciftlik_yillari ; vicdan+1 clara.q+2 kayip=soru

# ciftlik_yillari
[kayip=yan] Annen saçını okşadı. O gece ikiniz de mutfakta, aynı battaniyenin altında uyudunuz.
[kayip=is] @bg montana_kis
[kayip=is] Annen seni ahırda, elinde babanın çekiciyle buldu. Bir şey söylemedi. Feneri tuttu.
[kayip=soru] clara: İş kazası dediler. Ötesini bilmiyorum.
[kayip=soru] Bir an duraksamıştı. On iki yaşındaydın ama duraksamayı tanıyordun. Bunu sana baban öğretmişti.
@bg montana
Hayat 05.00'te başlıyordu. Önce inekler, sonra okul, sonra çit. Annen hesapları yapıyor, sen toprağı öğreniyordun.
clara: Dikenli teli öyle tutma. Elini kesersen en yakın doktor iki saat uzakta.
@bg mutfak
O sonbahar bankadan bir mektup geldi. Annen onu tuzluğun altına koydu. Üç gün orada kaldı.
clara(uzgun): Babanın kamyonetini satarsak kışı çıkarırız.
? "Satalım. O da olsa satardı." -> okul ; para+300 clara.g+1 kamyonet=satildi
? "Satmayalım. Okuldan sonra Harlan'a çalışırım." -> okul ; saygi+1 clara.s+2 clara.a+1 kamyonet=kaldi iz:soz
? "Sen nasıl istersen anne." -> okul ; clara.a+1 kamyonet=satildi

# okul
@bg montana
[kamyonet=satildi] Kamyonet köşeyi dönene kadar arkasından baktınız.
[kamyonet=kaldi] İki kış boyunca akşamları Harlan'ın odununu yardın. Kamyonet ahırda kaldı. Bazen içinde oturuyordun.
@bg okul_koridor
Lisede az konuşan biriydin. Öğle arasında yanına oturan tek kişi Cole'du. Bir gün sordu.
cole: Baban hakkında bir şeyler söylüyorlar. Doğrusu ne?
? Anlatırım. Birine anlatmam gerek. -> okul_anlat ; cole_bildi
? "Konuşmak istemiyorum." -> okul_sus ; saygi+1 okul=anlatmadi

# okul_sus
Cole omuz silkti ve sandviçinin yarısını uzattı. Bir daha sormadı.
Okulda fısıltılar bitmedi. Ama kimse senin ağzından tek bir kelime duymadı.
-> lise

# okul_anlat
Babanı anlattın. Bir hafta sonra bütün okul biliyordu.
@off
Cole'a neden anlattığını sordun. Omuz silkti.
cole: Sır olduğunu söylemedin ki.
? "Söylemem gerekmemeliydi." -> lise ; saygi+1 okul=yuzlesti
? Bir daha onunla konuşmam. -> lise ; okul=sustu
? "Ben de senin yerinde olsam konuşurdum belki." -> lise ; vicdan+1 okul=anladi

# la
@ch Bölüm 2 | Los Angeles
@bg la
Şehir, Montana'nın bütün yıldızlarını yere indirmiş gibiydi. Kimse kimseye selam vermiyordu.
Birinci ay kimsenin adını öğrenmedin. Dersten yurda, yurttan bulaşıkçılığa gidiyordun. Annene "Alışıyorum," diyordun.
@bg camasirhane
İkinci ay çamaşırhanede biri makinene kendi çoraplarını attı.
ryan(mutlu): Senin makinen yarı boştu. Buna israf denir. Ben çevreciyim, bozuk param da yok.
ben: Onlar kırmızı çorap.
ryan(saskin): Evet?
ben: Benimkiler beyaz.
O hafta derslere pembe gömlekle gittin.
? "Bana bir gömlek borçlusun." -> la_ilk ; saygi+1 ryan.a+1 ryan.s+1 tepki=la1
? Ona da gülerim, kendime de. -> la_ilk ; dost+1 ryan.a+2 tepki=la2
? Başka çamaşırhane bulurum. -> la_ilk ; ryan.a-1 ryan.q+1 tepki=la3

# la_ilk
[tepki=kal1] ryan(mutlu): Botların bana büyük geldi. Üç çorapla tam oluyor. Artık benim en sevdiğim eşyam bunlar.
[tepki=kal2] ryan: Taksit! Sonunda benim dilimden konuşan biri. İlk taksiti kahveyle ödüyorum.
[tepki=kal3] ryan: Tarif için sağ ol. Yarın yine burada olacağım. Parmaklarımı da getiririm, kalırsa.
[tepki=la1] ryan(mutlu): Bir gömlek, bir de kahve. Ama gömleği ben seçerim. Pembe olmayacak, söz.
[tepki=la2] İkiniz de güldünüz. Ertesi gün Ryan özür dilemek için sana yeni bir gömlek getirdi. O da pembeydi.
[tepki=la3] ryan(saskin): Kaçıyor musun? Ben daha özür dileyecektim!
Ryan peşini bırakmadı. Borcunu ödemek için kantinde yerini tutuyor, sen gelmesen de tutmaya devam ediyordu.
@bg kutuphane
Üçüncü ay bir ödevde aynı gruba düştünüz. Üçüncü kişi masaya cetvelle hizalanmış notlarla geldi.
samuel: Samuel. İkinizin de geçen ödevini okudum. Seninki eksik. Onunki yok.
ryan: Teslim ettim ben.
samuel: Adını teslim etmişsin. Altında bir şey yazmıyordu.
Sonra sana döndü.
samuel: Senin savunman iyi. Ama karşı tarafı küçümsemişsin. Kaybederdin.
? "Haklısın. Neresinden?" -> la_grup ; vicdan+1 samuel.g+1 samuel.s+2 tepki=la_ilk1
? "Hâkim ben olsam kaybetmezdim." -> la_grup ; saygi+1 samuel.s+1 tepki=la_ilk2
? Notlarını önüme çeker, okurum. -> la_grup ; samuel.g+1 tepki=la_ilk3

# la_grup
[tepki=la_ilk1] samuel: İkinci sayfa. Üçüncü satır. Otur, göstereyim.
[tepki=la_ilk2] samuel: O zaman hâkim olmayı beklemen gerekir. Biz cuma günü teslim ediyoruz.
[tepki=la_ilk3] Kenarlara küçük, düzgün harflerle senin bütün hatalarını yazmıştı. Yanlarına doğrularını da.
Ödev üç hafta sürdü. İki kez kavga ettiniz. Üçüncüsünde Ryan ortaya bir pizza koydu ve "Dava düşmüştür," dedi.
En yüksek notu aldınız. Yine de "dost" demedin. O kelimeyi yanında taşıyor, kimseye vermiyordun.
[okul=sustu] Cole'dan sonra kendine bir kural koymuştun. Anlatmazsan kimse taşıyamazdı.
@bg yurt
Kışın ateşin otuz dokuza çıktı. Kapıyı kilitledin, kimseye haber vermedin.
İkinci gece kapı açıldı. Samuel'in elinde çorba, Ryan'ın elinde tornavida vardı.
ryan: Kilidin berbattı. Altı dakikada açtım. Yani Samuel açtı, ben moral verdim.
samuel: İki gündür derse gelmedin. Sen derse gelirsin.
ben: Babam "Açılmayan kilit yoktur, sadece vakit alır" derdi.
ryan(saskin): Ne?
Güldün. Babandan ilk kez birinin yanında söz etmiştin. İkisi de devamını bekliyordu.
? Onlara babamı anlatırım. -> anne_bel ; vicdan+1 ryan.g+2 samuel.g+2 babaanlatti tepki=la_grup1
? "Sağ olun," derim. Fazlası gelmez. -> anne_bel ; ryan.a+1 samuel.a+1 tepki=la_grup2
? "Bir daha kapımı böyle açmayın." -> anne_bel ; saygi+1 ryan.a-1 samuel.s+1 tepki=la_grup3

# anne_bel
[tepki=la_grup1] Anlattın. Ryan hiç şaka yapmadı. Samuel tornavidayı aldı, kapının vidasını sonuna kadar sıktı.
[tepki=la_grup2] ryan: Bu kadar mı? Neyse. Senden bu bile uzun cümle.
[tepki=la_grup3] samuel: Haklısın. Bir dahaki sefere kapıyı çalarız. Sonra açarız.
[sehir=mt] @bg montana_kis
[sehir=la] Şubatta Harlan aradı. Annen merdivenden düşmüş, belini incitmişti. Sana söylememesi için Harlan'a söz verdirmişti.
[sehir=la] clara: Harlan çenesini tutamaz ki. Bir şeyim yok. İki kova az taşıyorum, o kadar.
[sehir=mt] Şubatta bir cuma eve geldiğinde anneni yerde, iki kovanın arasında buldun. Beli tutulmuştu. İki saattir oradaydı.
[sehir=mt] clara: Bağırdım ama inekler yardım etmedi. Kaldır beni, süt dökülüyor.
? Dönem bitmeden bir ay eve giderim. -> la_gece ; anne=geldi vicdan+2 clara.g+3 clara.a+2 samuel.a+1 samuel.s+1
? Bir yardımcı tutarız, parasını ben çalışırım. -> la_gece ; anne=para saygi+1 para-150 clara.s+2
? "İyiyim" diyorsa inanırım. -> la_gece ; anne=inandi clara.a-1 clara.q+1

# la_ihanet
O gece anlatamadı. Ertesi hafta da. Sen de bir daha sormadın.
Dolapta tanımadığın bir ceket vardı. Galeri rozeti takılıydı. Ryan ceketi görünce şaka yapmadı.
ryan: Eve bir akşam erken git. Benim hatırım için.
[soz] Verdiğin sözü hatırladın. O akşam bir kutu mavi boya aldın ve erken döndün.
[!soz] O akşam vardiyanı değiştirdin ve erken döndün.
[cins=e] @bg sahne_kapi
[cins=k !ilk=logan] @bg sahne_kapi
[cins=k ilk=logan] @bg sahne_kapi_l
Yatak odasının kapısı aralıktı. Amila çarşafı üstüne çekti.
derek(saskin): Ben... çıkıyordum zaten.
Galerinin sahibi. Ayakkabısının tekini arıyordu.
@olay amila.g-6 amila.r-5 amila.s-2 | Seni galerici Derek'le aldattı.
@olay derek.g-7 derek.a-6 derek.s-3 | Seni sevgilinle aldattı.
amila(uzgun): {ad}. Erken geldin.
ben: Hayır. İlk kez vaktinde geldim.
[soz] Boya kutusu elinden düştü, kapağı açıldı. Mavi, parkeye yavaşça yayıldı.
amila(kizgin): Altı aydır bu evde tek başıma yaşıyorum! Sen buraya uyumaya geliyorsun! Bunu yapmam yanlıştı, biliyorum! Ama beni en son ne zaman gördün?
? "Bana söyleyebilirdin." -> la_amila_neden ; mavi=aldatti kiminle=derek amilakapi amila.a+1
? "Haklı olman bunu düzeltmiyor." -> la_amila ; mavi=aldatti kiminle=derek saygi+1 amila.a-2 amila.s+2
? Anahtarı masaya bırakır, kapıyı sessizce kapatırım. -> la_amila ; mavi=aldatti kiminle=derek vicdan+1 amila.a-1 amila.s+1

# la_amila_neden
amila(uzgun): Söylemeye çalıştım. "Sana bir şey anlatmam lazım," dedim.
[acti] amila(uzgun): Telefonu açtın.
[!acti] amila(uzgun): Gözün telefondaydı. Bitirmemi beklemedin bile, bitirmediğimi fark etmedin.
O geceyi hatırladın. Seni uyutmayan şey gördüklerin değildi. Onu dinlemediğin o akşamdı.
-> la_amila

# la_amila
[tepki=amila_ayrilik1] amila(uzgun): Bunu bu kadar güzel söylemeseydin gitmek daha kolay olurdu.
[tepki=amila_ayrilik2] amila(uzgun): O zaman bana adımı yeniden sorarsın. Baştan başlarız.
[tepki=amila_ayrilik3] amila(kizgin): Zor olunca değil. Yalnız kalınca. Arada dağ kadar fark var.
@bg ryan_ev
@muzik veda
O gece Ryan'ın koltuğunda uyudun. Daha doğrusu uzandın.
Dışarıda yağmur başladı.
[ilksoz] İlk geceniz geldi aklına.
[!ilksoz] Çamaşırhanedeki ilk öpücük geldi aklına.
[ilksoz cins=e] @bg sahne_ilkgece
[ilksoz cins=k ilk=logan] @bg sahne_ilkgece
[ilksoz cins=k !ilk=logan] @bg sahne_ilkgece_k
@muzik veda
[ilksoz !ilk=logan] Omzunda ağlayışı, alnını boynuna saklayışı. "Bir gün gidersen kaybeden sen olursun," demişti.
[ilksoz ilk=logan] Omzunda ağlayışın, kolunu sana doladığı an. "Bir gün gidersem kaybeden ben olurum," demişti.
@bg ryan_ev
@muzik veda
[mavi=aldatti ilksoz=soz] Sen gitmemiştin. Sözünü tutmuştun. Yine de kaybeden sendin.
[mavi=aldatti ilksoz=agladi] O gece onun önünde ağlamıştın. Bu gece Ryan duymasın diye yastığa ağladın.
[mavi=aldatti ilksoz=dugme] Ceketinin cebinde düğmeyi buldun. Senin gömleğindendi. Onu ne zaman geri koymuştu, bilmiyordun.
[mavi=dost|ayrildi] Kimse kimseyi aldatmamıştı. Bu, eksilen şeyi geri getirmiyordu.
[kiminle=kyle] ryan(kizgin): Dördüncü sandalyeyi yaktım. Gerçekten yaktım. Ev sahibi kızgın.
[kiminle=kyle] samuel(uzgun): Onu masaya sen almadın. Biz aldık. Üçümüz.
[kiminle=derek] ryan(uzgun): Şüphelendim ama bilmiyordum. Bilsem kapına gelirdim. Bunu aklından çıkarma, olur mu? Ben sana gelirim.
[mavi=dost|ayrildi] ryan: Kimse kimseyi aldatmadı, kimse bağırmadı. Bu nasıl ayrılık? Kime kızacağım ben şimdi?
[mavi=dost|ayrildi] ben: Bana.
samuel: Çorba yaptım. Tuzu fazla kaçtı ama ye. Bu gece aç yatmak yok.
Üç hafta o koltukta kaldın. Kimse ne zaman gideceğini sormadı.
[mavi=aldatti] Üçüncü haftanın sonunda bir sabah erken uyandın. Aynada kendine uzun uzun baktın.
[mavi=dost|ayrildi] Bir sabah kalktın. Canın hâlâ yanıyordu ama ona kızgın değildin. Bu işi biraz kolaylaştırdı.
? İkisine de teşekkür ederim. Yüzlerine bakarak. -> la_yemin ; dost+1 ryan.g+2 samuel.g+2 tepki=la_amila1
? "Bunu kimse bilmesin." -> la_yemin ; saygi+1 ryan.g+1 iz:sir tepki=la_amila2
? Kendimi derslere gömerim. -> la_yemin ; akd+1 samuel.q+1 samuel.s+1 tepki=la_amila3

# la_yemin
[tepki=la_amila1] Ryan gözünü kaçırdı, Samuel gözlüğünü sildi. İkisi de bir şey demedi. Gerek yoktu.
[tepki=la_amila2] ryan: Neyi kimse bilmesin? Ben hiçbir şey görmedim. Samuel de kör zaten, gözlüğe bak.
[tepki=la_amila3] samuel: Çalışmak iyi. Ama her akşam 19.00'da bu kapıyı çalacağım. Açacaksın, yemek yiyeceksin.
[!mavi=aldatti] -> mezuniyet
O gece Ryan sordu: "Yeniden âşık olur musun?"
? "Hayır. Bir daha asla." Kendime söz veririm. -> mezuniyet ; yemin saygi+1 tepki=ye1
? "Olurum. Herkes Amila değil." -> mezuniyet ; vicdan+1 ryan.a+1 tepki=ye2
? "Bilmiyorum. Şimdi sorma." -> mezuniyet ; samuel.a+1 tepki=ye3

# mezuniyet
[tepki=ye1] ryan: "Asla" uzun bir kelime. Ama bu gece tartışmayacağım.
[tepki=ye2] ryan(mutlu): İşte bu! Duydun mu Samuel, hâlâ umut var. Sana da var.
[tepki=ye3] samuel: Sormadık say. Ryan, ışığı kapat.
@ch Bölüm 4 | Kurul
[sehir=la] @bg la
[sehir=mt] @bg kampus
[sehir=la] Mezuniyet günü annen iki otobüs değiştirip geldi. Üstünde düğünde giydiği elbise vardı.
[sehir=mt] Mezuniyet günü annen Harlan'ın kamyonetiyle geldi. Üstünde düğünde giydiği elbise vardı, eteği saman içindeydi.
[anne=inandi] clara: Merdivenleri yavaş çıkalım. Belim hâlâ... Neyse. Bugün senin günün.
[mavi=birlikte] Amila annenin yanına oturdu ve programın arkasına onun ellerini çizdi. Annen resmi çantasına koydu, bir daha da vermedi.
clara(mutlu): Şimdi sen avukat mısın?
ben: Kâğıt öyle diyor.
clara: Sen ne diyorsun?
ben: Polis olmak istiyorum anne. Kanunu masanın öbür tarafından gördüm. Kapının önünde duran kişi olmak istiyorum.
Annenin gülümsemesi bir an dondu. Sonra yakanı düzeltti.
clara(uzgun): Baban da kapının önünde dururdu.
[cins=k] clara: Bana hep "sen içeride kal" dediler. Annem, kocam, komşular. Sen küçükken çatıya çıktığında seni indirmedim. Biri görsün istedim, bir kız da oradan bakabiliyor diye.
? "Onun için istiyorum zaten." -> akademi ; vicdan+1 clara.a+1 clara.q+1 neden=baba tepki=mezuniyet1
? "Onun gibi olmayacak. Dikkat ederim." -> akademi ; clara.g+1 neden=soz iz:soz tepki=mezuniyet2
? "Bu benim kararım." -> akademi ; saygi+1 clara.s+1 neden=kendi tepki=mezuniyet3

# akademi
[tepki=mezuniyet1] clara(uzgun): Biliyorum. Bu yüzden korkuyorum ya.
[tepki=mezuniyet2] clara: Baban da "dikkat ederim" derdi. Kapıdan çıkarken her seferinde.
[tepki=mezuniyet3] clara: Öyle olsun. Kararı sen ver, duayı ben ederim. İş bölümü.
@bg akademi
Akademi yirmi iki hafta sürdü. Sabah 05.00'te koşu. Montana'dan sonra 05.00 geç sayılırdı.
Atışta orta, koşuda iyi, konuşmada en iyiydin. Eğitmenin Ortiz az övgü yapan bir kadındı.
ortiz: Bağırmıyorsun. Adam elinde bıçakla sana bakıyor ve sen ona adını soruyorsun. Bunu öğretemiyorum. Sende var.
[cins=k] -> akademi_kadin
Tırmanma kulesinde on ikinci basamakta donup kaldın. Yükseklik. Ortiz aşağıdan saatine baktı.
? Gözümü kapatır, bir basamak daha çıkarım. -> akademi2 ; saygi+1 akd+2 kuletecrube
? İnerim ve korktuğumu söylerim. -> akademi2 ; vicdan+2 akd+1 kuledurust
? Kolum kasıldı derim. -> akademi2 ; akd-1 iz:yalan kuleyalan

# akademi_kadin
Yirmi sekiz adayın üçü kadındı. İkinci hafta dolabının kapağına biri pembe bir oyuncak kelepçe asmıştı. Altında not: "Yanlış kapıya gelmişsin tatlım."
brandt(mutlu): Şakaydı. Gülmeyi bilmiyorsan bu iş sana göre değil.
Koğuş sessizdi. Herkes ne yapacağını bekliyordu.
? Kelepçeyi alır, Brandt'ın bileğine takarım. "Güldüm." -> akademi_kadin2 ; saygi+2 akd+1 kelepce=takti
? Hiçbir şey demem. Ertesi sabah koşuda onu geçerim. -> akademi_kadin2 ; saygi+1 akd+1 kelepce=gecti
? Notu Ortiz'in masasına bırakırım. -> akademi_kadin2 ; vicdan+1 kelepce=sikayet

# akademi_kadin2
[kelepce=takti] Anahtar yoktu. Yemeğe onunla indi. Ertesi gün kimse şaka yapmadı.
[kelepce=gecti] Bitişte iki büklüm soluyordu. Yanından yürüyerek geçtin. Dönüp bakmadın, bu ona daha çok dokundu.
[kelepce=sikayet] ortiz: Bana da asmışlardı. On dokuz yıl önce. Benimki etekti. Asan adam şimdi bana "efendim" diyor.
ortiz: Senden iki kat iyi olmanı bekleyecekler. Haksızlık. Yine de ol. Sonra senden sonrakini koru.
Tırmanma kulesinde on ikinci basamakta donup kaldın. Yükseklik. Ortiz aşağıdan saatine baktı.
? Gözümü kapatır, bir basamak daha çıkarım. -> akademi2 ; saygi+1 akd+2 kuletecrube
? İnerim ve korktuğumu söylerim. -> akademi2 ; vicdan+2 akd+1 kuledurust
? Kolum kasıldı derim. -> akademi2 ; akd-1 iz:yalan kuleyalan

# akademi2
[kuledurust] ortiz: Korktuğunu söyleyene ip uzatırım. Söylemeyeni yerden toplarım. Yarın bir basamak fazlasını deneriz.
[kuletecrube] Tepeye çıkmadın ama bir basamak fazla çıktın. Ortiz not defterine bir şey yazdı ve gülümsedi.
[kuleyalan] ortiz: Kolun kasılmadı. Korkanı alırım. Saklayanı düşünürüm.
@bg yurt
[!cins=k] Yazılı sınavdan iki gece önce Brandt adında bir aday kapını çaldı. Elinde katlanmış üç sayfa vardı.
[cins=k] Yazılı sınavdan iki gece önce Brandt kapını çaldı. Bu kez şaka yapmıyordu. Elinde katlanmış üç sayfa vardı.
brandt: Sorular burada. Herkes alıyor. Sadece enayiler çalışıyor.
? Alırım. Bu fırsat bir daha gelmez. -> sinav ; akd+2 vicdan-2 kopya iz:sir
? "Enayi benim o zaman." Sabaha kadar çalışırım. -> sinav ; akd+1 vicdan+1 calisti
? Ortiz'e haber veririm. -> sinav ; vicdan+2 akd+1 saygi-1 ihbar

# sinav
@bg akademi
[kopya] Soruların hepsi tanıdıktı. Kalemin hiç durmadı. Çıkarken elini üç kez yıkadın.
[calisti] İki soruyu bilmiyordun. Boş bıraktın. Kalanların hepsi senindi, bu iyi geldi.
[ihbar] Sınav değiştirildi, Brandt o gece eşyasını topladı. Yemekhanede kimse yanına oturmadı. Ortiz oturdu.
@off
[akd>=4] Yazılıda ikinci oldun. Geriye tek bir sözlü kalmıştı: kurul.
[akd<4] Yazılıyı ortalarda bitirdin. Kaçırdığın kurs günleri kâğıtta görünüyordu. Geriye sözlü kalmıştı: kurul.
@bg kurul
Uzun bir masa, beş kişi. Dördü yüzüne bakıyordu. Beşincisi pencereyi arkasına almıştı, yüzü ışıkta kayboluyordu.
baskan: Yakın bir dostunuz suç işlese ne yaparsınız?
? "Onu kendim getiririm. Yanında da ben otururum." -> kurul ; vicdan+1 akd+1 sozlu=getiririm
? "Önce nedenini sorarım." -> kurul ; dost+1 sozlu=neden
? "Dürüst olayım, bilmiyorum." -> kurul ; saygi+1 akd+1 sozlu=bilmem

# kurul
[sozlu=getiririm] Ortadaki kadın başını salladı ve iyi bir şey yazdı.
[sozlu=neden] İki kişi birbirine baktı. Biri gülümsedi, biri gülümsemedi.
[sozlu=bilmem] baskan(mutlu): Bugünkü ilk dürüst cevap.
@off
Tam kalkıyordun. Işıktaki adam ilk kez konuştu. Sesi yumuşaktı.
[cins=k] "Evlenip çocuk yapınca bu işi bırakmayacağınızı nereden bileceğiz?" dedi. Kurul başkanı kalemini masaya vurdu.
[cins=k] ben: Bunu erkek adaylara da soruyorsanız cevap veririm.
[cins=k] baskan(mutlu): Sormuyoruz. Soru geri alındı.
"Carter," dedi adam. "Bu soyadını bir yerden hatırlıyorum. Babanız ne iş yapardı?"
ben: Bekçiydi. Vefat etti.
"Başınız sağ olsun." Kaleminin ucu dosyanda, soyadının altında durdu. Bir kez çizdi.
[akd>=4] -> kazandi
@bg akademi
Bir hafta sonra liste asıldı. Yirmi sekiz isim vardı. Seninki yoktu.
Ret kâğıdında tek satır yazıyordu: "Kurul kararı." Altında okunmayan bir imza. Ortiz seni koridorda durdurdu.
[akd>=3] ortiz(uzgun): Puanın yetiyordu. Dört kişi kararsızdı, biri kesin konuştu. Kim olduğunu bana da söylemediler.
[akd<3] ortiz(uzgun): Puanın sınırdaydı. Sınırdakini hep alırız. Kurulda biri seni istemedi. Ona karşı elimi güçlendirecek bir not bırakmadın bana.
ortiz: Dinle. Rozeti yalnız bu şehir vermez. Küçük kasabalarda şerif, yardımcısını kendi seçer. Kurula sormaz. Bunu bir kenara yaz.
? İtiraz ederim, hukuk okudum ben. -> la_itiraz ; vicdan+1 itiraz akademi=red
? Kâğıdı buruşturur, atarım. -> la_kizgin ; saygi+1 akademi=red
? Ryan ve Samuel'in yanına giderim. -> la_dost ; dost+1 ryan.a+1 samuel.a+1 akademi=red

# kazandi
@bg akademi
Bir hafta sonra liste asıldı. Yirmi dokuz isim vardı. On ikincisi sendin.
ortiz(mutlu): Beşte dört. Biri sonuna kadar hayır dedi. Kim olduğunu söyleyemem. Ama puanın, onu susturmaya yetti.
Yeminde sağ elini kaldırdın. Annen en ön sıradaydı. Babanın eski kol saatini takmıştı.
clara(uzgun): Çok yakıştı. Hiç sevmedim. Çok yakıştı.
@set akademi=kazandi
-> ilk_yil

# ilk_yil
@set memur=evet
@bg devriye
İlk görevin gece devriyesiydi. Ortağın Marsh yirmi yıllık polisti. İyi şoför, kötü kahve, az söz.
Bir gece kaçak sigara satan bir çocuğu çevirdiniz. Marsh çocuğun cebindeki dört yüz doları aldı, yarısını sana uzattı.
marsh: Tutanak yazarsak çocuk içeri girer, para da depoya. Yazmazsak çocuk eve gider, biz de kahve içeriz. Buna denge denir.
? Parayı çocuğa geri verir, tutanağı yazarım. -> ilk_yil2 ; rozet=iyi vicdan+2 saygi+1 adalet=umut
? Parayı alırım. Herkes böyle yapıyor. -> ilk_yil2 ; rozet=kotu para+200 vicdan-2 adalet=kirik iz:sir
? Almam, ama susarım. -> ilk_yil2 ; vicdan-1 adalet=dost iz:sir

# ilk_yil2
[rozet=iyi] Ertesi gün dolabına ölü bir balık koydular. "Muhbir" demekti bu. Üç ay boyunca kimse seninle devriyeye çıkmak istemedi.
[rozet=kotu] İkincisi birincisinden kolaydı. Altıncısında artık saymıyordun. Sonra Marsh hakkında soruşturma açıldı ve adın bir listede geçti.
[adalet=dost] Marsh sana bir daha para uzatmadı. Bir daha sırrını da anlatmadı. Aynı arabada iki yabancıydınız.
Vardiyalar birbirine benzemeye başladı. Kahve, araba, telsiz, kahve. Sonra kış geldi.
-> polis_ev

# adalet_son
[mavi=birlikte] -> amila_veda
-> donus

# la_itiraz
@off
Üç dilekçe yazdın. Maddeleri, emsalleri, tarihleri sıraladın. Kusursuzdular. Üçü de cevapsız kaldı.
Ret kâğıdının kopyasını sakladın. Altındaki imzanın kime ait olduğunu herkese sordun. Kimse söylemedi.
-> adalet

# la_kizgin
@off
Kâğıdı çöpe attın. Akşam geri dönüp aldın, tekrar attın.
Hukuk okurken kuralın herkese eşit uygulandığını öğrenmiştin. Tek bir imza bunun böyle olmadığını gösterdi.
-> adalet

# la_dost
ryan(kizgin): Beş götü kalkık adam oturmuş, seni tanımadan karar vermiş! Ben seni yedi yıldır tanıyorum, hâlâ karar veremedim!
samuel: Seni almamaları, senin kim olduğunu değiştirmez.
ben: Kim olduğumu değiştirmiyor. Neye inandığımı değiştiriyor.
-> adalet

# polis_ev
@bg devriye
Kasımda bir gece üçüncü kattan ihbar geldi. Kavga sesi, ağlayan bir çocuk.
[rozet=iyi] Destek istedin. Uzun bir sessizlik oldu. Kimse gelmeyecekti.
[!rozet=iyi] marsh: Sen çık. Dizim ağrıyor.
@kisi yok
[!cins=k] Kapıyı altı yaşlarında bir kız açtı. Arkasında mutfak darmadağındı. "Yanlış adres memur bey," dedi adam, gülümseyerek. Karısı yere bakıyordu.
[cins=k] Kapıyı altı yaşlarında bir kız açtı. Arkasında mutfak darmadağındı. "Yanlış adres memur hanım," dedi adam, gülümseyerek. Karısı yere bakıyordu.
? Kızın yanına çömelirim. "Bu gece komşuda kalmak ister misin?" -> polis_ev_kiz ; vicdan+2
? Adamı koridora çağırır, kelepçeyi takarım. -> polis_ev_kelepce ; saygi+2
? Tutanağı yazar, adamı uyarır, inerim. -> polis_ev_uyari ; saygi+1 vicdan-1

# polis_ev_kiz
"İsterim," dedi hemen. Cevabı aylardır hazırmış gibi. Annesi o zaman başını kaldırdı ve montunu aldı.
Üç hafta sonra karakola bir resim geldi. Mavi bir polis arabası, yanında çok uzun boylu biri. Arabadan da uzun. Dolabının içine astın.
-> polis_ortiz

# polis_ev_kelepce
Adam bütün apartmana senin adını sordu, söyledin. Harf harf.
Sabaha serbest kaldı. Ama altı saat yetmişti. Karısı kızını alıp ilk otobüse binmişti. Kimse sana teşekkür etmedi. Ama sen biliyordun.
-> polis_ortiz

# polis_ev_uyari
İki gece sonra aynı adres yine aradı. Bu kez ambulans da vardı. Kadın yaşadı.
O gece merdivenden inerken geri dönebilirdin. Bunu uzun süre unutamadın.
-> polis_ortiz

# polis_ortiz
@bg akademi
Ortiz seni vardiya çıkışında buldu. Elinde iki kahve vardı. Birini senin yanına koydu.
ortiz: Bir yıl bitmeden ya bırakırlar ya alışırlar. Sen hangisisin?
[neden=baba] ben: Babam için girmiştim. Ona yaklaşırım sandım. Yaklaşmadım.
[neden=soz] ben: Anneme dikkatli olacağıma söz vermiştim. Şimdi en çok buna alışmamaya dikkat ediyorum.
[neden=kendi] ben: Bu benim kararımdı. Bozulursa da benim kararımla bozulsun.
ortiz: Kurulda sana sonuna kadar hayır diyen biri vardı. Neden dediğini hiç söylemedi. O günden beri aklımda.
ortiz: Arşivin gece nöbeti hep boştur. Kimse istemez. Sen iste. Belki senin soyadının da orada bir dosyası vardır.
-> polis_kamyon

# polis_kamyon
@bg yol_gece
@kisi yok
Şubatta, şehir çıkışında farı yanmayan bir kamyonu durdurdun. Hava buz gibiydi. Şoför terliyordu.
Kâğıtları temizdi. Fazla temiz. Kasada yeşil variller diziliydi. Üstlerindeki yazıyı biri boyayla kapatmıştı.
ben: Yük nereye?
[!cins=k] "Sandy," dedi şoför. "Haritada aramayın memur bey, küçük yer."
[cins=k] "Sandy," dedi şoför. "Haritada aramayın memur hanım, küçük yer."
@kisi yok
O adı biliyordun. Annen uykusunda söylerdi.
@kisi yok
Telsizin açıldı. Amirin sesiydi: "O kamyonu bırak. Yukarıdan aradılar." Kamyonu durdurduğunu henüz kimseye söylememiştin.
? Bir varilin kapağını açarım. -> polis_kamyon_ac ; kamyon=acti saygi+2 vicdan+1
? Bırakırım ama plakayı avucuma yazarım. -> polis_kamyon_plaka ; kamyon=plaka saygi+1
? Bırakırım. Başım yeterince belada. -> polis_kamyon_birak ; kamyon=birakti

# polis_kamyon_ac
Koku gözlerini yaktı. İlaç gibiydi, ama yanmış ilaç. Elini geri çektin. İki parmağın üç gün uyuştu.
"Görmediniz," dedi şoför. Sesi titriyordu. "Ne olur görmediniz. İki çocuğum var."
Kapağı kapattın. Kamyon gitti. Koku eldiveninden hiç çıkmadı.
-> polis_arsiv

# polis_kamyon_plaka
@oyun plaka | Plakayı ezberle | Kamyon birazdan gidecek. Plakaya bak, kaybolunca harf harf yaz. | | kamyon=plakayari | kazan
[kamyon=plakayari] Sabah plakayı sisteme girdin. Son iki hanesini karıştırmıştın. Ekrana yaşlı bir kadının çiçekçi minibüsü çıktı.
[kamyon=plakayari] Avucundaki yazı terden silinmişti. Yalnız şehrin adı kalmıştı aklında. Sandy.
[kamyon=plakayari] -> polis_arsiv
Sabah plakayı sisteme girdin. Kayıt yoktu. Bir kez daha girdin. O kamyon hiç var olmamıştı.
Avucundaki yazı iki günde silindi. Sen o sırada ezberlemiştin.
-> polis_arsiv

# polis_kamyon_birak
Kırmızı lambalar karanlıkta küçüldü, söndü. Doğru olanı yapmıştın, emir buydu.
O gece uyuyamadın. Seni uyutmayan kamyon değildi, o addı. Sandy.
-> polis_arsiv

# polis_arsiv
@bg arsiv
@kisi yok
Nisanda arşivin gece nöbetini istedin. Kimse sebebini sormadı.
Gece 03.00'te ekrana kendi soyadını yazdın. Tuşa basmak dört dakikanı aldı.
"CARTER, ETHAN. İş kazası. Yer: Sandy. Rapor: 2 sayfa." Altında kırmızı bir satır vardı: "Belge bulunamadı."
Sandy. Annenin uykusu. O kamyon. Şimdi de babanın adı. Aynı kelime üç kere karşına çıkmıştı.
? Ekranın çıktısını alır, ceketime saklarım. -> polis_amir ; kayitcikti iz:sir
? Sandy şerif ofisine resmî yazı yazarım. -> polis_amir ; resmiyazi saygi+1
? Saate bakmadan Ryan'la Samuel'i ararım. -> polis_arsiv_dost ; dost+1 ryan.a+1 samuel.a+1

# polis_arsiv_dost
ryan: Saat 03.00. Kim öldü?
ben: Kimse. Babamın dosyasını buldum. İçindeki rapor kayıp.
Ryan hiçbir şey söylemedi. Onun için uzun bir sessizlikti.
samuel: Ekranda ne yazıyorsa oku. Kâğıda geçiriyorum. İki kopya. Bir daha kaybolmaz.
-> polis_amir

# polis_amir
[sehir=la] @bg amir_oda
[sehir=mt] @bg amir_montana
@kisi amir
İki gün sonra amir seni çağırdı. Kapıyı kendi eliyle kapattı.
amir: Arşivde ne arıyordun?
ben: Soyadımı.
[kayitcikti] amir: Yazıcı her çıktıyı kaydeder. Saat 03.04, bir sayfa. Ceketinde duruyor, değil mi?
[resmiyazi] amir: Yazdığın yazı bende. Sandy'ye hiç gitmemiş. Biri daha binadan çıkmadan durdurmuş.
[kamyon=acti] amir: O kamyonu da açmışsın. Sana bırak denmişti.
amir: Akademi kurulundan biri aradı. Adını söylemedi. Ben de sormadım. Sormamam gerektiğini anlayacak yaştayım.
[rozet=kotu] amir: Marsh'ın listesinde adın var. Sen bu dosyayı kurcalarsan o liste de konuşur.
[rozet=iyi] amir: Sen iyi polissin. O yüzden açık söylüyorum: Bu kapıyı zorlama.
amir: Pazartesiden itibaren masa başındasın. Evrak. O dosyayı da unutuyorsun.
? Rozetimi masasına koyarım. "O dosya benim babam." -> polis_veda ; veda=istifa saygi+2
? "O zaman tayinimi Sandy'ye isterim." -> polis_veda ; veda=tayin vicdan+1 saygi+1
? Susarım. Pazartesi masaya otururum. -> polis_masa ; veda=masa saygi-1

# polis_masa
Üç ay evrak dizdin. Her öğlen aynı ekranı açıp aynı satıra baktın: "Belge bulunamadı."
Bir öğlen ekran değişti: "Kayıt bulunamadı." Biri babanın adını tamamen silmişti. Sanki hiç yaşamamıştı.
O gün yemeğe çıkmadın. Rozetini çıkardın, amirin odasına yürüdün.
-> polis_veda

# polis_veda
[veda=istifa] amir: Nereye gideceksin?
[veda=istifa] ben: Önce eve. Sonra o dosyanın eksik olduğu yere.
[veda=tayin] amir(saskin): Sandy mi? Yirmi yılda oradan kaçmak isteyen çok gördüm. Oraya gitmek isteyen ilk sensin.
[veda=tayin] ben: Boş kadroları var mı?
[veda=tayin] amir: Bir tane. On yıldır kimse istemedi. Kadro yazın sonunda açılır. O zamana kadar rozetsizsin, maaşsızsın.
[veda=tayin] Kâğıdı imzaladı. Mührü basarken bir an durdu. "Telefon gelmeden git," dedi. "Ben bu imzayı görmemiş olurum."
[veda=masa] amir: Geç kaldın. Ben senin yaşında olsam ilk gün giderdim.
Rozeti masaya bıraktın. Bir yıl önce onu takarken annenin yüzünü hatırladın.
@set memur=yok
@bg akademi
Ortiz merdivende bekliyordu. Haberi senden önce almıştı.
[veda=tayin] ortiz(mutlu): Sandy ha? Demek dosyanın peşinden gidiyorsun. İyi. Kaçmak başka, kovalamak başka.
ortiz: Rozet dediğin bir teneke parçası. Soru sorma huyun ise senin. Onu kimse elinden alamaz.
-> adalet_son

# adalet
[sehir=la] @bg la
[sehir=mt] @bg kampus
Son akşam üçünüz çatıya çıktınız.
[s_gece_yuk] Bu kez sen çağırmıştın. Dizlerin titriyordu, yine de çıktın. İkisi de iki yanında durdu.
Kimse oyun önermedi.
Diploman valizin dibindeydi. Annenin istediği gibi bir hukuk büroları listesi yapacaktın. Kâğıt hâlâ boştu.
samuel: Avukatlık yapmayacaksın.
ben: Birine "kanun seni korur" demem gerekecek. Şu an buna kendim inanmıyorum.
samuel: Peki şimdi neye inanıyorsun?
? "Kurallar, onları yazanlara çalışıyor." -> adalet2 ; adalet=kirik saygi+1 samuel.q+1
? "Kural sağlam. Tutan eller kirli." -> adalet2 ; adalet=umut vicdan+1 samuel.s+2
? "Size. Şimdilik sadece size." -> adalet2 ; adalet=dost dost+1 ryan.g+1 samuel.g+1

# adalet2
[adalet=kirik] samuel: Öfken haklı. Ama öfkeyle uzun yaşanmaz. Bir gün onu bırakman gerekecek.
[adalet=umut] samuel(mutlu): O zaman bir gün temiz bir el gerekecek. Seninkini sakla.
[adalet=dost] ryan(uzgun): Hukuki dayanağı zayıf ama kabul ediyorum.
ryan: Tamam. Kural şu: Pazarları aranır. Arayan ödemez, açmayan pizza ısmarlar.
[!mavi=birlikte] Ertesi sabah üç ayrı otobüse bindiniz.
[mavi=birlikte] Ertesi sabah ikisini otogara bıraktın.
Ryan camdan dudaklarını oynatarak bir şey söyledi. Anlamadın. Akşam mesaj attı.
@tel ryan | 21.15
ryan: Şimdiden özledim. Kimseye söyleme.
? "Ben de özledim. Söylemem." -> t_ryan ; ryan.a+1 tepki=tr1
? "Ekran görüntüsünü aldım bile." -> t_ryan ; ryan.a+1 dost+1 tepki=tr2
? Okurum, cevap yazmam. -> t_ryan ; ryan.a-1 tepki=tr3

# amila_veda
@bg ev_mavi
Geriye bir tek mavi duvarlı ev kalmıştı. Amila'nın galeride iki yıllık sözleşmesi vardı. Senin ise burada kalmak için bir sebebin yoktu.
amila: Gideceksin. Daha burada oturuyorsun ama aklın çoktan gitmiş.
? "Uzaktan da sürdürürüz. Ben sana her gece yazarım." -> donus ; mavi=uzak amilakapi amila.r+1 iz:soz tepki=ve1
? "Güzelken bitirelim. Seni kırmadan." -> donus ; mavi=dost amilakapi amila.g+2 amila.r-2 vicdan+1 tepki=ve2
? "Benimle gel." -> amila_gel

# amila_gel
amila(uzgun): Gelirim. Gelirsem de bir gün sana "senin için bıraktım" derim. O cümleyi kurmak istemiyorum.
amila: İki yıl. Sözleşmem bitsin. Sonra beni orada bir duvar beklesin. Boş, büyük, çirkin bir duvar.
@set mavi=uzak amilakapi
-> donus

# ara_amila
amila(mutlu): Sesin tozlu geliyor. Orada her şey tozlu mu?
ben: Klima bile öksürüyor.
amila: Duvar buldun mu bana?
Pencereden baktın. Karşıda, su deposunun yanında, boş ve çirkin bir duvar vardı.
ben: Buldum sanırım.
@mesaj clara | 22.40 | vardin | Vardın mı yavrum? Sadece "evet" yaz, yeter.
-> sabah

# yabanci
@bg kasaba_gece
O cuma Sandy'den geçen otobüs bozuldu. On iki yolcu geceyi motelde geçirecekti. Akşam motelin elektrikleri gitti ve sigortadan anlayan biri lazım oldu. Sana baban öğretmişti.
[!ask=yok] {sev} o hafta sonu kasabada değildi. Ev sessizdi. Çıkarken kimseye haber vermen gerekmedi.
[ask=yok] Evde seni bekleyen kimse yoktu.
Işıklar yandığında motelin önünde iki yolcu kalmıştı. Bir kadın, sönük tabelanın fotoğrafını çekiyordu. Bir adam kaldırıma oturmuş, gitarını akort ediyordu.
nora: Nora. Bir dergi için unutulmuş kasabaları çekiyorum. Sen ya elektrikçisin ya da çok iyi bir hırsız.
luca: Luca. Yarın akşam üç yüz kilometre ötede sahnem var. Bu gece burada, tek dinleyicim de sensin.
? Nora'nın yanına giderim. "Hangi kasaba unutulmuş?" -> yabanci_nora ; yabanci=nora ; !cins=k
? Luca'nın yanına otururum. "Çal bakalım." -> yabanci_luca ; yabanci=luca ; cins=k
? İşim bitti. Alet çantamı alır, eve dönerim. -> yabanci_yok ; vicdan+1

# yabanci_yok
Arkandan bir gitar sesi geldi, sonra bir kahkaha. Dönüp bakmadın.
[!ask=yok] Ertesi gün {sev} döndüğünde evi süpürülmüş buldu. "Ne oldu sana?" dedi. "Özledim," dedin. Doğruydu.
[ask=yok] Sabah otobüs gitmişti. Kaldırımda kimse kalmamıştı. İkisini de bir daha görmeyecektin.
-> t_numara

# yabanci_nora
@kisi nora
nora(mutlu): Hepsi. İnsanlar gidince kasabalar değil, kalanlar unutuluyor. Dur, kıpırdama. Işık tam yüzünde.
Deklanşöre bastı. Sonra makineyi indirdi ama bakışını indirmedi.
nora: On yıldır yollardayım. Hiçbir yerde iki gece kalmam. Bunu baştan söylerim ki kimse sabah kahvaltı hazırlamasın.
Bir şişe şarabı paylaştınız, bardak yoktu. Şişe ağzından ağzına giderken parmakları elinde kaldı.
nora: Altı numaradayım. Kapının kilidi bozuk. Yani karar tamamen sende.
? Peşinden giderim. -> yabanci_gece ; yabancigece vicdan-1
? "Güzel bir fotoğraf olarak kalayım." -> yabanci_veda ; vicdan+1 saygi+1

# yabanci_luca
@kisi luca
luca(mutlu): İstek parça alıyorum. Ama yalnız hüzünlü biliyorum, baştan söyleyeyim.
Kısık sesle çaldı. Sözleri yoktu. Bitirdiğinde ikiniz de alkışlamadınız.
luca: Bu bitmemiş bir şarkı. Her kasabada bir satır ekliyorum. Sandy'nin satırı henüz yok.
Dizi dizine değiyordu. Uzaklaşmadı, sen de uzaklaşmadın.
luca: Yarın bu saatte başka bir yerdeyim. Söz veremem, numara da vermem. Ama altı numaralı odada bir yatak, bir de ben varım.
? Peşinden giderim. -> yabanci_gece ; yabancigece vicdan-1
? "Şarkıyı bitir. Ben eve gidiyorum." -> yabanci_veda ; vicdan+1 saygi+1

# yabanci_veda
[yabanci=nora] nora(mutlu): Yazık. Ama iyi fotoğraflar da öyle olur, bir şeyi eksik bırakır.
[yabanci=luca] luca(mutlu): İşte Sandy'nin satırı. "Eve gidiyorum." Fena değil.
Sabah otobüs 09.00'da kalktı. Kaldırımdan geçerken camdan biri el salladı.
-> t_numara

# yabanci_gece
[kapali] -> yabanci_sabah
@bg sahne_ask_motel
@muzik ask
Altı numaranın kapısı arkanızdan kapandı. Işığı yakan olmadı.
Seni kapıya yasladı ve bir yabancı gibi değil, uzun zamandır bekleyen biri gibi öptü. Gömleğin yere düştü. Onunki de.
[yabanci=nora] nora: Konuşma. Yarın hatırlayacağım tek şey ellerin olsun.
[yabanci=luca] luca: Yavaş. Bütün gece var. Sadece bu gece var, ama bütün gece.
@kisi yok
Tenin tenine değdiğinde ikiniz de bir an durdunuz. Karanlıkta yalnız nefes sesi vardı.
? Dizlerimin üstüne çökerim. -> yabanci_diz ; saygi+1
? Yatağa iterim, üstüne çıkarım. -> yabanci_ust ; saygi+1
? "Sen söyle. Nasıl seversin?" -> yabanci_sor ; vicdan+1

# yabanci_diz
@kisi yok
Kapıya yaslandı, eli saçına gitti. Acele etmedin. Nefesi önce uzadı, sonra kısaldı, sonra bir küfre dönüştü.
[yabanci=nora] nora: Siktir. Bu kasabayı kimse unutmamalı.
[yabanci=luca] luca: Siktir. Şarkı falan yazamam ben artık.
Yatağa ancak yarım saat sonra vardınız.
-> yabanci_iki

# yabanci_ust
@kisi yok
Yatak duvara vurdu, yan odadaki yolcu duvara vurdu. İkiniz de güldünüz ve durmadınız.
[yabanci=nora] nora(mutlu): Vursun. Yarın ikimizi de bir daha görmeyecek.
[yabanci=luca] luca(mutlu): Ritmi kötü. Boş ver onu, sen devam et.
Terden kayan ellerle, gülerek ve inleyerek seviştiniz. Bitti sandığınızda bitmemişti.
-> yabanci_iki

# yabanci_sor
@kisi yok
Söyledi. Hiç çekinmeden, kulağına, tek tek. Sonra sıra sana geldi. İlk kez birine ne istediğini bu kadar açık söyledin.
[yabanci=nora] nora: Güzel. Yabancıların en iyi yanı bu. Utanmak için sebep yok.
[yabanci=luca] luca: Bak, insanlar yıllarca evli kalıp bunu konuşmuyor.
Sevişirken de konuştunuz. "Orada." "Daha yavaş." "Dur, hayır, durma."
-> yabanci_iki

# yabanci_sabah
[tepki=yu1] Adını kulağına söyledi. Bir kere, sonra bir kere daha. Sesi ikisinde de yarıda kesildi.
[tepki=yu2] Konuşmadınız. Yalnız nefesiniz vardı, sonra o da yavaşladı.
[tepki=yi3] Güldü, yastığı düzeltti ve sırtını sana döndü. Beş dakika sonra ikiniz de uyuyordunuz.
@bg motel
[!kapali !tepki=yi3] Şafak sökerken terli, yorgun, birbirinize dolanmış yatıyordunuz.
[kapali] Kapı arkanızdan kapandı. Sabaha kadar açılmadı. Klima bir üfledi, bir inledi.
[yabanci=nora] Uyandığında yatak boştu. Yastıkta bir polaroid vardı: pencerenin önünde senin sırtın, {sac} saçların, sabah ışığı. Arkasında tek satır: "Kahvaltı hazırlamadım. N."
[yabanci=luca] Uyandığında yatak boştu. Yastıkta bir pena, altında motelin not kâğıdı vardı: "Sandy'nin satırını buldum. Dinlersen kendini tanırsın. L."
[ask=yok] Bunu cebine koydun. Pişman değildin. Mutlu da sayılmazdın. Ama uzun zamandır ilk kez üşümemiştin.
[ask=yok] -> t_numara
{sev} yarın dönecekti. Gözlerine nasıl bakacağını düşündün.
? {sev} dönünce kapıda söylerim. "Bir hata yaptım." -> yabanci_soyle ; yabancisoyledi vicdan+2 sev.g-2 sev.r-3 sev.s+2
? Hatırayı yakarım. Kimse bilmeyecek. -> yabanci_sakla ; vicdan-1 iz:sir

# yabanci_soyle
@bg ev
sev(saskin): Kimdi?
ben: Tanımazsın. Otobüsle geldi, otobüsle gitti.
sev(uzgun): Bunu beni rahatlatmak için mi söylüyorsun?
{sev} montunu çıkarmadan mutfağa oturdu. İki saat konuştunuz. Bağırdığı da oldu, sustuğu da.
sev: Kalacağım. Affettiğim için değil. Kapıda söylediğin için. Bir gün daha bekleseydin gitmiştim.
@olay iz:ihanet | Moteldeki geceyi kendin anlattın.
O ay kanepede uyudun. Ayın sonunda yatakta senin tarafına bir yastık koymuştu.
-> t_numara

# yabanci_sakla
@bg ev
Lavaboda yaktın. Külünü suyla akıttın. {sev} geldiğinde evde hafif bir yanık kokusu vardı.
sev: Yemek mi yaktın yine?
ben: Evet.
Tek kelimeydi. Söylemesi çok kolay oldu. Seni en çok bu korkuttu.
@olay iz:yalan | Moteldeki geceyi sakladın.
-> t_numara

# mavi_duvar
[!s_yabanci !ikili] -> yabanci
[ask=amila] -> lydia
[!amilakapi] -> duvar_iz
[mesaj=engel] -> duvar_iz
@set duvarda
@ch Ara Bölüm | Mavi Duvar
@bg duvar
Belediye depo duvarına resim yaptırmaya karar verdi. Parayı Kane veriyordu. Bir sabah iskelede tulumlu birini gördün. Saçları maviydi.
[amilageldi] Panayır gecesinden beri görüşmemiştiniz.
[mavi=uzak] amila: Bana bir duvar bul demiştim. Bulmuşsun. Haber vermedin, ben de iş ilanından öğrendim.
[mavi=dost] amila(mutlu): Boş, büyük, çirkin bir duvar. Nasıl hayır derdim? Biraz da senin yüzünden başvurdum.
[mavi=ayrildi] amila: Buraya senin için gelmedim. Yani, çoğunlukla. İyi para veriyorlar.
[mavi=aldatti] amila(uzgun): Kaçmayacaksan aşağı ineyim. Kaçacaksan arkamı döneyim, sen git. Bunu hak ediyorsun.
[!amiladost] İlk aşkındı. Aradan zaman geçmişti ama onu görünce kalbin hızlandı.
[amiladost] Eski bir dosttu. Bir akşam daha fazlası olabilirdi, sen istememiştin. Şimdi onu görünce o akşamı hatırladın.
[!ask=yok] Aklına önce {sev} geldi, sonra Los Angeles'taki günler. İkisini aynı anda düşünmek seni rahatsız etti.
? "Seni görmek güzel. Ama artık bir hayatım var." -> mavi_sinir ; vicdan+1 guven+1 amila.s+2 amila.r-1
? "Bir kahve. Sadece kahve." -> mavi_kahve ; amila.a+2 amila.r+1
? Görmemiş gibi yürür giderim. -> mavi_kac ; amila.a-2 amila.q+1

# mavi_sinir
amila: Güzel cümle. Provasını yapmış gibisin.
ben: Üç saniye önce.
amila(mutlu): İyi. O zaman ben duvarımı boyarım, sen hayatını yaşarsın. Arada selam veririz. Medeni insanlar gibi.
Selam verdiniz. Her sabah. Bazı sabahlar o selam gereğinden bir saniye uzun sürdü.
-> mavi_harf

# mavi_kac
Üç gün başka sokaktan yürüdün. Dördüncü gün Tommy önünü kesti.
[!ilk=logan] tommy: Duvarı boyayan kadın seni sordu. "İyi mi?" dedi. İyi misin?
[ilk=logan] tommy: Duvarı boyayan adam seni sordu. "İyi mi?" dedi. İyi misin?
-> mavi_harf

# mavi_kahve
@bg duvar_gece
@muzik ask
Kahve iki saat sürdü. Sonra iskelenin üçüncü basamağına oturdunuz. Yükseklikten korktuğunu hâlâ hatırlıyordu.
[!amiladost] amila: Bir şey söyleyeceğim, cevap verme. İlk sevdiğin insan bir ev gibi oluyor. Taşınıyorsun ama anahtarı hâlâ cebinde.
[!amiladost] ben: Kilidi değiştirmek lazım.
[!amiladost] amila(uzgun): Değiştirdin mi?
[amiladost] amila: Ben sana âşıktım, biliyorsun. "Arkadaş kalalım" dedin, ben de kaldım.
[amiladost] ben: Biliyorum.
[amiladost] amila(uzgun): Hiç pişman oldun mu?
Eli elinin yanındaydı. Arada bir fırça kalınlığında boşluk vardı.
? O boşluğu kapatırım. Onu öperim. -> mavi_opucuk ; amilaopus amilayakin amila.r+4
? "Değiştirdim." Ayağa kalkarım. -> mavi_ev ; vicdan+1 guven+1 amila.s+2 amila.r-2 tepki=mk1 ; !amiladost
? "Olmadım. İyi ki dostumsun." -> mavi_ev ; vicdan+1 guven+1 amila.s+2 amila.a+2 amila.r-2 tepki=mk2 ; amiladost
? "Bilmiyorum. Kafam karışık." -> mavi_ev ; amilakafa amilayakin amila.g+1 amila.r+1 tepki=mk3

# mavi_opucuk
Boya ve kahve kokuyordu, eskisi gibi. Bir an nerede olduğunu unuttun.
[ask=yok] amila(uzgun): Bu bir hataysa şimdi söyle. Yarın söyleme.
[ask=yok] -> mavi_karar
[ask=amila] -> mavi_harf
@olay iz:ihanet | Amila'yı öptün. Evde seni bekleyen biri vardı.
Önce sen geri çekildin. Geç çekildin. İkiniz de bunun farkındaydınız.
amila(uzgun): Evde biri var, değil mi? Yüzünden belli.
-> mavi_ev

# mavi_karar
Cevap bekliyordu. Fırçayı elinden bırakmıştı.
? "Hata değil. Sevgilim ol, baştan başlayalım." -> mavi_evet ; amila.r+2 ; !amiladost
? "Hata değil. Sevgilim ol." -> mavi_evet ; amila.r+2 ; amiladost
? "Hata değildi. Ama yeniden sevgili olamam." -> mavi_hayir ; amila.r-3 amila.s+2 ; !amiladost
? "Hata değildi. Ama dost kalalım." -> mavi_hayir ; amila.r-3 amila.s+2 ; amiladost

# mavi_evet
[amiladost] amila(mutlu): Olurum. Yıllardır bu cümleyi bekliyordum.
[!amiladost] amila(mutlu): Baştan. Ama bu kez içine kapanırsan kapını çalarım, haberin olsun.
Amila o hafta eşyalarını motelden senin evine taşıdı. İlk iş bir duvarı maviye boyadı. Sana sormadı.
@set ask=amila eski=amila guven+3 amilakapi
-> mavi_harf

# mavi_hayir
@set amilayakin=0
amila(uzgun): Tamam. Doğruyu söylediğin için kızamıyorum. Keşke kızabilsem.
İskeleden önce o indi. Boya kutusunu sen taşıdın. Arabaya kadar başka bir şey konuşmadınız.
-> mavi_harf

# mavi_ev
[tepki=mk1] amila(uzgun): Tamam. Ben de eski anahtarı atayım artık. Cebimde ağırlık yapıyordu.
[tepki=mk2] amila: Cevabı biliyordum. Yine de bir kere sormam lazımdı. Kahve için sağ ol.
[tepki=mk3] amila(uzgun): Benimki de karışık. O yüzden bu gece ikimiz de kalkalım.
[tepki=mk1|mk2|mk3] Kupaları iskelede bıraktınız. Ayrı sokaklardan yürüdünüz.
[ask=yok] -> mavi_harf
@bg ev_gece
Eve girdiğinde {sev} elindeki mavi boyaya baktı. Sonra yüzüne.
[amiladost sac=mavi] sev: Kasabada herkes konuşuyor. Eski bir arkadaşın gelmiş. Saçı seninkiyle aynı maviymiş. Bana hiç anlatmadın.
[amiladost !sac=mavi] sev: Kasabada herkes konuşuyor. Eski bir arkadaşın gelmiş. Mavi saçlı. Bana hiç anlatmadın.
[!amiladost sac=mavi] sev: Kasabada herkes konuşuyor. İlk aşkın gelmiş. Saçı da seninkiyle aynı maviymiş. Ben bunu senden duymak isterdim.
[!amiladost !sac=mavi] sev: Kasabada herkes konuşuyor. İlk aşkın gelmiş, mavi saçlı olan. Ben bunu senden duymak isterdim.
? Her şeyi olduğu gibi anlatırım. -> mavi_harf ; vicdan+1 guven+1 sev.r+1 mavisoyledi
? "Eski bir arkadaş. Kahve içtik." -> mavi_harf ; sev.q+1 mavisakladi iz:yalan tepki=me2
? "Kıskanıyor musun?" Şakaya vururum. -> mavi_harf ; guven-1 sev.a-1 sev.q+2 mavisakladi tepki=me3

# duvar_iz
@bg duvar
@kisi yok
Belediye eski depo duvarını boyatmaya karar verdi. İki işçi eski boyayı kazırken durdu ve seni çağırdı.
Duvara çiviyle bir şey kazınmıştı: "E.C." Yanında 2013 yazıyordu. Altında yukarıyı gösteren bir ok vardı.
Babanın harfleriydi. Okun gösterdiği yerde yalnızca gökyüzü ve su kulesi vardı.
@set ipucu ip_ok
-> lydia

# mavi_harf
[tepki=me2] sev: Kahve. Peki.
[tepki=me2] Boyalı eline bir daha baktı ama başka bir şey sormadı. Sana inanmayı seçmişti.
[tepki=me3] sev: Sana bir şey sordum, sen bana şaka yaptın. Bunu da bir cevap sayıyorum.
[mavisoyledi amilaopus] sev(uzgun): Öptün. Ve gelip söyledin. İkisini aynı cümleye nasıl koyacağımı bilmiyorum. Bana biraz zaman ver.
[mavisoyledi amilaopus] @olay sev.g-3 sev.r-2 | Amila'yı öptüğünü senden duydu.
[mavisoyledi amilakafa !amilaopus] sev: Kafan karışıkmış. Benim de karışıktı, seni tanımadan önce. Düşün. Ama yanımda düşün.
[mavisoyledi !amilakafa !amilaopus] sev(mutlu): Tamam. Yarın ona kurabiye götürelim. Tanışmak istiyorum. Merak ettim, ne var yani.
@bg duvar
[!amilayakin !ask=amila] Bir hafta sonra duvar bitti. Amila giderken sana uğradı, elinde küçük bir kâğıt vardı.
[!amilayakin !ask=amila] amila: Ben gidiyorum, iyi ol. Ama önce buna bak. Eski boyayı kazırken buldum, kaybolmasın diye çizdim.
[amilayakin !ask=amila] Bir hafta sonra Amila seni duvarın dibine çağırdı. Eski boyayı kazırken bir şey bulmuştu.
[ask=amila] Bir hafta sonra Amila seni duvarın dibine çağırdı. Eski boyayı kazırken bir şey bulmuştu.
amila: Bak. Birisi çiviyle kazımış. "E.C." Yanında bir tarih, 2013. Ve bir ok. Yukarıyı gösteriyor.
Babanın harfleriydi. Duvara gidip parmağını üzerinde gezdirdin. Okun gösterdiği yerde yalnızca gökyüzü ve su kulesi vardı.
@set ipucu ip_ok
-> t_mavi

# hesap_mavi
Masada bir gömlek vardı. Yakasında mavi bir parmak izi.
[seattle=kal] sev: Ona "gitme" demişsin. Yağmurda. Pencere açıktı.
sev: Üç kere yıkadım. Çıkmıyor. Üç kere yıkadım, çünkü çıkarsa sormayacaktım.
[amilamesaj] sev: Gece yarısı sana yazdığını da gördüm. Telefon açıktı.
ben: Onu öptüm. Bir kere.
sev(uzgun): Bir kere öptün. Üç hafta sakladın. Hangisine ağlayacağımı şaşırdım.
@olay sev.g-3 sev.r-2 | Amila'yı öptüğünü yakandaki boyadan anladı.
sev: Bana doğru cevabı verme. Gerçek cevabı ver. O mu, ben mi?
? "Sen. Onunla konuşup bunu bitireceğim." -> mavi_sen ; vicdan+1 guven+3 sev.q-2 amila.r-5
? "O. Hiç bitmemiş. Özür dilerim." -> mavi_o ; vicdan+1 ; !bebek
? "Bilmiyorum." -> mavi_yok ; saygi-1

# mavi_sen
@set amilayakin=0
@bg duvar
Amila son fırçayı yıkıyordu. Yüzünü görünce anladı.
amila(uzgun): Söyleme. Ben söyleyeyim. "Seni sevdim, doğruydu, bitti."
ben: Doğruydu.
amila(mutlu): O bana yeter. Duvara bak, giderken bir şey ekledim.
Duvarın köşesinde bir çit, çitin yanında iki kişi vardı. {Sac} saçlı olan sendin. Yanındaki Amila değildi.
-> ozur

# mavi_o
{sev} uzun süre hiçbir şey söylemedi. Sonra gömleği katladı ve sana verdi.
sev(uzgun): Teşekkür ederim. Yalan söylemek daha kolaydı. Bugün ilk kez kolay olanı yapmadın.
[eski=june] @set biraktin=june
[eski=vera] @set biraktin=vera
[eski=daniel] @set biraktin=daniel
[eski=dana] @set biraktin=dana
@olay sev.g-4 sev.r-6 | Amila için onu bıraktın.
@set ask=amila eski=amila guven+3 amilakapi
@off
@bg motel
Amila'nın moteldeki kapısını çaldığında elinde o gömlek vardı.
[!amiladost] amila(uzgun): Emin misin? Ben kolay biri değilim. Geçmişimiz de kolay değil.
[amiladost] amila(uzgun): Emin misin? Bunu dostluğumuza rağmen mi yapıyoruz, onun yüzünden mi?
ben: Emin değilim. Buradayım.
-> ozur

# mavi_yok
sev: Bu da bir cevap. İkimiz için de.
@set ask=bitti terk umut
O gece {sev} gitti. Sabah duvarın önündeki iskele de sökülmüştü. Amila bir not bırakmıştı: "Karar veremeyen birini bir kere sevdim. İkincisine gücüm yok."
-> hesap_bos

# polis_sorgu
[tepki=dev_june1] june(mutlu): Tay için, tabii. Tay seni çok bekler.
[tepki=dev_june2] Elin yanağında bir an fazla kaldı. İkiniz de samanın çoktan düştüğünü biliyordunuz.
[tepki=dev_june3] june: Git tabii. Kasaba beklemez. Tay da beklemez, haberin olsun.
[tepki=dev_daniel1] Titreme yavaş yavaş durdu. Elini çekmedi. Dışarıda sabah olmaya başlamıştı.
[tepki=dev_daniel2] daniel(mutlu): O zaman geceleri kahveyi iki kişilik yaparım.
[tepki=dev_daniel3] daniel: Hayır. Ama yazdığın için sağ ol. Birinin ciddiye alması da ilaç sayılır.
[tepki=dev_dana1] dana: Lamba onarmak görev tanımımızda yok. Yarın merdiven getiririm.
[tepki=dev_dana2] Dana cevap vermedi. Motoru çalıştırdı, sonra bir daha kapattı. Yüzü kızarmıştı.
[tepki=dev_dana3] On dakikada uyudu, başı cama düştü. Uyandığında ceketin üstündeydi. "Bunu kimse bilmesin," dedi.
[tepki=dev_vera1] vera: Söz mü bu, devriye raporu mu? Neyse. Yarın 20.00'de kapatıyorum.
[tepki=dev_vera2] vera(mutlu): Dikkat et şerif yardımcısı. Bu bar tehlikeli insanlarla dolu.
[tepki=dev_vera3] Mady parayı aldı, bozukluğu tek tek avucuna saydı.
@bg sorgu
Kane'in ustabaşı Dobbs sorgu odasındaydı. Kamyonlardan biri gece tarlaya atık dökmüştü. Dobbs kollarını kavuşturmuş, tavana bakıyordu.
dana: Bu oyunun iki koltuğu var. Biri kahve getirir, biri sandalyeyi tekmeler. Sen hangisine oturuyorsun?
? Kahveyi ben getiririm. İyi polis. -> polis_sorgu_iyi ; sorgu=iyi vicdan+1 dana.a+1
? Sandalyeyi tekmelerim. Kötü polis. -> polis_sorgu_kotu ; sorgu=kotu saygi+2 dana.s+1

# polis_sorgu_iyi
İki şeker attın, sormadan. Dobbs'un elleri titriyordu.
ben: Kaç çocuk var?
dobbs(uzgun): Üç. Üçü de o tarladaki kuyudan içiyor.
Kırk dakika sonra plaka, saat ve isim önündeydi. Kimse sesini yükseltmemişti.
dana(mutlu): Ben tekmeye hazırlanmıştım. Ayağım boşta kaldı.
@olay dana.g+2 dana.s+1 | Dobbs'u sesini yükseltmeden konuşturdun.
@set delil
-> polis2

# polis_sorgu_kotu
Sandalye duvara çarptı. Dobbs irkildi. Sen irkilmedin, bu seni sonradan rahatsız etti.
ben(kizgin): Gece 03.00'te o tarlada kim vardı? İsim! Yoksa üç çocuğuna bunu sen anlatırsın!
dobbs(saskin): Miller! Şoförün adı Miller!
Fazla hızlı söyledi. İki gün sonra o ismin on yıl önce öldüğü ortaya çıktı.
dana: Korkan insan konuşur. Doğruyu değil, duymak istediğini söyler.
@olay dana.q+2 | Sorguda Dobbs'u korkuttun, yalan bir isim aldın.
Ama kasabada adın değişti. Sokakta sana yol veriyorlardı.
-> polis2

# polis_yol
@bg kasaba
O sonbahar Grant'in dizi tuttu, sokaklar sana kaldı. Rozetin ne anlama geleceğine artık sen karar veriyordun.
[sorgu=iyi] Dobbs her sabah masana bir kahve bırakıyordu. İki şekerli.
[sorgu=kotu] Dobbs seni görünce hâlâ karşı kaldırıma geçiyordu.
[rozet=kotu] Marsh'ın sesi hâlâ kulağındaydı: "Buna denge denir."
[rozet=iyi] Dolabına konan o balığı hatırladın. Kokusu üç ay çıkmamıştı. Yine olsa yine yazardın o tutanağı.
@bg bakkal
Bir gece bakkal Pete dükkânını soyan çocuğu gösterdi. Kanıt yoktu. Ama elinde bir zarf vardı.
pete: Zahmetiniz için. Küçük bir teşekkür.
? Zarfı geri iter, çocuğu evine kadar takip ederim. -> polis_iyi ; rozet=iyi vicdan+2 iz:yardim
? Zarfı alır, çocuğun cebine bir kanıt koyarım. -> polis_kotu ; rozet=kotu kirliel para+500 vicdan-3 iz:sir

# polis_iyi
@off
Çocuk on beş yaşındaydı. Çaldığı şey ekmek, süt ve bir paket mumdu. Elektrikleri kesikti.
Ertesi gün faturayı sen ödedin. Çocuk cumartesileri Pete'in dükkânında çalışmaya başladı. Pete ikisini de sana borçlu olduğunu söyledi, sen saymadın.
grant(mutlu): Bütçemi Kane kesti, benzinimiz yok, bir de sen fatura ödüyorsun. Batacağız. Güzel batacağız.
@olay grant.g+2 grant.a+1 | Kendi cebinden bir ailenin faturasını ödedin.
@set para-150
-> dana_gece

# polis_kotu
@off
Dosya on dakikada kapandı. Çocuk "Bu benim değil!" diye bağırdı. Haklıydı. Bunu bilen iki kişiydiniz.
Sonra başkaları da zarf uzattı. Berber, benzinci, motel. Adına "teşekkür" diyorlardı. Bir süre sonra teşekkür etmeyeni sen hatırlatır oldun.
grant: Suç yarıya indi. Herkes memnun olduğunu söylüyor. Söylerken de yere bakıyorlar. Neden?
ben: Alışırlar.
@olay grant.g-2 grant.q+4 | Kasabada herkes senden memnun ama kimse yüzüne bakmıyor.
@olay tommy.g-2 | Motelden de haftalık zarf aldın.
-> dana_gece

# dana_gece
@bg serif_gece
@muzik ask
O hafta kasabaya kum fırtınası indi. Yol kapandı, elektrik gitti. Ofiste Dana'yla ikiniz kalmıştınız, bir gaz lambası ve yarım şişe viskiyle.
Islak gömleğini sandalyeye asmıştı, üstünde ince bir atlet vardı. Omzunda eski bir kurşun izi gördün. Baktığını fark etti.
dana: Üç yıl önce. Kötü bir gece, kötü bir nişancı.
İzi parmağının ucuyla buldun. Elini çekmedi. Nefesi değişti.
dana(uzgun): Biz ortağız. Bunun kuralı var. Şerif duyarsa ikimizi ayrı devriyeye verir.
? "Bu gece rozetimi masaya koyuyorum." Onu öperim. -> dana_gece2 ; danagece flort=dana dana.r+4 dana.a+1 iz:sir
? "Sen söyle. Durmamı istiyorsan dururum." -> dana_gece_sor ; dana.g+2 dana.r+2 vicdan+1
? Elimi çeker, lambayı kısarım. "Biraz uyu." -> dana_gece_hayir ; dana.s+3 saygi+1

# dana_gece_sor
Lambanın ışığında yüzüne uzun uzun baktı. Sonra kapıyı içeriden kilitledi.
dana: Yıllardır kimseye "dur" demek zorunda kalmadım, çünkü kimseyi bu kadar yaklaştırmadım. Durma.
@set danagece flort=dana
-> dana_gece2

# dana_gece2
[kapali] -> dana_sabah
@bg sahne_ask_serif
@muzik ask
Seni yakandan tutup kendine çekti. Öpüşü sert başladı, sonra yavaşladı, sanki acele etmesine gerek olmadığını yeni hatırlamıştı.
Masanın üstündeki dosyalar yere indi. Kemerinin tokası tahtaya vurdu. Sırtı masaya değdiğinde seni bacaklarıyla kendine kilitledi, adını kulağına ilk kez soyadın olmadan söyledi.
dana: Gündüz kuralları şerif koyar. Bu gece ben koyuyorum. Bir şey isteyecek misin?
? "Emret, ne istersen." -> dana_emir ; dana.r+2
? Kelepçeyi masadan alırım. "Kurallar değişti." -> dana_kelepce ; dana.r+3 saygi+1
? "Yara izini öpebilir miyim?" -> dana_iz ; dana.r+2 dana.g+2

# dana_emir
@kisi yok
dana: Gömlek. Pantolon. Yavaş. Acele eden baştan başlar.
Seni sandalyeye oturttu, üstüne bindi ve temponun ne olacağına kendisi karar verdi. İki kez durdurdu, iki kez yalvarttı. Üçüncüde o da duramadı.
-> dana_iki

# dana_kelepce
@kisi yok
Bir an tek kaşı kalktı. Sonra bileklerini kendi uzattı.
dana(mutlu): Anahtarı kaybedersen seni vururum.
Metal masanın demirine çarptı. Kendini hep tutan kadın o gece bir kez bıraktı. Adını bağırdı, ardından okkalı bir küfür.
-> dana_iki

# dana_iz
@kisi yok
Dudaklarını o eski yaraya koydun. Bütün vücudu gerildi, sonra ağır ağır çözüldü. Kimse orayı öpmemişti.
dana: Siktir. Bunu yapma. Bunu yaparsan seni severim.
Yaptın. Masada değil, yerde, battaniyenin üstünde seviştiniz. Yüzünü ellerinin arasında tuttu, bir kez bile gözlerini kaçırmadı.
-> dana_iki

# dana_sabah
@bg serif_gece
@muzik ask
@kisi yok
[tepki=di1] Kaldı. Bir süre sonra başını omzuna koydu. Bunu yaptığını fark edince de çekmedi.
[tepki=du1] dana(mutlu): Aferin ortak. Bunu rapora yazamıyoruz, yazık.
[tepki=du2] Gözlerini kapattı. Alnı kırışık değildi, ilk kez.
[tepki=di3] dana: Hayır. Sabah soğuk davranırsam da hayır. Onu şimdiden söyleyeyim.
Fırtına camları dövüyordu. Bir süre sonra ikiniz de duymaz oldunuz. Lamba kendi kendine söndü.
Sabah güneş panjurlardan çizgi çizgi vurduğunda Dana gömleğini ilikliyordu. Yıldızını taktı. Bir gece önceki kadın o düğmelerin arkasında kaldı.
dana: Devriyemiz 08.00'de. Grant bir şey anlamasın.
ben: Anlamaz.
dana(mutlu): Sırıtma. Yüzünden okunuyor.
-> t_polis

# dana_gece_hayir
dana(uzgun): Doğru olanı yaptın. Şu an sinirimi bozuyor ama doğru olanı yaptın.
Fırtına sabaha karşı dindi. Ceketini üstüne örttüğünü uyanınca fark etti, bir şey söylemedi. Ceketi katlayıp geri verdi.
-> t_polis

# polis_sert
@bg konak
Kapıyı çalmadın. Kane'i masasından kaldırdın, sandalyesini duvara dayadın. Kimse yardıma gelmedi. Kimse gelmek istemedi.
kane(saskin): Sen babana hiç benzemiyorsun.
ben: Hayır. Ben senin öğrettiğin gibiyim.
Masada boş bir kâğıt ve bir kalem duruyordu. Kane'in dudağı titriyordu.
? Sandalyeyi bırakmam. "Yaz." -> sert_yaz ; son=yumruk vicdan-2
? Ellerimi çekerim. "Ayağa kalk. Kelepçeyle ve kanunla." -> sert_birak ; vicdan+2 grant.g+2

# sert_birak
kane(mutlu): Kanunla mı? Neyin var ki elinde?
Merdivende biri duruyordu. Lydia, elinde bir ayakkabı kutusuyla.
lydia: Onun bir şeyi yok Victor. Benim var. On yıllık makbuz, on yıllık tarih. Hepsini sakladım.
Kane kutuya baktı ve ilk kez söyleyecek bir şey bulamadı. Kelepçeyi sessizce taktın.
@set son=serif lydiatanik=evet
-> son_serif2

# sert_yaz
Sabaha karşı kâğıdı imzaladı. Varilleri, tarihleri, o geceyi. Hepsini yazdı. Eli titriyordu.
@bg serif
grant(uzgun): Hepsi doğru. Kane içeri girecek. Ama bunu nasıl aldığını biliyorum. Ben bu rozeti sana bırakıyorum. Bana ağır geldi.
Sandy güvende. Kapılar kilitlenmiyor, su temiz, Kane hapiste. Sen geçerken çocuklar kaldırım değiştiriyor.
Bir akşam aynada yakanı düzelttin. Babanın duruşunu aradın. Orada iyi bir şerif vardı. Baban yoktu.
-> zafer

# donus
[tepki=ve1] amila: Her gece yazma. Anlatacak bir şeyin olunca yaz. Ben yine de her gece bakarım.
[tepki=ve2] amila(uzgun): Güzelken. Peki. O zaman bu gece ağlamak yok. Yarın ağlarım, sen görmezsin.
@bg montana
[sehir=la] Yedi yıl sonra eve temelli döndün.
[sehir=mt] Bu kez pazar otobüsü yoktu. Eve temelli dönmüştün.
[akademi=kazandi] Rozetin yoktu artık. Annen sormadı, sofraya bir tabak fazla koydu.
[veda=tayin] Cebinde katlanmış bir kâğıt vardı: "Sandy Şerif Ofisi, yardımcı şerif kadrosu. Yaz sonu." Annene nasıl söyleyeceğini üç gün düşündün.
Kasaba hiç değişmemişti, sen değişmiştin. Her çit direğinde babanın elini görüyordun.
[kamyonet=kaldi] Babanın kamyoneti hâlâ ahırdaydı. Koltuğa oturdun, marşa bastın. Çalışmadı.
[kamyonet=satildi] Ahırda kamyonetin durduğu yer hâlâ boştu. Kimse oraya başka bir şey koymamıştı.
Çatı hâlâ akıyordu. On iki çivi, mutfak çekmecesinde bir kavanozda duruyordu.
@bg mutfak
clara: Bir haftadır gece 03.00'te mutfaktasın. Süt bitti, haberin olsun.
ben: Burada nefes alamıyorum anne. Her yerde o var.
clara(uzgun): Ben on üç yıldır tam da bu yüzden burada kalıyorum.
Bunu hiç düşünmemiştin.
[neden=baba akademi=red] clara(uzgun): Polisliği onun için istemiştin. Olmadı diye ona borçlu kalmadın. Bunu bil.
[neden=baba akademi=kazandi] clara(uzgun): Onun için polis oldun. Gördün, tattın, bıraktın. Ona borcun kalmadı. Bunu bil.
[neden=soz] clara: Bana kendine dikkat edeceğine söz vermiştin. Etmiyorsun.
[neden=kendi] clara: "Benim kararım" demiştin. Şimdi de bir karar ver o zaman. Mutfağımda dolanıp durma.
[!akademi=kazandi] ben: Sandy diye bir kasaba var. Adını hep duydum. Neden bilmiyorum.
[akademi=kazandi] ben: Babamın dosyasını buldum anne. "Yer: Sandy" yazıyordu. Gerisini biri silmiş.
[veda=tayin] ben: Tayinimi oraya istedim. Kabul ettiler.
clara(saskin): Kim söyledi sana o adı?
[!akademi=kazandi] ben: Sen. Uykunda.
[akademi=kazandi] ben: Önce sen, uykunda. Sonra bir kamyon şoförü. Sonra babamın dosyası.
Annen arkasını döndü. Zaten kuru olan bardağı kuruladı.
[kayip=soru] Yine o duraksama. On iki yaşında gördüğünün aynısı.
clara(uzgun): Git. Ama her pazar ara. Bir pazar aramazsan gelir seni bulurum. Bunu tehdit olarak al.
@off
Bir valiz. Birkaç elbise. Resimler. Kapatmadan önce en üste hangisini koyuyorsun?
? Annemle babamın resmini. -> valiz ; vicdan+1 resim=aile clara.a+1
? Ryan ve Samuel'le olanı. -> valiz_anne ; dost+1 resim=dost
? Amila'yla olanı. -> valiz_anne ; amilakapi resim=amila

# valiz_anne
[resim=dost] clara(mutlu): Şu gözünü kırpan Ryan, değil mi? Mezuniyette üç tabak yemişti.
[resim=amila] Annen resme baktı, bir şey sormadı. Camı kırılmasın diye üstüne bir kazak örttü.
Sonra altta kalan aile resmini gördü. Elini bir an üstünde tuttu.
clara(uzgun): Biz altta kalmışız.
@olay clara.a-1 | Valizi toplarken aile resmini altta bıraktın.
? "Siz zaten hep benimlesiniz anne." -> valiz ; clara.a+2 tepki=va1
? Aile resmini alır, öbürünün yanına koyarım. -> valiz ; clara.a+1 clara.g+1 tepki=va2
? Fark etmemiş gibi yaparım. -> valiz ; clara.a-1 tepki=va3

# valiz
[resim=aile] clara: O gün rüzgâr vardı. Baban şapkasını tutmaktan gülmeyi unuttu.
[tepki=va1] clara(mutlu): Güzel laf. Baban da böyle kurtulurdu elimden. Kapat şu valizi.
[tepki=va2] clara(mutlu): Yan yana iyi durdular. Şimdi oldu.
[tepki=va3] Annen bir şey söylemedi. Kazaklarını katlamaya devam etti.
[kilit=anne] clara: Bunu da al. Yıllar önce bana verdiğin anahtar. Kutun hâlâ dolabında.
[kilit=baba] clara: Babanın anahtarlığını yolladılar o zaman. Bu küçük anahtarı hep merak ettim. Senin mi?
[kilit=kapali] Çocukluk kutunu buldun. İki anahtar da cebindeydi. Kutunun içi hâlâ boştu.
Valizi kapatırken babanın resmi kaydı. Arkasında solmuş bir yazı vardı.
"Sandy, 2012. S.C. ile."
@set ip_foto
Sıcak. Kuru. Suyu kötü. Baban o depoyu sana böyle anlatmıştı. Adını hiç söylememişti.
-> sandy

# sandy
@ch Bölüm 5 | Sandy
@bg otobus
Otobüs seni asfaltın ortasında bıraktı ve pişman olmanı beklemeden gitti.
@bg motel
Motel odası bir yatak, bir lamba ve bir yandan üfleyip bir yandan inleyen klimadan oluşuyordu.
tommy(mutlu): Hoş geldin! Ben Tommy. Resepsiyon da benim, temizlik de, tamir de. Başka çalışan yok.
ben: Klima çalışıyor mu?
tommy: Ses çıkarıyor. Çalışıyor diyemem.
@off
[resim=aile] Annenle babanın resmini yatağın yanına dayadın. Arkasındaki "S.C." yazısı aklından çıkmıyordu.
[resim=dost] Çatıda çekilmiş resmi aynaya sıkıştırdın. Ryan karede gözünü kırpmıştı.
[resim=amila] Amila'nın resmine uzun uzun baktın, sonra çekmeceye koydun. Çekmeceyi kapatmadın.
[!mavi=uzak] Gece telefonuna baktın. Üç cevapsız arama vardı: annen, Ryan ve Samuel.
[mavi=uzak] Gece telefonuna baktın. Dört cevapsız arama vardı: annen, Ryan, Samuel ve Amila.
? Annemi ararım. -> ara_anne ; vicdan+1 clara.a+1
? Ryan ve Samuel'le grup görüşmesi yaparım. -> ara_dost ; dost+1 ryan.a+1 samuel.a+1
? Amila'yı ararım. Her gece yazmaya söz vermiştim. -> ara_amila ; amila.r+1 amila.g+1 ; mavi=uzak
? Telefonu kapatırım. Bu yeni bir hayat. -> ara_yok ; saygi+1 clara.a-1

# ara_anne
clara(mutlu): Yemek yedin mi? Yalan söyleme.
ben: Anne, babam Sandy'ye gelmiş miydi?
clara(uzgun): Bir işi vardı orada. Son işi. Lütfen o konuyu kurcalama, yavrum.
-> sabah

# ara_dost
ryan(mutlu): Nasıl kasaba? Kaktüs var mı? Bana kaktüs getir.
samuel: Parayı ve sinirini dikkatli harca. İkisi de sende az.
Gülerek uyudun. Uzun zamandır ilk kez.
@mesaj clara | 22.40 | vardin | Vardın mı yavrum? Sadece "evet" yaz, yeter.
-> sabah

# ara_yok
Sessizlik ağırdı ama sana aitti.
@mesaj clara | 22.40 | vardin | Vardın mı yavrum? Sadece "evet" yaz, yeter.
@mesaj ryan | 23.15 | ryanilk | Telefonun kapalı. Yaşıyorsan bir kaktüs fotoğrafı yolla.
-> sabah

# tayin_dana
@bg serif
Sabah ilk iş şerif ofisine gittin. Tayin kâğıdını masaya koydun. Şerif Grant kâğıda değil, soyadına baktı. Uzun baktı.
grant: Carter.
ben: Evet efendim.
grant: Üç yıldır ikinci bir yardımcı istiyorum. Her seferinde "gelecek yıl" dediler. Şimdi biri kendi isteğiyle geliyor, üstelik senin soyadınla.
[resmiyazi] ben: Size bir yazı yazmıştım. Babamın dosyası için.
[resmiyazi] grant: Elime hiç geçmedi. Bunu sakın başkasına söyleme.
? "Hemen başlayabilirim." -> tayin_dana2 ; saygi+1 grant.a+1 tepki=tayin1
? "Soyadım bir sorun mu?" -> tayin_dana2 ; vicdan+1 grant.g+1 tepki=tayin2
? "Buraya babam için geldim. Bunu bilin." -> tayin_dana2 ; grant.g+2 grant.s+1 tepki=tayin3

# tayin_dana2
[tepki=tayin1] grant: Başlayamazsın. Kadro kâğıt üstünde, kâğıt eyalette. İki ay sürer.
[tepki=tayin2] grant: Benim için değil. Burada bazıları için olabilir. Kimin için olduğunu yüzlerinden anlarsın.
[tepki=tayin3] grant(uzgun): Biliyorum. Kapıdan girdiğin an anladım. Şimdilik bunu ikimiz bilelim.
grant: Kadro açılana kadar sivilsin. İki ay kasabayı dolaş, iş bul, insanları dinle. Rozetsiz adama daha çok şey anlatırlar.
Çekmecesinden bir yıldız çıkardı, sana gösterdi, geri koydu. Çekmeceyi kilitlemedi.
-> sabah

# sabah
[veda=tayin !s_tayin_dana] -> tayin_dana
@bg kasaba
Sabah kasabanın tek caddesinde yürüdün. Bir bar, bir klinik, bir şerif ofisi, bir garaj. Yarısı boş vitrinlerde aynı afiş: "Victor Kane. Sandy'nin geleceği."
@bg bar
vera: Yabancısın. Yabancılar ya kahve ister ya bela. Kahve iki dolar.
ben: Bela ne kadar?
vera(mutlu): Onu burada bedava verirler. Mady Hart. Burası benim.
Tezgâhın ucunda hasır şapkalı yaşlı bir adam gazetesini indirdi.
[!sac=dogal|siyah] walt: Saçın {sac} ama ellerin nasırlı. Çiftlik görmüşsün.
[sac=dogal|siyah] walt: Yüzün yabancı ama ellerin nasırlı. Çiftlik görmüşsün.
ben: Montana'da büyüdüm.
walt: Ben Walt. Çitim yıkık, belim ondan da yıkık. Günlüğü elli dolar, öğle yemeği dahil. Yemeği torunum yapıyor, şikâyet edersen çiti sana yediririm.
@bg ciftlik
Walt'ın çiftliği kasabanın son yeşil parçasıydı. Kuyusu da son temiz suyu.
june: Dedem yine sokaktan birini toplamış. Ben June. Kasabanın veterineriyim, bu da dedemin çiftliği.
ben: Çiti onarmaya geldim.
june(mutlu): Çit üç yıldır yıkık. Önce suyunu iç. Burada güneş insanı çarpar.
Öğleden sonra siyah bir cip geldi. Takım elbiseli iki adam ve camı yarıya inen bir üçüncüsü.
kane: Walter. Teklifim cumaya kadar geçerli. Sonra kuyunun başına kötü şeyler gelebilir.
walt(kizgin): Kuyum kırk yıldır orada Kane. Senden önce vardı, senden sonra da olacak.
Kane'in bakışı sana kaydı. Bir an fazla uzun kaldı.
[cins=k] kane(mutlu): Walter, artık çiti kızlara mı yaptırıyorsun? Tatlım, sen içeri geç, büyükler konuşuyor.
[cins=k] june(kizgin): Ona "tatlım" deme.
[cins=k] Çekici elinden bırakmadın. Kane yüzüne ilk kez gerçekten baktı ve gülüşü söndü.
kane(saskin): Sen kimsin?
? "Carter. {ad} Carter. Konuşarak çözelim bunu." -> kane_konus ; vicdan+1 saygi+1 walt.g+2 june.g+1 kane.a-1
? Küreği elime alır, Walt'ın yanına geçerim. -> kane_kurek ; saygi+2 walt.a+2 june.a+1 kane.a-2
? Karışmam. Bu benim kavgam değil. -> kane_sus ; walt.g-2 june.g-2

# kane_konus
kane: Carter... Demek öyle.
ben: Yazılı teklifiniz varsa okurum. Az önceki cümle ise tehdit sayılır. Hukuk okudum.
Kane cevap vermedi. Cam yavaşça kapandı.
june(saskin): Vay canına. Yıllardır kimse o camı kapattırmamıştı.
-> klinik

# kane_kurek
Kimse konuşmadı. Rüzgâr değirmeni üç kez gıcırdadı.
kane: Cesaret babadan kalmış olmalı. Kötü mirastır, insanı erken öldürür.
Cip toz kaldırarak uzaklaştı. Küreği o kadar sıkmıştın ki avucun kanıyordu.
-> klinik

# kane_sus
Adamlar giderken Walt'ı omzundan ittiler. Yaşlı adam yere düştü. Kaldırdığında gözlerine bakamadın.
walt(uzgun): Zararı yok. Herkes ilk gün kahraman olmaz.
-> klinik

# klinik
@bg klinik
Akşam Walt'ın göğsü sıkıştı. Onu kliniğe sen taşıdın.
daniel: Yavaş, buraya yatır. Ben Daniel Reyes. Kasabanın tek doktoru, yani en iyisi. Matematik böyle diyor.
daniel(mutlu): Dede iyi olacak. Senin de elin titriyor. Otur, su iç.
ben: Bir an onu kaybediyoruz sandım.
daniel: Kaybetmekten korkan insanlar iyi insanlardır. Yorgun ama iyi.
@bg kasaba_gece
[!veda=tayin] Klinikten çıktığında kaldırımda yaşlı bir adam bekliyordu. Göğsünde yıldız vardı.
[!veda=tayin] grant: Şerif Grant Brooks. Walt'ı taşıdığını gördüm. Soyadın Carter'mış.
[!veda=tayin] ben: Bu kasabada herkes soyadıma takılıyor.
[!veda=tayin] grant: Haklılar belki. Bana uğra bir ara.
[veda=tayin] Klinikten çıktığında Şerif Grant kaldırımda bekliyordu. Arabası çalışır durumdaydı.
[veda=tayin] grant: Daha rozetin yok, şimdiden birini sırtında taşıyorsun. Kadro açılsın diye dua etmeye başladım.
[veda=tayin] ben: Kane'in adamları çiftliğe geldi.
[veda=tayin] grant: Duydum. Burada konuşmayalım. Bana uğra bir ara.
@kisi dana
Direksiyonda genç bir kadın oturuyordu. Göğsünde o da yıldız taşıyordu, camı indirdi.
dana: Yardımcısıyım, Dana. Bir şey ararsan önce bana sor. Şerif az konuşur, ben ararım.
@off
Sokağın karşısında, garajın kapısında bir adam sigarasını söndürüp sana başıyla selam verdi. Kapının üstünde "S. Crane" yazıyordu.
S.C. Resmin arkasındaki harfler.
@off
-> hafta

# hafta
@bg motel_giris
Motele döndüğünde saat 23.10'du. Tommy tezgâhın arkasında uyumamak için bozuk para diziyordu.
tommy: Walt'ı duydum. İyiymiş. Şey... bir de oda meselesi var. Haftalık yetmiş dolar, peşin.
İş bulana kadar cebindeki parayı dikkatli harcaman gerekiyordu.
? "Buyur, bir haftalık." Parayı öderim. -> hafta_cit ; para-70 tommy.s+1 tepki=ha1
? "Geceleri resepsiyona ben bakayım. Oda karşılığı." -> hafta_gece ; tommy.g+1 tommy.a+2
? "Cumaya kadar bekler misin? İlk yevmiyemle öderim." -> hafta_cit ; para-70 tommy.g+1 iz:soz tepki=ha3

# hafta_gece
O gece tezgâhta sen oturdun. Tommy hayatında ilk kez sekiz saat uyudu.
Gece yarısı eski kayıt defterini karıştırdın. 2013'ün sayfalarında babanın adı yoktu. Ama altı ay boyunca her cuma aynı satır vardı: "E.C. için telefon, Montana, 10 dk."
Seni aradığı cumalar. Buradan arıyordu.
@set ip_motel
-> hafta_cit

# hafta_cit
[tepki=ha1] tommy(mutlu): Peşin mi? Dur, bir de havlu vereyim. Temiz olanından.
[tepki=ha3] tommy: Olur. Yüzün dürüst duruyor. Yalnız cuma dediğin gün cumadır.
[tepki=ha3] Cuma akşamı ilk yevmiyenle geldin, yetmiş doları tezgâha saydın.
@bg ciftlik
Ertesi sabah 06.00'da çitin başındaydın. Direklerin yarısı çürümüştü, teller pas içindeydi. Öğlene kadar on iki direk çaktın.
june: Kuyudan iç, kasabadaki musluktan içme. İçince ağzında metal tadı kalıyor.
ben: Babam da buranın suyu kötü derdi.
june(saskin): Baban burada mı yaşadı?
? "Son altı ayını burada geçirdi. Burada öldü." -> hafta_june ; june.g+2 june.a+1 vicdan+1 tepki=ju1
? "Bir iş için gelmiş. Çok bilmiyorum." -> hafta_june ; june.a+1 tepki=ju2
? "Boş ver. Tel makasını uzatır mısın?" -> hafta_june ; june.q+2 iz:sir tepki=ju3

# hafta_june
[tepki=ju2] june: Dedeme sorma o zaman. O yıllardan söz açılınca kalkıp ahıra gidiyor.
[tepki=ju3] june: Anlatmak istemiyorsan anlatma. Ben yine sorarım ama, haberin olsun.
[tepki=ju1 june.g>=2] june(uzgun): Üzgünüm. O yıllar ben şehirdeydim. Dedem o zamandan söz açılınca kalkıp ahıra gidiyor.
[tepki=ju1 june.g<2] June bir an yüzüne baktı. "Bilmiyordum," dedi, sonra makası uzattı. Üstelemedi.
june: Bu kasabada bir şey öğrenmek istiyorsan Mady'ye git. O hiçbir şeyi unutmaz. Şerif Grant'e de git ama soruyu dikkatli sor.
Akşam sırtın tutmuyordu. Yine de gülümsedin. Bir işin, bir yatağın, bir de sorun vardı.
-> hafta_harita

# hafta_harita
[gez>=3] -> t_grup
@bg kasaba
[gez<1] Çit işi öğlenleri bitiyordu, sonrası sana kalıyordu. Bu hafta üç boş öğleden sonran vardı. Babanın bu kasabada bir izi kalmış olmalıydı.
[gez<1] Salı. Aramaya nereden başlıyorsun?
[gez>=1 gez<2] Perşembe. Güneş tepedeydi, cadde bomboştu. Şimdi nereye?
[gez>=2] Cumartesi. Haftanın son boş öğleden sonrası. Bir yere daha yetişebilirsin.
? Garaja. Kapısında "S. Crane" yazıyor. -> iz_garaj ; gez+1 ; !s_iz_garaj
? Kasabanın dışındaki eski depoya. Babam orada çalışmış. -> iz_depo ; gez+1 ; !s_iz_depo
? Belediyenin gazete arşivine. -> iz_arsiv ; gez+1 ; !s_iz_arsiv
? Mady'nin barına. Hiçbir şeyi unutmazmış. -> iz_bar ; gez+1 ; !s_iz_bar
? Şerif ofisine. Grant "bana uğra" demişti. -> iz_serif ; gez+1 ; !s_iz_serif

# iz_garaj
@bg garaj
Simon bir kamyonun altından çıktı, ellerini sildi. Babanın resmini uzattın. Arkasındaki "S.C." yazısını gösterdin.
silas: Bu kasabada S.C. çok. Sam Cooper var, Steve Carr vardı. Babanı tanımıyorum.
? Konuşmam. Resme değil, onun ellerine bakarım. -> iz_garaj_bak ; silas.s+1
? "Kamyondan anlarım. Yardım edeyim mi?" -> iz_garaj_is ; silas.a+2
? "Yalan söylüyorsun." -> iz_garaj_yalan ; silas.g-1 silas.q+2 saygi+1

# iz_garaj_bak
Resmi tutarken baş parmağı babanın yüzünün üstünde durdu. Tanımadığın birinin resmini böyle tutmazsın.
silas: Dedim ya, tanımıyorum. İyi günler.
@set ip_simon
-> hafta_harita

# iz_garaj_is
İki saat boyunca birlikte bir şanzıman söktünüz. Duvarda çerçeve boyunda, soluk bir iz vardı. Yakın zamanda oradan bir resim indirilmişti.
ben: Orada ne asılıydı?
silas: Takvim.
Takvim çerçeve izi bırakmazdı, bunu ikiniz de biliyordunuz. Seni gördükten sonra indirmişti.
@set ip_simon
-> hafta_harita

# iz_garaj_yalan
silas(kizgin): Bana bak. Bu boktan kasabada on üç yıldır yaşıyorum, evlat. Yalan söyleseydim daha iyi bir yerde yaşardım. Kapı orada.
Kapıyı arkandan kilitledi. Elin boş çıktın. Acele etmiştin.
-> hafta_harita

# iz_depo
@bg depo
Depo kasabadan üç kilometre uzaktaydı. Yıllardır kullanılmıyordu ama kapısında yepyeni bir asma kilit vardı.
Babanın sesini duydun: "Açılmayan kilit yoktur. Sadece vakit alır."
? Kilidi açarım. Bunu bana o öğretti. -> iz_depo_ic ; saygi+1
? Binanın etrafını dolaşırım. -> iz_depo_dis ; vicdan+1
? Kapının önüne oturur, onun gibi beklerim. -> iz_depo_bekle

# iz_depo_ic
@oyun kilit | Kilidi aç | Parçalara basıp döndür. Turuncu uçtan yeşil uca kesintisiz bir yol kur. | kilitacildi | | kazan
[!kilitacildi] Tel kilidin içinde kırıldı. Babanın sesi bu kez "Öbür kapıyı dene," dedi.
[!kilitacildi] -> iz_depo_dis
Dört dakika sürdü. Kullanılmıyor denen deponun içi yeşil varillerle doluydu. Duvarda eski nöbet çizelgesi duruyordu. Altı ay boyunca aynı isim: "E. Carter, gece."
[kamyon=acti|plaka|plakayari|birakti] Aynı yeşil variller. Polisken bir kamyonun kasasında görmüştün.
Kapının iç yüzünde, göğüs hizasında küçük, yuvarlak bir delik buldun. Parmağının ucu tam girdi. Kurşun deliğiydi.
Annene "iş kazası" demişlerdi.
@set ip_kursun
-> hafta_harita

# iz_depo_dis
Kullanılmayan bir depoydu ama arkasında taze kamyon izleri vardı. Toprağın bir bölümünde ot bitmemişti. Keskin bir ilaç kokusu geliyordu.
[kamyon=acti] Bu kokuyu tanıyordun. Şehir çıkışında açtığın o varil. İki parmağın yeniden uyuştu sanki.
[kamyon=plaka] İzlere baktın. Sistemde hiç var olmayan o kamyon demek buraya geliyordu. Plakası hâlâ ezberindeydi.
[kamyon=plakayari] İzlere baktın. Plakasını yanlış yazdığın o kamyon demek buraya geliyordu.
[kamyon=birakti] Bıraktığın o kamyonun kırmızı lambalarını hatırladın. Buraya geliyordu. Sen yol vermiştin.
Paslı bir varil kapağı buldun. Üstünde yarısı silinmiş bir yazı: "KANE MADENCİLİK."
@set ip_varil
-> hafta_harita

# iz_depo_bekle
İki saat oturdun. Rüzgâr sacları titretti. Burada altı ay boyunca her gece ne düşündüğünü merak ettin.
Hava kararırken siyah bir cip yaklaştı, farlarını yüzüne tuttu, sonra geri döndü. Burayı hâlâ kollayan biri vardı.
@set ip_cip
-> hafta_harita

# iz_arsiv
@bg arsiv
Arşiv, belediyenin bodrumunda iki raftan ibaretti. Görevli sana 2013 cildini getirdi. Babanın öldüğü haftanın sayfası jiletle kesilmişti.
? Görevliye bu cildi en son kimin aldığını sorarım. -> iz_arsiv_kim ; vicdan+1
? Bir hafta sonraki gazeteye bakarım. -> iz_arsiv_hafta ; saygi+1
? Sinirlenir, cildi kapatırım. -> iz_arsiv_kapat

# iz_arsiv_kim
Görevli kapıya baktı, sesini alçalttı. "Kane Vakfı," dedi. "Üç yıl önce bütün ciltleri bağış için temizlettiler. Eksik geri geldi."
@set ip_sayfa
-> hafta_harita

# iz_arsiv_hafta
Sayfayı kesen, bir sonraki haftayı unutmuştu. Küçük bir düzeltme yazısı vardı: "Depodaki iş kazasıyla ilgili açıklamayı Şerif Victor Kane yaptı."
Kane. O yıl kasabanın şerifi oymuş.
@set ip_serif
-> hafta_harita

# iz_arsiv_kapat
Görevli cildi rafa geri koydu. Merdivenleri çıkarken bir şeyi gözden kaçırdığını hissediyordun ama geri dönmedin.
-> hafta_harita

# iz_bar
@bg bar
Öğleden sonra bar boştu. Mady bardakları siliyordu.
vera: Kahve iki dolar. Soru bedava. Cevap duruma göre.
? "On üç yıl önce depoda bekçilik yapan birini soruyorum. Babamdı." -> iz_bar_baba ; vera.g+2 vera.a+1 vicdan+1
? "Burada eskiden bir gece bekçisi varmış." Kim olduğumu söylemem. -> iz_bar_soru ; vera.q+2 iz:sir
? Tezgâhın arkasına geçer, bardaklara yardım ederim. -> iz_bar_dinle ; vera.a+2 vera.r+1

# iz_bar_baba
vera(uzgun): Ethan. Biliyordum. İçeri girdiğin gün anladım, aynı duruş.
vera: Her akşam nöbetten önce gelirdi. Bir kahve, bir de küçük siyah defter. Durmadan yazardı. "Ne yazıyorsun?" derdim, "Plaka" derdi.
vera: Öldüğünde eşyalarını bana saydılar. Saat, anahtarlık, cüzdan. Defter yoktu. O defteri yanından hiç ayırmazdı.
@set ip_defter
-> hafta_harita

# iz_bar_soru
vera: Varmış, evet. Kahvesini sade içerdi, bahşişini hep bırakırdı. Fazlasını merak ediyorsan önce neden merak ettiğini söyle.
Söylemedin. O da söylemedi. Kahven bitince bardağını aldı.
-> hafta_harita

# iz_bar_dinle
Yarım saat bardak kuruladın. Kane'in iki adamı köşe masada oturuyordu, seni çalışan sanıp konuşmaya devam ettiler.
"On üç yıl oldu, patron hâlâ o defteri arıyor," dedi biri. Öteki onu dirseğiyle susturdu.
vera: Duydun mu? İyi. Ben sana bir şey söylemedim, sen bardak kuruluyordun.
@set ip_defter
-> hafta_harita

# iz_serif
@bg serif
Grant kapıyı arkandan kapattı ve perdeyi indirdi.
grant: Buraya neden geldiğini tahmin edebiliyorum. Ama senden duymam lazım.
? "Babamın dosyasını görmek istiyorum." -> iz_serif_dosya ; grant.s+1 vicdan+1
? "Herkes soyadımı duyunca neden susuyor?" -> iz_serif_soyad ; grant.g+1
? "Yanlış geldim galiba." -> iz_serif_git ; grant.q+1

# iz_serif_dosya
Tek bir sayfa koydu önüne. "Ölüm sebebi: İş kazası." Sayfanın altında küçük bir rakam vardı: 1/2.
ben: İkinci sayfa nerede?
grant(uzgun): On üç yıldır ben de onu arıyorum.
@set ip_rapor
-> iz_dana

# iz_serif_soyad
grant: Çünkü baban bu kasabada kimsenin yapmadığı bir şeyi yaptı. Ne olduğunu bugün söylersem ikimiz de yarını göremeyebiliriz.
ben: Bu bir uyarı mı?
grant: Bir rica. Kimseye bir şey bildiğini belli etme. Özellikle bana sorduğunu.
-> iz_dana

# iz_serif_git
Grant seni durdurmadı. Kapıdan çıkarken perdeyi yeniden açtığını gördün.
-> iz_dana

# hafta_son
@bg motel
Pazar günü annen aradı. Arkada tencere sesi vardı.
[!s_ara_anne !okudu_vardin] clara(uzgun): İlk gece mesaj attım, açmamışsın bile. Vardığını bilsem yeterdi.
[!s_ara_anne cevapvardin] clara(mutlu): İlk gece attığım mesaja cevap yazdın ya, onu kaç kere okuduğumu söylemem.
[!s_ara_anne okudu_vardin !cevapvardin] clara: İlk gece mesajımı okumuşsun. Cevap yazmadın ama okuduğunu gördüm, uyudum.
clara: Eee, ne yapıyorsun orada?
? "Babamı soruyorum insanlara." -> hafta_anne ; clara.g+1 vicdan+1 annebiliyor
? "Çit yapıyorum anne. İyiyim." -> hafta_anne ; clara.a+1 iz:sir

# hafta_anne
[annebiliyor] Tencere sesi kesildi. Annen uzun süre konuşmadı.
[annebiliyor] clara(uzgun): Dikkat et o zaman. Soru sormak babana pahalıya geldi. Yani... yorucu bir işti demek istedim.
[!annebiliyor] clara(mutlu): Babanın da elinden iyi çit çıkardı. Yemek yedin mi?
@off
Telefonu kapattığında kapı çalındı. Eşikte kimse yoktu. Yerde hasır bir sepet duruyordu, içinde meyve ve bir şişe pahalı şarap.
Kartta düzgün bir el yazısı: "Sandy'ye hoş geldin. Uzun kalmayı düşünüyorsan konuşalım. V. Kane."
Oda numaranı kimseye söylememiştin.
? Kartı saklar, sepeti Tommy'nin annesine yollarım. -> hafta_kart ; dost+1 tommy.a+1 ip_kart
? Sepeti olduğu gibi konağın kapısına bırakırım. -> hafta_iade ; saygi+1 kane.a-2
? Şarabı açarım. Bedava şarap bedava şaraptır. -> hafta_sarap

# hafta_kart
[itiraz] Kartı valize koyarken elin durdu. Ret kâğıdının kopyasını çıkardın, yan yana tuttun. Kurulun okunmayan imzasıyla karttaki "V" aynı elden çıkmıştı.
[itiraz] @set ip_imza
[!itiraz] Kartı babanın resminin yanına koydun. Bu adam sana neden bu kadar dikkat ediyordu?
@bg motel
Ertesi sabah Tommy resepsiyonda seni bekliyordu.
tommy(mutlu): Annem sepete bayıldı. Elmaları saydı, üç gün yeter dedi. Sağ ol.
-> aksam

# hafta_iade
Konağın kapısını açan olmadı. Ama üst katta bir perde kımıldadı. Ertesi sabah sepet yine kapındaydı. Bu kez kart yoktu.
-> aksam

# hafta_sarap
İyi şaraptı. İkinci bardakta kartı bir daha okudun. "Uzun kalmayı düşünüyorsan." Bu bir davetten çok uyarıya benziyordu.
-> aksam

# is_secimi
@ch Bölüm 6 | Yol Ayrımı
@bg motel
İki ay geçti. Çit onarıldı, kasabanın yarısı adını öğrendi. Ve bir hafta içinde dört ayrı teklif aldın.
Walt'ın verdiği yevmiyelerden 900 dolar biriktirmiştin.
@set para+900
@bg serif
[veda=tayin] grant: Kadron bu sabah onaylandı. Yıldız iki aydır çekmecede seni bekliyor. Ama bu iki ayda kasabayı gördün. Hâlâ istiyor musun, onu sen söyle.
[!akademi=kazandi] grant: Yardımcı şerif arıyorum. Akademinin seni neden elediği umurumda değil. Ben kurul değilim, burada imza benim.
[resmiyazi !veda=tayin] grant: Bana aylar önce resmî bir yazı yazmışsın. Elime hiç geçmedi. Kimin durdurduğunu ben de merak ediyorum.
[akademi=kazandi rozet=iyi !veda=tayin] grant: Eski amirini aradım. Rüşveti tutanağa yazdığın için seni yalnız bırakmışlar. Ben de öyle birini arıyordum.
[akademi=kazandi rozet=kotu !veda=tayin] grant: Eski amirini aradım. Marsh'ı da anlattı. Burada kimse kimseye yarısını uzatmaz. Anlaşırsak yıldız masada.
[akademi=kazandi !rozet !veda=tayin] grant: Eski amirini aradım. "İyi polis, çok susar," dedi. Burada susmayacaksan yıldız masada.
@bg garaj
silas: Ben Simon Crane. Kamyon tamir ederim, bazen de kamyonların taşıdıklarını. Kimsenin çocuğuna zehir satmam, kimsenin evine girmem. Kuralım bu.
silas: Paran olur, saygın olur. Ama uykun hafif olur.
@bg buro
Kasabanın avukatı ölmüş, tozlu bürosu boş kalmıştı. Mady anahtarı önüne koydu.
vera: Bu insanların hakkını arayacak kimsesi yok. Diploman valizde çürüyor. Karar senin.
@bg ciftlik
walt: Ben yaşlandım. Ortağım ol. Zengin olmazsın ama aç da kalmazsın.
@off
[adalet=kirik s_adalet2] "Kurallar, onları yazanlara çalışıyor," demiştin Samuel'e. Dört tekliften ikisi o kuralların içindeydi.
[adalet=kirik !s_adalet2] Marsh'ın uzattığı para geldi aklına. Bir daha öyle bir işin içinde olmak istemiyordun.
[adalet=umut !s_adalet2] O gece yazdığın tutanağı hatırladın. Üç ay yalnız kalmıştın ama bir kez bile utanmamıştın.
[adalet=umut s_adalet2] Samuel'in sözü aklına geldi: "Bir gün temiz bir el gerekecek. Seninkini sakla."
[adalet=dost] Ryan'a yazdın. Cevap hemen geldi: "Hangisini seçersen seç, bana indirim yap."
Sabaha kadar uyumadın. Gün doğarken kararını vermiştin.
? Yıldızı takarım. Hayalim buydu. -> polis1 ; is=polis vicdan+1 grant.g+2 silas.g-1
? Simon'un kapısını çalarım. Kurallar bana ne verdi ki? -> illegal1 ; is=illegal para+800 silas.g+2 grant.g-2
? Büronun tozunu alırım. Adalete son bir şans. -> avukat1 ; is=avukat vicdan+1 vera.g+1
? Walt'la el sıkışırım. Toprak yalan söylemez. -> ciftci1 ; is=ciftci dost+1 walt.a+2 june.a+1

# polis1
@ch Bölüm 7, polis yolu | Yıldız
@bg serif
@kisi ben
Üniforma omuzlarından biraz boldu. Aynaya baktın. Babanın duruşuyla duruyordun.
[!sac=dogal|siyah] grant: Saçına karışmam. İşini iyi yap, yeter.
[sac=dogal|siyah] grant: Aynaya bakma, zamanla oturur o üniforma. İşini iyi yap, yeter.
grant(mutlu): İlk görev: bütün caddeyi yürü ve herkese adını söyle. Rozetten önce seni tanısınlar.
dana: Masan benimkinin karşısında. Çekmecesi takılır, tekme at, açılır.
[cins=k] -> polis_kadin
İkinci hafta iş ciddileşti. Gece yarısı Tommy'yi Kane'in deposundan çıkarken yakaladın. Çantasında çalıntı ilaç vardı.
-> polis_tommy

# polis_tommy
@bg kasaba_gece
tommy(uzgun): Annem için. Klinikte bitti, Kane'in deposunda kasalarca var. Yemin ederim satmayacaktım.
? Kelepçeyi takarım. Kanun kanundur. -> polis1_kelepce ; saygi+1 vicdan+1 tommyhapis tommy.a-3 grant.g+1
? İlacı annesine kendim götürürüm. Tutanak tutmam. -> polis1_birak ; dost+1 tommydost tommy.g+3 iz:sir iz:yardim
? Susarım ama bana borçlanır. -> polis1_borc ; saygi+1 vicdan-1 tommyborc tommy.g-4 iz:sir

# polis_kadin
@bg kasaba
Caddenin sonunda bir kamyon şoförü camını indirdi.
"Şerif ihtiyar, yeni yardımcısı kadın. Bizi kim koruyacak?"
? "Ben. Ehliyetinizi göreyim." -> polis_kadin2 ; saygi+2 laf=ehliyet
? "Umarım hiç ihtiyacınız olmaz." -> polis_kadin2 ; vicdan+1 saygi+1 laf=nazik
? Lastiğine bakarım. "Bu lastikle kimse sizi koruyamaz." -> polis_kadin2 ; dost+1 saygi+1 laf=lastik

# polis_kadin2
[laf=ehliyet] Süresi geçmişti. Ceza kâğıdını imzalarken eli titredi. Kalemi geri isterken "efendim" dedi.
[laf=nazik] Üç hafta sonra kızı kayboldu. İlk seni aradı. Kızı çay bahçesinde uyurken buldun. Bir daha konuşmadı o konuda.
[laf=lastik] Eğildi, baktı, sustu. Ertesi gün lastiği değiştirmişti. Korna çalıp geçti.
@bg serif
dana: Yıldızı taktığım yıl bana da aynısını dediler. Ben hâlâ buradayım, onların çoğu gitti.
İkinci hafta iş ciddileşti. Gece yarısı Tommy'yi Kane'in deposundan çıkarken yakaladın. Çantasında çalıntı ilaç vardı.
-> polis_tommy

# polis1_kelepce
Tommy ağlamadı. Bu daha kötüydü. Ertesi gün annesinin ilacını Daniel'le birlikte sen buldun.
-> yakin_polis1

# polis1_birak
tommy(mutlu): Seni unutmam. Valla unutmam. Bu iyiliğini ödeyeceğim.
-> yakin_polis1

# polis1_borc
Tommy'nin gözündeki korkuyu tanıdın. Kane'e bakanların gözünde de aynısı vardı.
-> yakin_polis1

# yakin_polis1
@bg kasaba_gece
Gece devriyesi uzundu. Kasabada o saatte ışığı yanan üç yer vardı. Dana da devriye arabasında yalnızdı. Grant "Birinde kahve iç, uyuma," demişti.
? Mady'nin barı. Kapanışa yarım saat var. -> dev_vera ; dev=vera
? Daniel'ın kliniği. Hep bir hasta olur. -> dev_daniel ; dev=daniel
? Walt'ın çiftliği. June ahırda uyanıktır. -> dev_june ; dev=june
? Arabada Dana'nın yanında kalırım. -> dev_dana ; dev=dana

# dev_vera
@bg bar
@muzik ask
vera: Resmî ziyaret mi, kahve mi?
ben: Dışarısı soğuk.
vera(mutlu): Çölde yaşıyoruz, burada soğuk olmaz. Ama tamam, otur.
Sandalyeleri birlikte topladınız.
Rozetine dokundu, parmağının ucuyla.
vera: Senden önce bu yıldızı takanlar bedava içer, teşekkür bile etmezdi. Sen sandalye topluyorsun.
vera: Kafamı karıştırıyorsun.
? "Her gece toplarım. Devriyenin parçası." -> polis_sorgu ; vera.r+2 vera.g+2 iz:soz tepki=dev_vera1
? "Kafan güzel karışıyor." -> polis_sorgu ; vera.r+3 vera.a+1 tepki=dev_vera2
? "Hesabı ödeyeyim. Bedava olmaz." -> polis_sorgu ; vera.s+3 saygi+1 tepki=dev_vera3

# dev_daniel
@bg klinik
@muzik ask
Daniel sedyenin üstünde oturmuş, kendi koluna dikiş atmaya çalışıyordu.
ben(saskin): Ne oldu sana?
daniel: Sarhoş bir hasta, bir şişe. Kötü niyeti yoktu. Şunu tutar mısın? Sol elle dikiş atamıyorum, okulda da kötüydüm.
Makası tuttun. Eli titriyordu. Dikiş bitince eli titremeye devam etti.
daniel(uzgun): Gece birinin gelmesi güzel. Hasta olmayan birinin yani.
? Elini tutar, titremesi geçene kadar bırakmam. -> polis_sorgu ; daniel.r+3 daniel.g+2 iz:yardim tepki=dev_daniel1
? "Her gece uğrarım. Söz." -> polis_sorgu ; daniel.g+3 daniel.r+1 iz:soz tepki=dev_daniel2
? "Şikâyetçi olacak mısın?" Tutanak tutarım. -> polis_sorgu ; saygi+1 daniel.s+1 tepki=dev_daniel3

# dev_june
@bg ciftlik_gece
@muzik ask
june: Şerif mi oldun şimdi? Selam durayım mı?
ben: Yardımcı. Yarım selam yeter.
Hasta bir tay vardı. Sabaha kadar başını dizinizde tuttunuz, sırayla. İkinci saatte konuşacak bir şey kalmadı, yine de sıkılmadınız.
june(mutlu): Kötü bir şerif olacaksın. Çok yumuşaksın. İyi bir şey bu, bozma.
? "Yarın gece de gelirim. Tay için." -> polis_sorgu ; june.r+2 june.a+2 iz:soz tepki=dev_june1
? Yüzündeki samanı alırım. -> polis_sorgu ; june.r+3 tepki=dev_june2
? Telsiz çağırır, giderim. -> polis_sorgu ; saygi+1 tepki=dev_june3

# polis2
@bg serif
Maaşın düzenli yatıyordu. Kirayı ödedikten sonra kenara 1.000 dolar koymuştun.
@set para+1000
Bir akşam masanda bir zarf buldun. Beş bin dolar. Altında bir not: "Depo devriyesi yorucu olmalı. V. Kane."
[kopya] Kâğıdın arkasında ikinci bir satır vardı: "Sınav sorularını beğenmiş miydiniz?" Bunu yalnızca Brandt bilebilirdi. Ve kurulda oturan biri.
grant: Bana da gelmişti bir tane. On yıl önce. Geri gönderdim, tekerleklerimi kestiler.
? Zarfı delil torbasına koyarım. -> polis2_delil ; vicdan+2 delil grant.g+2
? Zarfı cebime atarım. Bu parayı bana borçlular. -> polis2_al ; para+5000 vicdan-2 rusvet iz:sir
? Kane'e gidip zarfı masasına bırakırım. -> polis2_geri ; saygi+2 grant.a+1 kane.a-2

# polis2_delil
grant(mutlu): Baban da böyle yapardı.
[!s_iz_serif] ben: Babamı tanıyor muydun?
[s_iz_serif] ben: Onu bana ne zaman anlatacaksın?
grant(uzgun): Zamanı gelince konuşacağız.
-> polis_yol

# polis2_al
Zarfı yastığının altına koydun. Bütün gece uyuyamadın.
-> polis_yol

# polis2_geri
kane: Gurur pahalı bir hobidir. Babana da pahalıya patlamıştı.
Kapıdan çıkınca durdun. Kane babanı tanıyordu.
-> polis_yol

# illegal1
@ch Bölüm 7, illegal yol | Gece İşi
@bg garaj
silas: İlk iş basit. Kamyonu sınırdan bu yana getir. İçinde ne var diye sorma, sorarsan da cevaba hazır ol.
ben: İçinde ne var?
silas(mutlu): Peynir.
ben(saskin): Peynir mi?
silas: Vergisi ödenmemiş çok iyi peynir. Ne sandın?
@bg yol_gece
Suç hayatın dört yüz tekerlek gravyerle başladı. Üçüncü ayda işler peynirden ibaret değildi. Kane'in kamyonlarını soyuyordunuz.
@kisi sofor
Bir gece şoför direksiyonda kaldı. Yaşlıydı, elleri havadaydı, titriyordu.
sofor(uzgun): Evde torunum bekliyor. Kamyonu alın, beni bırakın.
? "Kimse zarar görmeyecek." Sakinleştiririm. -> illegal1_sakin ; saygi+2 vicdan+1 silas.g+2
? Bağırır, korkuturum. İş hızlı bitsin. -> illegal1_sert ; para+600 vicdan-1 silas.g-2
? Kamyonu bırakır, adamı evine götürürüm. -> illegal1_birak ; vicdan+2 para-200 silas.a+1 iz:yardim

# illegal1_sakin
Adama su verdin, yükü aldın. Ertesi hafta onu barda gördün. Sana kahve ısmarladı.
sofor: Beni soyan ama susadığımı fark eden ilk kişisin. Kahve benden.
silas(mutlu): Sakin kalabilen insan bulmak zor. Kasaba bunu konuşuyor.
-> yakin_illegal1

# illegal1_sert
Yükü aldınız, para da geldi. Ama adamın korkmuş yüzü aklından çıkmadı.
silas(kizgin): Korkutmak kolaydır. Saygı öyle kazanılmaz.
-> yakin_illegal1

# illegal1_birak
silas: Kamyonu yolda bırakmışsın.
ben: Evet.
silas: Adam yaşıyor mu?
ben: Çayını bile içti.
silas(mutlu): O zaman zarar etmedik.
-> yakin_illegal1

# yakin_illegal1
@bg bar
Grant kasabada çalınan kamyonları arıyordu. Elinde Kane'in mührünü taşıyan bir kasayla bara sığındın. Mady barın kapısını içeriden kilitledi.
vera: Mahzene in. Soldaki fıçının arkasına. Konuşma.
Mahzen dardı. Yukarıda çizmeler dolaşıyordu. Mady inip yanına sıkıştı, elini ağzına kapattı.
Kalbini göğsünde hissettin. Kendi kalbin miydi, onunki miydi, ayırt edemedin.
Çizmeler gitti.
Elini çekmedi hemen.
vera(kizgin): Simon'a barımı bu işlere karıştırma demiştim. Seni de ilk ve son kez saklıyorum.
? "Borç bende. Nasıl ödeyeyim?" -> yakin_illegal1b ; vera.r+2 vera.a+2 iz:soz tepki=il1
? "Bir daha seni tehlikeye atmam." -> yakin_illegal1b ; vera.g+3 vera.r+1 vicdan+1 iz:soz tepki=il2
? Kasayı barda bırakır, payını veririm. -> yakin_illegal1b ; para+400 vera.a+1 vera.q+2 vicdan-1 tepki=il3

# yakin_illegal1b
[tepki=il2] vera: Atmazsın, çünkü bir daha o kasayla bu kapıdan giremezsin. Ama eline sağlam bir iş lazım.
[tepki=il3] vera(kizgin): Karıştırma dedim, sen bana pay sayıyorsun! Paranı al. Kasa da sabaha burada olmayacak.
[s_bar_kavga] vera(mutlu): Aynanın parası, mahzenin kirası. Sen bana ömür boyu borçlusun.
[!s_bar_kavga] vera(mutlu): Bulaşık yıkayacaksın. Cumartesileri. Hesabı öyle kapatırsın.
Cumartesileri bulaşık yıkadın. En kötü bardakları bile iki kez kuruladı. Konuşacak birini bulmuştu.
-> illegal2

# illegal2
@bg garaj
Simon payını her cuma zarfla veriyordu. Kenarda 1.600 dolar birikmişti.
@set para+1600
Grant seni kenara çekti. Elinde fotoğraflar vardı. Hepsinde sen vardın.
grant: Derdim sen değilsin, Kane. Bana içeriden bilgi ver, bu fotoğrafları yakayım.
Aynı akşam Simon sana bir anahtar uzattı. Garajın yedek anahtarı. Bunu daha önce kimseye vermemişti.
Babanın sözünü duydun: Kilidi güvenli yapan, anahtarı kime verdiğin.
[kilit=kapali] Sen çocukken iki anahtarı da kendine saklamıştın. Karşındaki adam bunu yapmıyordu.
? Grant'e hayır derim. Dost dediğime ihanet etmem. -> illegal2_sadik ; dost+2 saygi+1 sadik silas.g+3 grant.g-2
? Grant'le gizlice anlaşırım. Hedef sadece Kane. -> illegal2_kostebek ; vicdan+1 kostebek grant.g+2 iz:sir iz:ihanet
? Fotoğrafları Simon'a gösterir, payımı artırırım. -> illegal2_pay ; para+1500 vicdan-1 hirs silas.g-2 silas.a-1

# illegal2_sadik
grant: Pişman olacaksın.
ben: Belki. Ama aynaya bakabileceğim.
@bg garaj
Akşam olanı Simon'a anlattın.
silas: Söylemesen bilmezdim. Söyledin. Bunu unutmam.
-> t_illegal

# illegal2_kostebek
Artık iki telefonun vardı. Biri çaldığında ötekinden korkuyordun.
-> t_illegal

# illegal2_pay
silas: Akıllısın. Fazla akıllı insanlar yalnız ölür, bunu da bil.
-> t_illegal

# avukat1
@ch Bölüm 7, avukat yolu | Tozlu Büro
@bg buro
Tabelaya adını kendin yazdın. Harfler biraz yamuktu.
tommy(mutlu): Sekreter lazım mı? Yazım kötü ama sesim gür.
ben: Bu ne işe yarar?
tommy: Alacaklılar gelince "avukat yok" derim. Bu konuda çok tecrübeliyim.
İlk davan Tommy'nin kendisi oldu. Kane'in deposundan annesi için ilaç almıştı. Savcı iki yıl istiyordu.
@bg mahkeme
Hâkim sana baktı. Boğazın kurudu. Sonra babanın sözü aklına geldi: "İnsan verdiği sözle ölçülür, bir de kimse bakmazken yaptığıyla."
? Suçu kabul eder, nedenini anlatırım. -> avukat1_durust ; vicdan+2 tommydost tommy.g+2 iz:yardim
? Delildeki usul hatasından davayı düşürürüm. -> avukat1_usul ; saygi+2 tommydost tommy.g+2 iz:yardim
? Savcıyla kapı arkasında pazarlık yaparım. -> avukat1_pazarlik ; para+500 dost-1 tommyhapis tommy.g-3 tommy.a-2

# avukat1_durust
Salon sessizdi. Hâkim dosyayı kapattı.
hakim: Hapis yok. Üç ay kamu hizmeti. Annenin ilacını da bundan sonra eczaneden al.
Tommy üç ay boyunca kasabanın bütün banklarını boyadı ve annesinin yanında kaldı.
-> yakin_avukat1

# avukat1_usul
Dosya on dakikada çöktü.
hakim: Delil usulsüz toplanmış. Dava düşmüştür.
Kasaba o gün senin ne işe yaradığını öğrendi.
-> yakin_avukat1

# avukat1_pazarlik
Altı ay. Kötü bir anlaşma değildi. Tommy giderken sana bakmadı.
-> yakin_avukat1

# yakin_avukat1
@bg buro
Gece 23.00'te hâlâ dosya okuyordun. Kapı çalınmadan açıldı. Mady'nin elinde bir tencere vardı.
vera: Işığın üç gecedir sönmüyor. Bar kapandı, çorba kaldı. Ziyan olmasın.
Masanın öbür ucuna oturdu. Bir dosyayı kendine çekti, izin istemedi.
vera: Burada tarih yanlış. Kane bu tarlayı aldığında satan adam iki aydır mezardaydı.
ben(saskin): Bunu nereden biliyorsun?
vera(uzgun): Cenaze yemeğini ben yaptım. Bu kasabada herkes bana içini döker, sonra unuttuğumu sanır.
Yıllar önce hukuk okumak istemişti. Kabul mektubu gelmişti. Aynı hafta evlenmişti.
? "Yarın akşam yine gel. Sana ihtiyacım var." -> yakin_avukat1b ; vera.g+2 vera.a+2 vera.r+1 delil tepki=yakin_avukat11
? "O mektubu hiç sakladın mı?" -> yakin_avukat1b ; vera.g+3 vera.r+2 vicdan+1 tepki=yakin_avukat12
? "Müvekkil sırrı bu. Okumaman gerekirdi." -> yakin_avukat1b ; saygi+1 vera.s+1 vera.a-1 tepki=yakin_avukat13

# yakin_avukat1b
[tepki=yakin_avukat11] vera(mutlu): Bana en son kim böyle dedi, hatırlamıyorum. Gelirim.
[tepki=yakin_avukat12] Cüzdanından katlanmış, kenarları yıpranmış bir kâğıt çıkardı. On beş yıldır yanında taşıyormuş.
[tepki=yakin_avukat13] vera: Haklısın. Bir dahaki sefere okuduğumu belli etmem.
Ertesi akşam yine geldi. Sonraki akşam da. Büronun ikinci sandalyesi artık onundu.
[s_aksam_bar] vera(mutlu): O gece barda ne istediğimi sormuştun ya. Kimse sormaz. O yüzden buradayım.
-> avukat2

# avukat2
@bg buro
Müvekkiller geç ödüyordu ama ödüyordu. Kenara 1.000 dolar koymuştun.
@set para+1000
Kane kapıdan girince odanın havası değişti. Masana bir çek bıraktı. Üzerinde sıfırlar vardı.
kane: Çiftçiler beni su için dava edecek. Seni istiyorlar. Ben de seni istiyorum. Ben daha çok ödüyorum.
? Çeki yırtarım. Çiftçilerin avukatıyım. -> avukat2_yirt ; vicdan+2 delil walt.g+2 june.g+2 kane.a-3
? Çeki alırım. İdealler kira ödemiyor. -> avukat2_al ; para+6000 vicdan-2 rusvet walt.g-3 june.g-3 vera.g-1 kane.a+2 iz:ihanet
? "Düşüneyim" der, onu konuştururum. -> avukat2_konus ; saygi+1 delil kane.a-1

# avukat2_yirt
walt(mutlu): Sana verecek paramız yok evlat. Sebze, yumurta, ne varsa getiririz.
O kış kapının önünde her sabah bir sepet buldun.
-> t_avukat

# avukat2_al
Yeni takım elbise üstüne tam oturdu. Çeki aldığın bir günde duyuldu. Kasabada kimse selam vermedi.
-> t_avukat

# avukat2_konus
Kane kendini beğenen her insan gibi fazla konuştu. Çekmecedeki kayıt cihazı ise hiç konuşmadı.
-> t_avukat

# ciftci1
@ch Bölüm 7, çiftçi yolu | Toprak
@bg ciftlik
Sabah 05.00'te kalktın. June senden önce kalkmış, hayvanlara bakıyordu.
june(mutlu): Çiftlikte ilk hafta zordur. Şikâyet etmezsen ikinci hafta kahve de var.
Bahara kadar sırtın sertleşti, uykun düzeldi. Sonra bir sabah kuyudan bulanık su geldi. Kane yukarıdan yeni bir sondaj açmıştı.
walt(kizgin): Tüfeğimi getirin! Şu orospu çocuğu toprağımdan çıkacak!
? Komşu çiftçileri toplarım. Birlikte güçlüyüz. -> ciftci1_birlik ; dost+2 birlik walt.g+1 june.g+1 vera.a+1
? Gece gidip sondajı bozarım. -> ciftci1_sabotaj ; saygi+2 vicdan-1 sabotaj walt.a+1 june.g-1 kane.a-3
? Su örneği alır, belge toplarım. -> ciftci1_belge ; vicdan+1 delil daniel.a+1

# ciftci1_birlik
On iki aile Mady'nin barında toplandı. İlk toplantıda sadece kavga ettiler. İkincide keki kimin getireceğine karar verdiler. Üçüncüde birlik oldular.
-> yakin_ciftci1

# ciftci1_sabotaj
Sondaj üç hafta sustu. Kane susmadı. Ahırın bir gece yandı, hayvanları son anda çıkardınız. Yeni ahırı bütün aile birlikte bir ayda kurdunuz.
-> yakin_ciftci1

# ciftci1_belge
daniel: Sonuç temiz değil. Suda kimyasal var. Bunu imzalarım, mahkemede de söylerim.
-> yakin_ciftci1

# yakin_ciftci1
@bg ciftlik_gece
@muzik ask
Sulama nöbeti sabaha kadar sürüyordu. June kamyonetin kasasına battaniye sermişti.
june: Şehirde iki yıl bir veteriner kliniğinde çalıştım. Bütün gün süs köpeklerinin tırnağını kestim. Burayı özledim.
ben: Neden döndün?
june(uzgun): Dedem telefonda "iyiyim" dedi. O adam hep bir yerinden şikâyet eder. İyiyim diyorsa kötüdür.
Yıldızları saymaya çalıştı, on yedide karıştırdı.
Omzunu omzuna yasladı.
? "On sekiz," derim. Saymaya devam ederim. -> yakin_ciftci1b ; june.r+2 june.g+1 dost+1 tepki=yakin_ciftci11
? "Dedeni yalnız bırakmadın. O yeter." -> yakin_ciftci1b ; june.a+3 june.g+1 tepki=yakin_ciftci14
? "Sen varken kimse yalnız kalmaz." -> yakin_ciftci1b ; june.r+2 june.a+2 vicdan+1 tepki=yakin_ciftci12
? Suyu kontrol etmeye kalkarım. -> yakin_ciftci1b ; saygi+1 june.s+1 june.r-1 tepki=yakin_ciftci13

# yakin_ciftci1b
[tepki=yakin_ciftci11] june: On dokuz. Yirmi. Şunu iki kere saydık. Olsun, baştan başlarız.
[tepki=yakin_ciftci12] Cevap vermedi. Elini battaniyenin altında buldu, parmaklarını seninkilere geçirdi.
[tepki=yakin_ciftci14] june: Sağ ol. Bunu ona söyleme, şımarır.
[tepki=yakin_ciftci13] june: Su kaçmaz. Ama sen kaçıyorsun, fark ettim.
Sabah Walt kamyoneti buldu. İçinde iki kişi, bir battaniye.
walt: Tarla sulanmış. Fazlasını sormuyorum. Kahve içeride.
june(mutlu): Yüzün kıpkırmızı. Güneş daha doğmadı bile.
-> ciftci2

# ciftci2
@bg ciftlik_gece
Walt yevmiyeni hiç aksatmadı. Kenara 900 dolar koymuştun.
@set para+900
Kane bu kez yalnız geldi. Şapkası elindeydi.
kane: Walt ölünce borçları sana kalacak. Bana şimdi sat, zengin git. Kimse seni suçlamaz.
? "Bu toprak satılık değil." -> ciftci2_hayir ; vicdan+1 saygi+1 walt.a+1 kane.a-1
? Walt'a söylemeden ön anlaşma imzalarım. -> ciftci2_sat ; para+6000 dost-1 vicdan-1 rusvet kane.a+1 iz:sir iz:ihanet
? Teklifi masada Walt ve June'a okurum. -> ciftci2_anlat ; dost+1 vicdan+1 walt.g+3 june.g+2

# ciftci2_hayir
kane: Baban da "hayır" kelimesini severdi.
Walt verandadan her şeyi duymuştu. Başını salladı, bir şey demedi.
-> t_ciftci

# ciftci2_sat
İmza üç saniye sürdü. Walt o akşam sana en büyük bifteği verdi. Lokmalar boğazında kaldı.
-> t_ciftci

# ciftci2_anlat
walt: Yıllardır kimse bana bir şeyi önce sormamıştı.
june(mutlu): Dedemi ağlattın. Bunu en son nineme evlenme teklif ederken yapmış.
-> t_ciftci

# polis4
@bg yol_gece
Cuma gecesi bir cip çizgiyi aşıp durdu. Önünde ezilmiş bir bisiklet vardı. Yolun kenarında dizini tutan bir çocuk oturuyordu.
Direksiyonda Kane vardı. Nefesi viski kokuyordu.
kane: Çocuk iyi. Bisikletin parasını veririm. Sen de evine git, uzun bir gün olmuştur.
? Kelepçeyi takarım. "Bu gece hücrede uyuyacaksın." -> polis4_son ; kanegece=hucre saygi+2 grant.g+2 kane.a-2
? Ceza yazar, araba anahtarını alırım. -> polis4_son ; kanegece=ceza vicdan+1 grant.g+1
? Çocuğu eve götürürüm. Kane'e dokunmam. -> polis4_son ; kanegece=birak saygi-1 iz:sir

# polis4_son
@bg serif
[kanegece=hucre] Sabah üç avukat geldi ve Kane çıktı. Ama kasaba onu parmaklığın arkasında görmüştü. Pete o gün dükkânında ıslık çaldı.
[kanegece=hucre] grant(mutlu): Sabaha kadar uyumadı. Ben de uyumadım. Karşısına oturup kahve içtim.
[kanegece=ceza] Kane eve altı kilometre yürüdü. Cezayı ertesi gün bozuk parayla ödedi. Bir kova dolusu.
[kanegece=ceza] grant(mutlu): Say dedim. Tek tek. İki saat sürdü. Hayatımın en güzel iki saatiydi.
[kanegece=birak] Çocuk arabada sana sordu: "O adamdan korkuyor musun?" Cevap vermedin.
[kanegece=birak] grant(uzgun): Raporda "bisiklet kazası" yazıyor. Bu kasabada o kelimeyi kullanırken iki kere düşün.
-> polis5

# polis5
@bg kasaba_gece
İki hafta sonra bir kız çocuğu kayboldu. Adı Lucy'ydi, yedi yaşındaydı. Hava soğuyordu.
dana: Ya dereye gitti ya eski maden yoluna. İki kişiyiz, vaktimiz az. Nereden başlayalım?
? Dereye bakarım. Çocuklar suya gider. -> polis5_bul ; kayipkiz=dere vicdan+1
? Maden yoluna bakarım. -> polis5_bul ; kayipkiz=maden saygi+1
? Bütün kasabayı uyandırırım. -> polis5_bul ; kayipkiz=herkes dost+2

# polis5_bul
@off
[kayipkiz=dere] Lucy'yi derenin kenarında buldun. İki büklüm oturuyordu. Susamış, dereden içmişti.
[kayipkiz=maden] Lucy'yi paslı bir varilin yanında buldun. Varilden sızan suyla ellerini yıkamış, sonra yüzünü.
[kayipkiz=herkes] Kırk fener aynı anda yandı. Lucy'yi dere kenarında Walt buldu, sen taşıdın. Dereden su içmişti.
@bg klinik
daniel(uzgun): Midesini yıkadım. Yaşayacak. Ama bu suyu içen ilk çocuk değil, son çocuk da olmayacak.
daniel: Raporu bu kez iki kopya yazacağım. Biri sende dursun. Benimkiler kayboluyor.
@set delil
-> yakin_daniel

# illegal5
@bg yol_gece
Kane'in bir kamyonunu daha durdurdunuz. Bu kez içinden peynir çıkmadı. Kutu kutu ilaç vardı: serum, antibiyotik, insülin.
silas: Şehirde bunu kapışırlar. Senin payın bin iki yüz dolar. Ya da klinik iki sokak ötede. Seç.
? Hepsini kliniğe bırakırım. -> illegal5_son ; ilac=klinik vicdan+2 daniel.g+4 daniel.a+2 iz:yardim
? Satarız. İş iştir. -> illegal5_son ; ilac=sat para+1200 vicdan-2 iz:sir
? Yarısı kliniğe, yarısı şehre. -> illegal5_son ; ilac=yari para+600 daniel.g+2

# illegal5_son
@bg klinik
[ilac=klinik|yari] Kutuları gece yarısı arka kapıya dizdin. Son kutuda kapı açıldı. Daniel elinde bir süpürge sapıyla duruyordu.
[ilac=klinik|yari] daniel(saskin): Hırsız sandım! Dur, hırsızsın zaten. Ama hırsızlar götürür, sen getiriyorsun.
[ilac=yari] daniel: İnsülin eksik. Kutunun üstünde sayısı yazıyor. Sormuyorum. Getirdiğin için teşekkür ediyorum.
[ilac=sat] Ertesi hafta kliniğin önünden geçerken Daniel seni çağırdı. Tommy'nin annesi içerideydi. İlacı bitmişti.
[ilac=sat] daniel(uzgun): Bir kamyon ilaç kaybolmuş. Kimseyi suçlamıyorum. Yalnız altı saattir telefonla ilaç arıyorum, haberin olsun.
[ilac=sat] -> illegal5_pay
-> yakin_daniel

# illegal5_pay
Payının yarısı iki kutu insülin ederdi. Elin cebindeydi.
? Parayı masaya bırakırım. "Bunu kullan." -> yakin_daniel ; para-600 vicdan+2 daniel.g+2 iz:yardim
? Elimi cebimden çıkarmam. -> illegal4 ; saygi-1 iz:sir

# avukat5
[rusvet] -> avukat4
@bg klinik
Su davası için bir doktorun imzası gerekiyordu. Daniel raporu üç kez yazdı, üçünü de yırttı.
daniel(uzgun): İmzalarsam Kane kliniğin kirasını artırır, kapatırım. İmzalamazsam on bir çocuk var. Neden bu kadar zor geliyor bana?
? "Korkman normal. Yine de imzala." -> avukat5_son ; rapor=imza delil daniel.s+1
? "İmzalama. Başka bir yol bulurum." -> avukat5_son ; rapor=yok daniel.g+3
? "Kirayı ben öderim. 1.000 dolar." -> avukat5_son ; rapor=kira delil para-1000 daniel.g+3 daniel.a+3 iz:yardim ; para>=1000

# avukat5_son
[rapor=imza] Kalemi aldı, imzaladı ve kâğıdı hemen sana uzattı. "Çabuk al," dedi. "Fikrimi değiştirmeden."
[rapor=yok] daniel: Bana kızmanı bekliyordum. Kızmadın. Şimdi kendime ben kızıyorum.
[rapor=yok] İki gün sonra rapor kapının altından büroya itildi. İmzalıydı. Üstünde bir not vardı: "Uyuyamadım. D."
[rapor=yok] @set delil
[rapor=kira] daniel(saskin): Avukatlar para alır sanıyordum. Sen veriyorsun. Emin misin, okulu bitirdin mi?
[rapor=kira] İmzaladı. O ay klinik ilk kez kirayı gününde ödedi.
-> yakin_daniel

# ciftci5
@bg ciftlik
Bir sabah iki buzağı yerdeydi. June dizlerinin üstünde, kulağı birinin göğsünde bekliyordu.
june(uzgun): Su. Yine su. Birine yetişirim, ikisine yetişemem. Daniel'ı çağırdım.
Daniel insan doktoruydu ama çantasıyla koşarak geldi.
daniel: Buzağının nabzı nereden alınır, bilen var mı?
? June'un yanına çökerim. "Ne yapayım, söyle." -> ciftci5_son ; buzagi=june june.r+2 june.a+2
? Daniel'a yardım ederim. "Boynundan. Göstereyim." -> ciftci5_son ; buzagi=daniel daniel.r+2 daniel.a+2
? Kuyuyu kapatmaya koşarım. Öbürleri de içmesin. -> ciftci5_son ; buzagi=kuyu walt.g+3 vicdan+1

# ciftci5_son
[buzagi=june] İki saat uğraştınız. June'un buzağısı ayağa kalktı ve ilk iş olarak onun saçını çiğnedi. Öbürü akşama kadar dayandı.
[buzagi=daniel] Daniel'ın elleri titriyordu ama nabzı buldu. Öğlene doğru buzağı ayağa kalktı. June'unki kalkamadı.
[buzagi=kuyu] Kuyunun ağzını tahtayla kapattın. Döndüğünde bir buzağı ayaktaydı, öbürü değildi. Ahırdaki on dört hayvan o gün o sudan içmedi.
june(uzgun): Birini kurtardık. Dedem bunu hep böyle sayar: önce kurtardıklarını.
Akşam Daniel'ı kliniğe sen götürdün. Yol boyunca üstündeki samanları topladı.
-> yakin_daniel

# yakin_daniel
@bg klinik
@muzik ask
Klinik boşaldığında gece yarısını geçmişti. Daniel lavaboya yaslandı, gözlerini ovuşturdu.
daniel: Bütün gün kimseye "bilmiyorum" demedim. Sana diyeyim. Bu kasabaya yetiyor muyum, bilmiyorum.
Aynı kâğıda uzanmıştınız. Eli elinin üstünde kaldı. İkiniz de bunu biraz geç fark ettiniz.
? Onu öperim. Bu gece eve gitmem. -> yakin_daniel2 ; flort=daniel daniel.r+4 ; !flort
? "Bunu bir akşam yemeğinde konuşalım mı?" -> yakin_daniel2 ; flort=daniel danielyavas daniel.r+2 daniel.g+2 ; !flort
? "Hayatımda biri var. Bilmeni isterim." -> yakin_daniel2 ; daniel.g+2 vicdan+1 tepki=da1 ; flort !flort=daniel
? "Yetiyorsun. Bunu bir arkadaşın olarak söylüyorum." -> yakin_daniel2 ; daniel.a+3 daniel.g+1 tepki=da2 ; !flort=daniel
? "Yetiyorsun. Bana da iyi geliyorsun." Bu gece kalırım. -> yakin_daniel2 ; danielyine daniel.r+2 daniel.g+2 ; flort=daniel
? "Gel, bu gece yalnız oturalım." -> yakin_daniel2 ; danielotur daniel.a+2 daniel.g+2 ; flort=daniel

# yakin_daniel2
[danielyine] @bg sahne_ask_klinik
[danielyine] @muzik ask
[flort=daniel !danielyavas !danielyine !danielotur] @bg sahne_ask_klinik
[flort=daniel !danielyavas !danielyine !danielotur] @muzik ask
[danielyine] daniel(mutlu): Bunu duymaya ihtiyacım varmış. Kapıyı kilitliyorum. Bu gece kimse hastalanmasın.
[flort=daniel !danielyavas !danielyine !danielotur] daniel(saskin): Bunu beklemiyordum. Yani umuyordum. Ama olacağına inanmıyordum.
[danielyine] Lambayı kıstı. Çalan telefonu ilk kez açmadı.
[flort=daniel !danielyavas !danielyine !danielotur] Kapıyı kilitledi, lambayı kıstı. Sokaktan bakan biri kliniğin o gece erken kapandığını sanırdı.
[danielotur] daniel(mutlu): Oturalım. Yalnız ben uyuyakalırsam uyandırma. Üç gündür ilk kez istiyorum.
[danielotur] On dakika dayandı. Başı omzuna düştü, gözlüğünü sen çıkardın. Sabaha kadar kapı hiç çalmadı.
[danielyavas] daniel(mutlu): Yemek mi? Oturarak mı? Dört yıldır ayakta yiyorum. Olur.
[danielyavas] Pazar akşamı yediniz. Çorbanın yarısında bir hasta geldi. Döndüğünde seninkini ısıtmıştı, kendi çorbasını değil.
[tepki=da1] daniel: Söylediğin iyi oldu. Elimi çekiyorum. Bak, çektim.
[tepki=da2] daniel(mutlu): Tamam. Bunu duymak iyi geldi.
[!flort=daniel] daniel: Kahve yapayım, sonra eve git. Doktor tavsiyesi.
[is=polis] -> festival
[is=illegal] -> illegal4
[is=avukat] -> avukat4
-> ciftci4

# festival
@ch Bölüm 8 | Panayır Gecesi
@bg panayir
Sandy yılda bir gece güzelleşirdi. Işıklar, kızarmış hamur kokusu, akortsuz bir orkestra.
ryan(mutlu): Çölün ortasında yaşıyorsun ve bana bir kaktüs bile yollamadın!
samuel: Yedi saat yol geldik. Altısında şarkı söyledi.
Onları ne kadar özlediğini görünce anladın.
[resim=dost] ryan(mutlu): Tommy söyledi, çatıdaki resmimiz odanda aynadaymış. Bir şey demeyeceğim, ağlarım.
[resim=dost] @olay ryan.a+1 samuel.a+1 | Resimlerini odanda sakladığını Tommy'den öğrendiler.
[s_kane_kurek] walt: Bu da elinde kürekle Kane'in önüne dikilen. Ben kırk yıldır söylüyorum, o ilk gününde yaptı.
[s_kane_konus] walt: Bu da Kane'e kanun okuyan. Adamın yüzünü görecektiniz.
[s_kane_sus june.g<0] June yanından geçerken selam verdi ama durmadı. İlk günü unutmamıştı.
[s_bar_kavga] vera: Kaşındaki iz yakışmış. Aynanın parasını hâlâ ödemedin.
[amilakapi] @kisi amila
[amilakapi] Sonra kalabalığın içinde mavi bir saç gördün. Kim olduğunu hemen anladın.
[amilakapi mavi=aldatti] amila(uzgun): Ryan'a yalvardım, söyledi. Affet demeye gelmedim. Özür dilemeye geldim.
[amilakapi mavi=ayrildi] amila: Ryan söyledi yerini. Ona kızma. İyi misin diye bakacaktım, o kadar. İyi görünüyorsun. Sinir bozucu.
[amilakapi mavi=dost] amila(mutlu): Sana sürpriz yapalım dediler, ben de arabaya atladım. Altı saat Ryan'ın şarkısını dinledim. Bana borçlusun.
[amilakapi mavi=uzak] amila(mutlu): İki yıl dedim ama iki yıl çok uzunmuş. Üç günlüğüne geldim. Yüzüne bakmaya.
[amilakapi mesaj=yok] amila: Bu arada, mesajıma cevap vermedin. Kızmadım. Yalnız bir hafta boyunca telefona bakıp durdum, bil diye söylüyorum.
[amilakapi] @set amilageldi
[amilakapi resim=amila] amila: Motelde Tommy'yle konuştum. Resmimiz çekmecendeymiş. Hâlâ sakladığını bilmiyordum.
[amilakapi resim=amila] @olay amila.r+1 | Resminizi hâlâ sakladığını Tommy'den öğrendi.
[amilakapi !amiladost !ilk=logan] Bileğinde bir saç lastiği vardı. Yıllar önce lavaboda unuttuğun lastik.
[amilakapi !amiladost ilk=logan] Bileğinde bir saç lastiği vardı. Seninkiydi. Yıllar önce lavaboda unuttuğun lastik.
@off
Orkestra yavaş bir parçaya geçti. Bütün kasaba ortaya çıktı.
[yemin] Amila'dan sonra kendine ettiğin yemin geldi aklına: Bir daha kimseye âşık olmayacaktın.
[mavi=uzak] Amila sana elini uzatmadı. Senin uzatmanı bekliyordu.
Dansa kimi kaldırıyorsun?
? June. Elinde pamuk şeker, saçında saman. -> ask_june ; ask=june eski=june guven+3 june.r+5
? Mady. Barın arkasında yalnız. -> ask_vera ; ask=vera eski=vera guven+3 vera.r+5
? Dana. Nöbette olduğunu söylüyor ama ayağıyla ritim tutuyor. -> ask_dana ; ask=dana eski=dana guven+3 dana.r+5
? Daniel, kasabanın doktoru. Nöbetten yeni çıkmış, gözlüğü yamuk. -> ask_daniel ; ask=daniel eski=daniel guven+3 daniel.r+5 ; cins=k
? Daniel, kasabanın doktoru. Nöbetten yeni çıkmış, saçı dağınık. -> ask_daniel ; ask=daniel eski=daniel guven+3 daniel.r+5 ; !cins=k
? Amila. Aramızda hâlâ konuşulmamış şeyler var. -> ask_amila ; ask=amila eski=amila guven+3 amila.r+4 ; amilakapi
? Kimseyi. Yeminim yemin. -> ask_yok ; ask=yok saygi+1 ; yemin
? Kimseyi. Bu gece yalnız da güzel. -> ask_yok ; ask=yok saygi+1 ; !yemin

# ask_june
@muzik ask
june(mutlu): Ayağıma basarsan bir hafta ahırı sen temizlersin.
Güldün. Uzun zamandır böyle gülmemiştin. Şarkı bitti ama elini bırakmadı.
june: Ben kaçak dövüşmem. Seversem söylerim. Sen de bana yalan söyleme, yeter.
-> ask_soru

# ask_vera
@muzik ask
vera: Bu kasabada benimle dans edenin adı çıkar.
ben: Adım zaten çıktı.
vera(mutlu): Kocam beni borçla bıraktı, bu barı tırnağımla geri aldım. Kurtarılmaya ihtiyacım yok. Yanımda durulmasına belki.
-> ask_soru

# ask_daniel
@muzik ask
daniel(saskin): Ben mi? Ben dans edemem. Tıbben belgelenebilir.
Gerçekten edemiyordu. İki tur sonra ikiniz de gülmekten duramadınız.
daniel(mutlu): Bütün gün insanlara "geçecek" diyorum. Bunu bugün ilk kez kendime de söyledim.
-> ask_soru

# ask_amila
@muzik ask
[mavi=aldatti] @olay ryan.g-1 | Seni aldatan kişiye geri döndün, yanında o vardı.
[mavi=aldatti] amila: Bunu hak etmiyorum.
[mavi=aldatti] ben: Hak etmek değil bu. Denemek.
[!mavi=aldatti !amiladost] amila(mutlu): Çamaşırhaneyi hatırlıyor musun? Makine sıkmaya geçmişti.
[!mavi=aldatti !amiladost] ben: Hatırlıyorum. Gürültüden hiçbir şey duymamıştık.
[amiladost] amila(mutlu): Bir akşam çamaşırhanede seni öpecektim. "Arkadaş kalalım" demiştin. Şimdi dansa kaldırdın. Kafam karıştı.
[amiladost] ben: Benimki de.
[mavi=uzak] amila: Sözleşmeyi bozdum. İki yılı bekleyemedim. Duvarımı göster bana.
[!amiladost] amila(uzgun): Bu kez kaçmayacağım. Sen de susup içine kapanma. Bir şey olursa bana söyle.
Ryan uzaktan sana baktı, kaşını kaldırdı, sonra başını salladı.
-> ask_soru

# ask_yok
[mavi=uzak] amila(uzgun): Bana bile mi? İki yıl beklerim demiştim. Demek bekleyen bir tek benmişim.
[mavi=uzak] @olay amila.r-2 amila.q+2 | Seni görmeye geldi, onu dansa kaldırmadın.
ryan(mutlu): O zaman bizimle dans edeceksin.
Üç yetişkin insan pistte utanç verici hareketler yaptı. Hayatının en iyi gecelerinden biriydi.
-> flort_hesap

# ask_soru
[mavi=uzak !ask=amila] Amila sizi pistin kenarından izledi. Sonra bardağını bir masaya bıraktı ve gitti. Ona hiçbir şey söylememiştin.
[mavi=uzak !ask=amila] @olay amila.g-4 amila.r-2 iz:ihanet | Seni beklerken başkasıyla dans ettin.
Gece biterken sana sordu: "Bana anlatmadığın bir şey var mı?"
? Her şeyi anlatırım. İşimi, korkumu, babamı. -> ask_dogru ; guven+2 vicdan+1 sev.r+1
? "Bazı şeyleri bilmemen daha güvenli." -> ask_yarim ; saygi+1 guven-1 iz:sir
? "Yok," derim. Yalandır. -> ask_yalan ; vicdan-1 askyalan iz:yalan

# ask_dogru
Uzun sürdü. Sözün bitince elini tuttu ve hiçbir şey söylemedi. En doğru cevaptı.
-> ask_karar

# ask_yarim
Başını salladı. Ama o günden sonra soruları daha dikkatli seçti.
-> ask_karar

# ask_yalan
İnandı. Seni en çok bu rahatsız etti.
-> ask_karar

# ask_karar
Işıklar tek tek sönmeye başladı. Orkestra toplanıyordu ama {sev} hâlâ karşındaydı.
[ask=june] june: Bu dans neydi? Kasabaya gösteri miydi, yoksa bana bir şey mi söylüyorsun?
[ask=vera] vera: Dans bitti. Yarın gündüz gözüyle de yanımda duracak mısın, yoksa bu gecelik miydi?
[ask=daniel] daniel: Ben işaretlerden anlamam, açık sorayım. Biz şimdi neyiz?
[ask=dana] dana: Sorguda lafı dolandırmam, burada da dolandırmayayım. Biz neyiz?
[ask=amila mavi=uzak] amila: İki yıl telefonda konuştuk. Şimdi karşındayım. Hâlâ sevgili miyiz?
[ask=amila amiladost] amila: Yıllar önce "arkadaş kalalım" demiştin. Şimdi ne diyorsun?
[ask=amila !mavi=uzak !amiladost] amila: Bir dansla barışmış sayılmayız. Yeniden denemek istiyor musun? Bunu senden duymam lazım.
? "Sevgilim ol. Kimseden saklamayalım." -> ask_evet ; yavas=tamam sev.r+3 guven+2
? "Senden hoşlanıyorum ama acele etmeyelim." -> ask_yavas ; yavas=evet sev.r+1 sev.s+1
? "Güzel bir danstı. Arkadaş kalalım." -> ask_arkadas ; sev.r-4 sev.s+1

# ask_evet
[ask=june] june(mutlu): Söyledin, duydum. Geri alamazsın.
[ask=vera] vera(mutlu): Yarın bütün kasaba bunu konuşur. Konuşsunlar. Bara müşteri gelir.
[ask=daniel] daniel(mutlu): Evet. Yani tamam. Yani evet. Bir kere söylesem yeterdi, değil mi?
[ask=dana] dana(mutlu): Kayda geçti o zaman. Bütün orkestra da şahit.
[ask=amila amiladost] amila(mutlu): Yıllar sürdü ama söyledin. Tamam. Evet.
[ask=amila !amiladost] amila(mutlu): Tamam. Ama bu kez canımızı sıkan her şeyi konuşacağız. Söz mü?
Elini tuttun. Meydandan herkesin önünde, el ele geçtiniz.
-> flort_hesap

# ask_yavas
[ask=june] june: Olur. Ama ben merak ederim. Merak edince de sorarım, haberin olsun.
[ask=vera] vera(mutlu): Acelesi olan herkesten bıktım zaten. Yavaş olsun.
[ask=daniel] daniel(mutlu): İyi. Ben de hızlı şeylerde kötüyüm. Dansımı gördün.
[ask=dana] dana: Bana uyar. Kimseyi kolay kolay bu kadar yaklaştırmadım.
[ask=amila] amila: Peki. Bir kahveyle başlarız. Gerisine sonra bakarız.
O gece kimse adını koymadı. Kapısına kadar yürüdünüz, iyi geceler dediniz, ikiniz de hemen gitmediniz.
-> flort_hesap

# ask_arkadas
[ask=june] june(uzgun): Dürüst oldun, kızmıyorum. Ama yarın ahıra uğrama. Öbür gün uğra.
[ask=vera] vera: Açık konuştun. Kadehin yine benden. Yalnız bu gece değil.
[ask=daniel] daniel(uzgun): Anladım. Arkadaş iyidir. Burada pek arkadaşım yok zaten.
[ask=amila] amila(uzgun): Arkadaş. Zor olacak. Yine de yalan söylemenden iyidir.
Elini bıraktı. Gülümsedi ama gülümsemesi kısa sürdü. Eve tek başına yürüdü.
[ask=dana] dana(uzgun): Anladım. Yarın sana normal davranırım. Davranmaya çalışırım.
[ask=june] @set arkadas=june
[ask=vera] @set arkadas=vera
[ask=daniel] @set arkadas=daniel
[ask=dana] @set arkadas=dana
[ask=amila] @set arkadas=amila
@set ask=yok
-> flort_hesap

# flort_hesap
[!flort] -> ryan_borc
[flort=vera arkadas=vera] -> ryan_borc
[flort=june arkadas=june] -> ryan_borc
[flort=daniel arkadas=daniel] -> ryan_borc
[flort=dana arkadas=dana] -> ryan_borc
[flort=vera ask=vera] -> ryan_borc
[flort=june ask=june] -> ryan_borc
[flort=daniel ask=daniel] -> ryan_borc
[flort=dana ask=dana] -> ryan_borc
@bg kasaba_gece
Işıklardan uzaklaştığında biri kolunu tuttu. {giz}. Panayır boyunca seni izlemişti.
[!ask=yok] giz(uzgun): O geceden sonra panayırda beni kaldırırsın sanmıştım. Ayakkabı bile almıştım.
[ask=yok !arkadas] giz: Kimseyle dans etmedin. Benimle de. Kasabadan mı saklıyorsun, kendinden mi?
[ask=yok arkadas] giz: {seve} arkadaş kalalım demişsin, duydum. Peki ya biz? Bana da mı aynısını söyleyeceksin?
[!ask=yok] {sev} otuz metre ötede ceketini arıyordu.
? "Sana yalan söylemeyeceğim. Onu seçtim." -> ryan_borc ; vicdan+1 saygi+1 giz.r-4 giz.s+3 giz.g+1 flort_bitti tepki=fl1 ; !ask=yok
? "Bu, aramızdakini değiştirmez. Kimsenin bilmesi gerekmiyor." -> flort_gizli ; ikili giz.r+2 vicdan-1 iz:ihanet iz:sir ; !ask=yok
? "Yanlış kişiyi kaldırdım. Seninle gitmek istiyorum." -> flort_degis ; ; !ask=yok
? "Kimseden saklamıyorum artık. Gel." Elini tutarım, herkesin önünde. -> flort_degis ; ; ask=yok
? "Bir geceydi. Daha fazlası değil." -> ryan_borc ; giz.r-4 giz.a-2 saygi+1 flort_bitti tepki=fl2 ; ask=yok

# flort_gizli
giz: Yani ikinci olacağım. Güzel. Hiç değilse adını koydun.
[flort=vera] vera: Barın arka kapısı 01.00'den sonra açık. Ön kapıdan gelme.
[flort=june] june(uzgun): Bana yalan söyleme demiştim. Ona söyle demek istememiştim. Neden gitmiyorum ki ben?
[flort=daniel] daniel(uzgun): Hastalarıma "bu sizi hasta eder" diyorum. Sonra gidip aynısını yapıyorum.
[flort=dana] dana(uzgun): İşim yalan söyleyenleri yakalamak. Şimdi senin yalanına ortağım.
{sev} ceketini bulmuştu. Sana el salladı. Sen de salladın.
-> ryan_borc

# flort_degis
[!ask=yok !ask=june] {sev} her şeyi uzaktan gördü. Tartışmadı. Ceketini giydi ve kalabalığın içinde kayboldu.
[ask=june] {sev} her şeyi uzaktan gördü. Tartışmadı. Pamuk şekerini bir çocuğa verdi ve kalabalığın içinde kayboldu.
[ask=june] @set biraktin=june
[ask=vera] @set biraktin=vera
[ask=daniel] @set biraktin=daniel
[ask=dana] @set biraktin=dana
[!ask=yok] @olay sev.g-6 sev.r-5 | Panayır gecesi onu dansın ortasında bıraktın.
[flort=vera] @set ask=vera eski=vera
[flort=june] @set ask=june eski=june
[flort=daniel] @set ask=daniel eski=daniel
[flort=dana] @set ask=dana eski=dana
@set guven+3 sev.r+3 yavas=tamam
sev(mutlu): Bütün kasaba bakıyor.
ben: Baksınlar.
-> ryan_borc

# ryan_borc
[tepki=fl1] giz(uzgun): Tamam. Sana kızgınım ama yalan söylemedin. İkisi aynı anda zor taşınıyor.
[tepki=fl2] giz: Bir gece. Ben de kendime öyle söylerim. Belki bir gün inanırım.
[g_ahir !ask=june !arkadas=june] @olay june.r-2 | Panayırda dans etmek için onu seçmedin.
[g_bar !ask=vera !arkadas=vera] @olay vera.a-1 | Panayırda gözü sendeydi, sen başkasına gittin.
[g_klinik !ask=daniel !arkadas=daniel] @olay daniel.a-1 | Panayırda köşede bekledi, sen fark etmedin.
@bg kasaba_gece
Panayırın sonunda Ryan'ı kaldırımda tek başına buldun. İlk kez şaka yapmıyordu.
ryan(uzgun): İşimi kaybettim. Borca girdim. Yanlış adamlara. Samuel bilmiyor.
? "Al, 1.500 dolar. Kenarda duruyordu." -> borc_ver ; dost+2 para-1500 ryandost ryan.g+3 ryan.a+2 iz:yardim ; para>=1500
? Samuel'i çağırırım. Bunu üçümüz çözeriz. -> borc_uc ; dost+1 vicdan+1 ryandost ryan.g+2 ryan.a+2 samuel.g+2 iz:yardim
? "Şu an kendi derdim bana yeter." -> borc_yok ; dost-2 ryankus ryan.g-6 ryan.a-5 samuel.a-1 iz:ihanet

# borc_ver
ryan(uzgun): Bunu geri ödeyeceğim.
ben: Bana bir kaktüs al, ödeşelim.
-> t_amila

# borc_uc
samuel(kizgin): Bana neden söylemedin?
ryan(uzgun): Çünkü bana böyle bakacaktın.
samuel(uzgun): Gel buraya, salak.
Sabaha kadar bir peçetenin üstünde bütçe yaptınız.
-> t_amila

# borc_yok
ryan: Anladım. Tamam.
Ryan olanı Samuel'e anlattı. Sabah Samuel sana uğramadan gitmişti. Ryan bir hafta sonra motelde işe başladı. Seni görünce başını sallayıp işine dönüyordu.
-> t_amila

# kule
@ch Bölüm 13 | S.C.
[ipuc>=7] -> cozum
@bg garaj
Bir sabah kapının altından bir zarf atıldı. Lydia'nın el yazısıydı.
"Kocam dün gece sarhoştu. Babanın adını söyledi. Ethan Carter kazada ölmemiş. Simon biliyor."
Garaja koştun. Babanın resmini Simon'un önüne koydun. Elindeki anahtar yere düştü.
silas(uzgun): O resmi ben çektirmiştim. Bunu sana ilk gün söylemem gerekirdi. Her sabah söyleyeceğim dedim, söyleyemedim.
ben: Söyle o zaman.
-> kule_anlat

# cozum
[!ask=yok] @bg ev_gece
[ask=yok] @bg yalniz_ev_gece
Kimsenin gelip anlatmasını beklemedin. Bir gece masayı boşalttın ve bulduğun her şeyi yan yana dizdin. Ortaya babanın resmini koydun.
[kayitcikti] Şehir arşivinden sakladığın çıktı: "Rapor: 2 sayfa. Belge bulunamadı."
[ip_kursun] Kapıdaki kurşun deliğini çizdiğin kâğıt.
[ip_varil] Üstünde "KANE MADENCİLİK" yazan paslı kapak.
[ip_rapor !ip_rapor2] "1/2" yazan rapor. İkinci sayfa hâlâ yoktu.
[ip_rapor2] Kane'in dolabından çıkan 2/2: "Göğüste tek kurşun yarası."
[ip_serif] Kane'in o yıl şerif olduğunu yazan gazete.
[ip_defter] @kisi yok
[ip_defter] Kayıp siyah defter. Kane onu hâlâ arıyordu.
[yandana] Dana'nın kayıtta duyduğu dizel motor. O yıl kasabada tek dizel araba Kane'indi.
[danaarsiv] Dana'yla arşivde bulduğunuz boş klasör. Dosya, babanın öldüğü hafta alınmıştı.
[ip_kayit] Grant'in kaydındaki ses: "Depodayım. Acele edin."
[ip_yukari] Tommy'nin annesine babanın söylediği söz: "Bir şey olursa yukarı baksınlar."
[ip_ok] Duvardaki ok. Yukarıyı gösteriyordu.
[ip_lydia] Lydia'nın peçetesi. Varil, gece, yargıç.
Üç soru vardı. İlki en eskisiydi: Resmin arkasındaki S.C. kim?
? Simon Crane. Garajın kapısındaki isim. -> cozum2 ; bildi+1
? Sam Cooper. Kasabanın eski muhasebecisi. -> cozum2 ; bildi-1
? Steve Carr. Depo kapanınca kasabadan ayrılan ustabaşı. -> cozum2 ; bildi-1

# cozum2
İkinci soru: Babam nasıl öldü?
? Kaza değildi. Onu Kane vurdu, raporu da şerif olarak kendisi yazdı. -> cozum3 ; bildi+1
? Simon yaptı. İlk günden beri benden bir şey saklıyor. -> cozum3 ; suclusimon
? Gerçekten kazaydı. Gerisi benim kuruntum. -> cozum3 ; bildi-1

# cozum3
Son soru: Yazdığı defter nerede?
? Yukarıda. Su kulesinde. -> kule_kendi ; bildi+1 bildiyer
? Depoda, toprağın altında. -> kule_kendi
? Kane çoktan buldu. -> kule_kendi

# kule_kendi
@bg garaj
Sabah garaja gittin. Bu kez soru sormadın. Bulduklarını Simon'un tezgâhına tek tek koydun.
[suclusimon] ben(kizgin): Onu sen öldürdün, piç kurusu.
[suclusimon] silas(uzgun): Hayır. Ama ölmesinin sebebi benim. İkisi arasındaki farkı on üç yıldır bulamadım.
[!suclusimon bildi>=3] ben: S.C. sensin. Babamı Kane vurdu, raporu da kendi yazdı. Defter hâlâ yukarıda, su kulesinde.
[!suclusimon bildi>=3] Simon'un elindeki anahtar yere düştü. Eğilip almadı.
[!suclusimon bildi>=3] silas(uzgun): On üç yıldır birinin gelip bunu söylemesini bekledim. O kişinin sen olmandan korkuyordum.
[!suclusimon bildi>=3] @olay silas.s+4 silas.g+3 | Gerçeği o söylemeden buldun.
[!suclusimon bildi>=3] @set saygi+2 cozdu
[!suclusimon bildi<3] ben: Bazı yerleri yanlış dizmiş olabilirim. Ama sen babamı tanıyordun ve bunu benden sakladın.
[!suclusimon bildi<3] silas(uzgun): Tanıyordum. O resmi ben çektirdim. Otur. Eksik yerleri ben söyleyeyim.
[suclusimon] @olay silas.g-3 | Onu babanı öldürmekle suçladın.
-> kule_anlat

# kule_anlat
silas(uzgun): Ethan Carter depoda gece bekçisiydi. Ben aptal bir hırsızdım. O gece beni yakaladı. "Karnın aç mı?" dedi. Sandviçini böldü.
silas: Kane o zaman şerifti. Zehirli varilleri kasabanın suyuna gömüyordu. Baban altı ay boyunca hepsini bir deftere yazdı. Tarih, plaka, isim.
silas(uzgun): Kane geldi. "Defteri ver, evine dön," dedi. Baban ne dedi biliyor musun?
ben: Hayır.
silas(uzgun): "Eve dönersem çocuğumun yüzüne nasıl bakarım?" Aynen böyle. Silahı görüyordu ve seni düşünüyordu.
Garajda yalnız lambanın vızıltısı kaldı.
silas(uzgun): Kane bana nişan aldı. Baban önüme geçti. O kurşun benimdi, {ad}. On üç yıldır babanın bana verdiği hayatı yaşıyorum.
? "Bunu neden kimseye söylemedin?" -> kule2 ; saygi+1 tepki=kule_anlat1
? Elimi omzuna koyarım. "Seni boşuna kurtarmadı." -> kule2 ; vicdan+2 dost+1 silas.a+4 tepki=kule_anlat2
? "Her gün yüzüme baktın ve sustun." -> kule2 ; dost-1 saygi+1 silas.a-3 tepki=kule_anlat3

# kule_cik
@muzik veda
@off
On basamakta ellerin terledi. Otuzda gözlerini kapattın. Kırkta bir basamak koptu ve bir an sadece rüzgâr vardı.
Aklına babanın sesi geldi: "Aşağı bakma. Elindekine bak."
@bg sahne_kule
@muzik veda
Deponun dibinde, muşamba içinde bir defter vardı. İlk sayfa hesap değildi. Mektuptu.
ethan: "{ad}. Bunu sen okuyorsan ben çatıyı yapamadım demektir. Özür dilerim."
ethan: "Yükseklikten korktuğunu biliyorum. Beş yaşında ahırın üstünden inememiştin. Seni ben indirmiştim. Bu sefer kendin ineceksin."
ethan(uzgun): "Buradan evin ışığı görünmüyor. Yine de her gece o yana bakıyorum. Annene söyle, tabağı kaldırsın."
ethan(mutlu): "Korkmadan yaşamadım. Korkarak yaptım. Aradaki fark, bir insanın bütün hayatıdır. Seninle gurur duyuyorum. Bunu yüzüne az söyledim."
Kasabanın üstünde, rüzgârın içinde, on iki yaşında ağlamadığın her şeye ağladın. Aşağıdakiler görmemiş gibi yaptı.
-> karar

# kule_tommy
Tommy sincap gibi çıktı. Defteri buldu, havaya kaldırdı, el salladı. Sonra basamak koptu.
@bg klinik
daniel(uzgun): İki kırık kaburga, bir kırık bacak. Yaşayacak. Şanslıymış.
tommy: Defteri düşürmedim ama. Gördün mü?
-> karar

# kule_birak
Elini soğuk merdivene koydun ve geri çektin. Tommy hiçbir şey demedi. Ama defter hâlâ yukarıdaydı ve bunu ikiniz de biliyordunuz.
-> karar

# karar
@bg motel
O gece annen aradı. Pazar değildi.
clara(uzgun): Simon aradı beni. Öğrendin.
[s_cam_dogru] clara: On yaşın bile yoktu, camı kırdığını söylemiştin. Doğruyu duymayı hak ediyordun.
[s_cam_yalan] clara: Küçükken camı rüzgâr kırdı demiştin. Baban o gece gülmüştü. "Korkunca yalan söylüyor, benim gibi" demişti.
[s_cam_sus] clara: Küçükken camı kırınca susmuştun. Bunu benden öğrendin. Ben de on üç yıl sustum.
ben: Biliyordun.
clara(uzgun): Kaza olmadığını biliyordum. İspatım yoktu, on iki yaşında bir çocuğum vardı. Ya bağıracaktım ya seni büyütecektim. İkisini birden yapamazdım.
ben: Bana yalan söyledin. On üç yıl.
clara(uzgun): Evet. Ve yaşadın. Yine olsa yine söylerim.
Telefonun iki ucunda da kimse kapatmadı.
[cesur] ben: Anne. Bir mektup var. Tabağı kaldırsın, demiş.
[cesur] Uzun, çok uzun bir sessizlik. Sonra bir dolap kapağı. Bir tabak sesi. On üç yıl sonra.
clara: Ev burada. İstersen dön. İstersen bitir. İkisinde de arkandayım.
? Kalırım. Bu iş burada bitecek. -> kane_masa
? Kimseye güvenmiyorum artık. Hepsini bırakırım. -> son_ihanet ; son=ihanet ; ihanet terk
? Valizi toplarım. Annemi bir daha yalnız bırakmam. -> son_montana ; son=montana clara.a+3

# kane_masa
[laura !s_vic_yuz] -> vic_yuz
@bg bar
Ertesi gün öğle vakti bar boştu. Kapıda "Kapalı" yazıyordu ama kilitli değildi. Köşedeki masada tek bir adam oturuyordu. Karşısındaki sandalye çekilmişti.
kane: Otur {ad}. Senin için de yemek söyledim.
[numara=sordu] kane: Bir gece bana "Kimsin?" diye yazdın. Karşında oturuyorum işte.
[numara=dana] kane: Gece attığım mesajı Dana'ya götürmüşsün. Bir işe yaramadı, değil mi?
[numara=sildi] kane: Gece sana bir mesaj attım, cevap yazmadın. Korktun sandım. Yanılmışım.
ben: Aç değilim.
kane: Simon konuşmuş. Er geç konuşacaktı. On üç yıl, bir adam için uzun süre.
ben: Babamı sen öldürdün.
kane: Raporda "kaza" yazıyor. O raporu ben yazdım. Bu kasabada doğru, altında benim imzam olan şeydir.
Etini kesmeye devam etti. Bıçağı tabakta hiç ses çıkarmıyordu.
? "Neden? Karnı aç bir hırsıza sandviç veren bir adamdı o." -> masa_neden ; vicdan+1
? Ayağa kalkarım. Seninle aynı masada oturmam. -> masa_kalk ; saygi+1
? "Ne istiyorsun benden?" -> masa_teklif

# masa_neden
kane: Buraya geldiğimde maden kapalıydı. Kırk evde ışık yanmıyordu. Ben açtım o madeni. Çocuklar ayakkabı giydi.
kane: Atığı uzağa taşımak pahalıydı. Biz de yakına gömdük. Baban altı ay boyunca hepsini yazdı. O defter çıksa maden bir haftada kapanırdı.
ben: Çocuklar o suyu içiyor.
kane: O çocukların babaları maaşını benden alıyor. Ben iki kötüden birini seçtim. Siz seçmediniz, geceleri rahat uyudunuz.
Söylediğine gerçekten inanıyordu. Seni en çok bu korkuttu.
-> masa_teklif

# masa_kalk
Kane parmağını kaldırdı. Kapının önündeki iki adam yana çekilmedi.
kane: Seni tutmayacaklar. Bitirince kapıyı açarlar. Baban da masadan önce kalkardı. Sonunu dinlemediği için öldü.
Ayakta kaldın. Oturmadın. O da ısrar etmedi.
-> masa_teklif

# masa_teklif
kane: Teklifim basit. Bir ev, temiz bir maaş, annenin bütün borçları. Karşılığında bu kasabadan gidiyorsun ve Simon'un anlattıklarını unutuyorsun.
[ask=june|vera|daniel|dana|amila] kane: {sev} iyi birine benziyor. İyi insanların başına kötü bir şey gelsin istemem.
[ask=yok|bitti] kane: Evde seni bekleyen kimse yok. Bunu cesaret sanma. Yalnız insanın cenazesi kısa sürer.
[gebe] kane: Kendini düşünmüyorsan karnındakini düşün.
? "Cevabım babamınkiyle aynı. Hayır." -> masa_hayir ; saygi+2 kane.a-2 masa=hayir
? "Düşünmem lazım." Zaman kazanırım. -> masa_zaman ; masa=zaman kane.q+1
? "Korkuyorsun. Yoksa bana yemek ısmarlamazdın." -> masa_korku ; saygi+1 kane.q+2 masa=korku

# masa_hayir
Kane çatalını bıraktı. Peçeteyi dörde katladı.
kane(uzgun): Yazık. Seni sevmiştim. Babanı da sevmiştim.
Kalkarken masaya iki kişilik hesabı bıraktı. Bahşişi de unutmadı.
-> is_baski

# masa_zaman
kane(mutlu): Akıllısın. Üç günün var. Dördüncü gün ben karar veririm.
Seni kapıya kadar geçirdi. Elini omzuna koydu. Dışarı çıkınca ceketini silkeledin.
-> is_baski

# masa_korku
Kane gülümsedi. Gözleri gülümsemedi.
kane(kizgin): Otuz yıldır bu kasabada kimse bana bu kelimeyi söylemedi.
ben: Arkandan söylüyorlar.
Bardağını aldı, içmeden geri koydu. Eli bardağın çevresinde bembeyaz olmuştu.
-> is_baski

# ates_walt_ic
@bg yangin
Gaza sonuna kadar bastın. Batıdaki ışığa bakmadın. Baksan geri dönerdin.
june(uzgun): Kapı sıcaktan şişti, açılmıyor! Arkada pencere var ama daracık!
İçeriden Walt'ın sesi geliyordu. Hayvanlara adlarıyla sesleniyordu, sakin sakin.
? Islak battaniyeye sarınır, kapıya yüklenirim. -> ates_walt ; saygi+1 ates=kapi
? Arka pencereyi kırar, içeri sürünürüm. -> ates_walt ; vicdan+1 ates=pencere

# ates_motel_ic
@bg motel_yangin
Motele giden yolda doğudaki ışığa bakmadın. Baksan geri dönerdin.
Zincir iki kapı koluna dolanmıştı. Asma kilidi yeniydi, etiketi bile üstündeydi.
ryan(kizgin): Kim var orada? Tommy nefes alamıyor!
ben: Benim! Kapıdan uzak durun!
? Zinciri arabaya bağlar, gaza basarım. -> ates_motel ; saygi+1 ates=zincir
? Önce yere yatmalarını söylerim. Hava aşağıda. -> ates_motel ; vicdan+1 ates=yer

# ates_iki_ic
@bg kasaba_gece
Çanın ipine asıldın. Rahibe geceliğiyle çıktı, sana bağıracaktı. Gökyüzünü gördü, ipe o da asıldı.
İnsanlar pijamalarıyla sokağa döküldü. Kırk kişi, iki ateş, bir hortum.
dana: Kim nereye gidecek? Hepsi sana bakıyor. Söyle!
? Hortum motele, kovalar çiftliğe. Orada kuyu var. -> ates_iki ; vicdan+1 ates=hortum
? Kamyoneti olan çiftliğe, yürüyen motele. -> ates_iki ; saygi+1 ates=kamyon

# kane_yikinti
[tepki=cenaze1] Kimse "ağlama" demedi. Bu kasaba en azından bunu biliyordu.
[tepki=cenaze2] dana: Ödeyecek. Ama önce sen bir lokma bir şey ye. Boş mideyle intikam alınmaz.
[tepki=cenaze3] Uzun süre öyle durdunuz. Kim kimi ayakta tutuyordu, belli değildi.
[tepki=ates_iki1] Konakta tek bir ışık yanıyordu. Sen bakınca söndü.
[tepki=ates_iki2] Kırk kişiye tek tek teşekkür ettin. Sonuncusu elini sıktı. "Asıl biz sana teşekkür ederiz," dedi.
@bg kasaba
[ryanoldu] Cenazeden dönerken Kane'in cipi meydandaydı. Bagajı battaniye ve su doluydu. Yanında bir gazeteci vardı.
[waltoldu] Cenazeden dönerken Kane'in cipi meydandaydı. Bagajı battaniye ve su doluydu. Yanında bir gazeteci vardı.
[!ryanoldu !waltoldu] Öğleden sonra Kane'in cipi meydanda durdu. Bagajı battaniye ve su doluydu. Yanında bir gazeteci vardı.
kane(uzgun): Bu kasaba ne zaman düşse ben kaldırdım. Yine kaldıracağım. Zararı ben karşılıyorum.
İnsanlar battaniyeleri aldı. Üşüyorlardı. Bazıları teşekkür etti, gözlerini yerden kaldırmadan.
Fotoğraf çekilince Kane yanına geldi, sesini alçalttı.
[masa=hayir] kane: "Hayır" demiştin. O kelimenin fiyatını gördün.
[masa=zaman] kane: Üç gün demiştim. Dördüncü gün geldi, sen hâlâ düşünüyordun.
[masa=korku] kane: Bana "korkuyorsun" demiştin. Şimdi hangimiz korkuyor?
? Herkesin önünde sorarım: "Motelin kapısını kim zincirledi?" -> yikinti_sor ; saygi+2 kane.a-1
? Battaniyeleri elinden alır, ben dağıtırım. -> yikinti_dagit ; dost+1 vicdan+1
? Kulağına eğilirim: "Seni bitireceğim." -> yikinti_fisilti ; saygi+1 vicdan-1
? "Parana gerek yok." Çatı için 2.000 dolar koyarım. -> yikinti_para ; para-2000 yikintipara dost+2 vicdan+1 iz:yardim ; para>=2000

# yikinti_sor
Meydan sustu. Gazetecinin kalemi havada kaldı.
kane: Acısı olan insan suçlu arar. Anlıyorum.
rahibe: Ben de merak ediyorum Victor. Kilit yeniydi. Kasabada kilit satan tek dükkân Pete'in.
pete: Üç tane aldılar. Faturası bende.
Kane şapkasını taktı ve gitti. Battaniyelerin yarısı bagajda kaldı. Kimse arkasından teşekkür etmedi.
-> satis

# yikinti_para
Parayı Kane'e değil, kalabalığa uzattın. Rahibe aldı, saydı ve bir deftere yazdı.
rahibe: İki bin. Adını yazayım mı?
ben: Hayır.
Arkandan biri elli dolar koydu. Sonra biri on dolar. Akşama defterin iki sayfası dolmuştu. Kane'in bagajındaki battaniyelerin yarısı orada kaldı.
-> satis

# yikinti_dagit
Her battaniyeyi verirken birinin adını söyledin. Bir yılı aşkındır bu kasabada çit çakıyor, kahve içiyor, laf dinliyordun. Hepsini biliyordun.
[tommy.g<5] tommy: Bana iki tane ver. Biri dizlerim için.
[tommy.g>=5] tommy: Adam kendi battaniyesini dağıtamadı. Hayatımda gördüğüm en güzel soygun.
Kane cipine dönerken kimse ona yol açmadı. Dolanmak zorunda kaldı.
-> satis

# yikinti_fisilti
kane(mutlu): İşte bu. Babanda olmayan şey buydu. Baban kimseye kızamazdı.
Elini omzuna vurdu. Uzaktan bakan, iki eski dost sanırdı.
O akşam aynaya bakınca Kane'in haklı olmasından korktun.
-> satis

# final_soru
Kane bir adım yaklaştı. Aranızda yalnız çölün sesi vardı.
[kopek] Yanındaki köpek öne geçti, dişlerini gösterdi. Kane durduğu yerde kaldı.
kane: Herkes bana canavar diyor. Canavar hesap tutmaz. Ben her adamın adını bilirim. Kaç çocuğu var, kime borcu var, neden korkuyor.
kane: Seni de çalıştım. Bir tek neden kaldığını bulamadım.
? "O gece ne oldu? Bir kere de senden duyayım." -> final_gece ; vicdan+1
? Öldürdüğün insanların adlarını sayarım. -> final_isim ; saygi+1
? "Adamların nerede? Neden yalnızsın?" -> final_yalniz ; saygi+1

# final_gece
kane: Simon'u vuracaktım. Hırsızın tekiydi, kimse sormazdı. Baban önüne geçti.
kane(uzgun): Bir saniye sürdü. Eve gittim, ellerimi yıkadım, raporu yazdım. "Kaza" kelimesini iki kere yanlış yazdım. Şerif bendim, düzelten olmadı.
ben: Annem on üç yıl boyunca her forma o kelimeyi yazdı. "Kaza." Yalan olduğunu bile bile.
Kane yola baktı. İlk kez senden önce gözünü kaçıran o oldu.
-> final2

# final_isim
ben: Ethan Carter.
[ryanoldu] ben: Ryan. Pazar kahvaltısı yapacaktı.
[waltoldu] ben: Walt. Kırk yıl aynı şapkayı taktı.
ben: Senin gömdüğün varillerin suyunu içen çocuklar. Onların listesi uzun. Hepsini öğrendim.
kane: Ben saymayı çok önce bıraktım.
ben: Biliyorum. Bu yüzden ben sayıyorum.
-> final2

# final_yalniz
[plan] kane(kizgin): Onları kasabanın öbür ucuna yollayan sensin. Birine yanlış şey söyletmişsin. Ben de yuttum. Yaşlanıyorum.
[!plan] kane: Bu gece kimseye para vermek istemedim. Biriyle yüz yüze konuşacaksam arkamda alkış olmasın.
ben: Ya da kimse gelmek istemedi.
Cevap vermedi. Cipin arka koltuğu boştu ve ikiniz de oraya bakıyordunuz.
-> final2

# hazirlik
@bg kasaba
Gün ağarırken meydana geldin. Evlerin ışıkları birer birer yandı. Kimseyi çağırmamıştın.
[is=avukat rusvet] İnsanlar seni görünce yolun öbür yanına geçti. Kane'in avukatına kimse günaydın demiyordu.
[!is=avukat !waltoldu] walt: Erken kalkmışım. Yaşlılık. Yoksa seni merak ettiğimden değil.
[!is=avukat waltoldu] june: Dedem olsa erkenden gelirdi. "Seni merak ettiğimden değil," derdi. Ben merak ettiğimden geldim.
[is=avukat !rusvet !waltoldu] walt: Ceketi komşudan ödünç aldım. Kolları kısa. Hâkim koluma bakmasın.
[is=avukat !rusvet waltoldu] june: Dedemin şapkasını getirdim. Duruşmada boş sandalyeye koyacağım.
[!ryanoldu !ihanet !ryankus] ryan: Kahve yaptım. Elim titredi, yarısını döktüm. İç, ısınırsın.
[ryanoldu] samuel(uzgun): O burada olsa şimdi saçma bir şey söylerdi. Ben bulamıyorum. Yalnızca buradayım.
[kopek] Köpek ayağının dibine oturdu. Tek kulağı dikti.
Bugün ne olacaksa bugün olacaktı.
? Hepsine birden konuşurum. "Bugün kimse tek başına değil." -> hazir_konus ; dost+1
? Annemi ararım. "Hattı kapatma, yeter." -> hazir_anne ; vicdan+1 clara.a+2
? Cebimdeki çiviyi avucuma alır, yola çıkarım. -> hazir_civi ; saygi+1

# hazir_konus
[defter] ben: Ben konuşma bilmem. Babam da bilmezdi. O yazdı, ben okudum. Şimdi hepiniz biliyorsunuz.
[!defter] ben: Ben konuşma bilmem. Babam da bilmezdi. O tek başına bekledi ve tek başına öldü. Bir daha kimse öyle beklemeyecek.
[is=avukat rusvet] Kimse cevap vermedi. Bir kadın yere tükürdü. Hak etmiştin.
[!is=avukat] rahibe: Âmin. Hadi, soğudu burası.
[is=avukat !rusvet] rahibe: Âmin. Salonda ön sırayı bize ayırın.
[is=polis] -> f_polis
[is=illegal] -> f_illegal
[is=avukat] -> f_avukat
-> f_ciftci

# hazir_anne
clara: Konuşmayacak mısın?
ben: Hayır. Mutfağın sesini duyayım.
Annen telefonu tezgâha koydu. Su aktı, bir dolap kapandı, radyo açıldı. Yol boyunca telefon cebinde açık kaldı.
[is=polis] -> f_polis
[is=illegal] -> f_illegal
[is=avukat] -> f_avukat
-> f_ciftci

# hazir_civi
On iki çividen biri. Çatı için alınmıştı, hiç çakılmadı. Montana'dan ayrılırken kavanozdan yanına almıştın.
ben: Bugün bitiriyoruz baba.
[is=polis] -> f_polis
[is=illegal] -> f_illegal
[is=avukat] -> f_avukat
-> f_ciftci

# yalniz_it
@bg yalniz_ev_gece
İki gece sonra kapının önünde bir köpek yatıyordu. Kaburgaları sayılıyordu, bir kulağı yarımdı. Seni görünce kalkmadı, yalnızca baktı.
? Kapıyı açık bırakır, kenara çekilirim. -> yalniz_it_al ; vicdan+1 kopek
? Önüne su ve yemek koyar, kapıyı kapatırım. -> yalniz_it_su ; saygi+1
? "Git. Burada sana göre bir şey yok." -> yalniz_it_git ; saygi+1 vicdan-1

# yalniz_it_al
Eşikte on dakika bekledi. Sonra içeri girdi ve evin en soğuk köşesine yattı. Yaklaşmadın. Sen de öyle yapardın.
Sabah yatağının dibindeydi. Bir adı olmalıydı.
? "Çivi." -> yalniz_it_ad ; kopekad=civi
? "Şerif." Grant kızacak. -> yalniz_it_ad ; kopekad=serif grant.a+1
? Ad koymam. Ad koyarsam gidince üzülürüm. -> yalniz_it_ad ; kopekad=yok

# yalniz_it_ad
[kopekad=civi] "Çivi," dedin. Kulağını oynattı. Adını babanın hiç çakamadığı çivilerden almıştı.
[kopekad=serif] grant: Kasabada iki şerif olmaz.
[kopekad=serif] Köpek o an havladı. Grant bir daha itiraz etmedi.
[kopekad=yok] Adı "Hey" oldu. Bir hafta sonra "Hey" deyince koşarak geliyordu. Demek ki o da bir admış.
Gece kâbustan uyandığında artık karanlıkta nefes alan biri daha vardı.
-> t_numara

# yalniz_it_su
Sabah kap boştu, köpek yoktu. Ertesi gece yine doldurdun. Yine boşaldı. Üç hafta hiç karşılaşmadınız.
Bir sabah kabın yanında ölü bir fare buldun. Sana kalırsa bir teşekkürdü. Garip bir şekilde iyi geldi.
-> t_numara

# yalniz_it_git
Kalktı, gitti. Arkasına bakmadı. O gece uyuyamadın, kapıyı üç kez açtın. Sokak boştu.
Bir hafta sonra onu Tommy'nin kucağında gördün.
tommy(mutlu): Kapımda yatıyordu! Kim kovar ki böyle bir şeyi?
Cevap vermedin.
-> t_numara

# yalniz_dogum
[tepki=yalniz31] tommy: Ekmeği bölen, kahveyi de yapar. Kural bu. Şimdi uydurdum.
[tepki=yalniz32] walt: Bana ekmek getiren son kişi karımdı. Otur, sen de ye.
[tepki=yalniz33] Kabuğu çıtırdadı, buharı yüzüne geldi. Yalnızlığın iyi tarafı buydu, kimse son lokmayı istemedi.
@bg yalniz_ev
O hafta doğum günündü. Kimseye söylemedin. Annen sabah aradı, şarkının yarısında ağladı, öbür yarısını sen söyledin.
@tel samuel | 10.05
samuel: Doğum günün kutlu olsun.
samuel: Kimseye söylemediğini tahmin ediyorum. Takvimimde yazılı, kusura bakma.
? "Sağ ol. Hatırlaman iyi geldi." -> yalniz_dogum2 ; samuel.a+2 tepki=yd1
? "Sıradan bir gün benim için." -> yalniz_dogum2 ; saygi+1 samuel.a-1 tepki=yd2
? Okurum, cevap yazmam. -> yalniz_dogum2 ; samuel.a-1 tepki=yd3

# yalniz_dogum2
[tepki=yd1] samuel: Annen var, ben varım. İki kişi az değil.
[tepki=yd2] samuel: Peki. Sıradan günün kutlu olsun.
[tepki=yd3] Gün boyunca mesaja üç kere daha baktın.
@telkapat
Akşam oldu. Ev sessizdi. Babanın öldüğü yaşa bir yıl daha yaklaşmıştın.
? Pete'ten küçük bir pasta alırım. Tek mum. -> dogum_pasta ; vicdan+1 kutlama
? Bara gider, sebebini söylemeden otururum. -> dogum_bar ; dost+1 vera.a+1 kutlama
? Bu günü geçiştiririm. Çitte iş var. -> dogum_cit ; saygi+1 walt.s+1

# dogum_pasta
@bg bakkal
pete: Kaç mum?
ben: Bir tane yeter.
Pete pastaya baktı, sana baktı. Kasanın altından bir mum daha çıkardı.
pete: Öbürü benden. İnsan iki dilek tutmalı. Biri olmaz çünkü.
[kopek] Pastanın yarısını köpek yedi. Dileklerinden birini onun için tuttun.
[!kopek] Eve dönünce ikisini de yaktın. Birini üfledin. Öbürünü sonuna kadar yanmaya bıraktın.
-> yalniz4

# dogum_bar
@bg bar
vera: Bu gece farklı oturuyorsun.
ben: Nasıl farklı?
vera: Birinin sormasını bekler gibi. Ne günü bugün?
Söyledin. Mady müziği kapattı, bütün bara döndü. "Bugün {ad} doğmuş, eşekler!"
Hayatında hiç bu kadar kötü söylenen bir doğum günü şarkısı duymamıştın. Bir daha söylemelerini istedin.
-> yalniz4

# dogum_cit
@bg gunbatimi
Güneş batana kadar çakmaya devam ettin. Walt yanına geldi, bir süre izledi.
[!s_kane_sus] walt: Bugün çok hızlı çakıyorsun. İnsan ya kızgındır ya doğum günüdür.
[s_kane_sus] walt: Bugün çok hızlı çakıyorsun. İnsan ya kızgındır ya doğum günüdür. Hangisi?
ben: İkisi de.
Walt cebinden bir elma çıkardı, bıçağıyla ortadan böldü. Büyük yarısını sana verdi. Pasta o kadardı.
-> yalniz4

# illegal4
@bg garaj
Ertesi hafta garajın kapısında bir çocuk bekliyordu. On altısında ya var ya yoktu. Ayakkabısının altı bantlıydı.
"İş istiyorum," dedi. "Ne iş olursa. Annem hasta."
silas: Ben de bu kapıda böyle beklemiştim. Bana "gel" dediler. Keşke "git" deselerdi. Sen söyle.
? Cebimdeki parayı veririm. "Al, eve git. Buraya bir daha gelme." -> illegal4_yolla ; vicdan+2 para-200 silas.g+2 iz:yardim
? Tamir işini öğretirim. Geceleri değil, sadece gündüzleri. -> illegal4_ogret ; dost+1 saygi+1 silas.a+2
? Kane'in kamyonlarını gözlesin diye para veririm. -> illegal4_goz ; para+400 vicdan-2 silas.g-1

# illegal4_yolla
Parayı iki kere saydı. Sonra yarısını geri uzattı. "Bu kadarı yeter ilaca."
silas: Senden daha dürüst.
ben: Bu yüzden gönderdim.
-> illegal4_son

# illegal4_ogret
İlk gün üç somun kaybetti. İkinci hafta bir motoru söküp taktı, elinde bir vida arttı.
silas(mutlu): Fazla vida iyidir. Demek fabrikadakilerden iyi yapmış.
Akşam 20.00'de onu eve yolluyordunuz. Geceleri ne taşıdığınızı hiç sormadı. Bildiğini biliyordunuz.
-> illegal4_son

# illegal4_goz
Dört gün boyunca plakaları yazdı, getirdi. Beşinci gün gelmedi.
Onu kliniğin arka odasında buldun. Kane'in adamları iki parmağını kırmıştı. Senin adını vermemişti.
daniel(kizgin): On altı yaşında bu! Kim yolladı bunu oraya?
Sustun. Daniel cevabı yüzünden okudu.
-> illegal4_son

# illegal4_son
@bg garaj
Cuma öğleden sonra Kane'in cipi garaja girdi. Arka lastiği inmişti. Kendisi camı indirdi, inmedi.
kane: Simon. {ad}. Şu lastiği değiştirin de yoluma gideyim.
Simon'un yüzü kireç gibi oldu. Anahtarı sen aldın, cipin yanına çömeldin. Kane'in çizmesi tam göz hizandaydı.
kane: Baban da elleriyle çalışırdı. Düzgün ellerdi. Sen de ona benziyorsun. Onun gibi, fazla bakıyorsun.
? İşimi yapar, hiçbir şey söylemem. -> illegal4_lastik ; saygi-1 silas.g+1 lastik=sus
? Bir somunu gevşek bırakırım. -> illegal4_lastik ; vicdan-2 saygi+1 lastik=gevsek
? Ayağa kalkar, anahtarı eline veririm. "Kendin sık." -> illegal4_lastik ; saygi+2 kane.a-1 lastik=ver

# illegal4_lastik
[lastik=sus] Kane yere bir banknot attı, gitti. Simon parayı aldı, yaktı.
[lastik=sus] silas: Bazen susmak da iştir. En zoru o. İyi yaptın.
[lastik=gevsek] Cip yolun üçüncü kilometresinde hendeğe girdi. Kane'e bir şey olmadı. Direksiyondaki şoförün kolu kırıldı.
[lastik=gevsek] silas(kizgin): O şoförün iki kızı var. Bizim derdimiz Kane'le, onun şoförüyle değil. Bunu bir daha yapma.
[lastik=ver] Kane anahtara baktı. Sonra cipten indi, ceketini çıkardı ve lastiği kendi sıktı. Hiç konuşmadı.
[lastik=ver] kane: Otuz yıl oldu. Unutmamışım.
[lastik=ver] silas(saskin): Bir daha böyle bir şey yapacaksan bana önceden söyle. Kalbim var benim.
-> yakin_illegal2

# avukat4
@bg mahkeme
O ay ilk gerçek duruşman vardı. Bir maden işçisi iki aylık kesilen maaşını istiyordu. Karşısındaki şirket Kane'indi.
[rusvet] Kane davayı almana izin vermişti. "Küçük şeyler," demişti. "Elin alışsın."
Sabah 09.00'da işçi geldi. İçki kokuyordu. Elleri titriyordu.
madenci: Ben o adamların karşısında konuşamam. Yirmi yıl başımı eğdim, boynum öyle kaldı.
? Kahve alırım, yanına otururum. "Bana anlat, onlara değil." -> avukat4_kahve ; vicdan+1 dost+1 iz:yardim
? "Sen otur. Ben belgelerle konuşurum." -> avukat4_belge ; saygi+2
? Ne diyeceğini satır satır ezberletirim. -> avukat4_ezber ; saygi+1 vicdan-1 iz:yalan

# avukat4_kahve
Kürsüde gözünü senden ayırmadı. Sesi önce kısıktı. Sonra kızının okul taksitini anlattı ve kısık olmaktan çıktı.
hakim: Şirketin bir cevabı var mı?
Yoktu. İki aylık maaş, faiziyle. Adam parayı değil, karar kâğıdını istedi. Çerçeveletecekmiş.
-> avukat4_son

# avukat4_belge
Kırk iki bordro koydun masaya. Kesintilerin hepsi aynı kalemle, aynı gün atılmıştı.
hakim: Bu imzaların sahibi on yıl önce ölmüş.
ben: Evet efendim. Yine de her ay imzalamış. Çalışkan adammış.
Hâkim gülmemek için gözlüğünü çıkardı. Dava yirmi dakika sürdü.
-> avukat4_son

# avukat4_ezber
Üç soruya kusursuz cevap verdi. Dördüncüsü ezberde yoktu. Sana baktı, bütün salon da sana baktı.
hakim: Tanık avukatına değil, bana baksın.
Davayı ucu ucuna kazandın. Çıkışta işçi elini sıktı ama teşekkür etmedi.
madenci: Doğruyu söylüyordum zaten. Neden ezberlettin?
-> avukat4_son

# avukat4_son
Koridorda Kane bekliyordu. Elinde iki kâğıt bardak vardı, birini sana uzattı.
kane: İyi konuştun. İki aylık maaş. Ben o parayı bir öğle yemeğinde bırakıyorum.
kane: Kanunu sevdiğini görüyorum. Ben de severim. Kanun, tarlanın çevresindeki çit gibidir. Küçük hayvanı içeride tutar.
? "Bir gün o sandalyede sen oturacaksın." -> avukat4_koridor ; saygi+1 koridor=sen
? "Bu kahvenin suyu hangi kuyudan?" -> avukat4_koridor ; vicdan+1 saygi+1 koridor=su kane.q+1
? Elini sıkarım. Herkes bize bakıyor. -> avukat4_koridor ; saygi-1 koridor=el

# avukat4_koridor
[koridor=sen] kane(mutlu): Babana da bir sandalye göstermiştim. O oturmadı. Bakalım sen oturtabilecek misin?
[koridor=su] Kane bardağa baktı. Dudağına götürmüştü, geri indirdi. İçmedi.
[koridor=su] Kahveyi çöpe attı ve yürüdü. Cevap buydu. Bardağı mendille sarıp çantana koydun.
[koridor=el] Eli kuru ve sıcaktı. Bir gazeteci tam o an fotoğraf çekti. Ertesi gün Mady gazeteyi masana bıraktı, bir şey demedi.
-> yakin_avukat2

# ciftci4
@bg ciftlik
Hasat zamanı geldi. Mısır çuvallara doldu, kamyonete yüklendi. Kasabada tek kantar vardı ve kantar Kane'indi.
Bin iki yüz kilo yüklemiştiniz. Kantar dokuz yüz gösterdi.
walt(kizgin): Yirmi yıldır böyle tartar. Herkes bilir, herkes susar.
june: Susmayalım o zaman.
? Hurdalıktan eski bir kantar alır, kendimiz kurarız. -> ciftci4_kantar ; saygi+1 dost+1 june.a+1 walt.s+1
? Dokuz yüz kiloya razı olurum. Paraya bugün ihtiyacımız var. -> ciftci4_razi ; para+900 saygi-1
? Satmam. Mısırı meydanda bedava dağıtırım. -> ciftci4_bedava ; vicdan+2 para-300 dost+1 iz:yardim

# ciftci4_kantar
Kantar paslıydı, ibresi takılıyordu. June bir geceyi altında geçirdi. Sabah çenesinde yağ, yüzünde gülümseme vardı.
O hafta altı çiftçi kendi kantarınızda tartıldı. Kimse kimseye bir şey demedi. Sadece Kane'in kantarında kuyruk yoktu.
-> ciftci4_son

# ciftci4_razi
Parayı saydılar. Walt almadı, sana verdirdi.
walt(uzgun): Kızmıyorum. Ben de yirmi yıl aldım o parayı. Her seferinde kendimden biraz daha utandım.
-> ciftci4_son

# ciftci4_bedava
Çuvalları meydana indirdiniz. Önce kimse yaklaşmadı. Sonra rahibe bir önlük dolusu aldı ve sıra oluştu.
tommy(mutlu): Bedava mı? Bedava mısır mı? Hayatımın en güzel günü bu, abartmıyorum!
Akşama kasabada her evden aynı koku geliyordu. Para yoktu. O kış kapınıza hep bir şey bırakan oldu.
-> ciftci4_son

# ciftci4_son
@bg gunbatimi
Akşamüstü Kane'i boş tarlanın ortasında buldun. Ceketini çıkarmıştı. Avucunda bir tutam toprak vardı.
kane: Dedem böyle bir tarlada öldü. Elinde çapa vardı. Tarla onun değildi. Ben altı yaşındaydım, o gün karar verdim. Toprak ya senindir ya da sen onunsun.
? "Dedeniz bugün sizi görse ne derdi?" -> ciftci4_tarla ; vicdan+1 tarla=dede
? Avucunu gösteririm. "Onu geri bırak. O bizim." -> ciftci4_tarla ; saygi+2 kane.a-1 tarla=birak
? Bir şey demem. Yanında dururum, toprağa bakarım. -> ciftci4_tarla ; dost+1 kane.a+1 tarla=sus

# ciftci4_tarla
[tarla=dede] Kane uzun süre cevap vermedi.
[tarla=dede] kane(uzgun): Hangi tarlada çalıştığımı sorardı. Ben de "hepsinde" derdim. Gurur duymazdı.
[tarla=birak] Kane parmaklarını açtı. Toprak yere aktı. Sonra mendiliyle elini tek tek, parmak parmak sildi.
[tarla=birak] kane: Hepsini alacağım. O zaman mendile gerek kalmayacak.
[tarla=sus] Bir süre iki komşu gibi durdunuz. En tuhafı buydu. Bir an onu anladın.
[tarla=sus] kane: Baban da böyle dururdu. Yazık oldu.
[tarla=sus] O an içindeki anlayış söndü.
-> yakin_ciftci2

# final
@ch Bölüm 15 | Son Durak
@bg yol_gece
Sabaha karşı Kane'in cipi yolunu kesti. Farlar söndü, kapı açıldı.
@bg sahne_kane
Kane indi. Yalnızdı.
[plan] Adamları yanında değildi. Ona ulaştırdığın yanlış bilgi yüzünden kasabanın öbür ucunda bekliyorlardı.
[laura lydiagece !kanebiliyor] kane: Kocam bu sabah bana günaydın demedi. On beş yılda ilk kez. Ona ne yaptın?
[kanebiliyor] kane: Karımın kuşağını hâlâ saklıyorum. Bugün sana ait olan bir şeyi alacağım, ödeşeceğiz.
kane: Baban da karşımda böyle durmuştu. Aynı kaş. Aynı inat.
[cins=k] kane: Kurulda dosyanı görünce güldüm. "Kız çocuğu," dedim. "Bu işin peşine düşmez." On üç yılda yaptığım tek hata buydu.
[gebe bebek] kane: İki kişisiniz artık. Baban da iki kişi için korkmuştu. Yine de "hayır" dedi. Akıllı ol.
ben: Adını ağzına alma.
kane: Ona da teklif ettim, biliyor musun? Bir ev, bir maaş. "Hayır" dedi. Kahraman olmak istedi. Kimse hatırlamıyor.
? "Ben hatırlıyorum. Yeter." -> final_soru ; vicdan+1
? "Oğlu değil, kızı geldi. Daha kötü." -> final_kiz ; saygi+2 ; cins=k
? "On üç yıldır uyuyor musun?" -> final_uyku ; saygi+1
? Hiçbir şey demem. Gözümü kaçırmam. -> final_sus ; saygi+1

# f_polis
@bg serif
[yantommy] Tommy'nin annesi ilaçlarını düzenli içiyordu. Tommy o yüzden buradaydı: "Artık kaybedecek değil, koruyacak bir şeyim var."
[hain=tommy] tommy(uzgun): Bana inanmak zorunda değilsin. Ama ona son kez gittim ve bu kez ben dinledim.
[tommyhapis] tommy: Beni içeri atmıştın, haklıydın. Şimdi dinle. Kane bu gece depoyu boşaltıyor.
[!tommyhapis] tommy: Kane bu gece depoyu boşaltıyor. Varilleri de, izleri de. Kendi kulağımla duydum.
grant(uzgun): Sana bir çağrıya geç kaldığımı söylemiştim. O adam babandı. Bu gece geç kalmayacağım.
[danagece !ask=dana] Dana yeleğinin bağını sıkarken eli bir an elinin üstünde kaldı. O geceden beri ilk kez.
[kanegece=hucre] grant: Bir kere hücrede uyuttun onu. Bu kez uzun uyuyacak.
[ask=dana] dana: Eve birlikte döneceğiz. Plan bu, gerisi ayrıntı.
[kayipkiz] Kapının yanında küçük bir resim asılıydı. Altında "Lucy" yazıyordu. Yıldızı senin boyundan büyük çizmişti.
grant: Eyaletten takviye dört saatte gelir, Kane üç saatte biter. Karar senin.
[flort=june|vera|daniel ask=june|vera|daniel !flort_bitti] Telefonuna {sevden} bir mesaj geldi.
[flort=june|vera|daniel ask=june|vera|daniel !flort_bitti] @tel sev | 23.50
[flort=june|vera|daniel ask=june|vera|daniel !flort_bitti] sev: Rozetini değil, seni istiyorum. Eve gel.
@telkapat
? Defteri ve delilleri eyalet savcısına verir, usulünce basarız. -> baskin ; ; defter !rusvet
? Beklemem. Depoya tek başıma girerim. -> son_nobet ; ; !rusvet
? Dana'yla iki kişi, sessizce gireriz. -> polis_iki ; ; !rusvet
? Kane'i ararım. "Fiyatı konuşalım." -> kirli_pazarlik
? Zarfı itiraf eder, Kane'e karşı tanık olurum. -> polis_itiraf ; vicdan+2 ; rusvet
? Kane'i masasından kaldırır, konuştururum. Usul sonra gelir. -> polis_sert ; ; rozet=kotu
? Kane'i evinde beklerim. Yıldızsız. -> son_kan

# baskin
@bg serif_gece
grant: Savcı dosyayı okudu. Takviye yolda. Dört saat sürer.
tommy(uzgun): Kamyonlar üç saate yüklenir. Kasaları saydım.
Aradaki bir saati sen dolduracaktın.
? Devriye arabasını yolun ortasına çekerim. -> baskin2 ; baskin=yol saygi+1
? Karanlıkta girer, kamyonların lastiklerini indiririm. -> baskin2 ; baskin=lastik
? Kasabayı uyandırırım. Herkes farını yakıp yola dizilsin. -> baskin2 ; baskin=kasaba dost+1
? Beklemem. Dana'yla ikimiz gireriz. -> polis_iki

# baskin2
@bg yol_gece
[baskin=yol] Yolun ortasında tek başına durdun. İlk kamyon on metre kala fren yaptı. Direksiyonda Dobbs vardı. Kontağı kapattı, anahtarı camdan attı.
[baskin=yol] dobbs: Üç çocuğum o sudan içiyor. Ben bu yolu geçmem.
[baskin=lastik] On altı lastiği tek tek indirdin. Sonuncuda bir fener yüzüne tutuldu. Bekçi sana baktı, sonra feneri kapattı.
[baskin=lastik] Bekçi arkasını döndü. "Benim kızım da o sudan içiyor," dedi. "Ben seni görmedim."
[baskin=kasaba] Önce Pete geldi, sonra rahibe, sonra herkes. Yol boyunca altmış araba farını yaktı.
[baskin=kasaba] Kane'in şoförleri kamyonlardan indi, ellerini ceplerine soktu ve bekledi. Kimse bağırmadı.
@off
Saat 04.10'da eyalet araçlarının ışıkları göründü.
-> son_serif

# kirli_pazarlik
@bg serif_gece
Telefon ikinci çalışta açıldı.
kane(mutlu): Herkesin bir fiyatı vardır. Seninkini merak ediyordum. Söyle.
? "Yirmi bin dolar. Ve şerif koltuğu." -> son_kirli ; son=kirli para+20000 vicdan-2
? "Suyu temizle. Ben de dosyayı kapatayım." -> son_kirli ; son=kirli kirlisu
? "Fiyatım yok. Nerede olduğunu öğrenmek için aradım." -> polis_iki ; saygi+2

# polis_iki
@bg depo
Varillerin arasında sırt sırta ilerlediniz. Kane'in feneri yüzünü bulduğunda sakindin. Stres anında hep sakindin.
? Dana'ya işaret ederim. O ışığı yakar, ben arkadan yaklaşırım. -> son_serif ; dana.g+2 ; dana.g>=6
? "Silahı indir Victor. Bitti." Konuşurum. -> son_serif ; son=serif ; vicdan>=10
? Önce ben ateş ederim. -> son_nobet

# polis_itiraf
grant(uzgun): Bunu söylersen yıldızı alırlar.
ben: Biliyorum.
Mahkemede her şeyi anlattın. Kane kelepçeyle çıktı. Sen yıldızını masaya bıraktın.
@set istifa
-> son_serif_istifa

# son_serif_istifa
@set son=temiz
@bg mahkeme
Kapıda kasabadan kırk kişi bekliyordu. Kimse alkışlamadı. Şapkalarını çıkardılar.
june: Yıldız tenekeden. Sen değilsin.
-> sonra

# son_serif
@set son=serif
@bg depo
Işıklar aynı anda yandı. Kane, ayağının dibinde kendi gömdüğü geçmişle kalakaldı.
ben: Victor Kane. Ethan Carter'ın ölümünden tutuklusun.
[!akademi=kazandi] kane(saskin): Sen polis bile olamazdın. Seni o kurulda ben eledim.
[!akademi=kazandi] ben: Biliyorum. Yine de seni tutuklayan benim.
[akademi=kazandi] kane(saskin): Kurulda sana hayır diyen bendim. Polis olmanı istemedim.
[akademi=kazandi] ben: Öteki dördü evet dedi Victor. Senin oyun yetmedi.
-> son_serif2

# son_serif2
@bg serif
Sabah olduğunda kasaba karakolun önündeydi. Kimse bir şey istemiyordu. Yalnız Kane'in içeri girdiğini görmek istemişlerdi.
grant(uzgun): Raporu ben yazacağım. "Kaza" kelimesini kullanmayacağım. On üç yıldır ilk kez.
Raporu birlikte yazdınız. Ölüm sebebi satırında ikiniz de bir süre durdunuz.
-> zafer

# son_nobet
@bg depo
[s_polis_iki] Ateş ettin ve fener söndü. Karanlıkta Dana'yı gözden kaybettin. Kane'in adamları dört kişiydi.
[!s_polis_iki] Kapıyı tek başına açtın. Dört adamdılar. Sen bir kişiydin ve sakindin.
Kane'i kelepçeledin. Son anda köşeden bir gölge çıktı.
[guven>=8 ask=june|vera|daniel|dana|amila] -> nobet_kurtul
Gölgenin elinde silah vardı. Kane bileğini çekiyordu. Bir saniyen vardı.
? Kane'i bırakır, varillerin arkasına atlarım. -> nobet_sag ; son=serif
? Kane'i bırakmam. Bir daha yakalanmaz. -> nobet_olum ; son=nobet

# nobet_sag
Kurşun varile girdi. Kane karanlığa koştu, kapıya vardı ve durdu.
Kapıda Grant bekliyordu. Bir elinde kelepçe vardı, öbür elinde on üç yıl önceki çağrı kaydı.
grant: Bu sefer erken geldim.
-> son_serif2

# nobet_olum
Silah patladı. Dana'nın sireni o sırada yetişti.
dana(uzgun): Dayan! {ad}, bana bak! Dayan!
Aklına Montana geldi. Masada bekleyen bir tabak. Bu kez birinin oturduğu bir sandalye.
@bg montana
ethan(mutlu): Ağır ol evlat. Vaktin var artık.
@off
Kasaba, ana caddeye adını verdi. Kane ömür boyu hapis aldı. Sandy'nin suyu o yıl temiz aktı.
-> epilog

# son_kirli
@bg serif_gece
Kane senin fiyatını senden önce biliyordu. Depo yandı, izler yandı, dosya kapandı.
Grant istifa etti. Giderken yıldızını sana bıraktı, sanki çöpe atar gibi.
Şerif oldun. Ofisin büyük, araban yeni. Sokakta herkes sana selam veriyor. Korkudan.
[kirlisu] Kane sözünün yarısını tuttu. Kuyuya bir filtre taktırdı, üstüne kendi adını yazdırdı. Su biraz daha az kötü.
Bir yıl sonra genç bir yardımcı masana bir zarf bıraktı. Beş bin dolar ve bir not vardı: "V. Kane."
"Şerifim," dedi. "Bununla ne yapayım?"
? "Bana ver. Sen bunu görmedin." -> epilog ; vicdan-2
? "Savcıya götür. İçine benim adımı da yaz." -> kirli_itiraf ; son=temiz vicdan+3

# kirli_itiraf
Genç yardımcı kapıda bir süre durdu. Sonra şapkasını taktı ve çıktı.
@bg mahkeme
Kane'e karşı ilk tanık sendin. Yıldızını, evi ve parayı geri aldılar. Kane'i de aldılar.
[para>=20000] @set para-20000
grant: Bir yıl geç kaldın.
ben: Biliyorum.
grant(uzgun): Ben on üç yıl geç kalmıştım. Gel, kahve var.
dana: Şerif herkese kahve teklif etmez. İç.
-> sonra

# f_illegal
@bg garaj
[hain=silas s_satis_kov] silas(uzgun): Beni kovmuştun, biliyorum. Ama Kane işi bitince beni de siliyor. Gidecek başka kapım yok.
silas: Kane bu gece ikimizi de bitirmeye geliyor. Bana yıllardır herkes akıl sordu. Bu kez ben sana soruyorum: Ne yapıyoruz?
[ilac=klinik] silas: Klinikten bir kasa meyve suyu geldi. Üstünde "Hırsızlara" yazıyor. Daniel'ın el yazısı bu, zor okudum.
[sadik] silas: Grant sana fotoğrafları gösterdiğinde hayır demişsin. Biliyordum. Teşekkür etmek bu geceye kaldı.
[flort=vera ask=vera] vera(uzgun): Üst katın ışığını açık bıraktım. Bu sefer aptallık değil, emir. Dön.
? Defteri eyalet basınına sızdırır, kendi küçük işimize döneriz. -> saygin_basin ; ; defter saygi>=9 !kostebek
? Kasabayı arkamıza alır, Kane'i konuşarak masaya oturturum. -> saygin_masa ; ; saygi>=12 !kostebek
? Kane'i devirir, yerine ben geçerim. Simon'un da. -> kral_gece
? Grant'e haber veririm. Kane gelince kapan kapanır. -> kostebek_gece ; ; kostebek
? Kane'in deposunu soyarız. Son ve en büyük iş. -> illegal_soygun
? Kane'i kendi ellerimle bitiririm. -> son_kan

# illegal_soygun
@bg depo
@oyun kilit | Kasayı aç | Simon feneri tutuyor, elleri titriyor. Parçaları döndür, turuncudan yeşile yol kur. | kasaacik | | kazan
[kasaacik] Kasa açıldı. İçinde bir ömürlük para vardı. Sonra sirenler başladı. Simon'un bacağı yaralıydı.
[!kasaacik] Kasa açılmadı. Son dişli takıldı ve alarm çaldı. Kaçarken Simon'un bacağı yaralandı.
silas(uzgun): Koş. Ben yaşayacağımı yaşadım.
? Simon'u sırtlarım. Dostumu bırakmam. -> son_hapis ; son=hapis dost+2
? Parayı alır, kaçarım. -> son_kral ; son=kral para+20000 vicdan-2 ; kasaacik
? Ellerimi kaldırırım. "İkimiz de buradayız." -> son_hapis ; son=hapis vicdan+1 ; !kasaacik

# saygin_basin
@bg kasaba
Defterin sayfaları eyalet gazetesine gitti. Akşam bir gazeteci aradı.
Kadın sesini alçalttı. "Kaynağın adını yazayım mı?"
? "İsimsiz bir kaynak yaz." -> saygin_dusus ; haber=isimsiz
? "Yaz. Ethan Carter'ın çocuğu." -> saygin_dusus ; haber=adim saygi+1 vicdan+1

# saygin_masa
@bg bar
Kane'i barda bir masaya oturttun. Kapı açıldı, insanlar tek tek içeri girdi ve duvara dizildi. Kırk kişi oldular.
kane: Bu ne, mahkeme mi?
ben: Hayır. Sana yıllardır borcu olmayan insanlar. Hepsi bir şey söyleyecek.
Önce maden işçisi konuştu. Sonra rahibe, sonra Pete. Kane saatine baktı, sonra bakmayı bıraktı.
vera: Yirmi yıldır senin adamlarına kahve dolduruyorum Victor. Bugün son. Bardaklarını da geri vermiyorum.
-> saygin_dusus

# saygin_dusus
@bg garaj
İlk gün banka Kane'in hesaplarını dondurdu. İkinci gün maaş alamayan adamları gitti. Üçüncü gün Kane garaja yürüyerek geldi.
kane(uzgun): Arabam yolda kaldı. Şehre inmem lazım. Size verecek param yok.
silas: Karar senin {ad}. Ben on üç yıldır bu adama ne diyeceğimi düşünüyorum, bulamadım.
? "Otur. Grant gelene kadar bir kahve iç." -> saygin_dusus2 ; dusus=kahve vicdan+1
? "Önce Simon'dan özür dile." -> saygin_dusus2 ; dusus=ozur silas.a+3
? Kapıyı kapatırım. "Yol uzun. Yürü." -> saygin_dusus2 ; dusus=kapi saygi+1

# saygin_dusus2
[dusus=kahve] Oturdu. Kahveyi iki eliyle tuttu. Grant geldiğinde bardağı yarımdı, bitirmesine izin verdi.
[dusus=ozur] Kane ağzını açtı, kapattı, sonra yere baktı. "O kurşun sanaydı," dedi. "Özür dilerim."
[dusus=ozur] silas(uzgun): On üç yıl bunu bekledim. Hiçbir şeye yaramadı. Yine de duyduğum iyi oldu.
[dusus=kapi] Akşama kadar yolun kenarında yürüdü. On iki araba geçti, hiçbiri durmadı. On üçüncüsü Grant'inkiydi.
@set son=saygin
-> son_saygin

# son_saygin
@bg kasaba
[haber=adim] Gazete ilk sayfaya iki ad yazdı: Ethan Carter ve senin adın. Annen o sayfayı buzdolabına astı.
[!haber=adim] Gazeteler "isimsiz bir kaynak" yazdı. Kasaba kim olduğunu biliyordu, kimse söylemedi.
silas(mutlu): Büyüyebilirdik.
ben: Geçinelim yeter.
@bg garaj
Garajın tabelasında artık iki isim var. Gündüz kamyon tamir ediyorsun. Geceleri bazen çok iyi peynir geliyor.
Bir derdi olan önce senin kapını çalıyor. Bağırmıyorsun, büyümüyorsun, sözünden dönmüyorsun. Sana saygı duyuyorlar. Bunu satın almadın.
-> zafer

# kral_gece
@bg konak
Kane'i kendi kapısından çıkardınız. Adamları salonda dizildi. Biri sana onun yüzüğünü uzattı.
silas(uzgun): Ben bir gecede iki Kane görmek istemiyorum. Ne yapacaksan bana bakarak yap.
? Yüzüğü takarım. "Bundan sonra herkes bana çalışacak." -> son_kral ; son=kral vicdan-2 silas.g-5
? Yüzüğü takarım. "İlk iş: varilleri çıkarın." -> son_kral ; son=kral kralsu vicdan+1 silas.g-3
? Yüzüğü Simon'a atarım. "Erit bunu. Eve gidiyoruz." -> son_saygin ; son=saygin vicdan+2 silas.g+4

# son_kral
@bg konak
Bir yıl içinde Kane'in evi, masası ve düşmanları senin oldu.
[kralsu] Varilleri çıkarttın. Sandy'nin suyu temiz. Kimse sana teşekkür etmedi, çünkü faturayı da sen kesiyorsun.
Simon'dan son haber bir kartpostaldı. Üzerinde tek kelime vardı: "Yazık."
Uzun bir masanın başında tek başına yemek yiyorsun. Karşındaki sandalyeyi kaldırttın. Boş durması sinirine dokunuyordu.
-> epilog

# son_hapis
@bg mahkeme
Simon yaşadı. Sen mahkemeye çıktın.
hakim: Kaçabilirdin. Neden kaçmadın?
? "Dost dediysen sırtını dönmezsin." -> hapis_iceri ; hapis=dost
? "Kane'in varillerinin yerini anlatmak için." -> hapis_iceri ; hapis=variller vicdan+1
? "Hayatım boyunca kaçtım. Yoruldum." -> hapis_iceri ; hapis=yorgun

# hapis_iceri
[hapis=dost] Hâkim bir süre sana baktı. "Bunu size kim öğretti?" dedi. "Babam," dedin.
[hapis=yorgun] Salonun arkasında birisi "Biz de," dedi. Hâkim susturmadı.
[hapis=variller] Hâkim kâtibe döndü: "Hepsini yazın." Yazdılar. Üç sayfa tuttu.
[!hapis=variller] hakim: Dört yıl.
[hapis=variller] hakim: Yardımınız için iki yıl. Teşekkür ederim. Bunu salonda pek söylemem.
@bg hapis
[!hapis=variller] Varillerin yeri senin duruşmanda ortaya çıktı.
Bir ay sonra aynı salona Kane getirildi. O ömür boyu aldı.
-> epilog

# kostebek_gece
@bg garaj
Grant'in adamları sokağın iki ucundaydı. Kane on dakikaya burada olacaktı. Simon hiçbir şey bilmiyordu.
silas: Bardağın nerede senin? Ha, burada. Yıkadım.
? Susarım. Plan işlesin. -> son_kostebek ; son=kostebek
? "Arka kapıdan çık. Şimdi. Sorma." -> kostebek_uyari ; son=kostebek kostebekuyari silas.a+2
? "Simon, ben Grant'le çalışıyorum. Kal ve bana yardım et." -> kostebek_ortak ; son=temiz vicdan+3 silas.g-2

# kostebek_uyari
Simon yüzüne baktı, sonra telefonuna. Anladı. Anahtarını masaya bıraktı ve arka kapıdan çıktı.
Kane geldi, konuştu, övündü. Her kelimesi kaydedildi. Grant içeri girdiğinde masada Simon'un yarım kalmış kahvesi duruyordu.
grant: Simon nerede?
ben: Bilmiyorum.
grant: Biliyorsun. Peki. Bu gece bir kişi yeter bana.
-> sonra

# kostebek_ortak
Simon uzun süre konuşmadı. Sonra bir sandalye çekti ve oturdu.
silas(uzgun): Sana anahtarımı vermiştim.
ben: Biliyorum. O yüzden söylüyorum.
silas: On üç yıl önce biri benim yerime öldü. Bu kez saklanmayacağım. O mikrofonu bana tak.
Kane geldi. Simon ona o geceyi sordu, tek tek. Kane tek tek anlattı.
Grant, Simon'un cezasını yarıya indirtti.
-> sonra

# son_kostebek
@bg garaj
Kane içeri girdi, konuştu, övündü. Her kelimesi kaydedildi. Kapı açıldığında Simon sana değil, elindeki ikinci telefona baktı.
silas(uzgun): Sana anahtarımı vermiştim.
Grant sözünü tuttu, Simon'a az ceza çıktı. Sana yeni bir sayfa verdiler.
@bg yol
Babanın katili yakalandı. Ama bunun için sana güvenen bir dostunu ele verdin. İkisiyle de yaşaman gerekecek.
-> sonra

# f_avukat
@bg mahkeme
Kane'in tehdidinden beş saat sonra karar duruşması başladı. Sandy halkı Kane'e karşı. Salon doluydu, dışarısı daha da dolu. Kane'in yanında altı avukat vardı.
[rusvet] Yedincisi sendin. Karşı sırada June oturuyordu, yanında boş bir sandalye.
[!rusvet !waltoldu] Senin yanında Walt vardı ve ödünç bir ceket giymişti.
[!rusvet waltoldu] Yanındaki sandalyede Walt'ın hasır şapkası duruyordu. Kimse oraya oturmadı.
[flort=vera ask=vera !rusvet] vera(mutlu): Bu davanın her sayfasına çorba damladı. Git kazan şunu.
[flort=vera ask=june|daniel|amila|bitti] Mady en arka sıradaydı. Birlikte hazırladığınız dosya masanda duruyordu. Göz göze gelmediniz.
[rapor] Daniel tanık sırasında oturuyordu. Raporu elindeydi, bu kez yırtmamıştı.
? Babamın defterini delil olarak sunarım. -> dava_son ; tepki=dv1 ; defter
? Ses kaydını ve su raporunu sunar, tanıkları konuştururum. -> dava_son ; tepki=dv2 ; delil vicdan>=11
? Taraf değiştiririm. Kane'in dosyalarını masaya koyarım. -> avukat_doner ; vicdan+2 ; rusvet
? Kane'in uzlaşma teklifini kabul ederim. -> seytan_imza
? Duruşma bitmeden Kane'in arabasının yanında beklerim. -> son_kan

# avukat_doner
@set son=temiz
kane(kizgin): Seni bitiririm! Duydun mu lan beni? Bitiririm!
ben: Mesleğimi bugün yaptım. İlk kez.
Baro avukatlık ruhsatını iptal etti. Kane de o gün tutuklandı. Boş sandalyeye oturdun. June hiçbir şey demeden elini omzuna koydu.
-> sonra

# dava_son
[tepki=dv1] Siyah defteri hâkimin önüne koydun. Tarih, plaka, isim. Kane'in avukatı itiraz etti. Hâkim okumayı bırakmadı.
[tepki=dv2] Kaydı açtın. Kane'in kendi sesi salonu doldurdu. Kane ilk kez avukatına değil, yere baktı.
@bg mahkeme
Deliller okundu, tanıklar konuştu. Hâkim son sözü sana verdi. Salonda yalnız vantilatörün sesi vardı.
? Babamı anlatırım. -> son_adalet ; son=adalet dava=baba vicdan+1
? On bir çocuğun adını tek tek okurum. -> son_adalet ; son=adalet dava=cocuk
? Kane'e bir bardak su uzatırım. "Kendi kuyundan. İç." -> son_adalet ; son=adalet dava=su saygi+2

# seytan_imza
@off
Uzlaşma üç sayfaydı. Senin payına on beş bin dolar ve bir ev düşüyordu. Çiftçilere tek bir satır ayrılmıştı.
Koridorda bir kadın duruyordu, maden işçisi olan. Oğlu omzunda uyuyordu. Sana bir şey sormadı.
? İmzalarım. -> son_seytan ; son=seytan para+15000 vicdan-2
? Kâğıdı yırtarım. "Salona geri dönüyoruz." -> dava_son ; vicdan+2 saygi+1 ; !rusvet
? Kâğıdı yırtarım. "Artık senin avukatın değilim." -> avukat_doner ; vicdan+2 ; rusvet

# son_adalet
[defter] Son sayfayı okudun. Sesin titremedi. Salonda babanın el yazısından başka bir şey yoktu.
[!defter] On bir annenin on biri de konuştu. Son tanık Lydia Kane'di. Kocasına bakmadan anlattı.
[dava=baba] Bir bekçiyi anlattın. Çivileri, sandviçini bölmesini, yükseklik korkunu. "Adı Ethan Carter'dı," dedin. "Kaza değildi."
[dava=cocuk] On bir adı okudun. Her adda bir anne ayağa kalktı. Son ada geldiğinde salonun yarısı ayaktaydı.
[dava=su] Bardak Kane'in önünde durdu. Kane suya baktı. Kâtip bile yazmayı bıraktı. İçmedi.
Hâkim gözlüğünü çıkardı. Karar on bir dakika sürdü.
hakim: Victor Kane, bütün suçlamalardan suçlu bulundunuz.
Kane'i yıllar önce kendi gömdürdüğü variller ele vermişti.
grant(mutlu): Montana'dan çit yapmaya gelmiştin.
ben: Çiti de yaptım.
@bg buro
Tabelanın harfleri hâlâ yamuk. Düzeltmeyi teklif ettiler, istemedin.
-> zafer

# son_seytan
@bg konak
Uzlaşma gizliydi. Çiftçiler yol parası kadar bir şey aldı, sen bir ev.
Çok iyi bir avukatsın. Bütün eyalet öyle diyor. Kimin avukatı olduğunu kimse sormuyor.
Bazı geceler babanın resmini ters çeviriyorsun. Arkasında hâlâ "Sandy" yazıyor.
-> epilog

# f_ciftci
@bg ciftlik_gece
Kane tehdidini o gün yerine getirdi. Sahibi olduğu banka çiftliğin bütün borcunu istedi, hem de sabaha kadar.
[sabotaj] Borç kâğıdının en altında bir satır daha vardı: "Sondaj hasarı." Kane kimin yaptığını başından beri biliyordu.
[!waltoldu] Walt verandada tüfeğiyle uyuyakalmıştı.
[waltoldu] June verandada, dedesinin sandalyesinde oturuyordu. Tüfek dizindeydi.
[flort=june ask=june] june(uzgun): Ahırı da alacaklar. Yağmurdan kaçtığımız ahırı. Bir şey yap, ne olur.
? Defteri yayınlarım. Zehirli varilleri herkes görsün. -> toprak_sabah ; tepki=tp1 ; defter !rusvet
? Birliği toplarım. On iki aile borcu birlikte öder. -> toprak_sabah ; tepki=tp2 ; birlik !rusvet
? Bütün birikimimi masaya koyarım. 4.000 dolar. -> toprak_sabah ; para-4000 toprakpara ; para>=4000 !rusvet
? June'a ön anlaşmayı itiraf eder, onunla savaşırım. -> ciftci_itiraf ; vicdan+2 ; rusvet
? İmzalarım. Yoruldum. -> kuyu_imza
? Tüfeği alır, Kane'in evine yürürüm. -> son_kan

# toprak_sabah
@bg ciftlik
Bankacı sabah 08.00'de masasını verandanın önüne kurdu. İnsanlar sıraya girdi. Kimi zarf uzattı, kimi kavanoz.
[tepki=tp2] On iki aile birlikte geldi. Kimse kimin ne kadar koyduğunu sormadı, bankacı sordu, cevap alamadı.
[tepki=tp1] Babanın defteri sabah gazetesindeydi. Bankacı gazeteyi çantasına saklamaya çalıştı, bir köşesi dışarıda kaldı.
[toprakpara] Dört bin dolarını ilk sen koydun. Arkandakiler bunu gördü.
Öğlene doğru dokuz yüz dolar eksik kaldı. Bankacı saatine bakıp duruyordu.
? Cebimdeki son parayı koyarım. -> toprak_sabah2 ; para-900 toprakson=para ; para>=900
? Beklerim. Bu kasabaya güveniyorum. -> toprak_sabah2 ; toprakson=bekle dost+1
? Bankacının yanına otururum. "Senin çocuğun hangi sudan içiyor?" -> toprak_sabah2 ; toprakson=soru vicdan+1

# toprak_sabah2
[toprakson=para] Son paranı masaya koydun. Bankacı saydı, bir daha saydı ve makbuzu yazdı. Eli titriyordu.
[toprakson=bekle] On beş dakika kimse gelmedi. Sonra tozun içinden bir otobüs çıktı. Komşu kasabanın çiftçileriydi. Kimse çağırmamıştı.
[toprakson=soru] Bankacı kalemi bıraktı. Cüzdanını çıkardı, dokuz yüz doları kendi koydu. "Ben bunu yapmadım," dedi. "Siz de görmediniz."
@set son=toprak
-> son_toprak

# kuyu_imza
Kâğıdı mutfak masasına yaydın. Kalem ağırdı. June kapıda duruyordu, bir şey demiyordu.
[!waltoldu] walt(uzgun): İmzalarsan kızmam. Ben de çok kere elime aldım o kalemi.
[waltoldu] Walt'ın şapkası sandalyenin arkasındaydı.
? İmzalarım. -> son_kuyu ; son=kuyu para+15000 june.g-5
? Kalemi bırakırım. "Sabahı bekleyelim." -> toprak_sabah ; vicdan+1 ; !rusvet
? Kalemi bırakırım. June'a her şeyi anlatırım. -> ciftci_itiraf ; vicdan+2 ; rusvet

# ciftci_itiraf
@set son=temiz
june(uzgun): Biliyordum. Dedem de biliyordu. Kane kâğıdı aynı gün gösterdi. Senin söylemeni bekledik.
Çiftliğin yarısını kaybettiniz. Kuyunun olduğu yarısını tuttunuz. Kane su davasında tökezledi, bir daha da kalkamadı.
@bg ciftlik
June o ay seninle az konuştu. Ama her sabah kahveni o koydu. Bunun ne demek olduğunu biliyordun.
-> sonra

# son_toprak
@bg ciftlik
Kane'in kamyonları kasabadan çıkarken kimse alkışlamadı. Herkes sadece arkalarından baktı.
[!waltoldu] walt(mutlu): Tapuya adını yazdırdım. İtiraz edersen çiti yediririm.
[waltoldu] june(mutlu): Dedem tapuya adını çoktan yazdırmış. Kenara da not düşmüş: "İtiraz ederse çiti yedir."
O yaz kuyudan çıkan su o kadar soğuktu ki dişlerin sızladı. Kendi suyundu.
-> zafer

# son_kuyu
@bg otobus
Çek ceketinin cebinde, valiz elinde. Yine aynı durak.
Arkanda vinçler çalışıyordu.
[!waltoldu] Walt şehre, oğlunun yanına taşındı. Şapkasını çitte unuttu.
[waltoldu] Kuyunun başındaki mezarın etrafından dolaşıyorlardı. Şimdilik.
June seninle vedalaşmadı.
@set junegitti
Zenginsin. Otobüs geldiğinde şoför nereye diye sordu. Cevabın yoktu.
-> epilog

# son_kan
@bg konak
Kane koltuğunda oturuyordu. İki bardak koymuştu.
kane: Geleceğini biliyordum. Otur. Babanın son sözünü merak etmiyor musun?
ben: Söyle.
kane: "Çocuğuma dokunma" dedi. Dokunmadım da. Akademideki o tek oy dışında. Oraya kadar sözümü tuttum sayılır.
Elin sabitti. Hayatında hiç bu kadar sabit olmamıştı.
kane: Yapamazsın. O yapamazdı.
? "Ben o değilim." Tetiği çekerim. -> son_kan2 ; son=kan
? Silahı masaya bırakırım. "Haklısın. Yapamam." -> kan_birak ; son=temiz vicdan+3

# kan_birak
Kane silaha baktı, sonra sana. Uzansa alırdı. Uzanmadı.
kane(uzgun): O da bana böyle bakmıştı. Kızgın değildi. Üzgündü. En çok buna kızdım.
Grant'i aradın. O gelene kadar karşılıklı oturdunuz. Kane bütün geceyi anlattı, sen yazdın.
Kâğıdın altına adını attı. On üç yıl sonra ilk kez doğru bir raporu imzalıyordu.
-> sonra

# son_kan2
ben: Ben o değilim.
Söylerken içinde bir şey koptu. Hayatın boyunca "Ben Ethan Carter'ın çocuğuyum" diyerek ayakta kalmıştın.
@off
Tek bir ses. Sonra çok uzun bir sessizlik.
@bg yol_gece
Kan borcu ödendi. Karşılığında adını, evini ve aynadaki yüzünü verdin. Kavanozdaki çiviler hâlâ o çekmecede.
-> epilog

# son_montana
@bg montana_kis
Otobüs seni karların arasında indirdi. Annen kapıdaydı. Sanki hep oradaydı.
clara(uzgun): Pazar değil bugün.
ben: Pazarı bekleyemedim.
@bg mutfak
clara(mutlu): Yemek sıcak.
Çekmeceden kavanozu aldın. On iki çivi. İkiniz birlikte çatıya çıktınız. Bacakların titredi, annen merdiveni tuttu.
@bg montana_kis
Son çiviyi çakarken annen aşağıdan seslendi. Sesi çatladı.
clara(uzgun): Sözünü sen tuttun.
[defter] Defteri eyalet savcısına postaladın. Kane'in tutuklandığını ahırda, radyodan duydun. Kapattın ve ineği sağmaya devam ettin.
[!defter] Bazı geceler Sandy'yi düşünüyorsun. Su kulesini ve çıkmadığın merdiveni.
İlk yağmurda ikiniz de tavana baktınız. Tek damla düşmedi.
[!ask=yok !ask=bitti] -> montana_telefon
-> epilog

# montana_telefon
@bg mutfak
Akşam telefon elindeydi. {sevin} numarasını üç kez yazdın, üç kez sildin.
clara: Çevir artık şu numarayı. Yemek soğuyor.
? "Gel. Burada bir oda daha var." -> montana_gel ; montanagel sev.r+2
? "Bekleme beni. Ben artık buradayım." -> montana_bitti ; sev.r-5 sev.s+1
? "Bilmiyorum ne diyeceğimi. Yalnız sesini duymak istedim." -> montana_gel ; montanagel guven+2

# montana_gel
sev(uzgun): Gideceğini bana söylemedin. Buna çok kızdım.
sev: Kar var mı orada? Botum yok. Bot alıp geleyim o zaman.
-> epilog

# montana_bitti
sev(uzgun): Tamam. Bunu telefonda söylediğin için kızacağım. Ama söylediğin için teşekkür ederim.
@set ask=bitti
Annen tabağını önüne koydu, bir şey sormadı.
-> epilog

# epilog
@ch Son Söz | Sonra ne oldu?
@bg gunbatimi
[son=nobet] -> epilog_olum
[son=serif !s_nobet_kurtul] İki yıl sonra Grant emekli oldu ve yıldızını sana taktı.
[son=serif !s_nobet_kurtul !akademi=kazandi] Akademi özür mektubu gönderdi. Çerçeveletmedin. Bir çekmeceye koydun, bir daha açmadın.
[son=serif !s_nobet_kurtul akademi=kazandi] Ortiz törene geldi.
[son=serif !s_nobet_kurtul akademi=kazandi] ortiz(mutlu): Adını sormaya devam et.
[son=serif !s_nobet_kurtul rozet=iyi] En arkada Pete'in dükkânında çalışan çocuk vardı. Elinde bir paket mum. Şaka olsun diye getirmişti.
[son=serif !s_nobet_kurtul kirliel] Çekmecede hâlâ o zarflardan biri duruyordu. Çocuğun dosyasını yeniden açtın ve altına kendi adını yazdın.
[s_nobet_kurtul] Bir yıl sonra Grant yıldızını sana verdi. Şerif olarak ilk kararın akşam 18.00'de eve gitmek oldu.
[s_son_serif_istifa] Kasabanın gece bekçisi oldun. Kapıları, kilitleri, insanları okuyorsun. Baban gibi.
[s_avukat_doner] Büroda ücretsiz dilekçe yazıyorsun. Tabelada adın yok ama herkes yerini biliyor.
[kostebekuyari] Bir zarf geldi. İçinde başka bir şehirde çekilmiş bir garaj fotoğrafı vardı. Tabelada Simon'un adı yazıyordu, yanında boş bir yer duruyordu.
[s_kostebek_ortak] İçeriden her ay Simon'un mektubu geliyor. İlkinde tek cümle vardı: "Hâlâ kızgınım. Çorap yolla."
[ask=june guven>=6 !son=kan !son=kral !son=kirli !son=yumruk !son=kuyu !son=seytan !son=montana !gelecek=git !gelecek=bekle !son=hapis] june(mutlu): Dün ahırda bir tay doğdu. Adını sen koyacaksın. "Çit" deme, sakın.
[ask=june guven<6 !gelecek !son=hapis !son=kan !son=kral !son=kirli !son=yumruk !son=kuyu !son=seytan !son=montana] June'la hâlâ birliktesiniz. Bazen sana uzun uzun bakıyor. Sormadığı soruyu ikiniz de biliyorsunuz.
[ask=vera guven>=6 !gelecek=git !gelecek=bekle !son=hapis !son=kan !son=kral !son=kirli !son=yumruk !son=kuyu !son=seytan !son=montana] vera(mutlu): Tabelaya senin adını da yazdırdım. İtiraz etme, boyası kurudu.
[ask=vera guven<6 !gelecek !son=hapis !son=kan !son=kral !son=kirli !son=yumruk !son=kuyu !son=seytan !son=montana] Mady sana bir tabure ayırdı ama anahtarını vermedi. Henüz.
[ask=daniel guven>=6 !gelecek=git !gelecek=bekle !son=hapis !son=kan !son=kral !son=kirli !son=yumruk !son=kuyu !son=seytan !son=montana] daniel(mutlu): Dans kursuna yazıldık. İkinci derste hoca paramızı geri verdi.
[ask=daniel guven<6 !gelecek !son=hapis !son=kan !son=kral !son=kirli !son=yumruk !son=kuyu !son=seytan !son=montana] Daniel nöbet çıkışı hâlâ sana uğruyor. Yorgunluğunu anlatıyor. Sen kendininkini anlatmıyorsun.
[ask=dana guven>=6 !gelecek=git !gelecek=bekle !son=hapis !son=kan !son=kral !son=kirli !son=yumruk !son=kuyu !son=seytan !son=montana] dana(mutlu): Akşam 18.00'de telsizi kapatıyorum. Kasaba alıştı. Ben de alışıyorum.
[ask=dana guven<6 !gelecek !son=hapis !son=kan !son=kral !son=kirli !son=yumruk !son=kuyu !son=seytan !son=montana] Dana nerede olduğunu her gece söylüyor. Sen sorulmadan söylemiyorsun. O da artık sormuyor.
[ask=amila guven>=6 !gelecek=git !gelecek=bekle !son=hapis !son=kan !son=kral !son=kirli !son=yumruk !son=kuyu !son=seytan !son=montana] amila(mutlu): Saçımı kahverengi yapacaktım. "Yapma," dedin. Tek kelimeyle ikna oldum.
[ask=amila guven<6 !gelecek !son=hapis !son=kan !son=kral !son=kirli !son=yumruk !son=kuyu !son=seytan !son=montana] Amila kaldı. Güven ise geri dönmek için acele etmiyor.
[gelecek=evli] Kapının üstünde artık iki isim yazıyor. Harfleri yine biraz yamuk.
[gelecek=boyle] Kimse size "evli misiniz" diye sormuyor. Sorana ikiniz birden başka bir şey anlatıyorsunuz.
[gelecek=bekle] Bir yıl sonra yeniden sordun. {sev} bu kez hiç düşünmedi.
[gelecek=git !ask=yok !ask=bitti] Yeni evinizin mutfağı daha büyük. İlk iş olarak musluğu açtınız, bardağı ışığa tuttunuz ve içtiniz.
[gelecek=git ask=yok] Haritada gitmediğin yerleri işaretliyorsun. Sandy'nin yanında küçük bir ev çizimi var.
[gelecek=montana] Çatıyı tamir ettin. Yağmurlu gecelerde annenle mutfakta oturup hiç damla düşmeyen tavana bakıyorsunuz.
[son=hapis !ask=yok !ask=bitti guven>=6] {sev} her pazar üç saat yol geliyor. Camın öbür tarafına avucunu koyuyor. Günleri birlikte sayıyorsunuz.
[son=hapis !ask=yok !ask=bitti guven<6] {sev} ayda bir mektup yazıyor. Son satırı hep aynı: "Çıkınca konuşuruz."
[ihanetson=otur] Kapında artık iki kilit var. Geçen ay üçtü.
[lydiatanik=kac] Lydia'dan her yıl bir kart geliyor. Pul başka bir ülkeden. Yazı yok, yalnız bir gül çizimi.
[lydiatanik=evet|kendi !lydiadost !son=victor !vicgitti] Lydia kasabadan gitmedi. Konağın bahçesindeki gülleri söküp yerine domates dikti.
[para>=15000 !son=kral !son=seytan !son=kuyu !son=kirli] Hesabında hiç görmediğin kadar para var. Yarısıyla kliniğe bir hemşire tutuldu. Kim ödüyor, kimse bilmiyor.
[ask=june montanagel son=montana] June bahar gelince Montana'ya geldi. Veteriner çantası kolundaydı. "Burada da hayvan var, değil mi?" dedi.
[ask=vera montanagel son=montana] Mady her ay bir kartpostal gönderiyor. Hepsinde aynı cümle: "Kahve hâlâ iki dolar."
[ask=daniel montanagel son=montana] Daniel yazın geldi, kışın gitmedi. Montana'nın artık dans edemeyen bir doktoru var.
[ask=dana montanagel son=montana] Dana Montana'da devriye işi buldu. Kışın yollar kapanınca ikiniz de evdesiniz.
[ask=amila montanagel son=montana] Amila çiftliği ilk kez gördü. "Demek hep buradaydın," dedi.
[ask=june son=kan] June kapısını bir hafta açık bıraktı. Sonra kapattı.
[ask=vera son=kan] Mady taburen için kimseye izin vermiyor. Geri gelmeyeceğini de biliyor.
[ask=daniel son=kan] Daniel telefonunu hâlâ sessize almıyor. Belki ararsın diye.
[ask=dana son=kan] Dana dosyanı kapatmadı. Arama kararını her sabah çekmecesine geri koyuyor.
[ask=amila son=kan !amiladost] Amila bu kez terk eden taraf değildi. Bunun nasıl bir his olduğunu öğrendi.
[!ask=yok !ask=bitti son=kral] {sev} bir sabah not bırakmadan gitti. Peşinden adam göndermedin. Bu, yaptığın son iyi şeydi.
[!ask=yok !ask=bitti son=kirli] {sev} yıldızına baktı, sonra sana. İkisini de tanımadı.
[!ask=yok !ask=bitti son=seytan] {sev} karar günü salondaydı. Çıkarken seni beklemedi.
[!ask=yok !ask=bitti son=kuyu] Otobüsün camından son kez meydana baktın. {sev} orada değildi.
[!ask=yok !ask=bitti son=yumruk] {sev} hâlâ yanında. Sen eve girince sesini alçaltıyor. Fark ettiğini bilmiyor.
[seattle=git !ask=amila] Amila Seattle'dan bir kartpostal yolladı. Kocaman bir duvar, en üstte senin istediğin balina.
[amilabekler ask=yok|bitti !son=kan !son=kuyu !son=montana !son=hapis] Amila duvardaki boşluğu doldurmadı. Her akşam geçerken "Hâlâ boş," diyorsun. "Hâlâ bekliyor," diyor.
[seattle=kal ask=june|vera|daniel|dana] Amila gitti sonunda. {sev} mavi bir şey gördüğünde sana bakıyor. Sen başka yere bakıyorsun.
[s_mavi_harf !ask=amila !mavi=aldatti] Amila'nın duvarı kasabanın kartpostalı oldu. Köşesinde imzası duruyor: küçük bir balina.
[s_mavi_harf !ask=amila mavi=aldatti] Amila duvarı bitirdi ve gitti. Boyası solmadı. Siz de artık solsun istemiyorsunuz.
[biraktin=june] June sokakta selam veriyor. Durup konuşmuyor.
[biraktin=vera] Mady kahveyi hâlâ dolduruyor. İki dolar. Artık indirim yok.
[biraktin=daniel] Daniel reçeteni yazarken gözlerine bakmıyor. Yazısı ilk kez okunuyor.
[biraktin=dana] Dana karşılaşınca şapkasına dokunuyor. Kasabada herkese yaptığı gibi.
[ikisidegitti !son=kan !son=kuyu !son=montana] {sev} ve {giz} arada bir aynı masada kahve içiyor. İçeri girdiğinde ikisi de susuyor.
[birakti !son=kan !son=montana] Defter hâlâ su kulesinin tepesinde. Yukarı her baktığında içinde ne yazdığını düşünüyorsun.
[danagece !ask=dana !son=kan !son=kral !son=kirli !son=yumruk !son=montana] Dana o fırtınalı geceden hiç söz etmedi. Ama ofisteki gaz lambası hâlâ dolu, viski şişesi hâlâ aynı çekmecede.
[yasak !son=kan !son=montana] Konağı devlet sattı. Önünden geçerken Kane'in çalışma odasının penceresine hâlâ bakıyorsun.
[yabancigece yabanci=nora ask=yok !son=kan !son=montana] Bir dergi postayla geldi. Kapağında moteldeki pencere ve senin sırtın vardı. İçinden not çıkmadı. Dergiyi duvara astın.
[yabancigece yabanci=luca ask=yok !son=kan !son=montana] Bazı geceler radyoda "Altı Numara, Sandy" çalıyor. Sesini açıyorsun. Bitince bir süre kapatmıyorsun.
[yabancigece !son=hapis yabancisoyledi !ask=yok !ask=bitti !son=kan !son=kuyu] Motelin altı numarasının kilidini kendin değiştirdin. {sev} aleti uzattı, bir şey söylemedi.
[junegitti] June başka bir kasabada küçük bir klinik açtı. Duvarında çiftliğin eski bir resmi asılı.
[ask=yok yemin !son=victor] Kimseye âşık olmadın. Yeminini tuttun.
[ask=yok !yemin !son=hapis !son=victor !gelecek] Kimseye âşık olmadın. Yine de kapıyı kilitlemiyorsun.
[ask=yok !gelecek !son=victor] Bazı akşamlar bunun bir zafer mi, ceza mı olduğunu düşünüyorsun.
[ryandost !ryanoldu !son=hapis !son=montana !son=ihanet] ryan(mutlu): Borcum bitti! Son taksiti bugün ödedim. Kutlamaya geliyoruz.
[ryandost !ryanoldu !son=hapis !son=montana !son=ihanet] samuel: Pizza bizden. Sözleşmenin yeni kopyasını da getiriyoruz.
[ryankus !ryanoldu !ihanet] Ryan'dan ses çıkmadı. Samuel bayramlarda yazıyor, kısa cümlelerle.
[tommyyarali] Tommy topallıyor. "Havalı duruyor," diyor. Sen her seferinde başka yere bakıyorsun.
[tommydost !tommyyarali] Tommy moteli devraldı. Annesi resepsiyonda oturuyor, gelen herkese çorba ikram ediyor.
[ryanoldu !son=hapis !son=montana !son=ihanet] Samuel her yıl çatıdaki o geceyi kutluyor. Üç dilim pizza söylüyor, ikisini yiyorsunuz.
[waltoldu] Walt'ın kuyusu hâlâ akıyor. June başına onun hasır şapkasını astı.
[ihanet !ryanoldu !affetti] Ryan'la bir daha konuşmadın. Bazen telefonun çalıyor, karşıda sadece nefes sesi var. Kapatmıyorsun.
[ihanet affetti !ryanoldu !son=hapis] Ryan bir pazar sabahı kapını çaldı. Elinde yanmış yumurta vardı. İçeri aldın.
[lydiadost !lydiatanik=kac|hapis !son=victor !son=kral !son=kirli !son=seytan] Lydia deniz kenarında bir çiçekçi açtı. Kartları artık kendi eliyle yazıyor.
[lydiagece ask=yok !son=victor !vicgitti=red !son=kral !son=hapis !lydiatanik=kac|hapis !gelecek=git !gelecek=montana] Lydia bir gün döndü. Kapıda durdu, "Kilitli mi?" dedi. Değildi.
[baris] {sev} çayını bitirdi. Ertesi gün yine geldi. Bir ay sonra ikinci sandalyenin yeri belli oldu.
[bebek !ask=bitti !son=kan !son=kirli !son=kral !son=kuyu !son=seytan] Kızınıza babanın adından gelen bir ad verdiniz: Ethel. Onun gibi az konuşuyor, dikkatle dinliyor.
[bebek ask=bitti !baris cins=e] Her ay bir zarf geliyor. İçinde bir fotoğraf. Duruşu sana benziyor. Arkasında tarih var, adres yok.
[bebek ask=bitti !baris !gebe cins=k] Her ay bir zarf geliyor. İçinde bir fotoğraf. Her seferinde biraz daha büyümüş oluyor. Arkasında tarih var, adres yok.
[bebek ask=bitti !baris gebe !son=kan !son=kirli !son=kral !son=kuyu !son=seytan] Kızına babanın adından gelen bir ad verdin: Ethel. Her ay bir zarfa bir fotoğrafını koyup {seve} yolluyorsun. Cevap gelmiyor ama zarf da geri dönmüyor.
[lydiatanik=hapis] Lydia içeriden her ay aynı mektubu yolluyor. "Haklıydın," yazıyor, başka bir şey yazmıyor.
[vicgitti=kart !ask=yok] Yılda bir kart geliyor. Üstünde deniz var. Arkasında tek cümle: "Bileti hâlâ saklıyorum. V."
[ask=bitti !baris !son=bosyatak !son=ihanet] {sevden} haber çıkmadı. Radyoda onun hep yanlış söylediği şarkı çıkınca sesini açıyorsun.
[annekal=evet gelecek=git !ask=yok !ask=bitti] Annen Sandy'de kaldı. "Ben yeni yerleştim," diyor telefonda. "Siz gelin. Yemek yedin mi?"
[annekal=evet gelecek=git ask=yok|bitti] Annen Sandy'de kaldı. "Ben yeni yerleştim," diyor telefonda. "Sen gel. Yemek yedin mi?"
[annekal=evet !gelecek=git] Annen her sabah kapını çalıyor. "Yemek yedin mi?" diyor. "Yalan söyleme."
[!annekal=evet !gelecek=montana !son=kan !son=montana] Her pazar anneni arıyorsun. "Yemek yedin mi?" diyor. "Yalan söyleme."
[son=kan] Annen pazar günleri telefonun başında oturuyor. Çalmıyor.
@end

# epilog_olum
@bg gunbatimi
@muzik veda
clara(uzgun): İkisini de aynı kasaba aldı benden. İkisi de doğru olanı yaparken gitti.
[!ask=yok !ask=bitti] {sev} her yıl panayır gecesi meydana geliyor. Bir şarkı boyunca duruyor, sonra gidiyor.
[ryandost !ryanoldu] Ryan ve Samuel mezarına bir kaktüs dikti. Ryan şaka yapmaya çalıştı. Yapamadı.
[ryankus !ryanoldu] Ryan cenazeye geldi. Konuşma yapmadı. Herkes gittikten sonra mezarının başında bir saat daha oturdu.
[bebek cins=e] Bir çocuk, hiç görmediği birinin duruşuyla duruyor. Herkes görüyor, kimse söylemiyor.
[bebek gebe] Bir çocuk, hiç görmediği birinin duruşuyla duruyor. Herkes görüyor, kimse söylemiyor.
[bebek cins=k !gebe] Bir çocuk her akşam senin resmine iyi geceler diyor.
[cesur] Defter şimdi eyalet müzesinde. İlk sayfası açık duruyor: "Korkmadan değil, korkarak."
@end

# lise
[okul=yuzlesti] Cole özür dilemedi. Ama o günden sonra insanlar sana bir şey anlatırken seslerini alçalttı. Sır tutacağını anlamışlardı.
[okul=anlatmadi] Cole yıl sonuna kadar her öğlen yanına oturdu. Babanı hiç sormadı. Bazen arkadaşlık buydu.
[okul=sustu] O yıl kimseye bir şey anlatmadın. Soran da olmadı. Kolaydı, biraz da ıssız.
[okul=anladi] Cole şaşırdı. Yıllar sonra bile sana selam verirken gözünü yere indirdi.
@bg montana_kis
On altı yaşında bir şubat gecesi ahırda bir inek doğuruyordu. Veteriner kar yüzünden gelemiyordu.
clara: Elini ver. Korkarsan söyle, ama elini çekme.
İki saat sürdü. Buzağı titreyerek ayağa kalktığında ikiniz de samanın üstüne yığıldınız.
ben: Babam burada olsa "Vakit alır" derdi.
clara(mutlu): Her şeye derdi. Düğünümüze de geç kaldı, onu da söyledi.
İlk kez babandan gülerek söz etmiştiniz.
clara(uzgun): Ayakkabıları hâlâ kapının önünde. Kaldıramıyorum.
? "Ben kaldırırım anne." -> lise_kaldir ; saygi+1 clara.a+1 clara.s+1
? "Kalsın. Orada dursun." -> lise_kalsin ; vicdan+1 clara.a+1
? Yanına oturur, elini tutarım. -> lise_el ; dost+1 clara.a+2

# lise_kaldir
Ayakkabıları kutuya koyup dolaba kaldırdın. İki yıl sonra denedin, ayağına tam oldu. O gün okula onlarla gittin.
-> mektup

# lise_kalsin
Ayakkabılar kaldı. Her sabah önlerinden geçerken yavaşladın. Annen de yavaşlıyordu.
-> mektup

# lise_el
Sabaha kadar öyle oturdunuz. Buzağı aranıza girip uyudu.
-> mektup

# mektup
@bg mutfak
O kış bir gece annenin sesine uyandın. Uykusunda konuşuyordu, tek bir kelime: "Sandy." Sabah sordun. "Rüya görmüşüm," dedi ve bakmadı.
@kisi ben
Lisenin son yılında saçını boyamak geldi aklına. Kasabada bunu yapan ilk kişi olacaktın.
? Maviye boyarım. -> mektup2 ; sac=mavi
? Kızıla boyarım. -> mektup2 ; sac=kizil
? Yeşile boyarım. -> mektup2 ; sac=yesil
? Siyaha boyarım. -> mektup2 ; sac=siyah
? Boyamam. Kendi rengim kalsın. -> mektup2 ; sac=dogal

# mektup2
@kisi ben
[!sac=dogal] Boyayı banyoda, eski bir havluyla yaptın. Lavaboda iz kaldı.
[sac=mavi] clara: Baban görse önce güler, sonra "yakışmış" derdi.
[sac=kizil] clara(mutlu): Uzaktan bakınca ahır yanıyor sandım. Yakışmış ama.
[sac=yesil] clara(mutlu): Çimene uzanma, bulamayız seni. Şaka yapıyorum. Yakışmış.
[sac=siyah] clara(saskin): Bir an tanıyamadım. Ciddi görünüyorsun. Yakışmış.
[sac=dogal] clara(mutlu): Komşunun kızı boyatmış, annesi bir hafta konuşmadı. Senin rengin güzel, kalsın.
Son sınıfta hukuk okumaya karar verdin. Babanın dosyasında tek bir kelime vardı: "Kaza." Kelimelerin arkasını okumayı öğrenmek istiyordun.
Mutfak masasında iki zarf vardı. İkisi de kabul mektubuydu. Los Angeles bin beş yüz kilometre uzaktaydı, Missoula üç saat.
clara(saskin): Los Angeles mı? Orada kışın ne yiyorsunuz siz?
ben: Daha karar vermedim. Hasat var, çatı akıyor...
clara: Çatı ben gelin geldiğimde de akıyordu. Kovayı koyarım, olur biter.
clara(uzgun): Benim için kalma. Benim için gitme de. Sonra bir gün bana kızarsın, ben o günü görmek istemiyorum.
? Los Angeles'a giderim. Beni tanımayan bir yere. -> la ; sehir=la saygi+1 clara.s+1
? Missoula'da okurum. Hafta sonları eve gelirim. -> kal ; sehir=mt vicdan+1 clara.a+2 clara.g+1

# kal
@ch Bölüm 2, eve yakın | Missoula
@bg kampus
Missoula küçük bir üniversite şehriydi. Dağlar her sokağın sonunda duruyordu. Cuma otobüsüyle eve, pazar otobüsüyle derse gidiyordun.
Bu yüzden kimseyi tanımadın. İnsanlar hafta sonları tanışıyordu, sen ise çit onarıyordun.
Kasım'da ilk kar düştüğünde kütüphanenin önünde parmak arası terlikle duran birini gördün.
ryan(saskin): Ben Kaliforniya'ya gidecektim! Başvuru formunda yanlış kutuyu işaretlemişim. Bir alttakini. Kendimi burada buldum.
ben: Ayakların morarmış.
ryan: Biliyorum. Hissetmiyorum. Bu iyi bir şey mi?
? Yurttaki yedek botlarımı veririm. -> la_ilk ; dost+1 ryan.a+2 ryan.g+1 iz:yardim tepki=kal1
? "Bot yirmi dolar. Taksit olur." -> la_ilk ; saygi+1 ryan.a+1 ryan.s+1 tepki=kal2
? Dükkânı tarif eder, yoluma giderim. -> la_ilk ; ryan.a-1 ryan.q+1 tepki=kal3

# la_gece
@bg yurt
[anne=geldi] Bir ay sonra döndüğünde bütün derslerin notları masandaydı. Samuel tek tek, okunaklı yazmıştı.
[anne=para] Gece vardiyalarında uyuyakalıyordun. Ryan yoklamada senin yerine "Burada," diyordu. İki farklı sesle.
[anne=inandi] Annen her pazar "İyiyim," dedi. Sen de her pazar "Tamam," dedin. İyi olmadığını ikiniz de biliyordunuz.
[babaanlatti] Samuel babanı kimseye anlatmadı. Ryan o günden sonra babalar hakkında şaka yapmadı. Kelimeyi o kış verdin: "Dostlarım."
[!babaanlatti] Zorlamadılar. Bahar geldiğinde bir baktın, "dostlarım" demişsin. Ne zaman başladığını bilmiyordun.
[sehir=la] @bg la
[sehir=mt] @bg kampus
İkinci yılın final haftası üçünüz çatıya çıktınız. Bir pizza, tek çatal, sebebi hatırlanmayan bir iddia.
ryan: Oyun oynayalım. Herkes en büyük korkusunu söylesin. Ben başlıyorum: Samuel'in şarkı söylemesi.
samuel: Benimki, bir gün üçümüzün birbirini aramayı unutması.
Ryan'ın gülüşü yarıda kaldı. İkisi de sana baktı. Sen çatının kenarından üç metre geride oturuyordun.
? "Yükseklik. Şu an terliyorum." -> gece_yuk ; dost+1 ryan.a+1 samuel.a+1
? "Birini daha kaybetmek." -> gece_kayip ; vicdan+1 dost+1 ryan.a+1 samuel.g+2 iz:soz
? "Korkmam ben." -> gece_yok ; saygi+1 samuel.q+1 iz:yalan

# kyle
@bg kutuphane
Üçüncü yıl masanıza biri daha oturmaya başladı. Kyle. Notlarını paylaşır, hesabı öder, herkesin doğum gününü bilirdi.
kyle(mutlu): Sizi bir süredir izliyorum. Benim böyle arkadaşlarım yok. Yer var mı?
ryan: Sandalye var. Yer ayrı konu.
Samuel sana baktı. Son sözü sana bırakıyordu.
? "Otur. Dördüncü sandalye boş duruyordu." -> la_ask ; kyle=dost dost+1 kyle.g+2 kyle.a+3 ryan.a+1
? "Derste görüşürüz." Mesafeli kalırım. -> la_ask ; kyle=uzak saygi+1 kyle.a-1 samuel.s+1

# gece_yuk
ryan(saskin): Yarım saattir çatıdayız! Neden söylemedin?
ben: Pizza vardı.
İkisi iki koluna girip seni aşağı indirdi. Pizza bitince Ryan kutunun kapağına bir cümle yazdı: "Kimse kimseyi kaybetmesin." Üçünüz imzaladınız.
O günden sonra hep zemin katta buluştunuz.
-> kyle

# gece_kayip
samuel: O zaman anlaşalım. Kimse kimseyi kaybetmesin.
Ryan pizza kutusunun kapağına bir sözleşme yazdı. Üçünüz imzaladınız. Hukuken geçersizdi, bunu sen söyledin. Yine de sakladınız.
-> kyle

# gece_yok
ryan: Tabii. O yüzden mi kenara bir kez bile bakmadın?
Dostların bunu görmüş ve üstüne gitmemişti. Samuel yerini değiştirdi, seninle kenarın arasına oturdu.
Ryan yine de pizza kutusunun kapağına bir şey yazdı: "Kimse kimseyi kaybetmesin." Üçünüz imzaladınız.
-> kyle

# la_ask
@ch Bölüm 3 | Mavi
@bg kutuphane
[kyle=dost] Kyle kısa sürede dördüncünüz oldu. Taşınırken kamyonet buldu, hastalanınca ilaç getirdi. Ona da "dostum" dedin.
[kyle=uzak] Kyle bir iki kez daha uğradı, sonra başka bir masa buldu.
Dördüncü yıl kütüphanede gece vardiyası aldın. Her salı aynı kişi kapanıştan beş dakika önce geliyordu.
[sac=mavi] Saçları maviydi, seninkiyle aynı mavi.
[!sac=mavi] Saçları masmaviydi, kapıdan girdiği an fark ediliyordu.
Aldığın paranın bir kısmını kenara koyuyordun. Yaz gelene kadar 400 dolar biriktirdin.
@set para+400
amila: Fotokopi makinesi benden nefret ediyor. Sende bir çözümü vardır.
ben: Fişe takılı değil.
amila(mutlu): Demek nefret değilmiş, ilgisizlikmiş. Bu daha kötü.
Bir sonraki salı fotokopi çekmedi. Sadece geldi.
[sac=mavi] amila(mutlu): Aynı boyayı kullanıyoruz. Marketteki son kutuyu alan sensin demek.
[sac=kizil|yesil|siyah] amila(mutlu): Sen de saçını boyuyorsun. Marketteki son mavi kutuyu ben aldım, iyi ki aynı rengi seçmemişsin.
[sac=dogal] amila(mutlu): Saçıma bakıyorsun. Kendi rengim değil, evet. Seninki kendi rengin, belli.
amila: Üç haftadır bana adımı sormuyorsun. Kaba mısın, çekingen mi?
? "Çekingenim. Adın ne?" -> amila_tani ; vicdan+1 ilgi+1 amila.g+2 amila.r+1 tepki=la_ask1
? "Ziyaretçi defterinde yazıyor. Amila." -> amila_tani ; ilgi+1 amila.a+2 amila.r+1 tepki=la_ask2
? "Beş dakikan kaldı, kapatıyoruz." -> amila_tani ; saygi+1 amila.s+1 amila.r+1 tepki=la_ask3

# amila_tani
[tepki=la_ask1] amila(mutlu): Amila. Çekingenler genelde daha iyi dinler. Bakalım.
[tepki=la_ask2] amila(saskin): Demek deftere baktın. Üç haftadır. Ve bir şey demedin.
[tepki=la_ask3] amila(mutlu): Beş dakika bana yeter. Bu arada adım Amila. Sormadın ama söyleyeyim.
Amila resim okuyordu. Hızlı konuşur, uzun susardı. İlk ay sadece kapanıştan sonra otobüse kadar birlikte yürüdünüz.
amila: Sen hiç kimseden söz etmiyorsun. Ben sana dişçimi bile anlattım.
ben: Alışkanlık.
amila: Kötü bir alışkanlık. Sigara gibi. Bırakması zor, yanındakine de zararı var.
@bg yurt_salon
İkinci ay Amila'yı arkadaşlarınla tanıştırdın. Yurdun ortak salonunda eski bir bilardo masası vardı.
ryan(mutlu): Kaybeden pizzayı ısmarlar. Baştan söyleyeyim, ben hiç kaybetmem.
On dakika sonra pizzayı Ryan ısmarlıyordu.
amila(mutlu): Bilardo oynamayı bilip bilmediğimi hiç sormadın ki.
Pizza beklerken Amila, Samuel'in kitabının kenarına küçük bir balina çizdi.
samuel(saskin): Kitabıma balina mı çizdin?
amila: O benim imzam. Resimlerime adımı yazmam, bir balina çizerim.
samuel(mutlu): Normalde buna kızardım. Güzel olmuş.
@bg kampus
Üçüncü ay bir akşam ona Montana'yı anlattın. Kar sesini, ahırı, on iki çiviyi. Amila bitene kadar elini tuttu.
? "Bunu burada kimse böyle dinlemedi." -> amila_gece ; vicdan+1 ilgi+1 amila.g+2 amila.r+2 tepki=amila_tani1
? "Şimdi sıra sende. En kötü günün?" -> amila_gece ; dost+1 ilgi+2 amila.a+2 amila.r+1 tepki=amila_tani2
? Konuyu değiştiririm. Fazla açıldım. -> amila_gece ; saygi+1 ilgi-1 amila.q+1 tepki=amila_tani3

# amila_gece
[tepki=amila_tani1] amila: Çünkü kimse "sonra ne oldu" demiyor, değil mi? Ben hep sonrasını merak ederim.
[tepki=amila_tani2] amila(uzgun): Annemin beni havaalanında yanlış kapıya götürdüğü gün. Bilerek yapmıştı. Gitmeyeyim diye.
[tepki=amila_tani3] amila: Tamam. Kapıyı kapattın. Ben eşikte otururum, acelem yok.
@bg camasirhane
@muzik ask
Bir akşam çamaşırhanede yan yana oturuyordunuz. Makine sıkmaya geçti. Amila yüzünü sana çevirdi ve bekledi.
? Onu öperim. -> amila_opucuk ; amila.r+2
? "Dur. Senden hoşlanıyorum ama önce konuşalım." -> amila_konus ; amila.g+2 vicdan+1
? Geri çekilirim. "Arkadaş kalalım." -> amila_arkadas ; mavi=dost amiladost amilakapi amila.r-3 amila.s+1

# amila_konus
amila: Makinenin sesini bastırarak mı konuşacağız? Peki. Sen beni nasıl görüyorsun? Arkadaşın mıyım, sevgilin mi?
? "Sevgilim ol." -> amila_opucuk ; amila.r+2 amila.g+1
? "Arkadaşım. Seni kaybetmek istemiyorum." -> amila_arkadas ; mavi=dost amiladost amilakapi amila.r-2 amila.g+1

# amila_arkadas
amila(uzgun): Tamam. Arkadaş. Bunu şimdi duymam daha iyi.
@bg kutuphane
İki hafta kütüphaneye uğramadı. Üçüncü salı geldi ve masana bir kahve bıraktı.
amila(mutlu): Arkadaşlar kahve getirir. Kural bu. Haftaya sıra sende.
Son sınıfta bir cuma ilk sergisi açılıyordu. Aynı gün polis akademisi hazırlık kursunun deneme sınavı vardı.
? Sergiye giderim. -> amila_arkadas2 ; amila.a+3 amila.g+1 sergi=gitti
? Sınava girer, sergiye sonra uğrarım. -> amila_arkadas2 ; akd+2 amila.a-1 sergi=gec
? Önceden söylerim: "Sınavım var, gelemem." -> amila_arkadas2 ; akd+2 vicdan+1 amila.g+1 sergi=soyledi

# amila_arkadas2
[sergi=gitti] @bg galeri
[sergi=gitti] amila(mutlu): Geldin! Şu tabloya bak. Çitin yanındaki sensin. Arkadaşlarımı da çizerim ben.
[sergi=gec] @bg galeri
[sergi=gec] amila: Kapanışa beş dakika var. Neyse, geldin. En sevdiğin tabloyu söyle, çabuk.
[sergi=soyledi] amila: Söylemen iyi oldu. Sana resimlerin fotoğrafını çektim. Hepsinde Ryan var, çerçeveye girip durdu.
O yıl çabuk geçti. Ryan, Samuel, Amila ve sen aynı masada ders çalıştınız. Aranızda söylenmemiş bir şey kalmadı.
-> mezuniyet

# amila_opucuk
@bg camasirhane
@muzik ask
İlk öpücüğünüz makinenin gürültüsünde oldu. İkiniz de hiçbir şey duymadınız ve aynı anda güldünüz.
@bg yurt
@muzik ask
Bir ay sonra yağmurlu bir geceydi. Ryan ile Samuel hafta sonu için şehir dışına çıkmıştı. Oda ilk kez yalnız ikinizindi.
[ilk=logan] -> logan_gece
Öpüşürken Amila'nın elleri titremeye başladı. Geri çekildi, yatağın kenarına oturdu, yüzünü avuçlarına gömdü.
amila(uzgun): Bir şey söylemem lazım. Gülersen seni pencereden atarım.
ben: Gülmem.
amila(uzgun): Ben daha önce kimseyle olmadım. Yirmi iki yaşındayım. Herkes çoktan olmuştur sanıyor, ben de düzeltmiyorum.
Yağmur cama vuruyordu. Senin de kimseye söylemediğin şey aynıydı.
? "Ben de. Hiç." -> amila_ilk ; ilkgece=ikimiz amila.g+3 amila.r+2 vicdan+1
? "Peki istiyor musun? Benim için değil, kendin için." -> amila_ilk ; ilkgece=sordu amila.g+3 amila.s+2
? "Bu gece olmak zorunda değil." Yalnız sarılırım. -> amila_bekle ; ilkgece=bekledi amila.g+4 vicdan+1

# logan_gece
Öpüşürken ellerin titremeye başladı. Geri çekildin, yatağın kenarına oturdun. Amila bir adım geride durdu, dokunmadı.
amila: Yanlış bir şey mi yaptım?
ben: Hayır. Ben... daha önce kimseyle olmadım. Yirmi iki yaşındayım. Herkes çoktan olmuştur sanıyor.
amila(saskin): Ben de öyle. Bana da öyle sanıyorlar. Ben de düzeltmiyorum.
Yağmur cama vuruyordu. İkiniz de yere bakıp güldünüz.
? "O zaman ikimiz de rezil olalım." Elini tutarım. -> logan_an ; ilkgece=ikimiz amila.g+3 amila.r+2 tepki=lg1
? "Yavaş ol. Dur dersem dur." -> logan_an ; ilkgece=sordu amila.g+3 amila.s+2 tepki=lg2
? "Bu gece değil. Ama yanımda kal." -> logan_bekle ; ilkgece=bekledi amila.g+4 vicdan+1

# logan_bekle
@kisi yok
O gece giyinik uyudunuz. Kolu altında uyuştu, sabaha kadar söylemedi.
İki hafta sonra yine yağdı. Bu kez kapıyı sen çaldın. Saçların sırılsıklamdı.
amila: Islanmışsın. Gir içeri. Bir şey mi oldu?
? "Artık istiyorum. Korkuyorum da." -> logan_an ; amila.r+2
? "Hayır. Yalnız yanında uyumak istedim." -> amila_acele ; amila.r-2 amila.g+1 tepki=ac3

# logan_an
[tepki=lg1] amila(mutlu): Rezil olmakta çok iyiyimdir. Fotokopi makinesini hatırla.
[tepki=lg2] amila: Tamam. Dur dersen dururum. Demezsen de sorarım.
@bg sahne_ask_yurt
@muzik ask
[kapali] Kapıyı kilitledin, tavan ışığını söndürdün. O gece ikinizin de ilk gecesiydi.
[kapali] -> logan_an2
Kapıyı kilitledin, tavan ışığını söndürdün. Yalnız köşedeki küçük lamba kaldı. Gömleğinin düğmelerini sen açtın, o seninkilerle beceriksizce uğraştı. Bir düğme koptu, yatağın altına yuvarlandı.
amila: Özür dilerim. Onu dikerim.
ben: Kapat çeneni ve öp beni.
@kisi yok
Kollarınla kendini örttün. O acele etmedi. Omzunu öptü, sonra köprücük kemiğini, sonra kalbinin üstünü. Kollarını kendin indirdin.
Üstüne eğildiğinde ağırlığını dirseklerinde taşıyordu, sanki kırılacakmışsın gibi. Sonra bir acı geldi. Kısa, keskin. Kolunu sıktın.
amila(saskin): Durayım mı?
? "Dur. Bir dakika. Yüzüme bak." -> logan_an2 ; ilkan=durdu amila.g+3 amila.s+1
? "Hayır. Yavaş." Onu kendime çekerim. -> logan_an2 ; ilkan=bekledi amila.r+3
? "Bu gece bu kadar olsun." -> logan_dur ; ilkan=sordu amila.r-2 amila.g+1

# logan_dur
@kisi yok
Hemen durdu. Yanına uzandı, battaniyeyi üstüne çekti ve elini senin tutabileceğin bir yere bıraktı.
ben: Kızdın mı?
amila: Dur dedin, durdum. Bunda kızacak ne var?
Elini tuttun. Kalbinin hızı yavaş yavaş düştü. Onunki de.
amila(mutlu): Bu arada gömleğinin düğmesi yatağın altında. Sabah sen ararsın, ben eğilemem, ayağıma kramp girdi.
Güldün. Yağmur sabaha kadar sürdü. Siz yarısında uyuyakaldınız. O yıl acele etmediniz.
-> amila_ev

# logan_an2
@kisi yok
[ilkan=durdu] Durdu. Yüzüne baktı, saçını alnından çekti. Nefesin yerine gelince "Tamam," dedin. "Devam et. Yavaş."
[ilkan=bekledi] Yavaşladı. Her nefesinde yüzüne baktı. Acı ağır ağır çözüldü, altından başka bir şey çıktı.
[!kapali] Yavaş seviştiniz. Gözünü kapatmasına izin vermedin. Adını söylediğinde sesi titredi, senin de.
[!kapali] Bittiğinde ikiniz de konuşmadınız.
Yağmur hâlâ yağıyordu.
Oda soğuktu. Üstünüze ne bulduysanız giyip yatağın kenarına oturdunuz.
@bg sahne_ilkgece
@muzik ask
Başını omzuna koydun ve birden ağlamaya başladın. Neden olduğunu bilmiyordun.
amila(uzgun): Ağlıyorsun. Canını mı yaktım?
ben: Hayır. Annem buna "kaybetmek" derdi. Bekledim, bir şey eksilecek diye. Eksilmedi. Sana verdim, o kadar.
amila: O zaman bir gün gidersem kaybeden ben olurum. Bunu biliyorum. Unutmam.
? "Hiçbir yere gitmiyorum. Sen de gitme." -> amila_sabah ; ilksoz=soz iz:soz amila.r+3
? Cevap veremem. Ağlamaya devam ederim. -> amila_sabah ; ilksoz=agladi amila.r+2 amila.g+2
? Kopan düğmeyi bulur, avucuna koyarım. "Bu sende kalsın." -> amila_sabah ; ilksoz=dugme amila.a+2 amila.r+2

# amila_bekle
@kisi yok
O gece giyinik uyudunuz. Başı göğsündeydi. Uyumadan önce "Kalbin çok hızlı atıyor," dedi ve güldü.
İki hafta sonra yine yağdı. Bu kez kapıyı o çaldı. Saçları sırılsıklamdı, gözleri kararlıydı.
amila(mutlu): Bekledin. Sormadın bile. Artık korkmuyorum. Yani korkuyorum ama istiyorum. Sen istiyor musun?
? "İstiyorum." Kapıyı arkamızdan kapatırım. -> amila_an ; amila.r+2
? "Ben daha hazır değilim." -> amila_acele ; amila.r-2 amila.g+1 tepki=ac2

# amila_acele
@bg yurt
[tepki=ac1|ac2|ac3] Yüzünden kısa bir hayal kırıklığı geçti. Saklamadı ama üstüne de gelmedi.
amila: Tamam. Acelemiz yok ki. Kay biraz, yastığın yarısı benim.
Yağmur sabaha kadar sürdü. Yan yana uyudunuz. O yıl acele etmediniz. Bu ikinizi de rahatlattı.
-> amila_ev

# amila_ilk
[ilkgece=ikimiz] amila(saskin): Sen de mi? Bunca zamandır bilmiş bilmiş konuşan sen?
[ilkgece=ikimiz] ben: Blöf yapıyordum.
[ilkgece=ikimiz] amila(mutlu): O zaman ikimiz de rezil oluruz. Bu içimi rahatlattı.
[ilkgece=sordu] Uzun uzun düşündü. Belli ki bunu ona daha önce kimse sormamıştı.
[ilkgece=sordu] amila: İstiyorum. Korkuyorum da. İkisi aynı anda oluyormuş demek.
amila: Peki sen? Bu gece istiyor musun?
? "İstiyorum." -> amila_an ; amila.r+2
? "İstiyorum ama bu gece değil." -> amila_acele ; amila.r-2 amila.g+1 tepki=ac1

# amila_an
@bg sahne_ask_yurt
@muzik ask
[kapali] Kapıyı kilitledi, tavan ışığını söndürdü. O gece ikinizin de ilk gecesiydi.
[kapali] -> amila_an2
Kapıyı kilitledi, tavan ışığını söndürdü. Yalnız köşedeki küçük lamba kaldı. Islak gömleğinin düğmelerini tek tek açtı, her birinde durup yüzüne baktı. Sen de onunkileri açtın. Bir düğme koptu, yatağın altına yuvarlandı.
Çıplak kaldığında kollarıyla kendini örttü. Sen acele etmedin. Kollarını kendi indirdi.
amila: Bakıyorsun.
ben: Evet.
amila(mutlu): İyi. Bak. Ama bir şey söyle, yoksa bayılacağım.
@kisi yok
Önce omzunu öptün, sonra boynunu, sonra kalbinin üstünü. Teni yağmur ve boya kokuyordu. Beceriksizdiniz. Dirsekler çarptı, alınlar çarptı, güldünüz.
[cins=e] Birbirinize sokulduğunuzda nefesini tuttu. Parmakları kolunu sıktı. Canı acımıştı.
[cins=k] Elini tuttu, nereye koyacağını bilemedi, sonra bildi. Aynı şeyi sen de ona yapıyordun. Bir an nefesini tuttu, parmakları kolunu sıktı.
? Hemen dururum. "İyi misin? Bana bak." -> amila_an2 ; ilkan=durdu amila.g+3 amila.s+1
? Alnını öperim, kıpırdamadan beklerim. -> amila_an2 ; ilkan=bekledi amila.r+3
? "Burada bırakalım. Acelemiz yok." -> amila_dur ; ilkan=sordu amila.r-1 amila.g+2

# amila_dur
@kisi yok
Geri çekildin, battaniyeyi omuzlarına örttün. Bir süre yüzüne baktı, şaka mı yapıyorsun diye.
amila(saskin): Kızmadın mı?
ben: Neye kızayım? Canın yandı, gördüm. Yarın da buradayız.
Tuttuğu nefesi bıraktı. Yere düşen gömleğini ona uzattın, ters giydi. İkiniz de güldünüz.
amila(mutlu): En çok bundan korkuyordum, biliyor musun? Yarıda kalırsa bir şey bozulur sanıyordum. Bozulmadı.
Yağmur sabaha kadar sürdü. Siz yarısında uyuyakaldınız, başı omzunda. O yıl acele etmediniz.
-> amila_ev

# amila_an2
@kisi yok
[ilkan=durdu] Baktı. Gözleri doluydu ama kaçmıyordu. "Şimdi iyiyim," dedi bir süre sonra. "Devam et. Yavaş."
[ilkan=bekledi] Yağmur kadar uzun bir an geçti. Sonra kolundaki parmakları gevşedi, seni kendine o çekti.
[cins=k !kapali] Kimse size bunun nasıl olacağını anlatmamıştı. Birbirinize sora sora buldunuz. "Böyle mi?" "Biraz daha yukarı. Evet."
[!kapali] Yavaş seviştiniz, birbirinizin yüzünü izleyerek. Acı geçti, yerine şaşkınlık geldi, sonra şaşkınlık da geçti. Adını söyledi. Daha önce kimse adını öyle söylememişti.
[!kapali] Bittiğinde ikiniz de konuşmadınız.
Yağmur hâlâ yağıyordu.
Oda soğuktu. Üstünüze ne bulduysanız giyip yatağın kenarına oturdunuz. Başını omzuna koydu.
[cins=e] @bg sahne_ilkgece
[cins=k] @bg sahne_ilkgece_k
@muzik ask
Sonra omzunda bir ıslaklık hissettin. Amila sessizce ağlıyordu.
ben: Neden ağlıyorsun? Canını mı yaktım?
amila(uzgun): Hayır. Annem bunun bir şey kaybetmek olduğunu söylerdi. Bekledim, bir şey eksilecek diye. Eksilmedi.
amila(uzgun): Kaybetmedim ben. Sana verdim. Bir gün gidersen kaybeden sen olursun. Bunu bil, olur mu?
? "Hiçbir yere gitmiyorum." -> amila_sabah ; ilksoz=soz iz:soz amila.r+3
? Cevap veremem. Ben de ağlarım. -> amila_sabah ; ilksoz=agladi amila.r+2 amila.g+2
? Kopan düğmeyi bulur, avucuna koyarım. "Bu da benden." -> amila_sabah ; ilksoz=dugme amila.a+2 amila.r+2

# amila_sabah
@bg yurt
@muzik ask
[ilksoz=soz] amila(mutlu): Çabuk söyledin. Ama inandım.
[ilksoz=agladi !ilk=logan] Babandan beri kimsenin önünde ağlamamıştın. O gece sebebini sormadı. Gözlerini kendi saçıyla sildi.
[ilksoz=agladi ilk=logan] Babandan beri kimsenin önünde ağlamamıştın. O gece bir daha sormadı. Gözlerini gömleğinin koluyla sildi.
[ilksoz=dugme] amila(mutlu): Dünyanın en ucuz yüzüğü. Bunu saklayacağım, haberin olsun.
Sabah saçları yastığındaydı ve ilk kez hiçbir yere yetişmek istemiyordun.
[sac=mavi] İki mavi birbirine karışmıştı, hangisi kimin belli değildi.
[!sac=mavi] Beyaz kılıfta küçük bir mavi iz kalmıştı. Yıkamadın.
-> amila_ev

# amila_ev
@bg yurt
Altıncı ay Amila elinde bir ilanla geldi.
amila: Küçük bir ev. Duvarları gri, mutfağı var. Birlikte tutalım mı?
? "Tutalım." -> amila_ev2 ; ilgi+1 amila.r+1
? "Daha erken. Ben yurtta kalayım." -> amila_evsiz ; saygi+1 amila.r-1

# amila_evsiz
@bg ev_gri
amila: Peki. Ben tutuyorum ama. Anahtarın biri sende dursun.
O yıl yurtla o ev arasında gidip geldin. Önce her akşam, sonra hafta sonları, sonra yalnız pazarları.
amila(uzgun): Anahtarı hiç kullanmadın. Kapıyı hep çaldın, misafir gibi. Biz ne yapıyoruz?
? "Haklısın. Yarın eşyalarımı getiriyorum." -> amila_ev2 ; amila.g+2 ilgi+1
? "Seni seviyorum ama arkadaş kalsak daha iyi." -> amila_evsiz2 ; mavi=dost amilakapi akd+1 amila.r-2 amila.g+1
? "Ayrılalım." -> amila_evsiz2 ; mavi=ayrildi akd+1 amila.r-3

# amila_evsiz2
@muzik veda
[mavi=dost] amila(uzgun): Arkadaş. Bunu öğrenmem biraz sürer. Ama öğrenirim.
[mavi=ayrildi] amila(uzgun): Bunu bu kadar kısa söylemene kızmalıyım. Kızamıyorum bile.
Anahtarı masaya bıraktın. Kapıda bir kere sarıldınız, sonra o kapıyı kapattı.
@bg yurt
O gece yurda yürüyerek döndün. Ryan bir şey sormadı, yatağının ucuna oturdu. Samuel çorba ısıttı.
-> mezuniyet

# amila_ev2
@bg ev_gri
Eve taşındınız. İlk akşam yerde, kutuların arasında yemek yediniz.
amila: Söz ver. Bir gün bu duvarı maviye boyayacağız. Kiracıyız diye korkmadan.
? "Söz." Ve ciddiyim. -> la_ask2 ; soz vicdan+1 ilgi+1 amila.r+2 iz:soz tepki=so1
? "Bu renge boyacı bulamayız." -> la_ask2 ; dost+1 amila.a+1 tepki=so2
? "Söz vermekten korkuyorum." -> la_ask2 ; saygi+1 amila.g+1 tepki=so3

# la_ask2
@bg ev_gri
[tepki=so1] amila(mutlu): Duydum. Duvar da duydu.
[tepki=so2] amila(mutlu): O zaman ben boyarım, sen merdiveni tutarsın. Yükseğe çıkmadığını biliyorum.
[tepki=so3] amila: Korkuyorsan verme. Ben yine de fırçayı dolaba koyuyorum. Orada dursun.
İyi bir yıl oldu. Sonra son sınıf, gece vardiyası ve polis akademisinin hazırlık kursu üst üste bindi.
amila: Cuma sergim var. Küçük bir şey. Üç tablo. Biri sensin.
Aynı cuma kursun deneme sınavı vardı. Yılda bir kez yapılıyordu.
? Sergiye giderim. Sınavın telafisi olmasa da. -> sergi ; ilgi+2 akd-1 amila.g+2 amila.r+1 sergi=gitti
? Sınava girer, sonra sergiye koşarım. -> t_sergi ; ilgi-2 akd+1 amila.g-1 sergi=gec
? Önceden söylerim: "Gelemem. Çok üzgünüm." -> sergi ; akd+1 vicdan+1 amila.g+1 sergi=soyledi

# sergi
[sergi=gitti|gec] @bg galeri
[sergi=gitti] Tabloda çitin yanında oturan biri vardı. Yüzü yoktu ama duruşu sendin. Amila seni kapıda görünce fırçasını düşürdü.
[sergi=gitti] amila(mutlu): Gelmezsin sanmıştım. Bak, ellerim titriyor. Bunu da çizmem lazım.
[sergi=gec] Geldiğinde salonun ışıkları sönmüştü. Amila kaldırımda, tablolarının üstünde oturuyordu.
[tepki=ts1] amila(uzgun): On dakika yazmıştın. Kırk dakikadır sokağa bakıyorum.
[tepki=ts2] amila: Mesajını okudum. Geç kalacağını bilmek, hiç bilmemekten iyi.
[tepki=ts3] amila(uzgun): Mesajımı görmüşsün, tek kelime yazmamışsın. Gelmeyeceksin sandım.
[sergi=gec] amila(uzgun): Ryan geldi. Samuel geldi. Galerinin sahibi Derek bile sonuna kadar kaldı.
[sergi=soyledi] Tebrik için sabah kahvaltı hazırladın. Amila geç uyandı, yine de gülümsedi.
[sergi=soyledi] amila: Söylemen iyi oldu. Yine de kapıya her açılışta baktım. Aptallık işte.
@bg ev_gri
Bahara doğru aynı evde iki ayrı saatte yaşamaya başladınız. O uyanırken sen yatıyordun.
samuel: Kaç gündür birlikte yemek yemediniz?
ben: Çok çalışıyoruz.
samuel: Sen çalışıyorsun. Onu sordum.
? Amila'ya sorarım: "Bir şey mi oluyor?" -> amila_isaret ; vicdan+1 ilgi+1 amila.g+1 isaret=sordu
? Bu hafta sonu telafi ederim, derim. -> amila_isaret ; ilgi-1 amila.a-1 isaret=erteledi iz:soz
? Hiçbir şey sormam. Duymaktan korkuyorum. -> amila_isaret ; ilgi-1 isaret=sustu amila.q+1 iz:sir

# amila_isaret
@bg ev_gri_gece
[isaret=sordu] amila: Bir şey olduğu yok. Sorun da bu. Artık birlikte hiçbir şey yapmıyoruz.
[isaret=erteledi] Hafta sonu geldi. Bir şişe şarap aldın. Amila masaya oturdu, sen de oturdun.
[isaret=sustu] Sen sormadın ama o bir gece kendisi oturdu karşına.
amila(uzgun): Sana bir şey anlatmam lazım. Kolay değil, o yüzden araya girme. Son zamanlarda...
Telefonun çaldı. Akademi kursuydu. Son kontenjan için arıyorlardı ve bir daha aramayacaklardı.
? Telefonu kapatırım. "Anlat." -> amila_karar ; ilgi+2 akd-1 amila.g+2 dinledi
? "Bir dakika." Açarım. -> amila_karar ; ilgi-2 akd+1 amila.g-2 acti
? Çalmasına izin verir ama gözüm telefonda kalır. -> amila_karar ; amila.q+1

# amila_karar
[ilgi>=5] -> amila_sadik
[dinledi ilgi>=3] -> amila_sadik
[dinledi] -> amila_ayrilik
[ilgi>=1] -> amila_ayrilik
[kyle=dost] -> ihanet_dost
-> la_ihanet

# amila_sadik
[dinledi] Telefon sustu. Ev de sustu. Amila derin bir nefes aldı.
amila: Derek bana yemeğe çıkalım dedi. Galeride. Hayır dedim. Ama bir saniye düşündüm.
amila(uzgun): O bir saniye beni korkuttu. Sana anlatmazsam büyürdü. O yüzden anlatıyorum.
? "Söylediğin için teşekkür ederim." -> amila_sadik2 ; vicdan+1 amila.g+3 amila.r+2 tepki=amila_sadik1
? "O bir saniyede benim de payım var." -> amila_sadik2 ; vicdan+1 dost+1 amila.g+2 amila.r+3 tepki=amila_sadik2
? "Neden düşündün?" Kırıldım. -> amila_sadik2 ; saygi+1 amila.g-1 amila.q+1 tepki=amila_sadik3

# amila_sadik2
[tepki=amila_sadik1] amila(uzgun): Kızmanı bekliyordum. Kızsan daha kolaydı. İyi ki kızmadın.
[tepki=amila_sadik2] Başını göğsüne koydu. İkiniz de hatalıydınız ve bunu ikiniz de kabul ettiniz.
[tepki=amila_sadik3] amila: Çünkü o akşam bana biri "nasılsın" dedi. Senden duymayı unutmuşum.
O gece uyumadınız. Konuştunuz, sustunuz, makarna yaptınız. Sabaha karşı Amila dolaptan bir fırça çıkardı.
[soz] ben: Söz vermiştim.
[soz] Kapının arkasından boya kutusunu çıkardın. Üç haftadır orada saklıyordun. Güneş doğduğunda duvar maviydi.
[!soz] amila: Söz vermemiştin, biliyorum. Ben de istemedim. Ama gel, yine de boyayalım.
[!soz] Güneş doğduğunda duvar maviydi. Ev sahibi depozitoyu yaktı. Değdi.
@bg ev_mavi
Mutfağa sabah ışığı vurdu. Duvar hâlâ ıslaktı.
@set mavi=birlikte
-> mezuniyet

# amila_ayrilik
@muzik veda
[dinledi] Telefon sustu. Ev de sustu. Amila derin bir nefes aldı.
amila(uzgun): Başka biri yok. Bunu bil önce. Ama sen de yoksun. Ben bu evde seni özlüyorum. Evde. Seni.
[acti] amila(uzgun): Az önce telefonu açtın ya. Kızmadım. Şaşırmadım bile. İşte o yüzden.
ben: Düzeltebilirim.
amila: Biliyorum. Bir hafta düzeltirsin. Sonra yine bir sınav olur. Seni sevmeyi bırakmadan gitmek istiyorum.
? "Haklısın. Git. Ben de seni öyle hatırlayayım." -> la_amila ; mavi=dost vicdan+1 amila.g+3 amila.s+2 amilakapi tepki=amila_ayrilik1
? "Bir gün yine karşılaşırsak?" -> la_amila ; mavi=ayrildi amila.r+2 amilakapi tepki=amila_ayrilik2
? "Zor olunca gidiyorsun demek." -> la_amila ; mavi=ayrildi saygi+1 amila.a-3 tepki=amila_ayrilik3

# ihanet_dost
O gece anlatamadı. Ertesi hafta da. Sen de bir daha sormadın.
@bg kutuphane
Kyle son zamanlarda size daha az uğruyordu. "Sınav haftası," diyordu. Ryan bir akşam seni kenara çekti.
ryan: Karışmak istemem. Ama Kyle'ın arabası geçen salı sizin sokaktaydı. Sen salıları vardiyadasın.
ben: Dostumuz o bizim, Ryan.
ryan(uzgun): Biliyorum. O yüzden iki gündür uyumuyorum.
@bg ev_gri_gece
O salı vardiyanı bıraktın, eve döndün. Mutfağın ışığı yanıyordu, kimse yoktu.
[cins=e] @bg sahne_kapi
[cins=k !ilk=logan] @bg sahne_kapi
[cins=k ilk=logan] @bg sahne_kapi_l
Yatak odasının kapısı aralıktı. Yatağın dibinde Kyle'ın ayakkabıları, yan yana, düzgünce duruyordu.
@olay amila.g-6 amila.r-5 amila.s-2 | Seni yakın dostun Kyle'la aldattı.
@olay kyle.g-9 kyle.a-9 kyle.s-3 | Seni sevgilinle aldattı.
amila(uzgun): {ad}...
kyle(uzgun): Sana söyleyecektim.
ben: Ne zaman söyleyecektin Kyle?
amila(uzgun): O beni dinledi. Başta sadece dinledi. Bunun bahanesi yok, biliyorum.
İki kişiyi aynı kapıda kaybettin. Hangisinin daha çok acıdığını uzun süre ayırt edemedin.
? Kyle'a: "Sana 'dostum' demiştim." -> la_amila ; mavi=aldatti kiminle=kyle saygi+1 amila.a-1
? Amila'ya: "Bana söyleyebilirdin." -> la_amila_neden ; mavi=aldatti kiminle=kyle amilakapi amila.a+1
? Hiçbir şey söylemem. Kapıyı çekerim. -> la_amila ; mavi=aldatti kiminle=kyle vicdan+1 amila.s+1

# aksam
@bg kasaba
[!ilkaksam !s_iz_garaj] Garajın sahibi S. Crane'e sormak için iki kez kapısına gittin. İkisinde de içeriden ışık sızıyordu, ikisinde de kapıyı açmadı.
[!ilkaksam] Haftalar geçti. Ay sonunda Walt'ın çiti bitti. Akşamların ise boştu. Bu akşam nereye?
[ilkaksam] Ertesi hafta yine boş bir akşam. Bu kez nereye?
? Tommy'nin poker masasına. -> aksam_poker ; g_poker ; !g_poker
? Mady'nin barına. -> aksam_bar ; g_bar ; !g_bar
? June'un gece nöbetine, ahıra. -> aksam_ahir ; g_ahir ; !g_ahir
? Daniel'ın kliniğine, sandalye boyamaya. -> aksam_klinik ; g_klinik ; !g_klinik

# amila_mesaj
[mavi=uzak] -> t_anne
@bg motel
Gece 02.00'de telefonun ışığı yandı. Kayıtlı olmayan bir numaraydı ama son dört hanesini ezbere biliyordun.
@tel amila | 02.00 | Kayıtlı olmayan numara
[sehir=la] amila: Çamaşırhanede biri beyaz gömleğini kırmızı çorapla yıkadı. Güldüm. Etrafımda anlatacak kimse yoktu.
[sehir=mt] amila: Kütüphanede biri fotokopi makinesine kızıyordu. Fişi takılı değildi. Güldüm. Etrafımda anlatacak kimse yoktu.
[mavi=aldatti] amila(uzgun): Cevap verme. Hak etmediğimi biliyorum. Sadece bir saniye, sen de gülersin diye düşündüm.
[!mavi=aldatti] amila: Cevap vermek zorunda değilsin. Sadece bir saniye, sen de gülersin diye düşündüm.
Ekranın ışığı tavana vuruyordu. Kimse senden bir şey yapmanı istemiyordu.
? "Fişi taktın mı bari?" yazarım. -> amila_mesaj2 ; kafa+2 amila.r+1 amila.a+1 mesaj=yazdi ; sehir=mt
? "Pembe gömleğim hâlâ duruyor," yazarım. -> amila_mesaj2 ; kafa+2 amila.r+1 amila.a+1 mesaj=yazdi ; sehir=la
? Yazarım, silerim, yazarım, silerim. -> amila_mesaj2 ; kafa+1 mesaj=sildi
? Hiçbir şey yazmam. Telefonu ters çevirir, uyurum. -> amila_mesaj2 ; saygi+1 mesaj=yok
? Numarayı engellerim. -> amila_mesaj2 ; saygi+1 kafa-1 amila.a-2 mesaj=engel

# amila_mesaj2
[mesaj=yazdi] Yazarken gülüyordun. İşin kötü tarafı buydu.
[mesaj=yok] Ekran karardı. Klima bir yandan üfledi, bir yandan inledi. Cevap vermemek de bir cevaptı, o da bunu bilirdi.
[mesaj=yok] Sabah telefonda yeni bir şey yoktu. Israr etmemişti. Kahveni içip işine baktın.
[mesaj=yazdi] Üç nokta belirdi, kayboldu, yine belirdi.
[mesaj=yazdi] amila: 💙
[mesaj=yazdi] Sabaha kadar tavana baktın.
[mesaj=sildi] Ekranda "yazıyor" ibaresini onun da gördüğünü sabah fark ettin. İki saat boyunca görmüştü.
[mesaj=engel] Engelledin. Ama numarayı silmedin. Aradaki farkı kendine açıklayamadın.
-> t_anne

# amila_kutu
[ask=amila] -> t_sev
[kafa<1] -> t_sev
@bg ev
{sev} dolapta yer açıyordu. Eski valizinin astarından katlanmış bir kâğıt düştü.
Kurşun kalem bir çizim. Çitin yanında oturan biri. Yüzü yoktu ama ellerin çok iyi çizilmişti.
sev: Bu sensin. Sol elin böyle durur, bir şey düşünürken. Ben bunu altı ayda fark ettim.
Kâğıdın köşesinde küçük bir balina vardı. Amila'nın imzası.
sev: Bunu çizen ne kadar zamanda fark etmiş?
? "İlk haftada," derim. Doğruyu söylerim. -> amila_kutu2 ; vicdan+1 guven+1 sev.q+1 kafa+1 cizim=dogru
? "Eski bir şey. Atabilirsin." -> amila_kutu2 ; kafa+1 cizim=at
? "İstersen birlikte atalım." -> amila_kutu2 ; guven+2 sev.r+1 kafa-1 cizim=attik

# amila_kutu3
@bg ev_gece
{sev} çizimi çöpe attı. Gece su içmeye kalktın. Kâğıt çöpün en üstünde duruyordu, ucu dışarı sarkmıştı.
? Alırım, düzeltir, dolabın arkasına saklarım. -> t_sev ; cizim=geri kafa+1 iz:sir
? Çöpte bırakırım. -> amila_kutu4 ; cizim=atti kafa-1
? Sabah {seve} anlatırım: "Gece az kalsın geri alıyordum." -> amila_kutu5 ; cizim=itiraf guven+1 vicdan+1

# amila_kutu4
Suyunu içtin, ışığı kapattın. Sabah çöp boşalmıştı. Bunu fark ettin ama üzülmedin.
-> t_sev

# amila_kutu5
@bg ev
sev: Az kalsın mı? Almadın mı yani?
ben: Almadım. Ama baktım.
sev(mutlu): Bakmak serbest. Söylemen daha güzel.
-> t_sev

# amila_kutu2
[cizim=dogru] {sev} resmi katlamadı. Buzdolabına astı. "Güzel çizilmiş," dedi. "Kızamadım. Kızmak isterdim."
[cizim=at] -> amila_kutu3
[cizim=attik] Lavaboda yaktınız. Balina en son yandı. İkiniz de bir şey söylemediniz ama o gece daha yakın uyudunuz.
-> t_sev

# mavi_yagmur
[lydiagece !ask=yok !s_yasak_davet] -> yasak_davet
[ask=amila] -> hesap
[ask=yok] -> hesap
[!amilayakin] -> hesap
@bg duvar_gece
O gece yağmur başladı. Boyanın akacağını düşündün. Ayakların seni duvara götürdü, sen götürmedin.
Amila iskelenin altında naylon germeye çalışıyordu. Tek kelime etmeden öbür ucundan tuttun.
[gebe bebek] Karnın yağmurluğun altında yeni yeni belli oluyordu. Amila fark etti, gözünü kaçırdı.
[bebek] Evde yarım kalmış bir beşik vardı. Ellerin hâlâ talaş kokuyordu.
amila: Seattle'da bir müze beni istiyor. İki yıl. Duvarların en büyüğü. Yarın cevap vermem gerek.
ben: Bu senin hayalindi.
amila(uzgun): Biliyorum. O yüzden saçma geliyor. Sırılsıklam durmuş, senin yüzüne bakıyorum. Cevap orada yazıyormuş gibi.
Yağmur naylona vuruyordu. Bir çamaşırhanenin sesine benziyordu.
[ilksoz] amila(uzgun): İlk gecemizde de böyle yağıyordu. İkimiz de ne yaptığımızı bilmiyorduk.
[ilksoz=soz] amila(uzgun): "Hiçbir yere gitmiyorum," demiştin. En çok o cümleyi özledim.
[ilksoz=agladi] amila(uzgun): Ağlamıştın. Senden sonra kimse yanımda öyle ağlamadı.
[ilksoz=dugme mavi=aldatti] amila(uzgun): Düğmeyi o akşam cebine ben koydum. Bende kalmasını hak etmiyordum.
[ilksoz=dugme !mavi=aldatti] amila(uzgun): O düğmeyi kaybettim. Üç şehirde aradım. Gülme, gerçekten aradım.
amila: Bana "git" de. Senden duyarsam giderim.
? "Git. Ve duvarın en üstüne bir balina çiz." -> mavi_yagmur2 ; vicdan+1 kafa-1 amila.g+2 amila.s+2 seattle=git
? "Gitme." Ağzımdan çıkıverir. -> mavi_yagmur2 ; kafa+2 amila.r+3 seattle=kal iz:sir
? "Bunu bana sorma. Tarafsız olamam." -> mavi_yagmur2 ; kafa+1 vicdan+1 amila.a+1 seattle=sus

# mavi_yagmur2
[seattle=git] amila(mutlu): Bitirince giderim. Duvarı yarım bırakmam. Ben artık hiçbir şeyi yarım bırakmıyorum.
[seattle=kal] Dediğin kelime havada asılı kaldı. Geri alabilirdin. Almadın.
[seattle=kal] amila(uzgun): Bunu söylememen gerekiyordu. Duymayı çok istemiştim, o yüzden söylememen gerekiyordu.
[seattle=sus] amila: Bu da bir cevap. Dürüst ama bana yardımcı olmuyor.
Eve döndüğünde mutfağın ışığı yanıyordu. Perde kımıldadı, sonra durdu.
[kafa>=3] -> uyku_ad
-> hesap

# uyku_ad
@bg yatak_odasi
O gece kendi sesine uyandın. Uykunda bir ad söylemiştin. Yanında yatanın adı değildi.
{sev} gözleri açık tavana bakıyordu.
sev: Üçüncü oldu bu. İlk ikisinde uyandırmadım.
ben: Rüyaydı. İnsan rüyasını seçemiyor.
sev(uzgun): Biliyorum. Uyanınca seçiyor. Ben de onu bekliyorum.
? "Seni seçiyorum. Her uyandığımda." -> hesap ; guven+2 sev.r+1 kafa-2 iz:soz tepki=uy1
? "Kafam karışık. Sana yalan söylemeyeceğim." -> hesap ; vicdan+1 guven-1 sev.a+1 iz:yardim tepki=uy2
? "Sadece bir isim. Büyütme." -> hesap ; guven-1 sev.q+2 iz:yalan tepki=uy3

# songece_mavi
@bg duvar_gece
İskelede bir lamba yanıyordu. Amila son katı sürüyordu, gece 03.00'te, sanki yarın yokmuş gibi.
amila: Tommy anlattı. Yarın o adamın karşısına çıkacakmışsın.
ben: Duvar bitti mi?
amila: Bir yer boş. Şurası. Oraya ne çizeceğime karar veremiyorum.
Boşluk tam senin boyundaydı.
[ask=june|vera|daniel|dana] amila(uzgun): Evde seni bekleyen biri var. Bunu bile bile fırçayı sana uzatıyorum. Kötü biri miyim?
[ask=yok|bitti] amila(uzgun): Yarın seni bekleyen biri olsun istiyorum. Ben beklerim. Bunu bil, yeter.
? Fırçayı alır, boşluğa on iki nokta koyarım. -> songece_mavi2 ; vicdan+1 amila.a+2 kafa-1 bosluk=nokta
? "Dönersem anlatırım. Boş kalsın." -> songece_mavi2 ; kafa+1 amila.r+2 bosluk=bos amilabekler iz:soz
? Alnından öper, giderim. -> songece_mavi2 ; kafa+1 amila.r+1 amila.s+1 bosluk=veda

# songece_mavi2
[bosluk=nokta] amila: Bunlar ne?
[bosluk=nokta] ben: Çivi. Babam çatıyı on iki çiviyle tamir edecekti.
[bosluk=nokta] Sormadı başka bir şey. Noktaların arasını ince bir mavi çizgiyle birleştirdi. Bir çatı oldu.
[bosluk=bos] amila: Yıllarca boş duvar bekledim ben. Bir gün daha beklerim.
[bosluk=veda] Köşeyi dönene kadar arkana bakmadın. Onun arkandan baktığını biliyordun.
[ask=june|vera|daniel|dana] Eve vardığında yatağın öbür tarafı uyanıktı. "Boya kokuyorsun," dedi {sev}. Başka bir şey demedi. Elini tuttu.
-> final

# aksam_poker
@bg motel_giris
tommy: Kurallar basit. Blöf yaparsam kaşım oynuyor, ona bakmak yasak.
Masada bir kamyoncu, bir rahibe ve Tommy vardı. Rahibe herkesi soydu.
tommy(uzgun): Annemin ilaç parasıydı. Yarısı. Tamam, hepsi.
? Kazandığımı ona veririm. -> aksam_don ; dost+1 vicdan+1 tommy.a+2 iz:yardim tepki=po1
? "Kumar masasına ilaç parası konmaz." -> aksam_don ; saygi+1 tommy.g+1 tommy.a-1 tepki=po2
? Rahibeyle çift ya da hiç oynarım. -> aksam_rahibe ; para+150 tommy.a+1

# aksam_rahibe
Rahibe kartlarına baktı, haç çıkardı ve blöf yaptı. Gördün. Parayı Tommy'nin önüne ittin, çoğunu.
rahibe(mutlu): Bir dahaki sefere dua ederek geleceğim.
-> aksam_don

# aksam_bar
@bg bar
Kane'in üç adamı bardaydı. Biri Mady'nin bileğini tuttu.
vera(kizgin): O eli üç saniye içinde çekmezsen siktiğimin kahvesini pipetle içersin.
Adam güldü. Çekmedi.
? "Beyler, hesap benden. Kapı da şurada." -> bar_konus ; saygi+1 vicdan+1 vera.g+1
? Adamın bileğini aynı şekilde tutarım. -> bar_kavga ; saygi+2 vera.a+1
? Mady'ye bakarım. O ne isterse o. -> bar_vera ; dost+1 vera.g+2

# bar_konus
Sesini hiç yükseltmedin. Adam önce sana, sonra sessizleşen bara baktı. Gittiler. Hesabı gerçekten sen ödedin.
vera: Sakinliğin sinir bozucu. Bir tane daha iç, bu benden.
-> aksam_don

# bar_kavga
Dört dakika sürdü. İki tabure, bir ayna ve senin kaşın kırıldı.
vera(mutlu): Aynayı maaşından keseceğim.
ben: Burada çalışmıyorum.
vera: Artık çalışıyorsun. Salı akşamları.
-> aksam_don

# bar_vera
Mady başını hafifçe salladı. Sonra adamın kahvesini kucağına döktü. Sen sadece kapıyı açık tuttun.
vera(mutlu): Beni kurtarmaya kalkmayan ilk insansın. Bunu not ettim.
-> aksam_don

# aksam_ahir
@bg ciftlik_gece
Ahırda bir keçi doğuruyordu. June kollarını sıvamış, alnına düşen saçı üflüyordu.
june: Işığı tut. Bayılacaksan dışarıda bayıl.
ben: Montana'da buzağı doğurttum.
june(saskin): Bunu ilk gün söyleseydin sana daha iyi davranırdım.
İki yavru geldi. Biri nefes almıyordu. June'un elleri titredi.
? Yavruyu alır, ovarak nefes aldırırım. -> ahir_yavru ; vicdan+1 june.g+2 iz:yardim tepki=aksam_ahir1
? June'un ellerini tutarım. "Yapabilirsin." -> ahir_yavru ; dost+1 june.a+1 june.r+1 tepki=aksam_ahir2

# ahir_yavru
[tepki=aksam_ahir1] Göğsünü iki parmağınla ovdun, ağzını temizledin. Bir. İki. Üç. Hiçbir şey olmadı. Dördüncüde bacağı oynadı.
[tepki=aksam_ahir2] June derin bir nefes aldı. Elleri senin ellerinin altında durdu, sonra ne yapacağını hatırladı.
@muzik ask
Bir öksürük, sonra incecik bir ses. June ağlarken gülüyordu.
june(mutlu): Annem de babam da şehirde. "Dön artık" diyorlar. Gel de bunu onlara anlat.
Şafağa kadar saman balyasında oturdunuz. Omzu omzuna değdi, ikiniz de fark etmemiş gibi yaptınız.
-> aksam_don

# aksam_klinik
@bg klinik
daniel: Belediye sandalye için bütçe vermedi ama yarım kutu boya verdi. Turuncu.
Gece yarısına kadar on iki sandalye boyadınız. Birine kurumadan oturdu.
daniel(uzgun): Şehirde büyük hastanedeydim. Bir gece yanlış karar verdim. Bir çocuk. O yüzden buradayım.
? "Bana kaybetmekten korkanlar iyidir demiştin." -> klinik_son ; vicdan+1 daniel.g+1 tepki=aksam_klinik1
? Ben de babamı anlatırım. -> klinik_son ; dost+1 daniel.a+2 tepki=aksam_klinik2
? Susar, bir fırça daha uzatırım. -> klinik_son ; saygi+1 daniel.a+1 tepki=aksam_klinik3

# klinik_son
[tepki=aksam_klinik1] daniel(saskin): Bunu sana ben mi söylemişim? Kendi reçetemi kendim yazmışım demek.
[tepki=aksam_klinik2] Babanı anlattın. Daniel fırçayı bırakıp sonuna kadar dinledi. Artık birbirinizin en kötü gecesini biliyordunuz.
[tepki=aksam_klinik3] Fırçayı aldı. İki sandalye boyunca hiç konuşmadınız. Bitince ikiniz de daha hafiftiniz.
Uzun süre sadece fırça sesi duyuldu.
daniel(mutlu): Teşekkür ederim. Bu arada pantolonumun arkası turuncu, değil mi?
ben: Çok.
-> aksam_don

# aksam_don
[tepki=po1] tommy(uzgun): Cuma geri vereceğim. Ya da öbür cuma. Vereceğim ama.
[tepki=po2] tommy(uzgun): Biliyorum. Kazanırım sanmıştım. Masadaki herkes öyle sanıyordu.
[tepki=po2] Kazandığını yine de önüne ittin. Bu kez almadı, almasını iki kere söyledin.
[ilkaksam] -> amila_mesaj
@off
@set ilkaksam
-> aksam

# polis3
@bg serif
O ay fazla mesai yazdın. Maaşına 1.200 dolar eklendi.
@set para+1200
Telsiz gece 03.00'te cızırdadı. Kasabanın çıkışında bir ev, bağıran bir adam, içeride iki çocuk.
dana: Ben yirmi dakika uzaktayım. Tek başınasın.
@bg kasaba_gece
@kisi madenci
Verandada bir adam duruyordu. Kane'in madeninden o gün kovulmuştu. Elinde av tüfeği, gözünde yaş vardı.
? Silahımı yere bırakır, basamağa otururum. -> polis3_otur ; vicdan+2 saygi+1 dana.g+2
? Arkadan dolaşır, onu yere yatırırım. -> polis3_yatir ; saygi+1 dana.g+1
? Uyarır, silahımı doğrulturum. -> polis3_silah ; saygi+2 vicdan-1 dana.g-1

# polis3_otur
[!akademi=kazandi] ben: Beni de polisliğe almamışlardı. O gün ne hissettiğini biliyorum.
[akademi=kazandi] ben: Ben de eski işimden bir günde ayrıldım. Ne hissettiğini biliyorum.
@kisi madenci
Bir saat konuştunuz. Güneş doğarken tüfeği sana uzattı ve çocuklarına krep yaptı. Sana da.
-> polis3_son

# polis3_yatir
Hızlı ve temizdi. Adam yerde yüzünü saklayıp ağladı. Çocuklar pencereden hepsini gördü.
-> polis3_son

# polis3_silah
Tüfeği attı. Kimse ölmedi. Eve döndüğünde ellerin bir saat boyunca titredi, kapının önünde bekledin.
-> polis3_son

# polis3_son
@bg serif
dana: Böyle geceler akademide öğretilmez. İyi misin?
ben: Değilim. Ama buradayım.
ben: Sen neden kaldın burada?
Cevap kapıdan geldi. Şerif Grant içeri girmiş, konuşmanızı duymuştu.
grant(uzgun): Ben söyleyeyim neden kalınır. Yıllar önce bir yardım çağrısına geç kaldım. Bir adam öldü. O günden beri işe erken geliyorum.
Grant'in masasındaki camın altında eski bir fotoğraf gördün. Bir depo, üç kişi. Birinin duruşu tanıdıktı.
@set ip_foto2
-> yakin_polis2

# yakin_polis2
@bg serif_gece
@muzik ask
Tüfekli adamın evinden döndüğün gece ellerin hâlâ titriyordu. Eve gitmedin.
[dev=vera] Barın ışığı yanıyordu. Mady kapıyı açtı, yüzüne baktı ve kahve makinesini değil, senin elini tuttu.
[dev=daniel] Kliniğin kapısı açıktı. Daniel nabzını ölçmek için bileğini tuttu. Saymayı bitirdi, bırakmadı.
[dev=june] June verandada seni bekliyordu. Haber senden hızlı gelmişti. Sana sarıldı ve uzun süre kıpırdamadı.
[dev=dana] Dana ofiste seni bekliyordu. Işığı yakmamıştı.
[dev=dana] dana(uzgun): Yirmi dakika uzaktaydım. Yirmi dakika boyunca gaza bastım ve telsizde sesini dinledim.
[dev=vera] vera(uzgun): Dana telsizde "tek başına" dedi. Bardaki herkes duydu. Dizlerim tutmadı, yere oturdum.
[dev=daniel] daniel(uzgun): Telsizi açık tutuyorum artık. Tıbbi bir sebebi yok. Senin sesini duymak için.
[dev=june s_polis3_otur] june(kizgin): Aptal! Lanet olası aptal! Silahını yere koymuşsun! Ya ateş etseydi?
[dev=june !s_polis3_otur] june(kizgin): Aptal! Tek başına gitmişsin! Ya ateş etseydi?
? Onu öperim. Bu gece düşünmek istemiyorum. -> yakin_polis2v ; flort=vera devopus vera.r+4 ; dev=vera
? Onu öperim. Bu gece düşünmek istemiyorum. -> yakin_polis2v ; flort=daniel devopus daniel.r+4 ; dev=daniel
? Onu öperim. Bu gece düşünmek istemiyorum. -> yakin_polis2v ; flort=june devopus june.r+4 ; dev=june
? Onu öperim. Bu gece düşünmek istemiyorum. -> yakin_polis2v ; flort=dana devopus dana.r+3 ; dev=dana
? "Sadece otur yanımda. Yeter." -> yakin_polis2v ; vicdan+1 dost+1

# yakin_polis2v
[devopus dev=daniel] @bg sahne_ask_klinik
[devopus dev=daniel] @muzik ask
[devopus dev=dana] @bg sahne_ask_serif
[devopus dev=dana] @muzik ask
[devopus kapali] Silah kemerini sandalyeye astın. O gece orada kaldın, ellerin titremeyi bıraktı.
[devopus !kapali] Silah kemerin yere düştü, ardından gerisi. Korkuyu üstünden elleriyle, ağzıyla, bütün ağırlığıyla aldı. Ellerin titremeyi o gece bıraktı.
[devopus dev=daniel] @bg klinik
[devopus dev=dana] @bg serif
[devopus] Sabah üniforman bir sandalyenin üstünde katlıydı. {giz} senden önce uyanmıştı, uyandığını belli etmemişti.
[devopus] giz(mutlu): Bu kasabada sır yarım gün dayanır. Hazır ol.
[!devopus] Güneş doğana kadar oturdunuz. Omzunda bir ağırlık hissettin. Uyuyakalmıştı.
-> polis4

# illegal3
@bg yol_gece
O ay iki yük sorunsuz gitmişti. Payına 1.500 dolar düştü.
@set para+1500
Kane'in adamları yolu kapattı. Farlar yüzünüze vurdu. Simon'un eli torpido gözüne gitti.
silas: Altı kişiler. Biz ikiyiz. Fikrin var mı?
? İner, konuşurum. Onlar da maaşını alamıyor. -> illegal3_konus ; saygi+2 vicdan+1 silas.g+2
? Gaza basarım. -> illegal3_gaz ; saygi+1 para+800 silas.a+2
? Yükü bırakır, geri döneriz. -> illegal3_don ; para-300 dost+1 silas.a+2

# illegal3_konus
ben: Kane size üç aydır ödemiyor. Biz bu akşam ödüyoruz.
Uzun bir sessizlik. Sonra biri farları söndürdü. Ertesi hafta ikisi garajda çalışıyordu.
-> illegal3_son

# illegal3_gaz
Kamyon barikatı kâğıt gibi yardı. Sağ ayna gitti, bir süre sonra sağ kapı da.
silas(saskin): Araba kullanmayı nerede öğrendin sen?
ben: Traktörde.
-> illegal3_son

# illegal3_don
Yük gitti. Simon yol boyunca konuşmadı. Garajda iki bardak doldurdu.
silas: Yük bulunur. İkinci bir sen bulunmaz.
-> illegal3_son

# illegal3_son
@bg garaj
silas: Sana bir şey öğreteyim. Büyümek isteyen herkes bir gün Kane olur. Küçük kalmak daha zor.
Konuşurken duvardaki eski bir fotoğrafı ters çevirdi. Geç kalmıştı. Fotoğraftaki adamlardan biri babana benziyordu.
@set ip_foto2
-> illegal5

# yakin_illegal2
@bg bar
@muzik ask
Bir cumartesi bar boşaldı, müzik kutusu kendi kendine çalmaya devam etti. Mady havluyu omzuna attı.
vera: Bir gece dönmeyeceksin. Biliyorum. Radyodan duyacağım.
ben: Döneceğim.
vera(uzgun): Hepsi öyle der. Ben de her seferinde ışığı açık bırakırım, aptal gibi.
? "Bu gece dönmem gerekmiyor. Zaten buradayım." -> yakin_illegal2b ; flort=vera vera.r+4 vera.g+1 ; !flort
? Dansa kaldırırım. Yalnız dans, sonra odama dönerim. -> yakin_illegal2b ; flort=vera veradans vera.r+1 vera.g+2 ; !flort
? Dansa kaldırırım. Sonra üst kata birlikte çıkarız. -> yakin_illegal2b ; flort=vera vera.r+3 vera.a+2 ; !flort
? "Işığı kapat Mady. Benim için bekleme." -> yakin_illegal2b ; vicdan+1 vera.s+1 vera.r-2
? "Hayatımda biri var. Sana yalan söylemek istemem." -> yakin_illegal2b ; vera.g+2 vera.r-2 vicdan+1 tepki=bv1 ; flort

# yakin_illegal2b
[tepki=bv1] vera: Biliyorum. Bu kasabada herkes bilir. Senden duymak başka, sağ ol.
[veradans] İki şarkı boyunca döndünüz. Müzik kutusu üçüncüde takıldı, siz takılmadınız.
[veradans] vera(mutlu): Kapıya kadar geçireyim seni. Yarın yine gel, bu kutunun bozuk olmayan iki şarkısı daha var.
[flort=vera !veradans] Merdiveni çıkarken gömleğinin yarısı açılmıştı. Kapıyı topuğuyla kapattı, seni kapıya yasladı. Üst kattaki yatak eskiydi, bütün gece şikâyet etti.
[flort=vera !veradans] Sabaha karşı barın üst katındaki odada uyandın. Pencerenin önünde küçük bir lamba yanıyordu. Gündüz olmuştu, kapatmamıştı.
[!flort=vera] O gece ilk kez ışığı söndürdü. Sokağın sonuna kadar yürüdün, sonra arkana baktın. Yeniden yanmıştı.
-> festival

# avukat3
@bg buro
Kazandığın iki küçük davanın parası sonunda yattı: 1.200 dolar.
@set para+1200
Kapıyı maden işçisi bir kadın çaldı. Elinde oğlunun röntgeni vardı. Çocuk altı yaşındaydı ve öksürüyordu.
Kasabada böyle on bir çocuk vardı. On biri de aynı sudan içiyordu.
daniel(uzgun): Raporları iki yıldır eyalete yolluyorum. Hepsi kayboluyor.
? Dava açarım. Para almadan. -> avukat3_dava ; vicdan+2 para-400 delil daniel.g+2 iz:yardim ; !rusvet
? Önce Kane'le tazminat konuşurum. Çocukların ilaca ihtiyacı var. -> avukat3_para ; para+1000 saygi+1
? Raporu gazeteye veririm. -> avukat3_basin ; saygi+2 daniel.g+1 kane.a-2

# avukat3_dava
Dilekçeyi sabaha kadar yazdın. Son satırda elin durdu. "Ethan Carter" diye imzalamışsın. Sildin, kendi adını yazdın.
-> avukat3_son

# avukat3_para
İki gün içinde ilaçlar geldi. Sözleşmede bir gizlilik maddesi vardı. Anneler okumadan imzaladı. Sen okumuştun.
daniel(uzgun): İlaçlar için sağ ol. Ama o imzalardan sonra kimse sudan söz edemez. Bunu bana neden sormadın?
@olay daniel.g-2 | Gizlilik maddesini imzalardan sonra öğrendi.
-> avukat3_son

# avukat3_basin
Haber üç saat yayında kaldı, sonra kalktı. Ama üç saat yetti. Kasabada artık herkes suyu kokluyordu.
-> avukat3_son

# avukat3_son
[tommyhapis] Tommy o hafta çıkmıştı. Büroya yine geldi ama yüzüne hâlâ tam bakmıyordu.
O gece büronun camı kırıldı. Taşın üstünde bir kâğıt: "Baban gibi yapma."
@set ip_tas
tommy(saskin): Bu tehdit mi, tavsiye mi?
ben: Kanıt. Eldivenle tut.
-> avukat5

# yakin_avukat2
@bg buro
@muzik ask
İlk duruşmadan önceki gece elektrikler kesildi. Mady çakmağını yaktı.
[rusvet] vera(uzgun): Kane'in çekini aldığını biliyorum. Yine de geldim. Fikrini değiştireceğin gün yanında olmak istiyorum.
[!rusvet] vera: Yarın kazanırsan herkes senin adını söyleyecek. Kaybedersen de ben buradayım. Bil diye söylüyorum.
ben: Neden?
vera: Eski kocam beni severken bile saatine bakardı. Sen üç gecedir saatine bakmadın.
Çakmak söndü. İkiniz de yeniden yakmadınız.
? Karanlıkta onu öperim. Durmayız. -> yakin_avukat2b ; flort=vera vera.r+4 vera.g+1 ; !flort
? Elini tutar, öyle beklerim. -> yakin_avukat2b ; flort=vera verayavas vera.r+2 vera.g+2 vicdan+1 ; !flort
? "Mady, biz birlikte çalışıyoruz." -> yakin_avukat2b ; vera.s+2 vera.r-1 saygi+1
? "Hayatımda biri var. Sana yalan söylemek istemem." -> yakin_avukat2b ; vera.g+2 vera.r-2 vicdan+1 tepki=bv2 ; flort

# yakin_avukat2b
[tepki=bv2] vera: Karanlıkta söylemen iyi oldu. Yüzümü görmedin.
[flort=vera !verayavas kapali] Mady seni kendine çekti. Karanlıkta yere düşen dosyaların sesi duyuldu.
[flort=vera !verayavas !kapali] Önce masanın kenarına oturdu, sonra seni bacaklarının arasına çekti. Karanlıkta yalnız nefesleriniz ve yere düşen dosyaların sesi vardı.
[flort=vera !verayavas] Işık geldiğinde saçı dağılmıştı, senin yakan da. Dosyaların yarısı yerdeydi.
[flort=vera !verayavas] vera(mutlu): Bunu bara gelenlere anlatmam. Ama yüzümden anlarlar, uyarayım.
[verayavas] Elini çekmedi. Işık gelene kadar öyle oturdunuz, el ele, karanlıkta.
[verayavas] vera(mutlu): Kimse bana bu kadar sabırlı davranmamıştı. Alışırım, dikkat et.
[!flort=vera] vera: Haklısın. Çorba tenceresini yarın alırım.
[!flort=vera] Ertesi gün tencereyi almaya Tommy'yi yolladı.
[rusvet] Ertesi gün hâkim davayı kabul etti. Karar duruşması bir yıldan uzun sürecekti. Sen Kane'in masasında oturuyordun.
[!rusvet] Ertesi gün hâkim davayı kabul etti. Karar duruşması bir yıldan uzun sürecekti. Mady haberi duyunca "Daha yeni başlıyoruz," dedi.
-> festival

# ciftci3
@bg ciftlik
Yazın ilk ürününü pazarda sattınız. Payına 1.000 dolar düştü.
@set para+1000
Yaz ortasında kuraklık geldi. Mısırların boynu büküldü. Su yalnız tarlanın yarısına yetiyordu.
walt: Ya bizim yarımız ya komşunun tamamı. Kırk yıldır böyle bir yaz görmedim.
? Suyu komşuyla bölüşürüz. -> ciftci3_bol ; dost+2 vicdan+1 walt.g+1 june.g+1 iz:yardim
? Önce kendi tarlamız. -> ciftci3_biz ; para+900 june.g-1
? Gece Kane'in borusundan su çekerim. -> ciftci3_cal ; saygi+2 vicdan-1 walt.a+1

# ciftci3_bol
İki yarım hasat çıktı. Kimse zengin olmadı, kimse aç kalmadı. Komşu kışın traktörüyle çatınızı onardı.
-> ciftci3_son

# ciftci3_biz
Hasat iyiydi. Komşu ağustosta evini boşalttı. Kapıda durup elini kaldırdı. Sen de kaldırdın. Zor bir selamdı.
-> ciftci3_son

# ciftci3_cal
Mısırlar sabaha dimdik kalktı. June boruyu gördü, sana baktı, bir şey söylemeden hortumu toprakla örttü.
-> ciftci3_son

# ciftci3_son
Akşam Walt verandada sana eski bir şapka uzattı.
walt: Oğlumundu. Şehre gidince bıraktı. Başına büyük gelirse söyle.
ben: Tam oldu.
walt(uzgun): Biliyorum. Bir adam vardı eskiden, o da böyle dururdu bu verandada. Neyse. Uyu artık.
@set ip_walt
-> ciftci5

# yakin_ciftci2
@bg ciftlik
@muzik ask
Hasadın son günü yağmur başladı. Son balyayı ahıra attığınızda ikiniz de sırılsıklamdınız.
june(mutlu): Bütün yaz bir damla düşmedi! Bir damla! Bugünü mü buldu?
Gülmekten dizlerinin üstüne çöktü. Sonra gülmesi durdu. Sana bakıyordu.
june: Ben lafı dolandırmam. Senden hoşlanıyorum. Sen de benden hoşlanıyorsan şimdi tam sırası, çünkü dedem on dakikaya gelir.
? On dakikayı boşa harcamam. -> yakin_ciftci2b ; flort=june june.r+4 june.a+1 ; !flort
? "Ben de. Ama yavaş gidelim." -> yakin_ciftci2b ; flort=june juneyavas june.r+2 june.g+3 iz:soz ; !flort
? "Sen benim için aile gibisin. Bunu bozmak istemem." -> yakin_ciftci2b ; june.g+1 june.r-2 vicdan+1
? "Hayatımda biri var. Sana yalan söylemek istemem." -> yakin_ciftci2b ; june.g+2 june.r-2 vicdan+1 tepki=bv3 ; flort

# yakin_ciftci2b
[tepki=bv3] june(uzgun): Biri mi? Kim? Yok, söyleme. Söylersen her gün bakarım yüzüne.
[flort=june] @bg sahne_ask_ahir
[flort=june] @muzik ask
[flort=june !juneyavas kapali] "Sekiz dakika," dedi ağzı ağzındayken. Sonra saymayı bıraktı.
[flort=june !juneyavas !kapali] Islak gömleği omuzlarından sıyrıldı. Saman sırtınıza battı, ikiniz de aldırmadınız. "Sekiz dakika," dedi ağzı ağzındayken. Sonra saymayı bıraktı.
[juneyavas] june(mutlu): Yavaş. Olur. Ben inek beklemiş insanım, seni de beklerim.
[juneyavas] Seni bir kere öptü, sonra yan yana oturup yağmuru izlediniz. Walt geldiğinde ikinize bir termos kahve bıraktı.
[flort=june !juneyavas] @bg ciftlik
[flort=june !juneyavas] Walt geldiğinde saçınızda saman vardı. Hiçbir şey söylemedi. Kapıyı geri kapattı ve dışarıda, yağmurun altında bir sigara içti.
[!flort=june] june(uzgun): Dürüst oldun. Kızamam. Ama biraz uzakta kızacağım.
-> festival

# birlikte
[yavas=evet !ask=yok] -> birlikte_karar
[ask=yok] -> yalniz
[!evkarar] -> birlikte_ev
@ch Bölüm 10, birlikte | İki Kişilik
@bg ev
Eve taşındınız. Bir masa, iki sandalye, sabah güneşi alan küçük bir mutfak.
[ask=june] Mutfakta hep bir yavru hayvan vardı. June iyileşene kadar hepsini eve getiriyordu.
[ask=vera] Mady gece 03.00'te işten dönüyor, ayakkabılarını kapıda bırakıp parmak uçlarında yürüyordu. Hep aynı tahta gıcırdıyordu.
[ask=daniel] Daniel buzdolabına notlar yapıştırıyordu. Reçete gibi yazdığı için hiçbirini okuyamıyordun.
[ask=dana] Dana kapıya iki kilit daha taktı, sonra anahtarların birer eşini sana verdi. Silahını her gece aynı çekmeceye kilitliyordu.
[ask=amila soz] Amila duvarın birini maviye boyadı. Sözünü sen vermiştin, fırçayı o tuttu.
[ask=amila !soz] Amila duvarın birini maviye boyadı. Sana sormadı, sen de yıkamadın.
O akşam elektrikler kesildi. Tek bir mum. Yağmur, çok uzun zamandan sonra ilk kez Sandy'ye yağıyordu.
sev(mutlu): Bu kadar sessiz olunca ne düşünüyorsun?
? "Seni kaybetmekten korkuyorum." -> birlikte_korku ; guven+1 vicdan+1 sev.r+1
? Cevap vermem, öperim. -> birlikte_opus ; guven+1 sev.r+2
? "İşi düşünüyordum, pardon." -> birlikte_is ; guven-1

# birlikte_ev
@bg kasaba
Üç ay sonra {sevle} yürürken kiralık bir evin önünden geçtiniz. {sev} durdu, camdan içeri baktı.
sev: Mutfağı küçük ama sabah güneşi alıyor. Birlikte tutalım mı?
? "Tutalım." -> birlikte ; evkarar guven+1 sev.r+1
? "Daha erken. Biraz bekleyelim." -> birlikte_bekle ; sev.r-1 sev.s+1
? "Ben yalnız yaşamak istiyorum." -> birlikte_yalniz ; sev.r-2

# birlikte_bekle
sev: Peki. Kaçarsa kaçar, başka ev buluruz.
Ev kaçmadı. Bir ay sonra ilan hâlâ camdaydı. {sev} bu kez bir şey söylemedi, yalnızca sana baktı.
? "Hadi, anahtarı alalım." -> birlikte ; evkarar sev.r+2
? "Ben yalnız yaşamak istiyorum." -> birlikte_yalniz ; sev.r-2

# birlikte_yalniz
sev(uzgun): Yalnız yaşamak mı istiyorsun, yoksa benimle yaşamamak mı? İkisi aynı şey değil.
? "Haklısın. Korktum. Tutalım o evi." -> birlikte ; evkarar guven+1 sev.r+1
? "Seninle olmuyor. Arkadaş kalalım." -> birlikte_dost ; evkarar sev.r-4 sev.s+1

# birlikte_karar
@bg kasaba_gece
Panayırdan sonra haftalarca {sevle} görüştün. Akşam yürüyüşleri, uzun kahveler, kapı önünde bir türlü bitmeyen vedalar. Kimse adını koymadı.
sev: Yine kapımın önündeyiz. Ben artık bilmek istiyorum. Sevgili miyiz, yoksa iyi anlaşan iki arkadaş mı?
? "Sevgiliyiz. Çoktan söylemem gerekirdi." -> birlikte_adi ; yavas=tamam sev.r+3 guven+2
? "Arkadaşız. Seni bekletmem yanlıştı." -> birlikte_dost ; yavas=tamam sev.r-4 sev.s+1

# birlikte_adi
sev(mutlu): İyi. Çünkü ben bunu haftalardır herkese söylüyorum.
O gece kapı önündeki veda her zamankinden uzun sürdü. Bu kez ikinizin de acelesi yoktu.
-> birlikte

# birlikte_dost
sev(uzgun): Sorduğum iyi oldu. Keşke daha önce sorsaydım.
Arkasını döndü ve yürüdü. Ertesi hafta sokakta sana selam verdi. Eskisinden daha kısa bir selamdı.
[ikili] {giz} haberi iki gün sonra aldı. Ona da bir söz vermedin. Bir süre sonra o da aramayı bıraktı.
[ikili] @olay giz.r-4 giz.g-1 | Ona hiçbir zaman açık bir söz vermedin.
[ask=june] @set arkadas=june
[ask=vera] @set arkadas=vera
[ask=daniel] @set arkadas=daniel
[ask=dana] @set arkadas=dana
[ask=amila] @set arkadas=amila
@set ask=yok ikili=0
-> birlikte

# birlikte_korku
sev(uzgun): Ben de korkuyorum. Söylemiyordum, sen de korkma diye.
Mumun ışığında elini tuttu. Yağmur hızlandı.
? Onu öperim. -> birlikte_opus ; sev.r+2
? Başımı omzuna koyarım. Öyle kalırız. -> birlikte_saril ; guven+1

# birlikte_saril
{sev} battaniyeyi ikinizin üstüne çekti. Mum bitene kadar konuştunuz, sonra yağmuru dinlediniz.
sev(mutlu): Böyle de güzel.
-> amila_kutu

# birlikte_opus
@bg sahne_ask_ev
@muzik ask
Uzun uzun öpüştünüz. Eli gömleğinin düğmesinde durdu, yüzüne baktı. Soruyordu.
? Başımı sallarım. Düğmeyi ben açarım. -> birlikte_gece ; sev.r+1
? "Bu gece yalnız öpüşelim." -> birlikte_dur ; sev.s+1

# birlikte_dur
[ask=vera] @set vera.r-3
[ask=june|amila] @set sev.r-2
[ask=daniel] @set daniel.r-1 daniel.g+2
[ask=dana] @set dana.r-1 dana.g+2
[ask=dana] dana: İyi. Ben de cesur görünmeye çalışıyordum. Boşuna uğraşmışım.
[ask=daniel] daniel: Rahatladım desem kızar mısın? Ben de acele ettiğimizi düşünüyordum.
[!ask=daniel|dana] sev(uzgun): Bu gece mi yalnız, yoksa hep mi?
[!ask=daniel|dana] ben: Bu gece.
[ask=vera] vera: Tamam. Ama ben istediğimi saklamam, onu da bil.
[ask=june|amila] sev: Tamam. İstemedim desem yalan olur. Ama zorla olacak iş değil bu.
Elini düğmeden çekti, yanağına koydu. Mum bitene kadar konuştunuz. Sonra sırt sırta değil, yüz yüze uyudunuz.
@bg ev
-> amila_kutu

# birlikte_gece
[kapali] @set sev.r+2 guven+1
[kapali] -> birlikte_son
[cins=k] -> birlikte_kadin
Alnını alnına dayadı. Kalbinin ne kadar hızlı attığını duyabiliyordu, sen de onunkini.
Düğmeler, gülüşler, yarım kalan cümleler. Elbiseleriniz kapıdan yatağa kadar bir iz bıraktı.
[ask=june] june(mutlu): Dur, çizmem çıkmıyor. Dur. Tamam, kalsın.
[ask=vera] vera: Yavaş. Yirmi yıldır herkes acele etti. Sen etme.
[ask=dana danagece] dana: Bu kez fırtına yok. Bahanem de yok. Yalnız sen varsın.
[ask=dana !danagece] dana: Silahı bıraktım, rozeti bıraktım. Şimdi ne yapacağımı bilmiyorum.
[ask=daniel] daniel(mutlu): Nabzın yüz kırk. Doktor olarak endişelenmem lazım. Sonra endişelenirim.
[ask=amila ilksoz] amila: İlk seferki gibi titriyorum. O zaman bilmediğim için titriyordum. Şimdi bildiğim için.
[ask=amila !ilksoz] amila(mutlu): Bunu yıllardır düşünüyorum. Sakın gülme, ellerim titriyor.
[ask=amila ilksoz] amila: Unutmuşum. Seni nerenden öpünce nefesini tuttuğunu. Dur, hatırladım.
@kisi yok
Mum ışığı çıplak omzunda titriyordu. Dudakların omzundan beline indi, orada oyalandı. Adını bir kez söyledi, ikincisini tamamlayamadı.
sev: Durma sakın. Ne yapıyorsan, durma.
? Yavaşlarım. Her yerini öperim, acelem yok. -> birlikte_yavas ; sev.r+2 guven+1
? Bileklerini yastığa bastırırım. "Bu gece benimsin." -> birlikte_atesli ; sev.r+3
? Sırtüstü uzanırım. "Ne istiyorsan yap bana." -> birlikte_birak ; sev.r+2 sev.g+1

# birlikte_kadin
Alnını alnına dayadı. Kalbi avucunun altında deli gibi atıyordu. Gömleğini yakasından tutup kendin çektin.
[ask=june] june(mutlu): Dur, çizmem çıkmıyor. Dur. Tamam, kalsın.
[ask=vera] vera: Yavaş. Yirmi yıldır herkes acele etti. Sen etme.
[ask=dana danagece] dana: Bu kez fırtına yok. Bahanem de yok. Yalnız sen varsın.
[ask=dana !danagece] dana: Silahı bıraktım, rozeti bıraktım. Şimdi ne yapacağımı bilmiyorum.
[ask=daniel] daniel(mutlu): Nabzım yüz kırk. Doktor olarak endişelenmem lazım. Sonra endişelenirim.
[ask=amila ilksoz] amila: İlk seferki gibi titriyorum. O zaman bilmediğim için titriyordum. Şimdi bildiğim için.
[ask=amila !ilksoz] amila(mutlu): Bunu yıllardır düşünüyorum. Sakın gülme, ellerim titriyor.
@kisi yok
Elbisen ayaklarının dibine düştü. Baktı ve bir an ne diyeceğini unuttu. Bu hoşuna gitti.
sev: Ne istiyorsun? Söyle.
? "Ağzını. Aşağıda." -> birlikte_k_agiz ; sev.r+2 guven+1
? Onu yatağa iterim. "Bu gece ben üstteyim." -> birlikte_k_ust ; sev.r+3
? "Sarıl önce. Uzun uzun." -> birlikte_k_yavas ; sev.r+2 sev.g+2

# birlikte_k_agiz
@kisi yok
Dizlerinin üstüne çöktü ve acele etmedi. Parmaklarını saçına geçirdin, tutunmak için, sonra yön vermek için.
ben: Orada. Siktir. Orada kal.
Kaldı. Bacakların titredi, sesin duvarda yankılandı, umursamadın. Seni yukarı çıkıp öptüğünde gülüyordun.
Sonra onu üstüne çektin. İkinci seferi birlikte yaşadınız.
-> birlikte_iki

# birlikte_k_ust
@kisi yok
Üstüne çıktın, bileklerini yastığa bastırdın. İtiraz etmedi. Temponun ne olacağına sen karar verdin.
sev: Lanet olsun, çok güzelsin.
ben: Biliyorum. Kıpırdama.
Kıpırdamamak için elinden geleni yaptı. Beceremedi. Sen de sonunda onun beceremeyişine kapıldın.
-> birlikte_iki

# birlikte_k_yavas
@kisi yok
Uzun süre yalnız sarıldınız. Teni sıcaktı. Sırtındaki eli hiçbir yere varmaya çalışmıyordu, sonra vardı.
İçine aldığında gözlerini kapatmadın. Ağır ağır seviştiniz, birbirinizin nefesini sayarak. Adını boynuna söyledi, defalarca.
ben: Buradayım.
sev: Biliyorum. İnanamıyorum, o yüzden söylüyorum.
-> birlikte_iki

# birlikte_yavas
@kisi yok
Dizinin içinden başladın, yukarı doğru, her durakta biraz daha uzun. Elini saçına gömdü, seni nereye istediğini sözle değil parmaklarıyla gösterdi.
sev: Lanet olsun, çok iyisin.
Birbirinize karıştığınızda gözlerini kapatmadı. Ağır ağır seviştiniz. Titremesi önce karnından geldi, sonra sesinden.
-> birlikte_iki

# birlikte_atesli
@kisi yok
sev(mutlu): Hadi o zaman. Göster.
Yatak gıcırdadı, mumluk devrildi, ikiniz de bakmadınız. Bacaklarını beline doladı, tırnakları sırtını çizdi. Sert ve aç seviştiniz, dişleriniz birbirine değerek.
[ask=daniel] daniel(saskin): Dur, biraz yavaş. Tamam. Şimdi iyi.
[ask=daniel] @set daniel.g-1
[ask=dana] dana(saskin): Yavaş. Kaçmıyorum. Tamam, böyle iyi.
[ask=dana] @set dana.g-1
[ask=vera] @set vera.r+1
[!ask=daniel|dana] sev: Siktir. Bir daha. Hemen değil. Tamam, hemen.
-> birlikte_iki

# birlikte_birak
@kisi yok
Üstüne çıktı. Ellerini tutup göğsüne koydu, kalbi avucunun içinde atıyordu. Sonra kalçaları kendi temposunu buldu ve seni o tempoya mahkûm etti.
sev(mutlu): Gözlerini açık tut. Beni izle.
İzledin. Dayanabildiğin kadar. Çok dayanamadın.
-> birlikte_iki

# birlikte_son
@kisi yok
[tepki=bu1] vera(mutlu): Bir daha mı? Güzel. Bu kez sen bekleyeceksin, ben hiç beklemeyeceğim.
[tepki=bu1] Beklemedi. İki kere daha geldi, ikisinde de adını söyledi.
[tepki=bu2] vera: Suyu getiririm. İç, dinlen. Seninle işim bitmedi.
[tepki=bu3] june(mutlu): Rövanş mı? Skoru yazayım da itiraz etme.
[tepki=bu3] Bu kez üstünde kaldı, gözünü gözünden ayırmadı. Aynı anda geldiniz. June bunu berabere saydı.
[tepki=bu4] june: Geldim. Ama ayaklarım soğuk, baştan söyleyeyim.
[tepki=bu5] daniel: Bakıyorsun. Tamam, bak. Bir daha olursa bu kez sana söylerim.
[tepki=bu5] Bir daha oldu. Bu kez söyledi, kısık sesle, ama söyledi.
[tepki=bu6] daniel(mutlu): Işığı sen kıstın, sormadın bile. Bunu nereden biliyorsun?
[tepki=bu6] Kollarının arasında gevşedi. Kalbi hâlâ hızlı atıyordu.
[tepki=bu7] amila: O zaman gözünü ayırma. Bu kez saklamayacağım.
[tepki=bu7] Saklamadı. Geldiğinde yüzünü ellerinin arasında tutuyordun.
[tepki=bu8] amila(mutlu): Susuyorum. Beş dakika. Sonra yine konuşurum.
[tepki=bu9] Baktı. Sorguda bile kimseye böyle dikkatli bakmamıştı. Geldiğinde gülümseyen oydu.
[tepki=bu10] dana: Bunu kasabada anlatırsan seni tutuklarım. Bana anlatabilirsin. Bir daha.
[tepki=bi9] Başını göğsüne koydu. Kalbiniz yavaşlayana kadar öyle kaldınız.
[kapali] Mumu söndürdünüz. Yağmur sabaha kadar sürdü.
[!kapali] Mum kendi kendine söndü. Yağmur sabaha kadar sürdü.
@bg ev
Uyandığında kolu üstündeydi. Uzun zamandır ilk kez hiçbir yere acelen yoktu.
-> amila_kutu

# birlikte_is
{sev} gülümsedi, mumu üfledi ve arkasını döndü. "Kızmadım," dedi. Kızmıştı.
-> amila_kutu

# yildonumu
@bg ev
Panayırın yıldönümüydü. {sev} masa kurmuştu. Senin sevdiğin yemek vardı, biraz yanmış.
Ryan bir süredir kasabadaydı. Motelde Tommy'yle çalışıyordu.
[ryankus] Seninle selamdan fazlasını konuşmuyordu.
[ryandost] Her pazar size kahvaltıya geliyor, her pazar yumurtayı yakıyordu.
Tam çatalı aldığında telefon çaldı.
[is=polis] grant: Kane'in deposunda hareket var. Sana ihtiyacım var. Şimdi.
[is=illegal] silas: Yük erken geldi. Bu gece olmazsa hiç olmaz.
[is=avukat] tommy: Tanık konuşmak istiyor! Ama bu gece, sabaha cayar!
[is=ciftci] walt: Pompa patladı evlat. Sabaha kadar tarla kurur.
sev: Gidecek misin?
? Telefonu kapatırım. Bu gece onun. -> yil_kal ; guven+2 para-300 sev.r+1
? "Bir saate dönerim." Giderim. -> yil_git ; guven-2 saygi+1
? Giderim, Ryan'dan ona eşlik etmesini isterim. -> yil_ryan ; guven-1 saygi+1 ryan.a+1

# yil_kal
@muzik ask
sev(mutlu): Gerçekten mi? İyi, çünkü tatlı da yaktım.
İşi ertesi gün hallettin. Biraz pahalıya, biraz zor. Ama o gece mutfakta yalınayak dans ettiniz.
-> isimsiz_not

# yil_git
İş uzadı. Cebinde telefon titredi.
@tel sev | 22.40
sev: Bir saat demiştin. Yemek soğudu ama duruyor.
? "Yarım saate oradayım." -> yil_git2 ; guven-1 iz:yalan tepki=yg1
? "İş uzadı, beni bekleme. Özür dilerim." -> yil_git2 ; guven+1 tepki=yg2
? Telefonu cebime koyar, işi bitiririm. -> yil_git2 ; guven-1 tepki=yg3

# yil_git2
@telkapat
@bg ev
Bir saat dört saat oldu. Döndüğünde tabağının üstü başka bir tabakla kapatılmıştı.
Kaldırmadın. Kaldıramadın. Bir an Montana'daydın ve on iki yaşındaydın.
[tepki=yg1] sev(uzgun): Yarım saat yazdın, ona da inandım. İki saat daha bekledim.
[tepki=yg2] sev: Mesajını okuyunca beklemeyi bıraktım. Yine de uyuyamadım.
[tepki=yg3] sev(uzgun): Bekledim. Mesajımı gördüğünü de gördüm. Sonra kendime kızdım, yattım.
ben: Özür dilerim.
sev: Biliyorum. Çok güzel özür diliyorsun. Çok pratik yaptın.
-> isimsiz_not

# yil_ryan
Sabaha karşı döndün. Mutfakta iki boş şarap bardağı vardı. Gülüşmelerini kapıdan duydun.
[ryankus] Sen girince sustular. Ryan ceketini alıp çıktı, sana bakmadan.
[ryandost] ryan: Ben de tam gidiyordum. {ad}, bak... bir daha beni gönderme. Sen gel.
? "Teşekkür ederim Ryan. Bir daha ben gelirim." -> isimsiz_not ; yakin=bitti guven+1 ryan.a+1 tepki=yr1 ; ryandost
? Kapıya kadar arkasından giderim. "Geldiğin için sağ ol." -> isimsiz_not ; yakin=bitti guven+1 ryan.a+1 tepki=yr2 ; !ryandost
? "Neye gülüyordunuz?" -> yil_ryan2 ; yakin=sordu
? Bir şey demeden yatmaya giderim. -> isimsiz_not ; yakin=sustu guven-1 ryan.a-1 tepki=yr3

# yil_ryan2
sev(mutlu): Sana. "Bir saate dönerim" derken sesin kalınlaşıyor. Ryan taklidini yaptı.
? Ben de gülerim. "Yap bakayım." -> isimsiz_not ; yakin=bitti guven+2 ryan.a+2 sev.r+1 tepki=yr4 ; ryandost
? Ben de gülerim. "O kadar mı kalın?" -> isimsiz_not ; yakin=bitti guven+2 sev.r+1 tepki=yr5 ; !ryandost
? "Bensiz iyi eğleniyorsunuz." -> isimsiz_not ; yakin=kiskanc guven-1 ryan.a-2 sev.q+1 tepki=yr6

# isimsiz_not
[tepki=yr1] ryan(mutlu): Söz verdi, duydun. Şahidim var. Bu arada şarap bitti, özür dilerim.
[tepki=yr2] ryan: Onun için geldim, senin için değil. Ama... rica ederim.
[tepki=yr3] Yatakta tavana baktın. {sev} geldiğinde uyuyormuş gibi yaptın. Bunu o da biliyordu, bozmadı.
[tepki=yr4] Ryan iki kez yaptı. İkincisi sana senden çok benziyordu. {sev} gülmekten bardağı devirdi.
[tepki=yr5] sev(mutlu): Daha kalın. Bir de çeneni kaldırıyorsun. Bak, şu an da kaldırdın.
[tepki=yr6] Gülümsemesi yüzünde kaldı ama gözlerinden gitti.
[tepki=yr6] sev: Sen yoktun. Sensiz ağlasaydım daha mı iyiydi?
[ask=yok] -> uc_arama
@bg ev
Ertesi sabah kapının altında bir zarf vardı. İçinde tek satır, daktiloyla: "{sev} salı akşamları nereye gidiyor, hiç sordun mu?"
Salı akşamları geç geliyordu. Bunu daha önce hiç düşünmemiştin. Artık başka bir şey düşünemiyordun.
? Zarfı önüne koyar, sorarım. -> not_sor ; guven+1 vicdan+1
? Zarfı yakarım. Ona güveniyorum. -> not_yak ; guven+2 sev.r+1
? Salı akşamı onu takip ederim. -> not_takip ; iz:sir

# not_sor
sev(saskin): Bunu kim yazdı?
ben: Bilmiyorum. Nereye gidiyorsun?
sev: Samuel'e telefon ediyorum. Haftada bir. Sana ne iyi gelir, neye üzülürsün, onu soruyorum. Sen anlatmıyorsun çünkü.
Yüzün yandı. Zarfı ikiniz birlikte incelediniz. Kâğıdın filigranı Kane Madencilik'e aitti.
@set notkane
-> uc_arama

# not_yak
Küller soğurken pencereden baktın. Karşı kaldırımda siyah bir cip duruyordu. Motoru çalışıyordu.
Birisi evinin içini karıştırmak istemişti. Bu kez beceremedi.
@set notkane
-> uc_arama

# not_takip
@bg kasaba_gece
Yakanı kaldırdın, köşelerde bekledin. {sev} postaneye girdi, telefon kulübesinden birini aradı. Kapı aralıktı.
sev(mutlu): Samuel, doğum günü için ne yapayım? Çocukken neyi severmiş?
@kisi yok
@oyun sessiz | Geri çekil | Seni görürse açıklayamazsın. Gösterge yeşildeyken bir adım geri at. | takipgizli | | kaybet
[takipgizli] Köşeyi dönene kadar nefes almadın. Seni görmedi. Doğum gününde pastayı görünce şaşırmış gibi yaptın, sonra gerçekten ağladın.
[takipgizli] @olay iz:sir | Onu gizlice takip ettin, haberi yok.
[takipgizli] -> uc_arama
Geri çekilirken bir teneke devirdin. Başını çevirdi ve seni gördü.
sev(uzgun): Beni takip mi ettin?
@olay sev.g-3 sev.q+2 | Onu gizlice takip ettin.
Doğum gününde pasta yoktu. Mumlar çekmecede, paketinde duruyordu.
-> uc_arama

# uc_arama
Kış geldi. İş büyüdü, geceler uzadı. Bir gece telefonunda üç cevapsız arama gördün. Üçü de {sevden}.
Geri aradığında sesi düzdü. Fazla düz.
[ask=june] june(uzgun): Haftalardır iyileştirmeye çalıştığım tay öldü. Ahırda tek başımayım. Sesini duymak istedim.
[ask=vera] vera(uzgun): Eski kocam geldi bara. Para istedi. Hallettim. Ellerim titriyor, o kadar.
[ask=daniel] daniel(uzgun): Bir çocuk geldi. On bir çocuktan biri. Kurtaramadım.
[ask=dana] dana(uzgun): Yolda bir kaza oldu. Haberi aileye ben verdim. Kapıyı çocukları açtı.
[ask=amila] amila(uzgun): Annemi hastaneye kaldırdılar. Oradayım. Tek başıma.
? Her şeyi bırakır, yanına giderim. -> ara_git ; guven+2 dost+1 sev.r+1 iz:yardim
? "Yarın konuşuruz, söz." -> ara_yarin ; guven-2 iz:soz
? Çiçek yollarım. -> ara_cicek ; guven-1 para-40

# ara_git
Kapıyı açınca konuşmadı, sarıldı. Paltonun üstünde kar vardı, erimesini beklediniz.
sev(uzgun): Geleceğini sanmıyordum.
ben: Ben de bazen gelemeyeceğimden korkuyorum.
-> ozel

# ara_yarin
sev: Tamam.
Tek kelime. İçinde ne kadar az şey kaldığını o an duymalıydın.
Yarın konuşmadınız. Öbür gün de. Bir hafta sonra "Ne olmuştu o gece?" diye sordun.
sev(uzgun): Geçti. Tek başıma geçti.
-> ozel

# ara_cicek
Çiçekler güzeldi. Kartta çiçekçinin el yazısı vardı. {sev} onları suya koymayı unuttu.
-> ozel

# ozel
[ask=yok] -> t_giz
[ask=vera] -> ozel_vera
[ask=june] -> ozel_june
[ask=dana] -> ozel_dana
[ask=daniel] -> ozel_daniel
[ask=amila] -> ozel_amila
-> t_giz

# ozel_vera
@bg bar
@muzik plak
Pazartesileri bar kapalıydı. Mady o gece tezgâhın üstüne bir masa örtüsü serdi. İki tabak, bir mum.
[is=avukat] vera(mutlu): Hukuk fakültesine başvurdum. Uzaktan. Bu yaşta öğrenci oldum. Gülersen döverim.
[!is=avukat] vera(mutlu): On yıldır burada herkese ben servis yaptım. Bu gece sen yapacaksın. Bahşiş yüksek.
Gecenin sonunda ayakkabılarını çıkardı, ayaklarını dizine koydu.
vera: Eski kocam bana "sen zor kadınsın" derdi. Sen bir kere demedin. Bekliyorum.
? "Zor değilsin. Kolay olmak zorunda da değilsin." -> ozel_son ; sev.r+2 guven+2 tepki=ozel_vera1
? "Çok zorsun. İyi ki." -> ozel_son ; sev.r+3 sev.a+1 tepki=ozel_vera2
? "Üst kata çıkalım." Mumu söndürürüm. -> ozel_son ; sev.r+3 guven-1 tepki=ozel_vera3

# ozel_june
@bg ciftlik_gece
@muzik plak
June seni gözlerin kapalı tarlanın ortasına götürdü. Açtığında yerde bir yatak vardı. Gerçek bir yatak. Yorganıyla.
june(mutlu): Dört kişi taşıdık. Dedem "neden" diye sormadı. Sormaması daha kötüydü.
Yıldızların altında yattınız. Bu kez on yediyi geçti, kırk dörtte uyuyakaldı.
Uyanınca ilk söylediği şey bir sayı oldu.
? "Kırk beş," derim ve onu öperim. -> ozel_son ; sev.r+3 guven+1 tepki=ozel_june1
? "Burada bir ev yapalım. Tam buraya." -> ozel_son ; sev.r+2 guven+2 iz:soz tepki=ozel_june2
? "İşe geç kalıyorum." -> ozel_uzak ; saygi+1 guven-2 tepki=ozel_june3

# ozel_daniel
@bg klinik
@muzik plak
Daniel nöbetini ilk kez birine devretti. Kapıya bir kâğıt astı: "Ölmek üzere değilseniz yarın gelin."
daniel(mutlu): Dört yıldır izin kullanmadım. Ne yapılıyor izinde? Oturuluyor mu?
Hiçbir yere gitmediniz. Bekleme salonunda radyoyu açtı, sen bir sandalyeyi kenara çektin. Dans etmeyi hâlâ bilmiyordu.
daniel: Bir gün seni bu sedyede görmekten korkuyorum. Her siren sesinde önce adını düşünüyorum.
? "Ben de her gece ışığına bakıyorum." -> ozel_son ; sev.r+3 guven+1 tepki=ozel_daniel1
? "O zaman sedyeyi boş bırakacağıma söz." -> ozel_son ; guven+3 sev.r+1 iz:soz tepki=ozel_daniel2
? "Beni düşünme. Hastalarını düşün." -> ozel_uzak ; saygi+1 guven-1 sev.r-1 tepki=ozel_daniel3

# ozel_amila
@bg camasirhane
@muzik plak
Amila seni gece yarısı kasabanın çamaşırhanesine götürdü. Kimse yoktu. Bir makineye jeton attı, içine hiçbir şey koymadı.
[amiladost] amila(mutlu): Yıllar önce çamaşırhanede seni öpecektim, makine sıkmaya geçmişti. O akşamı baştan yaşayalım istedim.
[!amiladost] amila(mutlu): Seni ilk öptüğümde makine sıkmaya geçmişti. O sesi yanımda sen varken bir daha duymak istedim.
Parmağını boyaya batırdı, burnuna mavi bir nokta koydu. Sen de onunkine koydun.
[!amiladost] amila: Şehirde herkese seni anlatırken "bir ara" diyordum. "Bir ara biri vardı." Artık öyle demek istemiyorum.
? Yüzümü yıkamam. Yarın da öyle gezerim. -> ozel_son ; sev.r+3 guven+1 tepki=ozel_amila1
? "Bu kez hiçbir akşamı kaçırmayacağım." -> ozel_son ; guven+3 iz:soz tepki=ozel_amila2
? "Geçmişe mi âşığız, birbirimize mi?" -> ozel_son ; vicdan+1 sev.r-1 sev.g+1 tepki=ozel_amila3

# ozel_son
[tepki=ozel_amila1] amila(mutlu): Burnun mavi. Kaşın da. Kasaba yarın çok gülecek, ben en çok.
[tepki=ozel_amila2] amila: Bunu söylerken telefonunu ters çevirdin. Fark ettim. İlk kez ters çevirdin.
[tepki=ozel_amila3] amila: İkisine de. Ama geçmiştekiler çocuktu. Ben bu yaşımızı daha çok beğendim.
[tepki=ozel_dana1] dana: Demek aynı sirenin iki ucundayız. Bunu bilmek iyi geldi.
[tepki=ozel_dana2] Dana telsizin fişini de çekti. Güldüğünü görme diye arkasını döndü, gördün.
[tepki=ozel_daniel1] daniel: Demek her gece sokakta duran sendin. Ben de hırsız sanıyordum.
[tepki=ozel_daniel2] daniel(uzgun): Bunun sözü verilmez, biliyorum. Yine de duymak iyi geldi.
[tepki=ozel_june1] june(mutlu): Kırk altı diyecektim ben. Sen de saymışsın demek. Neyse, öpücük geçerli.
[tepki=ozel_june2] june: Buraya mı? Buradan ahırı görürüz. Dedem de bizi görür. Olsun, ağaç dikeriz.
[tepki=ozel_vera1] vera(uzgun): Bir daha söyle. Yavaş söyle, ezberleyeceğim.
[tepki=ozel_vera2] vera(mutlu): Eski kocam "zorsun" deyip giderdi. Sen "iyi ki" dedin.
[tepki=ozel_vera3] Karanlıkta merdiveni üç kez şaşırdınız. İkisinde bilerek.
[!kapali] Eve döndüğünüzde {sev} ışığı söndürmedi. "Seni görmek istiyorum," dedi ve bekledi.
[kapali] Eve döndüğünüzde {sev} kapıyı kapattı, sana yaslandı.
? Önce uzun uzun bakarım. "Dön. Yavaşça." -> ozel_bak ; sev.r+2 ; !kapali
? Kapıya kadar bile bekleyemem. Duvara yaslarım. -> ozel_duvar ; sev.r+3 ; !kapali
? Banyoya çekerim. "Su sıcakken gel." -> ozel_su ; sev.r+2 guven+1 ; !kapali
? Işığı söndürürüm. -> ozel_sabah ; sev.r+2 sevisti ; kapali
? "Bu gece yalnız sarılalım." -> ozel_saril ; sev.g+1

# ozel_saril
[ask=vera] @set vera.r-3
[ask=june|amila] @set sev.r-2
[ask=daniel] @set daniel.g+1
[ask=dana] @set dana.g+1
[ask=dana] dana: Olur. Bugün bütün kasaba bana bir şey anlattı. Bir tek sen sarıldın. Ayakların soğuksa bana değdirme.
[ask=daniel] daniel(mutlu): İyi. Bütün gün bunu düşündüm zaten. Ayakların soğuksa bana değdirme.
[!ask=daniel|dana] sev: Aklımda başka bir şey vardı, saklamayacağım. Olur, sarılalım. Ama ayakların soğuksa bana değdirme.
Ayakların soğuktu. Yine de değdirdin. Sabaha kadar yerinizden kıpırdamadınız.
-> ozel_sabah

# ozel_uzak
[tepki=ozel_dana3] dana(uzgun): Haklısın. Tabakları kaldırayım. Bir akşamlık şerifi düşünme demiştim ama neyse.
[tepki=ozel_daniel3] daniel: Yapamıyorum işte. Doktorlar da insan, maalesef.
[tepki=ozel_june3] june(uzgun): Tabii. Ben de bir sabah da işten önce gelirim sanmıştım.
O günün geri kalanında az konuştunuz. Akşam yemeğinde {sev} radyoyu açtı, sen de kapatmadın.
-> ozel_sabah

# ozel_bak
@kisi yok
Gömleğini kendi çıkardı ve döndü. Yavaşça. Omzunun üstünden sana baktığında sabrın bitti.
sev(mutlu): Bakmak yetiyor muydu sana?
Yetmiyordu. Yatağa uzandınız. Her öptüğün yeri adıyla söylettin. Sonra soyunan sen oldun, bakan o.
[ask=dana] dana: Geliyorum. Gözünü kaçırma. Ben kaçırmıyorum.
[!ask=daniel|dana] sev: Geliyorum. Bana bak, gözünü kaçırma.
[ask=daniel] daniel: Geliyorum. Sen de bana bak. Bu kez utanmıyorum.
@kisi yok
Önce o geldi, sonra sen. İkiniz de bir süre konuşamadınız.
-> ozel_sabah

# ozel_duvar
@kisi yok
Çerçeve düştü, cam kırıldı. "Boş ver," dedi ağzı ağzındayken. Bacağını beline doladı.
sev: Komşular duyacak.
ben: Duysun.
[ask=dana] dana: Şikâyet gelirse o dosyaya ben bakarım. Durma.
[!ask=daniel|dana] sev: O zaman geldiğimde susmayacağım.
[ask=daniel] daniel(saskin): Tamam ama geldiğimde ağzımı kapat. Lütfen.
Duydular. Ertesi gün komşu selam verirken yere baktı.
-> ozel_sabah

# ozel_su
@kisi yok
Suyun altında ellerin sabunla kaydı, omuzlarından kalçalarına, oradan daha aşağı. Alnını fayansa dayadı, adını buharın içine söyledi.
[ask=dana] dana: Geldim. Tut beni. Burada güçlü durmak zorunda değilim.
[!ask=daniel|dana] sev: Geldim. Dizlerim tutmuyor, sen tut beni.
[ask=daniel] daniel: Geldim. Sakın gülme, dizlerim titriyor.
Tuttun. Az sonra o da seni tuttu.
sev: Su soğudu.
ben: Fark etmedim.
Soğuk suyun altında da seviştiniz. Sonra titreye titreye, gülerek yatağa koştunuz.
-> ozel_sabah

# ozel_sabah
Bazı geceler hikâyede önemli bir şey olmaz. Yıllar sonra en çok onları hatırlarsın.
[ask=daniel] -> daniel_teklif
-> t_giz

# daniel_teklif
@bg ev
Bir akşam Daniel masaya bir mektup koydu. Şehirdeki büyük hastane onu geri istiyordu.
daniel(uzgun): O çocuğu kaybettiğim hastane. Dört yıl sonra "Hata sizde değildi" yazmışlar. Yanlış ilaç yollamışlar. Dört yıl.
daniel: Orada ekip var, cihaz var. Burada ben varım, bir de turuncu sandalyeler. Ne yapayım?
? "Kal. Bu kasabanın sana ihtiyacı var. Benim de." -> daniel_teklif2 ; danielis=kal sev.r+2
? "Git. Yolun üç saat sürmesi beni korkutmaz." -> daniel_teklif2 ; danielis=git sev.s+2 guven+2
? "Kasabayı da beni de bir kenara koy. Sen ne istiyorsun?" -> daniel_teklif2 ; danielis=kendi guven+3 sev.a+1

# daniel_teklif2
[danielis=kal] daniel(mutlu): "Benim de" kısmını sona sakladın. Fark ettim. Mektubu sandalyenin ayağının altına koyacağım, sallanıyordu.
[danielis=git] Bir ay gitti. Her gece aradı. Otuzuncu gün kapı çaldı, valizi elindeydi.
[danielis=git] daniel: Çok güzel bir hastane. Kimse sandalye boyamıyor, kimse kimsenin adını bilmiyor. Döndüm. İyi ki gitmişim, bunu öğrendim.
[danielis=kendi] Uzun süre düşündü. Sonra mektubun arkasını çevirdi ve küçük bir liste yaptı.
[danielis=kendi] daniel(mutlu): Bir röntgen cihazı, bir hemşire, bir yıllık ilaç. Bunları yollarlarsa affederim. Kendim de burada kalırım.
-> t_giz

# gizli1
[!ikili] -> t_numara
@bg motel
[flort=vera] Mady'yle artık barın arka kapısında değil, motelin on iki numaralı odasında buluşuyordunuz.
[flort=june] June'la artık ahırda değil, motelin on iki numaralı odasında buluşuyordunuz.
[flort=daniel] Daniel'la artık klinikte değil, motelin on iki numaralı odasında buluşuyordunuz.
[flort=dana] Dana'yla artık karakolda değil, motelin on iki numaralı odasında buluşuyordunuz.
Çarşaf yerdeydi. Teri henüz kurumamıştı, parmağıyla göğsüne anlamsız şekiller çiziyordu. Perdeler kapalıydı. Telefonun yatağın altındaydı, ekranı {sevin} adıyla yanıp sönüyordu.
giz(uzgun): Açmayacak mısın?
ben: Sonra.
giz: Hep "sonra" diyorsun. Ona da "işteyim" diyorsun. Bana doğru söylediğini nereden bileceğim?
Koridorda ayak sesleri duydunuz. Biri kapıya yaklaşıyordu.
@oyun sessiz | Ses çıkarma | Yatak gıcırdıyor, kapı kilitli değil. Gösterge yeşildeyken kapıya bir adım at. | tommygormedi | | kaybet
[tommygormedi] Kilidi tam zamanında çevirdin. Kapı kolu bir kere oynadı. "Havlu bırakıyorum," dedi Tommy dışarıdan. Ayak sesleri uzaklaştı.
[!tommygormedi] Kapı açıldı. Tommy elinde temiz havlularla donup kalmıştı.
[!tommygormedi] tommy(saskin): Ben... havlu. Havlu getirmiştim. Bir şey görmedim. Havludan başka.
? "Bu bitti. Bugün, burada." -> gizli_bitir ; vicdan+2 giz.r-3 gizlibitti
? "Tommy, bunu kimse duymasın." -> t_santaj ; tommy.g-1 tommy.q+2 iz:sir ; !tommygormedi
? "Kimse görmedi. Böyle devam edelim." -> gizli_devam ; giz.r+1 vicdan-1 iz:sir ; tommygormedi
? "Ona söyleyeceğim. Seni seçiyorum." -> gizli_sec ; vicdan+1

# gizli_devam
giz: Bugün görmedi. Yarın başkası görür. Kapıyı kilitlemek bizi görünmez yapmıyor.
Perdeyi biraz daha çektin. Sokakta siyah bir cip yavaşladı, durmadı.
-> t_numara

# gizli_bitir
giz: Biliyordum. Hep kapıya yakın oturuyordun. Kaçmaya hazır gibi.
Anahtarı masaya bıraktı. Giderken kapıyı çarpmadı. Tommy koridorda ona bir havlu uzattı, gözleri için.
[flort=vera] @olay vera.g-3 vera.a-2 | Mady'yi gizledin, sonra bıraktın.
[flort=june] @olay june.g-3 june.a-2 | June'u gizledin, sonra bıraktın.
[flort=daniel] @olay daniel.g-3 daniel.a-2 | Daniel'ı gizledin, sonra bıraktın.
[flort=dana] @olay dana.g-3 dana.a-2 | Dana'yı gizledin, sonra bıraktın.
-> t_numara

# gizli_sec
@bg ev_gece
Eve gittin. {sev} masada oturuyordu, senin en sevdiğin yemeği yapmıştı. Her şeyi söyledin.
sev(uzgun): Kim olduğunu söyleme. Biliyorum. Panayırdan beri biliyorum. Senin söylemeni bekledim.
[ask=june] @set biraktin=june
[ask=vera] @set biraktin=vera
[ask=daniel] @set biraktin=daniel
[ask=dana] @set biraktin=dana
@olay sev.g-3 sev.r-5 | Başkasını sevdiğini yüzüne söyledin ve gittin.
[flort=vera] @set ask=vera eski=vera
[flort=june] @set ask=june eski=june
[flort=daniel] @set ask=daniel eski=daniel
[flort=dana] @set ask=dana eski=dana
@set guven+2 sev.r+2 gizlibitti
O gece {sevin} kapısında durdun. Kapı aralıktı. İçeride iki bardak vardı.
sev: Birinin evini yıkıp geldin. Benimkine dikkatli bas.
-> t_numara

# gizli2
@bg konak
Ertesi gün konağa gittin. Kane masanın başındaydı, önünde bir zarf vardı. İçinden fotoğraflar çıktı. On iki numaralı oda, aralık perde, siz ikiniz.
[notkane] Zarfın kâğıdı, kapının altından atılan notla aynıydı.
kane: Gençlik. Kimseyi yargılamam. Ama {sev} yargılayabilir, değil mi?
[is=polis] kane: Depo dosyasını kaybediverirsin, ben de bunları.
[is=illegal] kane: Simon'un bir sonraki yolu. Saat ve plaka. Karşılığında bunlar şöminede yanar.
[is=avukat !rusvet] kane: Su davasında tek bir tanığı unutursun, ben de bunları unuturum.
[is=avukat rusvet] kane: Zaten benim avukatımsın. Bundan sonra hiçbir dosyayı bana sormadan okumayacaksın. O zaman bunlar yanar.
[is=ciftci] kane: Walt'ı satışa ikna edersin, ben de bunları unuturum.
? "Göster ona. Ben senden önce söyleyeceğim." -> santaj_red ; vicdan+2 saygi+2 kane.a-3
? İstediğini veririm. Bu kez susarım. -> santaj_ver ; vicdan-3 santaj kane.a+2 iz:ihanet
? Zarfı alır, sesini de kaydederim. -> santaj_kapan ; saygi+2 delil kane.a-2 iz:sir

# santaj_red
@bg ev_gece
Eve koştun. Zarftan önce varman gerekiyordu.
ben: Sana bir şey söyleyeceğim. Benden duymanı istiyorum, Kane'den değil.
Anlattın. {sev} sonuna kadar dinledi. Zarf yarım saat sonra kapının altından itildi. Açmadı.
sev(uzgun): Benden duymam iyi oldu, değil mi? Teşekkür mü etmem gerekiyor?
@olay sev.g-4 sev.r-3 | Gizli ilişkini senden duydu.
sev: Bu gece kanepede yat. Yarın hangi evde uyanmak istediğine karar ver.
@set gizlibitti gizliitiraf
[flort=vera] @olay vera.r-3 | Aranızdakini bitirdin.
[flort=june] @olay june.r-3 | Aranızdakini bitirdin.
[flort=daniel] @olay daniel.r-3 | Aranızdakini bitirdin.
[flort=dana] @olay dana.r-3 | Aranızdakini bitirdin.
-> t_numara

# santaj_ver
Zarfı şömineye attı. Bir tane fotoğraf masada kaldı. Unutmuş gibi yaptı, unutmamıştı.
kane: Bir dahaki sefere de anlaşırız.
@kisi yok
[is=polis] Dosya ertesi gün kayboldu. Grant bütün gün aradı. Sen de aradın, onun yanında.
[is=illegal] İki gece sonra bir kamyon pusuya düştü. Simon üç gün konuşmadı. Sana bakmadı da.
[is=avukat rusvet] Ertesi gün masandaki bütün su raporlarını Kane'in adamı topladı. Sen kutuyu tuttun.
[is=avukat !rusvet] Tanık duruşmaya çağrılmadı. "Beni unuttunuz galiba," dedi telefonda. "Evet," dedin.
[is=ciftci] Walt'a satışı bir daha düşünmesini söyledin. Sana ilk kez yabancı gibi baktı.
[is=polis] @olay grant.q+3 grant.g-2 | Kaybolan dosyada senin imzan vardı.
[is=illegal] @olay silas.q+3 silas.g-2 | Yolu yalnızca ikiniz biliyordunuz.
[is=avukat] @olay daniel.q+3 daniel.g-2 | Çağırmadığın tanığı o getirmişti.
[is=ciftci] @olay walt.q+3 walt.g-2 | Ona Kane'in ağzıyla konuştun.
-> t_numara

# santaj_kapan
Cebindeki kayıt cihazının ışığı yanıyordu. Kane senden ne istediğini baştan sona kendi ağzıyla anlatmıştı.
ben: Fotoğrafları ver. Yoksa bu kaset eyalet savcısına gider.
kane(saskin): Sen... babandan daha kirli oynuyorsun.
Zarfı aldın. Kanıtın vardı artık. Ama sırrın da hâlâ duruyordu ve onu bilen bir kişi daha vardı.
-> t_numara

# yalniz
@ch Bölüm 10, yalnız | Tek Kişilik
@bg yalniz_ev
Üç ay sonra küçük bir ev tuttun. Bir masa, bir sandalye. İkinci sandalyeyi almadın, sebebini kendine de söylemedin.
Ryan kasabaya yerleşti. Motelde Tommy'yle çalışıyordu.
[ryankus] Seni görünce başını sallıyordu. O kadar.
[ryandost] ryan(mutlu): İkinci sandalyeyi getirdim. Çalıntı değil. Moteldendi. Tamam, çalıntı.
Pazarları annen aradı. Kışın bir hafta kendin aradın, çarşamba günü. Sesini duyunca ne diyeceğini unuttun.
clara: Yalnız mısın, yavrum?
? "Yalnızım. Ama iyiyim." -> yalniz2 ; vicdan+1 clara.g+1 tepki=yalniz1
? "Değilim. Bu kasaba var." -> yalniz2 ; dost+1 clara.a+1 tepki=yalniz2
? "Güvenmek bana göre değil anne." -> yalniz2 ; saygi+1 clara.a-1 tepki=yalniz3

# yalniz2
[tepki=yalniz1] clara: "İyiyim" kelimesini benden öğrendin. Ben de iyi olmadığımda söylerdim.
[tepki=yalniz2] clara(mutlu): Kasaba soğuk ayaklarını ısıtmaz ama. Neyse, orası da bir ev.
[tepki=yalniz3] clara(uzgun): O huyu sana ben verdim. Geri alabilsem alırdım.
clara: Babanla tanıştığımda bana üç hafta selam vermedi. Çekindiğinden. Sonra bir sabah kapımda bir ekmek buldum.
clara(mutlu): Hâlâ sıcaktı. İnsan bazen kapısını açık bırakmalı.
O gece kapıyı kilitlemedin. Sandy'de bu ya cesaretti ya aptallık. Kimse gelmedi. Yine de sabaha kadar kulağın kapıdaydı.
-> yalniz_it

# lydia
[laura] -> vic_bar
@ch Bölüm 11 | Kane'in Karısı
@bg bar
@kisi lydia
Mady o gece erken çıkmıştı, barı Tommy kapatıyordu. İçeri siyah elbiseli bir kadın girdi. Kasabada herkesin tanıdığı ve kimsenin konuşmadığı kadın.
lydia: Lydia Kane. Kocam senden her akşam yemeğinde söz ediyor. Kimseden bu kadar söz etmezdi.
ben: Umarım iştahını kaçırıyorumdur.
lydia(mutlu): Son iki yılda yaşadığım en güzel şey bu.
Bileğindeki morluğu kolunu çekerek sakladı. Bir an geç sakladı.
lydia(uzgun): Ev büyük, gece uzun. Beni oraya geri götürme. Bu gece değil.
Parfümü pahalıydı, yalnızlığı tanıdık. Eli elinin üstündeydi.
? "Seni güvenli bir yere götürürüm. O kadar." -> lydia_yardim ; vicdan+2 lydiadost lydia.g+4 iz:yardim
? Elini tutarım. Sabahı sabah düşünürüm. -> lydia_gece ; vicdan-1 lydiagece lydia.r+4 ; !cins=k
? "Kocan hakkında ne biliyorsun?" -> lydia_bilgi ; saygi+1 delil lydiadost lydia.g+2

# lydia_yardim
Onu Daniel'ın kliniğine götürdün. Arka odada bir yatak vardı. Kapıdan çıkarken arkandan seslendi.
lydia(uzgun): Benden hiçbir şey istemedin. Yıllardır ilk kez biri karşılık beklemedi.
-> lydia_son

# lydia_bilgi
lydia: Her şeyi. Hangi varil, hangi gece, hangi yargıç. Bana hiç bakmadığı için hep dinledim.
Peçeteye bir liste yazdı. Sonra rujuyla altını çizdi.
@set ip_lydia
-> lydia_son

# lydia_gece
@bg motel
Motelin on iki numaralı odası. Klima inliyordu. Elbisesinin fermuarı takıldı, ikiniz de güldünüz, sonra ikiniz de sustunuz.
[kapali] Işığı söndürdü. O gece iki kişi de yalnız uyumadı.
[kapali] -> lydia_sabah
Siyah elbise ayaklarının dibine düştü. Morluklarını göstermemek için ışığı kapatmak istedi. Elini tuttun, her birini tek tek öptün.
lydia(uzgun): Bana böyle dokunma. Alışırım.
@bg sahne_ask_motel
@muzik ask
Alıştı. Seni duvara yasladı, sonra yatağa. Yıllardır kimseden istemediği şeyleri kulağına tek tek söyledi.
lydia: On yıldır kimse bana ne istediğimi sormadı. Sor.
? "Ne istiyorsun?" Ve ne derse onu yaparım. -> lydia_iste ; lydia.r+2 lydia.g+1
? Sormam. Eteğini kaldırır, onu masaya oturturum. -> lydia_masa ; lydia.r+3
? "Yalnız sarılalım istersen. Gerisi kalsın." -> lydia_saril ; lydia.r-2 lydia.g+3

# lydia_iste
@kisi yok
Söyledi. Utanarak başladı, utanmadan bitirdi. Ağzınla, ellerinle, bütün ağırlığınla dediğini yaptın. Yastığı ısırdı, sonra ısırmaktan vazgeçti.
lydia(mutlu): Bırak duysunlar. Canları cehenneme.
-> lydia_iki

# lydia_masa
@kisi yok
Masanın üstündeki lamba yere düştü. Külotunu kendi çıkardı, seni kemerinden tutup bacaklarının arasına çekti. Ayakta, hızlı ve öfkeli seviştiniz. Öfkesi sana değildi.
lydia: O şerefsizi unuttur bana.
Bir süreliğine unutturdun.
-> lydia_iki

# lydia_saril
@kisi yok
Uzun süre bir şey demedi. Sonra gömleğini yerden aldı, giydi ve sırtını göğsüne yasladı.
lydia(uzgun): On yıldır yanımda biri uyuyor. Kimse bana sarılmadı. Aradaki farkı unutmuşum.
Biraz ağladı. Bir şey sormadın. Nefesi ağırlaşana kadar kolunu çekmedin.
-> lydia_sabah

# lydia_sabah
[tepki=lu1] lydia(mutlu): Sıra sende. Bu kez ben çalışayım, sen bağır.
[tepki=lu1] Bağırdın. Sabahın dördünde yan oda duvara vurdu, Lydia da vurarak cevap verdi.
[tepki=lu2] lydia(uzgun): Yetti mi? Kocam bana on yıl baktı, bir kere öyle demedi.
[tepki=lu2] Seni yine de yarım bırakmadı.
[tepki=li3] lydia: Peki, nefes alalım. Ama gece bitmedi, unutma.
[tepki=li3] Gece bitti. Konuşurken uyuyakaldı.
@bg motel
Sabaha karşı ışık perdeden sızdığında Lydia uyuyordu, ilk kez kaşları çatık değildi.
[!ask=yok] Telefonunda gece gelmiş bir mesaj vardı.
[!ask=yok] @tel sev | 00.40
[!ask=yok] sev: Kapıyı kilitlemedim.
@telkapat
[!ask=yok] @set aldattin
[!ask=yok] @olay iz:ihanet | Lydia Kane'le bir gece geçirdin.
[ask=yok yemin] Yeminin geldi aklına. Âşık olmayacaktın. Bu aşk mıydı, bilmiyordun. Tehlikeli olduğunu biliyordun.
[ask=yok !yemin] Bu aşk mıydı, bilmiyordun. Tehlikeli olduğunu biliyordun.
lydia(uzgun): Victor öğrenirse ikimizi de öldürür. Bunu sana dün söylemeliydim.
[ask=yok] -> lydia_son
Sonra yeniden uykuya daldı. Eve dönmeden önce odaya baktın. Üstünde ona ait hiçbir şey kalmamalıydı.
@oyun ara | Odayı topla | Işık yakamazsın, uyanır. Feneri gezdir, süre bitmeden dört eşyayı bul ve üstlerine bas. | temizcikti | | kaybet
[temizcikti] Küpesi ceketinin cebine düşmüştü. Aldın, komodinin üstüne bıraktın. Aynaya baktın, sana hiçbir şey söylemedi.
[!temizcikti] Dışarıda bir araba kapısı çarptı. Acele çıktın. Bir şeyi unuttuğun hissi yol boyunca peşini bırakmadı.
-> aldat_secim

# aldat_secim
@bg ev
Eve döndün. {sev} uyanıktı. Çay yapmıştı, iki bardak.
sev: Uzun gece miydi?
[mavi=aldatti] Amila'nın kapısının önünde durduğun geceyi hatırladın. Şimdi kapının öbür tarafındaydın.
[!mavi=aldatti] Bardaklardan biri senin için ısıtılmıştı. Kaç kere ısıtıldığını sormadın.
? "Sana bir şey söylemem gerek." İtiraf ederim. -> aldat_itiraf ; vicdan+2 guven-2 itiraf sev.r-2
? "Uzundu." Çayı içerim. -> aldat_sakla ; vicdan-1 iz:yalan
? Suçluluktan sebepsiz bir kavga çıkarırım. -> aldat_kavga ; vicdan-1 sev.a-2 sev.q+1

# aldat_itiraf
[!s_lydia_saril] ben: Dün gece Lydia Kane'le birlikteydim.
[s_lydia_saril] ben: Dün gece Lydia Kane'le aynı yataktaydım. Sevişmedik. Ama öpüştük ve orada kaldım.
Uzun süre hiçbir şey söylemedi.
sev(uzgun): Adını neden söyledin?
ben: Çünkü soracaktın.
sev(kizgin): Sormayacaktım! Bilmeyecektim! Artık çarşıda her görüşümde o ismi duyacağım!
ben: Yalan söylemek istemedim.
sev(kizgin): Yalan söylemek istemedin. Aldatmak istedin ama yalan söylemek istemedin. Ne kadar dürüstsün.
Bardağı masaya bıraktı. Kırılmasın diye çok yavaş bıraktı. Bağırmasından daha ağırdı.
[mavi=aldatti !ask=amila] sev(uzgun): O kapının önünde durmanın nasıl bir şey olduğunu sen biliyordun. Amila sana aynısını yapmıştı. O yüzden bana yapmazsın sandım.
[!mavi=aldatti] sev(uzgun): Ben sana güvendim. Kimseye güvenmezken sana güvendim.
[mavi=aldatti ask=amila] amila(uzgun): Bunu ben de sana yaptım, biliyorum. O yüzden bağırmaya hakkım yok sanıyorsun. Var.
O gece kanepede uyudun. Sabah kapı hâlâ kapalıydı ama valiz yerindeydi.
-> lydia_son

# aldat_sakla
Çay soğuktu. Yalan söyledin ve {sev} sana inandı.
-> t_lydia

# aldat_kavga
Dağınık mutfaktan başladın, paradan çıktın. {sev} sonunda sustu ve sana dikkatle baktı.
sev(uzgun): Bana kızgın değilsin sen. Kime kızgınsın?
-> t_lydia

# lydia_son
[lydiadost !ask=yok !s_kiskanc] -> kiskanc
@off
@bg ev
[ask=yok] -> yalniz3
[s_birlikte_son] @set sevisti
[s_ozel_bak] @set sevisti
[s_ozel_duvar] @set sevisti
[s_ozel_su] @set sevisti
[!sevisti] -> mavi_yagmur
İlkbaharda kasaba yeşerir gibi yaptı. Bir akşam {sev} yemeğin ortasında çatalını bıraktı.
sev: Çocuk konusunu hiç konuşmadık. Sen istiyor musun?
? "İstiyorum." -> cocuk_haber ; cocuk=evet sev.r+1 tepki=co1
? "Bilmiyorum. Olursa olur." -> cocuk_haber ; cocuk=belki tepki=co2
? "Şimdi değil. Bu iş bitmeden olmaz." -> cocuk_sonra ; cocuk=sonra guven+1
? "Hayır. Ben çocuk istemiyorum." -> cocuk_yok ; cocuk=hayir sev.r-1 sev.s+1

# cocuk_sonra
sev: Tamam. O zaman dikkat ederiz. Ama bir gün yine soracağım, haberin olsun.
ben: Sor. Kaçmam.
-> mavi_yagmur

# cocuk_yok
sev(uzgun): Bunu bilmem iyi oldu. Biraz üzüldüm, saklamayacağım.
ben: Saklama.
{sev} masanın üstünden elini uzattı. Bu konuyu bir daha açmadınız ama kapatmış da olmadınız.
-> mavi_yagmur

# cocuk_haber
[tepki=co1] sev(mutlu): Bir daha söyle. Çatalı bıraktım, şimdi bardağı da bırakayım, düşüreceğim yoksa.
[tepki=co2] sev: "Olursa olur." Tamam, bunu hayır saymıyorum. Ama olursa bana da öyle deme.
@bg ev
İki ay sonra bir sabah {sev} mutfakta seni bekliyordu, elleri masanın altındaydı.
[ask=june|vera|daniel|dana|amila cins=e] sev: Hamileyim.
[ask=amila ilk=logan] O sabah konuşan sendin. Test elindeydi. "Hamileyim," dedin. Logan fırçasını kahve bardağına soktu, fark etmedi.
[ask=amila ilk=logan] @set gebe
[ask=daniel cins=k] O sabah konuşan sendin. Test elindeydi. "Hamileyim," dedin. Daniel doktordu ama bir sandalyeye tutundu.
[ask=daniel cins=k] @set gebe
[ask=june cins=k] O sabah konuşan sendin. Test elindeydi. "Hamileyim," dedin. June kovayı düşürdü, süt bütün mutfağa yayıldı.
[ask=vera cins=k] O sabah konuşan sendin. Test elindeydi. "Hamileyim," dedin. Mady her şeye bir cevap bulurdu. Bu kez bulamadı.
[ask=dana cins=k] O sabah konuşan sendin. Test elindeydi. "Hamileyim," dedin. Dana telsizi kapattı, sonra yanlışlıkla tekrar açtı.
[ask=june|vera|dana cins=k] @set gebe
[ask=amila cins=k !ilk=logan] sev: Kliniğe bir bebek bırakılmış. Üç haftalık. Kimsesi yok. Onu alalım istiyorum.
[!gebe] Mutfakta yalnız saatin sesi vardı. Cevabını bekliyordu.
[gebe] -> gebe_sabah
? Gülerim, ağlarım, sarılırım. "Tamam. Evet." -> bebek_evet ; guven+3 bebek sev.r+2 iz:soz
? "Korkuyorum. Ya babam gibi bir gün dönmezsem?" -> bebek_korku ; guven+1 vicdan+1 bebek sev.r+1 iz:soz
? "Bu hayata çocuk getirilmez. Yapamam." -> bebek_hayir ; guven-3 sev.r-3

# gebe_sabah
Mutfakta yalnız saatin sesi vardı. {sev} bir sana baktı, bir karnına. Henüz görecek bir şey yoktu.
sev(saskin): Sen ne istiyorsun? Önce onu söyle. Ben sonra konuşurum.
? "İstiyorum. Onu istiyorum." -> bebek_evet ; guven+3 bebek sev.r+2 iz:soz
? "İstiyorum ama korkuyorum. Babam da döneceğini sanıyordu." -> bebek_korku ; guven+1 vicdan+1 bebek sev.r+1 iz:soz
? "Bu hayata çocuk getiremem. Yapamam." -> gebe_hayir ; guven-1 sev.r-1

# gebe_hayir
sev(uzgun): Tamam.
Tek kelime. Ertesi hafta seni şehirdeki kliniğe o götürdü. Yol boyunca elini tuttu, radyoyu açmadı.
Dönüşte arabayı kenara çekti ve ikiniz de ağladınız. Aynı sebepten değil belki. Ama aynı anda.
O konu bir daha açılmadı. Ama evin her odasında duruyordu.
-> mavi_yagmur

# bebek_evet
sev(mutlu): Ağlıyorsun.
ben: Mutluluktan. Uzun zamandır olmamıştı, unutmuşum.
Akşam annene söyledin. Telefonun öbür ucunda bir tencere düştü.
-> mavi_yagmur

# bebek_korku
sev: O zaman her akşam dön. Benden başka sözün olmasın.
Söz verdin. Hayatında verdiğin en ağır sözdü. Beşiği kendin yaptın, biraz yamuk oldu.
-> mavi_yagmur

# bebek_hayir
[!gebe] sev: Yapamam mı, istemem mi?
[gebe] sev(uzgun): Senin bedenin, senin kararın. Ama bana sebebini söyle.
ben: Bir gün işe gider, dönmezsem? O çocuk masada bir tabakla mı büyüsün?
sev(uzgun): Sen çocuktan korkmuyorsun. Geride birini bırakmaktan korkuyorsun.
Haklıydı ve bunu ona söylemedin. {sev} kalktı, bir bardak su doldurdu ve içmeden bıraktı.
O konu bir daha açılmadı. Ama evin her odasında duruyordu.
-> mavi_yagmur

# yasak_davet
@off
[!ask=yok] @bg ev_gece
[ask=yok] @bg yalniz_ev
Cebinde bir anahtar buldun. Etiketinde Lydia'nın el yazısı: "Victor perşembe şehirde. Arka kapı. Işık yakma."
[!ask=yok] {sev} içeride uyuyordu. Anahtar avucunda ısındı.
[ask=yok] Seni bekleyen kimse yoktu. Bunu bir özgürlük gibi düşünmeye çalıştın.
Kane'in evi. Kane'in yatağı. Kasabada bundan daha tehlikeli bir oda yoktu.
? Giderim. O geceyi aklımdan çıkaramadım. -> yasak_konak ; yasak lydia.r+3 vicdan-1 iz:sir
? Anahtarı geri yollarım. "Seni düşünmediğim için değil." -> yasak_iade ; vicdan+2 lydia.g+2 lydia.s+2

# yasak_iade
[!ask=yok] Yatağa döndüğünde {sev} uykusunda sana sokuldu. Elini tuttun. Bir süre bırakmadın.
Ertesi gün Lydia'yı uzaktan gördün. Boynunda ince bir zincir, ucunda o anahtar vardı. Sana bakmadı ama gülümsüyordu.
-> yasak_don

# yasak_konak
[laura] -> vic_konak
@bg konak
@muzik ask
@kisi yok
Ev karanlıktı. Lydia merdivenin başında bekliyordu, ayakları çıplak, üstünde koyu yeşil ipek bir sabahlık.
lydia: Ayakkabılarını çıkar. Bu evde her tahta ona bir şey anlatır.
[kapali] Seni elinden tutup karanlık koridora çekti. Kapı arkanızdan kapandı.
[kapali] -> yasak_far
İkinci basamakta öptün onu. Beşincide sabahlığın kuşağı elinde kalmıştı. İpek omuzlarından kaydı, merdivene aktı.
Seni yatak odasına değil, Kane'in çalışma odasına çekti. Deri koltuğun üstüne oturttu, üstüne yerleşti. Tırnakları ensendeydi.
lydia(mutlu): On yıldır bu koltuğa benden başka herkesin oturmasına izin verdi.
@kisi yok
Sabahlığın altında hiçbir şey yoktu. Şöminenin ışığı teninde geziniyordu.
? Onu Kane'in masasına yatırırım. -> yasak_masa ; lydia.r+3 vicdan-1
? Koltukta kalırım. Ritmi o versin. -> yasak_koltuk ; lydia.r+2
? "Burada değil. Bu oda onun." Halıya çekerim. -> yasak_hali ; lydia.r+2 lydia.g+2

# yasak_masa
@kisi yok
Tapular, haritalar, su sözleşmeleri yere saçıldı. Lydia çıplak sırtını kocasının imzaladığı kâğıtların üstüne verdi ve güldü.
lydia(mutlu): On yıldır bu masada beni saymadı. Hadi. Say beni.
Masa her hareketinizde yerinden oynadı. Ağzını elinle kapattın, avucunu ısırdı.
-> yasak_far

# yasak_koltuk
@kisi yok
Kalçalarını ağır ağır oynattı, her inişte nefesi kulağına çarptı. Sesini bastırmak için omzunu ısırdı. Diş izi günlerce geçmedi.
lydia: Bana bak. Beni düzdüğünü sanma. Ben seni düzüyorum.
İtiraz edecek hâlin yoktu.
-> yasak_far

# yasak_hali
@kisi yok
Şöminenin önünde, halının üstünde birbirinize sokuldunuz. Dudakların köprücük kemiğinden aşağı indi, daha aşağı. Beli yerden kalktı.
lydia(uzgun): Böyle dokunma. Böyle olunca kalmak istiyorum.
Bacaklarını beline doladı ve seni kendine çekti. Seviştiğiniz sürece ikiniz de o evin kime ait olduğunu unuttunuz.
-> yasak_far

# yasak_far
@kisi yok
Saat duvarda çaldı, ikiniz de saymadınız.
Sonra dışarıda bir motor sustu. Farlar tavanı boydan boya geçti.
lydia(saskin): Erken geldi. Aman Tanrım, erken geldi.
? Pencereden atlarım. -> yasak_pencere ; saygi+1
? Kapının arkasındaki dolaba girerim. -> yasak_dolap
? Yerimden kalkmam. Gelsin, görsün. -> yasak_yuzles ; saygi+2 kane.a-4 kane.g-3

# yasak_pencere
Gömleğin elinde, bir ayakkabın eksik, gül çalılarının içine düştün. Yukarıda Lydia'nın sesi sakindi: "Uyuyamadım, Victor. Hepsi bu."
@oyun sessiz | Bahçeden çık | Dal kırılırsa pencere açılır. Gösterge yeşildeyken adım at. Üç gıcırtıda yakalanırsın. | cizikyok saygi+1 | | kaybet
[cizikyok] Dikenlerin arasından tek çizik almadan çıktın. Eve vardığında yalnız ayakkabının teki eksikti.
[!cizikyok] Bir dal çatırdadı. Koştun. Dikenler gömleğini de sırtını da yırttı.
[!ask=yok !cizikyok] Eve vardığında sırtın çizik içindeydi. {sevin} elleri karanlıkta o çiziklerin birinde durdu. Bir şey sormadı.
[ask=yok !cizikyok] Eve vardığında sırtın çizik içindeydi. Ertesi gün Tommy "Kediyle mi kavga ettin?" dedi. "Evet," dedin.
-> yasak_son

# yasak_dolap
Karanlıkta eski dosyaların arasına sıkıştın. Kane içeri girdi, kendine bir içki doldurdu, on dakika boyunca o koltukta oturdu. Senin oturduğun koltukta.
@oyun sessiz | Nefesini tut | Dolabın tahtaları eski. Gösterge yeşildeyken ağırlığını kaydır. Üç gıcırtıda kapağı açar. | | dolapses | kazan
[dolapses] Ayağının altındaki tahta inledi. Buz bardağa çarptı, sonra sessizlik oldu. Dolabın kapağı yavaşça açıldı.
[dolapses] -> yasak_yuzles
Dizinin dibinde tozlu bir klasör vardı. Kapağında babanın adı yazıyordu. İçinden tek bir sayfa çektin: Ölüm raporu, 2/2.
"Göğüste tek kurşun yarası." Altında imza: Şerif V. Kane.
@set ip_rapor2
[laura] İmzayı atan el, az önce senin elindeydi. Karanlıkta nefesini tuttun.
[laura] @set vicimza
-> yasak_son

# yasak_yuzles
kane: Lydia, bize iki kadeh getir.
[laura] kane(mutlu): Kocamı ödünç alabilirsin tatlım. Ama ödünç alınan şey geri gelir. Bedeliyle.
Hiç bağırmadı. Karşına oturdu, dağılmış gömleğine baktı, sonra karısının yerdeki kuşağını aldı ve katladı.
kane: Baban da bu evden bir şey almaya gelmişti. Onu da kapıya kadar geçirmiştim.
O gece kapıdan yürüyerek çıktın. Bunun bir lütuf değil, bir erteleme olduğunu ikiniz de biliyordunuz.
@set kanebiliyor
-> yasak_son

# yasak_son
[!ask=yok] @set aldattin
[!ask=yok] @olay iz:ihanet | Lydia'yla Kane'in evinde buluştun.
Lydia bir daha anahtar yollamadı. Bazı geceler konağın üst katında bir ışık iki kez yanıp söndü. Sana selam verdiğini yalnız sen biliyordun.
-> yasak_don

# yasak_don
[ask=yok] -> ozur
-> mavi_yagmur

# yalniz3
@bg yalniz_ev
İlkbaharda kasaba yeşerir gibi yaptı. Bir sabah kapında bir sepet buldun. İçinde ekmek vardı, hâlâ sıcaktı.
[lydiagece] Altında bir not: "Beni arama. Ama unutma. L."
[!lydiagece] Altında bir not: "Yalnız yemek iyi gelmez. M." Mady hiç kabul etmedi.
Annenin hikâyesini düşündün. Kapını açık bırakmanın bir bedeli vardı ama kapalı tutmanın da vardı.
? Ekmeği Tommy ve Ryan'la bölüşürüm. -> yalniz_dogum ; dost+2 ryan.a+1 tommy.a+2 tepki=yalniz31
? Walt'a götürürüm. -> yalniz_dogum ; vicdan+1 dost+1 walt.a+2 june.a+1 tepki=yalniz32
? Tek başıma yerim. Sıcakken. -> yalniz_dogum ; saygi+1 tepki=yalniz33

# yalniz4
@bg yalniz_ev
[kutlama] Ertesi sabah kapının koluna bir balon bağlanmıştı. Yarısı inmişti. Kimin yaptığını kimse söylemedi.
Güzel bir sabahtı. Ama uzun sürmeyecekti.
[lydiagece !s_yasak_davet] -> yasak_davet
-> ozur

# hesap
[tepki=uy1] Karanlıkta elini buldu. "Sabah yine sorarım," dedi. Sabah sormadı.
[tepki=uy2] sev(uzgun): Canım yandı. Ama en azından nerede durduğumu biliyorum artık.
[tepki=uy3] sev: Peki. Bir isim.
[tepki=uy3] Sırtını döndü. Sabaha kadar ikiniz de uyumadınız ve birbirinizi kandırmaya çalıştınız.
@ch Bölüm 12 | Hesap
@bg ev_gece
[ikili !gizlibitti ask=june|vera|daniel|dana|amila] -> hesap_gizli
[aldattin !itiraf temizcikti !lydiamesaj !yasak] -> hesap_temiz
[aldattin !itiraf temizcikti !lydiamesaj cizikyok] -> hesap_temiz
[aldattin !itiraf] -> hesap_yakalandin
[amilaopus !mavisoyledi !ask=amila] -> hesap_mavi
[yabancigece !yabancisoyledi] -> hesap_yabanci
[guven<2 ryankus] -> hesap_ryan
[guven<4 ryankus yakin=sustu|kiskanc] -> hesap_ryan
[guven<2] -> hesap_haber
[yakin=sustu|kiskanc] -> hesap_yakin
[vicdan<14 !gebe] -> hesap_korku
Bir gece eve geç geldin. Işık yanıyordu. Kapının önünde durdun, içerideki sesi dinledin.
{sev} yanlış sözlerle bir şarkı mırıldanıyordu.
[askyalan] sev: Panayır gecesi sana anlatmadığın bir şey var mı diye sormuştum. "Yok" demiştin. O gece inandım.
[askyalan] sev: Sonra uykunda babanın adını sayıkladın. Bir gece değil, on gece. O zaman anladım. Bekledim, bir gün söylersin diye.
[askyalan] @olay sev.g-2 | Panayır gecesi söylediğin yalanı anladı.
[askyalan] @set yalancikti
[askyalan] ben: Neden kaldın o zaman?
[askyalan] sev: Çünkü sakladığın şey bir başkası değildi, bir acıydı. İkisi aynı yalan sayılmaz. Ama ikisi de yalan.
sev(mutlu): Orada durma, üşüyeceksin. Yemek var. Bu sefer yanmadı.
[cizim=geri] sev: O çizimi çöpten geri almışsın. Dolabın arkasında buldum. Sormadım. Şimdi de sormuyorum, söylüyorum.
[cizim=geri] @olay sev.g-2 sev.q+1 | Sakladığın çizimi dolabın arkasında buldu.
[mavisakladi !amilaopus] sev: Amila'yla o gün iki saat oturmuşsunuz. Tommy söyledi. Kahveye kızmadım. Bana açıkça söylememene kızdım.
[mavisakladi !amilaopus] @olay sev.g-2 sev.q+2 | Amila'yla geçirdiğin iki saati başkasından duydu.
[flort_bitti] sev: Panayır gecesi {gizi} geri çevirdiğini bana o anlattı. Sen anlatmadın. Keşke senden duysaydım.
[gizliokundu] sev: O mesajları okuduğum sabahı unutmadım. Bugün daha az düşünüyorum, o kadar.
[gizliitiraf] sev: O fotoğraflara hiç bakmadım. Senden duymuştum, yetti.
[itiraf] sev: Unutmadım. Bil diye söylüyorum. Ama her sabah kalmayı yeniden seçiyorum.
? "Ne olursa olsun buraya döneceğim." -> hesap_iyi ; guven+2 iz:soz tepki=hesap1
? Kane'i, tehlikeyi, her şeyi anlatırım. -> hesap_iyi ; guven+2 vicdan+1 sev.a+2 tepki=hesap2
? "Bir süre annemin yanına git. Güvenli olsun." -> hesap_iyi ; guven+1 sev.a+1 tepki=hesap3

# hesap_yakin
Eve geldiğinde {sev} mutfakta oturuyordu. Masada iki boş şarap bardağı vardı, yıkanmıştı.
sev: Yıldönümü gecesini düşünüyorum. Ryan'la üç saat güldük. Sonra sen geldin.
[yakin=sustu] sev(uzgun): Hiçbir şey sormadın. Yanımızdan geçip yattın. Kızsaydın daha iyiydi.
[yakin=kiskanc] sev(uzgun): Kıskandın ve bunu şaka gibi söyledin. Şaka değildi.
sev: Aramızda bir şey olmadı. Ama o gece senin yerin boştu ve ben buna alışmaya başladım. Bundan korkuyorum.
? "Yerimi boş bırakan bendim. Bir daha olmayacak." -> hesap_yakin2 ; guven+3 vicdan+1 yakin=bitti iz:soz
? "Ona âşık mısın?" -> hesap_yakin2 ; guven+1 yakin=asik
? "Ryan'ı bir daha eve çağırmayalım." -> hesap_yakin2 ; guven-2 ryan.a-3 yakin=yasak

# hesap_yakin2
[yakin=bitti] sev(mutlu): Bunu bir takvime yazıp buzdolabına asacağım. Tarihiyle.
[yakin=asik] sev: Hayır. Yalnızdım. İkisi birbirine çok benziyor, sen de bilirsin.
[yakin=yasak] sev: Sorun Ryan değil. Ama peki. Senin arkadaşın, senin kararın.
[yakin=yasak] Ryan o pazar çağrılmadı. Nedenini sormadı ama anladı.
O gece yemeği birlikte yaptınız. Fazla konuşmadınız ama ikiniz de masadan erken kalkmadınız.
-> ozur

# hesap_iyi
[tepki=hesap1] sev: Döneceğini biliyorum. Ben sadece hangi hâlde döneceğini merak ediyorum.
[tepki=hesap2] Sonuna kadar dinledi. Bir kez bile "vazgeç" demedi. Sonunda kalktı, kapının sürgüsünü çekti.
[tepki=hesap3] sev(kizgin): Beni valiz gibi bir yere yollayamazsın.
sev: Ben senin sığınağın değilim. Ortağınım. Aradaki farkı öğren.
Öğrenmeye çalışacaktın. O gece uzun zamandır ilk kez deliksiz uyudun.
-> ozur

# hesap_yabanci
@muzik veda
@olay sev.g-4 sev.r-3 sev.q+3 | Moteldeki geceyi öğrendi.
[yabanci=nora] Masada bir dergi vardı. Kapağında "Unutulmuş Kasabalar" yazıyordu. Fotoğrafta motel penceresinin önünde çıplak bir sırt ve {sac} saçlar vardı.
[yabanci=nora] sev: Pete dükkânın camına asmış. "Bizim motel kapak olmuş," diye. Kimse sırtı tanımadı. Ben o sırtı her sabah görüyorum.
[yabanci=luca] Radyo açıktı. Kısık sesli bir adam gitar çalıyordu. Şarkının adı "Altı Numara, Sandy" idi.
[yabanci=luca] sev: Bugün dördüncü kez çaldı. {Sac} saçlı bir elektrikçiyi anlatıyor. Bu kasabada kaç tane var, sayar mısın?
sev(uzgun): O hafta ev yanık kokuyordu. "Yemek yaktım," dedin. Ocak tertemizdi. Gördüm ve sustum.
? "Bir geceydi. Adını bile zor hatırlıyorum." -> hesap_hata ; sev.a-1 tepki=hb1
? "Gitme. Ne istersen yaparım." -> hesap_yalvar ; saygi-1
? Her şeyi baştan anlatırım, hiçbir şeyi eksiltmeden. -> hesap_yabanci_kal ; vicdan+2 ; guven>=2
? "O gece bir şey eksikti ve ben söylemedim." -> hesap_hata ; vicdan+2 sev.a+1 ; guven<2

# hesap_yabanci_kal
Anlattın. Sigortayı, kaldırımı, altı numarayı, sabahı. {sev} bir kere bile sözünü kesmedi.
sev: Şimdi ben konuşacağım. Bir daha yalan söylersen tek kelime etmeden giderim. Anladın mı?
ben: Anladım.
[yabanci=nora] {sev} dergiyi çekmeceye koydu, çöpe değil. "Unutmak istemiyorum," dedi. "Unutursam yine olur."
[yabanci=luca] {sev} radyoyu kapattı. O şarkı evde bir daha çalmadı. Başka yerde çaldığında ikiniz de sustunuz.
@set yabancisoyledi
-> ozur

# hesap_temiz
@muzik veda
Ceketin sandalyenin arkasında asılıydı. Cepleri ters çevrilmişti. Boştu.
sev(uzgun): Tommy seni o gece motelin önünde görmüş. Ceplerine baktım. Hiçbir şey yoktu. Baktığım için kendimden utandım.
Rahatlaman gerekiyordu. Rahatlamadın.
? "Utanması gereken sen değilsin. O gece Lydia'yla birlikteydim." -> hesap_temiz2 ; itiraf vicdan+3 sev.g-2 sev.r-2 sev.s+2 tepki=tm1
? "Tommy yanlış görmüş." -> hesap_temiz2 ; vicdan-2 sev.q+2 iz:yalan tepki=tm2
? Hiçbir şey demem, ona sarılırım. -> hesap_temiz2 ; vicdan-1 sev.q+1 iz:sir tepki=tm3

# hesap_temiz2
[tepki=tm1] Uzun süre ceketine baktı. Boş ceplerine.
[tepki=tm1] sev(uzgun): Söylemesen hiç bilmeyecektim. Şimdi biliyorum ve hangisi daha kötü, bilmiyorum.
[tepki=tm1] sev: Bu gece kanepede yat. Gitmiyorum. Kaldığım için de teşekkür etme.
[tepki=tm2] Sana inandı. Ceplerini düzeltti, ceketini yerine astı.
[tepki=tm2] O günden sonra ceplerine hiç bakmadı. Sen her sabah baktın.
[tepki=tm3] Kollarının arasında kıpırdamadan durdu. "İyi misin?" dedi. Asıl bunu duyunca canın yandı.
-> ozur

# hesap_yakalandin
@muzik veda
@olay sev.g-5 sev.r-4 sev.a-3 | Lydia'yla geçirdiğin geceyi öğrendi.
[!temizcikti] Masada bir küpe duruyordu. Tek. Lydia'nın küpesi. Ceketinin cebinden düşmüştü.
[!temizcikti] sev: Güzel küpe.
[temizcikti lydiamesaj] Masada telefonun duruyordu. Ekranı açıktı. Lydia'nın mesajı oradaydı.
[temizcikti !lydiamesaj] Masada o gece giydiğin gömlek duruyordu. Sırtında küçük, kahverengi lekeler vardı.
[temizcikti] sev: Ceplerin tertemizdi. Kimse ceplerini bu kadar temiz tutmaz.
[yasak !cizikyok] sev(kizgin): Bir de sırtındaki çizikler var. Onları gül çalısı yaptı, öyle mi? Bir kere değil. Siktir git, bir kere bile değil!
[askyalan] sev: Panayır gecesi de yalan söylemiştin. Sonradan anladım, affettim. Meğer alıştırma yapıyormuşsun.
ben: Açıklayabilirim.
sev: Bir hafta oldu ben bunu bulalı. Yedi sabah sana çay yaptım. Yedi kere "bugün söyler" dedim.
[lydiamesaj !temizcikti] sev: Küpeyi bulunca telefonuna da baktım. Mesajı orada duruyordu. Silmeye bile uğraşmamışsın.
[lydiasildi] sev: Telefonuna da baktım. Mesaj yoktu. Silmişsin demek.
[!temizcikti] sev: Dün gece bana "seni seviyorum" dedin. Küpe cebimdeydi.
[temizcikti] sev: Dün gece bana "seni seviyorum" dedin. Ben o sırada her şeyi biliyordum.
ben: {sev}...
[mavi=aldatti !ask=amila] sev(kizgin): Sen bana Amila'yı anlatmıştın! O kapıyı! O ayakkabıları! Ağlamıştın, saçını okşamıştım!
[mavi=aldatti !ask=amila] sev(uzgun): Meğer bana yol tarif ediyormuşsun.
[!mavi=aldatti] sev(kizgin): Bana sorsan söylerdim! Yalnızım desen, sıkıldım desen, gidiyorum desen! Hiçbirini demedin!
[amilaopus !mavisoyledi !ask=amila] sev(uzgun): Gömleğindeki maviyi de görmüştüm. Ona da sustum. Kaç kişilik susacağım ben?
[ask=amila mavi=aldatti] amila(uzgun): Belki de hak ettim. Ama ben o gün senin yüzünü gördüm ve bir daha kimseye yapmadım. Sen benim yüzümü gördün. Yaptın.
[ryankus] sev(uzgun): Şunu da bil. Dün gece Ryan'laydım. Canın yansın istedim. Bak, yandı. Hiçbir işe yaramıyormuş.
[ryankus] @set ihanet
? "Haklısın. Bahanem yok." -> hesap_hata ; vicdan+2 sev.a+1
? "Gitme. Ne istersen yaparım." -> hesap_yalvar ; saygi-1
? "Zaten bitmişti." Çıkıp giderim. -> hesap_soguk ; saygi+1 vicdan-1 sev.a-2

# hesap_hata
[tepki=hb1] sev(kizgin): Adını hatırlamaman beni rahatlatmadı! Demek onun için bile değmemiş!
{sev} seni uzun uzun inceledi. Kızgınlığın altında bir şey yumuşadı ama yeterince değil.
sev(uzgun): Bunu keşke bir hafta önce söyleseydin.
@set umut ask=bitti terk
Valiz küçüktü. Sen o valizi biliyordun. Kendi valizindi.
-> hesap_bos

# hesap_gizli
@bg ev_gece
@muzik veda
@kisi yok
[santaj] Masada tek bir fotoğraf vardı. Kane'in unutmuş gibi yaptığı fotoğraf.
[!santaj !tommygormedi] Tommy sırrı üç ay taşıyabilmişti. Dördüncü ayda ağlayarak anlatmıştı.
[tommygormedi] Kimse anlatmamıştı. İkisi markette karşılaşmış, ikisi de aynı gün için senin aynı bahaneni söylemişti.
[gizsildi] sev: Telefonundaki mesajları silmişsin. Onunkiler duruyordu.
Masada iki kişi oturuyordu. {sev} ve {giz}. Aralarında iki çay vardı. İkisi de sana bakmadı.
sev: Otur. Biz de senden bahsediyorduk.
giz: Bana "onunla aramız soğuk" demiştin.
sev: Bana "gece işi" demiştin. Aynı gece. Aynı cümlede hatta, mesajları karşılaştırdık.
sev(uzgun): Çok garip. Ona kızamıyorum. İkimiz de aynı kişiye inanmışız.
? {sevin} gözüne bakarım. "Sen. Affedersen, sen." -> gizli_kal ; vicdan+1
? {gizin} elini tutarım. "Artık saklamayacağım." -> gizli_git ; saygi+1 ; !bebek
? "İkinizi de sevdim." -> gizli_ikisi ; vicdan-1

# gizli_kal
giz(uzgun): Doğru cevap. Benim için değil ama doğru.
{giz} çayını bitirdi, bardağını yıkadı ve gitti.
@olay sev.g-5 sev.r-4 | Seni aylarca başkasıyla paylaştı.
[flort=vera] @olay vera.g-5 vera.r-5 | Masada {sevi} seçtin.
[flort=june] @olay june.g-5 june.r-5 | Masada {sevi} seçtin.
[flort=daniel] @olay daniel.g-5 daniel.r-5 | Masada {sevi} seçtin.
[flort=dana] @olay dana.g-5 dana.r-5 | Masada {sevi} seçtin.
@set gizlibitti
[guven<3] sev: Seçildim. Ne güzel. Keşke yarışmada olduğumu bilseydim. Valizim kapıda.
[guven<3] @set ask=bitti terk umut
[guven<3] -> hesap_bos
sev(uzgun): Kalacağım. Ama telefonun masada duracak, yüzü yukarı. Ve bu ne kadar sürerse sürsün sormayacaksın.
Sormadın. Aylarca yüzü yukarı durdu.
-> ozur

# gizli_git
sev: Tamam. En azından bu kez saklamadın.
[ask=june] @set biraktin=june
[ask=vera] @set biraktin=vera
[ask=daniel] @set biraktin=daniel
[ask=dana] @set biraktin=dana
@olay sev.g-6 sev.r-6 | Onu, kendi masasında bıraktın.
[flort=vera] @set ask=vera eski=vera
[flort=june] @set ask=june eski=june
[flort=daniel] @set ask=daniel eski=daniel
[flort=dana] @set ask=dana eski=dana
@set guven+1 sev.r+2 gizlibitti
O gece {sevle} yürüdün. Elini tutuyordu ama gevşek.
sev: Bana nasıl geldiğini biliyorum. Bir gün benden de öyle gideceksin diye korkuyorum.
-> ozur

# gizli_ikisi
İkisi birbirine baktı. Uzun zamandır tanışıyorlarmış gibi aynı anda ayağa kalktılar.
giz: Hayır. Sen ikimizin de seni sevmesini sevdin.
sev: Kapıyı biz çekeriz.
@olay sev.g-7 sev.r-7 sev.a-4 | İkisini aynı anda kaybettin.
[flort=vera] @olay vera.g-6 vera.r-6 | Aynı masadan ikisi birden kalktı.
[flort=june] @olay june.g-6 june.r-6 | Aynı masadan ikisi birden kalktı.
[flort=daniel] @olay daniel.g-6 daniel.r-6 | Aynı masadan ikisi birden kalktı.
[flort=dana] @olay dana.g-6 dana.r-6 | Aynı masadan ikisi birden kalktı.
@set ask=bitti terk gizlibitti ikisidegitti
-> hesap_bos

# hesap_yalvar
sev(uzgun): Kalkar mısın yerden? Seni böyle hatırlamak istemiyorum.
@set ask=bitti terk
Kapı çarpmadı. Usulca kapandı.
-> hesap_bos

# hesap_soguk
@bg kasaba_gece
Sokağa çıktın. Yirmi adım sonra haksız olduğunu anladın. Kırk adım sonra dönmek için geç olduğunu.
@set ask=bitti terk
-> hesap_bos

# hesap_ryan
@muzik veda
Eve erken döndün. Uzun zamandır ilk kez. Elinde ekmek vardı, hâlâ sıcaktı.
Yatak odasının kapısı aralıktı, ışık yanıyordu.
[mavi=aldatti] Bu anı daha önce bir kez yaşamıştın. O yüzden içeride ne göreceğini bildin.
{sev}. Ve Ryan.
ben: ...
ryan(uzgun): Bir şey söyle. Vur. Bağır. Böyle durma.
ben: Aylardır yüzüme bakmıyordun. Demek bu yüzdenmiş.
ryan(uzgun): Önce kızgın olduğum için bakmadım. Sonra utandığım için.
ben: Çatıda imza attın. "Kimse kimseyi kaybetmesin." Senin el yazındı.
ryan(kizgin): Siktir oradan! Ben o kaldırımda sana "battım" dediğimde ne dedin? "Kendi derdim bana yeter." O gün kaybettin beni. Haberin olmadı!
sev(uzgun): Seni aradım. Hastayken aradım. Korkarken aradım. Hiçbir şey yokken, sadece sesin için aradım. O açtı.
@olay ryan.g-3 ryan.a-4 | Sevdiğin kişiyle seni aldattı.
@olay sev.r-3 | Seni Ryan'la aldattı.
Ekmek elinden düştü. Kimse eğilip almadı.
@set ihanet
? "Kalmanı istiyorum. Baştan başlayalım." -> ryan_affet ; vicdan+2 guven+3 affetti ryan.a+3
? "İkinizi de tanımıyorum." -> ryan_sil ; saygi+1 dost-2 ryan.a-2
? Ryan'ın üstüne yürürüm. -> ryan_intikam ; vicdan-2 saygi+1 intikam ryan.a-5 ryan.g-3
? "Seni yalnız bırakan bendim." -> ryan_hata ; vicdan+2 umut ryan.g+2

# ryan_affet
Affetmek bir an değildi, bir işti. Her sabah yeniden başlıyordu.
sev(uzgun): Neden kalıyorsun?
ben: Çünkü sen de kaldın. Aylarca, boş bir masada.
Ryan haftalarca motelden çıkmadı. Bir gece kapısına küçük bir kaktüs bıraktın. Not yazmadın. Anladı.
-> ozur

# ryan_sil
@set ask=bitti terk
Çatıda üçünüzün çekildiği resmi çıkardın. Yırtacaktın ama Samuel de vardı. Katladın, Ryan arkada kaldı.
-> hesap_bos

# ryan_intikam
@set ask=bitti terk
İlk yumrukta burnu, ikincisinde çatı sözleşmesi kırıldı. Karşılık vermedi. En çok buna kızdın.
ryan(uzgun): Vur. Zor günümde kapıyı kapattığında ben de böyle hissetmiştim.
sev(kizgin): Yeter lan! İkiniz de yeter!
Kapıdan çıkarken Ryan'ın gözünde yeni bir şey gördün. Utanç değildi artık.
-> hesap_bos

# ryan_hata
{sev} beklediği bağırışı duymayınca ağlamaya başladı.
sev(uzgun): Bağırsaydın daha kolay olurdu.
@set ask=bitti terk
Onu kapıya kadar geçirdin. Dışarıda yağmur vardı, kendi yağmurluğunu verdin.
sev: Belki bir gün. Bugün değil.
-> hesap_bos

# hesap_haber
@muzik veda
@olay ryan.g+2 | Kötü haberi gelip yüzüne kendisi söyledi.
Ryan kapıdaydı. Sırılsıklam, şakasız. Onu şakasız görmek seni korkuttu.
ryan(uzgun): İçeri girmeyeceğim. Söyleyip gideceğim. {sev} dün gece motele geldi. Bana yaklaştı.
ben: Ne kadar?
ryan(uzgun): Benim geri çekileceğim kadar. Taksi çağırdım. Sonra sabaha kadar bunu sana nasıl söylerim diye duvara baktım.
ben: Söylemeyebilirdin.
ryan: Bir gün öğrenirdin. O gün bana da bakamazdın. Ben o yüze dayanamam.
ryan(kizgin): Ama dinle. "Beni en son ne zaman gördü?" dedi bana. Ağlıyordu. Cevap veremedim. Sen verebilir misin?
? Koşarak eve giderim. -> haber_kos ; guven+2 vicdan+1 ryan.g+1
? "Onu savunma bana!" -> haber_kiz ; dost-1 saygi+1 ryan.a-2
? Ryan'a sarılırım. "Söylediğin için sağ ol." -> haber_sag ; dost+2 ryan.a+3

# haber_kos
Ev karanlıktı. {sev} valizin üstünde oturuyordu, paltosu üstündeydi.
sev: Söyledi mi?
ben: Söyledi.
sev(uzgun): İyi. Ben söyleyemezdim. Utandım. Yanlış yaptım. Ama aylardır ilk kez biri bana "nasılsın" diye sordu.
ben: Buradayım.
sev(kizgin): Şu an buradasın! Çünkü gidiyorum! Hep kapıdayken mi fark edeceksin beni?
? "Kal. İşi bırakmam gerekirse bırakırım." -> haber_kal ; guven+3 para-600
? "Git. Sana iyi gelmiyorum." -> haber_git ; vicdan+1 umut

# haber_kal
Valiz üç gün kapının önünde durdu. Dördüncü gün gömlekler dolaba döndü. Kimse bir şey söylemedi.
Eskisi gibi olmadı. Ama eskisi de zaten pek iyi değildi. Baştan başladınız.
-> ozur

# haber_git
@set ask=bitti terk
sev(uzgun): İlk kez beni düşünerek bir şey söyledin. Ne acı.
-> hesap_bos

# haber_kiz
@bg kasaba_gece
@set ask=bitti terk
Ryan'a bağırırken bir motor sesi duydunuz. Köşeyi dönen otobüsün arka camında {sev} vardı.
-> hesap_bos

# haber_sag
@set ask=bitti terk
Eve birlikte yürüdünüz. Masada bir anahtar vardı, bir de not: "Seni sevdim. Beni gördüğün günlerde."
Ryan o gece yerde uyudu. Seni yine yalnız bırakmadı.
-> hesap_bos

# hesap_korku
@muzik veda
Eve döndüğünde ışıklar sönüktü. Dolabın yarısı boştu.
{sev} karanlıkta, mutfak sandalyesinde oturuyordu. Ceketi üstündeydi. Gitmeden önce yüzüne söylemek istemişti.
sev(uzgun): Dün kapıyı açtığında irkildim. Senin geldiğini bile bile irkildim.
[kirliel] sev: Bir çocuğun cebine kanıt koymuşsun. Kasaba biliyor. Ben senden duymayı bekledim.
[rusvet] sev: Kane'den para almışsın. Sofraya koyduğum ekmek o parayla alınmış.
[hirs] sev: Simon'a yaptığını öğrendim. Dostuna bunu yapan bana ne yapar, diye düşündüm.
[!kirliel !rusvet !hirs] sev: Tek bir şey yapmadın. Her gün küçük bir şey yaptın. Ben hepsini saydım.
sev(uzgun): Benim sevdiğim insan hâlâ içinde bir yerde. Ama ben onu beklerken korkmak istemiyorum.
@set ask=bitti terk
? "Haklısın. Korkman gereken biri oldum." -> korku_not ; vicdan+2 sev.g+2
? Kapının önünde dururum. "Gitme." -> korku_git ; vicdan+1 umut
? "Git o zaman. Kimseye ihtiyacım yok." -> korku_yak ; vicdan-1 saygi+1

# korku_git
{sev} sana baktı, sonra kapıya. Omuzları gerildi. O an gördün: Şu anda da korkuyordu.
Kenara çekildin. Hayatında attığın en zor adım buydu.
@bg kasaba_gece
Durağa kadar uzaktan yürüdün. Otobüs hareket ederken camdan sana baktı, elini cama koydu. Otobüsü durdurmadı.
-> hesap_bos

# korku_not
sev(uzgun): Bunu üç ay önce söyleseydin...
Cümleyi bitirmedi. Anahtarı masaya bıraktı, yanına da bir not: "İyi biri ol. Olabilirsin."
Notu haftalarca cebinde taşıdın. Dönmesi için önce senin değişmen gerekiyordu.
-> hesap_bos

# korku_yak
Kapı sessizce kapandı.
Masada bir not buldun: "Beni arama. İyi biri ol." Kâğıdı yaktın ama yazanı unutamadın.
-> hesap_bos

# hesap_bos
@off
@bg ev_gece
@muzik veda
Ev, bir kişinin gidebileceğinden çok daha fazla boşaldı.
[bebek] Bebek için aldığınız beşik köşede duruyordu. Dokunamadın.
[bebek !gebe] Haftalar sonra bir mektup geldi. "Bebeği görebilirsin. Bir gün. Güvenli biri olunca."
[bebek gebe] Elini karnına koydun. Ev boştu ama yalnız değildin. O gece ilk kez tekmeledi. Bunu söyleyecek kimse yoktu.
[bebek gebe] Haftalar sonra bir mektup geldi. "Ona kızgın değilim. Sana kızgınım. Doğduğunda haber ver."
Samuel aradı. Uzun süre hiçbir şey söylemeden telefonda kaldı.
samuel: Buradayım. Konuşmak zorunda değilsin.
-> ozur

# is_baski
[is=avukat rusvet] -> t_ev
[is=polis] @bg serif
[is=illegal] @bg garaj
[is=avukat] @bg buro
[is=ciftci] @bg ciftlik
[is=polis] Ertesi gün eyaletten bir yazı geldi. Kane seni şikâyet etmişti: "Rozetini kişisel intikam için kullanıyor."
[is=polis] grant: Rozetini almak istiyor. Kendisi yapamıyor, başkasına yaptırıyor. Ne cevap vereceksin?
[is=illegal] Ertesi gün Kane'in iki adamı garajın karşısına oturdu. Müşteriler onları görünce geri döndü.
[is=illegal] silas: Bizi aç bırakacak. Daha önce de yaptı. Bir ay dayanırız, iki ay dayanamayız.
[is=avukat] Ertesi gün barodan bir zarf geldi. Hakkında soruşturma açılmıştı. Şikâyeti Kane'in avukatı yazmıştı.
[is=avukat] tommy(uzgun): Kâğıtta "ahlaka aykırı" yazıyor. Tabelanın yamukluğundan mı bahsediyorlar?
[is=ciftci] Ertesi gün banka çiftliğin taksitini erken istedi. Bankanın sahibi Kane'di.
[is=ciftci] june(kizgin): On beş gün! On beş günde bunu nereden bulacağız?
? Olanı herkese açıkça anlatırım. -> is_baski2 ; baski=acik vicdan+1 dost+1
? Para harcar, bu işi hallederim. 1.500 dolar. -> is_baski2 ; baski=para para-1500 ; para>=1500
? Hiç cevap vermem. İşime bakarım. -> is_baski2 ; baski=sus saygi+1 kane.q+1

# is_baski2
[baski=acik] Akşama kasabada duymayan kalmamıştı. Kane'in tehditleri, kimse bilmediği sürece işe yarıyordu.
[baski=para] Para işe yaradı. Kane'in kâğıdı bir çekmecede kayboldu. Cebin hafifledi, sırtın da.
[baski=sus] Ertesi sabah her zamanki saatte işe başladın. Kane bunu korku sandı. Yanılıyordu.
-> t_ev

# ates
@ch Bölüm 14 | Ateş
@bg kasaba_gece
[kopek] Üç gece sonra seni köpeğin havlaması uyandırdı. Susmuyordu. Gökyüzü turuncuydu ama sabah değildi.
[!kopek] Üç gece sonra uyandığında gökyüzü turuncuydu. Sabah değildi.
[gebe bebek] -> gebe_ates
[lydiagece] Kane, Lydia'yı öğrenmişti. Sabahı beklememişti.
[defter] Kane defterin bulunduğunu duymuştu. Onu saklayabileceğin her yeri yakıyordu.
[!defter !lydiagece] Kane babanı öğrendiğini duymuştu. Seni kasabadan kaçırmak için sevdiklerinden başlıyordu.
-> ates_telefon

# ates_telefon
@off
Telefon çaldı.
june(uzgun): Çiftlik yanıyor! Dedem hayvanları çıkarmaya girdi, çıkmıyor!
Kapatamadan ikincisi çaldı. Arkasında öksürükler vardı.
tommy(saskin): Motel! Kapıyı dışarıdan zincirlemişler! Ryan duvarı kırmaya çalışıyor!
@off
Biri doğuda, biri batıda. Tek araba. Kalbin bir an durdu, sonra garip bir sakinlik geldi.
? Çiftliğe. Walt bana ilk iş veren adamdı. -> ates_walt_ic ; ryanoldu walt.g+4 june.g+3 iz:yardim
? Motele. Ryan ve Tommy içeride. -> ates_motel_ic ; waltoldu tommy.g+4 ryan.g+4 june.a-2 iz:yardim
? Kilise çanını çalar, kasabayı ikiye bölerim. -> ates_iki_ic ; saygi+1 dost+1 walt.g+3 june.g+3 tommy.g+3 ryan.g+3 iz:yardim ; dost>=9

# gebe_ates
Seni uyandıran duman değildi, tekmeydi. Bebek senden önce fark etmişti.
[!ask=bitti] sev(saskin): Sen gitmiyorsun. Beş aylıksın. Ben giderim.
[!ask=bitti] ben: O insanlar beni bekliyor.
[!ask=bitti] sev(kizgin): Ben de seni bekliyorum! İkinizi!
[ask=bitti] Elini karnına koydun. "Biliyorum," dedin yüksek sesle. "Dumana girmeyeceğim. Ama evde de oturmayacağım."
? "Dumana girmem. Ama gideceğim." Yüzüme ıslak bez bağlarım. -> gebe_ates2 ; guven+1 iz:soz tepki=gebe_ates1
? Hiçbir şey demem, anahtarı alırım. -> gebe_ates2 ; guven-2 saygi+1 tepki=gebe_ates2

# gebe_ates2
[tepki=gebe_ates1] Yolda bezi iki kere ıslattın. Dumana girmeyeceğine söz vermiştin, tutacaktın.
[tepki=gebe_ates2] Arkandan adını seslenen oldu mu, bilmiyorsun. Motorun sesi her şeyi bastırdı.
@bg kasaba_gece
Kapıdan çıkarken karnını iki elinle tuttun. Kane senin kim olduğunu biliyordu. Artık neyi kaybedebileceğini de biliyordu.
-> ates_telefon

# ates_walt
@bg yangin
[s_polis3_otur] @kisi madenci
[s_polis3_otur] Kapıyı omuzlayan adamı tanıdın. Verandada tüfekle ağlayan madenciydi.
[s_polis3_otur] madenci: Bu kez ben geldim.
[s_illegal1_sakin] @kisi sofor
[s_illegal1_sakin] Bir kamyon gürültüyle durdu. Direksiyonda o yaşlı şoför vardı. Tankeri doluydu.
[s_illegal1_sakin] sofor: Bana su vermiştin, al sana su!
[s_ciftci3_bol] Kuraklıkta suyunu paylaştığın komşu, traktörünün arkasında bir su tankıyla gelmişti.
[ates=kapi] Kapı üçüncü vuruşta içeri düştü. Kirpiklerin yandı, battaniye tütmeye başladı.
[ates=pencere] Cam avucunu kesti. İçeride yere yapıştın, keçinin sesine doğru süründün.
@kisi walt
Dumanın içinde Walt'ı buldun. Yavru keçiyi ceketine sarmıştı, bırakmıyordu.
walt: Önce onu al!
ben: İkinizi de alıyorum!
Çatı arkanızda çöktü. Çimenin üstünde nefes aldınız. O zaman batıya baktın.
@bg kasaba_gece
Tommy kaldırımda oturuyordu, battaniyeye sarılı. Yalnızdı.
tommy(uzgun): Beni delikten itti. "Sen incesin" dedi. "Sonra ben çıkarım" dedi. Şaka yaptı yine. Şaka yaptı.
@kisi ryan
[ryankus] Son konuşmanızı düşündün. "Kendi derdim bana yeter." Son sözün buydu.
[ryandost] Cebinde ondan bir mesaj vardı. İki saat önce atmış.
[ryandost] @tel ryan | 23.10
[ryandost] ryan: Pazar kahvaltı bende. Bu sefer yakmayacağım.
@telkapat
[ihanet] Ona kızgındın. Şimdi kızgınlığını koyacak bir yer yoktu.
-> cenaze

# ates_motel
@bg motel_yangin
[s_polis3_otur] @kisi madenci
[s_polis3_otur] Yangın hortumunu tutan adamı tanıdın. Verandada tüfekle ağlayan madenciydi.
[s_polis3_otur] madenci: Bu kez ben geldim.
[s_illegal1_sakin] @kisi sofor
[s_illegal1_sakin] Bir kamyon gürültüyle durdu. Direksiyonda o yaşlı şoför vardı. Tankeri doluydu.
[s_illegal1_sakin] sofor: Bana su vermiştin, al sana su!
[s_ciftci3_bol] Kuraklıkta suyunu paylaştığın komşu, traktörünün arkasında bir su tankıyla gelmişti.
[ates=zincir] İlk denemede lastikler döndü, zincir sadece gerildi. İkincide gözünü kapattın ve bastın.
[ates=yer] "Yüzünüzü yere koyun!" diye bağırdın. İçeriden iki kısa vuruş geldi. Duymuşlardı.
Zinciri arabayla kopardın. Tommy düştü kollarına, ardından Ryan. Elleri kan içindeydi.
ryan(saskin): Geldin.
[ryankus] ryan(uzgun): Benim için geldin. Ben gelmezsin sanmıştım.
[ryandost] ryan: Kahvaltı parası motelde yandı, haberin olsun.
Üçünüz birbirinize sarıldınız. Sonra aynı anda doğudaki ışığa baktınız.
@bg ciftlik_gece
June çimenin üstünde dizlerinin üstündeydi. Kucağında bir hasır şapka vardı.
june(uzgun): Son yavruyu da çıkardı. Sonra oturdu. "Biraz dinleneyim" dedi.
Kırk yıllık kuyunun başında, yıldızların altında, dinleniyordu.
-> cenaze

# ates_iki
@bg yangin
Çan sesi kasabayı yataktan kaldırdı. Rahibe itfaiye hortumunu kapmıştı. Seni gören herkes seni dinledi.
ben: Yarınız çiftliğe, yarınız motele! Kovası olan önde!
[ates=hortum] Hortum motelin önünde bir yılan gibi kalktı. Çiftlikte kovalar kuyudan ahıra elden ele gitti.
[ates=kamyon] Dokuz kamyonet toz içinde doğuya gitti. Kalanlar moteli çıplak elleriyle söktü.
Şafakta iki yıkıntı vardı ve herkes hayattaydı. Walt battaniyeye sarılı, Ryan'a çit yapmayı anlatıyordu.
walt(mutlu): Bu çocuk hiçbir şey bilmiyor. Sevdim.
ryan(mutlu): Ben de sizi efendim. Kaşlarınız yanmış bu arada.
Kasabanın tamamı çimende oturup kahve içti. Mady ilk kez para almadı.
? Kane'in evine bakarım. "Sıra bizde." -> kane_yikinti ; saygi+1 tepki=ates_iki1
? Herkese tek tek teşekkür ederim. -> kane_yikinti ; dost+1 tepki=ates_iki2

# cenaze
@bg mezarlik
@muzik veda
Yağmur yağmadı. Sandy böyle günlerde bile yağmur vermezdi.
[ryanoldu] samuel(uzgun): Bir konuşma yazmıştım. Üç sayfa. O olsa ikinci cümlede horlardı.
[ryanoldu] samuel(uzgun): Bu yüzden kısa keseceğim. En büyük korkum, birbirimizi aramayı unutmaktı. Bu sabah onu aradım. Çaldı. Çaldı.
[ryanoldu odasoz] samuel(uzgun): Eski odaya üçümüz gidecektik. Söz vermiştik.
[ryanoldu] Cebinden bir pizza kutusu kapağının parçasını çıkardı. Üç imza. Toprağın üstüne koydu.
[ryanoldu ryankus] Ona son söylediğin söz kulağındaydı. "Kendi derdim bana yeter." Dünyada geri alınamayan tek şey son sözlerdi.
[ryanoldu ihanet] {sev} uzakta, ağaçların orada duruyordu. Göz göze geldiniz. İkiniz de aynı kişiye ağlıyordunuz ama yan yana gelemediniz.
[ryanoldu] tommy(uzgun): "Sen incesin, sen çık" dedi. Ben çıktım. Arkama baktım. El salladı. Neden el salladı?
[waltoldu] june(uzgun): Kırk yıl aynı şapkayı taktı. Dün gece çıkarıp bana verdi. "Yanmasın" dedi. Şapka için söyledi sandım.
[waltoldu] june(uzgun): Sana da bir şey bırakmış.
[waltoldu] Buruşuk bir kâğıt. Titrek bir yazı: "Çit iyi olmuş." Hayatında kimseye bunu söylememişti.
[waltoldu] june(kizgin): Sana telefon ettiğimde yanıyordu orası! Nereye gittin sen? Bana cevap ver, nereye gittin?
[waltoldu] ben: Motelde iki kişi vardı.
[waltoldu] june(uzgun): Biliyorum. Lanet olsun, biliyorum.
[amilayakin s_mavi_harf !ask=amila !s_mavi_yok] @kisi amila
[amilayakin s_mavi_harf !ask=amila !s_mavi_yok] Kalabalığın en arkasında mavi bir saç vardı. Yaklaşmadı. Giderken toprağa boyalı bir fırça bıraktı, sapında senin adın yazıyordu.
@off
Yine geç kalmıştın. Yine bir masada bir tabak boş kalacaktı.
? Ağlarım. Herkesin önünde. -> kane_yikinti ; vicdan+2 tepki=cenaze1
? "Bunu ödeyecek." -> kane_yikinti ; saygi+2 vicdan-1 tepki=cenaze2
? Kalanlara sarılırım. -> kane_yikinti ; dost+2 june.a+2 samuel.a+2 tepki=cenaze3

# satis
[ryankus !ryanoldu !ozurryan intikam] -> satis_ryan
[tommyborc !ozurtommy] -> satis_tommy
[hirs] -> satis_silas
[ryankus !ryanoldu !waltoldu !ozurryan] -> satis_ryan
-> sadakat

# satis_ryan
@set hain=ryan
@olay ryan.g-5 ryan.a-4 | Borcu silinsin diye seni Kane'e sattı.
@bg yol_gece
O gece telefonun çaldı. Fısıldayan Lydia'ydı.
lydia: İçinizden biri kocama seni anlatıyor. Planlarını, saatlerini, her şeyi. Dikkat et.
@kisi ryan
Yolun kenarında Kane'in cipi duruyordu. Camından eğilen kişiyi tanıdın. Ryan'dı.
ryan(uzgun): Borcumu sildi. Hepsini. Senden istemiştim, hatırlıyor musun? İlk senden istemiştim.
-> satis_secim

# satis_tommy
@set hain=tommy
@olay tommy.g-4 tommy.a-3 | Korkudan seni Kane'e anlattı.
@bg kasaba_gece
O gece telefonun çaldı. Fısıldayan Lydia'ydı.
lydia: İçinizden biri kocama seni anlatıyor. Planlarını, saatlerini, her şeyi. Dikkat et.
Tommy seni görünce kaçmadı. Zaten seni bekliyordu.
tommy(uzgun): "Bana borçlusun" demiştin ya. Kane daha azını istedi. İkinizden de korktum, o daha yakındı.
-> satis_secim

# satis_silas
@set hain=silas
@olay silas.g-5 silas.a-4 | Seni Kane'e sattı.
@bg garaj
O gece telefonun çaldı. Fısıldayan Lydia'ydı.
lydia: İçinizden biri kocama seni anlatıyor. Planlarını, saatlerini, her şeyi. Dikkat et.
silas: Bendim. Sen payını artırdığın gün ben de sigortamı yaptırdım.
silas(uzgun): Dost olsaydık yapmazdım. Ama sen iş ortağı olmayı seçtin.
-> satis_secim

# satis_secim
ben: Ne kadar?
Soru havada kaldı. Karşındaki yere baktı.
ben: Beni kaça sattın, onu soruyorum.
"Mesele sadece para değildi," dedi. "Bana en son ne zaman nasılsın diye sordun?"
İhanet, asla kaldıramam dediğin tek şeydi. Ama bu kez biraz senin de payın vardı.
? "Sana bu yolu ben gösterdim." Affederim. -> satis_affet ; vicdan+2 dost+1 affetti hain.g+4 hain.a+2
? Kane'e yanlış bilgi götürmesini sağlarım. -> satis_kullan ; saygi+2 hain.a-2
? "Bir daha karşıma çıkma." -> satis_kov ; dost-1 saygi+1 hain.a-5

# satis_affet
Cevap veremedi. Sadece başını öne eğdi. Ertesi sabah kapında Kane'in depo planı vardı, elle çizilmiş.
@set plan
-> songece

# satis_kullan
Kane o hafta yanlış yolu tuttu, yanlış kapıda bekledi. İşe yaradı. Aynaya bakınca biraz ona benziyordun.
@set plan
-> songece

# satis_kov
Arkasına bakmadan gitti. Senin arkana bakman gerekiyordu artık.
-> songece

# sadakat
@bg bar
lydia: Kocam kasabada seni satacak birini arıyor. Üç haftadır. Üç kat para veriyor.
[!eski=vera] vera: Bana da geldi. Kahvesine tükürdüm.
[eski=vera !ask=bitti] vera: Bana da geldi. Kahvesine tükürdüm.
[eski=vera ask=bitti] daniel: Kliniğe de geldi. Ona kapıyı gösterdim.
lydia(saskin): Kimseyi bulamadı. Hiç kimseyi. Sen bu insanlara ne yaptın?
ben: Çit yaptım.
Bardaki herkes duymamış gibi yaptı ama kimse yerinden kalkmadı. O gece hepsi senin yanındaydı.
-> songece

# songece
@bg kasaba_gece
Ve son gece geldi. Yarın her şey bitecekti, bir şekilde. Sandy hiç bu kadar sessiz olmamıştı.
? Sevdiğimin yanında uyurum. -> songece_ask ; guven+1 sev.r+1 ; ask=june|vera|daniel|dana|amila
? Dostlarımla bara giderim. -> songece_dost ; dost+1 samuel.a+1
? Annemi ararım. -> songece_anne ; vicdan+1 clara.a+1
? Tek başıma babamın deposuna giderim. -> songece_depo ; saygi+1
? Mavi duvarın önünden geçerim. İskelede ışık var. -> songece_mavi ; kafa+1 ; amilayakin s_mavi_harf !ask=amila !s_mavi_yok

# songece_ask
@bg yatak_odasi
@muzik ask
Uyumadınız. Konuşmadınız da pek. {sev} yüzünü sana döndü.
sev: Yarın ne olursa olsun, bu gece buradayız.
? Onu öperim ve sevişiriz. Bu gece uyumayız. -> songece_ask2 ; sev.r+2 songeceask=opucuk
? Sıkıca sarılırım. Kalbini dinlerim. -> songece_ask2 ; guven+2 songeceask=saril

# songece_ask2
[songeceask=opucuk sevisti] İlk gece gibi seviştiniz: ağır ağır, her yeri yeniden öğrenerek.
[songeceask=opucuk !sevisti] Hiç acele etmemiştiniz. O gece seviştiniz: ağır ağır, birbirinizi ilk kez öğrenerek.
[songeceask=saril] Kalbi önce hızlıydı, sonra seninkine uydu. İkiniz de saymayı bıraktınız.
Parmaklarıyla sırtına harfler yazdı, sen tahmin ettin.
sev: Bu neydi?
ben: "Dön."
sev(uzgun): Bildin.
-> final

# songece_dost
@bg bar
[ryanoldu] Masaya Ryan için de bir kadeh koydunuz. Samuel ona da vurdu.
Samuel olanları duyunca ilk otobüse binip gelmişti.
[ihanet !ryanoldu] @kisi yok
[ihanet !ryanoldu] Ryan gelmedi. Boş sandalyesine kimse oturmadı.
[!ryanoldu !ihanet] Ryan bir şarkı söyledi. Bardakiler susması için aralarında para topladı.
samuel: Çatıda ne demiştim hatırlıyor musun? Birbirimizi aramayı unutmaktan korkuyorum demiştim.
ben: Hiç unutmadın.
samuel(mutlu): Hatırlatıcı kurdum. Her pazar. Yedi yıldır.
-> final

# songece_anne
@bg motel
clara: Sesin baban gibi geliyor bu gece.
ben: Korkuyorum anne.
clara: O da korkardı. Her sabah. Kapıda bana söylerdi, sonra giderdi. Cesaret dedikleri bu işte.
clara(mutlu): Şimdi uyu. Pazar arayacağım. Açacaksın.
-> final

# songece_depo
@bg depo
Rüzgâr, sac duvarlar, ay ışığı. Babanın son nöbet tuttuğu kapıya elini koydun.
Yerde, betonun kenarında bir isim kazınmıştı. Çivi ucuyla, acemice: "E.C. burada bekledi."
[kopek] Köpek kapının önüne yattı, nöbeti devralır gibi.
Altına kendi harflerini kazıdın. "Ben de."
-> final

# zafer
[terk !umut] -> son_bosyatak
[terk umut] -> zafer_umut
-> sonra

# sonra
[s_kan_birak] -> anne_gelir
@bg hapis
Üç hafta sonra Kane seni görmek istedi. Camın öbür tarafında oturuyordu. Kravatı yoktu, saçını kendi taramıştı.
[son=toprak] Eyalet polisi onu şehir sınırında durdurmuştu. Grant'in yolladığı dosya sonunda açılmıştı.
[son=yumruk] Sen içeri girince omuzları kasıldı. Bunu ikiniz de fark ettiniz.
kane: Babanın son sözleri bende kaldı. Hepsini kimseye söylemedim. İster misin?
? "Söyle." -> kane_son ; kanesoz=dinledi vicdan+1
? "Hayır. O söz senin cezan, sende kalsın." -> kane_son ; kanesoz=birakti saygi+2
? "O gece durabilirdin. Neden durmadın?" -> kane_son ; kanesoz=neden vicdan+1

# kane_son
[kanesoz=dinledi] kane(uzgun): "Çocuğuma dokunma," dedi. Sonra "Üşüyorum," dedi. Ceketimi çıkardım. Elimde kaldı. Üstüne örtmedim.
[kanesoz=dinledi] ben: Örtseydin.
[kanesoz=dinledi] kane(uzgun): Evet.
[kanesoz=birakti] Kane ağzını açtı, sonra kapattı. İlk kez elinde kimsenin istemediği bir şey vardı.
[kanesoz=birakti] Kapıya vardığında arkandan bir kere adını söyledi. Dönmedin.
[kanesoz=neden] kane: Çünkü dursam bitecekti. Ev, isim, masa. Bir gece durmadım, ertesi gün durmak daha zordu. Sonra on üç yıl oldu.
[kanesoz=neden] ben: Babam her gün durabildi.
[kanesoz=neden] kane(uzgun): Biliyorum. Bu yüzden ona bakamıyordum.
@off
Dışarı çıktığında hava sıcaktı. Arabaya binmeden önce bir süre güneşte durdun.
[laura lydiagece lydiatanik] -> vic_veda
[laura lydiagece son=adalet !defter] -> vic_veda
[laura lydiagece] -> vic_karar
[lydiatanik] -> anne_gelir
[son=adalet !defter] -> anne_gelir
-> lydia_karar

# lydia_karar
@bg kasaba
Duruşmadan bir hafta önce Lydia seni kilisenin arkasında bekledi. Elinde küçük bir valiz vardı.
lydia: Savcı beni tanık istiyor. Konuşursam ev de gider, para da. Susarsam birkaç yıla çıkar. Ne yapayım?
? "Konuş. Ben ön sırada otururum." -> lydia_karar2 ; lydiatanik=evet lydia.g+3
? "Git. 500 dolar al, otobüs akşam 18.00'de." -> lydia_karar2 ; lydiatanik=kac para-500 lydia.a+3 ; para>=500
? "Bunu ben seçemem. Hayatında ilk kez sen seç." -> lydia_karar2 ; lydiatanik=kendi lydia.s+4

# lydia_karar2
[lydiatanik=evet] @bg mahkeme
[lydiatanik=evet] İki saat konuştu. Bir kere sana baktı, sen başını salladın, devam etti. Kane ömür boyu hapis aldı.
[lydiatanik=kac] Otobüsün camından el sallamadı. Ama bir ay sonra savcıya bir koli geldi: on yıllık makbuz. Gönderen kısmı boştu.
[lydiatanik=kac] Kane ömür boyu hapis aldı.
[lydiatanik=kendi] lydia(saskin): Ben mi? Kimse bana bunu dememişti.
[lydiatanik=kendi] @bg mahkeme
[lydiatanik=kendi] Duruşma günü kırmızı bir elbiseyle geldi. Kane'in hiç sevmediği renk. Üç saat konuştu. Kane ömür boyu hapis aldı.
-> anne_gelir

# anne_gelir
@bg kasaba
@kisi clara
Bir cumartesi otobüsten annen indi. On üç yıldır adını duyunca sustuğu kasabaya ilk kez ayak basıyordu.
clara: Küçükmüş. Ben kafamda kocaman bir yer yapmıştım.
Elini tuttun. Meydanın ortasında bir süre öyle durdunuz.
clara(uzgun): Nerede oldu? Oraya gitmek istiyorum. Yalnız önce bana bir dakika ver.
? Depoya yalnız ikimiz gideriz. -> anne_depo ; vicdan+1 clara.a+2 anneyol=ikimiz
? "Babamın kurtardığı adamla tanışmanı istiyorum." -> anne_depo ; anneyol=simon silas.a+2 ; !hain=silas !son=kostebek !s_kostebek_ortak
? Bütün kasaba arkamızdan gelsin isterim. -> anne_depo ; dost+1 anneyol=kasaba

# anne_depo
@bg depo
[anneyol=simon] Simon kapıda bekliyordu. Şapkasını iki eliyle tutuyordu.
[anneyol=simon] silas(uzgun): Hanımefendi... O gece bana sandviçinin yarısını verdi. Hardallıydı.
[anneyol=simon] clara(uzgun): Hardalı ben fazla koyardım. Hep söylenirdi. Yemiş ama.
[anneyol=kasaba] Kimse konuşmadı. Kapıya bir sıra hâlinde dizildiler. Rahibe mumları dağıttı, Pete çakmağını uzattı.
[anneyol=ikimiz] İçerisi serindi. Annen elini duvarda gezdirdi, "E.C." harflerinde durdu.
@kisi clara
Annen çantasından bir tabak çıkardı. Kenarı çatlaktı. On üç yıl masada duran tabak.
clara(uzgun): Bunu kaldıramadım. Buraya bırakayım istedim. Eve gelmediyse, ev ona gelsin.
Tabağı kapının yanına, duvarın dibine koydu. İkiniz de ağladınız ve ikiniz de saklamadınız.
clara: Peki. Şimdi ne yapıyoruz?
? "Burada kal anne. Benimle." -> anne_karar ; annekal=evet clara.a+3
? "Seni evine götüreyim. Her ay gelirim." -> anne_karar ; annekal=ev clara.g+2
? "Sen ne istersen." -> anne_karar ; annekal=kendi clara.s+2

# anne_karar
@bg kasaba
[annekal=evet] clara: Ahır ne olacak? İnekler? ... Harlan bakar. Bana borcu var. Mutfağı büyük bir ev bul ama.
[annekal=ev] clara(mutlu): Her ay mı? Yazarım bunu takvime. Gelmezsen otobüse atlar gelirim, yolu öğrendim artık.
[annekal=kendi] clara: Kışı evde geçiririm, yazı burada. İki evim olsun. Hayatımda bir kere de iki şeyim olsun.
-> gelecek

# gelecek
[ask=bitti] -> epilog
@bg gunbatimi
[ask=yok] -> gelecek_yalniz
Bir yıl geçti. {sev} yanına oturdu. Bir süre hiçbir şey söylemeden kasabaya baktınız.
sev: Bundan sonrası için hiç plan yapmadık. Hep bir şeyin bitmesini bekledik. Bitti. Sen ne istiyorsun?
? "Evlenelim." -> gelecek_teklif ; teklif
? "Böyle iyiyiz. Kâğıda gerek yok." -> gelecek_son ; gelecek=boyle sev.r+1
? "Buradan gidelim. Yeni bir yer, ikimiz." -> gelecek_son ; gelecek=git
? "Ayrılalım. Bunu sana yüz yüze söylemek istedim." -> gelecek_ayri ; sev.r-6 sev.s+1

# gelecek_teklif
[guven<4] sev(uzgun): Seni seviyorum. Ama sana hâlâ tam güvenemiyorum. Bir yıl sonra yine sor. Ciddiyim, sor.
[guven<4] @set gelecek=bekle
[guven<4] -> epilog
[ask=june] june(mutlu): Evet! Yalnız gelinlik giymem. Çizme giyerim. Pazarlık yok.
[ask=vera] vera(uzgun): Ben bir kere evlendim, kötü bitti. Sen o değilsin. Evet. Çabuk, fikrimi değiştirmeden.
[ask=daniel] daniel(saskin): Nabzım yüz elli. Bu bir evet. Tıbben de evet.
[ask=dana] dana(saskin): Evet. Yüzüğü eldivenin altına takarım. Ama hiç çıkarmam.
[ask=amila] amila(mutlu): Davetiyeyi ben çizerim. Üstünde bir çamaşır makinesi olur. Evet, tabii evet.
? Küçük olsun. Yalnız sevdiklerimiz. -> gelecek_dugun ; gelecek=evli dugun=kucuk
? Bütün kasabayı çağıralım. 2.000 dolar. -> gelecek_dugun ; gelecek=evli dugun=buyuk para-2000 dost+2 ; para>=2000

# gelecek_dugun
[ask=june] @bg ciftlik
[ask=vera] @bg bar
[ask=daniel] @bg klinik
[ask=dana] @bg serif
[ask=amila] @bg duvar
@muzik ask
[dugun=buyuk] Kasabada o gün bütün dükkânlar kapandı. Panayırın orkestrası geldi, hâlâ akortsuzdu.
[dugun=kucuk] On kişiydiniz. Sandalyeler birbirine uymuyordu. Kimse fark etmedi.
[ask=june !waltoldu] walt(uzgun): Toz kaçtı gözüme. Bu ahır çok tozlu.
[ask=june waltoldu] June dedesinin sandalyesini en öne koydu, üstüne şapkasını bıraktı.
[ask=vera] Mady o gün kimseden para almadı. Bunu ömür boyu anlatacaktı.
[ask=daniel] Daniel yeminini reçete kâğıdına yazmıştı. Okuyamadı. Ezberden söyledi, daha güzel oldu.
[ask=dana] Karakolun masalarını duvara dayadınız. Dana yeminini tek seferde söyledi, sonra yüzünü omzuna sakladı. Ağlıyordu.
[ask=amila] Amila gelirken duvara iki küçük figür daha çizdi. Boyası kurumamıştı, herkesin eli mavi oldu.
[!ryanoldu !ihanet !ryankus] ryan(mutlu): Konuşma hazırladım. Üç şaka, bir ağlama. Sırasını karıştırabilirim.
[ryanoldu] samuel(uzgun): Onun şakasını da ben yapacağım. Kötü olacak. Onunki de kötü olurdu.
[annekal] clara(mutlu): Baban düğünümüze geç kalmıştı. Sen vaktinde geldin. Bir şeyi düzelttik işte.
ben: Söz veriyorum. Akşam yemeğine döneceğim.
sev(mutlu): Bana bundan güzel söz verme.
-> epilog

# gelecek_son
[gelecek=boyle] sev(mutlu): İyi. Ben de kâğıtlardan nefret ederim. Yarın yine buraya oturalım mı?
[gelecek=git] sev: Nereye?
[gelecek=git] ben: Bilmiyorum. Suyu iyi olan bir yere.
[gelecek=git] İki ay sonra evi topladınız. Tommy anahtarı aldı. "Kiraya vermem," dedi. "Belki dönersiniz."
-> epilog

# gelecek_ayri
sev(uzgun): Her şey bittiğinde bunu söyleyeceğini hissediyordum. Yine de söylemen gerekiyordu.
Ayağa kalktı, elini omzuna koydu ve bir süre çekmedi. Sonra yürüdü.
@set ask=bitti
-> epilog

# gelecek_yalniz
Bir yıl geçti. Kasaba sana ana caddede küçük bir ev önerdi. Anahtarı Tommy getirdi.
tommy(mutlu): Kira yok. Yani sembolik bir kira var. Ayda bir çorba. Kalıyor musun?
? "Kalıyorum. Çorbayı sen yaparsan." -> gelecek_yalniz2 ; gelecek=kal dost+1
? "Biraz yol görmek istiyorum. Dönerim belki." -> gelecek_yalniz2 ; gelecek=git
? "Annemin yanına dönüyorum." -> gelecek_yalniz2 ; gelecek=montana clara.a+2 ; !annekal=evet

# gelecek_yalniz2
@off
[gelecek=kal] Eve ilk gece iki sandalye koydun. İkincisi misafir içindi. Bunu kendine açıkça söyleyebildin.
[gelecek=git] Otobüs seni ilk indiği yerden aldı. Şoför aynıydı. "Bu kasabadan gülerek çıkan ilk sensin," dedi.
[gelecek=montana] Sandy'den ayrılırken arabada kırk kavanoz reçel vardı. Kasabada herkes birer tane getirmişti.
-> epilog

# zafer_umut
@bg ev_gece
@muzik ask
Eve döndün. Kapının önünde biri oturuyordu, yanında bir valizle.
sev: Haberi radyodan duydum. Anahtarım yoktu.
ben: Kapı kilitli değildi. Hiç kilitlemedim.
sev(uzgun): Söz vermiyorum. Sadece çay içeceğim.
İki bardak koydun. Bir başlangıç için yeterince iyiydi.
@set baris
-> sonra

# son_bosyatak
@set son=bosyatak
@bg ev_gece
@muzik veda
Kasaba meydanda adını bağırıyordu. Omuzlarda taşındın. Kazanmıştın. Her şeyi.
Sonra eve geldin.
ben: Ben geldim.
Alışkanlıktan söyledin. Ev cevap vermedi.
Masaya iki tabak koymuştun. Farkına varman bir dakika sürdü. İkincisini başka bir tabakla kapattın.
{sevin} yastığında hâlâ bir saç teli vardı. Dışarıda havai fişekler patladı.
Kendi tarafına yattın. Öbür tarafa bakmadın. Annenin tabağı neden kaldırmadığını nihayet anladın.
-> epilog

# son_ihanet
@bg otobus
Ryan'ı, {sevi}, Sandy'yi, hepsini aynı valize sığdıramadın. Sen de boş valizle çıktın.
Sonraki kasabada adını sorana yalan söyledin. Ondan sonrakinde kimse sormadı.
İyi para kazandın, iyi evlerde oturdun. Kapılarında hep üç kilit vardı.
Bir gün biri sana güldü ve "Bana güvenebilirsin," dedi. Gülüşü sana birini hatırlattı.
? Kalkar, hesabı öderim. -> epilog ; ihanetson=kalk
? "Adım {ad}. Bunu yıllardır kimseye söylemedim." -> ihanet_otur ; ihanetson=otur vicdan+2

# ihanet_otur
Oturdun. İki saat konuştun, çoğunu düzensiz anlattın. Karşındaki sözünü kesmedi.
O gece eve döndüğünde üç kilidin birini takmadın. Sabaha kadar uyumadın ama takmadın.
-> epilog

# nobet_kurtul
Tam o anda deponun kapısı bir kamyonetle devrildi. Direksiyonda {sev} vardı. Farlar gölgenin gözünü aldı.
sev(kizgin): Eğil, siktir, eğil!
Eğildin. Kurşun duvarda, sen {sevin} kollarında kaldın.
sev(uzgun): Akşam yemeğine dönecektin. Söz vermiştin.
@set son=serif
Grant sirenleriyle yetişti. Kane'in bileğine kelepçeyi sen taktın, elini {sev} tutuyordu.
-> zafer
# kule2
[tepki=kule_anlat1] silas(uzgun): Kime söyleyecektim? O zaman şerif Kane'in kendisiydi.
[tepki=kule_anlat2] Simon'un omuzları düştü. On üç yıldır tuttuğu nefesi bıraktı sanki.
[tepki=kule_anlat3] silas(uzgun): Baktım. Her sabah "bugün söyleyeceğim" dedim. Her akşam korkaklığıma bir gün daha ekledim.
silas(uzgun): Korktum. Kane konuşursam beni de öldüreceğini söyledi. On üç yıl sustum. Bununla nasıl yaşanır, sorma.
Yıllardır "kaza" dediğin şeyin bir adı vardı. Victor Kane.
[itiraz] Sakladığın ret kâğıdını çıkardın. Okunmayan imza artık okunuyordu: V. Kane, kurul üyesi.
Işığı arkasına alan adam. Yumuşak ses. "Babanız ne iş yapardı?" Cevabı zaten biliyordu.
[!itiraz] silas: Akademi kurulunda da oturuyor. Soyadını listede görünce ne yaptı sanıyorsun?
[akademi=kazandi] "Biri sonuna kadar hayır dedi," demişti Ortiz. O kişi Kane'di.
[akademi=kazandi] O kamyonu bıraktıran, dosyayı sildiren, kuruldan arayan adsız adam. Hepsi aynı kişiydi.
Önce babanı almıştı.
[!akademi=kazandi] Sonra polis olma hayalini.
[akademi=kazandi] Sonra hayalini de almak istemişti, eli yetmemişti. Ve sen bir yıldan uzun süredir onunla aynı sokakta yürüyordun.
[notkane] silas: Kapının altına o notu da o attırdı. Sevdiğinle aranı bozmak istedi. Yalnız kalan insan kolay korkar.
[bildiyer] silas: "Yukarıda" dedin. Ethan'ın son sözü de buydu. On üç yıl düşündüm, su kulesi aklıma daha geçen ay geldi.
[!bildiyer] silas: Defteri bulamadılar. Ethan son nefesinde "yukarıda" dedi. Yıllarca düşündüm. Bu kasabada yukarı denecek tek yer var: su kulesi.
@bg kule
Elli metre. Paslı bir merdiven. Yükseklik, çocukluğundan beri tek kâbusundu.
[yantommy] tommy: Annemin dediğini hatırlıyor musun? "Bir şey olursa yukarı baksınlar." Demek deli değilmiş.
[ipucu] Mavi duvarın altındaki oku hatırladın. "E.C." ve yukarıyı gösteren bir çizgi. Babanın eli oradaydı.
[kuletecrube] Akademide on ikinci basamakta donmuş, bir basamak daha çıkmıştın. Bu merdivende yüz elli basamak vardı.
[s_gece_yuk] Çatıdaki o geceyi hatırladın. O gün iki dostun koluna girip seni indirmişti. Bugün yalnızdın.
tommy: Ben çıkarım istersen. Hafifim. Ayrıca sigortam yok, kimse üzülmez.
ben: Ben üzülürüm.
tommy(saskin): ...Bunu bana kimse söylememişti.
? Kendim çıkarım. Babam için. -> kule_cik ; defter saygi+1 vicdan+1 cesur tommy.g+1
? Tommy'nin çıkmasına izin veririm. -> kule_tommy ; defter dost-1 tommyyarali tommy.a-1
? Bırakırım. Geçmiş, geçmişte kalsın. -> kule_birak ; birakti iz:sir

# final_kiz
ben: Kızıyım. Oğlu olsa seni vururdu. Ben seni mahkemeye çıkaracağım, orada her gün yüzüme bakacaksın.
Kane ilk kez bir adım geri attı. Çakıl ayağının altında kaydı.
-> final_soru

# final_uyku
Kane'in ağzı açıldı, kapandı. İlk kez bir cevabı yoktu.
kane(kizgin): Uyku, vicdanı olanların derdi.
ben: O zaman neden sabahın dördünde yoldasın?
-> final_soru

# final_sus
Bir dakika. İki dakika. Kane önce saatine, sonra yola, sonra yere baktı.
kane(kizgin): Ne bakıyorsun lan?
ben: Babamın en son gördüğü şeye. Pek bir şey değilmiş.
-> final_soru

# final2
kane: Bu gece her şey bitecek. Ya benim için çalışıyor olacaksın ya da babanın yanında yatacaksın. Seç.
@bg yol_gece
Cip gitti. Tozu uzun süre havada kaldı. Ellerin titremiyordu.
[tommy.g>=5] Telefonunda okunmamış mesajlar vardı. Kasaba uyumamıştı.
[tommy.g<5] Telefonuna baktın.
[tommy.g>=5] @tel tommy | 04.12
[tommy.g>=5] tommy: Uyumuyorum. Nereye gideceksen söyle, ben de gelirim.
[yanvera] @tel vera | 04.12
[yanvera] vera: Frank tanıklık edecek. Sahte kâğıdı ona Kane yazdırmış. Sormanın yolunu buldum.
[yandaniel] @tel daniel | 04.12
[yandaniel] daniel: Eyaletten bir müfettiş yolda. Güneşli dosyayı masasına asmış.
[yandana] @tel grant | 04.12
[yandana] grant: O kaydı savcıya verdim. Bu kez saatinde.
[samuel.g>=4] @tel samuel | 04.12
[samuel.g>=4] samuel: Ne yaparsan yap, sonra beni ara. Kaçta olursa olsun.
@telkapat
[tommy.g<5 !yanvera !yandaniel !yandana samuel.g<4] Mesaj yoktu. Yalnızca saat vardı: 04.12. Bu yolda yalnız yürüyecektin.
-> t_son

# yan
@ch Bölüm 9 | Kapı Komşuları
@bg kasaba
[is=polis] Maaşın yine yattı. Kenardaki parana 1.000 dolar daha ekledin.
[is=polis] @set para+1000
[is=illegal] Simon'dan yine dolu bir zarf geldi: 1.500 dolar.
[is=illegal] @set para+1500
[is=avukat] Büroya artık daha çok insan geliyordu. O ay 1.100 dolar kazandın.
[is=avukat] @set para+1100
[is=ciftci] Süt ve yumurta satışından payına 900 dolar düştü.
[is=ciftci] @set para+900
Panayırdan sonra kasaba sana başka gözle bakmaya başladı. Bir hafta içinde dört kişi yardım istedi. Yalnız birine yetişebilirdin.
? Mady: Eski kocası geri dönmüş. -> yan_vera
? Daniel: On bir çocuk aynı sudan hasta. -> yan_daniel
? Tommy: Annesi doktora gitmek istemiyor. -> yan_tommy
? Grant: Her gece aynı eski dosyaya bakıyor. -> yan_dana

# yan_vera
@bg bar
Barın önünde parlak ceketli bir adam duruyordu. Elinde bir kâğıt, yüzünde kazanmış birinin gülüşü vardı.
vera: Frank. Beş yıl önce kasayı boşaltıp gitti. Şimdi barın yarısı onunmuş, kâğıdı varmış.
Kâğıda baktın. İmza Mady'nindi ama tarih, barın yandığı ve kapalı olduğu bir haftaydı.
vera(kizgin): Ben bunu imzalamadım. Kimse de bana inanmadı.
? Tarihi Frank'e gösterir, sahte olduğunu söylerim. -> yan_vera2 ; vera.g+4 vera.a+1 yanvera iz:yardim tepki=k1
? Mady'ye söylerim. Bu onun kavgası. -> yan_vera2 ; vera.g+3 vera.a+3 yanvera iz:yardim tepki=k2
? "Yarısını ver, kurtul." -> yan_vera3 ; vera.g-3 vera.a-2

# yan_vera2
[tepki=k1] ben: Bu tarihte bar kapalıydı. İmzayı nerede attırdın, küllerin üstünde mi?
[tepki=k2] Tarihi Mady'ye gösterdin. Bir kere okudu, sonra kâğıdı Frank'in burnuna tuttu.
[tepki=k2] vera(kizgin): O hafta bar yanıktı Frank! Bana hangi masada imza attırdın?
Frank kâğıdı cebine sokmaya çalıştı. Mady daha hızlıydı. Onu barın duvarına, fiyat listesinin yanına astı.
vera(mutlu): Yirmi yıldır ilk kez biri bana "emin misin" diye sormadı.
-> birlikte

# yan_vera3
vera(uzgun): Kurtulmak. Güzel kelime. Ben onu beş yıl önce yaptım sanıyordum.
Barın yarısı ertesi gün Kane'in adamlarına satıldı.
-> birlikte

# yan_daniel
@bg klinik
daniel(uzgun): On bir çocuk. Hepsi aynı kuyudan içiyor. Raporları eyalete yolluyorum, kayboluyor.
Masada on bir dosya vardı. Birinin üstünde pastel boyayla çizilmiş bir güneş.
daniel: Elden götürmek lazım. Dört saat yol. Ben kliniği bırakamam.
? Dosyaları alır, eyalete kendim götürürüm. -> yan_daniel2 ; daniel.g+5 yandaniel delil iz:yardim tepki=k3
? Annelerle konuşur, tanıklıklarını yazarım. -> yan_daniel2 ; daniel.g+3 daniel.a+2 yandaniel iz:yardim tepki=k4
? "Kane bunu öğrenirse kliniği kapatır. Bekleyelim." -> yan_daniel3 ; daniel.g-3

# yan_daniel2
[tepki=k3] Dört saat sürdün. Dosyalar yan koltuktaydı, kemerini sen taktın.
[tepki=k4] On bir mutfakta oturdun, on bir ifade yazdın. Cuma günü dosyaları Walt'ın kamyonetiyle eyalete götürdünüz.
Görevli kadın dosyaları açtı, güneşi gördü ve uzun süre konuşmadı. "Bunları ilk kez görüyorum," dedi.
daniel(mutlu): Bana kimse geri dönmezdi. Bugün telefon çaldı. İki kere.
-> birlikte

# yan_daniel3
daniel: Haklı olabilirsin. Ama bunu on bir anneye nasıl söyleyeceğim?
-> birlikte

# yan_tommy
@bg motel
Tommy'nin annesi motelin arka odasında yaşıyordu. Yatağının yanında açılmamış altı ilaç kutusu vardı.
tommy(uzgun): İlaçları almıyor. "Paran bana gitmesin" diyor. Ben ona gitsin diye çalışıyorum!
tannesi(mutlu): Sen Ethan'ın çocuğusun. O da bana çorba getirirdi.
? Yanına oturur, babamı sorarım. -> yan_tommy2 ; tommy.g+3 tommy.a+3 yantommy iz:yardim
? "Tommy sizi kaybetmekten korkuyor. Bir kutu, onun için." -> yan_tommy2 ; tommy.g+5 yantommy iz:yardim tepki=k5
? "Bir yıllık ilaç parasını ben veririm. 600 dolar." -> yan_tommy2 ; para-600 tommy.g+6 tommy.a+2 yantommy iz:yardim tepki=k6 ; para>=600
? Karışmam. Bu aile meselesi. -> yan_tommy3 ; tommy.a-2

# yan_tommy2
[tepki=k5] tannesi(uzgun): Korktuğunu bana hiç söylemedi. Hep şaka yapıyor. Ben de inanıyorum.
[tepki=k6] tannesi: Bunu geri çevirmek için fazla yorgunum. Çekmeceye koy. Tommy görmesin, ağlar.
[tepki=k5|k6] tannesi: Baban da böyleydi. Kendi derdini söylemez, başkasınınkini taşırdı.
tannesi: Geceleri depoda beklerdi. Bir gün "Bir şey olursa yukarı baksınlar," dedi. Anlamadım. Deli sandım.
@set ip_yukari
Sonra bir kutuyu açtı ve ilk hapını içti. Tommy odadan çıktı, koridorda sessizce ağladı.
tommy(mutlu): İki aydır ilk kez içti. Teşekkür ederim. Bunu unutmam.
-> birlikte

# yan_tommy3
tommy: Tamam. Sorun değil. Ben hallederim. Hep hallediyorum zaten.
-> birlikte

# yan_dana
@bg serif_gece
Grant'in ofisinde ışık yine yanıyordu. Önünde sararmış tek bir dosya vardı.
grant: On üç yıllık bir çağrı kaydı. Gece 02.10. Adam adını söylüyor, sonra hat kesiliyor. Oraya 02.50'de vardım. O zaman yardımcıydım.
ben: Kırk dakika.
grant(uzgun): Lastiklerim kesilmişti. Bunu rapora yazdım. Raporu Kane'e teslim ettim. O zaman şerif oydu.
? "Geciken sen değilsin. Seni geciktirmişler." -> yan_dana2 ; grant.g+4 grant.a+2 yandana iz:yardim tepki=k7
? Kaydı dinlemek isterim. -> yan_dana2 ; grant.g+3 yandana
? "Eski defterleri kapat artık." -> yan_dana3 ; grant.a-3

# yan_dana2
[tepki=k7] grant(uzgun): On üç yıldır bunu bana kimse söylemedi. Ben de kendime söyleyemedim.
Grant kaydı başlattı. Cızırtı, rüzgâr, sakin bir ses: "Depodayım. Acele edin." Sonra sessizlik.
O sesi tanıdığını sandın. Grant kaydı çabuk kapattı ve sana bir şey söyleyecek gibi oldu. Söylemedi.
Dana kapının yanında durmuş, sizi dinliyordu.
dana: Kaydın arkasında bir ses daha var. Şerif yıllardır yalnız konuşanı dinlemiş, ben arkasını dinledim.
dana: Bir motor. Dizel. O yıl kasabada kimde dizel araba vardı, onu bulacağım.
@set ip_kayit
-> birlikte

# yan_dana3
grant: Kapattım sanıyordum. Dosya kapanıyor, gece kapanmıyor.
-> birlikte

# kiskanc
@bg ev_gece
O gece eve geç döndün. Paltonda Lydia'nın parfümü vardı. {sev} bunu kapıda fark etti.
sev: Tommy seni Kane'in karısıyla gördüğünü söyledi. Gece yarısı. Yan yana.
ben: Göründüğü gibi değil.
sev(kizgin): Biliyor musun, bu cümleyi kuran herkes aynı şeyi yapmıştır.
? Her şeyi anlatırım: morluğu, korkusunu, neden yardım ettiğimi. -> kiskanc_dogru ; guven+2 sev.r+1
? "Bana güvenmiyor musun?" -> kiskanc_gurur ; guven-2 sev.a-1
? Susarım. Lydia'nın sırrı bana ait değil. -> kiskanc_sus ; guven-1 iz:sir

# kiskanc_dogru
sev(uzgun): Önce bunu söyleseydin... Tamam. Yarın ona bir kazak götürelim. Oradan elbiseyle çıkmıştır.
Kıskançlığın altından merhamet çıkmıştı. Onu biraz daha sevdin.
-> lydia_son

# kiskanc_gurur
sev: Güveniyordum. Şu an sana değil, kendi aklıma güvenmeye çalışıyorum.
Kapıyı kapatmadı. Ama o gece ışığı senden önce söndürdü.
-> lydia_son

# kiskanc_sus
sev: Demek bana söyleyemediğin bir şey var. Tamam. En azından yalan söylemedin.
@bg kasaba
Ertesi gün Lydia'ya rastladın. Evdeki tartışmayı Tommy'den duymuştu.
lydia: Sırrımı söylememişsin. Evinde kavga çıkmış, yine de söylememişsin. Teşekkür ederim.
@olay lydia.g+3 | Sırrını sakladığını Tommy'den öğrendi.
-> lydia_son

# ozur
[!ryankus !tommyborc !tommyhapis !s_kane_sus !s_yan_vera3] -> t_oda
@off
@bg kasaba_gece
Uyuyamadığın bir gece kasabada yürüdün. İnsan yürürken en çok, özür dilemediği kişileri düşünüyor.
? Ryan'ın kapısını çalarım. -> ozur_ryan ; ryan.g+5 ryan.a+4 ozurryan ; ryankus
? Tommy'den özür dilerim. -> ozur_tommy ; tommy.g+5 tommy.a+3 ozurtommy ; tommyborc
? Tommy'ye hapisteki günlerini sorarım. -> ozur_tommy ; tommy.g+4 tommy.a+3 ozurtommy ; tommyhapis
? Walt'a o ilk günü söylerim. -> ozur_walt ; walt.g+4 june.g+3 ; s_kane_sus
? Mady'ye haksız olduğumu söylerim. -> ozur_vera ; vera.g+4 vera.a+2 ; s_yan_vera3
? Yürümeye devam ederim. Olan oldu. -> t_oda ; saygi+1

# ozur_ryan
@bg motel
ryan: Saat 03.00. Ya biri öldü ya biri özür dileyecek.
ben: Kaldırımda bana elini uzattın. Ben saatime baktım. Özür dilerim.
Ryan kapıyı kapatmadı, açmadı da. Sonra yana çekildi.
[ihanet] ryan(uzgun): Ben senden sonra daha kötüsünü yaptım. Ödeşmedik, biliyorum. Ama gir içeri.
[!ihanet] ryan: Gir. Kahve kötü, sandalye kırık. Affetmedim ama otur.
-> t_oda

# ozur_tommy
@bg motel_giris
[tommyborc] ben: Sana "bana borçlusun" demiştim. O cümleyi Kane kurar. Ben kurmamalıydım.
[tommyhapis] ben: Orada geçen günlerini hiç sormadım. Sormam gerekirdi.
tommy(saskin): Kimse benden özür dilemez. Ne deniyor böyle durumda?
ben: Bir şey demen gerekmiyor.
tommy(mutlu): İyi. Çünkü konuşursam ağlarım.
-> t_oda

# ozur_walt
@bg ciftlik_gece
ben: İlk gün seni yere ittiler. Baktım ve durdum. Her sabah o yerden geçiyorum.
walt: Ben de geçiyorum. Taş var orada, ayağım takılıyor.
Uzun bir sessizlik. Sonra yanındaki sandalyeyi ayağıyla sana doğru itti.
walt: Birini yerden kaldırmak da bir şeydir evlat. Sen kaldırdın.
-> t_oda

# ozur_vera
@bg bar
ben: Frank konusunda yanıldım. Sana pes et dedim. Etmemeliydim.
vera: Haksız olduğunu söyleyen bir müşteri. Bunu çerçeveleteceğim.
Kahveyi doldurdu. Para istemedi. Mady'de bu, affedildin demekti.
-> t_oda

# birlikte_iki
@bg yatak_odasi
@muzik ask
@kisi yok
[ask=vera] İlk toparlanan Mady oldu. Parmağını dudağından göğsüne indirdi, orada durmadı.
[ask=vera] vera(mutlu): Bitti mi sandın? Ben daha yeni ısındım.
[ask=june] June yastığı yüzüne attı, sonra üstüne çıkıp ellerini iki yanına koydu.
[ask=june] june(mutlu): Nefesin yerine gelince haber ver. Ondan geriye sayıyorum.
[ask=daniel] Daniel çarşafı çenesine kadar çekmişti. Kulakları kızarmıştı.
[ask=daniel] daniel: Bir şey isteyeceğim ama gülme. Bir kez daha öper misin?
[ask=dana] Dana sırtını yatağın başına dayadı, battaniyeyi göğsüne çekti.
[ask=dana] dana: Böyle anlarda ne denir bilmem. Ama gitme, olur mu?
[ask=amila] Amila komodindeki boyaya uzandı, parmağıyla sırtına bir çizgi çekti.
[ask=amila ilksoz] amila(mutlu): İlk gece ikimiz de hiçbir şey bilmiyorduk. Artık biliyoruz. Bir daha.
[ask=amila !ilksoz] amila(mutlu): Yıllarca bunu merak ettim. Merakım geçmedi. Bir daha.
? "Göster o zaman." -> birlikte_uc ; sev.r+2 tepki=bi1 ; ask=vera
? Onu sırtüstü çevirir, boynundan aşağı inerim. -> birlikte_uc ; sev.r+2 sev.g+1 tepki=bi2 ; ask=vera
? Üçe gelmeden onu altıma alırım. -> birlikte_uc ; sev.r+2 tepki=bi3 ; ask=june
? Belinden tutar, hızı ona bırakırım. -> birlikte_uc ; sev.r+2 sev.g+1 tepki=bi4 ; ask=june
? Çarşafı yavaşça indirir, öperim. -> birlikte_uc ; sev.r+2 sev.g+2 tepki=bi5 ; ask=daniel
? Elini tutarım. "Nereden istediğini göster." -> birlikte_uc ; sev.r+3 sev.g+1 tepki=bi6 ; ask=daniel
? "Gitmiyorum. Gel buraya." -> birlikte_uc ; sev.r+2 sev.g+2 tepki=bi10 ; ask=dana
? Omzundaki eski yarayı öperim. -> birlikte_uc ; sev.r+3 sev.g+1 tepki=bi11 ; ask=dana
? Fırçayı elinden alır, ben de ona çizerim. -> birlikte_uc ; sev.r+2 sev.a+1 tepki=bi7 ; ask=amila
? "Bu kez acele etmeyelim." -> birlikte_uc ; sev.r+2 sev.g+1 tepki=bi8 ; ask=amila
? "Bu kadar yeter. Gel, uyuyalım." -> birlikte_son ; sev.g+1 tepki=bi9

# yabanci_iki
@kisi yok
Gece yarısını geçmişti. İkiniz de uyumuyordunuz.
[yabanci=nora] nora(mutlu): Otobüs 07.00'de. Buraya uyumaya gelmedim.
[yabanci=luca] luca(mutlu): Otobüs 07.00'de. Kalan saatleri uyuyarak harcamam.
? Onu pencerenin önüne çekerim. Perde yarı açık. -> yabanci_uc ; saygi+1 tepki=yi1
? "Bu kez yavaş olsun." -> yabanci_uc ; vicdan+1 tepki=yi2
? "Güzel geceydi. Ben uyuyorum." -> yabanci_sabah ; saygi+1 tepki=yi3

# dana_iki
@kisi yok
Dana battaniyeyi omzuna çekti ve yüzünü lambadan çevirdi.
dana(uzgun): Ben böyle anlarda ne denir bilmem. Sustuğuma bakma.
? "Bir şey deme. Yanımda kal, yeter." -> dana_sabah ; dana.g+3 dana.r+1 tepki=di1
? Battaniyenin altına girer, ona sarılırım. -> dana_uc ; dana.r+2 dana.g+1 tepki=di2
? "Pişman mısın?" -> dana_sabah ; dana.g+1 dana.s+1 tepki=di3

# lydia_iki
@kisi yok
Lydia doğruldu ve lambayı bu kez kendi yaktı. Artık bir yerini saklamıyordu.
lydia(mutlu): On yılın acısını bir gecede çıkaramam. Ama başlayabilirim.
? "Başla." Sırtüstü uzanır, ona bırakırım. -> lydia_uc ; lydia.r+3 tepki=li1
? Sözünü bitirmeden onu kendime çekerim. -> lydia_uc ; lydia.r+2 tepki=li2
? "Biraz nefes alalım." -> lydia_sabah ; lydia.r-3 lydia.g+2 tepki=li3

# yakinlik
[!ask=vera|daniel] @bg ev_gece
[ask=vera|daniel] @bg yatak_odasi
@muzik ask
[ask=vera] O hafta bir gece Mady işten 03.00'te döndü. Işığı yakmadı. Paltosunu yere bıraktı, doğruca yanına geldi.
[ask=vera] vera(mutlu): Bütün gece bardakları kuruladım ve seni düşündüm. Uyumana izin vermeyeceğim.
[ask=june] O hafta bir akşam bulaşık yıkıyordunuz. June burnuna köpük sürdü, sonra enseni öptü.
[ask=june] june(mutlu): Tabaklar bekler. Ben beklemem.
[ask=daniel] O hafta bir gece Daniel yatağın kenarına oturdu. Üç kez ağzını açtı, üç kez kapattı.
[ask=daniel] daniel: Şey soracaktım. Yarın kaçta kalkıyorsun?
[ask=daniel] Asıl sormak istediği bu değildi, yüzü kızarmıştı.
[ask=dana] O hafta bir gece Dana nöbetten geç döndü. Silahını çekmeceye kilitledi, üstünü değiştirdi, sonra gelip alnını omzuna dayadı.
[ask=dana] dana: Bütün gün herkes benden bir şey istedi. Ben de senden bir şey isteyeceğim. Sarıl.
[ask=amila !cins=k] O hafta bir gece Amila resmini yarım bıraktı, ışığı kıstı ve kucağına oturdu.
[ask=amila cins=k] O hafta bir gece Amila kitabını kapattı, ışığı kıstı ve seni kucağına çekti.
[ask=amila] amila(mutlu): Yarım saattir sana bakıyorum. Tek satır ilerlemedim.
? Onu kendime çekerim. -> yakinlik2 ; sev.r+2 tepki=yk1 ; !ask=daniel
? Kapıyı kilitlerim. "Sabaha kadar vaktimiz var." -> yakinlik2 ; sev.r+2 sev.g+1 tepki=yk2 ; !ask=daniel
? "Bu gece çok yorgunum." -> yakinlik2 ; sev.r-3 tepki=yk3 ; ask=vera
? "Bu gece çok yorgunum." -> yakinlik2 ; sev.r-2 tepki=yk3 ; ask=june|amila
? Sarılırım. "Bu gece yalnız uyuyalım." -> yakinlik2 ; sev.r-1 sev.g+2 tepki=yk3 ; ask=dana
? "Sormak istediğin bu değildi." Elini tutarım. -> yakinlik2 ; sev.r+3 sev.g+1 tepki=yk4 ; ask=daniel
? Beklemem, üstüne eğilip öperim. -> yakinlik2 ; sev.r+1 sev.g-2 tepki=yk5 ; ask=daniel
? "Yedide. İyi geceler." -> yakinlik2 ; sev.r-1 tepki=yk6 ; ask=daniel

# yakinlik2
[tepki=yk1|yk2|yk4] @set sevisti
[tepki=yk1|yk2|yk4 kapali] @kisi yok
[tepki=yk1|yk2|yk4 kapali] Işığı söndürdünüz. O gece ikiniz de geç uyudunuz.
[tepki=yk1|yk2|yk4 kapali] -> yildonumu
[tepki=yk1|yk2|yk4] @bg sahne_ask_ev
[tepki=yk1|yk2|yk4] @muzik ask
[tepki=yk1 ask=vera] Gömleğinin düğmeleriyle uğraşmadı, başının üstünden çekip attı. Seni dizleriyle yatağa bastırdı, saçını kavradı. Ne kadar özlediğini söylemedi, teninde gösterdi.
[tepki=yk1 ask=vera] vera: Gözünü kapatma. Geldiğimde bana bakmanı istiyorum.
[tepki=yk1 ask=vera] ben: Çok yakınım.
[tepki=yk1 ask=vera] vera(mutlu): Biliyorum. O yüzden hızlandım.
[tepki=yk1 ask=june] Onu tezgâha oturttun. Bacaklarını beline doladı, ıslak elleri gömleğinin altından sırtına çıktı. Yatak odasına kadar dayanamadınız.
[tepki=yk1 ask=june] june(mutlu): Geldim. Mutfakta. Tabakların önünde.
[tepki=yk1 ask=june] ben: Su açık kalmış.
[tepki=yk1 ask=june] june(mutlu): Bırak aksın. Sen daha gelmedin.
[tepki=yk1 ask=amila] Birbirinizi yavaşça soydunuz. Dudakları boynundan omzuna, omzundan göğsüne indi. Sandalye ikinizi zor taşıdı, sonra taşıyamadı. Yerde, gülerek devam ettiniz.
[tepki=yk1 ask=amila] amila: Yavaş. Çok yavaş. Öyle gelmek istiyorum.
[tepki=yk1 ask=amila] ben: Söyle, ne zaman hızlanayım?
[tepki=yk1 ask=amila] amila(mutlu): Şimdi. Tamam, şimdi.
[tepki=yk1 ask=dana] Uzun süre öyle durdunuz. Sonra kazağını kendi çıkardı, gözünü senden ayırmadı. Ne istediğini söylemedi, elini tutup gösterdi.
[tepki=yk1 ask=dana] dana: Geldiğimde adını söyleyeceğim. Duymamış gibi yapma.
[tepki=yk1 ask=dana] ben: Duyacağım.
[tepki=yk1 ask=dana] Söyledi. İki kere.
[tepki=yk2] Anahtar döndü. {sev} seni duvara yasladı, sonra sen onu. Yatağa vardığınızda üstünüzde bir şey kalmamıştı. Saate ikiniz de bakmadınız.
[tepki=yk2] sev(mutlu): Ben geldim, sen geldin. Şimdi baştan. Sabaha kadar dedin.
[tepki=yk4] Eli avucunda terlemişti. Gülümsedi. Öpüşü önce kararsızdı, sonra değildi. Her düğmede birbirinize baktınız. Çekingenliği geçince seni bırakmak istemedi.
[tepki=yk4] daniel: Ben... geldim galiba. Galiba değil. Geldim.
[tepki=yk4] ben: Ben de.
[tepki=yk4] daniel(mutlu): Bunu yüksek sesle konuşabiliyoruz demek. İyiymiş.
[tepki=yk5] Omuzları gerildi, eli göğsünde durdu.
[tepki=yk5] daniel(saskin): Dur. Seni istemediğimden değil. Biraz hızlı oldu, önce konuşsak?
[tepki=yk5] Konuştunuz. Işığı söndürmeden önce bu kez o seni öptü, kısacık.
[tepki=yk3 ask=vera] vera(uzgun): Dün de yorgundun. Peki.
[tepki=yk3 ask=vera] Sırtını dönüp yattı. Sabah kahveni yine de hazırlamıştı.
[tepki=yk3 ask=june] june: Otur o zaman. Tabakları ben bitiririm. Ama yarın borcun var.
[tepki=yk3 ask=dana] dana: Sarılmak dedim zaten. Fazlasını sen anladın. Neyse, o da olurdu.
[tepki=yk3 ask=amila] amila: Tamam. Gel, yalnızca yanımda uyu.
[tepki=yk6] daniel: Yedi. Tamam. İyi geceler.
[tepki=yk6] Işığı kapattı. Uzun süre uyumadığını nefesinden anladın.
-> yildonumu

# birlikte_uc
[kapali] -> birlikte_son
@kisi yok
[tepki=bi1] Gösterdi. Ritmi o kurdu, sen bozdukça güldü ve baştan başladı.
[tepki=bi2] Boynunda durdun, sonra köprücük kemiğinde, sonra karnında. Elini saçına daldırdı, seni aşağı itti ve titremesi geçene kadar bırakmadı.
[tepki=bi3] June kahkaha attı, kahkahası yarıda iç çekişe döndü. Bacaklarıyla seni kendine kilitledi. Saymayı ikiniz de unuttunuz.
[tepki=bi4] Ağır başladı, sonra hızlandı. Elini ağzına kapattı, sonra vazgeçti. Evde sizden başka kimse yoktu.
[tepki=bi4] june(mutlu): Komşu duyduysa duydu.
[tepki=bi5] Bu kez bakışını kaçırmadı. Omuzlarından başladın, her yerini öptün. Utangaçlığı yavaş yavaş geçti, seni kendine çeken o oldu.
[tepki=bi6] Elini önce kalbine götürdü, sonra karnına, sonra daha aşağıya. Söyleyemediğini gösterdi. Yavaş seviştiniz, her duraksadığında yüzüne baktı.
[tepki=bi7] Fırça belinde gezinince ürperdi, sonra güldü. Boya çarşafa bulaştı, çarşaf ikinize. Az sonra her yeriniz maviydi.
[tepki=bi8] Dudakları göğsünde, elleri sırtındaydı. Her şeyi ağır ağır yaptınız.
[tepki=bi10] Battaniyeyi kendisi bıraktı. Seni sessizce üstüne çekti, alnını alnına dayadı.
[tepki=bi11] Omzundaki kurşun izini öptün. Önce kasıldı, sonra elini ensene koydu ve seni orada tuttu.
[ask=vera] vera: Yavaşla. Daha yeni başladık, hemen bitirme.
[ask=vera] ben: Böyle devam edersen dayanamam.
[ask=vera] vera(mutlu): Dayanacaksın. Önce ben geleceğim, sonra sen.
[ask=vera] @kisi yok
[ask=vera] Tırnakları sırtına gömüldü, sesi yükseldi, bütün bedeni kasıldı.
[ask=vera] vera: Şimdi. Şimdi gelebilirsin.
[ask=june] june: Geldin mi?
[ask=june] ben: Belli olmuyor mu?
[ask=june] june(mutlu): Oluyor da senden duymak istedim. Ben iki kere geldim, sayıyorum.
[ask=june] ben: Yarış mıydı bu?
[ask=june] june(mutlu): Değildi. Ama kazandım.
[ask=daniel] daniel: Bir şey soracağım. Sen... oldu mu?
[ask=daniel] ben: Oldu. Ya sen?
[ask=daniel] daniel(uzgun): Az kalmıştı. Söylemeye utandım.
[ask=daniel] ben: Nasıl istediğini göster.
[ask=daniel] @kisi yok
[ask=daniel] Elini tuttu, titreyerek yerini gösterdi. Bu kez sesini saklamadı.
[ask=daniel] daniel(mutlu): Tamam. Şimdi oldu. Yüzüme bakma, kıpkırmızıyım.
[ask=dana] dana: Bir şey diyeceğim, ama bakma.
[ask=dana] ben: Bakmıyorum.
[ask=dana] dana: Gelmek üzereyim. Sesim çıkarsa gülme.
[ask=dana] @kisi yok
[ask=dana] Sesi çıktı. Kısık başladı, sonra kendini tutmayı bıraktı. Gülmedin.
[ask=dana] dana: Geldim. Şimdi sen. Bu kez ben bakacağım.
[ask=amila] amila: Geliyorum. Dur. Hayır, durma.
[ask=amila] ben: Bana bak.
[ask=amila] @kisi yok
[ask=amila] Baktı. Gözlerini açık tutmaya çalıştı, beceremedi, adını yarım söyledi. Sen de onun hemen ardından geldin.
[ask=amila] amila(mutlu): Aynı anda sayılır. Ben öyle sayıyorum.
? "Bir daha istiyorum." -> birlikte_son ; sev.r+2 tepki=bu1 ; ask=vera
? "Bacaklarım tutmuyor, su getir." -> birlikte_son ; sev.a+2 tepki=bu2 ; ask=vera
? "Rövanş isterim." -> birlikte_son ; sev.r+2 tepki=bu3 ; ask=june
? "Gel buraya, uyuyalım." -> birlikte_son ; sev.a+2 tepki=bu4 ; ask=june
? "Bakacağım, çok güzelsin." -> birlikte_son ; sev.r+2 tepki=bu5 ; ask=daniel
? Işığı kısarım, ona sarılırım. -> birlikte_son ; sev.g+2 tepki=bu6 ; ask=daniel
? "Bak o zaman." -> birlikte_son ; sev.r+2 tepki=bu9 ; ask=dana
? "Sesini sevdim." -> birlikte_son ; sev.r+1 sev.g+2 tepki=bu10 ; ask=dana
? "Bir daha görmek istiyorum o yüzü." -> birlikte_son ; sev.r+2 tepki=bu7 ; ask=amila
? "Şimdi sus ve sarıl bana." -> birlikte_son ; sev.a+2 tepki=bu8 ; ask=amila

# lydia_uc
[kapali] -> lydia_sabah
@kisi yok
[tepki=li1] Üstüne çıktı, bileklerini başının üstünde tuttu. Her yavaşladığında yüzüne baktı, yalvarmanı bekledi. Yalvardın. Güldü, sonra gülecek hâli kalmadı.
[tepki=li2] Sözü ağzında kaldı. Tırnakları sırtında, dişleri omzundaydı. Klimanın sesini ilk kez siz bastırdınız.
lydia: Durma. Durursan seni öldürürüm.
ben: Yan oda dolu.
lydia(mutlu): Dolu olsun. On yıldır ilk kez geliyorum, sessiz mi olayım?
@kisi yok
Adını bağırdı, sonra yüzünü boynuna gömüp güldü.
lydia(mutlu): Sen geldin mi? Gelmedin. Güzel, gece uzun.
? "O zaman sıra bende." -> lydia_sabah ; lydia.r+2 tepki=lu1
? "Seni izlemek bana yetti." -> lydia_sabah ; lydia.g+2 lydia.r+1 tepki=lu2

# yabanci_uc
[kapali] -> yabanci_sabah
@kisi yok
[tepki=yi1] Neon ışığı ikinizin de sırtına vuruyordu. Ellerini cama dayadın, nefesin camı buğuladı. Sokakta kimse yoktu, olsaydı da durmazdınız.
[tepki=yi2] Bu kez konuşmadınız. Parmakları yüzünü ezberler gibi gezindi. Yavaşlayınca daha uzun sürdü, daha çok da acıttı, çünkü sabah gidecekti.
[yabanci=nora] nora: Geldim. Sen?
[yabanci=nora] ben: Az kaldı.
[yabanci=nora] nora(mutlu): Acele etme. Otobüse daha var, ben bir kere daha gelirim.
[yabanci=luca] luca: Geldin, değil mi? Omzumu ısırmandan anladım.
[yabanci=luca] ben: Geldim. Sen neden durdun?
[yabanci=luca] luca(mutlu): Durmadım. Seni bekliyordum. Şimdi ben.
? "Adımı söyle. Yarın unutacaksın nasılsa." -> yabanci_sabah ; tepki=yu1
? Elimi ağzına koyarım. Konuşmadan devam ederiz. -> yabanci_sabah ; tepki=yu2

# dana_uc
[kapali] -> dana_sabah
@kisi yok
[tepki=di2] Sırtı soğuktu, sonra ısındı. Bu kez masa da yoktu, acele de. Adını çok alçak sesle söyledi, yalnız sen duydun.
dana: Ben geldim. Bunu söylemem mi gerekiyordu? Genelde söylemem.
ben: Söylemen hoşuma gitti.
dana(uzgun): Yüzüme bakmadan dinle o zaman. Sen de gel. Bekletme beni.
? "Emredersiniz." -> dana_sabah ; dana.r+2 tepki=du1
? Bir şey demem, alnını öperim. -> dana_sabah ; dana.g+2 dana.r+1 tepki=du2

# t_giz
[!ikili] -> gizli1
@bg yatak_odasi
{sev} yanında kitap okuyordu. Telefonun titredi. Yazan {giz}, ekranı kendine çevirdin.
@tel giz | 23.20
[flort=vera] giz: [foto:bar] Bar kapandı. Senin tabureni ayırdım.
[flort=june] giz: [foto:ciftlik_gece] Hayvanlar uyudu. Ben uyuyamadım.
[flort=daniel] giz: [foto:klinik] Nöbet bitti. Işığı senin için açık bıraktım.
[flort=dana] giz: [foto:serif_gece] Nöbet sessiz. Yanımdaki sandalye boş.
? "Bu gece olmaz. Yarın gelirim." -> t_giz2 ; giz.r+1 gizmesaj iz:sir tepki=gz1
? "Bana evdeyken yazma." -> t_giz2 ; giz.r-2 giz.a-1 gizmesaj iz:sir tepki=gz2
? Okurum ve konuşmayı silerim. -> t_giz2 ; giz.a-1 gizsildi iz:sir tepki=gz3

# t_giz2
[tepki=gz1] giz: Yarın. Bunu her gün yazıyorsun.
[tepki=gz2] giz: Tamam. Sana ne zaman yazabileceğimi bir kâğıda yazar bırakırsın.
[tepki=gz3] @telsil giz
[tepki=gz3] Konuşma ekrandan gitti. Parmağın bir süre boş ekranda kaldı.
@telkapat
@kisi yok
sev: Bu saatte kim yazıyor?
? "Tommy." -> gizli1 ; sev.q+1 iz:yalan
? "İşten. Önemli bir şey değil." -> gizli1 ; sev.q+1 iz:yalan
? Telefonu ona uzatırım. -> t_giz_uzat ; vicdan+1

# t_giz_uzat
[gizmesaj] {sev} telefonu aldı. Konuşma hâlâ açıktı.
[gizmesaj] -> gizli_gordu
{sev} ekrana baktı, bir şey bulamadı ve telefonu geri verdi.
sev(mutlu): Sormadım say. Uzatman yetti.
@set sev.q-1 sev.r+1
Sana güvendiği için utandın.
-> gizli1

# t_sarj
[!ikili] -> mavi_duvar
[gizlibitti] -> mavi_duvar
[!gizmesaj] -> mavi_duvar
@bg ev
Bir sabah banyodan çıktığında telefonun {sevin} elindeydi. Şarjı bitmişti, takmak için almıştı.
Ekranda {gizin} mesajları açıktı. Silmemiştin.
-> gizli_gordu

# gizli_gordu
@muzik veda
sev(uzgun): Hepsini okudum. Saatlerine de baktım. Hepsinde ben evdeyim.
@olay sev.g-5 sev.r-4 | Gizli ilişkini telefonundaki mesajlardan öğrendi.
? "Haklısın. Şimdi, önünde bitiriyorum." -> gizli_gordu2 ; vicdan+1 sev.g+1 gordu=bitir
? "Telefonuma neden baktın?" -> gizli_gordu2 ; sev.r-2 sev.a-2 gordu=kiz
? "Onu seçiyorum. Özür dilerim." -> gizli_sec2 ; vicdan+1 gordu=git

# gizli_gordu2
[gordu=bitir] @tel giz | 08.40
[gordu=bitir] ben: Artık görüşmeyelim. Bunu sana daha önce söylemeliydim.
[gordu=bitir] giz: Okudum. Numaramı da sil.
@telkapat
[gordu=bitir] sev: Yazman iyi oldu. Yetmez ama iyi oldu.
[gordu=kiz] sev(kizgin): Benim sorum daha önce. Neden yaptın?
[gordu=kiz] Verecek cevabın yoktu. Akşam {gize} iki satır yazdın ve bitirdin.
sev: Bu gece kanepede yat. Yarın konuşuruz.
@set gizlibitti gizliokundu
[flort=vera] @olay vera.r-3 vera.g-2 | Aranızdakini bir mesajla bitirdin.
[flort=june] @olay june.r-3 june.g-2 | Aranızdakini bir mesajla bitirdin.
[flort=daniel] @olay daniel.r-3 daniel.g-2 | Aranızdakini bir mesajla bitirdin.
[flort=dana] @olay dana.r-3 dana.g-2 | Aranızdakini bir mesajla bitirdin.
-> t_numara

# gizli_sec2
sev(uzgun): En azından yüzüme söyledin. Eşyalarını ben evde yokken al.
[ask=june] @set biraktin=june
[ask=vera] @set biraktin=vera
[ask=daniel] @set biraktin=daniel
[ask=dana] @set biraktin=dana
@olay sev.g-1 sev.r-3 | Mesajları okuduğu sabah onu bırakıp gittin.
[flort=vera] @set ask=vera eski=vera
[flort=june] @set ask=june eski=june
[flort=daniel] @set ask=daniel eski=daniel
[flort=dana] @set ask=dana eski=dana
@set guven+1 sev.r+2 gizlibitti
@bg ev_gece
O akşam {sevin} kapısını çaldın. Elinde bir valiz vardı.
sev: Gir. Ama bana hiçbir gün "yarın" yazma.
-> t_numara

# t_santaj
@bg ev_gece
İki hafta sonra gece yarısı telefonuna gizli bir numaradan fotoğraf geldi.
@tel numara | 03.10
numara: [foto:sahne_ask_motel] On iki numaralı oda. Perdeyi çekmemişsiniz.
numara: Yarın konağa gel. Yalnız.
? "Kimsin?" -> t_santaj2 ; saygi+1 tepki=st1
? Fotoğrafı silerim. -> t_santaj2 ; iz:sir tepki=st2
? Cevap yazmam. Sabahı beklerim. -> t_santaj2 ; vicdan+1 tepki=st3

# t_santaj2
[tepki=st1] numara: Konağın bir tane sahibi var.
[tepki=st2] @telsil numara
[tepki=st2] Senin telefonundan gitti. Onda durduğunu biliyordun.
[tepki=st3] {sev} yanında uyuyordu. Sabaha kadar tavana baktın.
@telkapat
-> gizli2

# t_lydia
@bg yatak_odasi
Üç gece sonra, {sev} uyurken telefonun titredi.
@tel lydia | 23.55 | Kayıtlı olmayan numara
lydia: Victor uyuyor. Ben uyuyamıyorum.
lydia: Seni düşünüyorum. Bunu yazmamam gerekiyordu.
? "Ben de uyuyamıyorum." -> t_lydia2 ; lydia.r+2 lydiamesaj iz:sir tepki=ly1
? "Bana yazma. Evde beni seven biri var." -> t_lydia2 ; vicdan+1 lydia.r-2 lydia.s+1 lydiamesaj tepki=ly2
? Okurum ve konuşmayı silerim. -> t_lydia2 ; vicdan-1 lydia.a-1 lydiasildi iz:sir tepki=ly3

# t_lydia2
[tepki=ly1] lydia: O zaman ikimiz de uyanığız. Bu gecelik yeter.
[tepki=ly2] lydia: Biliyorum. O yüzden kıskanıyorum onu. İyi geceler.
[tepki=ly3] @telsil lydia
[tepki=ly3] Mesaj gitti. {sev} uykusunda sana döndü, elini tuttu.
@telkapat
-> lydia_son

# t_mavi
[!amilaopus] -> lydia
[ask=amila|yok] -> lydia
[mavisoyledi] -> lydia
@bg yatak_odasi
O gece {sev} uyurken telefonun titredi. Amila'ydı.
@tel amila | 00.30
amila: O öpücüğü unutmaya çalışıyorum. Beceremiyorum.
? "Ben de." -> t_mavi2 ; amila.r+2 kafa+1 amilamesaj iz:sir tepki=ma1
? "Bir hataydı. Lütfen yazma." -> t_mavi2 ; vicdan+1 amila.r-2 amila.s+1 amilamesaj tepki=ma2
? Okurum ve konuşmayı silerim. -> t_mavi2 ; amila.a-1 amilasildi iz:sir tepki=ma3

# t_mavi2
[tepki=ma1] amila: Bunu yazmasaydın daha kolaydı. Yine de iyi ki yazdın.
[tepki=ma2] amila: Haklısın. Bir daha yazmam.
[tepki=ma3] @telsil amila
[tepki=ma3] Bütün eski mesajlarınız da onunla gitti.
@telkapat
-> lydia

# t_oda
@bg kasaba
Ertesi öğlen Samuel'den bir fotoğraf geldi.
@tel samuel | 12.40
samuel: [foto:yurt] Eski odamız. Önünden geçiyordum, kapı açıktı. Başkaları kalıyor artık.
? "Bir gün üçümüz gidelim." -> t_oda2 ; samuel.a+2 ryan.a+1 odasoz iz:soz tepki=od1
? "Küçükmüş. Üç kişi nasıl sığmışız?" -> t_oda2 ; samuel.a+1 tepki=od2
? Okurum, cevap yazmam. -> t_oda2 ; samuel.a-1 tepki=od3

# t_oda2
[tepki=od1] samuel: Söz mü? Ryan'a da yazıyorum, kaçamazsın.
[tepki=od2] samuel: Sığmadık ki. Ryan'ın ayakları hep benim yastığımdaydı.
[tepki=od3] samuel: Özlemişsindir diye yolladım. İyi günler.
@telkapat
-> kule

# t_ev
[ask=yok|bitti] -> t_ev_anne
@bg yol_gece
İki akşam sonra eve dönerken telefonun titredi.
@tel sev | 21.10
sev: [foto:ev_gece] Işığı açık bıraktım. Geç kalsan da gel.
? "Geliyorum. Işığı söndürme." -> t_ev2 ; guven+1 sev.r+1 tepki=ev1
? Yolun fotoğrafını yollarım. "Yarım saatlik yol kaldı." {foto:yol_gece} -> t_ev2 ; guven+1 sev.a+1 tepki=ev2
? Okurum, cevap yazmadan sürerim. -> t_ev2 ; sev.a-1 tepki=ev3

# t_ev_anne
@bg kasaba_gece
İki akşam sonra annenden bir fotoğraf geldi. Fotoğraf yollamayı yeni öğrenmişti.
@tel clara | 21.10
clara: [foto:mutfak] Masada yerin duruyor. Öylesine yolladım.
? "Yazın geleceğim, söz." -> t_ev2 ; clara.a+2 iz:soz tepki=ev4
? Kasabanın fotoğrafını yollarım. "Burası da fena değil anne." {foto:kasaba_gece} -> t_ev2 ; clara.a+1 clara.g+1 tepki=ev5
? Okurum, cevap yazmam. -> t_ev2 ; clara.a-1 tepki=ev6

# t_ev2
[tepki=ev1] sev: Söndürmem. Dikkatli sür.
[tepki=ev2] sev: Karanlıkta telefona bakma. Gel, burada bakarsın.
[tepki=ev3] sev: Okuduğunu gördüm. Yoldasın diye düşünüyorum.
[tepki=ev4] clara: Takvime yazdım. Tükenmez kalemle.
[tepki=ev5] clara: Güzel yermiş. Işıkları az ama güzel. Üstünü kalın giy.
[tepki=ev6] clara: Gördün, tamam. İyi geceler yavrum.
@telkapat
-> ates

# dev_dana
@bg devriye
@muzik ask
Dana arabayı su deposunun yanına çekti, motoru kapattı ve camı araladı.
dana: Buradan bütün kasaba görünüyor. Uyumamak için sokak lambalarını sayarım.
ben: Kaç tane yanıyor?
dana: Dokuz. Geçen ay on birdi. Belediye bakmıyor, ben not alıyorum.
? "Yarın ikisini birlikte onaralım." -> polis_sorgu ; dana.r+1 dana.g+2 iz:soz tepki=dev_dana1
? "Sen buradayken lambaya bakmak zor." -> polis_sorgu ; dana.r+3 dana.a+1 tepki=dev_dana2
? "Yarım saat uyu. Ben sayarım." -> polis_sorgu ; dana.a+2 dana.s+2 tepki=dev_dana3

# iz_dana
@bg serif
Çıkarken Dana arkandan geldi. Şerifin duymayacağı kadar uzaklaşınca durdu.
dana: Arşivin anahtarı bende. Babanın dosyasını ben de merak ediyorum. Şerif o konu açılınca hep susuyor.
? "Birlikte bakalım." -> iz_dana2 ; dana.g+2 dana.a+2 danaarsiv tepki=id1
? "Bana neden yardım ediyorsun?" -> iz_dana2 ; dana.g+1 danaarsiv tepki=id2
? "Başın derde girer. Sen karışma." -> iz_dana2 ; dana.s+2 dana.a-1 tepki=id3

# iz_dana2
[tepki=id2] dana: İşe başladığım gün bana "o dosyayı sorma" dediler. O gün bugündür merak ediyorum.
[tepki=id3] dana: Derde girmekten korksam yıldız takmazdım. Fikrini değiştirirsen yerimi biliyorsun.
[tepki=id3] -> hafta_harita
Akşam arşivde iki saat kutu açtınız. Babanın dosyasının yerinde boş bir klasör vardı.
dana: Kayıt defterinde dosyayı alan kişinin adını karalamışlar. Tarihi unutmuşlar ama. Babanın öldüğü hafta alınmış.
Defterdeki tarihi bir kâğıda yazdı, kâğıdı sana verdi.
-> hafta_harita

# ask_dana
@muzik ask
dana: Nöbetteyim.
ben: Bir şarkılık.
Adımları içinden sayıyordu, dudaklarından okudun. Üçüncü turda saymayı bıraktı.
dana: Herkes bize bakıyor. Normalde ben onlara bakarım.
[is=illegal] dana: Simon'un garajında çalıştığını biliyorum. Bu gece sormayacağım. Yarın sorarım.
dana: Bana yalan söyleme. Anlarım, işim bu. Anlayınca da üzülürüm.
-> ask_soru

# ozel_dana
@bg serif_gece
@muzik plak
Dana seni gece yarısı karakola çağırdı. Üniformasını çıkarmış, masasındaki dosyaları kaldırıp iki tabak koymuştu.
dana(mutlu): Kasabada kimsenin bizi rahatsız etmeyeceği tek yer burası. Kapıyı da kilitledim.
Radyodan kısık bir şarkı geliyordu. Telsizi ilk kez kapatmıştı.
dana(uzgun): Bütün gün insanlara "sakin olun" diyorum. Sen geç kalınca ben sakin olamıyorum.
? "Ben de her siren sesinde seni düşünüyorum." -> ozel_son ; sev.r+3 guven+1 tepki=ozel_dana1
? "Telsizi kapattın. Bunu fark ettim." -> ozel_son ; guven+3 sev.r+1 tepki=ozel_dana2
? "Grant gelirse ne diyeceğiz?" -> ozel_uzak ; saygi+1 guven-1 sev.r-1 tepki=ozel_dana3

# t_ryan
[tepki=tr1] ryan: Güzel. Bu konuşma hiç olmadı.
[tepki=tr2] ryan: Sil onu. Samuel görürse on yıl anlatır.
[tepki=tr3] @tel ryan | 08.20
[tepki=tr3] ryan: Görmüşsün. Bir daha sana duygusal bir şey yazarsam ne olayım.
-> adalet_son

# t_sergi
@bg akademi
Sınav uzadı. Salondan çıkıp telefonunu açtığında iki mesaj vardı.
@tel amila | 20.40
amila: Başladık. Kapının yanında duruyorum, girince ilk beni gör diye.
@tel amila | 21.55
amila: İnsanlar gidiyor. Neredesin?
? "On dakikaya oradayım." -> sergi ; amila.g-1 iz:yalan tepki=ts1
? "Sınav yeni bitti. Koşuyorum ama yetişemeyebilirim." -> sergi ; amila.g+1 tepki=ts2
? Yazmakla vakit kaybetmem, koşarım. -> sergi ; amila.a-1 tepki=ts3

# t_grup
@bg motel
Cumartesi gecesi telefonun üst üste titredi. Üniversiteden beri aynı grup, aynı iki kişi.
@tel grup | 22.10
ryan: Fotoğraf at. Kasabayı merak ediyorum.
samuel: Önce yemek yiyor mu, onu sor.
[s_ara_yok !okudu_ryanilk] ryan: Geçen haftaki mesajımı açmamış. Fotoğrafı kaktüsle istemiştim.
? "Bir cadde, bir bar, sıfır kaktüs. Hepsi bu." -> t_grup2 ; ryan.a+1 samuel.a+1 tepki=tg1
? Caddenin fotoğrafını yollarım. "Hepsi bu." {foto:kasaba} -> t_grup2 ; ryan.a+1 samuel.a+2 tepki=tg4
? "Babamın izini arıyorum. Zor geçiyor." -> t_grup2 ; vicdan+1 ryan.g+1 samuel.g+1 tepki=tg2
? Okurum, cevap yazmam. -> t_grup2 ; ryan.a-1 samuel.a-1 tepki=tg3

# t_grup2
[tepki=tg1] ryan: Çölde sıfır kaktüs mü? Yanlış otobüse binmişsin sen.
[tepki=tg1] samuel: Barı varsa kahvesi de vardır. İdare eder.
[tepki=tg4] ryan: Bu cadde mi, otopark mı?
[tepki=tg4] samuel: Işığı güzelmiş. Alışırsın.
[tepki=tg2] samuel: Bunu yazman iyi oldu. Gece kaç olursa olsun ara.
[tepki=tg2] ryan: Gel dersen gelirim. Bu sefer şaka yapmıyorum.
[tepki=tg3] ryan: İkimizi de görmüş. Yaşıyor yani.
[tepki=tg3] samuel: Üstüne gitme. Yazmak isteyince yazar.
@telkapat
-> hafta_son

# t_anne
@bg motel
O haftanın sonunda annenden mesaj geldi. Mesaj yazmayı senden öğrenmişti, hâlâ tek parmakla yazıyordu.
@tel clara | 19.30
clara: Ekmek yaptım. Elim alışmış, yine iki kişilik yapmışım.
? "Yarısını dondur anne. Gelince yerim." -> t_anne2 ; clara.a+2 iz:soz tepki=ta1
? "Buranın ekmeği seninki gibi değil." -> t_anne2 ; clara.a+1 clara.s+1 tepki=ta2
? "Anne, babam Sandy'de ne arıyordu?" -> t_anne2 ; vicdan+1 clara.g-1 tepki=ta3
? Okurum, sonra ararım diye bırakırım. -> t_anne2 ; clara.a-1 tepki=ta4

# t_anne2
[tepki=ta1] clara: Dondurdum bile. Poşete adını yazdım, kimse yemesin.
[tepki=ta2] clara: Olmaz tabii. Ben unu iki kere eliyorum.
[tepki=ta3] Üç nokta uzun süre gidip geldi.
[tepki=ta3] clara: Bunu yazarak anlatamam. Yemeğini ye yavrum.
[tepki=ta4] @tel clara | 23.05
[tepki=ta4] clara: Okumuşsun. İyi geceler yavrum.
@telkapat
-> is_secimi

# t_polis
@bg serif_gece
Gece nöbetinde ofiste yalnızdın. Dana devriyedeydi.
@tel dana | 02.10
dana: Köprünün yanında bir kamyonet duruyor. Farları açık, içinde kimse yok.
dana: İnip bakacağım.
? "Bekle, geliyorum." -> t_polis2 ; dana.g+2 tepki=tp1
? "Plakayı yaz, kimin olduğuna bakayım." -> t_polis2 ; saygi+1 dana.s+2 tepki=tp2
? Cevap yazmam. Dana işini bilir. -> t_polis2 ; dana.g-1 tepki=tp3

# t_polis2
[tepki=tp1] dana: Gelme, indim bile. Walt'ın kamyoneti. El frenini çekmemiş, yokuştan kaymış.
[tepki=tp1] dana: Ama "geliyorum" yazman iyi oldu. Unutmam.
[tepki=tp2] Plakayı sisteme girdin. Kamyonet Walt'ındı.
[tepki=tp2] dana: Demek el frenini yine unutmuş. İnmeden öğrenmek iyi fikirdi.
[tepki=tp3] Yirmi dakika telefona baktın. Sonra ekran yandı.
[tepki=tp3] dana: Walt'ın kamyonetiymiş, el frenini unutmuş. Ben iyiyim. Sormadın ama iyiyim.
@telkapat
-> polis3

# t_illegal
@bg kasaba_gece
Simon telefonda işten hiç açık konuşmazdı. "Balık" yazdığında yükten söz ettiğini ilk hafta öğrenmiştin.
@tel silas | 21.40
silas: Yarın gece balığa gidiyoruz. 23.00'te garajda ol.
? "Oltaları ben getiririm." -> t_illegal2 ; silas.g+1 silas.a+1 tepki=ti1
? "Yarınki sevkiyatta kaç kasa var?" -> t_illegal2 ; silas.g-2 tepki=ti2
? Okurum, bir şey yazmam. -> t_illegal2 ; silas.s+1 tepki=ti3

# t_illegal2
[tepki=ti1] silas: Öğreniyorsun. Termos da getir.
[tepki=ti2] silas: Bu numarayı sil. Yenisini alacağım.
[tepki=ti2] silas: Senin yüzünden.
[tepki=ti3] Ertesi gün garajda Simon başını salladı. Cevap yazmamanı beğenmişti.
@telkapat
-> illegal3

# t_avukat
[tommyhapis] -> avukat3
@bg mahkeme
Adliyede sıranı bekliyordun. Büroya Tommy bakıyordu.
@tel tommy | 11.20
tommy: Biri geldi, avukatı soruyor. Elinde kocaman bir zarf var.
tommy: Ne diyeyim?
? "Kim olduğunu sor." -> t_avukat2 ; tommy.g+1 tepki=tv1
? "Avukat yok de." -> t_avukat2 ; tommy.a+1 tepki=tv2
? Sıram geldi, telefonu kapatırım. -> t_avukat2 ; saygi+1 tommy.a-1 tepki=tv3

# t_avukat2
[tepki=tv1] tommy: Sordum. Postacıymış.
[tepki=tv1] tommy: Zarfı aldım. Bir de kahve verdim, adam şaşırdı.
[tepki=tv2] tommy: Dedim. Postacıymış, zarfı geri götürdü.
[tepki=tv2] tommy: Önemli miydi o?
[tepki=tv3] İki saat sonra telefonunu açtın.
[tepki=tv3] tommy: Cevap vermedin, ben de içeri aldım. Postacıymış. Üç kahve içti.
@telkapat
-> avukat3

# t_ciftci
@bg ciftlik
Tarlanın öbür ucunda çalışıyordun. Cebinde telefon titredi. June evden yazıyordu.
@tel june | 16.45
june: Dedem senin çitin önünde yirmi dakika durdu. Hiçbir şey demedi.
june: Beğendi yani. Beğenmese ilk dakikada söylerdi.
? "Sen beğendin mi?" -> t_ciftci2 ; june.g+1 june.r+1 tepki=tc1
? "Fotoğrafını çekseydin, saklardım." -> t_ciftci2 ; june.a+1 tepki=tc2
? İşimi bitiririm, cevabı unuturum. -> t_ciftci2 ; saygi+1 june.a-1 tepki=tc3

# t_ciftci2
[tepki=tc1] june: Bir direk eğri. Ama evet, beğendim.
[tepki=tc2] june: Çektim. Haberi yok. Ona söylersen ikimizi de kovar.
[tepki=tc3] @tel june | 19.30
[tepki=tc3] june: Mesajı görüp yazmayan ahırı temizler. Kova kapının arkasında.
[tepki=tc3] Temizledin.
@telkapat
-> ciftci3

# t_amila
[!amilageldi] -> yan
[ask=amila] -> yan
[mesaj=engel] -> yan
@bg motel
Panayırdan iki gün sonra telefonun titredi. Amila'ydı.
@tel amila | 21.30
[mavi=aldatti] amila: Eve vardım. Yazmam doğru mu bilmiyorum. Yalnızca vardığımı bil istedim.
[!mavi=aldatti] amila: Eve vardım. Kulağımda hâlâ o akortsuz orkestra var.
? "Geldiğine sevindim." -> t_amila2 ; kafa+1 amila.a+1 amila.g+1 tepki=tm1
? "İyi ki vardın. Ama yazışmasak daha iyi." -> t_amila2 ; saygi+1 amila.s+1 amila.r-1 tepki=tm2
? Okurum, cevap yazmam. -> t_amila2 ; amila.a-1 tepki=tm3

# t_amila2
[tepki=tm1] amila: Ben de geldiğime sevindim. Kendine iyi bak.
[tepki=tm2] amila: Tamam. Bunu açık yazdığın için sağ ol.
[tepki=tm3] Mesajının altında "Görüldü" yazdı. Başka mesaj gelmedi.
@telkapat
-> yan

# t_numara
[numara] -> mavi_duvar
[!ask=yok] @bg ev_gece
[ask=yok] @bg yalniz_ev_gece
Gece 01.15'te telefonun titredi. Numara gizliydi.
@tel numara | 01.15
numara: Bu kasabada çok soru soruyorsun.
numara: Baban da çok soru sorardı.
? "Kimsin?" -> t_numara2 ; numara=sordu saygi+1
? Sabah mesajı Dana'ya gösteririm. -> t_numara2 ; numara=dana dana.g+1
? Mesajı silerim. -> t_numara2 ; numara=sildi iz:sir

# t_numara2
[numara=sordu] numara: O da bunu sormuştu.
[numara=sordu] Aradın. Telefon kapalıydı.
[numara=dana] @telkapat
[numara=dana] @bg serif
[numara=dana] dana: Kontörlü hat. Kim aldıysa nakit ödemiştir, bulamayız. Geceleri kapını kilitle.
[numara=sildi] @telsil numara
[numara=sildi] Mesaj gitti. Cümle aklında kaldı.
@telkapat
-> t_sarj

# t_sev
[ask=yok|bitti] -> yildonumu
@bg kasaba
Bir hafta sonra iş çıkışı telefonun titredi.
@tel sev | 18.10
sev: Eve gelirken ekmek alır mısın?
[ask=june] sev: Sonuncusunu kuzu yedi. Mutfağa girmiş, ben de bıraktım.
[ask=vera] sev: Bu akşam barı erken kapattım. Bir kere de evde yiyelim.
[ask=daniel] sev: Nöbetim erken bitti. Masayı kuruyorum.
[ask=dana] sev: Nöbetim bitti. Evde yalnız hardal kalmış, baktım.
[ask=amila] sev: Ben gidemem, ellerim boya içinde. Fırıncı geçen sefer kızdı.
? "Aldım bile. On dakikaya evdeyim." -> t_sev2 ; guven+1 sev.r+1 tepki=te1
? "Bu akşam geç kalacağım. Sen ye." -> t_sev2 ; sev.g+1 sev.a-1 tepki=te2
? Okurum ama işe dalar, yazmam. -> t_sev2 ; guven-1 sev.a-1 tepki=te3

# t_sev2
[tepki=te1] sev: Seni seviyorum. Ekmek için demiyorum.
[tepki=te2] sev: Tamam. Tabağını ayırırım, üstünü örterim.
[tepki=te3] @telkapat
[tepki=te3] @bg ev
[tepki=te3] Eve saat 21.00'de, elin boş girdin. Masada ekmeksiz iki tabak duruyordu.
[tepki=te3] sev(uzgun): Mesajımı okumuşsun. "Alamam" yazsan ben çıkardım.
@telkapat
-> yakinlik

# t_son
[!ryanoldu] -> hazirlik
Rehberde Ryan'ın adı hâlâ duruyordu.
@tel ryan | 04.15
? "Bu gece bitiyor. Keşke burada olsaydın." yazarım. -> t_son2 ; vicdan+1 tepki=to1
? Eski mesajlarını baştan okurum. -> t_son2 ; dost+1 tepki=to2
? Telefonu kapatırım. Önce bu iş bitecek. -> t_son2 ; saygi+1 tepki=to3

# t_son2
[tepki=to1] Mesajın altında "İletilmedi" yazdı. Silmedin.
[tepki=to2] Çoğu şakaydı. Birinde güldün, sonra gözlerin doldu.
[tepki=to3] Ekran karardı. Yola baktın.
@telkapat
-> hazirlik
# vic_bar
@ch Bölüm 11 | Kane'in Kocası
@bg bar
@kisi kane
Mady o gece erken çıkmıştı, barı Tommy kapatıyordu. Köşedeki masada Kane kocasıyla konuşuyordu. Daha doğrusu Kane konuşuyordu.
kane: Yine kravat takmamışsın. İnsanlar seni görünce benim adımı hatırlıyor. Düzgün dur.
Eldivenlerini giydi ve çıktı. Arkasına bakmadı.
@kisi lydia
Kocası yakasının düğmesini açtı, ilk kez nefes aldı sanki. Bardağında iki yudum viski kalmıştı. Kasabada herkesin tanıdığı ve kimsenin konuşmadığı adam.
lydia: Lydia Kane. Karım her akşam yemekte senden söz ediyor. Kimseden bu kadar söz etmezdi.
ben: Umarım iştahını kaçırıyorumdur.
lydia(mutlu): Yıllardır o masada olan en güzel şey bu.
lydia(uzgun): Bu kasabada herkes yolumu kesip karımı sorar. Sen ilk kez yanıma oturdun.
? "O zaman sen anlat. Gece uzun." -> vic_anlat ; lydia.g+2 lydia.a+1
? Elimi elinin üstüne koyarım. -> vic_el ; lydia.r+3
? "Karın hakkında ne biliyorsun?" -> vic_bilgi ; saygi+1 delil lydia.g+2
? "Evine git. Geç oldu." -> vic_git ; lydia.s+1 lydia.r-1

# vic_git
Başını salladı. Bardağını tezgâha kendi götürdü, parasını kendi ödedi.
lydia: Haklısın. Geç oldu. Aslında yıllardır geç.
-> lydia_son

# vic_anlat
Önce havadan söz etti. Sonra güllerden. Üçüncü yudumda sesi değişti.
lydia: Eskiden dans ederdim. Kötü ederdim ama ederdim. Kane "insanlar bakıyor" dedi, bıraktım.
lydia(uzgun): Eskiden başka bir işim de vardı. Bir gece bir kâğıda imza attım. O geceden beri kendi sesimi pek duymuyorum.
? "Şimdi kimse bakmıyor." Elinden tutup kaldırırım. -> vic_dans ; lydia.r+3
? "O kâğıtta ne yazıyordu?" -> vic_kagit ; lydia.g+1 lydia.q+1 vickagit
? "Dinledim. Yarın yine anlatırsın." Kalkarım. -> lydia_son ; lydia.g+3 lydia.a+2 lydiadost

# vic_dans
Tommy radyonun sesini açtı ve arkasını döndü. Belindeki el önce havada kaldı, izin bekledi. Yaklaştın.
İki kere ayağına bastı. İkisinde de özür diledi, üçüncüsünde güldü.
lydia(mutlu): Unutmamışım. Hâlâ kötüyüm.
Şarkı bitti. İkiniz de geri çekilmediniz.
-> vic_araba

# vic_kagit
Bardağını çevirdi. Cevap verecek gibi oldu, vermedi.
lydia(uzgun): Bir gün söyleyeceğim. Bu gece söylersem bir daha yanıma oturmazsın.
Sesinde korku vardı. Karısından değil, senden korkuyordu.
-> vic_araba

# vic_el
Elini çekmedi. Parmakları kıpırdadı, sonra seninkileri tuttu. Dikkatle, kırılacak bir şey tutar gibi.
lydia(uzgun): Elin sıcak. Bunun nasıl bir şey olduğunu unutmuşum.
-> vic_araba

# vic_bilgi
lydia: Her şeyi. Hangi varil, hangi gece, hangi yargıç. Bana hiç bakmadığı için hep dinledim.
Peçeteye bir liste yazdı. Kalemi bırakırken eli durdu.
lydia(uzgun): Bir şey daha var. Onu yazamam. Onu bir gün yüzüne söylemem gerekecek.
@set ip_lydia s_lydia_bilgi
? Peçeteyi alırım. "Teşekkür ederim." -> lydia_son ; lydiadost lydia.s+2
? "Yağmur başladı. Beni bırakır mısın?" -> vic_araba ; lydia.r+2

# vic_araba
@bg kasaba_gece
@kisi lydia
Seni eve bırakacaktı. Motelin önünde yağmur bastırdı, arabayı kenara çekti. Motoru kapatmadı. Sen de inmedin.
[!ask=yok] Telefonun cebinde bir kere titredi. {sev} nerede olduğunu soruyordu.
lydia: İnmen gerek. Çünkü inmezsen seni öpeceğim. Bir daha da eski hâlime dönemem.
? İnmem. Yakasından tutup kendime çekerim. -> vic_opus ; vicdan-1 lydiagece lydia.r+4
? "Bir oda tut. Yalnız konuşuruz." -> vic_konus ; lydia.g+2 lydia.r+1
? Yanağından öper, arabadan inerim. -> vic_yanak ; vicdan+1 lydia.g+2 lydia.r-1

# vic_yanak
Farları sen köşeyi dönene kadar yandı. Arkana baktığında hâlâ oradaydı, elini yanağına koymuştu.
-> lydia_son

# vic_opus
Öpüşü önce kibardı. Sonra kibar olmayı unuttu. Cam buğulandı, korna bir kere çaldı, ikiniz de güldünüz.
lydia(mutlu): Dirsek. Benim dirseğim. Bağışla.
-> vic_oda

# vic_konus
@bg motel
@kisi lydia
On iki numaralı odada iki plastik bardak ve yarım şişe viski vardı. O sandalyeye oturdu, sen yatağın kenarına. Saatlerce konuştunuz.
Sana çocukken gemi kaptanı olmak istediğini anlattı. Hayatında üç kere deniz görmüştü.
lydia: Saat iki olmuş. Artık gitmem gerek. Söylüyorum ama ayaklarım duymuyor.
? "Duymasınlar." Kalkar, onu öperim. -> vic_oda ; vicdan-1 lydiagece lydia.r+4
? "Kal. Ama yalnız uyuyalım." -> vic_saril ; lydiagece lydia.g+3 lydia.r+1
? Paltosunu uzatırım. "İyi geceler." -> vic_yanak ; vicdan+1 lydia.g+3 lydia.r-1

# vic_oda
@bg motel
@kisi lydia
On iki numaralı oda. Klima inliyordu. Kazağını düzgünce katlayıp sandalyeye koydu. Elleri titriyordu.
lydia: Yıllardır kimse bana dokunmadı. Acele edersem bağışla.
[kapali] Işığı söndürdün. O gece iki kişi de yalnız uyumadı.
[kapali] -> vic_sabah
Gömleğinin düğmesi takıldı. Sen açtın. Göğsündeki kır tüylere parmaklarını değdirince gözlerini kapattı.
lydia(uzgun): Böyle dokunma. Alışırım.
@bg sahne_ask_motel
@muzik ask
Alıştı. Seni kendine çektiğinde artık titremiyordu.
? "Acele etme. Sabaha kadar vaktimiz var." -> vic_yavas ; lydia.r+2 lydia.g+1
? "Bu gece kibar olma." -> vic_hizli ; lydia.r+3
? "Yalnız sarılalım. Gerisi kalsın." -> vic_saril ; lydia.r-2 lydia.g+3

# vic_yavas
@kisi yok
Ne istediğini sordu. Önce utandın, sonra tek tek söyledin. Söylediğin her şeyi yaptı, bazılarını iki kere.
lydia: Bana söyle. Sesini duymak istiyorum.
Söyledin. Sonra kelimelerin bitti, yalnız adı kaldı. Geldiğinde onu iki elinle tutuyordun.
lydia(mutlu): Bir daha söyle. Adımı bir daha öyle söyle.
-> vic_iki

# vic_hizli
@kisi yok
Kibarlığı sandalyede, kazağının yanında kaldı. Seni kaldırıp duvara yasladı. Tablo düştü, ikiniz de bakmadınız.
ben: Ne istediğini söyle.
lydia: Seni. O bara ilk girdiğin günden beri. Her gece.
Yan odadan biri duvara vurdu.
lydia(mutlu): Vursun. Yıllardır ilk kez gürültü yapıyorum.
-> vic_iki

# vic_saril
@bg motel
@kisi yok
@set s_lydia_saril
Bir kere öptü seni, uzun uzun. Sonra yanına uzandı ve kolunu nereye koyacağını bilemedi. Sen gösterdin.
lydia(uzgun): Aynı evde ayrı odalarda uyuyoruz. Birinin nefesini duymayı unutmuşum.
Biraz ağladı. Bir şey sormadın. Uyuyana kadar elini bırakmadın.
-> vic_sabah

# vic_iki
@kisi yok
Lambayı yeniden yaktı. Yüzünü görmek istiyordu.
lydia(mutlu): Yaşlı bir adamım. Birazdan uyumam gerekir. Ama canım hiç uyumak istemiyor.
? "Uyutmam zaten. Sıra bende." -> vic_sabah ; lydia.r+3 tepki=vi1
? "Gel. Bu kez yavaş yavaş, baştan." -> vic_sabah ; lydia.r+2 lydia.g+1 tepki=vi2
? "Biraz böyle duralım." -> vic_sabah ; lydia.g+2 tepki=vi3

# vic_sabah
[tepki=vi1] Onu sırtüstü yatırdın. Ellerini nereye koyacağını bilemedi, sen koydun. Her yavaşladığında adını söyledi, sonunda yalvardı.
[tepki=vi1] lydia(mutlu): Geldim. Sen beni öldüreceksin. Güzel bir ölüm ama.
[tepki=vi2] Bu kez hiç acele etmediniz. Aynı anda gülmeye başladınız, aynı anda sustunuz. Yağmur dinmişti, siz dinmemiştiniz.
[tepki=vi3] Başını göğsüne koydun. Kalbi genç bir adamınki gibi atıyordu. "Duyuyor musun?" dedi. Duyuyordun.
@bg motel
@kisi lydia
Sabaha karşı ışık perdeden sızdığında uyuyordu, ilk kez kaşları çatık değildi.
[!ask=yok] Telefonunda gece gelmiş bir mesaj vardı.
[!ask=yok] @tel sev | 00.40
[!ask=yok] sev: Kapıyı kilitlemedim.
@telkapat
[!ask=yok] @set aldattin
[!ask=yok] @olay iz:ihanet | Lydia Kane'le bir gece geçirdin.
[ask=yok yemin] Yeminin geldi aklına. Âşık olmayacaktın. Bu aşk mıydı, bilmiyordun. Tehlikeli olduğunu biliyordun.
[ask=yok !yemin] Bu aşk mıydı, bilmiyordun. Tehlikeli olduğunu biliyordun.
@kisi lydia
lydia(uzgun): Kane öğrenirse bana bağırmaz bile. Hesabı sana keser. Bunu dün söylemeliydim.
[ask=yok] -> lydia_son
Sonra yeniden uykuya daldı. Eve dönmeden önce odaya baktın. Üstünde ona ait hiçbir şey kalmamalıydı.
@oyun ara | Odayı topla | Işık yakamazsın, uyanır. Feneri gezdir, süre bitmeden dört eşyayı bul ve üstlerine bas. | temizcikti | | kaybet
[temizcikti] Küpesi ceketinin cebine düşmüştü. Aldın, komodinin üstüne bıraktın. Aynaya baktın, sana hiçbir şey söylemedi.
[!temizcikti] Dışarıda bir araba kapısı çarptı. Acele çıktın. Bir şeyi unuttuğun hissi yol boyunca peşini bırakmadı.
-> aldat_secim

# vic_konak
@bg konak
@muzik ask
@kisi lydia
Ev karanlıktı. Merdivenin başında bekliyordu. Kollarını sıvamıştı, ayakları çıplaktı. Bu kez elleri titremiyordu.
lydia(mutlu): O gece bana neyi unuttuğumu hatırlattın. Bu gece sıra bende.
[kapali] Seni elinden tutup karanlık koridora çekti. Kapı arkanızdan kapandı.
[kapali] -> yasak_far
İkinci basamakta öptü seni. Beşincide ayakkabıların, yedincide kemeri kaldı. Merdiven ikinizi de ele verecek kadar gıcırdadı.
Seni yatak odasına değil, Kane'in çalışma odasına götürdü. Şömine yanıyordu.
lydia: Bu odaya yıllardır kapıyı çalmadan girmedim.
@kisi yok
Kapıyı ayağıyla kapattı. Çalmamıştı.
? "O zaman beni onun masasına oturt." -> vic_masa ; lydia.r+3 vicdan-1
? Onu koltuğa iter, kucağına otururum. -> vic_koltuk ; lydia.r+2
? "Burada değil. Bu oda onun." Halıya çekerim. -> vic_hali ; lydia.r+2 lydia.g+2

# vic_masa
@kisi yok
Tapular, haritalar, su sözleşmeleri yere saçıldı. Seni masanın üstüne oturttu ve dizlerinin arasında durdu.
lydia(mutlu): Bu masada yıllardır bana söz düşmedi. Bu gece sen konuş. Ne istediğini söyle.
Söyledin. Sesin yükselince eliyle ağzını kapattı, avucunu ısırdın. Masa duvara iki karış yaklaşmıştı.
-> yasak_far

# vic_koltuk
@kisi yok
Boynunun kenarını öptün, nefesi kesildi. Acele etmesine izin vermedin, her kıpırdadığında durdun.
lydia: Bana ne yaptığını biliyor musun?
ben: Evet. Otur ve dayan.
Dayanamadı. Alnını omzuna bastırdı, sesini orada sakladı.
-> yasak_far

# vic_hali
@kisi yok
Şöminenin önünde birbirinize sokuldunuz. Işık yüzündeki bütün çizgileri gösteriyordu. Hepsini tek tek öptün.
lydia(uzgun): Böyle yapma. Böyle olunca bu evden çıkmak istiyorum.
ben: Çık o zaman.
Cevap vermedi. Sana öyle sarıldı ki cevap buydu. Bir süre o evin kime ait olduğunu unuttunuz.
-> yasak_far

# vic_yuz
@bg kasaba_gece
@kisi lydia
O gece Lydia kilisenin basamaklarında bekliyordu. Dizinin üstünde eski bir şerif yıldızı vardı.
[lydiagece] lydia(uzgun): Öğrendin. Yüzünden belli. Bana öyle bakılmasını yıllardır bekliyordum. Yalnız senden beklemiyordum.
[!lydiagece] lydia(uzgun): Carter. Bunu Simon'dan duydun, biliyorum. Bir de benden duy.
[vicimza] ben: Raporun ikinci sayfasını buldum. Altında senin imzan vardı. Söylemeni bekledim.
lydia: O gece Kane eve geldi, ellerini yıkadı ve bana "yaz" dedi. Göğsünde kurşun olan bir adama "kaza" yazdım.
lydia(uzgun): Şeriftim. O da karımdı. Karımı seçtim.
[vickagit] lydia(uzgun): Barda sorduğun kâğıt buydu.
[lydiagece] ben: Bana dokunurken de biliyordun.
[lydiagece] lydia(uzgun): Biliyordum. Söylesem giderdin. Söylemedim, çünkü gitme istedim. Bu da benim ikinci suçum.
? "Bunu mahkemede söyle. O zaman yüzüne bakarım." -> vic_yuz2 ; vicdan+1 saygi+1 lydia.s+3 vicaf=mahkeme
? "Seni affetmek istiyorum. Ama bugün değil." -> vic_yuz2 ; vicdan+1 lydia.g+3 vicaf=zaman
? Yıldızı elinden alır, yere atarım. -> vic_yuz2 ; saygi+1 lydia.r-2 lydia.g-1 vicaf=yildiz
? "Bana borçlusun. Karına yanlış saat vereceksin." -> vic_yuz2 ; vicdan-1 saygi+2 lydia.q+2 vicaf=kullan plan

# vic_yuz2
[vicaf=mahkeme] lydia: Söyleyeceğim. On üç yıldır her sabah o cümleyi tıraş olurken çalışıyorum.
[vicaf=zaman] lydia(uzgun): Beklerim. Beklemekte iyiyimdir. Tek iyi olduğum şey bu.
[vicaf=yildiz] Yıldız basamaklardan yuvarlandı. Almak için eğilmedi.
[vicaf=yildiz] lydia(uzgun): Orada kalsın. On üç yıldır zaten benim değildi.
[vicaf=kullan] lydia: Veririm. Bana inanır, çünkü beni hiç dinlemez. Yanlış söylediğimi fark etmez.
[vicaf=kullan] Bunu senin için yapıyordu. Bilerek kullandın. İkiniz de biliyordunuz.
-> kane_masa

# vic_karar
@bg kasaba
@kisi lydia
Duruşmadan bir hafta önce Lydia seni kilisenin arkasında bekledi. Elinde boş bir rapor kâğıdı vardı.
lydia: Savcı beni tanık istiyor. Karımı anlatırsam kendi imzamı da anlatırım. Ev gider, belki ben de giderim. Ne yapayım?
[vicaf=mahkeme] lydia: Sana söz vermiştim. Yine de senden bir kere daha duymak istedim.
? "Konuş. Ben ön sırada otururum." -> vic_tanik ; lydiatanik=evet lydia.g+3 vicdan+1
? "Bunu ben seçemem. Hayatında ilk kez sen seç." -> vic_tanik ; lydiatanik=kendi lydia.s+4
? "Git. Bu gece sınırı geç." -> lydia_karar2 ; lydiatanik=kac lydia.a+3 vicgitti=kart
? "Savcıya adını ben verdim. Sen de içeri gireceksin." -> vic_sat ; saygi+1 vicdan-1 lydiatanik=hapis lydia.r-6 lydia.g-6

# vic_tanik
@bg mahkeme
@kisi lydia
İki saat konuştu. Boş kâğıdı kürsüde doldurdu: "Ölüm sebebi: kurşun. Eski yazan: ben."
Kane ona bir kere baktı. Kocası ona değil, sana bakıyordu.
Kane ömür boyu hapis aldı. Lydia'ya iki yıl verdiler, doğruyu kendi söylediği için ertelediler.
-> vic_veda

# vic_sat
@kisi lydia
Bir süre yüzüne baktı. Kızmadı. Kızsa daha kolay olurdu.
lydia(uzgun): Haklısın. Yalnız... bunu bana sen söyledin ya. Kane olsa başkasına söyletirdi. Teşekkür ederim.
Kane ömür boyu hapis aldı. Kocası dört yıl. Mahkemeden çıkarken arkasına bakmadı. Sen baktın.
-> anne_gelir

# vic_veda
@bg otobus
@kisi lydia
Her şey bittikten sonra Lydia seni otobüs durağında bekledi. Elinde iki bilet vardı.
lydia: Denizin kenarında bir kasaba varmış. Beni kimse tanımıyormuş. İki bilet aldım. Birini geri verebilirim, sordum.
[ask=june|vera|daniel|dana|amila] Evde seni bekleyen biri vardı. İkiniz de bunu biliyordunuz.
[vicaf=kullan] lydia(uzgun): Beni kullandın, biliyorum. Yine de sormazsam ömrüm boyunca merak ederim.
? "Geri verme. Geliyorum." -> son_victor ; son=victor lydia.r+5 lydia.g+2
? "Sen git. Bana bir kart yolla." -> vic_kart ; lydia.g+2 vicgitti=kart
? "Seni babam için affettim. Kendim için affedemem." -> vic_kart ; vicdan+1 saygi+1 lydia.s+3 vicgitti=red

# vic_kart
[vicgitti=kart] lydia(mutlu): Yollarım. Üstünde deniz olan bir tane.
[vicgitti=red] lydia(uzgun): Bu bile hak ettiğimden fazla.
Otobüs kalktı. İkinci koltuk boştu. Paltosunu oraya koyduğunu gördün.
-> anne_gelir

# son_victor
[ask=june|vera|daniel|dana|amila] @bg ev
[ask=june|vera|daniel|dana|amila] Valizini {sevin} önünde topladın. Gizlemedin.
[ask=june|vera|daniel|dana|amila] sev(uzgun): Onunla mı?
[ask=june|vera|daniel|dana|amila] ben: Evet.
[ask=june|vera|daniel|dana|amila] sev(kizgin): En azından bu kez kapıdan çıkıyorsun.
[ask=june|vera|daniel|dana|amila] @olay sev.g-6 sev.a-4 | Lydia'yla gitmek için onu bıraktın.
[ask=june|vera|daniel|dana|amila] @set ask=bitti
@bg otobus
@kisi clara
Otobüsü beklerken anneni aradın. Bunu senden duymasını istedin.
clara(uzgun): Babanın raporuna "kaza" yazan adamla mı?
ben: Evet. Doğrusunu da o yazdı.
clara(uzgun): Anlamıyorum. Belki bir gün anlarım. Yemek yedin mi?
@muzik ask
@kisi lydia
Kasaba camdan sizi izledi. Bir perde kapandı, bir perde açıldı. Pete el salladı, sonra kime el salladığını görüp elini indirdi.
lydia: Arkana bakmayacak mısın?
ben: Baktım. Yeter.
@off
İki yıl sonra küçük bir limanda eski bir tekneniz vardı. Adını o koydu: "Doğrusu."
Bazı sabahlar babanın adını sen söylersin, bazı sabahlar o söyler. İkiniz de o ismin yanından sessizce geçmezsiniz.
lydia(mutlu): Eskiden denizi üç kere görmüştüm. Artık her sabah görüyorum ve kimse "geç oldu" demiyor.
-> epilog
`;

// Telefondan sonradan yazılan cevaplar: @mesaj adı -> son: bu sahneden sonra cevap yazılamaz; sec: [cevap, etkiler, karşılığı]
const CEVAPLAR = {
  vardin: { son: "hafta_son", sec: [
    ["Evet.", "clara.g+1", "Tamam yavrum. Bu bana yeter."],
    ["Vardım. Burası küçük ama sessiz.", "clara.a+1 clara.g+1", "Sessiz iyidir. Yemeğini ye, kapını kilitle."],
    ["Vardım. Geç yazdım, kusura bakma.", "clara.a+1 vicdan+1", "Olsun. Yazdın ya."]] },
  ryanilk: { son: "t_grup", sec: [
    ["Yaşıyorum. Kaktüs bulursam ilk sana yollarım.", "ryan.a+1", "Bulamazsan taş yolla. Taşa da razıyım."],
    ["Yaşıyorum. Telefonu bilerek kapattım, kafamı topluyordum.", "ryan.g+1", "Topla. Ama bir dahakine haber ver, meraktan öldük."]] }
};

const ENDINGS = {
  serif:   ["Şerif Carter", "Adını silmek istediler. Kasaba o adı şerif yaptı."],
  nobet:   ["Son Nöbet", "Kasabayı kurtardın. Kendini değil."],
  kirli:   ["Kirli Rozet", "Hayaline ulaştın, fiyatı hayalindi."],
  yumruk:  ["Demir Yumruk", "Kasabayı kurtardın. Kasaba senden korkuyor."],
  temiz:   ["Temiz Sayfa", "Hata yaptın, sonra adını koydun."],
  saygin:  ["Kendi Çapında", "Büyümedin, eğilmedin, saygı gördün."],
  kral:    ["Yalnız Kral", "Her şey senin. Başka kimse yok."],
  hapis:   ["Demir Kapı", "Özgürlüğünü verdin, dostunu vermedin."],
  kostebek:["İki Telefon", "Doğru iş, yanlış dosta."],
  adalet:  ["Adaletin Sesi", "Diploma sonunda valizden çıktı."],
  seytan:  ["Şeytanın Avukatı", "Davayı kazandın, salonu kaybettin."],
  toprak:  ["Kendi Toprağın", "Kendi kuyun, kendi suyun."],
  kuyu:    ["Kuruyan Kuyu", "Cebin dolu, durak boş."],
  kan:     ["Kan Borcu", "Baban tetiği çekmezdi."],
  bosyatak:["Boş Yatak", "Herkes adını biliyor. Evde seslenen yok."],
  ihanet:  ["İkinci İhanet", "Üç kilit taktın, içeride tek kaldın."],
  montana: ["Eve Dönüş", "Sofrada artık boş tabak yok."],
  victor:  ["İki Bilet", "Kasaba sizi konuştu. Siz denizi dinlediniz."]
};
if (typeof module !== "undefined") module.exports = { STORY, ENDINGS, CEVAPLAR };
