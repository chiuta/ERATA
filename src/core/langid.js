// Detecție de limbă proprie: cuvinte funcționale, litere distinctive, terminații și elisiuni.
// Listele sunt redactate manual pentru acest proiect (nu provin din corpusuri sau biblioteci externe).
// Un cuvânt funcțional prezent în mai multe limbi contribuie cu 1/k din greutate fiecărei limbi,
// astfel încât formele ambigue (de, que, se, no, e, a...) nu decid singure.

import { scriptCounts } from './text.js';

const L = (s) => new Set(s.split(/\s+/).filter(Boolean));

export const STOPWORDS = {
  ro: L(`și de la în cu pe un o a că să nu este sunt care pentru din mai dar sau ca al ale ai ei el ea eu tu noi voi lor cum când unde foarte
    acest această acești acestea fost fi va vor am ați au are avea ne vă își se mi ți doar după între fără până despre peste sub prin către decât
    deci iar însă ci nici tot toate orice nimic aici acolo acum apoi atunci încă deja cel cea cei cele unei unui unor lui ar aș fiind dacă
    acel acea aceea aceia aceste aceasta asta eram era erau fie fiecare vom veți vei putea poate pot putem ceva cineva nimeni cât câte câți câtă
    cărei cărui căror ceea ce cine mea mei mele meu tău tale ta său sa sale săi noastră nostru voastră vostru îți îmi mă într dintr spre lângă
    deoarece fiindcă totuși așadar chiar numai prea tare mult multă mulți multe puțin puțină bine rău așa astfel cam mereu uneori niciodată
    ieri azi mâine astăzi seara dimineața stau stă merg merge vine vin făcut face fac zice spune spus dat vrea vreau trebuie fost sunt eram
    mine tine el ei dânsul dânsa ale altă alt alte alți altul altfel anume sper ori niște nişte unele unii unul una`),
  en: L(`the a of and to in is that it for was on are as with his they be at one have this from or had by not but what all were we when your can said
    there use an each which she do how their if will up other about out many then them these so some her would make like him into time has look
    two more go see no way could my than been who its now people only over you i he me our
    because while where why very just also any such much most being does did done doing am should might must shall may after before again
    against between during through under until above below off down own same too both few those here once every another still yet never always
    often rather quite almost already enough around among without within upon toward towards whether either neither nor although though
    unless since whose whom itself himself herself themselves myself yourself ourselves yours mine ours theirs hers don isn aren wasn weren
    hasn haven hadn doesn didn won wouldn can couldn shouldn let lets get got gets going gone made makes take took taken give gave given
    know knew known think thought want wanted need needed come came say says tell told ask asked work works first last new old good great
    little own right big high small large next early young important able`),
  fr: L(`le la les de des du un une et est en que qui dans pour pas sur au aux a ce cette ces il elle ils elles nous vous je tu ne se sont avec par plus
    ou mais son sa ses leur leurs été être avoir comme tout très bien aussi fait y où donc car ni si mon ma mes ton ta tes notre votre
    cet quel quelle quels quelles lequel laquelle lesquels dont chez sous vers entre depuis pendant avant après sans contre selon malgré lors
    alors puis encore déjà jamais toujours souvent parfois peu beaucoup trop assez moins autre autres même mêmes chaque plusieurs quelques
    quelque aucun aucune personne rien tous toutes toute ceux celle celles celui ceci cela ça là ici voici voilà était étaient sera seront
    serait avait avaient avons avez ont ai as aura auront eu eue suis es sommes êtes fut faire fais font fera peut peuvent pouvoir doit doivent
    devoir veut veulent vouloir dit dire va vont aller me te lui moi toi eux soi nos vos nôtre vôtre quand comment pourquoi lorsque puisque
    parce quoique ainsi cependant pourtant oui non était fois jour jours`),
  es: L(`el la los las de del que y e a en un una es se no por con para su sus al lo como más pero o este esta estos estas muy ya también fue son ha han
    hay sin sobre entre cuando todo ser está están yo tú él ella nosotros ellos mi mis tu tus nos les le
    ese esa esos esas eso esto aquel aquella aquellos aquellas aquello otro otra otros otras mismo misma mismos mismas cada todos todas toda
    tanto tanta tantos tantas poco poca pocos pocas mucho mucha muchos muchas algo alguien alguno alguna algunos algunas ninguno ninguna nadie
    nada ni sí tampoco además aunque porque pues sino donde dónde cómo qué quién quiénes cuál cuáles cuándo cuánto cuánta hasta desde durante
    ante antes después ahora entonces siempre nunca aquí allí allá así bien mal mejor peor menos casi solo sólo había habían hubo he has hemos
    habéis era eran fui fueron será serán sería soy eres somos sois estaba estaban estoy estás estamos estuvo tiene tienen tengo tienes
    tenemos puede pueden podía hacer hace hacen hizo dice dicen dijo ir va van voy vamos ver visto te ellas ustedes usted vosotros vuestro
    vuestra nuestro nuestra suyo suya`),
  pt: L(`o a os as de do da dos das que e em um uma para com não se por mais como mas foi são ao aos seu sua seus suas ele ela eles elas nos já também
    muito só pelo pela está tem têm ser até quando onde isso este esta eu tu você vocês
    no na nas num numa nuns numas pelos pelas dum duma àquele aquele aquela aquilo isto esse essa esses essas estes estas outro outra outros
    outras mesmo mesma cada todo toda todos todas tanto tanta tantos pouco pouca muitos muita muitas algum alguma alguns algumas nenhum nenhuma
    ante ninguém nada algo nem sim ou porque pois porém contudo todavia embora enquanto entre sobre sem sob após antes depois durante desde agora
    então sempre nunca aqui ali lá assim bem mal melhor pior menos quase havia haviam houve tinha tinham tive teve foram será serão seria era
    eram sou és somos estou estás estamos estava estavam esteve tenho tens temos pode podem podia fazer faz fazem fez diz dizem disse ir vai
    vão vou vamos ver visto me te lhe lhes meu minha meus minhas teu tua nosso nossa vosso vossa dele dela deles delas nele nela neles nelas`),
  it: L(`il lo la i gli le di a o del della dei delle che e in un una per con non è sono si da su come più ma anche o questo questa nel nella al alla ha
    hanno essere molto già loro io tu lui lei noi voi mi ti ci vi
    uno dello degli dal dalla dai dalle nei nelle sul sulla sui sulle col coi allo agli alle questi queste quello quella quelli quelle stesso
    stessa stessi altro altra altri altre ogni tutto tutta tutti tutte nessuno nessuna niente nulla qualche qualcuno qualcosa ancora sempre mai
    quando dove perché poiché mentre sebbene però quindi dunque allora poi prima dopo durante fra tra senza sotto sopra verso presso contro
    oltre fino qui qua lì così bene male meglio peggio meno poco troppo tanto quanto era erano fu furono sarà saranno sarebbe ero sei siamo
    siete stato stata stati state ho hai abbiamo avete aveva avevano ebbe avrà fa fanno fatto può possono potere deve devono dovere vuole
    vogliono volere dice dicono detto va vanno andare vedere mio mia miei mie tuo tua tuoi tue suo sua suoi sue nostro nostra vostro vostra
    siano sia siamo siete devo devi dobbiamo facciamo fare fatto dire dico vado vai vedo so sai sa sanno voglio vuoi posso puoi possiamo
    davvero domani oggi ieri stasera adesso ora subito spesso forse certo magari sì grazie prego ciao nostri nostre vostri vostre suoi
    cui quale quali chi cosa cose dentro fuori accanto lontano vicino contro insieme invece infatti inoltre ovvero oppure eppure
    tuttavia comunque quindi pure neanche nemmeno neppure affatto abbastanza assai piuttosto circa quasi solo soltanto sempre
    sulla nello negli nelle nei dall dell all nell sull`),
  de: L(`der die das und ist in den von zu mit sich des auf für nicht ein eine als auch es an werden aus er hat dass sie nach wird bei einer um am
    sind noch wie einem über einen so zum war haben nur oder aber vor zur bis mehr durch man sein wurde sei ich du wir ihr
    dem eines wenn weil ob denn doch schon wieder immer nie niemals sehr viel viele vielen wenig wenige alle allen alles jede jeder jedes jeden
    kein keine keinen keinem keiner mein meine meinen dein deine seine seinen ihre ihren unser unsere euer dieser diese dieses diesem diesen
    jener welche welcher welches was wer wem wen wo wohin woher warum wann wieso hier dort da dann damit dafür dagegen darauf daran darüber
    darum deshalb deswegen daher jedoch trotz während wegen gegen ohne unter zwischen seit im ins vom beim ans aufs fürs hatte hatten wäre
    wären wurden worden gewesen geworden kann können konnte muss müssen musste soll sollen sollte will wollen wollte darf dürfen mag möchte
    bin bist seid habe hast habt ihm ihn ihnen mir mich dir dich uns euch
    heute morgen gestern jetzt später früher bald oft selten manchmal vielleicht wirklich eigentlich sogar etwa fast kaum genug ganz gar
    gut besser beste schlecht groß klein neu alt lang kurz hoch früh spät erst zuerst zuletzt anders gleich beide beiden mal doch
    ja nein bitte danke leider also nämlich außerdem zudem übrigens bereits endlich sofort gerade nun`),
  nl: L(`de het een en van in is dat op te zijn met voor niet aan er maar om ook als dan bij nog uit naar door over ze zich ik je hij wij
    dit deze die zo wat wie waar waarom wanneer hoe omdat toen terwijl want of zonder tussen tegen onder boven naast achter tijdens sinds tot
    hun haar hem ons onze mijn jouw uw zij jullie u wordt worden werd werden geweest heeft hebben had hadden kan kunnen kon konden moet
    moeten moest zal zullen zou zouden wil willen wilde mag mogen alle alles veel weinig meer meest geen niets niemand iets iemand elke
    ieder andere ander zelf nu hier daar dus echter toch al weer altijd nooit vaak soms heel zeer erg
    vandaag morgen gisteren later vroeger misschien echt eigenlijk zelfs bijna nauwelijks genoeg best goed beter slecht groot klein nieuw oud
    lang kort hoog laat eerst anders gelijk beide ja nee alsjeblieft dank helaas ook verder bovendien overigens reeds eindelijk meteen
    net ons naar mij mijn me haar`),
  // ---- limbi adăugate în 0.5.0 (liste redactate manual pentru ERATA) ----
  hu: L(`a az és hogy nem is egy ez meg de már csak még volt van vagy mint el ki be fel le át rá ide oda itt ott most majd mert ha akkor amikor
    ami aki amely azt ezt ennek annak ezek azok én te ő mi ti ők engem téged őt minket nekem neked neki nekünk velem vele által alatt fölött
    között mellett után előtt nélkül szerint miatt felé óta pedig azonban tehát így úgy olyan ilyen minden semmi valami senki valaki mindig
    soha nagyon sok kevés több kell lehet lesz lett lenne vannak voltak nincs sincs igen talán szintén illetve valamint ahol hol mikor miért
    hogyan mit kit melyik saját másik más első új jó nagy kis vagyok vagy vagyunk voltam lehetett fog fogok kellett tud tudom akar szeretnék
    egyik sem se pedig hanem mégis ezért azért mivel bár habár amíg míg mindenki bárki akár egész néhány ma holnap tegnap nap év idő`),
  tr: L(`ve bir bu da de için ile ama çok daha en gibi kadar sonra önce her ne o ben sen biz siz onlar şu mi mı mu mü değil var yok evet hayır
    ya veya ki ise bile hem sadece artık şimdi burada orada nasıl neden niçin nerede hangi kim kendi tüm bütün bazı hiç olarak olan oldu
    olduğu olur olmak etmek yapmak diye göre karşı üzere rağmen beri dolayı çünkü fakat ancak yani böyle şöyle öyle bana sana ona bize size
    onu bunu beni seni benim senin onun bizim sizin onların iyi büyük küçük yeni eski gün yıl zaman bugün yarın dün şey biri birkaç başka
    aynı diğer ayrıca eğer zaten henüz hemen belki tabii lütfen teşekkürler merhaba değildir vardır yoktur olacak edildi yapılır gerekir
    istiyorum biliyorum geldi gitti dedi içinde üzerinde arasında tarafından`),
  crh: L(`ve bir bu da de içün ile amma lâkin çoq daa eñ kibi qadar soñ evel er ne o men sen biz siz olar şu mı mi degil bar yoq ebet yaki ki
    ise em tek endi şimdi mında anda nasıl qayda qaysı kim öz bütün bazı iç olaraq olğan oldı olur olmaq etmek yapmaq dep köre qarşı berli
    çünki yani böyle öyle maña saña oña bizge sizge onı bunı meni seni menim seniñ onıñ bizim siziñ olarnıñ yahşı büyük kiçik yañı eski kün
    yıl vaqıt bugün yarın tünevin şey başqa aynı diger eger zaten belki sağ oluñız selâm degildir bardır yoqtır olacaq kerek isteyim bilem
    keldi ketti dedi içinde üstünde arasında tarafından qırım qırımtatar tili halq ana yurt em de ya`),
  sk: L(`a aj ale alebo ako ak je sú som si sme ste bol bola bolo boli byť bude budú na v vo z zo s so k ku do od o po pri pre pred za nad pod
    medzi bez cez u to ten tá tí tie toto tento táto že keď kde kto čo prečo ktorý ktorá ktoré aby lebo pretože preto však už ešte len iba
    veľmi viac menej tak tu tam teraz potom vždy nikdy nie áno ja ty on ona ono my vy oni ma ťa ho ju nás vás ich mi ti mu jej nám vám im
    môj tvoj jeho náš váš svoj sa by ani či napríklad podľa počas okrem všetko všetci každý nič niečo niekto môže musí má majú mať
    alebo tiež takže hoci kým pokiaľ iný iná iné sám dnes zajtra včera deň rok čas dobrý veľký malý nový chcem viem bolo budem môžem`),
  cs: L(`a i ale nebo jako když je jsou jsem jsi jsme jste byl byla bylo byli být bude budou na v ve z ze s se k ke do od o po při pro před za
    nad pod mezi bez přes u to ten ta ti ty toto tento tato že kde kdo co proč který která které aby protože proto však už ještě jen pouze
    velmi více méně tak tady tam teď nyní potom vždy nikdy ne ano já on ona ono my vy oni mě tě ho ji nás vás jich mi mu jí nám vám jim můj
    tvůj jeho náš váš svůj si by ani či například podle během kromě všechno všichni každý nic něco někdo může musí má mají mít
    také takže ačkoli dokud pokud jiný jiná jiné sám dnes zítra včera den rok čas dobrý velký malý nový chci vím budu mohu jestli než`),
  hr: L(`i a ali ili kao kad kada je su sam si smo ste bio bila bilo bili biti će ću ćemo na u iz s sa k ka do od o po pri za pred nad pod među
    bez kroz kod to taj ta ti te ovo ovaj ova da gdje tko što zašto koji koja koje jer zato međutim već još samo vrlo više manje tako ovdje
    tamo sada onda uvijek nikad nikada ne ja on ona ono mi vi oni me ga ju nas vas ih mu joj nam vam im moj tvoj njegov naš vaš svoj se bi
    ni li također prema tijekom osim sve svi svaki ništa nešto netko može mora ima imaju imati nije nisu
    lijepo vrijeme riječ svijet dijete mjesto čovjek dio poslije prije danas sutra jučer tjedan dan godina dobar velik mali novi želim znam
    budem mogu ako nego općina točno sretan tisuća kruh uvjet`),
  sr: L(`i a ali ili kao kad kada je su sam si smo ste bio bila bilo bili biti će ću ćemo na u iz s sa k ka do od o po pri za pred nad pod među
    bez kroz kod to taj ta ti te ovo ovaj ova da gde ko šta što zašto koji koja koje jer zato međutim već još samo veoma više manje tako ovde
    tamo sada onda uvek nikad nikada ne ja on ona ono mi vi oni me ga je nas vas ih mu joj nam vam im moj tvoj njegov naš vaš svoj se bi
    ni li takođe prema tokom osim sve svi svaki ništa nešto neko može mora ima imaju imati nije nisu treba
    lepo vreme reč svet dete mesto čovek deo posle pre danas sutra juče nedelja dan godina dobar veliki mali novi želim znam
    budem mogu ako nego opština tačno srećan hiljada hleb uslov
    и а али или као кад када је су сам си смо сте био била било били бити ће ћу ћемо на у из с са к ка до од о по при за пред над под међу
    без кроз код то тај та ти те ово овај ова да где ко шта што зашто који која које јер зато међутим већ још само веома више мање тако овде
    тамо сада онда увек никад никада не ја он она оно ми ви они ме га нас вас их му јој нам вам им мој твој његов наш ваш свој се би
    ни ли такође према током осим све сви сваки ништа нешто неко може мора има имају имати није нису треба
    лепо време реч свет дете место човек део после пре данас сутра јуче недеља дан година добар велики мали нови желим знам ако него`),
  pl: L(`i w na z do że się nie to jest są był była było byli być będzie o od po za przez przy dla pod nad przed między bez u a ale lub albo jak
    kiedy gdzie kto co dlaczego który która które aby bo ponieważ więc jednak już jeszcze tylko bardzo więcej mniej tak tu tam teraz potem
    zawsze nigdy ja ty on ona ono my wy oni mnie cię go ją nas was ich mi ci mu jej nam wam im mój twój jego nasz wasz swój by ani czy też
    także według podczas oprócz wszystko wszyscy każdy nic coś ktoś może musi ma mają mieć ten ta te tego tej tym tych oraz
    jeśli gdy choć chociaż inny inna inne sam dziś jutro wczoraj dzień rok czas dobry duży mały nowy chcę wiem będę mogę niż ze we`),
  sq: L(`dhe e të në i një për me nga që është janë ka kanë kam jam ishte do se por ose si kur ku kush çfarë pse cili cila sepse prandaj megjithatë
    tashmë ende vetëm shumë më pak kështu këtu atje tani pastaj gjithmonë kurrë jo po unë ti ai ajo ne ju ata ato na u im jonë juaj tij saj
    tyre nuk mund duhet ky kjo këta këto atë këtë gjithë çdo asgjë diçka dikush pa mbi nën para pas gjatë sipas deri te tek edhe as apo
    gjithashtu ishin kishte kemi jemi jeni keni isha kisha nëse ndërsa megjithëse tjetër vetë sot nesër dje ditë vit kohë mirë madh vogël
    ri dua di mundem sesa nëpër ndaj drejt rreth midis`),
  rmy: L(`thaj si nane jekh so kaj kana sar kon me tu vov voj amen tumen von ande ando andi andar katar pe pala vaš tel opral maškar bi e o le i
    kado kava kaja kala kodo kova but cikno baro lačho nevo phuro aver sa sako khonik khanči vi numaj vaj ke te na ni či sas avel džal kerel
    phenel dikhel džanel del lel mangel šaj trubul rom roma romani čhib manuš kher gav dives berš paj akana atoska adjes tehara mange tuke
    leske lake amenge tumenge lenge muro tiro lesko lako amaro tumaro lengo sem san sam sen sasas avela kerdo phendo mišto feri angla
    palal paša dži kana vareso varekon`),
  eo: L(`kaj la de estas en ne ke mi vi li ŝi ĝi ni ili oni al por kun sur sub el per pri post antaŭ inter sen tra dum ĝis ĉe apud kontraŭ sed aŭ
    se kiam kie kiu kio kial kiel tiu tio tie tiam tiel ĉiu ĉio ĉiam neniu nenio neniam iu io iam ankaŭ nur tre pli plej jam ankoraŭ nun do
    ĉar tamen jes mia via lia ŝia nia ilia sia estis estos estus esti havas povas devas volas tiuj kiuj ĉi unu du tri multaj kelkaj alia
    aliaj tuta mem ol da ja eĉ preskaŭ hodiaŭ morgaŭ hieraŭ tago jaro bona granda malgranda scias`),
  la: L(`et in est non ad cum qui quae quod sed ut ex de ab per si aut vel nec neque atque ac enim autem tamen etiam quoque iam nunc tum tunc sic
    ita quam quia quoniam dum ubi unde cur quis quid hic haec hoc ille illa illud is ea id ipse ipsa ipsum ego tu nos vos me te se mihi tibi
    sibi nobis vobis meus tuus suus noster vester sunt erat erant esse fuit fuerunt erit sum es sumus estis pro sine sub super inter ante
    post apud contra propter omnis omnes omnia nihil aliquid magnus magna multi multa ne an eius eorum eum eam eos quo qua quibus cuius cui
    semper numquam saepe hodie cras heri dies annus tempus bonus novus potest debet habet`),
  ru: L(`и в не на я что он с как а то все она так его но да ты к у же вы за бы по только её ее мне было вот от меня ещё еще нет о из ему теперь
    когда даже ну вдруг ли если уже или ни быть был него до вас нибудь опять уж вам ведь там потом себя ничего ей может они тут где есть
    надо ней для мы тебя их чем была сам чтоб без будто чего раз тоже себе под будет тогда кто этот того потому этого какой совсем ним
    здесь этом один почти мой тем чтобы нее сейчас были куда зачем всех никогда можно при наконец два об другой хоть после над больше тот
    через эти нас про всего них какая много разве три эту моя впрочем хорошо свою этой перед иногда лучше чуть том нельзя такой им более
    всегда конечно всю между это очень который которая которые также сегодня завтра вчера день год время`),
  uk: L(`і в не на я що він з як а то всі вона так його але та ти до у ж ви за б по тільки її мені було от від мене ще ні про із йому тепер
    коли навіть ну чи якщо вже або бути був нього вас знову вам адже там потім себе нічого їй може вони тут де є треба неї для ми тебе їх
    чим була сам щоб без чого раз теж собі під буде тоді хто цей того тому цього який зовсім ним цьому один майже мій тим нею зараз були
    куди навіщо всіх ніколи можна при нарешті два інший хоч після над більше той через ці нас всього них яка багато три цю моя добре свою
    цієї перед іноді краще трохи такий їм більш завжди звичайно всю між це дуже котрий які яке також й сьогодні завтра вчора день рік час`),
  bg: L(`и в не на аз че той с със как а то всички тя така го но да ти към у же вие за би по само я ми беше ето от мене още няма о из му сега
    когато дори ли ако вече или ни съм е са сме сте бил била било били бъде ще него до вас пак вам нали там после себе нищо може те тук
    къде има трябва нея ние тебе ги какво без защо също си под тогава кой този това тази тези онзи затова какъв съвсем един почти мой бяха
    накъде никога при накрая два друг макар след над повече през нас всичко тях много три добре пред понякога малко такъв им винаги между
    който която което които върху срещу днес утре вчера ден година време във`),
  mk: L(`и во не на јас дека што тој со како а тоа сите таа така го но да ти кон кај же вие за би по само ја ми беше еве од мене уште нема из
    му сега кога дури ли ако веќе или ни сум е се сме сте бил била било биле биде ќе него до вас пак вам там потоа себе ништо може тие тука
    каде има треба неа ние тебе ги без зошто исто си под тогаш кој овој ова оваа овие оној затоа каков сосема еден речиси мој беа никогаш
    при конечно два друг иако после над повеќе преку нас сè нив многу три добро пред понекогаш подобро малку таков им секогаш меѓу кои која
    кое врз против денес утре вчера ден година време`),
  rue: L(`і в не на я што він з як а то вшыткы она так ёго але та ты до у же вы за бы по лем ёй мі было од мене іщі ніт о із ёму теперь кідь аж ці
    або быти быв нёго вас зась вам там потім себе ніч може они ту де є треба ней про мы тебе їх чім была сам жебы без тыж собі під буде
    тогды хто тот того зато тым єден майже мій были ниґда мож при два іншый хоць над веце через тоты нас них яка много три добрі перед
    дакус такый їм все міджі тото барз котрый котра котры ся русины русиньскый єм сьме сьте суть ани кедь бо уж іщі днесь завтра вчера
    день рік час языка язык`),
  yi: L(`און איז די דער דאָס פֿון פון אין ניט נישט וואָס מיט אויף צו האָט זיך ער זי מיר איר זיי אַ אַן פֿאַר פאַר ווי אויך נאָר אָבער ווען
    איך דו עס מען בײַ ביי נאָך ביז אָדער אויב ווײַל ווייל דאָ דאָרט איצט שוין נאָך זייער אַלע יעדער קיין האָבן זײַן זענען געווען וועט
    וועלן קען קענען דאַרף וויל וועגן דורך אונטער איבער צווישן אָן`),
};

