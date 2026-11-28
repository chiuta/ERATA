// Date pentru test/langs-all.test.mjs și pentru evaluarea detecției (test/eval/detect25/).
// Tot textul este scris de autorul motorului (nu este un etalon independent). Pentru fiecare limbă:
//   ok   — cuvinte uzuale corecte (trebuie acceptate de dicționar)
//   bad  — cuvinte greșite (trebuie respinse)
//   fix  — [greșit, corect]: corecția trebuie să apară în primele 5 sugestii
//   para — paragraf corect (≥ 60 de cuvinte): 0 alarme ortografice
const W = (s) => s.trim().split(/\s+/);
const P = (s) => W(s).reduce((a, x, i, arr) => (i % 2 ? a : [...a, [x, arr[i + 1]]]), []);

export const DATA = {
  en: {
    ok: W('the house water people because always morning evening children friend school window street letter answer question beautiful important different together understand remember between country language picture kitchen garden weather yesterday tomorrow something'),
    bad: W('hosue becuase freind scool qestion beatiful importent diferent togehter langauge'),
    fix: P('becuase because freind friend beatiful beautiful langauge language tommorow tomorrow'),
    para: 'Every morning the children walk to school along the river, and they always stop for a moment near the old bridge. Their teacher asked them to write a short letter about the place where they live. Most of them described the garden behind the house, the quiet street and the friends who play there in the evening. It was a simple question, but the answers were different and often very beautiful.',
  },
  ro: {
    ok: W('casă apă oameni pentru întotdeauna dimineață seară copii prieten școală fereastră stradă scrisoare răspuns întrebare frumos important diferit împreună înțelege amintire între țară limbă imagine bucătărie grădină vreme ieri mâine'),
    bad: W('caasă pentruu prietten școalăă ferastra scrisoarre intrebbare frumoss inpreuna gradinna'),
    fix: P('prietten prieten scrisoarre scrisoare frumoss frumos bucatarie bucătărie scoala școala'),
    para: 'În fiecare dimineață copiii merg la școală pe lângă râu și se opresc întotdeauna pentru o clipă lângă podul vechi. Învățătoarea le-a cerut să scrie o scrisoare scurtă despre locul în care trăiesc. Cei mai mulți au descris grădina din spatele casei, strada liniștită și prietenii care se joacă acolo seara. Era o întrebare simplă, dar răspunsurile au fost diferite și adesea foarte frumoase.',
  },
  fr: {
    ok: W('maison eau personnes parce toujours matin soir enfants ami école fenêtre rue lettre réponse question beau important différent ensemble comprendre souvenir entre pays langue image cuisine jardin temps hier demain'),
    bad: W('maisson toujour enfents écolle fenètre réponce diférent ensenble comprandre cuissine'),
    fix: P('maisson maison enfents enfants ecole école diférent différent jardain jardin'),
    para: 'Chaque matin, les enfants vont à l’école en longeant la rivière et ils s’arrêtent toujours un instant près du vieux pont. Leur institutrice leur a demandé d’écrire une courte lettre sur l’endroit où ils vivent. La plupart ont décrit le jardin derrière la maison, la rue tranquille et les amis qui y jouent le soir. C’était une question simple, mais les réponses étaient différentes et souvent très belles.',
  },
  it: {
    ok: W('casa acqua persone perché sempre mattina sera bambini amico scuola finestra strada lettera risposta domanda bello importante diverso insieme capire ricordo tra paese lingua immagine cucina giardino tempo ieri domani'),
    bad: W('caasa perchee bambinni scuolla finesstra rispossta domannda inportante giardinno linguua'),
    fix: P('bambinni bambini finesstra finestra rispossta risposta giardinno giardino scuolla scuola'),
    para: 'Ogni mattina i bambini vanno a scuola lungo il fiume e si fermano sempre un momento vicino al vecchio ponte. La maestra ha chiesto loro di scrivere una breve lettera sul posto in cui vivono. Quasi tutti hanno descritto il giardino dietro la casa, la strada tranquilla e gli amici che giocano lì la sera. Era una domanda semplice, ma le risposte erano diverse e spesso molto belle.',
  },
  es: {
    ok: W('casa agua personas porque siempre mañana tarde niños amigo escuela ventana calle carta respuesta pregunta hermoso importante diferente juntos entender recuerdo entre país lengua imagen cocina jardín tiempo ayer noche'),
    bad: W('caasa porqque sienpre escuella ventanna respuessta pregunnta inportante jardinn tienpo'),
    fix: P('sienpre siempre escuella escuela ventanna ventana jardin jardín tienpo tiempo'),
    para: 'Cada mañana los niños van a la escuela por la orilla del río y siempre se detienen un momento junto al puente viejo. La maestra les pidió que escribieran una carta breve sobre el lugar donde viven. Casi todos describieron el jardín detrás de la casa, la calle tranquila y los amigos que juegan allí por la tarde. Era una pregunta sencilla, pero las respuestas fueron diferentes y a menudo muy hermosas.',
  },
  pt: {
    ok: W('casa água pessoas porque sempre manhã tarde crianças amigo escola janela rua carta resposta pergunta bonito importante diferente juntos entender lembrança entre país língua imagem cozinha jardim tempo ontem amanhã'),
    bad: W('caasa porqque senpre escolla janella respossta pergunnta inportante jardimm tenpo'),
    fix: P('senpre sempre jardimm jardim janella janela respossta resposta tenpo tempo'),
    para: 'Todas as manhãs as crianças vão para a escola pela margem do rio e param sempre um momento junto da ponte velha. A professora pediu que escrevessem uma carta curta sobre o lugar onde vivem. Quase todas descreveram o jardim atrás da casa, a rua tranquila e os amigos que brincam ali ao fim da tarde. Era uma pergunta simples, mas as respostas foram diferentes e muitas vezes muito bonitas.',
  },
  de: {
    ok: W('Haus Wasser Menschen weil immer Morgen Abend Kinder Freund Schule Fenster Straße Brief Antwort Frage schön wichtig verschieden zusammen verstehen Erinnerung zwischen Land Sprache Bild Küche Garten Wetter gestern sehen'),
    bad: W('Hauss Wassser Kindder Freundd Schulle Fennster Antwortt wichtigg zusamen verstehhen'),
    fix: P('Schulle Schule Fennster Fenster zusamen zusammen Gartn Garten Antwortt Antwort'),
    para: 'Jeden Morgen gehen die Kinder am Fluss entlang zur Schule, und sie bleiben immer einen Augenblick an der alten Brücke stehen. Ihre Lehrerin hat sie gebeten, einen kurzen Brief über den Ort zu schreiben, an dem sie leben. Die meisten haben den Garten hinter dem Haus beschrieben, die ruhige Straße und die Freunde, die dort am Abend spielen. Es war eine einfache Frage, aber die Antworten waren verschieden und oft sehr schön. Wir sehen uns morgen wieder und treffen die anderen im Klassenzimmer.',
  },
  hu: {
    ok: W('ház víz emberek mert mindig reggel este gyerekek barát iskola ablak utca levél válasz kérdés szép fontos különböző együtt érteni emlék között ország nyelv kép konyha kert idő tegnap holnap'),
    bad: W('házz vízz embberek minddig gyerrekek iskolla ablakk kérddés embrek országg'),
    fix: P('iskolla iskola ablakk ablak kérddés kérdés embrek emberek gyerrekek gyerekek'),
    para: 'A gyerekek minden reggel a folyó mellett mennek iskolába, és mindig megállnak egy pillanatra a régi híd közelében. A tanító néni azt kérte tőlük, hogy írjanak egy rövid levelet arról a helyről, ahol élnek. A legtöbben a ház mögötti kertet, a csendes utcát és a barátokat írták le, akik este ott játszanak. Egyszerű kérdés volt, de a válaszok különbözőek és gyakran nagyon szépek voltak. A legszebb levelet felolvasták az osztályban.',
  },
  uk: {
    ok: W('дім вода люди тому завжди ранок вечір діти друг школа вікно вулиця лист відповідь питання гарний важливий різний разом розуміти спогад між країна мова малюнок кухня сад погода вчора завтра'),
    bad: W('дімм водда людди завждди школла вікнно вулицця відповіддь питанння країнна'),
    fix: P('школла школа вікнно вікно вулицця вулиця питанння питання країнна країна'),
    para: 'Щоранку діти йдуть до школи вздовж річки і завжди на хвилину зупиняються біля старого мосту. Учителька попросила їх написати короткий лист про місце, де вони живуть. Більшість описала сад за будинком, тиху вулицю і друзів, які граються там увечері. Це було просте питання, але відповіді були різні й часто дуже гарні. Найкращий лист прочитали вголос у класі, і всі довго говорили про своє місто.',
  },
  tr: {
    ok: W('ev su insanlar çünkü her sabah akşam çocuklar arkadaş okul pencere sokak mektup cevap soru güzel önemli farklı birlikte anlamak hatıra arasında ülke dil resim mutfak bahçe hava dün yarın'),
    bad: W('evv suu insannlar çünküü çocukklar arkadaşş okkul pencerre mektupp güzzel'),
    fix: P('okkul okul pencerre pencere mektupp mektup güzzel güzel bahhçe bahçe'),
    para: 'Çocuklar her sabah nehir kenarından okula gider ve eski köprünün yanında her zaman bir an dururlar. Öğretmenleri onlardan yaşadıkları yer hakkında kısa bir mektup yazmalarını istedi. Çoğu evin arkasındaki bahçeyi, sessiz sokağı ve akşamları orada oynayan arkadaşlarını anlattı. Basit bir soruydu ama cevaplar farklı ve çoğu zaman çok güzeldi. En güzel mektup sınıfta yüksek sesle okundu ve herkes kendi şehri hakkında uzun uzun konuştu. Işık yavaşça pencereden içeri girdi.',
  },
  ru: {
    ok: W('дом вода люди потому всегда утро вечер дети друг школа окно улица письмо ответ вопрос красивый важный разный вместе понимать память между страна язык картина кухня сад погода вчера завтра'),
    bad: W('домм водда людди всегдда школла окнно улицца письммо вопросс сттрана'),
    fix: P('школла школа окнно окно улицца улица письммо письмо вопросс вопрос'),
    para: 'Каждое утро дети идут в школу вдоль реки и всегда на минуту останавливаются у старого моста. Учительница попросила их написать короткое письмо о месте, где они живут. Большинство описало сад за домом, тихую улицу и друзей, которые играют там вечером. Это был простой вопрос, но ответы были разными и часто очень красивыми. Лучшее письмо прочитали вслух в классе, и все долго говорили о своём городе.',
  },
  sr: {
    ok: W('кућа вода људи зато увек јутро вече деца друг школа прозор улица писмо одговор питање леп важан различит заједно разумети сећање између земља језик слика кухиња башта време јуче сутра'),
    bad: W('кућаа водда људди увекк школла прозорр улицца писммо питањее земљаа'),
    fix: P('школла школа прозорр прозор улицца улица писммо писмо водда вода'),
    para: 'Сваког јутра деца иду у школу поред реке и увек на тренутак застану код старог моста. Учитељица их је замолила да напишу кратко писмо о месту у којем живе. Већина је описала башту иза куће, мирну улицу и другове који се тамо играју увече. Било је то једноставно питање, али су одговори били различити и често веома лепи. Najlepše pismo pročitano je naglas u razredu, a svi su dugo govorili o svom gradu i o svojoj ulici.',
  },
  sk: {
    ok: W('dom voda ľudia pretože vždy ráno večer deti priateľ škola okno ulica list odpoveď otázka pekný dôležitý rôzny spolu rozumieť spomienka medzi krajina jazyk obraz kuchyňa záhrada počasie včera zajtra'),
    bad: W('domm vodda ľuddia vždyy školla oknno ulicca odpoveďď otázkka krajinna'),
    fix: P('školla škola oknno okno ulicca ulica otázkka otázka zahrada záhrada'),
    para: 'Každé ráno idú deti do školy popri rieke a vždy sa na chvíľu zastavia pri starom moste. Pani učiteľka ich požiadala, aby napísali krátky list o mieste, kde žijú. Väčšina opísala záhradu za domom, tichú ulicu a priateľov, ktorí sa tam večer hrajú. Bola to jednoduchá otázka, ale odpovede boli rôzne a často veľmi pekné. Najkrajší list prečítali nahlas v triede a všetci dlho hovorili o svojom meste.',
  },
  bg: {
    ok: W('къща вода хора защото винаги сутрин вечер деца приятел училище прозорец улица писмо отговор въпрос красив важен различен заедно разбирам спомен между страна език картина кухня градина време вчера утре'),
    bad: W('къщаа водда хорра винагги училищще прозорецц улицца писммо въпросс сттрана'),
    fix: P('училищще училище улицца улица писммо писмо въпросс въпрос градинна градина'),
    para: 'Всяка сутрин децата отиват на училище покрай реката и винаги спират за миг до стария мост. Учителката ги помоли да напишат кратко писмо за мястото, където живеят. Повечето описаха градината зад къщата, тихата улица и приятелите, които играят там вечер. Това беше прост въпрос, но отговорите бяха различни и често много красиви. Най-хубавото писмо беше прочетено на глас в клас и всички дълго говориха за своя град.',
  },
  hr: {
    ok: W('kuća voda ljudi zato uvijek jutro večer djeca prijatelj škola prozor ulica pismo odgovor pitanje lijep važan različit zajedno razumjeti sjećanje između zemlja jezik slika kuhinja vrt vrijeme jučer sutra'),
    bad: W('kućaa vodda ljuddi uvijekk školla prozorr ulicca pismmo pitanjee zemljaa'),
    fix: P('školla škola prozorr prozor ulicca ulica pismmo pismo vrjeme vrijeme'),
    para: 'Svakog jutra djeca idu u školu uz rijeku i uvijek na trenutak zastanu kod starog mosta. Učiteljica ih je zamolila da napišu kratko pismo o mjestu u kojem žive. Većina je opisala vrt iza kuće, mirnu ulicu i prijatelje koji se ondje igraju navečer. Bilo je to jednostavno pitanje, ali su odgovori bili različiti i često vrlo lijepi. Najljepše pismo pročitano je naglas u razredu, a svi su dugo govorili o svom gradu.',
  },
  el: {
    ok: W('σπίτι νερό άνθρωποι επειδή πάντα πρωί βράδυ παιδιά φίλος σχολείο παράθυρο δρόμος γράμμα απάντηση ερώτηση όμορφος σημαντικός διαφορετικός μαζί καταλαβαίνω ανάμνηση ανάμεσα χώρα γλώσσα εικόνα κουζίνα κήπος καιρός χθες αύριο'),
    bad: W('σπίττι νερρό άνθρωπποι πάνττα σχολλείο παράθθυρο δρόμμος γράμμμα ερώτησση γλώσσσα'),
    fix: P('σπίττι σπίτι σχολλείο σχολείο δρόμμος δρόμος σπιτι σπίτι γλωσσα γλώσσα'),
    para: 'Κάθε πρωί τα παιδιά πηγαίνουν στο σχολείο δίπλα στο ποτάμι και πάντα σταματούν για μια στιγμή κοντά στην παλιά γέφυρα. Η δασκάλα τους ζήτησε να γράψουν ένα σύντομο γράμμα για τον τόπο όπου ζουν. Τα περισσότερα περιέγραψαν τον κήπο πίσω από το σπίτι, τον ήσυχο δρόμο και τους φίλους που παίζουν εκεί το βράδυ. Ήταν μια απλή ερώτηση· οι απαντήσεις όμως ήταν διαφορετικές και συχνά πολύ όμορφες. Ποιος έγραψε το καλύτερο γράμμα; ΤΟ ΣΧΟΛΕΙΟ ΚΑΙ Ο ΔΡΟΜΟΣ ήταν οι λέξεις που έγραψαν όλοι.',
  },
  yi: {
    ok: W('הויז וואַסער מענטשן ווייַל שטענדיק מאָרגן אָוונט קינדער פֿרייַנד שול פֿענצטער גאַס בריוו ענטפֿער פֿראַגע שיין וויכטיק אַנדערש צוזאַמען פֿאַרשטיין געדענקען צווישן לאַנד שפּראַך בילד קיך גאָרטן וועטער נעכטן מאָרגן'),
    bad: W('הויזז וואַסערר מענטששן קינדערר פֿענצטערר בריווו שפּראַךך גאָרטןן וועטערר צוזאַמעןן'),
    fix: P('הויזז הויז קינדערר קינדער בריווו בריוו וואַסערר וואַסער וועטערר וועטער'),
    para: 'יעדן אינדערפֿרי גייען די קינדער אין שול לעבן דעם טייַך, און זיי שטעלן זיך שטענדיק אָפּ אויף אַ רגע בייַ דער אַלטער בריק. די לערערין האָט זיי געבעטן צו שרייַבן אַ קורצן בריוו וועגן דעם אָרט וווּ זיי וווינען. די מערסטע האָבן באַשריבן דעם גאָרטן הינטער דעם הויז, די שטילע גאַס און די פֿרייַנד וואָס שפּילן זיך דאָרט אין אָוונט. עס איז געווען אַ פּשוטע פֿראַגע, אָבער די ענטפֿערס זענען געווען אַנדערש און אָפֿט זייער שיין. דעם בעסטן בריוו האָט מען געלייענט אין קלאַס.',
  },
  cs: {
    ok: W('dům voda lidé protože vždy ráno večer děti přítel škola okno ulice dopis odpověď otázka krásný důležitý různý spolu rozumět vzpomínka mezi země jazyk obraz kuchyně zahrada počasí včera zítra'),
    bad: W('důmm vodda liddé vždyy školla oknno ulicce dopiss otázkka zahradda'),
    fix: P('školla škola oknno okno otázkka otázka dopiss dopis zahradda zahrada'),
    para: 'Každé ráno jdou děti do školy podél řeky a vždy se na chvíli zastaví u starého mostu. Paní učitelka je požádala, aby napsaly krátký dopis o místě, kde žijí. Většina popsala zahradu za domem, tichou ulici a přátele, kteří si tam večer hrají. Byla to jednoduchá otázka, ale odpovědi byly různé a často velmi krásné. Nejhezčí dopis přečetli nahlas ve třídě a všichni dlouho mluvili o svém městě.',
  },
  pl: {
    ok: W('dom woda ludzie ponieważ zawsze rano wieczór dzieci przyjaciel szkoła okno ulica list odpowiedź pytanie piękny ważny różny razem rozumieć wspomnienie między kraj język obraz kuchnia ogród pogoda wczoraj jutro'),
    bad: W('domm wodda ludzzie zawszee szkołła oknno ulicca odpowiedźź pytannie ogródd'),
    fix: P('szkołła szkoła oknno okno ulicca ulica pytannie pytanie szkola szkoła'),
    para: 'Każdego ranka dzieci idą do szkoły wzdłuż rzeki i zawsze zatrzymują się na chwilę przy starym moście. Nauczycielka poprosiła je, żeby napisały krótki list o miejscu, w którym mieszkają. Większość opisała ogród za domem, cichą ulicę i przyjaciół, którzy bawią się tam wieczorem. To było proste pytanie, ale odpowiedzi były różne i często bardzo piękne. Najładniejszy list przeczytano na głos w klasie i wszyscy długo rozmawiali o swoim mieście.',
  },
  hy: {
    ok: W('տուն ջուր մարդիկ որովհետև միշտ առավոտ երեկո երեխաներ ընկեր դպրոց պատուհան փողոց նամակ պատասխան հարց գեղեցիկ կարևոր տարբեր միասին հասկանալ հիշողություն միջև երկիր լեզու նկար խոհանոց այգի եղանակ երեկ վաղը'),
    bad: W('տուււն ջուրր մարդդիկ միշշտ դպրոցց պատուհհան փողոցց նամակկ հարցց լեզուու'),
    fix: P('դպրրոց դպրոց դպրոցց դպրոց նամակկ նամակ փողոցց փողոց հարցց հարց'),
    para: 'Ամեն առավոտ երեխաները գնում են դպրոց գետի ափով և միշտ մի պահ կանգ են առնում հին կամրջի մոտ։ Ուսուցչուհին խնդրեց նրանց գրել կարճ նամակ այն վայրի մասին, որտեղ նրանք ապրում են։ Շատերը նկարագրեցին տան հետևի այգին, հանգիստ փողոցը և ընկերներին, որոնք այնտեղ խաղում են երեկոյան։ Դա պարզ հարց էր, բայց պատասխանները տարբեր էին և հաճախ շատ գեղեցիկ։ Ո՞վ գրեց ամենալավ նամակը։ Ամենալավ նամակը բարձրաձայն կարդացին դասարանում, և բոլորը երկար խոսեցին իրենց քաղաքի մասին։',
  },
  sq: {
    ok: W('shtëpi ujë njerëz sepse gjithmonë mëngjes mbrëmje fëmijë mik shkollë dritare rrugë letër përgjigje pyetje bukur rëndësishëm ndryshëm bashkë kuptoj kujtim midis vend gjuhë pamje kuzhinë kopsht mot dje nesër'),
    bad: W('shtëppi ujëë njerrëz gjithmonnë shkolllë dritarre rruggë letërr pyetjje kopshtt'),
    fix: P('shkolllë shkollë dritarre dritare pyetjje pyetje mëngjess mëngjes kopshtt kopsht'),
    para: 'Çdo mëngjes fëmijët shkojnë në shkollë përgjatë lumit dhe ndalen gjithmonë për një çast pranë urës së vjetër. Mësuesja u kërkoi të shkruanin një letër të shkurtër për vendin ku jetojnë. Shumica përshkruan kopshtin pas shtëpisë, rrugën e qetë dhe miqtë që luajnë atje në mbrëmje. Ishte një pyetje e thjeshtë, por përgjigjet ishin të ndryshme dhe shpesh shumë të bukura. Letra më e mirë u lexua me zë të lartë në klasë dhe të gjithë folën gjatë për qytetin e tyre.',
  },
  mk: {
    ok: W('куќа вода луѓе затоа секогаш утро вечер деца пријател училиште прозорец улица писмо одговор прашање убав важен различен заедно разбира спомен меѓу земја јазик слика кујна градина време вчера утре'),
    bad: W('куќаа водда луѓее секогашш училиштее прозорецц улицца писммо прашањее земјаа'),
    fix: P('улицца улица писммо писмо водда вода градинна градина прозорецц прозорец'),
    para: 'Секое утро децата одат на училиште покрај реката и секогаш застануваат за миг кај стариот мост. Учителката ги замоли да напишат кратко писмо за местото каде што живеат. Повеќето ја опишаа градината зад куќата, тивката улица и пријателите што играат таму навечер. Тоа беше едноставно прашање, но одговорите беа различни и често многу убави. Најубавото писмо беше прочитано на глас во одделението и сите долго зборуваа за својот град.',
  },
  eo: {
    ok: W('domo akvo homoj ĉar ĉiam mateno vespero infanoj amiko lernejo fenestro strato letero respondo demando bela grava diversa kune kompreni memoro inter lando lingvo bildo kuirejo ĝardeno vetero hieraŭ morgaŭ'),
    bad: W('dommo akvvo hommoj ĉiamm lernejjo fenesstro stratto letterro demanddo ĝardenno'),
    fix: P('dommo domo fenesstro fenestro stratto strato demanddo demando lernejjo lernejo'),
    para: 'Ĉiumatene la infanoj iras al la lernejo laŭ la rivero kaj ĉiam haltas dum momento apud la malnova ponto. Ilia instruistino petis ilin skribi mallongan leteron pri la loko, kie ili loĝas. La plej multaj rakontis pri la ĝardeno malantaŭ la domo, pri la trankvila strato kaj pri la amikoj, kiuj ludas tie vespere. Ĝi estis simpla demando, sed la respondoj estis diversaj kaj ofte tre belaj. La plej bonan leteron oni laŭte legis en la klaso, kaj ĉiuj longe parolis pri sia urbo.',
  },
  la: {
    ok: W('domus aqua homines quia semper mane vesper pueri amicus schola fenestra via epistula responsum quaestio pulcher magnus varius simul intellegere memoria inter terra lingua imago culina hortus tempus heri cras'),
    bad: W('dmus aqqua homminnes sempper schholla fenesttra epistulla responnsum linggua horttus'),
    fix: P('domsu domus sempper semper epistulla epistula horttus hortus linggua lingua'),
    para: 'Pueri cotidie mane ad scholam secundum flumen eunt et semper paulisper prope pontem veterem consistunt. Magistra eos rogavit ut brevem epistulam de loco in quo habitant scriberent. Plerique hortum post domum, viam quietam et amicos qui ibi vesperi ludunt descripserunt. Quaestio simplex erat, sed responsa varia et saepe pulcherrima fuerunt. Optima epistula in schola clara voce lecta est, et omnes diu de urbe sua locuti sunt. Iuvenis uva vinum et ius amat; juvenis et vva idem sunt.',
  },
};

