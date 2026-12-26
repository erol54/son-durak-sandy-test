/* Oyunda gösterilen güncelleme notları: [sürüm, tarih, başlık, maddeler], en yenisi başta */
const YENILIK = [
 [
  "3.17.1",
  "26 Aralık 2026",
  "Mesajlara cevap",
  [
   "Annenin ve Rory’nin ilk gece attığı mesajlara artık telefondan cevap yazabiliyorsun. Karşılık da veriyorlar.",
   "Cevap yazmazsan ya da geç kalırsan annen bunu hatırlıyor.",
   "Telefonu yan tutunca mesaj penceresi artık ekrana sığıyor, alttaki düğmeler görünüyor."
  ]
 ],
 [
  "3.17.0",
  "25 Aralık 2026",
  "Mini oyunlar",
  [
   "Kritik anlara mini oyunlar geldi. Sonucu artık şans değil, sen belirliyorsun.",
   "Laura’yla ya da Victor’la motelde kaldığın gecenin sabahı eşyalarını karanlıkta topla. Toplarsan evde yakalanmazsın, toplayamazsan küpe cebinden çıkar.",
   "Kimse duymadan yürü, nefesini tut, kapıyı zamanında kilitle: gizli buluşmada, konakta ve sevgilini takip ederken.",
   "Depo kilidini ve kasayı aç, giden kamyonun plakasını aklında tut.",
   "Kazanınca da kaybedince de hikâye başka yola giriyor: yeni sahneler ve yeni seçimler eklendi.",
   "İstemeyen Ayarlar’dan “Mini oyunlar”ı kapatabilir."
  ]
 ],
 [
  "3.16.0",
  "25 Aralık 2026",
  "2K ve 4K ekran",
  [
   "2K ve 4K ekranlarda yazılar, telefon, düğmeler, menüler ve karakterler artık ekranla birlikte büyüyor.",
   "Ayarlar’a “Ekran boyutu” eklendi: Otomatik, 1080p, 2K ve 4K.",
   "Bütün arka planlar 2K çözünürlükte yeniden hazırlandı, daha keskin.",
   "Logan’ın üniformalı resmi yenilendi: kolları ve armaları düzgün, beş saç renginde de var.",
   "Doktor Daisy’nin resmi yenilendi, artık gülen, şaşkın, kızgın ve üzgün hâlleri de var.",
   "İçinde insan olan sahne resimleri yenilendi: yüzler ve saçlar net, karanlık resimler daha aydınlık."
  ]
 ],
 [
  "3.15.1",
  "25 Aralık 2026",
  "Güncelle düğmesi",
  [
   "Bir karakter hakkında yeni bir şey öğrendiğinde bildirim artık o kişi karşındayken çıkıyor. Laura’yla konuşurken Logan’ın bildirimi gelmiyor.",
   "Güncellemeye “Sonra” dersen ana ekranda “Güncelle” düğmesi kalıyor. Hakkında bölümünden de yeni sürüm olup olmadığına bakabilirsin.",
   "Ertelenen güncelleme artık tekrar tekrar inmiyor."
  ]
 ],
 [
  "3.15.0",
  "25 Aralık 2026",
  "Laura ve Victor",
  [
   "Kadınla başlayan yeni oyunlarda kötü karakter artık Laura Keller. Madenin sahibi o, kasabayı da o yönetiyor.",
   "Kocası Victor ile yakınlaşabilirsin: bar, motel gecesi, gece mesajları, konakta gizli buluşma. Hepsi senin seçimin.",
   "Victor babanla ilgili bir sır saklıyor. Affetmek, kullanmak, mahkemeye çıkarmak ya da yanında gitmek sana kalmış.",
   "Yeni bir son eklendi: “İki Bilet”. Toplam 18 son var.",
   "Laura ve Victor için yeni ifade resimleri. Erkekle oynanan hikâye aynı.",
   "Yarım kalan kadın oyunların eski hikâyeyle sürer, yenisi yeni oyunda başlar."
  ]
 ],
 [
  "3.14.2",
  "25 Aralık 2026",
  "Karakterler eski hâlinde",
  [
   "Karakterler eski gerçekçi resimlerine döndü.",
   "Çizgi roman hâlleri silinmedi. Ayarlar’daki “Karakterler” seçeneğinden geçebilirsin.",
   "Yeni arka planlar aynı kaldı."
  ]
 ],
 [
  "3.14.1",
  "25 Aralık 2026",
  "Daha net arka planlar",
  [
   "Bütün mekânlar yeniden hazırlandı. Gökyüzündeki lekeler, siyah topaklar ve bozuk çizgiler gitti.",
   "Dağlar, pencereler ve eşyalar artık net, ışık daha doğal.",
   "Mezarlık ve Montana’daki amirin odası yeni resimleriyle geldi."
  ]
 ],
 [
  "3.14.0",
  "25 Aralık 2026",
  "Her yerin kendi görünüşü",
  [
   "Los Angeles’taki ev artık Sandy’deki eve benzemiyor. Montana’da okursan pencereden karlı dağlar görünüyor.",
   "Yeni mekânlar: Rory’nin evi, yurt salonu, arşiv, Montana’daki amirin odası, mezarlık, motel girişi, tek kişilik ev ve yatak odası.",
   "Mavi duvarlı evin duvarı artık gerçekten mavi."
  ]
 ],
 [
  "3.13.0",
  "25 Aralık 2026",
  "Çizgi roman görünümü",
  [
   "Oyunun bütün resimleri çizgi roman tarzında yeniden çizildi: karakterler, ifadeler, mekânlar ve özel sahneler.",
   "Eski gerçekçi resimler de duruyor. Ayarlar’daki “Görünüm” seçeneğinden istediğin zaman geçebilirsin.",
   "Hikâye, seçimler ve kayıtlar aynı."
  ]
 ],
 [
  "3.12.1",
  "25 Aralık 2026",
  "Eski kayıt düzeltmesi",
  [
   "Kadınla oynarken fırtına gecesinde kalan eski kayıtlar artık açılıyor."
  ]
 ],
 [
  "3.12.0",
  "25 Aralık 2026",
  "Kadın oyuncuya üç yeni sevgili",
  [
   "Kadınla oynarken üç yeni sevgili adayı var: barın sahibi Mason, genç polis Dean ve Will’in oğlu Jake.",
   "Üçüyle de dans, ilk gece, ev hayatı, gizli ilişki, ayrılık, hamilelik, teklif, düğün ve son bölümler oynanabiliyor.",
   "Mason, Dean ve Jake için ifade resimleri eklendi. Dean görevde üniformalı, evde sivil.",
   "Kadınla oynarken Maggie, Denise ve Jess’in yerine bu üçü geliyor. Erkekle oynarken hiçbir şey değişmedi."
  ]
 ],
 [
  "3.11.1",
  "25 Aralık 2026",
  "Denise’in sivil hâli",
  [
   "Denise evde, buluşmalarda ve düğünde artık sivil kıyafetle görünüyor. Üniforması yalnız görevde.",
   "Sivil Denise için mutlu, üzgün, kızgın ve şaşkın resimleri eklendi.",
   "Denise ve Şerif Grant artık gülümseyebiliyor."
  ]
 ],
 [
  "3.11.0",
  "25 Aralık 2026",
  "Şerif Grant ve Denise",
  [
   "Yeni karakter: Şerif Grant. Babanla ilgili eski bilgileri artık o veriyor.",
   "Denise genç bir polis ve senin ortağın. Babanın dosyasını seninle birlikte araştırıyor.",
   "Denise artık sevgili olabilir. Panayırda dans, ilk gece, ev hayatı, gizli ilişki, teklif, düğün ve son bölümler ona göre yazıldı.",
   "Denise zor açılan biri. Onu acele ettirmek güvenini düşürür.",
   "Denise ve Grant için üzgün, kızgın ve şaşkın resimleri eklendi.",
   "Eski kayıtlar çalışır. Şerifle olan ilişkin Grant’e de geçer."
  ]
 ],
 [
  "3.10.2",
  "25 Aralık 2026",
  "Keller’ın resmi",
  [
   "Keller’ın kesik kolu tamamlandı, omzundaki leke temizlendi.",
   "Denise’in geçmişi genç hâline uyduruldu."
  ]
 ],
 [
  "3.10.1",
  "25 Aralık 2026",
  "Kim neyi biliyor?",
  [
   "Karakterler artık yalnız gördükleri ya da sonradan öğrendikleri şeyler için puan verip alıyor. Yanında olmayan biri “bunu hatırlayacak” demiyor.",
   "Valiz sahnesinde annen yanında olduğu için tepki veriyor. Aile resmi altta kalırsa üzülüyor, gönlünü alabiliyorsun.",
   "Alma, Rory ve Sebastian resimlerini sakladığını panayırda öğreniyor. Benzer altı sahneye de haberin nasıl ulaştığı eklendi.",
   "Logan’ın kesik duran kolu tamamlandı. Denise’in yeni resmi kondu."
  ]
 ],
 [
  "3.10.0",
  "25 Aralık 2026",
  "Fotoğraflı ve gizli mesajlar",
  [
   "Mesajlarda artık fotoğraf var. Sana fotoğraf geliyor, bazı yerlerde sen de yolluyorsun. Üstüne basınca büyüyor.",
   "Gizli ilişkilerde evdeyken mesaj geliyor. Silmezsen sevgilin görebilir, silersen o da fark edebilir.",
   "Telefon düğmesinden istediğin konuşmayı silebiliyorsun. Silinen geri gelmez.",
   "Yedi yeni mesajlaşma ve telefondan yakalanma sahnesi eklendi.",
   "Sevişme sahnelerindeki konuşmalar daha açık. Herkes kendi karakterine göre konuşuyor, sonunda yeni seçimler var. Ayarlar’dan “Cinsellik sahneleri” kapalıysa görünmez."
  ]
 ],
 [
  "3.9.0",
  "25 Aralık 2026",
  "Telefon, saç rengi ve yakınlık",
  [
   "Oyuna telefon geldi. Mesaj gelince telefon ekranı açılıyor, cevabını kendin seçiyorsun.",
   "Cevap yazmazsan \"Görüldü\" kalıyor ve karşındaki bunu unutmuyor.",
   "14 yeni mesajlaşma eklendi. Hikâyede düz yazıyla geçen eski mesajlar da telefona taşındı.",
   "Üstteki Telefon düğmesinden eski konuşmaları okuyabiliyorsun. Kırmızı nokta okunmamış mesaj demek.",
   "Lise sonunda saç rengini seçiyorsun: mavi, kızıl, yeşil, siyah ya da kendi rengin. Resimler ve konuşmalar seçimine uyuyor. İlk aşkının saçı hep mavi.",
   "Karakterler yakınlıkta birbirine benzemiyor. Kimi çok ateşli, kimi çekingen. Geri çevirince ya da acele edince her biri başka tepki veriyor.",
   "Sevişme sahnelerine yeni seçimler eklendi, hepsinde durabilirsin. Ayarlar’dan “Cinsellik sahneleri” kapatılırsa sahne kararır, hikâye sabahtan sürer."
  ]
 ],
 [
  "3.8.0",
  "25 Aralık 2026",
  "Seçimler gerçekten sayılıyor",
  [
   "Oyundaki bütün seçimler baştan kontrol edildi. Karşılıksız kalan cevaplara yeni konuşmalar yazıldı.",
   "Sevişme sahneleri artık zorunlu değil. Hepsinde geri çevirebiliyorsun. Aşk puanı biraz düşüyor ama karşındaki kararına uyuyor.",
   "Sevgilin öğrenene kadar aldatma ve yalan güveni düşürmüyor. Öğrendiğinde düşüyor. Kendin söylersen daha az düşüyor.",
   "Telefonu kapatıp ilk aşkını dinlersen sana gerçekten anlatıyor.",
   "Güncelleme notları oyuna eklendi."
  ]
 ],
 [
  "3.7",
  "25 Aralık 2026",
  "Yeni adlar, yeni resimler",
  [
   "Yan karakterlerin adları değişti, artık herkeste aynı.",
   "Soyadını kendin yazabiliyorsun. Hikâyedeki bütün yazılar ona göre değişiyor.",
   "\"İlk aşkın\" sorusu kalktı. Erkek ya da kadın seçip başlıyorsun.",
   "33 karaktere \"Kimdir?\" bölümü geldi. Tanıdıkça açılıyor.",
   "Yakınlaşma sahnelerine altı gölgeli resim eklendi.",
   "Bardaki video kalktı, yerine yüz ifadeleri değişen resim geldi.",
   "Bozuk duran yüzler ve resim kenarları düzeltildi.",
   "Yeni ayarlar: okunanı hızlı geçme, sesi kapatma, kaydı başka cihaza taşıma, ilerlemeyi silme.",
   "Ana menüye \"Nasıl oynanır\" ve \"Hakkında\" eklendi."
  ]
 ],
 [
  "3.6",
  "25 Aralık 2026",
  "Toparlanan hikâye",
  [
   "Hikâye metni baştan sona okundu, havada kalan ve anlaşılmayan sözler düzeltildi.",
   "Haksız yere puan kaybettiren seçimler düzeltildi. Yaralanan annene gittiğin için dostun artık sana kırılmıyor."
  ]
 ],
 [
  "3.5",
  "24 Aralık 2026",
  "Telefonda da oynanıyor",
  [
   "Android uygulaması geldi. Oyun telefonda kendiliğinden yan dönüyor.",
   "Karakterler her telefon ekranına sığıyor, konuşan iki kişi yan yana duruyor.",
   "Sonlar uzadı ve son kararlarını sen veriyorsun.",
   "Dört mesleğe de yeni sahneler eklendi.",
   "Paran artık seçimlerde işe yarıyor.",
   "Annen hikâyenin sonunda Sandy'ye gelebiliyor.",
   "İlk aşkının arkadaşlarınla tanıştığı sahne eklendi."
  ]
 ]
];