// Cuvinte frecvente în fraze scurte (salut, mulțumiri, întrebări): fără ele, fragmentele de 3–5 cuvinte rămân fără verdict sau se confundă cu limbi vecine.
const SHORT_PHRASE = {
  ru: 'привет дела спасибо большое где находится вокзал люблю читать книги друг мой это очень пожалуйста',
  uk: 'привіт справи дякую дуже де знаходиться вокзал люблю читати книги друг мій це будь ласка',
  bg: 'здравей благодаря много къде намира гарата обичам чета книги приятел това моят',
  sr: 'здраво хвала пуно где налази станица волим читам књиге пријатељ ово мој',
  mk: 'благодарам многу каде наоѓа станицата сакам читам книги пријател ова мојот',
  hr: 'bok hvala puno gdje nalazi kolodvor volim čitati knjige prijatelj ovo moj kako',
  sk: 'ahoj ďakujem pekne kde stanica rád čítam knihy priateľ toto môj máš',
  cs: 'ahoj děkuji pěkně kde nádraží rád čtu knihy přítel tohle můj máš',
  tr: 'merhaba nasılsın teşekkür ederim istasyon nerede okumayı severim arkadaşım benim',
  pl: 'cześć dziękuję bardzo lubię czytać książki przyjaciel mój masz',
  hu: 'szia köszönöm szépen szeretek könyveket olvasni barátom vagy',
  eo: 'saluton kiel vi fartas amiko dankon',
  la: 'salve quid agis amicus',
  ro: 'salut faci',
  de: 'hallo wie geht’s',
};
for (const [l, w] of Object.entries(SHORT_PHRASE)) for (const x of w.split(' ')) STOPWORDS[l].add(x);

