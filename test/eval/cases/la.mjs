// Exempla NOTATA ad regulas Latinas aestimandas — ab auctore regularum scripta (NON sunt independentia).
// bad:  [textus, at, emendatus, nth?]  — `at` = locus vitiosus, `emendatus` = sententia correcta.
export default {
  lang: 'la',
  rules: {
    LA_ENCLITICA_QUE: {
      bad: [
        ['Senatus populus que Romanus.', 'populus que', 'Senatus populusque Romanus.'],
        ['Arma virum-que cano.', 'virum-que', 'Arma virumque cano.'],
        ['Terra mari que bellum gessit.', 'mari que', 'Terra marique bellum gessit.'],
      ],
      good: ['Senatus populusque Romanus.', 'Arma virumque cano.', 'Quae cum ita sint, abeamus.', 'Atque ille respondit.'],
    },
    LA_COMPARATIO: {
      bad: [
        ['Hic liber bonior est.', 'bonior', 'Hic liber melior est.'],
        ['Vir bonissimus erat.', 'bonissimus', 'Vir optimus erat.'],
        ['Hoc facilissimum est.', 'facilissimum', 'Hoc facillimum est.'],
        ['Puella pulchrissima cantat.', 'pulchrissima', 'Puella pulcherrima cantat.'],
        ['Domus magnior est.', 'magnior', 'Domus maior est.'],
        ['Hoc bonius est.', 'bonius', 'Hoc melius est.'],
      ],
      good: ['Hic liber melior est.', 'Vir optimus erat.', 'Vir fortissimus erat.', 'Boni viri rem publicam servant.', 'Malorum causa est ignorantia.'],
    },
    LA_PRAEPOSITIO: {
      bad: [
        ['Veni ad ego.', 'ego', 'Veni ad me.'],
        ['Sine tu nihil possum.', 'tu', 'Sine te nihil possum.'],
        ['De eum multa dixit.', 'eum', 'De eo multa dixit.'],
        ['Apud nobis manet.', 'nobis', 'Apud nos manet.'],
      ],
      good: ['Veni ad me.', 'Sine te nihil possum.', 'Cum eum vidisset, risit.', 'Ad eos litteras misit.', 'Per ego has lacrimas te oro.'],
    },
    LA_ORTHOGRAPHIA_MEDIA: {
      bad: [
        ['Da michi librum.', 'michi', 'Da mihi librum.'],
        ['Nichil novi sub sole.', 'Nichil', 'Nihil novi sub sole.'],
        ['Coelum stellis fulget.', 'Coelum', 'Caelum stellis fulget.'],
        ['Author huius libri ignotus est.', 'Author', 'Auctor huius libri ignotus est.'],
      ],
      good: ['Da mihi librum.', 'Nihil novi sub sole.', 'Caelum stellis fulget.', 'Cum amicis ambulat.'],
    },
    LA_LIGATURA: {
      bad: [
        ['Cæsar Galliam vicit.', 'Cæsar', 'Caesar Galliam vicit.'],
        ['Pœna gravis erat.', 'Pœna', 'Poena gravis erat.'],
        ['Puellæ cantant.', 'Puellæ', 'Puellae cantant.'],
      ],
      good: ['Caesar Galliam vicit.', 'Poena gravis erat.', 'Poeta carmen scribit.'],
    },
  },
};
