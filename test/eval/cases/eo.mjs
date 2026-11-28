// ETIKEDITA taksaro por Esperanto — verkita de la aŭtoro de la reguloj (NE sendependa).
// bad:  [teksto, at, korektita, nth?]  — `at` = erara peco, `korektita` = la ĝusta frazo.
export default {
  lang: 'eo',
  rules: {
    EO_X_SISTEMO: {
      bad: [
        ['Cxiuj homoj estas egalaj.', 'Cxiuj', 'Ĉiuj homoj estas egalaj.'],
        ['Mi ankaux venos.', 'ankaux', 'Mi ankaŭ venos.'],
        ['La sxipo estas granda.', 'sxipo', 'La ŝipo estas granda.'],
      ],
      good: ['Ĉiuj homoj estas egalaj.', 'Mi vizitis Bordeaux pasintjare.', 'La ekzemplo estas simpla.', 'Marx verkis multe.'],
    },
    EO_SUPERSIGNOJ: {
      bad: [
        ['Mi ankau venos.', 'ankau', 'Mi ankaŭ venos.'],
        ['Cu vi venos?', 'Cu', 'Ĉu vi venos?'],
        ['Li mangas pomon.', 'mangas', 'Li manĝas pomon.'],
        ['Gi estas bela.', 'Gi', 'Ĝi estas bela.'],
      ],
      good: ['Mi ankaŭ venos.', 'Ĉu vi venos?', 'Cia domo estas bela.', 'La elemento Cu estas kupro.', 'Li manĝas pomon.'],
    },
    EO_PREP_AKUZATIVO: {
      bad: [
        ['Mi iras al la urbon.', 'urbon', 'Mi iras al la urbo.'],
        ['Ni parolis pri la novan libron.', 'novan libron', 'Ni parolis pri la nova libro.'],
        ['Li venis kun sian amikon.', 'sian amikon', 'Li venis kun sia amiko.'],
      ],
      good: ['Mi iras al la urbo.', 'Mi iras en la urbon.', 'Li venis el London hieraŭ.', 'Ni parolis pri la nova libro.', 'Li venis por tion fari.'],
    },
    EO_ADJ_AKORDO: {
      bad: [
        ['Mi havas grandan hundo.', 'grandan hundo', 'Mi havas grandan hundon.'],
        ['La bela floroj kreskas.', 'bela floroj', 'La belaj floroj kreskas.'],
        ['Mi legas la nova libron.', 'nova libron', 'Mi legas la novan libron.'],
        ['Ŝi loĝas en granda domoj.', 'granda domoj', 'Ŝi loĝas en grandaj domoj.'],
      ],
      good: ['La belaj floroj kreskas.', 'La franca kaj germana lingvoj similas.', 'Mi havas grandan hundon.', 'Li farbis la domon ruĝa.', 'Kiam li estis juna homoj laboris pli.'],
    },
    EO_NUMERO_PLURALO: {
      bad: [
        ['Mi havas du libro.', 'libro', 'Mi havas du libroj.'],
        ['Ŝi aĉetis tri pomon.', 'pomon', 'Ŝi aĉetis tri pomojn.'],
        ['Post kvin tago li revenis.', 'tago', 'Post kvin tagoj li revenis.'],
      ],
      good: ['Mi havas du librojn.', 'Mi havas unu libron.', 'Du kaj tri estas kvin.', 'Dek du homoj venis.'],
    },
    EO_DUOBLA_NEO: {
      bad: [
        ['Mi ne vidis neniun.', 'ne vidis neniun', 'Mi vidis neniun.'],
        ['Li ne diris nenion.', 'ne diris nenion', 'Li diris nenion.'],
        ['Ne venis neniu.', 'Ne venis neniu', 'Venis neniu.'],
      ],
      good: ['Mi vidis neniun.', 'Mi ne vidis iun ajn.', 'Neniu venis.'],
    },
    EO_ESTI_AKUZATIVO: {
      bad: [
        ['Li estas instruiston.', 'instruiston', 'Li estas instruisto.'],
        ['La domo estas grandan.', 'grandan', 'La domo estas granda.'],
        ['Ili estis amikojn.', 'amikojn', 'Ili estis amikoj.'],
      ],
      good: ['Li estas instruisto.', 'Li fariĝis instruisto.', 'Mi estis tie semajnon.', 'La vojo estas kilometron.'],
    },
    EO_DA: {
      bad: [
        ['Multaj da homoj venis.', 'Multaj da', 'Multe da homoj venis.'],
        ['Donu al mi glason da la vino.', 'da', 'Donu al mi glason de la vino.'],
        ['Li havas kelkaj da libroj.', 'kelkaj da', 'Li havas kelke da libroj.'],
        ['Mi trinkis iom da tiu teo.', 'da', 'Mi trinkis iom de tiu teo.'],
      ],
      good: ['Multe da homoj venis.', 'Multaj homoj venis.', 'Glaso da vino.', 'La libro de la instruisto.'],
    },
    EO_CI_STREKETO: {
      bad: [
        ['Ĉi-tiu libro estas bona.', 'Ĉi-tiu', 'Ĉi tiu libro estas bona.'],
        ['Mi loĝas ĉi-tie.', 'ĉi-tie', 'Mi loĝas ĉi tie.'],
        ['Tiu-ĉi domo estas malnova.', 'Tiu-ĉi', 'Tiu ĉi domo estas malnova.'],
      ],
      good: ['Ĉi tiu libro estas bona.', 'Ĉi-jare ni vojaĝos.', 'Mi loĝas ĉi tie.'],
    },
    EO_DANK_AL: {
      bad: [
        ['Dank al vi mi sukcesis.', 'Dank al', 'Dank’ al vi mi sukcesis.'],
        ['Ni venkis dank al li.', 'dank al', 'Ni venkis dank’ al li.'],
        ['Ĉio iris bone dank al la helpo.', 'dank al', 'Ĉio iris bone dank’ al la helpo.'],
      ],
      good: ['Dank’ al vi mi sukcesis.', 'Danke al vi mi sukcesis.', 'Mi dankas al vi.'],
    },
    EO_ALI_KORELATIVOJ: {
      bad: [
        ['Faru tion aliel.', 'aliel', 'Faru tion alimaniere.'],
        ['Ni renkontiĝos aliam.', 'aliam', 'Ni renkontiĝos alifoje.'],
        ['Aliu venos.', 'Aliu', 'Alia venos.'],
      ],
      good: ['Faru tion alimaniere.', 'Alie ni malfruos.', 'Alia homo venos.'],
    },
  },
};