// Număr de limbi în care apare fiecare cuvânt funcțional → greutate 1/k (cuvânt → [[limbă, greutate], …]).
const LANGS = Object.keys(STOPWORDS);
const WORD_INDEX = (() => {
  const idx = new Map();
  for (const [lang, set] of Object.entries(STOPWORDS)) for (const w0 of set) {
    const w = w0.normalize('NFC');
    (idx.get(w) || idx.set(w, []).get(w)).push(lang);
  }
  const out = new Map();
  for (const [w, langs] of idx) {
    // cuvintele de 1–2 litere sunt cele mai ambigue: greutate redusă; 1/√k în loc de 1/k peste 4 limbi, ca
    // familiile mari (slave) să nu-și anuleze complet cuvintele comune
    const k = langs.length;
    const base = (k <= 4 ? 1 / k : 1 / (4 * Math.sqrt(k / 4))) * (w.length === 1 ? 0.4 : w.length === 2 ? 0.75 : 1);
    out.set(w, langs.map((l) => [l, base]));
  }
  return out;
})();
/** Scriptul fiecărei limbi detectabile (sr are ambele). */
const LANG_SCRIPTS = {
  ru: ['Cyrl'], uk: ['Cyrl'], bg: ['Cyrl'], mk: ['Cyrl'], rue: ['Cyrl'], sr: ['Cyrl', 'Latn'], yi: ['Hebr'], el: ['Grek'], hy: ['Armn'],
};
const scriptsOfLang = (l) => LANG_SCRIPTS[l] || ['Latn'];

