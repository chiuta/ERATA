// Texte de probă pentru „testul de 30 de secunde” din Studio.
// SINTETICE: scrise de noi cu greșeli puse intenționat; nu provin din vreun document real.
// Un test (test/samples.test.mjs) verifică, cu motorul real și dicționarele livrate, că fiecare text are cel puțin 3 probleme semnalate.
export const SAMPLES = {
  en: 'Their going to the libary tomorow, and the teacher have already left. Please send me a email about the the meeting.',
  ro: 'Vreau sa merg la scoala mâine. Între 5-10 elevi au uitat tema acasă, iar profesorul a plecat deja.',
  fr: "Les enfants sont allés à l'école hier. Je vais a la bibliotheque demain, et j'ai oublié mon livere. Il fait tres beau.",
  it: "Domani andiamo alla bibblioteca con i bambini, ma l'insegnante è giá partito. Ho comprato un' mela e due ciocolatini.",
  es: 'Mañana vamos a la bibloteca con los niños, pero el profesor ya se fue. Hay muchas personas en el parqe, y haz mucho calór.',
  pt: 'Amanhã vamos à bibliotca com as crianças, mas o professor já saiu. Os alunos estão contentes com o pasieio e com a escóla.',
  de: 'Wir gehen morgen in die Bibliothek, aber der Lehrer ist shon gegangen. Das Wetter ist heute sher schön und die Kinder spilen drausen.',
  hu: 'Holnap elmegyünk a könyvtárba a gyerekekkel, de a tanár már elment. Ez egy nagyon szép naap, és a kutyánk szeretj játszani a kertbn.',
};

/** Limba textului de probă: cea aleasă în Studio (dacă are probă), altfel limba interfeței, altfel engleza. */
export function sampleLang(chosen, ui) {
  if (chosen && chosen !== 'auto' && Object.hasOwn(SAMPLES, chosen)) return chosen;
  return Object.hasOwn(SAMPLES, ui) ? ui : 'en';
}