// Limbi cu dicționar „listă de cuvinte” (acoperire parțială) — ortografia este dezactivată implicit.
export const PARTIAL = {
  crh: 'Balalar er saba özen boyunca mektepke kete ve eski köpür yanında bir daqqa toqtaylar. Ocaları olardan yaşağan yerleri aqqında qısqa bir mektüp yazmalarını rica etti. Çoqusı evniñ artındaki bağçanı, tınç soqaqnı ve aqşam anda oynağan dostlarını tarif etti. Bu adiy bir sual edi, amma cevaplar farqlı ve çoq vaqıt pek dülber edi. Eñ yahşı mektüp sınıfta yüksek sesnen oquldı.',
  rue: 'Каждый рано діти ідуть до школы коло рікы і все ся на хвільку заставлять при старім мості. Учітелька їх попросила, жебы написали короткый лист о місці, де жыють. Векшына описала загороду за хыжов, тиху уліцю і приятелів, котры ся там вечур бавлять. Было то просте вопрошіня, але одповіді были розлічны і часто барз красны. Найкрасшый лист прочітали наголос у класі.',
  rmy: 'Sako detharin e čhavore džan ki škola paša o paj thaj sajekh ačhen jekh momento paša o purano phurt. Lengi sikavni mangla lendar te ramon jekh skurto lil pala o than kaj von bešen. But lendar ramosarde pala e bar palal o kher, pala o lokho drom thaj pala e amala save khelen othe rakjate. Sas jekh lokho pučhipen, numaj e anglune sas aver thaj but šukar.',
};