// litere distinctive: [limbă, greutate pe apariție] — cumulativ pe text întreg
const CHARS = [
  [/[ășț]/gu, { ro: 2.5 }],
  [/ţ/gu, { ro: 2.5 }],
  [/ş/gu, { ro: 1.2, tr: 1.2, crh: 1.2 }],
  [/[âî]/gu, { ro: 0.8, fr: 0.5, pt: 0.2 }],
  [/[èù]/gu, { fr: 0.7, it: 0.8 }],
  [/[êœû]/gu, { fr: 1.2 }],
  [/ë/gu, { fr: 0.4, sq: 2.5, nl: 0.3 }],
  [/à/gu, { fr: 0.3, it: 0.4, pt: 0.4 }],
  [/ç/gu, { fr: 1, pt: 1, sq: 1, tr: 1, crh: 1 }],
  [/[¿¡]/gu, { es: 3 }],
  [/ñ/gu, { es: 2.5, crh: 2 }],
  [/[ãõ]/gu, { pt: 3 }],
  [/[ôê]/gu, { pt: 0.8, fr: 0.8 }],
  [/ô/gu, { sk: 0.6 }],
  [/[ìò]/gu, { it: 2 }],
  [/ß/gu, { de: 3 }],
  [/ö/gu, { de: 1.5, hu: 0.8, tr: 0.8, crh: 0.8 }],
  [/ä/gu, { de: 1.5, sk: 0.5 }],
  [/ü/gu, { de: 1, es: 0.2, fr: 0.2, hu: 0.6, tr: 0.8, crh: 0.8 }],
  [/ï/gu, { nl: 1, fr: 0.5 }],
  // ---- limbi adăugate în 0.5.0 ----
  [/[őű]/gu, { hu: 3 }],
  [/[ığ]/gu, { tr: 1.6, crh: 1.4 }],
  [/q(?!u)/gu, { crh: 1.2, sq: 0.8 }],
  [/[ľĺŕ]/gu, { sk: 3 }],
  [/[ěřů]/gu, { cs: 3 }],
  [/[ťďň]/gu, { cs: 0.8, sk: 0.8 }],
  [/[čšž]/gu, { cs: 0.3, sk: 0.3, hr: 0.4, sr: 0.4, rmy: 0.4 }],
  [/đ/gu, { hr: 1.5, sr: 1.5 }],
  [/ć/gu, { hr: 1, sr: 1, pl: 0.8 }],
  [/[łąęż]/gu, { pl: 3 }],
  [/[śźń]/gu, { pl: 2 }],
  [/[ĉĝĥĵŝŭ]/gu, { eo: 4 }],
  [/[āēīōū]/gu, { la: 1 }],
  // chirilică
  [/[їє]/gu, { uk: 2, rue: 1.3 }],
  [/ґ/gu, { uk: 0.8, rue: 1 }],
  [/і/gu, { uk: 0.8, rue: 0.8 }],
  [/ы/gu, { ru: 1, rue: 1.1 }],
  [/э/gu, { ru: 1.2 }],
  [/ё/gu, { ru: 0.8, rue: 1 }],
  [/ъ/gu, { bg: 1.2 }],
  [/[ђћ]/gu, { sr: 3 }],
  [/[љњџј]/gu, { sr: 1.2, mk: 1.2 }],
  [/[ѓќѕѐѝ]/gu, { mk: 3 }],
];

