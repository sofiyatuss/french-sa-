/* Français B1–B2 — all study content lives here.
   To add tomorrow's topics: push objects into FR.topics (see template at the bottom). */
window.FR = {

exam: [
  {c:"#1f5fbf", l:"G", n:"Langue en contexte", de:"Sprachverwendung im Kontext",
   d:"Gap texts: multiple-choice gaps, word formation (a base word to change), open gaps (one word), sometimes error spotting.",
   tip:"Before you fill a gap, ask yourself what kind of word is missing. Then check gender, number, tense and mood."},
  {c:"#e3242b", l:"L", n:"Compréhension écrite", de:"Leseverstehen (B2)",
   d:"Multiple choice, vrai/faux with justification, matching headings or statements, short answers (max. 4 words).",
   tip:"The right answer usually says the same thing as the text in different words. An option that copies the text's exact words is often a trap."},
  {c:"#0e8a6a", l:"É", n:"Compréhension orale", de:"Hörverstehen",
   d:"You hear each recording twice. Same task types as reading. You get time to read the questions first.",
   tip:"First listen: get the gist and answer what you can. Second listen: fill gaps and check the answers you weren't sure of."},
  {c:"#f2a900", l:"R", n:"Expression écrite", de:"Schreiben",
   d:"Two tasks in different text types (e.g. e-mail, article, blog, lettre de lecteur), each with three content points and a word range.",
   tip:"Cover every content point, use the right layout for the text type, and pick one register (tu or vous) and keep to it."}
],

/* ---------- LANGUE EN CONTEXTE ---------- */
liuSteps: [
  "Read the whole text once for the gist before filling anything.",
  "For each gap, name the word class: noun, verb, adjective, adverb, preposition, pronoun, connector.",
  "Check agreement: masculine/feminine, singular/plural, tense, and whether the subjunctive is triggered.",
  "In open gaps, spelling and accents count. One word only, so no « ce que » in one gap.",
  "Read the full sentence again with your answer in it. If it sounds odd, it probably is."
],

traps: [
  {t:"depuis / il y a / pendant", r:"depuis + present = still going. il y a + passé composé = ago. pendant = a finished length of time.", no:"J'habite ici pendant trois ans.", yes:"J'habite ici [[depuis]] trois ans. / Je suis arrivée [[il y a]] trois ans."},
  {t:"Subjonctif triggers", r:"il faut que, bien que, pour que, avant que, à moins que, vouloir que, douter que, il est important que, je ne pense pas que → subjonctif. Careful: après que, espérer que, je pense que take the indicatif.", no:"Il faut que tu fais attention.", yes:"Il faut que tu [[fasses]] attention. / J'espère qu'il [[viendra]]."},
  {t:"Si + conditionnel = never", r:"si + présent → futur · si + imparfait → conditionnel · si + plus-que-parfait → conditionnel passé.", no:"Si j'aurais le temps, je viendrais.", yes:"Si j'[[avais]] le temps, je [[viendrais]]."},
  {t:"Futur after quand", r:"Unlike German or English, French uses the future after quand, dès que, lorsque when the action is in the future.", no:"Quand j'ai mon bac, je partirai.", yes:"Quand j'[[aurai]] mon bac, je partirai."},
  {t:"Agreement of the participe passé", r:"être → agrees with the subject. avoir → agrees only with a direct object placed before the verb (que, la, les).", no:"Les photos que j'ai pris sont belles.", yes:"Les photos que j'ai [[prises]] sont belles. / Elle est [[partie]]."},
  {t:"Negation: pas de", r:"After a negation, un/une/du/de la/des become de (d'). Exception: after être.", no:"Je n'ai pas des frères.", yes:"Je n'ai pas [[de]] frères. / Ce n'est pas [[du]] vin, c'est du jus."},
  {t:"Quantities: no article", r:"beaucoup de, peu de, trop de, assez de, un kilo de → just de. But la plupart des, bien des.", no:"Il y a beaucoup des problèmes.", yes:"Il y a beaucoup [[de]] problèmes. / [[La plupart des]] élèves…"},
  {t:"y and en", r:"en replaces de + something (quantity too). y replaces à + thing/place. For people with à use lui/leur, except penser à qqn → à lui.", no:"Tu as besoin de ton livre ? Oui, j'y ai besoin.", yes:"Oui, j'[[en]] ai besoin. / Tu penses à l'examen ? J'[[y]] pense."},
  {t:"qui / que / dont / où", r:"qui = subject · que = object · dont = replaces de (parler de, avoir besoin de) · où = place AND time (le jour où).", no:"C'est le livre que je t'ai parlé.", yes:"C'est le livre [[dont]] je t'ai parlé. / Le jour [[où]] je suis né."},
  {t:"ce qui / ce que / ce dont", r:"Means 'what' in the middle of a sentence. Never « qu'est-ce que » there.", no:"Je ne sais pas qu'est-ce qu'il veut.", yes:"Je ne sais pas [[ce qu']]il veut. / [[Ce qui]] m'intéresse, c'est…"},
  {t:"Verb + preposition", r:"décider de, essayer de, arrêter de, oublier de · commencer à, réussir à, s'intéresser à, penser à · dépendre de, profiter de, se souvenir de · BUT se rappeler qqch (no de).", no:"Ça dépend sur toi. / Je me rappelle de lui.", yes:"Ça dépend [[de]] toi. / Je [[me souviens de]] lui. / Je [[me le rappelle]]."},
  {t:"Countries and cities", r:"en + feminine country (most end in -e) · au + masculine · aux + plural · à + city. Exceptions: le Mexique, le Cambodge → au.", no:"Je vais au Autriche. / en Canada", yes:"[[en]] Autriche, [[au]] Canada, [[aux]] États-Unis, [[à]] Vienne"},
  {t:"c'est vs il/elle est", r:"Profession or nationality alone: il est + noun with no article. With an article or adjective + noun: c'est.", no:"Il est un professeur.", yes:"[[Il est]] professeur. / [[C'est]] un bon professeur."},
  {t:"Adjectives that change meaning", r:"Before = figurative, after = literal: un ancien élève (former) / une maison ancienne (old); un grand homme (great) / un homme grand (tall); ma propre chambre (own) / une chambre propre (clean); un pauvre homme (poor thing) / un homme pauvre (no money).", no:"", yes:"BAGS adjectives go before: beauté, âge, bonté, size — une [[belle]] maison, un [[petit]] chien."},
  {t:"bon/meilleur vs bien/mieux", r:"bon → meilleur (adjective, describes a noun). bien → mieux (adverb, describes a verb). Never « plus bon » or « plus mieux ».", no:"Il chante plus mieux que moi.", yes:"Il chante [[mieux]] que moi. / Ce film est [[meilleur]]."},
  {t:"tout le monde, les gens, la plupart", r:"tout le monde → singular verb. les gens, la plupart des gens → plural verb.", no:"Tout le monde sont contents.", yes:"Tout le monde [[est]] content. / Les gens [[pensent]]…"},
  {t:"leur vs leurs", r:"leur before a verb = pronoun 'to them', never takes -s. leur/leurs before a noun = possessive 'their'.", no:"Je leurs ai parlé.", yes:"Je [[leur]] ai parlé de [[leurs]] notes."},
  {t:"quelque chose de + adjective", r:"quelque chose, rien, personne, quelqu'un + de + masculine adjective.", no:"quelque chose intéressant", yes:"quelque chose [[d']]intéressant, rien [[de]] nouveau"},
  {t:"avoir, not être", r:"avoir … ans, avoir faim/soif/peur, avoir raison/tort, avoir besoin de, avoir lieu (take place), avoir envie de.", no:"Je suis 17 ans.", yes:"J'[[ai]] 17 ans. / La fête [[a lieu]] samedi."},
  {t:"Gender traps", r:"Words in -ème/-ma are masculine (le problème, le système, le thème, le climat). -age is masculine EXCEPT la plage, la page, l'image, la cage, la nage, la rage.", no:"la problème, une bonne image ✓, le plage", yes:"[[le]] problème, [[la]] plage, [[le]] voyage, [[la]] page"},
  {t:"visiter vs rendre visite à", r:"visiter = a place. rendre visite à = a person.", no:"Je visite ma grand-mère.", yes:"Je [[rends visite à]] ma grand-mère. / Je [[visite]] Paris."},
  {t:"Transport", r:"en for things you sit inside (voiture, train, bus, avion, métro). à for things you sit on, or on foot (à pied, à vélo, à cheval).", no:"Je vais à l'école en pied.", yes:"[[à]] pied, [[à]] vélo, [[en]] train"},
  {t:"aimer + le / manger + du", r:"Likes and dislikes use the definite article (le, la, les). Eating or buying some of something uses the partitive (du, de la, des).", no:"J'aime du chocolat.", yes:"J'aime [[le]] chocolat, mais j'en mange trop : je mange [[du]] chocolat tous les jours."},
  {t:"Si! (yes to a negative)", r:"To contradict a negative question, answer si, not oui.", no:"Tu ne viens pas ? — Oui, je viens.", yes:"Tu ne viens pas ? — [[Si]], je viens !"}
],

wordForm: [
  {s:"-tion / -sion", g:"f", e:"décider → la décision, polluer → la pollution"},
  {s:"-ment (noun)", g:"m", e:"développer → le développement"},
  {s:"-age", g:"m", e:"voyager → le voyage, apprendre → l'apprentissage"},
  {s:"-té / -ité", g:"f", e:"libre → la liberté, responsable → la responsabilité"},
  {s:"-ance / -ence", g:"f", e:"connaître → la connaissance, différent → la différence"},
  {s:"-ude / -ure", g:"f", e:"inquiet → l'inquiétude, cultiver → la culture"},
  {s:"-eur / -euse", g:"person", e:"chercher → le chercheur, la chercheuse"},
  {s:"-esse", g:"f", e:"jeune → la jeunesse, riche → la richesse"},
  {s:"-able / -ible", g:"adj", e:"accepter → acceptable, lire → lisible"},
  {s:"-eux / -euse", g:"adj", e:"danger → dangereux, courage → courageux"},
  {s:"-if / -ive", g:"adj", e:"créer → créatif, sport → sportive"},
  {s:"-ment (adverb)", g:"adv", e:"feminine adj + ment: heureuse → heureusement"},
  {s:"-ent → -emment / -ant → -amment", g:"adv", e:"évident → évidemment, constant → constamment"},
  {s:"in- im- il- ir- dé- mal-", g:"negative", e:"possible → impossible, légal → illégal, honnête → malhonnête"}
],

liuSets: [
 {id:"qcm1", title:"Choisir le bon mot", sub:"15 multiple-choice gaps on the classic traps",
  items:[
  {k:"mc", q:"J'habite à Vienne ___ cinq ans.", o:["depuis","il y a","pendant","dans"], a:0, ex:"Still living there → depuis + present."},
  {k:"mc", q:"Il faut que tu ___ tes devoirs avant ce soir.", o:["fais","fasses","feras","ferais"], a:1, ex:"il faut que → subjonctif: que tu fasses."},
  {k:"mc", q:"Si j'avais plus de temps, je ___ davantage.", o:["lis","lirai","lirais","lise"], a:2, ex:"si + imparfait → conditionnel présent."},
  {k:"mc", q:"C'est le roman ___ tout le monde parle.", o:["que","qui","dont","où"], a:2, ex:"parler DE quelque chose → dont."},
  {k:"mc", q:"Malheureusement, je n'ai pas ___ temps libre.", o:["du","de","le","des"], a:1, ex:"After a negation: pas de."},
  {k:"mc", q:"L'année prochaine, elle part étudier ___ Canada.", o:["en","au","à","aux"], a:1, ex:"le Canada is masculine → au."},
  {k:"mc", q:"Bien qu'il ___ fatigué, il est venu à la fête.", o:["est","soit","était","sera"], a:1, ex:"bien que → always subjonctif."},
  {k:"mc", q:"Les lettres que j'ai ___ sont arrivées.", o:["écrit","écrite","écrits","écrites"], a:3, ex:"Direct object (que = les lettres, f. pl.) placed before avoir → agreement: écrites."},
  {k:"mc", q:"Tout le monde ___ d'accord avec cette décision.", o:["sont","est","soient","êtes"], a:1, ex:"tout le monde takes a singular verb."},
  {k:"mc", q:"— Tu penses à ton entretien ? — Oui, j'___ pense tout le temps.", o:["lui","en","y","le"], a:2, ex:"penser à + thing → y."},
  {k:"mc", q:"___, je fais un stage dans une agence de pub. (= right now)", o:["Actuellement","En fait","Éventuellement","Finalement"], a:0, ex:"actuellement = currently. 'Actually' = en fait."},
  {k:"mc", q:"Elle a enfin réussi ___ convaincre ses parents.", o:["de","à","pour","en"], a:1, ex:"réussir à + infinitive."},
  {k:"mc", q:"Quand tu ___ à Paris, envoie-moi un message.", o:["arrives","arriveras","arriverais","arrivais"], a:1, ex:"quand + future action → futur."},
  {k:"mc", q:"Il m'a raconté quelque chose ___ incroyable.", o:["d'","de l'","un","très"], a:0, ex:"quelque chose de + masculine adjective."},
  {k:"mc", q:"À mon avis, la série est ___ que le livre.", o:["meilleure","mieux","plus bonne","plus bien"], a:0, ex:"Describes a noun (la série) → meilleure, feminine."}
 ]},
 {id:"form1", title:"Formation des mots", sub:"Change the word in capitals so it fits",
  items:[
  {k:"in", q:"Il faut prendre une ___ rapidement. (DÉCIDER)", a:["décision"], ex:"-sion noun, feminine."},
  {k:"in", q:"La ___ de l'air inquiète les habitants. (POLLUER)", a:["pollution"], ex:"-tion noun."},
  {k:"in", q:"Elle a répondu ___ à toutes les questions. (RAPIDE)", a:["rapidement"], ex:"Adverb: rapide + ment."},
  {k:"in", q:"Escalader cette montagne en une heure ? C'est ___ ! (POSSIBLE)", a:["impossible"], ex:"Negative prefix im- before p."},
  {k:"in", q:"À 18 ans, on doit prendre ses ___. (RESPONSABLE)", a:["responsabilités"], ex:"-ité noun, plural here (ses)."},
  {k:"in", q:"Le ___ durable est un enjeu majeur. (DÉVELOPPER)", a:["développement"], ex:"-ment noun, masculine (le)."},
  {k:"in", q:"Il a une très bonne ___ du sujet. (CONNAÎTRE)", a:["connaissance"], ex:"-ance noun."},
  {k:"in", q:"___, le concert a été annulé à cause de la pluie. (HEUREUX)", a:["malheureusement"], ex:"The meaning is negative → mal- + heureuse + ment."},
  {k:"in", q:"___, tout le monde n'est pas d'accord. (ÉVIDENT)", a:["évidemment"], ex:"-ent → -emment."},
  {k:"in", q:"Son ___ à l'examen l'a beaucoup surpris. (ÉCHOUER)", a:["échec"], ex:"Irregular noun: échouer → l'échec."},
  {k:"in", q:"La ___ d'aujourd'hui est très connectée. (JEUNE)", a:["jeunesse"], ex:"-esse noun."},
  {k:"in", q:"Les parents expriment leur ___ face aux écrans. (INQUIET)", a:["inquiétude"], ex:"-ude noun."},
  {k:"in", q:"Tu as fait le bon ___. (CHOISIR)", a:["choix"], ex:"Irregular: choisir → le choix."},
  {k:"in", q:"C'est un métier très ___ pour la santé. (DANGER)", a:["dangereux"], ex:"-eux adjective, masculine (un métier)."}
 ]},
 {id:"open1", title:"Trous ouverts", sub:"One word per gap, no options given",
  items:[
  {k:"in", q:"Je m'intéresse beaucoup ___ la politique.", a:["à"], ex:"s'intéresser à."},
  {k:"in", q:"C'est la ville ___ je suis née.", a:["où"], ex:"Place → où."},
  {k:"in", q:"Je reste à la maison ___ il pleut.", a:["car","puisque","quand","lorsqu'il","lorsque"], ex:"One word: car (because). parce que would be two words."},
  {k:"in", q:"___ plupart des élèves ont réussi.", a:["la"], ex:"la plupart des + plural verb."},
  {k:"in", q:"Il a besoin ___ aide.", a:["d'"], ex:"avoir besoin de → d' before a vowel."},
  {k:"in", q:"___ temps en temps, je vais au cinéma.", a:["de"], ex:"de temps en temps = from time to time."},
  {k:"in", q:"Je ne comprends pas ___ qu'il veut dire.", a:["ce"], ex:"ce que = what (in the middle of a sentence)."},
  {k:"in", q:"Il est parti ___ dire au revoir.", a:["sans"], ex:"sans + infinitive = without doing."},
  {k:"in", q:"Elle a appris le français ___ regardant des séries.", a:["en"], ex:"Gérondif: en + participe présent."},
  {k:"in", q:"Plus on lit, ___ on apprend.", a:["plus"], ex:"Plus…, plus… = the more…, the more…"},
  {k:"in", q:"J'apprends le français ___ 2019.", a:["depuis"], ex:"Still learning → depuis."},
  {k:"in", q:"Elle ne mange ___ de viande.", a:["pas","plus","jamais","guère"], ex:"Any negation word works: pas, plus, jamais."},
  {k:"in", q:"Le professeur ___ je t'ai parlé arrive demain.", a:["dont"], ex:"parler de quelqu'un → dont."}
 ]},
 {id:"err1", title:"Chasse aux erreurs", sub:"Find the wrong part, or say the sentence is correct",
  items:[
  {k:"mc", q:"Je suis 17 ans et j'habite en Autriche.", o:["suis","17 ans","habite","en Autriche","Aucune erreur"], a:0, ex:"J'ai 17 ans."},
  {k:"mc", q:"Si j'aurais plus d'argent, je voyagerais.", o:["Si","aurais","d'argent","voyagerais","Aucune erreur"], a:1, ex:"Si j'avais…"},
  {k:"mc", q:"Elle s'est souvenue de cette journée.", o:["s'est","souvenue","de","journée","Aucune erreur"], a:4, ex:"Correct: pronominal verb → être → agreement with elle."},
  {k:"mc", q:"Ce week-end, je vais visiter ma grand-mère.", o:["Ce","vais","visiter","grand-mère","Aucune erreur"], a:2, ex:"rendre visite à ma grand-mère."},
  {k:"mc", q:"Il y a beaucoup des problèmes dans cette ville.", o:["Il y a","beaucoup","des","cette","Aucune erreur"], a:2, ex:"beaucoup de problèmes."},
  {k:"mc", q:"C'est exactement le stylo que j'ai besoin.", o:["C'est","exactement","que","besoin","Aucune erreur"], a:2, ex:"avoir besoin de → dont."},
  {k:"mc", q:"Les gens pense que le climat change trop vite.", o:["Les gens","pense","climat","trop vite","Aucune erreur"], a:1, ex:"Les gens pensent (plural)."},
  {k:"mc", q:"Nous sommes allés au Autriche l'été dernier.", o:["sommes","allés","au","l'été","Aucune erreur"], a:2, ex:"en Autriche (feminine)."},
  {k:"mc", q:"Je pense qu'il ait raison.", o:["pense","qu'","ait","raison","Aucune erreur"], a:2, ex:"je pense que → indicatif: il a raison."},
  {k:"mc", q:"J'attends le bus depuis vingt minutes.", o:["attends","le bus","depuis","minutes","Aucune erreur"], a:4, ex:"Correct: attendre takes no preposition, depuis + present."},
  {k:"mc", q:"Il chante plus mieux que son frère.", o:["chante","plus mieux","que","frère","Aucune erreur"], a:1, ex:"mieux alone already means 'better'."},
  {k:"mc", q:"Quand j'aurai mon bac, je partirai en Espagne.", o:["aurai","bac","partirai","en Espagne","Aucune erreur"], a:4, ex:"Correct: quand + futur."}
 ]}
],

/* ---------- LECTURE ---------- */
readSteps: [
  "Read the title, the intro paragraph and all the questions before the text.",
  "Most task types follow the order of the text. Matching tasks don't.",
  "The word-match trap: an option that copies the text's exact words is often wrong. The right one says the same thing differently.",
  "Vrai/faux: write the first words of the sentence that proves your answer. That sentence alone must prove it.",
  "Short answers: max. 4 words, copying from the text is fine. Extra wrong information can make a right answer wrong.",
  "Only the text counts, not what you know or think about the topic.",
  "Unknown word? Use context, word families, German or English cognates (but watch the faux amis)."
],
signals: [
  {w:"or", m:"now / yet", n:"Marks a turning point. The key idea usually follows."},
  {w:"pourtant, cependant, toutefois", m:"however, yet", n:"Contrast. The answer is usually after the connector."},
  {w:"certes … mais", m:"admittedly … but", n:"What comes after mais is the writer's real view."},
  {w:"ne … que", m:"only", n:"NOT a negation! « Il ne lit que des BD » = he only reads comics."},
  {w:"ne … guère", m:"hardly", n:"Almost a negation."},
  {w:"sans doute", m:"probably", n:"Not certain! « Without a doubt » is sans aucun doute."},
  {w:"il paraît que, soi-disant", m:"apparently, supposedly", n:"Reported, not confirmed. Watch for vrai/faux."},
  {w:"selon X, d'après X", m:"according to X", n:"X's opinion, not necessarily the author's."},
  {w:"en effet", m:"indeed", n:"Confirms and explains the sentence before."},
  {w:"en fait, en réalité", m:"actually, in reality", n:"Corrects a common belief. Answers are often 'faux' here."},
  {w:"de moins en moins / de plus en plus", m:"less and less / more and more", n:"A trend, not an absolute."},
  {w:"en revanche, au contraire", m:"on the other hand, on the contrary", n:"Strong contrast between two things."}
],
texts: [
 {id:"lec1", title:"La semaine de quatre jours", sub:"Multiple choice + vrai/faux justifié", level:"B2",
  paras:[
  "Depuis quelques années, de plus en plus d'entreprises européennes testent la semaine de quatre jours. L'idée est simple : travailler un jour de moins, sans perdre de salaire. En Islande, au Royaume-Uni ou encore en Belgique, des expériences ont été menées, et les résultats ont surpris même les plus sceptiques.",
  "Selon une étude récente menée dans une soixantaine d'entreprises, la grande majorité d'entre elles a choisi de poursuivre l'expérience à la fin de la période d'essai. Les salariés déclaraient se sentir moins stressés et mieux dormir. Quant à la productivité, elle n'a pas diminué ; dans certains cas, elle a même légèrement augmenté.",
  "Pourtant, tout le monde n'est pas convaincu. Certains chefs d'entreprise craignent que leurs employés ne parviennent pas à accomplir en quatre jours le travail de cinq. D'autres soulignent que ce modèle ne convient guère aux hôpitaux, aux écoles ou aux commerces, où une présence continue est indispensable. « On ne peut pas fermer une maternité le vendredi », ironise une infirmière lyonnaise.",
  "Il existe aussi un risque moins visible : celui de journées trop longues. Dans plusieurs entreprises, les quatre jours sont en réalité des journées de dix heures, ce qui fatigue davantage les salariés. « Le vendredi libre, je ne fais que récupérer », confie Julien, 34 ans, développeur à Nantes.",
  "Pour les spécialistes, la question n'est donc pas seulement de savoir combien de jours on travaille, mais comment on travaille. Moins de réunions inutiles, moins d'e-mails, plus de concentration : c'est peut-être là que se cache la véritable révolution."],
  tasks:[
   {title:"Choix multiple", instr:"Choisissez la bonne réponse.", items:[
    {k:"mc", q:"À la fin de l'essai, la plupart des entreprises…", o:["sont revenues à cinq jours","ont continué la semaine de quatre jours","ont baissé les salaires","ont embauché plus de personnel"], a:1, ex:"« a choisi de poursuivre l'expérience »: poursuivre means continuer."},
    {k:"mc", q:"La productivité…", o:["a fortement baissé","est restée stable ou a un peu augmenté","n'a pas été mesurée","a beaucoup augmenté"], a:1, ex:"« n'a pas diminué … même légèrement augmenté ». Légèrement = a little, so not 'beaucoup'."},
    {k:"mc", q:"La remarque de l'infirmière montre que…", o:["les hôpitaux ont déjà adopté ce modèle","certains secteurs ont besoin d'une présence chaque jour","les infirmières travaillent trop","les maternités ferment le vendredi"], a:1, ex:"She is being ironic: you can't close a maternity ward. Option 4 copies her words and is the trap."},
    {k:"mc", q:"« Je ne fais que récupérer » signifie que Julien…", o:["se repose seulement pendant son jour libre","ne se repose jamais","travaille le vendredi","aime beaucoup son travail"], a:0, ex:"ne … que = only. It is not a negation."}
   ]},
   {title:"Vrai ou faux ?", instr:"Cochez, puis écrivez les premiers mots de la phrase qui justifie votre réponse.", items:[
    {k:"tf", q:"Avec la semaine de quatre jours, les salariés gagnent moins.", a:false, j:"L'idée est simple : travailler un jour de moins, sans perdre de salaire."},
    {k:"tf", q:"Ce modèle semble adapté à tous les secteurs.", a:false, j:"D'autres soulignent que ce modèle ne convient guère aux hôpitaux…"},
    {k:"tf", q:"Dans certaines entreprises, les journées de travail sont devenues plus longues.", a:true, j:"Dans plusieurs entreprises, les quatre jours sont en réalité des journées de dix heures…"},
    {k:"tf", q:"Pour les spécialistes, la manière de travailler compte autant que le nombre de jours.", a:true, j:"Pour les spécialistes, la question n'est donc pas seulement de savoir combien de jours on travaille, mais comment on travaille."}
   ]}
  ]},
 {id:"lec2", title:"Le livre papier fait de la résistance", sub:"Matching headings to paragraphs", level:"B2", labels:true,
  paras:[
  "On a longtemps répété que les adolescents ne lisaient plus. Écrans, jeux vidéo, séries : la lecture semblait condamnée à disparaître de leur quotidien. Les enseignants s'inquiétaient, les parents aussi.",
  "Or, depuis quelques années, les chiffres racontent une autre histoire. Sur TikTok, des millions de vidéos recommandent des romans, souvent écrits il y a longtemps. Certains titres oubliés se retrouvent soudain en tête des ventes grâce à une seule vidéo devenue virale.",
  "Fait étonnant : ces jeunes lecteurs préfèrent majoritairement le papier à la liseuse. Ils aiment l'odeur des pages, les couvertures colorées qu'ils exposent sur leurs étagères et le plaisir de prêter un livre à un ami. Le livre devient presque un objet de décoration.",
  "Cette passion a toutefois un coût. Avec la hausse du prix du papier et de l'énergie, un roman neuf coûte aujourd'hui sensiblement plus cher qu'il y a cinq ans. Beaucoup de jeunes se tournent donc vers les librairies d'occasion ou les échanges entre amis.",
  "Reste à savoir si cette tendance durera. Les critiques font remarquer que les mêmes titres reviennent sans cesse et que la diversité des lectures en souffre. Lire beaucoup, oui — mais lire toujours les mêmes livres ?"],
  tasks:[
   {title:"Associez", instr:"Choisissez le titre qui correspond à chaque paragraphe. Il y a deux titres en trop.", items:[
    {k:"mc", q:"Paragraphe A", o:["Une génération qu'on croyait perdue","Les réseaux sociaux comme libraires","Un objet qu'on aime toucher","Des prix de plus en plus élevés","Les bibliothèques ferment leurs portes","Une tendance qui a ses limites","Le livre numérique en tête des ventes"], a:0, ex:"« On a longtemps répété que les adolescents ne lisaient plus »."},
    {k:"mc", q:"Paragraphe B", o:"same", a:1, ex:"TikTok videos recommend novels. Trap: « en tête des ventes » also appears in the distractor about e-books."},
    {k:"mc", q:"Paragraphe C", o:"same", a:2, ex:"Smell of pages, covers, lending → a physical object."},
    {k:"mc", q:"Paragraphe D", o:"same", a:3, ex:"« sensiblement plus cher »: sensiblement = noticeably (false friend!)."},
    {k:"mc", q:"Paragraphe E", o:"same", a:5, ex:"« Reste à savoir si cette tendance durera » + criticism → limits."}
   ]}
  ]},
 {id:"lec3", title:"« J'ai rangé mon smartphone dans un tiroir »", sub:"Short answers (max. 4 words)", level:"B1–B2",
  paras:[
  "Camille, 19 ans, étudiante en biologie à Lille, a remplacé son smartphone par un téléphone à clapet il y a six mois. Elle raconte.",
  "« Tout a commencé un soir de janvier. J'ai regardé mon temps d'écran : sept heures par jour. J'ai eu honte. Le lendemain, j'ai acheté un vieux téléphone à clapet pour vingt euros dans une boutique d'occasion.",
  "Les deux premières semaines ont été difficiles. Je ne savais plus comment trouver mon chemin sans GPS, et j'avais peur de rater des messages importants de mes amis. J'ai donc acheté un plan de la ville en papier — mes amis se sont bien moqués de moi !",
  "Aujourd'hui, je ne regrette rien. Je dors mieux, je lis un roman par semaine et mes notes ont progressé. Je garde quand même une tablette à la maison pour mes cours en ligne et mes appels vidéo avec ma famille, qui habite à Marseille.",
  "Le plus dur ? Les groupes de discussion. Ma classe organise tout sur WhatsApp, alors je dépends de ma colocataire pour avoir les informations. Ce n'est pas idéal, mais on s'adapte. »"],
  tasks:[
   {title:"Réponses courtes", instr:"Répondez en 4 mots maximum.", items:[
    {k:"sa", q:"Combien de temps par jour Camille passait-elle sur son écran ?", kw:["sept","7"], m:"sept heures (par jour)"},
    {k:"sa", q:"Où a-t-elle acheté son nouveau téléphone ?", kw:["occasion"], m:"dans une boutique d'occasion"},
    {k:"sa", q:"Qu'a-t-elle acheté pour s'orienter en ville ?", kw:["plan"], m:"un plan (de la ville)"},
    {k:"sa", q:"Combien de livres lit-elle maintenant ?", kw:["par semaine","chaque semaine"], m:"un roman par semaine"},
    {k:"sa", q:"Donnez une raison pour laquelle elle garde une tablette.", kw:["cours","appel","video","famille"], m:"cours en ligne / appels vidéo"},
    {k:"sa", q:"Qui lui donne les informations de sa classe ?", kw:["colocataire","coloc"], m:"sa colocataire"}
   ]}
  ]}
],

/* ---------- ÉCOUTE ---------- */
listenSteps: [
  "Use the preparation time: underline the key words in each question and guess what kind of answer you need (a time? a place? a reason?).",
  "First listen: get the gist and answer what you can. Second listen: check and fill the gaps.",
  "Speakers often correct themselves (« non, attends… plutôt »). The last version counts.",
  "You will hear distractors: several times, places or prices are mentioned, and only one answers the question.",
  "Never leave a gap empty. A guess costs nothing."
],
spoken: [
  {w:"je sais pas, c'est pas", m:"ne is dropped in speech", n:"Listen for pas, rien, jamais instead."},
  {w:"t'as, t'es, y a, chais pas", m:"tu as, tu es, il y a, je ne sais pas", n:"Contracted spoken forms."},
  {w:"on", m:"nous", n:"In speech « on » almost always means « we »."},
  {w:"ils ont / ils sont", m:"[ilzɔ̃] vs [ilsɔ̃]", n:"z sound = avoir, s sound = être. Huge trap."},
  {w:"bosser, le boulot", m:"travailler, le travail", n:""},
  {w:"un bouquin", m:"un livre", n:""},
  {w:"le fric, la thune", m:"l'argent", n:""},
  {w:"un truc, un machin", m:"une chose", n:""},
  {w:"ouais, bof, carrément", m:"oui, meh, totally", n:""},
  {w:"ça marche", m:"d'accord", n:""},
  {w:"laisser tomber", m:"abandonner, annuler", n:""},
  {w:"c'est la galère", m:"c'est très difficile", n:""},
  {w:"sympa, nul", m:"agréable, très mauvais", n:""},
  {w:"kiffer", m:"adorer", n:""}
],
numbers: [
  {w:"70 · 71 · 77", m:"soixante-dix · soixante et onze · soixante-dix-sept"},
  {w:"80 · 81 · 88", m:"quatre-vingts · quatre-vingt-un · quatre-vingt-huit"},
  {w:"90 · 91 · 99", m:"quatre-vingt-dix · quatre-vingt-onze · quatre-vingt-dix-neuf"},
  {w:"1998", m:"mille neuf cent quatre-vingt-dix-huit"},
  {w:"14 h 45", m:"quatorze heures quarante-cinq (24-hour clock)"},
  {w:"12,50 €", m:"douze euros cinquante"},
  {w:"06 12 34 56 78", m:"phone numbers are read in pairs: zéro six, douze, trente-quatre…"},
  {w:"six / dix", m:"[sis] [dis] alone, [si] [di] before a consonant, [siz] [diz] before a vowel"}
],
tracks: [
 {id:"eco1", title:"Annonce en gare", sub:"Announcement · times, platforms, numbers", rate:0.95,
  lines:[{s:"A", t:"Mesdames et messieurs, votre attention s'il vous plaît. Le TGV à destination de Marseille Saint-Charles, initialement prévu à quatorze heures quarante-cinq, partira avec un retard d'environ vingt minutes. Il partira donc de la voie onze vers quinze heures cinq. En raison de travaux, ce train ne desservira pas la gare d'Avignon. Les voyageurs à destination d'Avignon sont invités à prendre le TER de quinze heures trente, voie quatre. Nous vous prions de nous excuser pour la gêne occasionnée."}],
  tasks:[{title:"Questions", instr:"Écoutez et répondez.", items:[
   {k:"mc", q:"À quelle heure part le TGV pour Marseille ?", o:["14 h 45","15 h 05","15 h 30","14 h 25"], a:1, ex:"14 h 45 was the planned time + 20 min delay → 15 h 05."},
   {k:"sa", q:"De quelle voie part le TGV ?", kw:["11","onze"], m:"voie 11"},
   {k:"tf", q:"Le TGV s'arrête à Avignon.", a:false, j:"ce train ne desservira pas la gare d'Avignon"},
   {k:"mc", q:"Les voyageurs pour Avignon doivent…", o:["attendre le prochain TGV","prendre le TER de 15 h 30, voie 4","prendre un bus","changer à Marseille"], a:1, ex:"« prendre le TER de quinze heures trente, voie quatre »."}
  ]}]},
 {id:"eco2", title:"Projets pour samedi", sub:"Informal dialogue · spoken French", rate:1,
  lines:[
   {s:"A", t:"Salut Hugo ! T'as des plans pour samedi ?"},
   {s:"B", t:"Pas vraiment. Pourquoi ?"},
   {s:"A", t:"Y a un concert gratuit au parc, à vingt heures. Ça te dit ?"},
   {s:"B", t:"Ouais, carrément ! Mais attends… samedi, je bosse jusqu'à dix-neuf heures."},
   {s:"A", t:"C'est pas grave. On peut se retrouver à dix-neuf heures trente devant la boulangerie, près de la gare."},
   {s:"B", t:"Parfait. Et on mange où après ?"},
   {s:"A", t:"Bof, moi je préfère pas aller au resto, c'est trop cher en ce moment. On pourrait faire un pique-nique avant le concert ?"},
   {s:"B", t:"Bonne idée. J'apporte les boissons, et toi, tu t'occupes du truc à manger ?"},
   {s:"A", t:"Ça marche. Par contre, s'il pleut, on laisse tomber, d'accord ?"},
   {s:"B", t:"D'accord. On s'envoie un texto samedi matin."}],
  tasks:[{title:"Questions", instr:"Écoutez et répondez.", items:[
   {k:"mc", q:"Samedi, Hugo travaille jusqu'à…", o:["19 h","19 h 30","20 h","18 h"], a:0, ex:"« je bosse jusqu'à dix-neuf heures ». bosser = travailler."},
   {k:"mc", q:"Où vont-ils se retrouver ?", o:["au parc","devant la gare","devant la boulangerie près de la gare","au restaurant"], a:2, ex:"The park and the station are both mentioned: distractors."},
   {k:"tf", q:"Léa veut aller au restaurant.", a:false, j:"moi je préfère pas aller au resto, c'est trop cher"},
   {k:"mc", q:"« On laisse tomber » signifie…", o:["on tombe","on annule","on attend","on se dépêche"], a:1, ex:"laisser tomber = to drop it, cancel."},
   {k:"sa", q:"Qu'est-ce que Hugo va apporter ?", kw:["boisson"], m:"les boissons"}
  ]}]},
 {id:"eco3", title:"Interview : le bénévolat", sub:"Radio interview · B2", rate:1,
  lines:[
   {s:"A", t:"Bonjour Nadia Karim. Vous dirigez une association qui aide les personnes âgées isolées. Comment est née cette idée ?"},
   {s:"B", t:"Bonjour. Tout a commencé pendant le confinement. Je me suis rendu compte que ma voisine, qui a quatre-vingt-sept ans, ne parlait à personne pendant des semaines. Alors j'ai commencé à lui téléphoner tous les jours."},
   {s:"A", t:"Et aujourd'hui, combien de bénévoles êtes-vous ?"},
   {s:"B", t:"Nous sommes environ cent cinquante, dont un tiers d'étudiants. Ce qui me surprend, c'est que les jeunes sont souvent les plus motivés."},
   {s:"A", t:"Qu'est-ce qu'ils font concrètement ?"},
   {s:"B", t:"Ça dépend. Certains font les courses, d'autres accompagnent les personnes chez le médecin. Mais le plus important, ce n'est pas l'aide pratique : c'est le contact humain. Beaucoup nous disent qu'une simple conversation change leur semaine."},
   {s:"A", t:"Quelles sont vos difficultés ?"},
   {s:"B", t:"Le financement, surtout. Nous ne recevons presque pas d'aides publiques, nous dépendons des dons. Et il nous manque des bénévoles qui ont une voiture, pour aller dans les villages."},
   {s:"A", t:"Un message pour nos auditeurs ?"},
   {s:"B", t:"Oui : pas besoin d'avoir beaucoup de temps. Une heure par semaine, c'est déjà énorme."}],
  tasks:[{title:"Questions", instr:"Écoutez et répondez.", items:[
   {k:"mc", q:"L'association est née…", o:["après un voyage","pendant le confinement","grâce à la mairie","à l'université"], a:1, ex:"« Tout a commencé pendant le confinement »."},
   {k:"mc", q:"Les étudiants représentent…", o:["la moitié des bénévoles","un quart des bénévoles","un tiers des bénévoles","cent cinquante bénévoles"], a:2, ex:"150 in total, « dont un tiers d'étudiants »."},
   {k:"mc", q:"Selon Nadia, le plus important est…", o:["faire les courses","le contact humain","aller chez le médecin","l'argent"], a:1, ex:"« ce n'est pas l'aide pratique : c'est le contact humain ». Classic: the first things mentioned are not the answer."},
   {k:"tf", q:"L'association reçoit beaucoup d'argent de l'État.", a:false, j:"Nous ne recevons presque pas d'aides publiques"},
   {k:"sa", q:"Quel type de bénévoles manque à l'association ?", kw:["voiture"], m:"bénévoles avec une voiture"},
   {k:"mc", q:"Combien de temps faut-il donner, selon elle ?", o:["une heure par jour","une heure par semaine","un week-end par mois","beaucoup de temps"], a:1, ex:"« Une heure par semaine, c'est déjà énorme »."}
  ]}]}
],

/* ---------- RÉDACTION ---------- */
criteria: [
  {n:"Erfüllung der Aufgabenstellung", f:"Task achievement", d:"Right text type, all three content points covered in enough depth, word range respected, right register for the reader."},
  {n:"Aufbau und Layout", f:"Organisation", d:"Clear paragraphs (one point each), connectors that link ideas, the layout the text type needs (title, greeting, sign-off)."},
  {n:"Spektrum der sprachlichen Mittel", f:"Range", d:"Varied vocabulary and structures: subjonctif, conditionnel, relatives (dont, où), pronouns y/en, gérondif."},
  {n:"Sprachrichtigkeit", f:"Accuracy", d:"Grammar, spelling, agreement. Errors that block understanding cost the most."}
],
textTypes: [
 {n:"E-mail / lettre informelle", w:"to a friend, host family, penfriend", reg:"tu",
  open:["Salut Léa,","Coucou !","Cher Paul, / Chère Inès,","Merci pour ton message !","Ça fait longtemps ! Comment vas-tu ?"],
  close:["J'attends ta réponse avec impatience !","Écris-moi vite !","À bientôt / À plus","Bises / Grosses bises / Je t'embrasse"],
  tips:["Answer their message first, then do your three points.","Ask at least one question back. It makes the text feel real.","Idioms and spoken expressions are fine here."]},
 {n:"E-mail / lettre formelle", w:"application, complaint, request for information", reg:"vous",
  open:["Objet : Candidature pour un poste de…","Madame, Monsieur,","Je me permets de vous écrire au sujet de…","Suite à votre annonce parue sur…"],
  close:["Je reste à votre disposition pour tout renseignement complémentaire.","Dans l'attente de votre réponse,","Je vous prie d'agréer, Madame, Monsieur, l'expression de mes salutations distinguées.","Cordialement, (e-mail)"],
  tips:["No contractions, no slang, no « Salut ».","Use the conditional to be polite: je voudrais, pourriez-vous…","Write your full name under the sign-off (Sofiya…)."]},
 {n:"Article", w:"school magazine, website, newspaper", reg:"neutral",
  open:["A catchy title: « Réseaux sociaux : amis ou ennemis ? »","A chapeau (1–2 sentences that sum up the article)","Saviez-vous que… ?","De nos jours, de plus en plus de jeunes…"],
  close:["Et vous, qu'en pensez-vous ?","En somme, …","Une chose est sûre : …"],
  tips:["The title is part of the layout mark. Always give one.","Speak to the reader (vous) and stay objective-ish, with your opinion at the end.","Sub-headings are a plus if the article is long."]},
 {n:"Blog / post", w:"personal experience, trip, event", reg:"tu/vous to readers",
  open:["Title + date","Salut tout le monde !","Aujourd'hui, je voudrais vous parler de…"],
  close:["Laissez-moi un commentaire !","Et vous, vous avez déjà… ?","À la semaine prochaine !"],
  tips:["Personal and lively: feelings, anecdotes, passé composé + imparfait.","Addressing readers directly counts for task achievement."]},
 {n:"Lettre de lecteur", w:"reply to an article in a newspaper", reg:"vous",
  open:["Madame, Monsieur,","Suite à votre article « … » paru le …, je souhaite réagir.","Je viens de lire avec intérêt / étonnement votre article sur…"],
  close:["J'espère que mon point de vue sera pris en compte.","Cordialement, / Salutations distinguées,","Name, city, age (e.g. Sofiya, 18 ans, Vienne)"],
  tips:["Refer to the article (title and date) in the first lines.","Agree or disagree clearly, then give arguments + examples.","Can be critical, but stays polite."]},
 {n:"Essai / commentaire", w:"argumentative text on a question", reg:"neutral",
  open:["Accroche: a fact or question","Problématique: Faut-il… ? Dans quelle mesure… ?","Annonce du plan: Nous verrons d'abord… puis…"],
  close:["En conclusion, …","Tout bien considéré, …","Ouverture: a new question that widens the topic"],
  tips:["Structure: arguments for → arguments against → your balanced view.","One paragraph = one argument + example.","Avoid je in every sentence: il me semble que, on peut affirmer que…"]}
],
phrases: [
  {g:"Introduire", p:["De nos jours, …","On entend souvent dire que…","La question de … fait débat.","De plus en plus de jeunes…","Je vous écris au sujet de…"]},
  {g:"Donner son avis", p:["À mon avis, … / Selon moi, …","Je suis convaincu(e) que… (indicatif)","Il me semble que… (indicatif)","Je ne pense pas que… (subjonctif)","Personnellement, je trouve que…"]},
  {g:"Ajouter", p:["De plus, … / En outre, …","Par ailleurs, …","Non seulement…, mais aussi…","Sans oublier que…"]},
  {g:"Opposer", p:["Cependant, … / Pourtant, …","Néanmoins, … / Toutefois, …","En revanche, …","alors que / tandis que…","Bien que… (subjonctif)","Certes…, mais…","Malgré + nom"]},
  {g:"Cause", p:["parce que / car / puisque","étant donné que / dans la mesure où","grâce à (positive) / à cause de (negative)","en raison de"]},
  {g:"Conséquence", p:["donc / ainsi","c'est pourquoi","par conséquent","si bien que…","Cela entraîne…"]},
  {g:"Exemple", p:["par exemple / notamment","Prenons l'exemple de…","comme le montre…","C'est le cas de…"]},
  {g:"But", p:["pour / afin de + infinitif","pour que / afin que + subjonctif","dans le but de…"]},
  {g:"Nuancer", p:["Dans une certaine mesure, …","D'un côté…, de l'autre…","Il est vrai que…, mais…","Ce n'est pas forcément…"]},
  {g:"Hypothèse", p:["Si on + imparfait, on + conditionnel","Imaginons que… (subjonctif)","Au cas où… (conditionnel)"]},
  {g:"Conseiller", p:["Je te/vous conseille de…","Il faudrait que… (subjonctif)","Pourquoi ne pas… ?","À ta place, je…"]},
  {g:"Conclure", p:["Pour conclure, … / En conclusion, …","En somme, … / Bref, … (informal)","Tout bien considéré, …","C'est pourquoi je pense que…"]}
],
upgrades: [
  {b:"c'est bien", u:"c'est enrichissant / c'est un atout considérable"},
  {b:"beaucoup de gens", u:"un grand nombre de personnes / la majorité des jeunes"},
  {b:"je pense que", u:"je suis persuadé(e) que / il me paraît évident que"},
  {b:"mais", u:"cependant / néanmoins / en revanche"},
  {b:"il y a des problèmes", u:"cela pose plusieurs problèmes / cela soulève des questions"},
  {b:"très important", u:"essentiel / primordial / indispensable"},
  {b:"faire (une enquête)", u:"réaliser, effectuer, mener (une enquête)"},
  {b:"dire", u:"affirmer, souligner, prétendre, expliquer"},
  {b:"avoir", u:"disposer de / posséder / bénéficier de"},
  {b:"aussi (start of sentence)", u:"de plus / en outre / par ailleurs"},
  {b:"parce que", u:"étant donné que / dans la mesure où"},
  {b:"Les jeunes utilisent beaucoup leur portable.", u:"Il est indéniable que les jeunes passent un temps considérable sur leur portable."},
  {b:"Je fais du sport et je me sens mieux.", u:"En faisant du sport, je me sens mieux. (gérondif)"},
  {b:"Je veux ça. J'en ai besoin.", u:"C'est exactement ce dont j'ai besoin. (relative dont)"}
],
prompts: [
 {id:"p1", type:"E-mail informel", words:"≈ 150", min:30, t:"Ton correspondant français, Théo, te demande ce que tu vas faire après la Matura.",
  pts:["Décris tes projets pour l'année prochaine.","Explique ce qui t'inquiète ou te réjouit.","Demande-lui conseil sur un point précis."]},
 {id:"p2", type:"Article", words:"≈ 250", min:45, t:"Le journal de ton lycée publie un dossier : « Réseaux sociaux : amis ou ennemis des jeunes ? »",
  pts:["Décris comment les jeunes utilisent les réseaux sociaux.","Analyse les avantages et les risques.","Propose des solutions pour un usage plus raisonnable."]},
 {id:"p3", type:"Lettre de lecteur", words:"≈ 250", min:45, t:"Tu as lu un article affirmant que « les jeunes se moquent de l'environnement ».",
  pts:["Réagis à l'affirmation de l'article.","Donne des exemples d'engagement des jeunes.","Explique ce que les adultes et les politiques devraient faire."]},
 {id:"p4", type:"Blog", words:"≈ 150", min:30, t:"Tu tiens un blog. Tu viens de passer une semaine sans smartphone.",
  pts:["Raconte comment s'est passée la semaine.","Compare avec ta vie habituelle.","Encourage (ou non) tes lecteurs à essayer."]},
 {id:"p5", type:"E-mail formel", words:"≈ 200", min:40, t:"Une association à Lyon cherche des bénévoles pour l'été (aide aux devoirs pour enfants).",
  pts:["Présente-toi et explique ta motivation.","Décris ton expérience utile pour ce poste.","Pose des questions sur les conditions (logement, horaires)."]}
],
checklist: [
  "All three content points covered, each in its own paragraph",
  "Layout of the text type: title / greeting / sign-off",
  "One register (tu OR vous) all the way through",
  "Within the word range",
  "At least 6 different connectors",
  "At least one subjonctif, one conditionnel, one dont / où, one y / en",
  "Checked agreement: adjectives, participes passés, verb endings",
  "Checked accents and the gender of key nouns"
],

/* ---------- VOCABULAIRE ---------- */
decks: [
 {id:"con", n:"Connecteurs", d:"The words that carry the logic of a text", c:[
  ["cependant","however"],["pourtant","yet, nevertheless"],["en revanche","on the other hand"],["or","now, yet (turning point)"],
  ["toutefois","however"],["néanmoins","nonetheless"],["d'ailleurs","besides, moreover"],["en effet","indeed (confirms)"],
  ["en fait","actually (corrects)"],["désormais","from now on"],["auparavant","previously"],["autrefois","in the past"],
  ["ainsi","thus, so"],["alors que","whereas, while"],["tandis que","whereas"],["malgré + nom","despite"],
  ["bien que + subj.","although"],["grâce à","thanks to"],["à cause de","because of"],["faute de","for lack of"],
  ["au lieu de","instead of"],["quant à","as for"],["à condition que + subj.","provided that"],["dès que","as soon as"],
  ["lorsque","when"],["puisque","since (given that)"],["afin de","in order to"],["par conséquent","consequently"]]},
 {id:"verb", n:"Verbes B2", d:"Verbs that lift a text from B1 to B2", c:[
  ["s'engager (à/pour)","to commit (to), get involved"],["aborder un sujet","to tackle a topic"],["souligner","to stress, underline"],["constater","to note, observe"],
  ["mettre en place","to set up, introduce"],["prendre conscience de","to become aware of"],["se rendre compte de","to realise"],["faire face à","to face"],
  ["remettre en question","to call into question"],["atteindre un objectif","to reach a goal"],["favoriser","to encourage, promote"],["empêcher qqn de","to prevent sb from"],
  ["s'adapter à","to adapt to"],["se méfier de","to be wary of"],["tenir compte de","to take into account"],["mettre l'accent sur","to emphasise"],
  ["susciter","to arouse, provoke (interest, debate)"],["entraîner","to lead to, cause (also: to train)"],["profiter de","to take advantage of, enjoy"],["se plaindre de","to complain about"],
  ["renoncer à","to give up"],["parvenir à","to manage to"],["valoir la peine","to be worth it"],["avoir tendance à","to tend to"],
  ["être censé + inf.","to be supposed to"],["se débrouiller","to manage, cope"],["rater","to miss, to fail"],["réduire","to reduce"]]},
 {id:"faux", n:"Faux amis", d:"Words that look like English or German but aren't", c:[
  ["actuellement","currently (actually = en fait)"],["assister à","to attend (to assist = aider)"],["attendre","to wait (to attend = assister à)"],["la librairie","bookshop (library = la bibliothèque)"],
  ["le collège","middle school (college = la fac)"],["sensible","sensitive (sensible = raisonnable)"],["éventuellement","possibly (eventually = finalement)"],["rester","to stay (to rest = se reposer)"],
  ["la monnaie","change, coins (money = l'argent)"],["le car","coach (car = la voiture)"],["large","wide (large = grand)"],["blesser","to injure (to bless = bénir)"],
  ["demander","to ask (to demand = exiger)"],["la journée","day (journey = le voyage)"],["le stage","internship (stage = la scène)"],["passer un examen","to TAKE an exam (pass = réussir)"],
  ["une location","a rental (location = un endroit)"],["une lecture","a reading (lecture = un cours magistral)"],["achever","to finish (to achieve = réaliser)"],["le gymnase","sports hall (Gymnasium = le lycée)"],
  ["sensiblement","noticeably (≠ sensibly)"],["prétendre","to claim (to pretend = faire semblant)"],["une déception","a disappointment (deception = une tromperie)"],["user","to wear out (to use = utiliser)"]]},
 {id:"idiom", n:"Expressions & dictons", d:"Great for informal e-mails and blogs, not formal letters", c:[
  ["avoir le cafard","to feel down"],["coûter les yeux de la tête","to cost an arm and a leg"],["poser un lapin à qqn","to stand someone up"],["tomber dans les pommes","to faint"],
  ["avoir la flemme","to not be bothered"],["casser les pieds à qqn","to annoy someone"],["donner sa langue au chat","to give up guessing"],["être dans la lune","to daydream"],
  ["mettre les pieds dans le plat","to put one's foot in it"],["avoir un coup de foudre","love at first sight"],["appeler un chat un chat","to call a spade a spade"],["la goutte d'eau qui fait déborder le vase","the last straw"],
  ["il pleut des cordes","it's pouring"],["avoir du pain sur la planche","to have a lot on one's plate"],["faire la grasse matinée","to sleep in"],["en avoir marre","to be fed up"],
  ["ce n'est pas la mer à boire","it's not that hard"],["se serrer la ceinture","to tighten one's belt"],["prendre le taureau par les cornes","to take the bull by the horns"],["les doigts dans le nez","easily, hands down"],
  ["avoir le beurre et l'argent du beurre","to have your cake and eat it"],["ce ne sont pas mes oignons","not my business"],["Qui vivra verra.","Time will tell."],["Mieux vaut tard que jamais.","Better late than never."],
  ["Petit à petit, l'oiseau fait son nid.","Little by little."],["L'habit ne fait pas le moine.","Don't judge by appearances."],["Il ne faut pas vendre la peau de l'ours avant de l'avoir tué.","Don't count your chickens."],["Quand on veut, on peut.","Where there's a will, there's a way."],
  ["Loin des yeux, loin du cœur.","Out of sight, out of mind."],["Chacun ses goûts.","Each to their own."]]},
 {id:"press", n:"Mots de la presse", d:"Words you meet in almost every reading text", c:[
  ["une enquête","survey, investigation"],["un sondage","opinion poll"],["selon","according to"],["un chiffre","figure, number"],
  ["la hausse / la baisse","rise / fall"],["un enjeu","stake, key issue"],["un défi","challenge"],["un atout","asset"],
  ["un inconvénient","drawback"],["les pouvoirs publics","the authorities"],["une mesure","measure, step"],["la croissance","growth"],
  ["le chômage","unemployment"],["le pouvoir d'achat","purchasing power"],["un(e) salarié(e)","employee"],["un(e) bénévole","volunteer"],
  ["le niveau de vie","standard of living"],["la mondialisation","globalisation"],["le réchauffement climatique","global warming"],["les déchets","waste, rubbish"],
  ["le gaspillage","wasting"],["durable","sustainable, lasting"],["une tendance","trend"],["le quotidien","daily life; a daily paper"],
  ["un écran","screen"],["une dépendance","addiction, dependence"],["les inégalités","inequalities"],["le bien-être","well-being"]]},
 {id:"nuance", n:"Nuances & négations", d:"Small words that flip vrai/faux answers", c:[
  ["ne … que","only"],["ne … guère","hardly"],["ne … plus","no longer"],["ne … aucun(e)","not a single"],
  ["ne … ni … ni","neither … nor"],["à peine","barely"],["presque / quasiment","almost"],["plutôt","rather"],
  ["sans doute","probably (!)"],["sans aucun doute","without a doubt"],["il paraît que","apparently"],["soi-disant","supposedly"],
  ["certes","admittedly"],["environ","about, roughly"],["au moins","at least"],["surtout","especially, above all"],
  ["même","even"],["davantage","more"],["pas forcément","not necessarily"],["pas du tout","not at all"]]}
],

/* ---------- THÈMES (arriving tomorrow) ---------- */
topics: [
  /* Template — one object per topic:
  {id:"env", n:"Environnement",
   vocab:[["le tri sélectif","recycling"], …],
   phrases:["…"],
   reading:{ same shape as an item in FR.texts },
   listening:{ same shape as an item in FR.tracks },
   prompt:{ same shape as an item in FR.prompts } }
  */
]
};
