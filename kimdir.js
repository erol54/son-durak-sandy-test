/* Karakterlerin kısa hikâyeleri. "is": necidir, tanışınca görünür. "h": [koşul, metin] — koşul sağlanınca açılır (yazımı story.js ile aynı).
   Metinde özne kullanılmaz ki kadın/erkek değişen karakterlerde de doğru kalsın. "gor": hiç konuşmadan tanınan kişi ne zaman listeye girer. */
const KIMDIR = {
  clara: { is: "Annen. Montana'daki çiftliği tek başına çevirir.", h: [
    ["", "Ethan'la bir hasat panayırında tanıştı. Ethan ona üç hafta selam veremedi, sonra kapısına sıcak bir ekmek bırakıp kaçtı."],
    ["s_kayip", "Kocası öldükten sonra çiftliği satmasını söyleyenler oldu. Satmadı. Gündüz ineklere baktı, gece mutfak masasında hesap yaptı."],
    ["s_karar", "Kocasının ölümünün kaza olmadığını baştan beri biliyordu. Konuşsaydı seni de kaybedebilirdi. Bu yüzden on üç yıl sustu."]] },
  ethan: { is: "Baban. Çilingirdi, sonra uzakta bir depoda gece bekçiliği yaptı.", h: [
    ["", "Kasabada kapısı kilitli kalan herkes onu çağırırdı. Parası olmayandan para almazdı."],
    ["s_kule_anlat", "Depoda gördüklerini altı ay boyunca bir deftere yazdı. Defteri verip eve dönebilirdi. Vermedi."],
    ["cesur", "Yükseklikten o da korkardı. Defteri su kulesine saklamak için o merdiveni gece karanlığında tek başına çıktı."]] },
  ryan: { is: "Üniversiteden en yakın arkadaşın.", h: [
    ["", "Üç kardeşin ortancası. Evde sesini duyurmanın tek yolunun güldürmek olduğunu küçükken öğrendi."],
    ["ryan.g>=4", "Hukuku ailesi istediği için okudu. Asıl hayali küçük bir lokanta açmaktı. Yumurtayı hâlâ yakıyor."],
    ["s_ryan_borc", "İşini kaybettiğini aylarca kimseye söylemedi. Kötü haberi şakayla söylemek istedi, şakasını bulamadı."]] },
  samuel: { is: "Üniversiteden arkadaşın. Üçünüzün en düzenlisi.", h: [
    ["", "Annesiyle küçük bir dairede büyüdü. Annesi gece çalışırdı, bu yüzden yemeğini de ödevini de kendi yapmayı erken öğrendi."],
    ["samuel.g>=4", "İnsanlara “seni seviyorum” demekte zorlanır. Onun yerine çorba yapar, not çıkarır, her pazar arar."],
    ["s_songece_dost", "Çatıdaki geceden sonra telefonuna haftalık bir hatırlatıcı kurdu. Adı “ara”."]] },
  amila: { is: "Ressam. Resimlerini adıyla değil, küçük bir balinayla imzalar.", h: [
    ["", "İlk balinayı altı yaşında, hiç deniz görmediği bir şehirde, bir dükkânın camına çizdi. Dükkân sahibi silmedi."],
    ["amila.g>=2", "Annesi resim okumasını istemedi. Gideceği gün onu havaalanında yanlış kapıya götürdü. Uçağa son anda yetişti."],
    ["s_mavi_duvar", "Sonunda galerilerden sıkıldı. Artık herkesin yürürken görebileceği duvarları boyamak istiyor."]] },
  kyle: { is: "Üniversiteden tanıdığın. Masanıza sonradan katıldı.", h: [
    ["", "Çok okul değiştirdi. Her yeni yerde önce insanların doğum gününü öğrenir, böylece çabuk sevilirdi."],
    ["kiminle=kyle", "Sana söylemek için kapına iki kez geldi. İkisinde de vazgeçip döndü."]] },
  derek: { is: "Amila'nın resimlerinin asıldığı galerinin sahibi.", h: [
    ["", "Gençken kendisi de resim yapıyordu. Bir gün bıraktı, başkalarının resimlerini satmaya başladı."]] },
  june: { is: "Kasabanın veterineri, Walt'ın torunu.", h: [
    ["", "Çocukken bütün yazlarını dedesinin çiftliğinde geçirdi. Okulu bitirince iki yıl şehirde çalıştı, sonra Sandy'ye döndü."],
    ["june.g>=3", "Annesiyle babası şehirde yaşıyor. Her telefonda ne zaman döneceğini soruyorlar. Her seferinde konuyu değiştiriyor."],
    ["june.g>=6", "Dedesinden sonra çiftliğin ne olacağını düşünüp geceleri uyuyamıyor. Bunu dedesine hiç söylemedi."]] },
  vera: { is: "Kasabadaki barın sahibi.", h: [
    ["", "Barda önce bulaşıkçı olarak çalışmaya başladı. Yıllar içinde barı satın aldı. Tezgâhın her çiziğinin yerini bilir."],
    ["vera.g>=3", "Bir hukuk fakültesine kabul edilmişti. Aynı hafta evlendi ve gitmedi. Kabul mektubunu hâlâ saklıyor."],
    ["s_yan_vera", "Kocası Frank kasayı boşaltıp gidince barı iki yılda yeniden ayağa kaldırdı. Kimseden borç almadı."]] },
  daniel: { is: "Kasabanın tek doktoru.", h: [
    ["", "Büyük bir şehir hastanesinden Sandy'ye geldi. Kliniğin sandalyelerini kendi boyadı."],
    ["daniel.g>=3", "Şehirdeyken bir çocuk hastasını kaybetti. Hatanın kendisinde olduğunu düşündü ve oradan ayrıldı."],
    ["daniel.g>=6", "Her hastasının adını bir deftere yazar. İyileşenlerin yanına küçük bir güneş çizer."]] },
  tommy: { is: "Motelin resepsiyoncusu, temizlikçisi ve tamircisi.", h: [
    ["", "Sandy'de doğdu, kasabadan yalnız iki kez çıktı. İkisinde de annesinin ilacını almaya gitti."],
    ["tommy.g>=3", "Annesine bakabilmek için okulu bıraktı. Odaların boş olduğu günlerde bile her sabah tezgâhın başında."],
    ["tommy.g>=6", "Bir gün moteli satın alıp tabelasını yaptırmak istiyor. Şimdiye kadar 340 dolar biriktirdi."]] },
  walt: { is: "Çiftçi. Kasabanın son temiz kuyusunun sahibi.", h: [
    ["", "Kuyuyu evlendiği yıl karısıyla birlikte kazdı. Suyu bulmaları kırk bir gün sürdü."],
    ["walt.g>=3", "Oğlu şehre gidince çok kızdı. Kızgınlığı geçti ama bunu oğluna söylemedi. Şapkasını hâlâ saklıyor."],
    ["s_kule_anlat s_ciftci3_son", "Babanı tanıyordu. Nöbetten önce bazı akşamlar verandada birlikte otururlardı."]] },
  silas: { is: "Kamyon tamircisi. Kaçak mal da taşır.", h: [
    ["", "On altı yaşında evden ayrıldı. Bildiği her şeyi garajlarda, başkalarını izleyerek öğrendi."],
    ["silas.g>=3", "Garajda duvardan indirdiği bir fotoğraf var. Soranlara takvim olduğunu söylüyor."],
    ["s_kule_anlat", "O gece depoya hırsızlık için girmişti. Baban onu yakaladı ve karnını doyurdu. Her yıl o gün garajı açmaz."]] },
  dana: { is: "Şerifin yardımcısı.", h: [
    ["", "Sandy'de büyüdü. Kasabanın en genç polisi. Kapalı bir dosyayı görünce açmadan duramıyor."],
    ["dana.g>=3", "Omzunda eski bir kurşun izi var. Yarasını tek başına sarıp ertesi sabah işe geldi."],
    ["dana.g>=6", "Kimseye kolay açılmaz. Sevdiği insana bunu söylemez, evine kadar arkasından arabayla gider."]] },
  grant: { is: "Sandy'nin şerifi.", h: [
    ["", "Şerif yardımcısı olarak başladı. Kane'den sonra şeriflik boşalınca kimse istemedi, görev ona kaldı."],
    ["grant.g>=3", "Emekliliği iki kez geldi, ikisinde de kâğıtları imzalamadı. Kapanmamış bir işi olduğunu söylüyor."],
    ["s_yan_dana", "On üç yıldır aynı çağrı kaydını dinliyor. O gece yola vaktinde çıkmıştı, lastiklerini biri kesmişti."]] },
  lydia: { is: "Victor Kane'in karısı.", h: [
    ["", "Evlenmeden önce bir çiçekçide çalışıyordu. Konağın bahçesindeki gülleri kendi elleriyle dikti."],
    ["s_lydia_bilgi", "Kocası yıllarca onun yanında rahatça konuştu. Dinlediğini hiç düşünmedi. Duyduğu her şey aklında."],
    ["s_vic_yuz", "Babanın ölüm raporuna “kaza” yazan şerif oydu. Karısını korumak için sustu ve bunu kendine hiç affetmedi."],
    ["lydiatanik", "Hayatıyla ilgili ilk kararını o duruşmadan önce verdi."]] },
  kane: { is: "Madenin, bankanın ve kasabanın yarısının sahibi.", h: [
    ["", "Yoksul bir çiftçi ailesinde büyüdü. Dedesi başkasının tarlasında çalışırken öldü."],
    ["ip_serif", "Eskiden Sandy'nin şerifiydi. Madeni de aynı yıllarda açtı."],
    ["s_masa_neden", "Kasabayı kurtardığına gerçekten inanıyor. Gömdürdüğü varillerin sayısını da çok iyi biliyor."]] },
  cole: { is: "Lisede öğle aralarında yanına oturan tek kişi.", h: [["", "Babası postacıydı. Kasabadaki her haberi herkesten önce duyardı, çoğunu da içinde tutamazdı."]] },
  harlan: { is: "Montana'daki komşunuz.", gor: "s_kilit", h: [["s_ciftlik_yillari", "Baban öldükten sonra her sabah ışığınızın yanıp yanmadığına baktı. Yanmadığı gün kapınızı çaldı."]] },
  ortiz: { is: "Polis akademisinde eğitmenin.", h: [["", "Akademide sınıfının tek kadınıydı. Öğrencilerine bağırmaz, gözlerinin içine bakıp bekler."]] },
  marsh: { is: "Devriyedeki ilk ortağın.", h: [["", "Mesleğe heyecanla başladı. İlk rüşvetini almadan önce altı yıl direndi. Bunu kimseye anlatmaz."]] },
  brandt: { is: "Akademiden sınıf arkadaşın.", h: [["", "Babası da dedesi de polisti. Sınavdan kalmaktan değil, bunu evde söylemekten korkuyordu."]] },
  amir: { is: "Şehirdeki amirin.", h: [["", "Emekliliğine az kaldı. Başına iş açacak dosyaları görünce tanır ve kapağını açmaz."]] },
  baskan: { is: "Akademi kurulunun başkanı.", h: [["", "Kurulda yirmi yıldır oturuyor. Oyların çoğu çoktan belli olsa da her adayı sonuna kadar dinler."]] },
  dobbs: { is: "Kane'in ustabaşı.", h: [["", "Madende on dokuz yıldır çalışıyor. Üç çocuğu var ve hepsi kasabanın suyunu içiyor."]] },
  pete: { is: "Kasabanın bakkalı.", h: [["", "Veresiye defterini her yılbaşı yakar. Sorana kaybettiğini söyler."]] },
  frank: { is: "Mady'nin eski kocası.", h: [["", "Hızlı para kazanacağı bir iş hep vardı. Hiçbiri bir yıldan uzun sürmedi."]] },
  rahibe: { is: "Sandy'deki küçük kilisenin rahibesi.", h: [["", "Pokerde kazandığı parayla kilisenin çatısını yaptırdı. Bağışların nereden geldiğini kimse sormaz."]] },
  madenci: { is: "Kane'in madeninden kovulan bir işçi.", h: [["", "Yirmi yıl yerin altında çalıştı. İki çocuğuna krep yapmayı karısı gittikten sonra öğrendi."]] },
  sofor: { is: "Kane'in kamyonlarını süren yaşlı şoför.", h: [["", "Emekli olmuştu. Torununa bakmak için yeniden direksiyona geçti."]] },
  tannesi: { is: "Tommy'nin annesi. Motelin arka odasında yaşar.", h: [["", "Yıllarca motelin mutfağında çalıştı. Dizleri ağrıyınca bıraktı. Baban nöbete giderken ona çorba getirirdi."]] },
  hakim: { is: "Sandy'deki davalara bakan hâkim.", h: [["", "Gözlüğünü çıkarıyorsa kararını vermiştir. Avukatlar bunu bilir, kimse ona söylemez."]] },
  nora: { is: "Unutulmuş kasabaları çeken bir fotoğrafçı.", h: [["", "Doğduğu kasaba bir barajın altında kaldı. O günden beri kaybolabilecek yerlerin fotoğrafını çekiyor."]] },
  luca: { is: "Kasaba kasaba gezen bir müzisyen.", h: [["", "Gitarı ağabeyinden kaldı. Her durakta tek bir şarkıya bir satır ekliyor."]] }
};
if (typeof module !== "undefined") module.exports = { KIMDIR };