// terminații/fragmente de cuvânt (pe cuvinte de ≥4 litere): [regex, greutăți]
const SHAPES = [
  [/(?:ului|ilor|elor|ește|ească|ității|ațiune|ațiuni|iune|iuni|eală|ățile|ării|ând|înd)$/u, { ro: 1 }],
  [/(?:ției|ția|ție|ții)$/u, { ro: 0.8 }],
  [/(?:ement|ements|eaux|euse|euses|eux|ières?|aient|ique|iques|tions|ouille)$/u, { fr: 0.9 }],
  [/(?:ción|ciones|miento|mientos|aron|ieron|ían|ías|ando|iendo|dad|dades|ísimo)$/u, { es: 0.9 }],
  [/(?:ção|ções|ão|ões|ência|ências|mento|mentos|ável|inha|inhas|inho|inhos|eira|eiro)$/u, { pt: 1 }],
  [/(?:zione|zioni|ità|ssimo|ggio|ggi|mente|etto|etta|ello|ella|ando|endo)$/u, { it: 0.6, es: 0.1, pt: 0.1 }],
  [/(?:zione|zioni|ità|ssim[oaie]|ggio|cchi|cche|zza|gnare)$/u, { it: 0.7 }],
  [/(?:ung|ungen|heit|keit|lich|lichen|ischen|chen|lein|schaft|schaften|sche|schen|ig|ern)$/u, { de: 0.8 }],
  [/(?:lijk|lijke|heid|ische|isch|aar|aan|ing|ingen|ijk)$/u, { nl: 0.8, de: 0.1, en: 0.1 }],
  [/(?:ing|ings|ness|ous|ful|able|ably|ight|ough|tch|ally|ment|ments|tion|tions|sion|ed)$/u, { en: 0.7, fr: 0.1 }],
  [/ij/u, { nl: 1.3 }],
  [/^(?:sch|spr|str)/u, { de: 0.5 }],
  [/sch/u, { de: 0.5, nl: 0.1 }],
  [/(?:lh|nh)/u, { pt: 0.7 }],
  [/ll/u, { es: 0.3, it: 0.3, en: 0.3, fr: 0.2, pt: 0.1 }],
  [/gli|cchi|gn[aeio]/u, { it: 0.6 }],
  [/th/u, { en: 0.5 }],
  [/(?:eau|oux|oir|ais|ait)$/u, { fr: 0.5 }],
  [/(?:oo|ee)/u, { en: 0.15, nl: 0.15 }],
  // ---- limbi adăugate în 0.5.0 ----
  [/(?:ban|ben|nak|nek|val|vel|hoz|ból|ből|ság|ség|tól|től|ról|ről|ként|unk|ünk|ások|ések|ott|ett)$/u, { hu: 0.5 }],
  [/(?:sz|gy|zs|ny|ly|cs)/u, { hu: 0.25, pl: 0.1 }],
  [/(?:ları|leri|ında|inde|yor|mak|mek|dır|tır|nın|nin|ecek|acak|miş|mış|ıyor|iyor|lar|ler)$/u, { tr: 0.6, crh: 0.3 }],
  [/(?:nıñ|niñ|ğa|qa|maq|ğan|qan|ken|gen|lernen|larnen|ıñız|iñiz|ğı|uv|üv)$/u, { crh: 0.8 }],
  [/(?:ość|ego|emu|ych|ymi|ować|ąc|ów|ię|ją|ach|ami)$/u, { pl: 0.6 }],
  [/(?:sz|cz|rz|dz)/u, { pl: 0.4 }],
  [/(?:ého|ému|ých|ými)$/u, { cs: 0.5, sk: 0.5 }],
  [/(?:ovat|ení|ání|ují|ost|ního|ních|ější)$/u, { cs: 0.6 }],
  [/(?:ovať|enie|anie|ujú|osť|ného|ných|ať|iť)$/u, { sk: 0.6 }],
  [/(?:oga|omu|ima|ama|ati|iti|nje|anja|enja|ića|ski)$/u, { hr: 0.4, sr: 0.4 }],
  // reflexul (i)jekavian: mjesto, djeca, ljeto, rijeka, uvijek (sârba ekaviană are «e»)
  [/ije|[dtvmsrbpl]je(?!m$)/u, { hr: 0.7 }],
  [/(?:isati|ovati)$/u, { sr: 0.3 }],
  [/(?:irati)$/u, { hr: 0.3 }],
  [/(?:shme|isht|ave|eve|uar|ojnë|imi|imit|ës|në|të|shëm)$/u, { sq: 0.6 }],
  [/(?:dh|gj|xh|rr)/u, { sq: 0.5 }],
  [/(?:imos|ipen|ardo|esko|engo|isarel|isardo|ura)$/u, { rmy: 0.8 }],
  [/(?:čh|kh|ph|dž)/u, { rmy: 0.6 }],
  [/(?:oj|aj|ojn|ajn|aŭ|iĝas|iĝis)$/u, { eo: 1 }],
  [/(?:orum|arum|ibus|untur|atur|itur|erunt|ebat|ebant)$/u, { la: 1 }],
  [/(?:us|um|ae|que|tur|unt|em|am|is)$/u, { la: 0.35 }],
  // chirilică
  [/(?:ый|ого|его|ться|ешь|ют|ая|ое|ые|ость|ение|ами|ых)$/u, { ru: 0.5 }],
  [/(?:ий|ться|ють|ити|ати|ння|ість|ій|ої|ою|ів|ього)$/u, { uk: 0.6 }],
  [/(?:ый|ти|ня|ость|ім|ов|ой|ыми|ых)$/u, { rue: 0.3 }],
  [/(?:ът|ят|ите|ата|ото|ият|ане|ение|ват)$/u, { bg: 0.7 }],
  [/(?:от|иот|ува|ање|ата|ите|ски|ње|ви)$/u, { mk: 0.5 }],
  [/(?:ање|ење|ати|ити|ога|има|ски)$/u, { sr: 0.4 }],
];

