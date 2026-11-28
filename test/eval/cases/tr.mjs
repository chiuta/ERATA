// Türkçe için ETİKETLİ değerlendirme kümesi — kuralların yazarı tarafından yazılmıştır (bağımsız DEĞİLDİR).
// bad:  [metin, at, düzeltilmiş, nth?]  — `at` = hatalı parça (n'inci geçiş), `düzeltilmiş` = önerinin uygulandığı cümle.
export default {
  lang: 'tr',
  nth1: true, // al patrulea element al cazurilor «greșite» numără aparițiile de la 1 (convenția testelor rules-tr.test.mjs)
  rules: {
    TR_YANLIS_YAZIM: {
      bad: [
        ['Toplantıya herkez zamanında geldi.', 'herkez', 'Toplantıya herkes zamanında geldi.'],
        ['Bu soruyu yalnış anladığımı sanıyorum.', 'yalnış', 'Bu soruyu yanlış anladığımı sanıyorum.'],
        ['Akşamları yanlız kalmayı sevmiyor.', 'yanlız', 'Akşamları yalnız kalmayı sevmiyor.'],
        ['Malesef bilet bulamadık.', 'Malesef', 'Maalesef bilet bulamadık.'],
        ['Doğum günü için büyük bir süpriz hazırladılar.', 'süpriz', 'Doğum günü için büyük bir sürpriz hazırladılar.'],
        ['HERKEZİN bildiği bir şarkıydı.', 'HERKEZİN', 'HERKESİN bildiği bir şarkıydı.'],
        ['Belgenin orjinalini yanınızda getirin.', 'orjinalini', 'Belgenin orijinalini yanınızda getirin.'],
        ['Otobüs şöförü yolculara yardım etti.', 'şöförü', 'Otobüs şoförü yolculara yardım etti.'],
      ],
      good: [
        'Toplantıya herkes zamanında geldi.',
        'Bu soruyu yanlış anladığımı sanıyorum.',
        'Akşamları yalnız kalmayı sevmiyor.',
        'Maalesef bilet bulamadık.',
        'İki ordu arasında kısa bir müsademe oldu.',
        'Belgenin orijinalini yanınızda getirin.',
        'Direk dibinde bir kedi uyuyordu.',
      ],
    },
    TR_AYRI_YAZIM: {
      bad: [
        ['Merak etme, herşey yoluna girecek.', 'herşey', 'Merak etme, her şey yoluna girecek.'],
        ['Sana birşey söylemek istiyorum.', 'birşey', 'Sana bir şey söylemek istiyorum.'],
        ['Çay yada kahve içer misiniz?', 'yada', 'Çay ya da kahve içer misiniz?'],
        ['Tabiki seninle gelirim.', 'Tabiki', 'Tabii ki seninle gelirim.'],
        ['Geç kaldı, hemde hiç haber vermedi.', 'hemde', 'Geç kaldı, hem de hiç haber vermedi.'],
        ['Şuanda toplantıdayım, sonra ararım.', 'Şuanda', 'Şu anda toplantıdayım, sonra ararım.'],
        ['Evimize hoşgeldiniz, buyurun.', 'hoşgeldiniz', 'Evimize hoş geldiniz, buyurun.'],
      ],
      good: [
        'Merak etme, her şey yoluna girecek.',
        'Sana bir şey söylemek istiyorum.',
        'Çay ya da kahve içer misiniz?',
        'Tabii ki seninle gelirim.',
        'Saat birde buluşalım, evde bekliyorum.',
        'Birçok öğrenci sınava birkaç gün kala çalışmaya başladı.',
        'Geç kaldı, hem de hiç haber vermedi.',
      ],
    },
    TR_BITISIK_YAZIM: {
      bad: [
        ['Bir kaç gün sonra döneceğim.', 'Bir kaç', 'Birkaç gün sonra döneceğim.'],
        ['Bu konuda her hangi bir sorun yok.', 'her hangi', 'Bu konuda herhangi bir sorun yok.'],
        ['Dolapta hiç bir şey kalmamış.', 'hiç bir', 'Dolapta hiçbir şey kalmamış.'],
        ['Lütfen bir az daha bekleyin.', 'bir az', 'Lütfen biraz daha bekleyin.'],
        ['Davetlilerin hiç birini tanımıyorum.', 'hiç birini', 'Davetlilerin hiçbirini tanımıyorum.'],
      ],
      good: [
        'Birkaç gün sonra döneceğim.',
        'Bu konuda herhangi bir sorun yok.',
        'Dolapta hiçbir şey kalmamış.',
        'Yıllardır hiç bir araya gelmediler.',
        'Hırsız bir kaçış yolu arıyordu.',
        'Hiç birikim yapmadan emekli oldu.',
      ],
    },
    TR_DE_DA: {
      bad: [
        ['Bu kitap ta çok güzel.', 'ta', 'Bu kitap da çok güzel.', 2],
        ['Ahmet te bizimle geldi.', 'te', 'Ahmet de bizimle geldi.'],
        ['Yemek te tatlı da hazır.', 'te', 'Yemek de tatlı da hazır.'],
        ['Sokak ta sessizdi, ev de.', 'ta', 'Sokak da sessizdi, ev de.'],
      ],
      good: [
        'Bu kitap da çok güzel.',
        'Ahmet de bizimle geldi.',
        'Sesi ta uzaklardan duyuluyordu.',
        'Bekledik, ta ki sabah olana kadar.',
        'Kitapta güzel resimler var.',
        'Mektup ta kendisine teslim edildi.',
      ],
    },
    TR_SORU_EKI: {
      bad: [
        ['Yarın bizimle geliyormusun?', 'geliyormusun', 'Yarın bizimle geliyor musun?'],
        ['Kardeşin de gelecekmi?', 'gelecekmi', 'Kardeşin de gelecek mi?'],
        ['Evde ekmek varmı?', 'varmı', 'Evde ekmek var mı?'],
        ['Bu senin kalemin değilmi?', 'değilmi', 'Bu senin kalemin değil mi?'],
        ['Kitabı okuyacakmısın?', 'okuyacakmısın', 'Kitabı okuyacak mısın?'],
        ['Tren çoktan gitmişmi?', 'gitmişmi', 'Tren çoktan gitmiş mi?'],
      ],
      good: [
        'Yarın bizimle geliyor musun?',
        'Kardeşin de gelecek mi?',
        'Dün akşam erken geliyormuş.',
        'Kendimi çok yorgun hissediyorum.',
        'Geleceğimi düşünüyorum, geçmişimi değil.',
        'Evde ekmek varmış, yokmuş, bilmiyorum.',
        'Resmi duvara astık, adımı altına yazdım.',
      ],
    },
    TR_KI: {
      bad: [
        ['Öyleki kimse ne diyeceğini bilemedi.', 'Öyleki', 'Öyle ki kimse ne diyeceğini bilemedi.'],
        ['Demekki sen de biliyordun.', 'Demekki', 'Demek ki sen de biliyordun.'],
        ['Annem diyorki akşam misafir gelecek.', 'diyorki', 'Annem diyor ki akşam misafir gelecek.'],
        ['Oysa ki ona her şeyi anlatmıştım.', 'Oysa ki', 'Oysaki ona her şeyi anlatmıştım.'],
        ['Madem ki geldin, otur biraz.', 'Madem ki', 'Mademki geldin, otur biraz.'],
      ],
      good: [
        'Öyle ki kimse ne diyeceğini bilemedi.',
        'Demek ki sen de biliyordun.',
        'Sanki hiçbir şey olmamış gibi davrandı.',
        'Belki yarın gelir, çünkü bugün işi var.',
        'Evdeki hesap çarşıya uymadı; bugünkü fiyatlar yüksek.',
        'Oysaki ona her şeyi anlatmıştım.',
      ],
    },
    TR_KESME: {
      bad: [
        ['Yıllardır Türkiyede yaşıyor.', 'Türkiyede', "Yıllardır Türkiye'de yaşıyor."],
        ['Geçen hafta İstanbula gittik.', 'İstanbula', "Geçen hafta İstanbul'a gittik."],
        ['Dedem 1950de doğmuş.', '1950de', "Dedem 1950'de doğmuş."],
        ['Bu, Atatürkün en bilinen sözlerinden biridir.', 'Atatürkün', "Bu, Atatürk'ün en bilinen sözlerinden biridir."],
        ['Yarışmayı 3üncü sırada bitirdi.', '3üncü', "Yarışmayı 3'üncü sırada bitirdi."],
      ],
      good: [
        "Yıllardır Türkiye'de yaşıyor.",
        "Geçen hafta İstanbul'a gittik.",
        "Dedem 1950'de doğmuş.",
        'Komşumuz Ankaralı, eşi ise İstanbullu.',
        'Bursaspor maçı 3D gözlükle izlenmez.',
        'Avrupalı turistler İzmirli esnafla sohbet etti.',
      ],
    },
    TR_AY_BUYUK: {
      bad: [
        ['İstanbul 29 mayıs 1453 tarihinde fethedildi.', 'mayıs', 'İstanbul 29 Mayıs 1453 tarihinde fethedildi.'],
        ['Sözleşme 1 ocak 2024 günü yürürlüğe girdi.', 'ocak', 'Sözleşme 1 Ocak 2024 günü yürürlüğe girdi.'],
        ['Cumhuriyet 29 ekim 1923 günü ilan edildi.', 'ekim', 'Cumhuriyet 29 Ekim 1923 günü ilan edildi.'],
      ],
      good: [
        'İstanbul 29 Mayıs 1453 tarihinde fethedildi.',
        'Okullar her yıl eylülde açılır.',
        'Geçen ocak ayında çok kar yağdı.',
        'Tarlayı ekim zamanı 2 traktörle sürdüler.',
      ],
    },
    TR_YUZDE: {
      bad: [
        ['Nüfusun 50% kadarı şehirlerde yaşıyor.', '50%', 'Nüfusun %50 kadarı şehirlerde yaşıyor.'],
        ['Fiyatlar 12,5 % arttı.', '12,5 %', 'Fiyatlar %12,5 arttı.'],
        ['Katılım % 30 oranında düştü.', '% ', 'Katılım %30 oranında düştü.'],
      ],
      good: [
        'Nüfusun %50 kadarı şehirlerde yaşıyor.',
        'Fiyatlar %12,5 arttı.',
        'Katılım yüzde 30 oranında düştü.',
        'Sınıfın %100 başarısı herkesi sevindirdi.',
      ],
    },
    TR_PLEONAZM: {
      bad: [
        ['Mağaza parayı geri iade etti.', 'geri iade', 'Mağaza parayı iade etti.'],
        ['Bu, en optimum çözümdür.', 'en optimum', 'Bu, optimum çözümdür.'],
        ['Dersi tekrar yeniden anlattı.', 'tekrar yeniden', 'Dersi yeniden anlattı.'],
      ],
      good: [
        'Mağaza parayı iade etti.',
        'Bu, en uygun çözümdür.',
        'Dersi yeniden anlattı.',
        'Kitabı geri verdim, parayı iade ettiler.',
      ],
    },
    TR_SAYI_AYRI: {
      bad: [
        ['Kardeşim onbeş yaşına girdi.', 'onbeş', 'Kardeşim on beş yaşına girdi.'],
        ['Sınıfta yirmidört öğrenci var.', 'yirmidört', 'Sınıfta yirmi dört öğrenci var.'],
        ['Dedem altmışbeşinde emekli oldu.', 'altmışbeşinde', 'Dedem altmış beşinde emekli oldu.'],
      ],
      good: [
        'Kardeşim on beş yaşına girdi.',
        'Ondokuz Mayıs Üniversitesi Samsun şehrindedir.',
        'Yazın kırkikindi yağmurları başlar.',
        'Askerde onbaşı olmuş, on dokuz ay kalmış.',
      ],
    },
    TR_UNLU_DARALMASI: {
      bad: [
        ['Yarın toplantıya gelmiyecek.', 'gelmiyecek', 'Yarın toplantıya gelmeyecek.'],
        ['Ders birazdan başlıyacak.', 'başlıyacak', 'Ders birazdan başlayacak.'],
        ['Bunu söyliyen kimdi?', 'söyliyen', 'Bunu söyleyen kimdi?'],
        ['Hiç ses çıkarmıyarak odadan çıktı.', 'çıkarmıyarak', 'Hiç ses çıkarmayarak odadan çıktı.'],
      ],
      good: [
        'Yarın toplantıya gelmeyecek, çünkü gelmiyor.',
        'Ders birazdan başlayacak, öğretmen başlıyor.',
        'Onu hemen tanıyacak, yükü de taşıyacak.',
        'Ne diyecek, ne yiyecek, bilmiyorum.',
        'Kitabı okuyan öğrenci yürüyerek gitti.',
      ],
    },
    TR_KISALTMA: {
      bad: [
        ['Elma, armut vb meyveler aldık.', 'vb', 'Elma, armut vb. meyveler aldık.'],
        ['Kalem, defter v.s. almayı unutma.', 'v.s.', 'Kalem, defter vs. almayı unutma.'],
        ['Kedi, köpek v.b. hayvanlar evde beslenir.', 'v.b.', 'Kedi, köpek vb. hayvanlar evde beslenir.'],
      ],
      good: [
        'Elma, armut vb. meyveler aldık.',
        'Kalem, defter vs. almayı unutma.',
        'Programı VB ile yazmışlar.',
        'Yazarlar Kaya vd. bu sonucu doğruladı.',
      ],
    },
  },
  // doğru metin (en az 120 kelime, farklı üsluplar): kuralların hiçbiri uyarı vermemelidir
  correct: [
    'Dün sabah erkenden kalktım, çünkü İstanbul\'a gidecek trene yetişmem gerekiyordu. Kahvaltıda yalnızca bir bardak çay içtim; herkes hâlâ uyuyordu. Kapıdan çıkarken annem seslendi: "Şemsiyeni aldın mı? Bugün yağmur yağacak, demek ki ıslanırsın!" Ben de güldüm ve geri dönüp şemsiyemi aldım.',
    'Sayın Müdürüm, 29 Mayıs 2024 tarihli yazınızda belirtilen belgelerin asılları ekte sunulmuştur. Katılım oranı geçen yıla göre %12,5 artmış, başvuruların %80 kadarı ise Ankara\'dan gelmiştir. Herhangi bir eksik görürseniz lütfen bize bildiriniz; hiçbir belgeyi geciktirmek istemeyiz.',
    'Okullar eylülde açılır, haziranda kapanır. Türkiye\'de öğrenciler on beş tatil gününü kışın kullanır. Birkaç arkadaşımla birlikte her şey hakkında konuşuruz: kitaplar, filmler, müzik vb. konular hiç bitmez. Sen de gelecek misin, yoksa evde mi kalacaksın? Kitap da defter de masanın üstünde duruyor. Belki yarın görüşürüz, ya da hafta sonu. Oysaki ben seni bugün bekliyordum; ta uzaklardan gelen misafirler de seni sordu. Yavaş yavaş akşam oldu, sokak lambaları yandı ve herkes evine döndü.',
  ].join('\n'),
};
