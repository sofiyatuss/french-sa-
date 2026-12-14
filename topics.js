/* Topics for the 1er devoir surveillé (18 décembre 2026): Unités 3 + 4, blocage des lycées, le sport. */
FR.exam18 = {
  date: "2026-12-18",
  name: "1er devoir surveillé · 18 décembre",
  parts: [
    {l:"É", c:"#0e8a6a", n:"3 × Hören", d:"Three recordings, each played twice."},
    {l:"L", c:"#e3242b", n:"3 × Lesen", d:"Three texts, B2 reading."},
    {l:"G", c:"#1f5fbf", n:"3 × Sprachverwendung", d:"Three gap texts. Any topic can come up."},
    {l:"R", c:"#f2a900", n:"1 × Textproduktion", d:"Topic: le sport. Any text type can come up."}
  ],
  timing: [
    ["Hören", "≈ 35 min", "Set by the recordings. Read the questions during the pauses."],
    ["Lesen", "≈ 50 min", "About 15 min per text plus a check."],
    ["Sprachverwendung", "≈ 35 min", "About 10 min per gap text. Read each one through first."],
    ["Textproduktion", "≈ 50 min", "5 min plan, 35 min write, 10 min check against the checklist."],
    ["Buffer", "≈ 10 min", "Fill every empty gap. A guess costs nothing."]
  ],
  plan: [
    {d:"Lundi 14", t:"Avenir + projets", p:["Learn both vocab decks", "Reading, listening and gap text for each", "Quick round on the traps"]},
    {d:"Mardi 15", t:"Année sabbatique + sports extraordinaires", p:["Both vocab decks", "All four exercises for each", "Learn the phrases for pros and cons"]},
    {d:"Mercredi 16", t:"Blocage + le sport", p:["Read the blocage facts out loud, and explain them in French", "Blocage reading, listening and gap text", "Write one sport text with the timer on"]},
    {d:"Jeudi 17", t:"Examen blanc, light", p:["Build a mock exam and do half of it", "Redo everything below 70 %", "Flashcards marked 'Again', then sleep early"]}
  ]
};

