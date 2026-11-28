// Bashkësi e etiketuar për shqipen — e shkruar nga autori i rregullave (NUK është e pavarur).
// bad:  [teksti, at, i ndrequr, nth?]  — `at` = pjesa e gabuar, `i ndrequr` = fjalia pas zbatimit të propozimeve.
export default {
  lang: 'sq',
  rules: {
    SQ_DIAKRITIKE: {
      bad: [
        ['Kjo eshte shtëpia ime.', 'eshte', 'Kjo është shtëpia ime.'],
        ['Kam nje pyetje për ju.', 'nje', 'Kam një pyetje për ju.'],
        ['Cfare po bën sot?', 'Cfare', 'Çfarë po bën sot?'],
        ['Ata jane në shkollë.', 'jane', 'Ata janë në shkollë.'],
        ['E bleva per motrën.', 'per', 'E bleva për motrën.'],
        ['Kam shume punë sot.', 'shume', 'Kam shumë punë sot.'],
      ],
      good: ['Kjo është shtëpia ime.', 'Kam një pyetje për ju.', 'Ai qe këtu dje me të vëllanë.', 'Jane Austen është shkrimtare angleze.', 'Të ardhurat per capita janë rritur.', 'Çfarë po bën sot?'],
    },
    SQ_E_NAZALE: {
      bad: [
        ['Ky është një vënd i bukur.', 'vënd', 'Ky është një vend i bukur.'],
        ['Ai ka zëmër të madhe.', 'zëmër', 'Ai ka zemër të madhe.'],
        ['Fëmijët janë brënda.', 'brënda', 'Fëmijët janë brenda.'],
        ['Banon në qëndër të qytetit.', 'qëndër', 'Banon në qendër të qytetit.'],
        ['Nuk e përmëndi fare.', 'përmëndi', 'Nuk e përmendi fare.'],
      ],
      good: ['Ky është një vend i bukur.', 'Ai qëndron në këmbë.', 'Qëndrimi i tij ishte i drejtë.', 'Banon në qendër të qytetit.', 'Dhëndri erdhi në mëngjes.'],
    },
    SQ_BASHKE_NDARAS: {
      bad: [
        ['Julutem, prisni pak.', 'Julutem', 'Ju lutem, prisni pak.'],
        ['Merr, përshembull, këtë libër.', 'përshembull', 'Merr, për shembull, këtë libër.'],
        ['Ai erdhi vonë, do me thënë pas mesnate.', 'do me thënë', 'Ai erdhi vonë, domethënë pas mesnate.'],
        ['Punuam sëbashku gjithë ditën.', 'sëbashku', 'Punuam së bashku gjithë ditën.'],
        ['Nëqoftëse vjen, më lajmëro.', 'Nëqoftëse', 'Në qoftë se vjen, më lajmëro.'],
        ['Mirë dita, zotëri!', 'Mirë dita', 'Mirëdita, zotëri!'],
      ],
      good: ['Ju lutem, prisni pak.', 'Merr, për shembull, këtë libër.', 'Ishte e mirë dita e djeshme.', 'Punuam së bashku gjithë ditën.', 'Mirëdita, zotëri!', 'Megjithatë, ai gjithashtu erdhi.'],
    },
    SQ_GABIME: {
      bad: [
        ['Ky problem egziston prej vitesh.', 'egziston', 'Ky problem ekziston prej vitesh.'],
        ['Proçesi zgjati tre muaj.', 'Proçesi', 'Procesi zgjati tre muaj.'],
        ['Ai është shqipëtar nga Kosova.', 'shqipëtar', 'Ai është shqiptar nga Kosova.'],
        ['Jemi dakort me propozimin.', 'dakort', 'Jemi dakord me propozimin.'],
        ['Kemi mardhënie të mira me fqinjët.', 'mardhënie', 'Kemi marrëdhënie të mira me fqinjët.'],
        ['Mësuesi e korigjoi gabimin.', 'korigjoi', 'Mësuesi e korrigjoi gabimin.'],
      ],
      good: ['Ky problem ekziston prej vitesh.', 'Procesi zgjati tre muaj.', 'Ai është shqiptar nga Kosova.', 'Kemi marrëdhënie të mira me fqinjët.', 'Faleminderit për ndihmën!', 'Bleu një biçikletë të re.'],
    },
    SQ_APOSTROF: {
      bad: [
        ['Sot ska mësim.', 'ska', "Sot s'ka mësim."],
        ['Dua tia jap librin.', 'tia', "Dua t'ia jap librin."],
        ['Çkemi, si je?', 'Çkemi', "Ç'kemi, si je?"],
        ["Dua t'a shoh filmin.", "t'a", 'Dua ta shoh filmin.'],
        ["C'është kjo zhurmë?", "C'", "Ç'është kjo zhurmë?"],
        ["Vjen ç'do ditë.", "ç'do", 'Vjen çdo ditë.'],
      ],
      good: ["Sot s'ka mësim.", "Dua t'ia jap librin.", 'Dua ta shoh filmin.', 'Çështja u mbyll dje.', "Ç'është kjo zhurmë?", "Dua t'i them të vërtetën.", 'Grupi luan muzikë SKA.'],
    },
    SQ_PRESJE_POR: {
      bad: [
        ['Doja të vija por nuk pata kohë.', 'vija por', 'Doja të vija, por nuk pata kohë.'],
        ['Është i vogël por i fortë.', 'vogël por', 'Është i vogël, por i fortë.'],
        ['U përpoq shumë mirëpo nuk ia doli.', 'shumë mirëpo', 'U përpoq shumë, mirëpo nuk ia doli.'],
      ],
      good: ['Doja të vija, por nuk pata kohë.', 'Por kjo nuk është e gjitha.', 'Është i vogël, por i fortë.', 'Jo vetëm ai, por edhe ajo erdhi.'],
    },
    SQ_MUAJT_DITET: {
      bad: [
        ['Ka lindur më 5 Mars 1990.', 'Mars', 'Ka lindur më 5 mars 1990.'],
        ['Shihemi të Hënën në mëngjes.', 'Hënën', 'Shihemi të hënën në mëngjes.'],
        ['Pushimet fillojnë në Korrik.', 'Korrik', 'Pushimet fillojnë në korrik.'],
        ['Erdhi në muajin Tetor.', 'Tetor', 'Erdhi në muajin tetor.'],
      ],
      good: ['Ka lindur më 5 mars 1990.', 'Festa e 28 Nëntorit është e shenjtë.', 'Sonda zbriti në Mars.', 'Shihemi të hënën në mëngjes.', 'Korriku është muaji më i nxehtë.'],
    },
    SQ_PERSHTATJE: {
      bad: [
        ['Unë është mësues.', 'është', 'Unë jam mësues.'],
        ['Ne jam gati për rrugë.', 'jam', 'Ne jemi gati për rrugë.'],
        ['Erdhën vonë. Ata është të lodhur.', 'është', 'Erdhën vonë. Ata janë të lodhur.'],
        ['Unë kanë dy vëllezër.', 'kanë', 'Unë kam dy vëllezër.'],
      ],
      good: ['Unë jam mësues.', 'Për ne është e rëndësishme.', 'Unë ka kohë që punoj këtu.', 'Ata janë të lodhur.', 'Si unë është edhe ai.'],
    },
    SQ_PLEONAZMA: {
      bad: [
        ['Ishin rreth afërsisht njëzet veta.', 'rreth afërsisht', 'Ishin rreth njëzet veta.'],
        ['Kjo është zgjidhja më optimale.', 'më optimale', 'Kjo është zgjidhja optimale.'],
        ['Ai zbriti poshtë për të hapur derën.', 'zbriti poshtë', 'Ai zbriti për të hapur derën.'],
        ['Po e përsëris sërish pyetjen.', 'përsëris sërish', 'Po e përsëris pyetjen.'],
      ],
      good: ['Ishin rreth njëzet veta.', 'Kjo është zgjidhja optimale.', 'Ai zbriti për të hapur derën.', 'Poshtë në oborr luanin fëmijët.'],
    },
  },
  // Tekst i saktë (regjistra të ndryshëm): rregullat e shqipes nuk duhet të japin asnjë alarm.
  correct: [
    'Dje u ktheva në shtëpi vonë, sepse treni u vonua gati një orë. Në stacion nuk kishte njeri, ndërsa era frynte gjithnjë e më fort. Nuk e di pse, por gjithmonë më ndodh diçka e ngjashme kur udhëtoj me tren. Motra ime thotë se duhet të nisem më herët. Ka të drejtë, natyrisht. Mbledhja është caktuar për datën 12 maj 2025, të hënën, prandaj do të më duhet të përgatitem mirë. Unë do të doja të vinin të gjithë, mirëpo disa s\'do të mundin.',
    'I nderuar zoti Hoxha, ju njoftojmë se kërkesa juaj u pranua më 3 mars. Vendimin do ta merrni më së voni të premten. Në qoftë se keni pyetje, na shkruani; do t\'ju përgjigjemi sa më shpejt. Fëmijët luanin në oborr, kurse gjyshja përgatiste drekën: supë, mish të pjekur dhe sallatë. Thonë se moti do të jetë i bukur, kështu që ndoshta do të shkojmë për shëtitje. Nuk dua të vonohemi, prandaj do të nisemi që në orën shtatë. Dua ta shoh lumin, pyllin dhe urën e vjetër në qendër të fshatit. Faleminderit për mirëkuptimin, domethënë për durimin tuaj!',
  ].join('\n'),
};