// Text suplimentar pentru evaluarea detecției (ferestre de 3–50 de cuvinte se taie din para + extra).
export const EXTRA = {
  hu: 'Tegnap este sokáig beszélgettünk a barátaimmal arról, hogy mit fogunk csinálni a nyáron. Én szeretnék elutazni a tengerhez, de még nem tudom, hogy lesz-e elég pénzem. A testvérem azt mondta, hogy inkább maradjunk otthon, mert a kertben is sok a munka. Végül megegyeztünk abban, hogy júliusban egy hétre elmegyünk a hegyekbe.',
  uk: 'Учора ввечері ми довго розмовляли з друзями про те, що будемо робити влітку. Я хотів би поїхати до моря, але ще не знаю, чи вистачить мені грошей. Мій брат сказав, що краще залишитися вдома, бо в саду теж багато роботи. Зрештою ми домовилися, що в липні на тиждень поїдемо в гори.',
  tr: 'Dün akşam arkadaşlarımla yazın ne yapacağımız hakkında uzun uzun konuştuk. Ben denize gitmek istiyorum ama yeterli param olup olmayacağını henüz bilmiyorum. Kardeşim evde kalmamızın daha iyi olacağını söyledi, çünkü bahçede de çok iş var. Sonunda temmuz ayında bir haftalığına dağlara gitmeye karar verdik.',
  crh: 'Tünevin aqşam dostlarımnen yazda ne yapacağımız aqqında çoq laf ettik. Men deñizge barmağa isteyim, amma param yeter mi, daa bilmeyim. Qardaşım evde qalğanımız daa yahşı olur dedi, çünki bağçada da iş çoq. Soñunda iyül ayında bir aftağa dağlarğa barmağa qarar berdik. Qırımtatar tili bizim ana tilimizdir ve onı saqlamaq kerek.',
  ru: 'Вчера вечером мы долго разговаривали с друзьями о том, что будем делать летом. Я хотел бы поехать к морю, но ещё не знаю, хватит ли мне денег. Мой брат сказал, что лучше остаться дома, потому что в саду тоже много работы. В конце концов мы решили, что в июле на неделю поедем в горы.',
  sr: 'Синоћ смо дуго разговарали са друговима о томе шта ћемо радити на лето. Ја бих волео да одем на море, али још не знам да ли ћу имати довољно новца. Мој брат је рекао да је боље да останемо код куће, јер и у башти има много посла. На крају смо се договорили да у јулу одемо на недељу дана у планине. Sinoć smo dugo razgovarali sa drugovima o tome šta ćemo raditi na leto. Ja bih voleo da odem na more, ali još ne znam da li ću imati dovoljno novca. Lepo vreme nas je uvek radovalo, a deca su se igrala ovde gde je reka mirna.',
  sk: 'Včera večer sme sa s priateľmi dlho rozprávali o tom, čo budeme robiť v lete. Ja by som chcel ísť k moru, ale ešte neviem, či budem mať dosť peňazí. Môj brat povedal, že bude lepšie zostať doma, pretože aj v záhrade je veľa práce. Nakoniec sme sa dohodli, že v júli pôjdeme na týždeň do hôr.',
  bg: 'Снощи дълго разговаряхме с приятелите за това какво ще правим през лятото. Аз бих искал да отида на море, но още не знам дали ще имам достатъчно пари. Брат ми каза, че е по-добре да останем вкъщи, защото и в градината има много работа. Накрая се разбрахме през юли да отидем за една седмица в планината.',
  hr: 'Sinoć smo dugo razgovarali s prijateljima o tome što ćemo raditi na ljeto. Ja bih volio otići na more, ali još ne znam hoću li imati dovoljno novca. Moj brat je rekao da je bolje ostati kod kuće jer i u vrtu ima mnogo posla. Na kraju smo se dogovorili da u srpnju odemo na tjedan dana u planine. Lijepo vrijeme uvijek nas je veselilo, a djeca su se igrala ovdje gdje je rijeka mirna.',
  el: 'Χθες το βράδυ μιλήσαμε πολλή ώρα με τους φίλους μας για το τι θα κάνουμε το καλοκαίρι. Εγώ θα ήθελα να πάω στη θάλασσα, αλλά δεν ξέρω ακόμα αν θα έχω αρκετά χρήματα. Ο αδελφός μου είπε ότι είναι καλύτερα να μείνουμε στο σπίτι, γιατί και στον κήπο υπάρχει πολλή δουλειά.',
  yi: 'נעכטן אין אָוונט האָבן מיר לאַנג גערעדט מיט די פֿרייַנד וועגן דעם וואָס מיר וועלן טאָן אין זומער. איך וואָלט געוואָלט פֿאָרן צום ים, אָבער איך ווייס נאָך ניט צי איך וועל האָבן גענוג געלט. מייַן ברודער האָט געזאָגט אַז עס איז בעסער צו בלייַבן אין דער היים, ווייַל אין גאָרטן איז אויך דאָ אַ סך אַרבעט.',
  cs: 'Včera večer jsme si s přáteli dlouho povídali o tom, co budeme dělat v létě. Já bych chtěl jet k moři, ale ještě nevím, jestli budu mít dost peněz. Můj bratr řekl, že bude lepší zůstat doma, protože i na zahradě je hodně práce. Nakonec jsme se dohodli, že v červenci pojedeme na týden do hor.',
  pl: 'Wczoraj wieczorem długo rozmawialiśmy z przyjaciółmi o tym, co będziemy robić latem. Chciałbym pojechać nad morze, ale jeszcze nie wiem, czy będę miał dość pieniędzy. Mój brat powiedział, że lepiej zostać w domu, ponieważ w ogrodzie też jest dużo pracy. W końcu umówiliśmy się, że w lipcu pojedziemy na tydzień w góry.',
  hy: 'Երեկ երեկոյան մենք երկար խոսեցինք ընկերների հետ այն մասին, թե ինչ ենք անելու ամռանը։ Ես կուզենայի գնալ ծով, բայց դեռ չգիտեմ՝ արդյոք բավական գումար կունենամ։ Եղբայրս ասաց, որ ավելի լավ է մնալ տանը, որովհետև այգում էլ շատ աշխատանք կա։',
  rue: 'Вчера вечур сьме ся довго бісідовали з приятелями о тім, што будеме робити в літі. Я бы хотів іти ку морю, але іщі не знам, ці буду мати дость пінязей. Мій брат повів, же ліпше буде зістати дома, бо і в загороді є много роботы. На конець сьме ся договорили, же в юлу підеме на тыждень до гір. Русиньскый язык є наш материньскый язык і треба го хранити.',
  sq: 'Mbrëmë folëm gjatë me miqtë për atë që do të bëjmë në verë. Unë do të doja të shkoja në det, por ende nuk e di nëse do të kem para të mjaftueshme. Vëllai im tha se është më mirë të rrimë në shtëpi, sepse edhe në kopsht ka shumë punë. Në fund ramë dakord që në korrik të shkojmë për një javë në male.',
  mk: 'Синоќа долго разговаравме со пријателите за тоа што ќе правиме летото. Јас би сакал да одам на море, но сè уште не знам дали ќе имам доволно пари. Брат ми рече дека е подобро да останеме дома, бидејќи и во градината има многу работа. На крајот се договоривме во јули да одиме една недела на планина.',
  rmy: 'Erati but vakerdam e amalenca pala so ka keras ando milaj. Me kamav te džav ki derjav, numaj ni džanav vi akana te si man dosta love. Muro phral phendas ke maj mišto si te ačhas khere, kaj vi andi bar si but buti. Ko agor phendam ke ando juli ka džas jekh kurko ande plaja. E romani čhib si amari dajaki čhib thaj trubul te arakhas la.',
  eo: 'Hieraŭ vespere ni longe parolis kun la amikoj pri tio, kion ni faros en la somero. Mi ŝatus vojaĝi al la maro, sed mi ankoraŭ ne scias, ĉu mi havos sufiĉe da mono. Mia frato diris, ke estas pli bone resti hejme, ĉar ankaŭ en la ĝardeno estas multe da laboro. Fine ni interkonsentis, ke en julio ni iros por unu semajno al la montoj.',
  la: 'Heri vesperi diu cum amicis de eis rebus locuti sumus quas aestate facturi sumus. Ego ad mare proficisci velim, sed nondum scio num satis pecuniae habiturus sim. Frater meus dixit melius esse domi manere, quia in horto quoque multum laboris est. Postremo constituimus ut mense Iulio per septem dies in montes eamus. Gallia est omnis divisa in partes tres, quarum unam incolunt Belgae.',
  de: 'Gestern Abend haben wir lange mit den Freunden darüber gesprochen, was wir im Sommer machen werden. Ich würde gern ans Meer fahren, aber ich weiß noch nicht, ob ich genug Geld haben werde. Mein Bruder hat gesagt, dass es besser ist, zu Hause zu bleiben, weil es auch im Garten viel Arbeit gibt.',
  it: 'Ieri sera abbiamo parlato a lungo con gli amici di quello che faremo in estate. Io vorrei andare al mare, ma non so ancora se avrò abbastanza soldi. Mio fratello ha detto che è meglio restare a casa, perché anche in giardino c’è molto lavoro. Alla fine abbiamo deciso che a luglio andremo una settimana in montagna.',
  en: 'Last night we talked for a long time with our friends about what we are going to do in the summer. I would like to go to the sea, but I do not know yet whether I will have enough money. My brother said that it would be better to stay at home, because there is a lot of work in the garden as well.',
  ro: 'Aseară am vorbit mult cu prietenii despre ce vom face la vară. Eu aș vrea să merg la mare, dar încă nu știu dacă voi avea destui bani. Fratele meu a spus că e mai bine să rămânem acasă, pentru că și în grădină este multă treabă. Până la urmă am hotărât ca în iulie să mergem o săptămână la munte.',
  fr: 'Hier soir, nous avons longuement parlé avec nos amis de ce que nous ferons cet été. J’aimerais aller à la mer, mais je ne sais pas encore si j’aurai assez d’argent. Mon frère a dit qu’il valait mieux rester à la maison, parce qu’il y a aussi beaucoup de travail au jardin.',
  es: 'Anoche hablamos mucho tiempo con los amigos sobre lo que haremos en verano. A mí me gustaría ir al mar, pero todavía no sé si tendré suficiente dinero. Mi hermano dijo que es mejor quedarnos en casa, porque en el jardín también hay mucho trabajo. Al final decidimos que en julio iremos una semana a la montaña.',
  pt: 'Ontem à noite falámos muito tempo com os amigos sobre o que vamos fazer no verão. Eu gostaria de ir à praia, mas ainda não sei se terei dinheiro suficiente. O meu irmão disse que é melhor ficarmos em casa, porque no jardim também há muito trabalho. No fim decidimos que em julho iremos uma semana para a serra.',
};