FR.topics = [
/* ====================================================== AVENIR */
{id:"avenir", n:"Mon avenir personnel", can:"parler de son avenir personnel", c:"#1f5fbf",
 gram:"Future tenses: futur proche (je vais faire) = it's planned · futur simple (je ferai) = more general · futur antérieur (quand j'aurai fini, je partirai) = done before another future action · conditionnel (j'aimerais, je voudrais) = wishes.",
 vocab:[
  ["s'épanouir","to flourish, be fulfilled"],["l'épanouissement personnel","personal fulfilment"],["les études supérieures","higher education"],["faire des études de…","to study…"],
  ["s'inscrire à la fac","to enrol at university"],["une filière","a track, field of study"],["obtenir un diplôme","to get a degree"],["une bourse","a scholarship"],
  ["se réorienter","to change study path"],["un conseiller d'orientation","careers advisor"],["exercer un métier","to practise a profession"],["gagner sa vie","to earn a living"],
  ["un emploi stable / un CDI","a stable job / permanent contract"],["l'indépendance financière","financial independence"],["quitter le nid familial","to leave home"],["s'installer à l'étranger","to settle abroad"],
  ["fonder une famille","to start a family"],["un métier qui a du sens","a meaningful job"],["se fixer des objectifs","to set oneself goals"],["réaliser ses rêves","to make one's dreams come true"],
  ["avoir de l'ambition","to be ambitious"],["l'incertitude","uncertainty"],["s'angoisser pour l'avenir","to worry about the future"],["avoir hâte de","to look forward to"]],
 phrases:["Dans dix ans, je me vois…","J'envisage de / Je compte / J'ai l'intention de + infinitif","Je rêve de + infinitif","D'ici cinq ans, j'aurai terminé mes études.","Quand j'aurai mon diplôme, je partirai…","Si tout se passe bien, je ferai…","Ce qui compte le plus pour moi, c'est…","Je ne me vois pas du tout + infinitif","Je n'ai pas encore décidé si…","Pour moi, l'essentiel est que mon métier ait du sens. (subjonctif)"],
 reading:{id:"t-av-r", title:"Génération incertaine", sub:"Lesen · multiple choice + vrai/faux", level:"B2",
  paras:[
  "À dix-sept ans, faut-il déjà savoir ce que l'on veut faire de sa vie ? C'est la question que se posent chaque année des milliers de lycéens au moment de choisir leurs études supérieures. Selon plusieurs enquêtes récentes, une majorité de jeunes se disent inquiets pour l'avenir de la société, mais paradoxalement optimistes pour leur propre parcours.",
  "Léonie, 17 ans, en est un bon exemple. « Je ne sais pas encore quel métier je ferai, avoue-t-elle. En revanche, je sais que je veux un travail qui ait du sens. Gagner beaucoup d'argent, ce n'est pas ma priorité. » Comme elle, de nombreux jeunes placent l'épanouissement personnel avant le salaire.",
  "Leurs parents, eux, rêvaient souvent d'un emploi stable, d'un CDI et d'une maison. Aujourd'hui, la stabilité n'a pas disparu des souhaits des jeunes, mais elle n'est plus la seule boussole. Beaucoup envisagent de changer plusieurs fois de métier au cours de leur vie, ce qui aurait semblé impensable il y a quarante ans.",
  "Reste l'angoisse du choix. « On nous demande de décider à dix-sept ans de ce qu'on fera à quarante ans, c'est absurde », regrette Malik, qui hésite entre le droit et l'informatique. Les conseillers d'orientation rappellent pourtant qu'aucun choix n'est définitif : il est toujours possible de se réorienter."],
  tasks:[
   {title:"Choix multiple", instr:"Choisissez la bonne réponse.", items:[
    {k:"mc", q:"Selon les enquêtes, les jeunes sont…", o:["optimistes pour la société, mais pas pour eux","inquiets pour la société, mais confiants pour eux-mêmes","indifférents à leur avenir","pessimistes sur tout"], a:1, ex:"« inquiets pour l'avenir de la société, mais paradoxalement optimistes pour leur propre parcours »."},
    {k:"mc", q:"Pour Léonie, le plus important est…", o:["un bon salaire","un travail qui a du sens","un CDI","partir à l'étranger"], a:1, ex:"Money is mentioned, but as « pas ma priorité »."},
    {k:"mc", q:"Malik trouve absurde…", o:["de devoir choisir si jeune","d'étudier le droit","de changer de métier","de parler aux conseillers"], a:0, ex:"« décider à dix-sept ans de ce qu'on fera à quarante ans »."}]},
   {title:"Vrai ou faux ?", instr:"Cochez et justifiez avec les premiers mots de la phrase.", items:[
    {k:"tf", q:"Les parents de ces jeunes souhaitaient surtout un emploi stable.", a:true, j:"Leurs parents, eux, rêvaient souvent d'un emploi stable, d'un CDI et d'une maison."},
    {k:"tf", q:"Les jeunes d'aujourd'hui ne veulent plus du tout de stabilité.", a:false, j:"la stabilité n'a pas disparu des souhaits des jeunes"},
    {k:"tf", q:"Selon les conseillers, on peut changer d'orientation.", a:true, j:"aucun choix n'est définitif : il est toujours possible de se réorienter."}]}]},
 listening:{id:"t-av-l", title:"Clara a changé de voie", sub:"Hören · témoignage", rate:1,
  lines:[{s:"B", t:"Salut, moi c'est Clara, j'ai vingt-quatre ans. Après le bac, j'ai commencé des études de droit, parce que mes parents pensaient que c'était une valeur sûre. Honnêtement, au bout de six mois, je m'ennuyais à mourir. Je passais mes week-ends à dessiner, c'était ma vraie passion. Alors à la fin de la première année, j'ai tout arrêté. Mes parents n'étaient pas ravis, c'est le moins qu'on puisse dire ! J'ai travaillé un an dans un café pour mettre de l'argent de côté, et puis je suis entrée dans une école de design graphique à Lyon. Aujourd'hui, je travaille dans une petite agence. Je ne gagne pas des millions, mais je me lève le matin avec plaisir. Mon conseil ? Ne choisissez pas vos études pour faire plaisir aux autres. Et si vous vous trompez, ce n'est pas grave : une erreur, ça se corrige."}],
  tasks:[{title:"Questions", instr:"Écoutez et répondez.", items:[
   {k:"mc", q:"Pourquoi Clara a-t-elle choisi le droit ?", o:["c'était sa passion","ses parents trouvaient que c'était sûr","ses amis le faisaient","pour le salaire"], a:1, ex:"« parce que mes parents pensaient que c'était une valeur sûre »."},
   {k:"mc", q:"Combien de temps a-t-elle étudié le droit ?", o:["six mois","un an","deux ans","quelques semaines"], a:1, ex:"Trap: six mois is when she got bored. She stopped « à la fin de la première année »."},
   {k:"sa", q:"Comment a-t-elle économisé de l'argent ?", kw:["cafe"], m:"en travaillant dans un café"},
   {k:"tf", q:"Ses parents étaient contents de sa décision.", a:false, j:"Mes parents n'étaient pas ravis"},
   {k:"mc", q:"Quel est son conseil ?", o:["étudier le droit","ne pas choisir ses études pour faire plaisir aux autres","ne jamais se tromper","travailler avant les études"], a:1, ex:"« Ne choisissez pas vos études pour faire plaisir aux autres »."}]}]},
 sik:{id:"t-av-s", title:"Lettre à moi-même dans dix ans", sub:"Sprachverwendung · multiple-choice gaps", level:"B1–B2",
  paras:["Chère moi du futur,","Je t'écris cette lettre (1) ______ tu la lises dans dix ans. J'espère que tu (2) ______ réalisé tes rêves. Quand tu (3) ______ ces lignes, tu habiteras peut-être à l'étranger. Si tu (4) ______ encore du piano, joue un morceau pour moi !","Même si tu as changé de voie, ce n'est pas grave : l'important, c'est que tu (5) ______ heureuse. N'oublie pas les gens (6) ______ t'ont aidée. Je sais que tu (7) ______ peur de l'avenir aujourd'hui, mais (8) ______ tu vois, tout s'est bien passé !"],
  tasks:[{title:"Complétez", instr:"Choisissez le mot qui convient pour chaque trou.", items:[
   {k:"mc", q:"(1)", o:["parce que","pour que","afin de","bien que"], a:1, ex:"pour que + subjonctif (lises)."},
   {k:"mc", q:"(2)", o:["as","aies","avoir","ayant"], a:0, ex:"espérer que + indicatif."},
   {k:"mc", q:"(3)", o:["lis","lises","liras","lirais"], a:2, ex:"quand + futur."},
   {k:"mc", q:"(4)", o:["fais","ferais","fasses","feras"], a:0, ex:"si + présent."},
   {k:"mc", q:"(5)", o:["es","seras","serais","sois"], a:3, ex:"l'important, c'est que + subjonctif."},
   {k:"mc", q:"(6)", o:["que","qui","dont","où"], a:1, ex:"Subject of « ont aidée » → qui."},
   {k:"mc", q:"(7)", o:["es","fais","as","aies"], a:2, ex:"avoir peur."},
   {k:"mc", q:"(8)", o:["comment","que","quoi","comme"], a:3, ex:"comme tu vois = as you can see."}]}]}
},

/* ====================================================== PROJETS */
{id:"projets", n:"Mes projets", can:"parler de ses projets", c:"#0e8a6a",
 gram:"Near-term plans: je vais + inf · je suis en train de + inf (in progress) · je viens de + inf (just did) · conditions: si + présent → futur, à condition que + subjonctif, tout dépend de + nom.",
 vocab:[
  ["faire des projets","to make plans"],["prévoir","to plan, foresee"],["planifier","to plan in detail"],["un job d'été","a summer job"],
  ["passer le permis (de conduire)","to take the driving test"],["mettre de l'argent de côté","to save money"],["faire des économies","to save up"],["s'inscrire à","to sign up for"],
  ["poser sa candidature","to apply"],["un entretien d'embauche","a job interview"],["faire du bénévolat","to volunteer"],["faire un stage","to do an internship"],
  ["déménager","to move house"],["une colocation","a flat share"],["concrétiser un projet","to make a plan happen"],["repousser / reporter","to postpone"],
  ["annuler","to cancel"],["un imprévu","an unexpected event"],["abandonner","to give up"],["tenir ses résolutions","to keep one's resolutions"],
  ["une date limite","a deadline"],["la famille d'accueil","host family"],["être au pair","to work as an au pair"],["un objectif à court terme","a short-term goal"]],
 phrases:["Cet été, je vais + infinitif","J'ai prévu de + infinitif","Je suis en train de préparer…","Je viens de m'inscrire à…","Mon projet, c'est de + infinitif","Je me suis fixé comme objectif de…","Tout dépend de mes résultats.","À condition que j'aie assez d'argent… (subjonctif)","Si j'ai le temps, je partirai…","Je n'ai encore rien décidé.","Malheureusement, mon projet est tombé à l'eau."],
 reading:{id:"t-pr-r", title:"Quatre jeunes, quatre projets", sub:"Lesen · Qui… ? (matching people)", level:"B1–B2", labels:true,
  paras:[
  "Hugo, 18 ans : « Cet été, je vais passer mon permis de conduire. Mes parents m'ont promis de payer la moitié des leçons si j'ai mon bac avec mention. Le reste, je le financerai avec un job dans un supermarché. Avoir le permis, pour moi, c'est la liberté : j'habite dans un village sans bus. »",
  "Amira, 17 ans : « Avec deux amies, on prépare un voyage en train à travers l'Europe. On a déjà tout planifié : Vienne, Prague, Berlin. Le problème, c'est l'argent. Je donne des cours de maths à des collégiens depuis septembre pour mettre de l'argent de côté. »",
  "Jonas, 19 ans : « Moi, je n'ai pas de grands projets de voyage. Je viens de m'inscrire à une formation de secouriste et, en juillet, je serai bénévole dans un camp pour enfants handicapés. Je voudrais devenir infirmier, alors c'est une expérience précieuse. »",
  "Elsa, 18 ans : « J'avais prévu de partir au Canada comme jeune fille au pair, mais ma famille d'accueil a annulé au dernier moment. J'ai été déçue, mais je ne vais pas abandonner : je cherche une autre famille, et sinon, je repousserai mon départ à l'année prochaine. »"],
  tasks:[{title:"Qui… ?", instr:"A = Hugo, B = Amira, C = Jonas, D = Elsa. Une personne peut être choisie plusieurs fois.", items:[
   {k:"mc", q:"… donne des cours pour financer son projet ?", o:["Hugo","Amira","Jonas","Elsa"], a:1, ex:"« Je donne des cours de maths »."},
   {k:"mc", q:"… a vu son projet annulé par quelqu'un d'autre ?", o:"same", a:3, ex:"« ma famille d'accueil a annulé »."},
   {k:"mc", q:"… veut plus d'autonomie à cause de l'endroit où il/elle habite ?", o:"same", a:0, ex:"« un village sans bus »."},
   {k:"mc", q:"… fait un projet lié à son futur métier ?", o:"same", a:2, ex:"Volunteering + « devenir infirmier »."},
   {k:"mc", q:"… a besoin de bons résultats pour recevoir une aide ?", o:"same", a:0, ex:"Parents pay half « si j'ai mon bac avec mention »."},
   {k:"mc", q:"… pourrait reporter son projet d'un an ?", o:"same", a:3, ex:"« je repousserai mon départ à l'année prochaine »."}]}]},
 listening:{id:"t-pr-l", title:"Un job d'été en Bretagne", sub:"Hören · dialogue père–fille", rate:1,
  lines:[
   {s:"A", t:"Alors Inès, tu as réfléchi à ce que tu vas faire cet été ?"},
   {s:"B", t:"Oui ! J'ai trouvé un job d'été dans un camping en Bretagne. Je commence le premier juillet."},
   {s:"A", t:"En Bretagne ? Mais c'est loin ! Et tu vas loger où ?"},
   {s:"B", t:"Le camping loge les employés, dans des bungalows. C'est gratuit, et en plus, on est nourris le midi."},
   {s:"A", t:"Ah, pas mal. Et ton permis ? Tu voulais le passer avant la rentrée, non ?"},
   {s:"B", t:"Justement, j'ai changé d'avis. Je le passerai en septembre, quand je serai revenue. Avec l'argent du camping, je pourrai payer les leçons moi-même."},
   {s:"A", t:"C'est raisonnable. Et tu pars combien de temps ?"},
   {s:"B", t:"Six semaines. Je rentre à la mi-août, juste à temps pour l'anniversaire de mamie."}],
  tasks:[{title:"Questions", instr:"Écoutez et répondez.", items:[
   {k:"mc", q:"Où Inès va-t-elle travailler ?", o:["dans un supermarché","dans un camping","dans un hôtel","dans un café"], a:1, ex:"« un job d'été dans un camping en Bretagne »."},
   {k:"tf", q:"Inès doit payer son logement.", a:false, j:"C'est gratuit, et en plus, on est nourris le midi."},
   {k:"mc", q:"Quand va-t-elle passer son permis ?", o:["avant juillet","en août","en septembre","l'année prochaine"], a:2, ex:"She changed her mind: « Je le passerai en septembre »."},
   {k:"sa", q:"Combien de temps part-elle ?", kw:["six","6"], m:"six semaines"},
   {k:"mc", q:"Pourquoi rentre-t-elle à la mi-août ?", o:["pour la rentrée","pour l'anniversaire de sa grand-mère","pour son permis","pour signer un contrat"], a:1, ex:"mamie = grand-mère."}]}]},
 sik:{id:"t-pr-s", title:"Mes projets pour l'été", sub:"Sprachverwendung · word formation", level:"B1–B2",
  paras:["Cet été, j'ai décidé de faire du (1) ______ (BÉNÉVOLE) dans une association. Ce sera une (2) ______ (EXPÉRIMENTER) très enrichissante.","Mais avant, je dois passer mon permis : la (3) ______ (CONDUIRE) en ville me fait un peu peur ! Ensuite, je partirai en voyage avec ma (4) ______ (VOISIN), Léa.","Nous avons tout organisé (5) ______ (SOIGNEUX). La (6) ______ (PRÉPARER) de ce voyage nous a pris des semaines. Nous espérons découvrir des paysages (7) ______ (OUBLIER) et trouver le (8) ______ (HEUREUX) dans les choses simples."],
  tasks:[{title:"Formation des mots", instr:"Écrivez la forme correcte du mot entre parenthèses.", items:[
   {k:"in", q:"(1) BÉNÉVOLE", a:["bénévolat"], ex:"faire du bénévolat (the activity)."},
   {k:"in", q:"(2) EXPÉRIMENTER", a:["expérience"], ex:"une expérience."},
   {k:"in", q:"(3) CONDUIRE", a:["conduite"], ex:"la conduite = driving."},
   {k:"in", q:"(4) VOISIN", a:["voisine"], ex:"ma → feminine: voisine."},
   {k:"in", q:"(5) SOIGNEUX", a:["soigneusement"], ex:"Adverb: soigneuse + ment."},
   {k:"in", q:"(6) PRÉPARER", a:["préparation"], ex:"-ation noun, feminine (la)."},
   {k:"in", q:"(7) OUBLIER", a:["inoubliables"], ex:"in- + oubli + able, plural (des paysages)."},
   {k:"in", q:"(8) HEUREUX", a:["bonheur"], ex:"Irregular noun: le bonheur."}]}]}
},

/* ====================================================== ANNÉE SABBATIQUE */
{id:"sabbat", n:"L'année sabbatique", can:"parler de l'expérience d'une année sabbatique", c:"#8a3fb8",
 gram:"Weighing pros and cons: Cela permet de + inf / Cela risque de + inf · Hypothesis: Si je faisais une année sabbatique, je partirais… · Past experience: passé composé for events, imparfait for background and feelings (Au début, j'avais le mal du pays).",
 vocab:[
  ["une année sabbatique","a gap year"],["une année de césure","a gap year (official term at French universities)"],["faire une pause dans ses études","to take a break from studying"],["un visa vacances-travail (PVT)","a working holiday visa"],
  ["être fille / garçon au pair","to be an au pair"],["le volontariat / le service civique","volunteering / French civic service"],["faire le tour du monde","to travel around the world"],["voyager sac au dos","to backpack"],
  ["sortir de sa zone de confort","to leave one's comfort zone"],["prendre du recul","to step back, gain perspective"],["gagner en maturité","to mature"],["gagner en autonomie","to become more independent"],
  ["se débrouiller seul(e)","to manage on one's own"],["perfectionner une langue","to perfect a language"],["enrichir son CV","to boost one's CV"],["un trou dans le CV","a gap in the CV"],
  ["perdre le rythme","to lose the habit (of studying)"],["prendre du retard","to fall behind"],["avoir le mal du pays","to be homesick"],["financer","to fund"],
  ["les moyens (financiers)","the (financial) means"],["rassurer ses parents","to reassure one's parents"],["une expérience de vie","a life experience"],["un tremplin","a springboard"]],
 phrases:["L'un des principaux avantages, c'est que…","Le revers de la médaille, c'est que…","Cela permet de + infinitif","Cela risque de + infinitif","D'un côté…, de l'autre…","Ce qui m'attire le plus, c'est…","J'ai peur de + infinitif / J'ai peur que + subjonctif","Si je faisais une année sabbatique, je partirais…","Avec le recul, je pense que…","Les recruteurs apprécient les candidats qui…"],
 reading:{id:"t-sa-r", title:"Un an pour respirer", sub:"Lesen · short answers + vrai/faux", level:"B2",
  paras:[
  "En Allemagne ou au Royaume-Uni, faire une pause entre le lycée et l'université est presque une tradition. En France, l'année de césure a longtemps été mal vue : beaucoup de parents y voyaient une année perdue. Les choses changent pourtant, et les universités permettent désormais aux étudiants de suspendre leurs études pendant un an tout en gardant leur place.",
  "Théo, 20 ans, a profité de ce dispositif après sa première année d'université. Il est parti dix mois en Australie grâce à un visa vacances-travail. « J'ai cueilli des fruits, travaillé dans un hôtel, traversé le pays en bus. Au début, j'avais le mal du pays et je ne comprenais rien à l'accent australien ! » raconte-t-il en riant.",
  "À son retour, Théo a changé de filière : il étudie aujourd'hui le tourisme durable. « Là-bas, j'ai pris du recul. J'ai compris que je m'étais inscrit en économie uniquement parce que mes amis le faisaient. »",
  "Tout le monde n'a cependant pas les moyens de partir. Le billet d'avion, l'assurance, les premières semaines sans salaire : il faut compter plusieurs milliers d'euros. Certains jeunes choisissent donc une césure plus proche de chez eux, en faisant un service civique ou un stage. D'autres craignent de perdre le rythme et de ne jamais reprendre leurs études.",
  "Pour les recruteurs, en tout cas, une année sabbatique bien utilisée n'est plus un trou dans le CV. « Ce qui compte, c'est ce que le candidat en a fait et ce qu'il en a appris », résume une responsable des ressources humaines."],
  tasks:[
   {title:"Réponses courtes", instr:"Répondez en 4 mots maximum.", items:[
    {k:"sa", q:"Comment beaucoup de parents français voyaient-ils l'année de césure ?", kw:["perdue"], m:"une année perdue"},
    {k:"sa", q:"Combien de temps Théo est-il resté en Australie ?", kw:["dix","10"], m:"dix mois"},
    {k:"sa", q:"Nommez une difficulté qu'il a eue au début.", kw:["mal du pays","accent"], m:"le mal du pays / l'accent"},
    {k:"sa", q:"Pourquoi avait-il choisi l'économie ?", kw:["amis"], m:"ses amis le faisaient"}]},
   {title:"Vrai ou faux ?", instr:"Cochez et justifiez.", items:[
    {k:"tf", q:"Partir un an à l'étranger coûte peu cher.", a:false, j:"il faut compter plusieurs milliers d'euros"},
    {k:"tf", q:"Pour les recruteurs, ce qu'on fait pendant l'année est important.", a:true, j:"Ce qui compte, c'est ce que le candidat en a fait et ce qu'il en a appris"}]}]},
 listening:{id:"t-sa-l", title:"Micro-trottoir : une année sabbatique ?", sub:"Hören · four opinions", rate:1,
  lines:[
   {s:"A", t:"Aujourd'hui, on demande aux jeunes : une année sabbatique, ça vous tente ? Mathis, tu as quel âge ?"},
   {s:"B", t:"Dix-neuf ans. Franchement, non. Je suis en médecine, les études sont déjà super longues. Si je fais une pause, je vais tout oublier."},
   {s:"A", t:"Et toi, Chloé ?"},
   {s:"B", t:"Moi, j'en ai fait une l'année dernière ! J'ai été fille au pair à Dublin. Mon anglais a fait un bond énorme, et surtout, j'ai appris à me débrouiller toute seule."},
   {s:"A", t:"Et vous, madame, vous êtes maman de deux ados. Qu'en pensez-vous ?"},
   {s:"B", t:"Au départ, j'étais contre. J'avais peur que ma fille ne reprenne jamais ses études. Mais elle avait un vrai projet, un volontariat dans une association au Sénégal, alors j'ai accepté. Aujourd'hui, je ne le regrette pas du tout."},
   {s:"A", t:"Dernière personne : Yanis ?"},
   {s:"B", t:"Ça me tente, mais je n'ai pas les moyens. Peut-être que je travaillerai six mois d'abord pour économiser, et après, on verra."}],
  tasks:[{title:"Questions", instr:"Écoutez et répondez.", items:[
   {k:"mc", q:"Mathis ne veut pas d'année sabbatique car…", o:["il a peur d'oublier ce qu'il a appris","il n'a pas d'argent","ses parents refusent","il n'aime pas voyager"], a:0, ex:"« Si je fais une pause, je vais tout oublier »."},
   {k:"mc", q:"Chloé a passé son année…", o:["au Sénégal","à Dublin comme fille au pair","en Australie","dans une association"], a:1, ex:"Senegal belongs to the mother's daughter: a distractor."},
   {k:"sa", q:"Qu'est-ce que Chloé a surtout appris, à part l'anglais ?", kw:["debrouiller","seule","autonom"], m:"à se débrouiller seule"},
   {k:"tf", q:"La mère était tout de suite d'accord.", a:false, j:"Au départ, j'étais contre."},
   {k:"mc", q:"Yanis…", o:["part tout de suite","veut d'abord travailler pour économiser","refuse l'idée","est en médecine"], a:1, ex:"« je travaillerai six mois d'abord pour économiser »."}]}]},
 sik:{id:"t-sa-s", title:"Pourquoi pas une année de césure ?", sub:"Sprachverwendung · open gaps", level:"B1–B2",
  paras:["Quand j'ai annoncé à mes parents (1) ______ je voulais faire une pause après le bac, ils ont paniqué. Pour (2) ______, une année sans études était une année perdue. Pourtant, je savais exactement ce (3) ______ je voulais faire : partir en Amérique latine (4) ______ apprendre l'espagnol.","J'ai travaillé (5) ______ six mois dans une boulangerie pour financer le voyage. Le pays (6) ______ j'ai passé le plus de temps, c'est le Pérou. Là-bas, je (7) ______ suis fait des amis incroyables.","Aujourd'hui, mes parents reconnaissent que cette expérience m'a fait grandir. (8) ______ c'était à refaire, je le referais sans hésiter !"],
  tasks:[{title:"Un mot par trou", instr:"Écrivez un seul mot.", items:[
   {k:"in", q:"(1)", a:["que"], ex:"annoncer que…"},
   {k:"in", q:"(2)", a:["eux"], ex:"Stressed pronoun after a preposition: pour eux."},
   {k:"in", q:"(3)", a:["que"], ex:"ce que = what (object)."},
   {k:"in", q:"(4)", a:["pour"], ex:"pour + infinitive = in order to."},
   {k:"in", q:"(5)", a:["pendant","durant"], ex:"A finished length of time → pendant."},
   {k:"in", q:"(6)", a:["où"], ex:"Place → où."},
   {k:"in", q:"(7)", a:["me"], ex:"se faire des amis → je me suis fait."},
   {k:"in", q:"(8)", a:["si"], ex:"Si c'était à refaire = if I had to do it again."}]}]}
},

/* ====================================================== SPORTS EXTRAORDINAIRES */
{id:"extreme", n:"Les sports extraordinaires", can:"parler des sports extraordinaires", c:"#e3242b",
 gram:"Describing risk and feelings: Je n'oserais jamais + inf (conditionnel) · Il faut avoir du cran pour + inf · Telling an experience: passé composé + imparfait (Quand la porte s'est ouverte, je tremblais).",
 vocab:[
  ["les sports extrêmes","extreme sports"],["les sensations fortes","thrills"],["une montée d'adrénaline","an adrenaline rush"],["prendre des risques","to take risks"],
  ["dépasser ses limites","to push one's limits"],["se surpasser","to outdo oneself"],["relever un défi","to take on a challenge"],["le parachutisme / un saut en parachute","skydiving / a parachute jump"],
  ["le saut à l'élastique","bungee jumping"],["le parapente","paragliding"],["l'escalade","climbing"],["l'alpinisme","mountaineering"],
  ["la plongée en apnée","freediving"],["le parkour","parkour"],["l'ultra-trail","ultra trail running"],["le chessboxing (échecs-boxe)","chessboxing"],
  ["l'équipement de sécurité","safety gear"],["un casque","a helmet"],["un moniteur / une monitrice","an instructor"],["en tandem","in tandem"],
  ["se blesser / une blessure","to get hurt / an injury"],["avoir le vertige","to be afraid of heights"],["avoir du cran","to have guts"],["à couper le souffle","breathtaking"]],
 phrases:["Ce qui me fascine dans ce sport, c'est…","Je n'oserais jamais + infinitif","Il faut avoir du cran pour + infinitif","J'ai eu la peur de ma vie.","C'était à couper le souffle.","Ça m'a procuré des sensations incroyables.","Les adeptes de ce sport affirment que…","Ce sport n'est pas sans danger.","…à condition de respecter les règles de sécurité.","Pour moi, ce n'est pas du courage, c'est de l'inconscience."],
 reading:{id:"t-ex-r", title:"Le chessboxing : penser sous les coups", sub:"Lesen · multiple choice + vrai/faux", level:"B2",
  paras:[
  "Imaginez un sport où l'on doit à la fois résoudre des problèmes d'échecs et éviter des coups de poing. Ce sport existe : c'est le chessboxing, ou « échecs-boxe ». Né d'une bande dessinée de l'auteur Enki Bilal, il a été transformé en véritable discipline au début des années 2000 par un artiste néerlandais.",
  "Le principe est simple, mais redoutable. Les deux adversaires alternent des rounds d'échecs et des rounds de boxe, une dizaine au total. On peut gagner par K.-O. sur le ring… ou par échec et mat sur l'échiquier.",
  "La difficulté principale ne vient pas seulement de la force physique. Après trois minutes de boxe, le cœur bat à toute vitesse, et il faut pourtant retrouver immédiatement sa concentration pour calculer plusieurs coups à l'avance. C'est là que tout se joue : celui qui garde la tête froide a souvent l'avantage.",
  "Longtemps considéré comme une curiosité, le chessboxing compte aujourd'hui des clubs dans plusieurs pays. Ses adeptes y voient la preuve que le corps et l'esprit ne s'opposent pas. Ses critiques, eux, estiment qu'il s'agit surtout d'un spectacle, et que recevoir des coups à la tête n'aide guère à bien jouer aux échecs."],
  tasks:[
   {title:"Choix multiple", instr:"Choisissez la bonne réponse.", items:[
    {k:"mc", q:"L'idée du chessboxing vient…", o:["d'un champion d'échecs","d'une bande dessinée","d'un film","d'une tradition russe"], a:1, ex:"« Né d'une bande dessinée »."},
    {k:"mc", q:"On peut gagner un match…", o:["seulement par K.-O.","seulement aux échecs","par K.-O. ou par échec et mat","uniquement aux points"], a:2, ex:"« par K.-O. … ou par échec et mat »."},
    {k:"mc", q:"Selon le texte, le plus difficile est de…", o:["frapper fort","se concentrer juste après la boxe","trouver un club","jouer vite"], a:1, ex:"« retrouver immédiatement sa concentration »."}]},
   {title:"Vrai ou faux ?", instr:"Cochez et justifiez.", items:[
    {k:"tf", q:"Le chessboxing n'existe que dans un seul pays.", a:false, j:"le chessboxing compte aujourd'hui des clubs dans plusieurs pays"},
    {k:"tf", q:"Tout le monde n'est pas convaincu par ce sport.", a:true, j:"Ses critiques, eux, estiment qu'il s'agit surtout d'un spectacle"},
    {k:"tf", q:"Selon les critiques, la boxe aide à mieux jouer aux échecs.", a:false, j:"recevoir des coups à la tête n'aide guère à bien jouer aux échecs"}]}]},
 listening:{id:"t-ex-l", title:"Mon premier saut en parachute", sub:"Hören · témoignage", rate:1,
  lines:[{s:"B", t:"Bon, alors, mon premier saut en parachute… C'était pour mes dix-huit ans, un cadeau de mon oncle. Moi qui ai le vertige, je n'étais pas franchement rassurée ! On a sauté en tandem, c'est-à-dire attachée à un moniteur, à quatre mille mètres d'altitude. Dans l'avion, je tremblais. Le moniteur m'a dit : respire, regarde l'horizon, et surtout, garde la tête froide. Et puis la porte s'est ouverte… Les cinquante premières secondes, c'est la chute libre. Bizarrement, je n'avais plus peur du tout, c'était une sensation de liberté incroyable. Ensuite, le parachute s'est ouvert, et là, tout est devenu silencieux. On voyait les Alpes, le lac… c'était à couper le souffle. Est-ce que je recommencerais ? Oui, mais la prochaine fois, je veux faire la formation pour sauter seule."}],
  tasks:[{title:"Questions", instr:"Écoutez et répondez.", items:[
   {k:"mc", q:"Le saut était un cadeau de…", o:["ses parents","son oncle","son moniteur","ses amis"], a:1, ex:"« un cadeau de mon oncle »."},
   {k:"tf", q:"Elle n'avait aucune peur avant de sauter.", a:false, j:"Dans l'avion, je tremblais."},
   {k:"sa", q:"À quelle altitude ont-ils sauté ?", kw:["4000","4 000","quatre mille"], m:"4 000 mètres"},
   {k:"mc", q:"Pendant la chute libre, elle a ressenti…", o:["de la panique","une grande liberté","du froid","le vertige"], a:1, ex:"« je n'avais plus peur du tout, c'était une sensation de liberté »."},
   {k:"mc", q:"La prochaine fois, elle veut…", o:["sauter en tandem","ne plus jamais sauter","sauter seule après une formation","sauter au-dessus de la mer"], a:2, ex:"« faire la formation pour sauter seule »."}]}]},
 sik:{id:"t-ex-s", title:"Le parkour : la ville comme terrain de jeu", sub:"Sprachverwendung · multiple-choice gaps", level:"B2",
  paras:["Né dans la banlieue parisienne (1) ______ des années 1980, le parkour consiste à se déplacer d'un point à un autre le plus efficacement possible, (2) ______ sautant par-dessus les obstacles. Les « traceurs », comme on (3) ______ appelle, escaladent des murs et sautent d'un toit à l'autre.","Ce sport impressionnant n'est pas (4) ______ danger : une mauvaise réception peut entraîner des blessures graves. (5) ______ ses pratiquants insistent sur l'importance de l'entraînement : il faut répéter chaque mouvement des centaines de fois (6) ______ de tenter un saut difficile.","Pour eux, le parkour est (7) ______ une philosophie qu'un sport : il s'agit de dépasser ses peurs et de (8) ______ adapter à son environnement."],
  tasks:[{title:"Complétez", instr:"Choisissez le mot qui convient.", items:[
   {k:"mc", q:"(1)", o:["à la fin","au fin","en fin","à fin"], a:0, ex:"à la fin des années 1980."},
   {k:"mc", q:"(2)", o:["par","en","pour","avec"], a:1, ex:"Gérondif: en sautant."},
   {k:"mc", q:"(3)", o:["leur","les","y","en"], a:1, ex:"appeler quelqu'un (direct object) → les."},
   {k:"mc", q:"(4)", o:["pour","par","sans","avec"], a:2, ex:"n'est pas sans danger = is not without danger."},
   {k:"mc", q:"(5)", o:["Car","C'est pourquoi","Puisque","Bien que"], a:1, ex:"Consequence of the danger → c'est pourquoi."},
   {k:"mc", q:"(6)", o:["pendant","depuis","avant","après"], a:2, ex:"Practise BEFORE trying a hard jump."},
   {k:"mc", q:"(7)", o:["plus","autant","aussi","tant"], a:0, ex:"plus … que = more … than."},
   {k:"mc", q:"(8)", o:["se","s'","les","leur"], a:1, ex:"s'adapter: se → s' before a vowel."}]}]}
},

/* ====================================================== BLOCAGE */
{id:"blocage", n:"Le blocage des lycées en France", can:"informer sur le blocage en France", c:"#5a6383",
 gram:"Informing neutrally: use selon / d'après for each side, the passive (des lycées ont été bloqués), and the present for facts. Telling what happened: passé composé + depuis (Depuis le 21 septembre, le mouvement s'est étendu…).",
 facts:[
  "The movement began on 21 September 2026 with the blocage of the lycée Saint-Exupéry in Créteil, then spread across Île-de-France and to Marseille, Lyon, Toulouse and other cities.",
  "By early October, more than 400 lycées had been blocked. University students joined the movement.",
  "Main demands: more teachers (many classes went untaught), fewer overcrowded classes, better buildings and study conditions. Many also criticise Parcoursup, the higher-education application platform.",
  "There were clashes with the police in several cities. The government spoke of violence. Student unions point out that most blocus take place peacefully.",
  "The education ministry announced a consultation platform and met teachers, parents and student unions. Some student groups found this insufficient.",
  "Blocus restarted after the Toussaint holidays, on 2, 3 and 5 November. The Union syndicale lycéenne counted about 500 lycées blocked on 3 November.",
  "The law: lycéens have no right to strike, because they are not workers. They have an obligation d'assiduité (attendance), so missing class for a blocus is an unexcused absence. They do have freedom of expression and the right to demonstrate peacefully. Blocking a school's entrance can lead to disciplinary sanctions."],
 links:[
  ["CIDJ: Blocus des lycées, les lycéens poursuivent la mobilisation (1 Oct 2026)","https://www.cidj.com/s-engager/les-lyceens-poursuivent-la-mobilisation"],
  ["CIDJ: Les lycéens reprennent les blocus (3 Nov 2026)","https://www.cidj.com/s-engager/s-engager-pour-une-cause/les-lyceens-reprennent-les-blocus-malgre-les-inquietudes-face-a-l-avenir"],
  ["CIDJ: Manifestation, quels sont les droits des lycéens ?","https://www.cidj.com/s-engager/droit-de-manifester-ce-que-peuvent-faire-les-lyceens"],
  ["L'Étudiant: les syndicats partagés face aux réponses du ministère","https://www.letudiant.fr/lycee/mobilisation-lyceenne-les-syndicats-partages-face-aux-reponses-du-ministere.html"],
  ["Le Club des juristes: Blocage d'un lycée, que dit la loi ?","https://www.leclubdesjuristes.com/droit/blocage-dun-lycee-que-dit-la-loi-17847/"]],
 vocab:[
  ["un blocus / un blocage","a school blockade"],["bloquer un lycée","to block a school"],["un(e) lycéen(ne)","a high-school student"],["se mobiliser / la mobilisation","to mobilise / mobilisation"],
  ["un mouvement lycéen","a student movement"],["prendre de l'ampleur","to grow, spread"],["manifester / une manif(estation)","to demonstrate / a demo"],["faire grève","to strike"],
  ["le droit de grève","the right to strike"],["les revendications","the demands"],["revendiquer / réclamer","to demand"],["dénoncer","to denounce, criticise"],
  ["une pancarte","a placard, sign"],["des poubelles empilées","stacked bins"],["une assemblée générale (AG)","a general meeting"],["le proviseur","the head teacher (lycée)"],
  ["les forces de l'ordre","the police"],["un affrontement","a clash"],["une interpellation","an arrest"],["le manque de professeurs","the lack of teachers"],
  ["des classes surchargées","overcrowded classes"],["des cours non assurés","classes that don't take place"],["des bâtiments vétustes","run-down buildings"],["l'obligation d'assiduité","the duty to attend"],
  ["une absence injustifiée","an unexcused absence"],["une sanction disciplinaire","a disciplinary sanction"],["une concertation","a consultation"],["apaiser la situation","to calm the situation"]],
 phrases:["Depuis le 21 septembre 2026, des lycéens français bloquent leurs établissements.","Le mouvement a commencé à Créteil avant de s'étendre à toute la France.","Les lycéens réclament / dénoncent…","Selon le ministère, … ; d'après les syndicats lycéens, …","Le gouvernement a réagi en proposant…","Il faut distinguer la manifestation, qui est un droit, et le blocage, qui peut être sanctionné.","Contrairement aux salariés, les lycéens n'ont pas le droit de grève.","Ce qui frappe, c'est l'ampleur du mouvement.","En Autriche, en revanche, ce type d'action est beaucoup plus rare.","Reste à savoir si ce mouvement fera bouger les choses."],
 reading:{id:"t-bl-r", title:"Blocus : les lycéens haussent le ton", sub:"Lesen · multiple choice, short answers, vrai/faux", level:"B2",
  paras:[
  "Le 21 septembre 2026, des élèves du lycée Saint-Exupéry de Créteil, près de Paris, empilent des poubelles devant l'entrée de leur établissement. Personne n'imagine alors que ce geste va lancer l'un des plus grands mouvements lycéens de ces dernières années. En quelques jours, des lycées de toute l'Île-de-France suivent l'exemple, puis Marseille, Lyon, Toulouse et bien d'autres villes.",
  "Que réclament ces jeunes ? D'abord, des professeurs : dans de nombreux établissements, des cours ne sont pas assurés faute d'enseignants. Ensuite, des conditions d'études dignes. Certains élèves décrivent des classes surchargées, des chaises cassées ou des fuites d'eau au plafond. Beaucoup critiquent aussi Parcoursup, la plateforme d'admission dans l'enseignement supérieur.",
  "Le mouvement n'a pas été sans tensions. Dans plusieurs villes, des affrontements ont opposé des jeunes aux forces de l'ordre, et le gouvernement a dénoncé des violences. Les organisations lycéennes, elles, rappellent que la grande majorité des blocus se déroulent dans le calme.",
  "Sur le plan juridique, la situation est complexe. Contrairement aux salariés, les lycéens n'ont pas le droit de grève : ils sont soumis à une obligation d'assiduité, et une absence pour participer à un blocus n'est pas justifiée. En revanche, ils disposent de la liberté d'expression et du droit de manifester pacifiquement.",
  "Face à la mobilisation, le ministère de l'Éducation nationale a proposé une plateforme de concertation pour écouter les lycéens. Une réponse jugée insuffisante par une partie d'entre eux : après les vacances de la Toussaint, les blocus ont repris début novembre."],
  tasks:[
   {title:"Choix multiple", instr:"Choisissez la bonne réponse.", items:[
    {k:"mc", q:"Le mouvement a commencé…", o:["à Marseille","dans un lycée de Créteil","dans une université","partout en France le même jour"], a:1, ex:"« lycée Saint-Exupéry de Créteil »."},
    {k:"mc", q:"La première revendication est…", o:["la fin du bac","plus de professeurs","moins de devoirs","plus de vacances"], a:1, ex:"« D'abord, des professeurs »."},
    {k:"mc", q:"Selon les organisations lycéennes, la plupart des blocus…", o:["sont violents","se passent calmement","sont arrêtés par la police","ont lieu le soir"], a:1, ex:"« la grande majorité des blocus se déroulent dans le calme »."}]},
   {title:"Réponses courtes", instr:"4 mots maximum.", items:[
    {k:"sa", q:"Quelle plateforme beaucoup de lycéens critiquent-ils ?", kw:["parcoursup"], m:"Parcoursup"},
    {k:"sa", q:"Quelle obligation les lycéens doivent-ils respecter ?", kw:["assiduite"], m:"une obligation d'assiduité"}]},
   {title:"Vrai ou faux ?", instr:"Cochez et justifiez.", items:[
    {k:"tf", q:"Les lycéens ont le droit de grève comme les salariés.", a:false, j:"Contrairement aux salariés, les lycéens n'ont pas le droit de grève"},
    {k:"tf", q:"Tous les lycéens ont été satisfaits de la réponse du ministère.", a:false, j:"Une réponse jugée insuffisante par une partie d'entre eux"}]}]},
 listening:{id:"t-bl-l", title:"Flash info : les lycées bloqués", sub:"Hören · radio news + two students", rate:1,
  lines:[
   {s:"A", t:"Il est huit heures, voici les informations. Ce matin encore, des dizaines de lycées sont bloqués en France. À Toulouse, au moins sept établissements sont fermés. Devant les grilles, des poubelles empilées et des pancartes : « Des profs, pas des promesses ». Les lycéens dénoncent le manque d'enseignants et des classes trop chargées. Nous avons interrogé deux élèves."},
   {s:"B", t:"Moi, je suis en terminale, et dans ma classe, on n'a pas eu de prof de philo pendant six semaines. Le bac, c'est dans quelques mois ! Le blocus, c'est le seul moyen qu'on a pour être entendus."},
   {s:"A", t:"Mais tous les élèves ne sont pas d'accord."},
   {s:"B", t:"Franchement, je comprends leurs revendications, mais moi, j'ai besoin d'aller en cours. Je préfère manifester le mercredi après-midi, quand on n'a pas cours. Bloquer, ça pénalise d'abord les élèves."},
   {s:"A", t:"Le ministre de l'Éducation nationale doit recevoir les syndicats lycéens jeudi."}],
  tasks:[{title:"Questions", instr:"Écoutez et répondez.", items:[
   {k:"mc", q:"Dans quelle ville au moins sept lycées sont-ils fermés ?", o:["Paris","Lyon","Toulouse","Créteil"], a:2, ex:"« À Toulouse, au moins sept établissements »."},
   {k:"sa", q:"Que voit-on devant les grilles ? (une chose)", kw:["poubelle","pancarte"], m:"des poubelles / des pancartes"},
   {k:"mc", q:"Le premier élève n'a pas eu de cours de…", o:["maths","philosophie","français","histoire"], a:1, ex:"philo = philosophie."},
   {k:"tf", q:"Le deuxième élève est contre les revendications.", a:false, j:"je comprends leurs revendications"},
   {k:"mc", q:"Le deuxième élève préfère…", o:["bloquer le lycée","manifester quand il n'a pas cours","ne rien faire","écrire au ministre"], a:1, ex:"« manifester le mercredi après-midi, quand on n'a pas cours »."},
   {k:"mc", q:"Jeudi, le ministre va…", o:["fermer les lycées","recevoir les syndicats lycéens","aller à Toulouse","annuler le bac"], a:1, ex:"Last line of the news."}]}]},
 sik:{id:"t-bl-s", title:"Le blocus, mode d'emploi", sub:"Sprachverwendung · connectors & relatives", level:"B2",
  paras:["Un blocus commence souvent très tôt le matin, (1) ______ les cours ne commencent. Les élèves installent des poubelles devant l'entrée (2) ______ empêcher l'accès au bâtiment. (3) ______ cette action soit interdite, elle reste fréquente en France.","Les lycéens organisent souvent une assemblée générale, (4) ______ ils votent la suite du mouvement. Les professeurs, (5) ______, sont parfois partagés : certains soutiennent les revendications, (6) ______ d'autres regrettent les heures de cours perdues.","(7) ______ le blocus terminé, les élèves doivent rattraper le retard. (8) ______ certains préfèrent d'autres formes de mobilisation, comme les manifestations ou les pétitions."],
  tasks:[{title:"Complétez", instr:"Choisissez le mot qui convient.", items:[
   {k:"mc", q:"(1)", o:["dès que","avant que","pendant que","après que"], a:1, ex:"avant que (+ ne + subjonctif)."},
   {k:"mc", q:"(2)", o:["afin d'","pour que","à cause d'","grâce à"], a:0, ex:"afin de + infinitif."},
   {k:"mc", q:"(3)", o:["Malgré","Bien que","Puisque","Même"], a:1, ex:"bien que + subjonctif (soit)."},
   {k:"mc", q:"(4)", o:["dont","que","au cours de laquelle","qui"], a:2, ex:"during which → au cours de laquelle (une assemblée = f.)."},
   {k:"mc", q:"(5)", o:["en effet","quant à eux","donc","ainsi"], a:1, ex:"quant à eux = as for them."},
   {k:"mc", q:"(6)", o:["pour que","parce que","tandis que","afin que"], a:2, ex:"Contrast between two groups → tandis que."},
   {k:"mc", q:"(7)", o:["Depuis","Une fois","Pendant","Lors"], a:1, ex:"Une fois + participe = once … is over."},
   {k:"mc", q:"(8)", o:["C'est pourquoi","Pourtant","Car","Alors que"], a:0, ex:"Consequence → c'est pourquoi."}]}]}
},

/* ====================================================== LE SPORT (Textproduktion) */
{id:"sport", n:"Le sport · Textproduktion", can:"alle Textsorten zum Thema « le sport »", c:"#f2a900",
 gram:"For your writing task: every text type can come up. Practise at least the e-mail (formal and informal), the article and the lettre de lecteur. Recycle vocabulary from sports extraordinaires, and from avenir/projets if a prompt asks about your plans.",
 vocab:[
  ["faire du sport / pratiquer un sport","to do sport"],["rester en forme","to stay fit"],["la santé physique et mentale","physical and mental health"],["évacuer le stress","to release stress"],
  ["la sédentarité","a sedentary lifestyle"],["l'esprit d'équipe","team spirit"],["le fair-play","fair play"],["un(e) entraîneur(-euse)","a coach"],
  ["s'entraîner","to train"],["un(e) sportif(-ve) de haut niveau","an elite athlete"],["une compétition","a competition"],["remporter un match","to win a match"],
  ["un match nul","a draw"],["battre un record","to break a record"],["les Jeux olympiques (les JO)","the Olympic Games"],["le dopage","doping"],
  ["un salaire astronomique","a huge salary"],["le sponsoring","sponsorship"],["les supporters","fans"],["l'EPS (éducation physique et sportive)","PE at school"],
  ["une section sport-études","a sports school programme"],["le handisport","disability sport"],["l'égalité femmes-hommes","gender equality"],["se dépasser","to surpass oneself"]],
 phrases:["Le sport occupe une place de plus en plus importante dans notre société.","Pratiquer une activité physique permet de + infinitif","Le sport est un excellent moyen de + infinitif","Il est indéniable que le sport favorise…","Cependant, le sport de haut niveau a aussi ses dérives : …","Les salaires des footballeurs posent question.","Il faudrait que les écoles proposent plus de… (subjonctif)","Personnellement, le sport m'aide à garder la tête froide.","Pour conclure, le sport n'est bénéfique qu'à condition de…"],
 prompts:[
  {id:"sp1", type:"E-mail informel · sport", words:"≈ 150", min:30, t:"Ton ami français Léo t'invite à faire un stage de kitesurf avec lui en Bretagne cet été.",
   pts:["Réagis à sa proposition.","Parle de ta relation au sport et aux sports extrêmes.","Propose une alternative ou pose des questions pratiques."]},
  {id:"sp2", type:"E-mail formel · sport", words:"≈ 200", min:40, t:"Un club de vacances en France cherche des animateurs sportifs pour l'été.",
   pts:["Présente-toi et explique ta motivation.","Décris ton expérience sportive.","Pose des questions sur le poste (horaires, logement, salaire)."]},
  {id:"sp3", type:"Article · sport", words:"≈ 250", min:45, t:"Le journal de ton lycée publie un dossier : « Faut-il plus de sport à l'école ? »",
   pts:["Décris la place du sport dans ton école.","Analyse les avantages et les limites de plus d'heures de sport.","Fais des propositions concrètes."]},
  {id:"sp4", type:"Blog · sport", words:"≈ 150", min:30, t:"Tu as testé un sport extraordinaire pour la première fois (saut en parachute, escalade, parkour…).",
   pts:["Raconte ton expérience.","Décris tes émotions avant, pendant et après.","Conseille (ou déconseille) ce sport à tes lecteurs."]},
  {id:"sp5", type:"Lettre de lecteur · sport", words:"≈ 250", min:45, t:"Tu as lu l'article « Les sportifs professionnels gagnent beaucoup trop d'argent ».",
   pts:["Réagis à l'affirmation de l'article.","Compare avec d'autres métiers.","Propose comment l'argent du sport pourrait être mieux utilisé."]},
  {id:"sp6", type:"Commentaire · sport", words:"≈ 250", min:45, t:"« Les sports extrêmes : courage ou inconscience ? »",
   pts:["Explique pourquoi ces sports attirent les jeunes.","Présente les risques.","Donne ton opinion argumentée."]}]
},

/* ====================================================== GARDER LA TÊTE FROIDE */
{id:"calme", n:"Garder la tête froide", can:"garder une tête froide", c:"#0c1430",
 gram:"Giving advice: Respire ! (impératif) · Il vaut mieux + inf · Il ne faut surtout pas + inf · Pour rester calme, il suffit de + inf.",
 vocab:[
  ["garder la tête froide","to keep a cool head"],["garder son calme","to stay calm"],["garder son sang-froid","to keep one's composure"],["perdre son sang-froid","to lose one's cool"],
  ["perdre ses moyens","to fall apart, choke"],["avoir le trac","to have stage fright"],["être sous pression","to be under pressure"],["paniquer","to panic"],
  ["se ressaisir","to pull oneself together"],["respirer un bon coup","to take a deep breath"],["relativiser","to put things into perspective"],["prendre sur soi","to grin and bear it"],
  ["ne pas se laisser abattre","not to let oneself be beaten"],["rester zen","to stay zen"],["faire le vide","to clear one's mind"],["avoir confiance en soi","to be self-confident"],
  ["péter les plombs (fam.)","to lose it"],["être à bout de nerfs","to be at the end of one's tether"],["Pas de panique !","Don't panic!"],["Ce n'est pas la fin du monde.","It's not the end of the world."]],
 phrases:["Dans ces moments-là, j'essaie de + infinitif","Ce qui m'aide à rester calme, c'est…","Il ne faut surtout pas paniquer.","Il vaut mieux faire une pause que…","Respire un bon coup et lis la question deux fois.","Ce n'est qu'un devoir, pas la fin du monde !"],
 exam:["Read every question before you hear each recording.","Stuck on a gap? Mark it, move on, come back later.","Never leave anything empty.","In the writing task, cross off the three content points one by one.","Last 10 minutes: agreement, accents, verb endings."]
}
];
