// Qırımtatar tili (latin elifbesi) içün İŞARETLENGEN baalav toplamı — qaidelerniñ müellifi yazğan (müstaqil DEGİL).
// bad:  [metin, at, tüzetilgen, nth?]  — `at` = hatalı parça (n-inci kere), `tüzetilgen` = teklif qullanılğan soñ cümle.
export default {
  lang: 'crh',
  nth1: true, // al patrulea element al cazurilor «greșite» numără aparițiile de la 1 (convenția testelor rules-crh.test.mjs)
  rules: {
    CRH_ELIFBE: {
      bad: [
        ['Bu kitаp pek meraqlı.', 'kitаp', 'Bu kitap pek meraqlı.'],
        ['Biz Qırımdа yaşaymız.', 'Qırımdа', 'Biz Qırımda yaşaymız.'],
        ['Mеktepke saba bardım.', 'Mеktepke', 'Mektepke saba bardım.'],
      ],
      good: ['Bu kitap pek meraqlı.', 'Биз Къырымда яшаймыз.', 'Biz Qırımda yaşaymız.'],
    },
    CRH_YAZILIS: {
      bad: [
        ['Bu senin kitabıñ.', 'senin', 'Bu seniñ kitabıñ.'],
        ['Onın evi büyük.', 'Onın', 'Onıñ evi büyük.'],
        ['Men bunı siz için yaptım.', 'için', 'Men bunı siz içün yaptım.'],
        ['O menim dostum değil.', 'değil', 'O menim dostum degil.'],
      ],
      good: ['Bu seniñ kitabıñ.', 'Onıñ evi büyük.', 'Men bunı siz içün yaptım.', 'O menim dostum degil.'],
    },
    CRH_Q: {
      bad: [
        ['Evde kimse yok.', 'yok', 'Evde kimse yoq.'],
        ['Kırım bizim vatanımız.', 'Kırım', 'Qırım bizim vatanımız.'],
        ['Bugün pek çok adam keldi.', 'çok', 'Bugün pek çoq adam keldi.'],
        ['Halk bayramğa toplandı.', 'Halk', 'Halq bayramğa toplandı.'],
      ],
      good: ['Evde kimse yoq.', 'Qırım bizim vatanımız.', 'Kino saat altıda başlay.', 'Kompyuter ve kitap masada tura.'],
    },
    CRH_AY_ADI: {
      bad: [
        ['Toplaşuv 18 Mayıs künü olacaq.', 'Mayıs', 'Toplaşuv 18 mayıs künü olacaq.'],
        ['O 5 Mart künü doğdı.', 'Mart', 'O 5 mart künü doğdı.'],
        ['Yarış 12 Aprelde başlay.', 'Aprelde', 'Yarış 12 aprelde başlay.'],
      ],
      good: ['Toplaşuv 18 mayıs künü olacaq.', 'Mart ayında avalar yılışa.', 'O 5 mart künü doğdı.'],
    },
    CRH_SAN_YALGAMA: {
      bad: [
        ['O 1944 senesi mayıs 18nde oldı.', '18nde', 'O 1944 senesi mayıs 18-nde oldı.'],
        ["Biz 5'inci sınıfta oquymız.", "5'inci", 'Biz 5-inci sınıfta oquymız.'],
        ['XX asırnıñ 30ncı seneleri edi.', '30ncı', 'XX asırnıñ 30-ncı seneleri edi.'],
      ],
      good: ['O 1944 senesi mayıs 18-nde oldı.', 'Biz 5-inci sınıfta oquymız.', 'Ekranı 3D, hafızası 16GB.'],
    },
    CRH_TIRNAQ: {
      bad: [
        ['O "Yañı dünya" gazetasını oquy.', '"', 'O «Yañı dünya" gazetasını oquy.'],
        ['O "Yañı dünya" gazetasını oquy.', '"', 'O "Yañı dünya» gazetasını oquy.', 2],
        ['"Vatan" sözü er keske tanış.', '"', '«Vatan" sözü er keske tanış.'],
        ['"Vatan" sözü er keske tanış.', '"', '"Vatan» sözü er keske tanış.', 2],
      ],
      good: ['O «Yañı dünya» gazetasını oquy.', 'Ekran 24" büyükliginde.', '«Vatan» sözü er keske tanış.'],
    },
  },
  // doğru metin (eñ az 120 söz, çeşit üslüpler): qaidelerniñ iç biri işaret bermemeli
  correct: [
    'Tünevin saba erte turdım, çünki Aqmescitke ketken avtobusqa yetişmek kerek edi. Bir fincan qave içtim de, balalarnı uyandırmamaq içün evden yavaş-yavaş çıqtım. Duraqta Ayşe apteni kördim. O menden soradı: «Qayda böyle aşıqasıñ? Vaqtıñ barmı?» Men oña kene keç qalğanımnı ayttım.',
    'Ürmetli müdir, toplaşuv 2024 senesi oktâbr 12-nde, bazar künü, saat 10-da şeer medeniyet sarayında olacaq. Masraflarnıñ bir qısmını programma qaplaycaq. İştirak etecegiñizni tasdıqlamañıznı rica etemiz.',
    'Selâm, Enver! Nasılsıñ? Bizim işlerimiz pek yahşı, seni avgust ayında deñiz yalısında bekleymiz. Suv sıcaq, ava temiz, adamlar ise az. Saña bergen kitabımnı ketirmege unutma, anaña da lezetli qurabiyeler içün çoq sağ ol dep ayt. Qaçan qaytacağımıznı daa bilmeyim, belki sentâbrde. Qırım — bizim vatanımız, onıñ dağları, çölleri ve deñizi er birimiz içün qıymetlidir. Qartbabam ayta ki, yigirmi beş yıl evel bu köyde kimse yaşamay edi, şimdi ise bütün dünyadan musafirler kele. Halqımıznıñ tili ve medeniyeti yaşasın!',
  ].join('\n'),
};