// elisiuni cu apostrof: l'amour, qu'il, dell'anno, don't
const ELISION = [
  [/^(?:qu|j|jusqu|lorsqu|puisqu|aujourd)['’]/u, { fr: 1.5 }],
  [/^(?:l|d|n|s|c|m|t)['’]/u, { fr: 0.7, it: 0.5 }],
  [/^(?:dell|all|nell|sull|dall|un|anch|quest|quell|senz|com|dov|cos|nessun|sant|bell)['’]/u, { it: 1.5 }],
  [/(?:n['’]t|['’](?:re|ve|ll|s|m|d))$/u, { en: 1 }],
];

const TOKEN = /[\p{L}\p{M}]+(?:['’][\p{L}\p{M}]+)*/gu;
const MIN_EVIDENCE = 0.9;
const PRIOR = { la: 0.4, eo: 0.75, rmy: 0.7, crh: 0.85, sq: 0.9, sk: 0.9, cs: 0.9 };
const CYRL_RE = /[Ѐ-ԯ]/;
const LATN_RE = /[A-Za-zÀ-ɏḀ-ỿ]/;

function accumulate(scores, weights, mul = 1) {
  for (const lang in weights) if (lang in scores) scores[lang] += weights[lang] * mul;
}

/** Scriptul dominant al textului: 'Latn' | 'Cyrl' | 'Grek' | 'Armn' | 'Hebr' | '' (fără litere). */
export function dominantScript(text) {
  const c = scriptCounts(text);
  let best = '';
  let n = 0;
  for (const k of ['Latn', 'Cyrl', 'Grek', 'Armn', 'Hebr']) if (c[k] > n) [best, n] = [k, c[k]];
  return best;
}

/**
 * Scoruri brute pe limbă (descrescător), fără decizie. Scriptul decide primul: greacă → el, armeană → hy,
 * ebraică → yi (sau „he”, nesuportată, dacă lipsesc semnele idișului); în chirilică și latină concurează doar
 * limbile scriptului respectiv, pe cuvintele scrise în acel script.
 * @returns {{ranked:[string,number][], words:number, script:string, certain?:boolean}}
 */
export function scoreLanguages(text, { candidates } = {}) {
  const script = dominantScript(text);
  let lower = text.toLowerCase();
  if (script === 'Hebr') lower = lower.normalize('NFC');
  const all = lower.match(TOKEN) || [];
  const allowed = (l) => !candidates || candidates.includes(l);
  if (script === 'Grek' || script === 'Armn') {
    const l = script === 'Grek' ? 'el' : 'hy';
    return { ranked: allowed(l) && all.length ? [[l, Math.max(5, all.length)]] : [], words: all.length, script, certain: true };
  }
  if (script === 'Hebr') {
    // idiș: cuvinte funcționale + alef cu patah/qamats, digrafe vov-vov / yud-yud, ayin ca vocală
    let yi = 0;
    for (const w of all) {
      const e = WORD_INDEX.get(w);
      if (e) for (const [l, wt] of e) if (l === 'yi') yi += wt;
    }
    yi += Math.min(6, (lower.match(/א[ַָ]|[װ-ײ]|אַ|אָ|וו|יי|פֿ/gu) || []).length) * 0.7;
    const l = yi >= Math.min(1.5, 0.25 * all.length) ? 'yi' : 'he';
    return { ranked: allowed(l) && all.length ? [[l, Math.max(5, yi)]] : [], words: all.length, script, certain: true };
  }
  const own = script === 'Cyrl' ? CYRL_RE : LATN_RE;
  const words = script ? all.filter((w) => own.test(w)) : all;
  if (words.length < 3) return { ranked: [], words: words.length, script };
  const langs = LANGS.filter((l) => allowed(l) && scriptsOfLang(l).includes(script || 'Latn'));
  const scores = {};
  for (const l of langs) scores[l] = 0;

  for (const w of words) {
    const e = WORD_INDEX.get(w);
    if (e) for (const [l, wt] of e) if (l in scores) scores[l] += wt;
    if (w.includes("'") || w.includes('’')) {
      for (const [re, wts] of ELISION) if (re.test(w)) accumulate(scores, wts);
      // partea de după apostrof, ca cuvânt de sine stătător (l'homme, dell'anno)
      const tail = w.split(/['’]/).pop();
      const te = WORD_INDEX.get(tail);
      if (te) for (const [l, wt] of te) if (l in scores) scores[l] += wt * 0.5;
    }
    if (w.length >= 4) for (const [re, wts] of SHAPES) if (re.test(w)) accumulate(scores, wts);
  }
  for (const [re, wts] of CHARS) {
    const n = (lower.match(re) || []).length;
    if (n) accumulate(scores, wts, Math.min(n, 6));
  }

  // limbile rare în uz curent au nevoie de dovezi ceva mai puternice (altfel fură fragmentele scurte ale limbilor romanice)
  for (const l in PRIOR) if (l in scores) scores[l] *= PRIOR[l];
  return { ranked: Object.entries(scores).sort((a, b) => b[1] - a[1]), words: words.length, script };
}

/**
 * @returns {{lang:string, score:number, confidence:number, evidence:number}|null}
 */
export function detectLanguage(text, options = {}) {
  const { ranked, words, certain } = scoreLanguages(text, options);
  const [best, second] = ranked;
  if (!best || best[1] < MIN_EVIDENCE) return null;
  if (certain) return { lang: best[0], score: best[1] / Math.sqrt(Math.max(1, words)), confidence: 1, evidence: best[1], certain: true };
  const confidence = second ? (best[1] - second[1]) / best[1] : 1;
  return { lang: best[0], score: best[1] / Math.sqrt(words), confidence, evidence: best[1] };
}

// Citate între ghilimele: «…», “…”, „…”, "…" (cu margini de lungime pentru a evita costul pe texte patologice)
const QUOTE_SRC = '«[^»]{8,600}»|“[^”]{8,600}”|„[^”“]{8,600}[”“]|"[^"\\n]{8,600}"';

/**
 * Textul pe care se bazează limba unui paragraf: fără citatele lungi (poate fi într-o altă limbă),
 * dacă restul este suficient de lung (≥ 8 cuvinte); altfel textul întreg.
 */
export function analysisText(text) {
  if (text.length < 80 || !/["«“„]/.test(text)) return text;
  const outside = text.replace(new RegExp(QUOTE_SRC, 'gu'), ' ');
  if (outside.length === text.length) return text;
  return (outside.match(TOKEN) || []).length >= 8 ? outside : text;
}

/** Limba unui paragraf (cu `analysisText`), pe baza cuvintelor funcționale și a formelor de cuvânt. */
export function detectParagraphLanguage(text, options) {
  return detectLanguage(analysisText(text), options);
}

/**
 * Citate de cel puțin 4 cuvinte dintr-o limbă clar diferită de `lang`.
 * @returns {{start:number,end:number,lang:string}[]} intervale (fără ghilimele)
 */
export function foreignQuoteSpans(text, lang, max = 40) {
  const out = [];
  if (text.length < 40 || !/["«“„]/.test(text)) return out;
  for (const m of text.matchAll(new RegExp(QUOTE_SRC, 'gu'))) {
    if (out.length >= max) break;
    const inner = m[0].slice(1, -1);
    if ((inner.match(TOKEN) || []).length < 4) continue;
    const d = detectLanguage(inner);
    if (d && d.lang !== lang && d.confidence >= 0.3 && d.evidence >= 2.5) out.push({ start: m.index + 1, end: m.index + m[0].length - 1, lang: d.lang });
  }
  return out;
}
