/*
 * data.js — 문제 은행. 주당 15문제 × 8주 = 120문제.
 */

window.QUIZ_DATA = {
  phaseTitle: "1단계 · A1 → A2 (1~2개월)",
  weeks: [
    /* ===== 1주차 ===== */
    {
      id: "w1",
      title: "1주차",
      focus: "현재시제(규칙) · être/avoir · 관사·성수 · 자기소개",
      questions: [
        { id:"w1q1", type:"mc", category:"grammar", prompt:"Je ___ coréenne. (être)", options:["suis","es","est","sont"], accepted:"suis", explain:"être: je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont." },
        { id:"w1q2", type:"fill", category:"grammar", prompt:"Tu ___ un chat ? (avoir)", accepted:"as", explain:"avoir: j'ai, tu as, il a, nous avons, vous avez, ils ont." },
        { id:"w1q3", type:"mc", category:"grammar", prompt:"___ table (여성 명사 정관사)", options:["le","la","l'","les"], accepted:"la", explain:"table은 여성 명사. 자음 시작 여성 단수 → la." },
        { id:"w1q4", type:"fill", category:"grammar", prompt:"Nous ___ français. (parler 현재형)", accepted:"parlons", explain:"-er 규칙 동사 nous 어미는 -ons. parler → parlons." },
        { id:"w1q5", type:"mc", category:"grammar", prompt:"Vous ___ professeur ? (être)", options:["es","êtes","est","sommes"], accepted:"êtes", explain:"être의 vous 형태는 êtes." },
        { id:"w1q6", type:"fill", category:"vocab", prompt:"'감사합니다'는 프랑스어로?", accepted:"merci", explain:"Merci = 감사합니다. Merci beaucoup = 대단히 감사합니다." },
        { id:"w1q7", type:"mc", category:"vocab", prompt:"낮 인사 '안녕하세요'에 해당하는 것은?", options:["Bonjour","Bonne nuit","Au revoir","Merci"], accepted:"Bonjour", explain:"Bonjour = 낮 인사. Bonsoir(저녁), Bonne nuit(잘 자)." },
        { id:"w1q8", type:"mc", category:"grammar", prompt:"'집' maison의 알맞은 정관사는?", options:["le maison","la maison","l' maison","les maison"], accepted:"la maison", explain:"maison은 여성 명사 → la maison." },
        { id:"w1q9", type:"fill", category:"grammar", prompt:"Il ___ médecin. (être)", accepted:"est", explain:"être 3인칭 단수: il/elle est." },
        { id:"w1q10", type:"mc", category:"grammar", prompt:"부정관사: ___ livre (남성 단수)", options:["un","une","des","le"], accepted:"un", explain:"남성 단수 부정관사는 un. une은 여성, des는 복수." },
        { id:"w1q11", type:"fill", category:"grammar", prompt:"Ils ___ faim. (avoir)", accepted:"ont", explain:"avoir 3인칭 복수: ils ont." },
        { id:"w1q12", type:"mc", category:"grammar", prompt:"___ enfants (복수 정관사)", options:["le","la","l'","les"], accepted:"les", explain:"복수 명사 앞 정관사는 항상 les." },
        { id:"w1q13", type:"fill", category:"vocab", prompt:"'이름이 뭐예요?' → Je m'___ Léa. (s'appeler)", accepted:"appelle", explain:"Je m'appelle = 내 이름은 ~입니다. appeler의 1인칭 형태." },
        { id:"w1q14", type:"mc", category:"grammar", prompt:"___ ami (모음으로 시작하는 남성 명사)", options:["le","la","l'","les"], accepted:"l'", explain:"모음/무음 h 시작 명사 앞에서 le/la 모두 l'로 축약." },
        { id:"w1q15", type:"fill", category:"grammar", prompt:"Vous ___ combien de frères ? (avoir)", accepted:"avez", explain:"avoir vous 형태: vous avez." }
      ]
    },
    /* ===== 2주차 ===== */
    {
      id: "w2",
      title: "2주차",
      focus: "현재시제(불규칙) · 의문 · 부정 · 가족 어휘",
      questions: [
        { id:"w2q1", type:"fill", category:"grammar", prompt:"Je ___ au travail. (aller)", accepted:"vais", explain:"aller(불규칙): je vais, tu vas, il va, nous allons, vous allez, ils vont." },
        { id:"w2q2", type:"fill", category:"grammar", prompt:"Elle ___ du sport. (faire)", accepted:"fait", explain:"faire: je fais, tu fais, il fait, nous faisons, vous faites, ils font." },
        { id:"w2q3", type:"mc", category:"grammar", prompt:"Je ne mange ___ de viande. (기본 부정)", options:["pas","rien","jamais","plus"], accepted:"pas", explain:"기본 부정은 ne...pas." },
        { id:"w2q4", type:"fill", category:"grammar", prompt:"도치 의문문: ___-vous anglais ? (parler)", accepted:"parlez", explain:"도치 의문문: 동사-주어 순서. Parlez-vous anglais?" },
        { id:"w2q5", type:"fill", category:"grammar", prompt:"Nous ___ le bus. (prendre)", accepted:"prenons", explain:"prendre: je prends, nous prenons, ils prennent." },
        { id:"w2q6", type:"fill", category:"grammar", prompt:"Ils ___ de Corée. (venir)", accepted:"viennent", explain:"venir: je viens, nous venons, ils viennent." },
        { id:"w2q7", type:"mc", category:"vocab", prompt:"'어머니'를 뜻하는 것은?", options:["le père","la mère","le frère","la sœur"], accepted:"la mère", explain:"la mère = 어머니. le père(아버지), le frère(형제), la sœur(자매)." },
        { id:"w2q8", type:"fill", category:"vocab", prompt:"'아니요'를 뜻하는 프랑스어는?", accepted:"non", explain:"Non = 아니요. Oui = 네." },
        { id:"w2q9", type:"fill", category:"grammar", prompt:"Tu ___ venir ce soir ? (pouvoir)", accepted:"peux", explain:"pouvoir: je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent." },
        { id:"w2q10", type:"mc", category:"grammar", prompt:"부정문: Il ne travaille ___. (더 이상 안 함)", options:["pas","jamais","plus","rien"], accepted:"plus", explain:"ne...plus = 더 이상 ~않다. ne...jamais = 결코 ~않다." },
        { id:"w2q11", type:"fill", category:"grammar", prompt:"Est-ce que tu ___ le français ? (parler)", accepted:"parles", explain:"-er 동사 tu 어미는 -es. parler → tu parles." },
        { id:"w2q12", type:"mc", category:"vocab", prompt:"'남편'을 뜻하는 것은?", options:["la femme","le mari","le fils","la fille"], accepted:"le mari", explain:"le mari = 남편. la femme = 아내/여성, le fils = 아들, la fille = 딸." },
        { id:"w2q13", type:"fill", category:"grammar", prompt:"Vous ___ manger ? (vouloir)", accepted:"voulez", explain:"vouloir: je veux, tu veux, nous voulons, vous voulez, ils veulent." },
        { id:"w2q14", type:"mc", category:"grammar", prompt:"의문문 만들기: ___ est-ce qu'elle habite ?", options:["Où","Quand","Comment","Pourquoi"], accepted:"Où", explain:"Où = 어디. Quand = 언제, Comment = 어떻게, Pourquoi = 왜." },
        { id:"w2q15", type:"fill", category:"grammar", prompt:"Nous ___ partir maintenant. (devoir)", accepted:"devons", explain:"devoir: je dois, tu dois, nous devons, vous devez, ils doivent." }
      ]
    },
    /* ===== 3주차 ===== */
    {
      id: "w3",
      title: "3주차",
      focus: "대명동사 · 형용사 일치/위치 · 숫자·시간",
      questions: [
        { id:"w3q1", type:"fill", category:"grammar", prompt:"Je ___ lève à 7 heures. (se lever 재귀대명사)", accepted:"me", explain:"대명동사 se lever: je me lève, tu te lèves, il se lève..." },
        { id:"w3q2", type:"mc", category:"grammar", prompt:"une fille ___ (heureux 여성형)", options:["heureux","heureuse","heureuxe","heureus"], accepted:"heureuse", explain:"-eux 형용사의 여성형은 -euse. heureux → heureuse." },
        { id:"w3q3", type:"fill", category:"grammar", prompt:"une ___ voiture (grand 여성형, 명사 앞)", accepted:"grande", explain:"grand → 여성형 grande. 짧은 형용사는 명사 앞." },
        { id:"w3q4", type:"mc", category:"grammar", prompt:"'quatre-vingts'는 숫자로?", options:["70","80","90","60"], accepted:"80", explain:"quatre-vingts = 4×20 = 80. quatre-vingt-dix = 90." },
        { id:"w3q5", type:"fill", category:"grammar", prompt:"7시 15분: Il est sept heures et ___.", accepted:"quart", explain:"et quart = 15분. et demie = 30분, moins le quart = 45분(15분 전)." },
        { id:"w3q6", type:"fill", category:"grammar", prompt:"Nous nous ___ tard. (se coucher 동사형)", accepted:"couchons", explain:"se coucher nous: nous nous couchons." },
        { id:"w3q7", type:"mc", category:"vocab", prompt:"직업 '여학생'에 알맞은 것은?", options:["un étudiant","une étudiante","un élève","une professeure"], accepted:"une étudiante", explain:"여학생 = une étudiante. 남학생 = un étudiant." },
        { id:"w3q8", type:"mc", category:"grammar", prompt:"des livres ___ (bleu 복수 일치)", options:["bleu","bleus","bleues","bleu's"], accepted:"bleus", explain:"livre는 남성. 남성 복수 형용사는 +s. des livres bleus." },
        { id:"w3q9", type:"fill", category:"grammar", prompt:"Tu ___ comment ? (s'appeler 현재형)", accepted:"t'appelles", explain:"s'appeler: je m'appelle, tu t'appelles, il s'appelle." },
        { id:"w3q10", type:"mc", category:"grammar", prompt:"'soixante-quinze'는 숫자로?", options:["65","70","75","85"], accepted:"75", explain:"soixante = 60, quinze = 15. 60+15 = 75." },
        { id:"w3q11", type:"fill", category:"grammar", prompt:"une chemise ___ (blanc 여성형)", accepted:"blanche", explain:"blanc → 여성형 blanche. c → che 패턴." },
        { id:"w3q12", type:"mc", category:"grammar", prompt:"형용사 위치: une ___ femme (beau 여성형, 명사 앞)", options:["beau","bel","belle","beaux"], accepted:"belle", explain:"beau의 여성형은 belle. 명사 앞에 위치(BANGS)." },
        { id:"w3q13", type:"fill", category:"vocab", prompt:"'몇 시예요?': Quelle ___ est-il ?", accepted:"heure", explain:"Quelle heure est-il ? = 몇 시입니까? heure = 시간." },
        { id:"w3q14", type:"mc", category:"grammar", prompt:"Il est ___ heures moins le quart. (3시 45분)", options:["deux","trois","quatre","cinq"], accepted:"quatre", explain:"3시 45분 = 4시 15분 전 = Il est quatre heures moins le quart." },
        { id:"w3q15", type:"fill", category:"grammar", prompt:"Ils ___ dans un appartement. (habiter 현재형)", accepted:"habitent", explain:"-er 동사 ils 어미는 -ent. habiter → ils habitent." }
      ]
    },
    /* ===== 4주차 ===== */
    {
      id: "w4",
      title: "4주차",
      focus: "복습 · 근접미래(aller+원형) · 음식 어휘",
      questions: [
        { id:"w4q1", type:"fill", category:"grammar", prompt:"근접미래: Je vais ___. ('먹다' manger 원형)", accepted:"manger", explain:"근접미래 = aller(현재) + 동사원형. je vais manger." },
        { id:"w4q2", type:"mc", category:"grammar", prompt:"Demain, nous ___ partir. (근접미래)", options:["allons","avons","sommes","vont"], accepted:"allons", explain:"nous allons partir = 우리는 떠날 것이다." },
        { id:"w4q3", type:"fill", category:"grammar", prompt:"Tu vas ___ quoi ? (faire 원형)", accepted:"faire", explain:"aller 뒤에는 동사원형. faire는 그대로." },
        { id:"w4q4", type:"fill", category:"grammar", prompt:"복습: Vous ___ le travail. (finir)", accepted:"finissez", explain:"-ir 규칙 동사 vous 어미는 -issez. finir → finissez." },
        { id:"w4q5", type:"mc", category:"grammar", prompt:"___ eau (모음 시작 여성 명사 관사)", options:["le","la","l'","les"], accepted:"l'", explain:"모음 시작 명사 앞에서 le/la → l'. l'eau." },
        { id:"w4q6", type:"mc", category:"vocab", prompt:"'빵'에 해당하는 것은?", options:["le pain","le vin","le lait","le riz"], accepted:"le pain", explain:"le pain = 빵. le vin(와인), le lait(우유), le riz(쌀)." },
        { id:"w4q7", type:"mc", category:"grammar", prompt:"근접미래 부정: Je ne vais ___ sortir.", options:["pas","rien","personne","que"], accepted:"pas", explain:"근접미래 부정: ne + aller + pas + 원형. Je ne vais pas sortir." },
        { id:"w4q8", type:"mc", category:"reading", prompt:"« Bonjour, je m'appelle Léa. J'ai 25 ans et je suis étudiante. » — Léa의 직업은?", options:["교사","학생","요리사","의사"], accepted:"학생", explain:"étudiante = 여학생. je m'appelle = 이름, j'ai 25 ans = 25살." },
        { id:"w4q9", type:"fill", category:"vocab", prompt:"'물'을 뜻하는 프랑스어는?", accepted:"eau", explain:"l'eau = 물. 여성 명사, 모음 시작이라 l' 사용." },
        { id:"w4q10", type:"mc", category:"vocab", prompt:"'커피'를 뜻하는 것은?", options:["le café","le thé","le jus","le lait"], accepted:"le café", explain:"le café = 커피. le thé(차), le jus(주스), le lait(우유)." },
        { id:"w4q11", type:"fill", category:"grammar", prompt:"Elle va ___ un livre. (lire 원형)", accepted:"lire", explain:"근접미래 aller + 동사원형. lire = 읽다(원형)." },
        { id:"w4q12", type:"fill", category:"grammar", prompt:"복습: Ils ___ beaucoup. (travailler)", accepted:"travaillent", explain:"-er 동사 ils 어미 -ent. travailler → travaillent." },
        { id:"w4q13", type:"mc", category:"vocab", prompt:"'치즈'는?", options:["le fromage","le beurre","la crème","le sucre"], accepted:"le fromage", explain:"le fromage = 치즈. le beurre(버터), la crème(크림)." },
        { id:"w4q14", type:"fill", category:"grammar", prompt:"Nous allons ___ en France. (voyager 원형)", accepted:"voyager", explain:"근접미래 aller + 원형. voyager = 여행하다." },
        { id:"w4q15", type:"mc", category:"grammar", prompt:"복습: elle ___ deux sœurs. (avoir)", options:["ai","as","a","avons"], accepted:"a", explain:"avoir 3인칭 단수: il/elle a." }
      ]
    },
    /* ===== 5주차 ===== */
    {
      id: "w5",
      title: "5주차",
      focus: "복합과거 1 · 조동사 avoir · 과거분사",
      questions: [
        { id:"w5q1", type:"fill", category:"grammar", prompt:"J'___ mangé. (avoir 현재형)", accepted:"ai", explain:"복합과거 = avoir/être(현재) + 과거분사. j'ai mangé." },
        { id:"w5q2", type:"fill", category:"grammar", prompt:"parler의 과거분사는?", accepted:"parlé", explain:"-er 동사 과거분사: -é. parler → parlé. 악센트 주의." },
        { id:"w5q3", type:"mc", category:"grammar", prompt:"Tu as ___ ? (finir 과거분사)", options:["fini","finit","finis","finié"], accepted:"fini", explain:"-ir 규칙 동사 과거분사: -i. finir → fini." },
        { id:"w5q4", type:"fill", category:"grammar", prompt:"Nous avons ___. (prendre 과거분사)", accepted:"pris", explain:"prendre 불규칙 과거분사: pris. comprendre → compris." },
        { id:"w5q5", type:"fill", category:"grammar", prompt:"être의 과거분사는?", accepted:"été", explain:"être → été. avoir → eu. 둘 다 불규칙 암기." },
        { id:"w5q6", type:"fill", category:"grammar", prompt:"Elle a ___ un gâteau. (faire 과거분사)", accepted:"fait", explain:"faire → fait. 'Elle a fait un gâteau' = 케이크를 만들었다." },
        { id:"w5q7", type:"mc", category:"vocab", prompt:"'일하다'에 해당하는 동사는?", options:["travailler","voyager","manger","dormir"], accepted:"travailler", explain:"travailler = 일하다. voyager(여행), dormir(자다)." },
        { id:"w5q8", type:"mc", category:"reading", prompt:"« Hier, j'ai travaillé et j'ai mangé au restaurant. » — 언제 일어난 일?", options:["내일","오늘","어제","지금"], accepted:"어제", explain:"Hier = 어제. 복합과거로 과거 사건 서술." },
        { id:"w5q9", type:"fill", category:"grammar", prompt:"voir의 과거분사는?", accepted:"vu", explain:"voir → vu. j'ai vu = 나는 봤다." },
        { id:"w5q10", type:"fill", category:"grammar", prompt:"Vous avez ___ la lettre ? (écrire 과거분사)", accepted:"écrit", explain:"écrire → écrit. lire → lu 도 함께 암기." },
        { id:"w5q11", type:"mc", category:"grammar", prompt:"avoir를 조동사로 쓰는 복합과거: 올바른 것은?", options:["j'ai allé","j'ai venu","j'ai mangé","j'ai parti"], accepted:"j'ai mangé", explain:"manger는 avoir 조동사. aller/venir/partir는 être 사용." },
        { id:"w5q12", type:"fill", category:"grammar", prompt:"Il a ___ son café. (boire 과거분사)", accepted:"bu", explain:"boire → bu. 'Il a bu son café' = 커피를 마셨다." },
        { id:"w5q13", type:"fill", category:"grammar", prompt:"Nous avons ___ le film. (regarder)", accepted:"regardé", explain:"-er 동사 과거분사: -é. regarder → regardé." },
        { id:"w5q14", type:"mc", category:"grammar", prompt:"과거분사: mettre → ?", options:["metté","mittis","mis","metti"], accepted:"mis", explain:"mettre → mis. permettre → permis." },
        { id:"w5q15", type:"fill", category:"grammar", prompt:"Tu as ___ tes devoirs ? (faire)", accepted:"fait", explain:"faire → fait. 'Tu as fait tes devoirs?' = 숙제 했어?" }
      ]
    },
    /* ===== 6주차 ===== */
    {
      id: "w6",
      title: "6주차",
      focus: "복합과거 2 · 조동사 être · 과거분사 일치",
      questions: [
        { id:"w6q1", type:"fill", category:"grammar", prompt:"Je suis ___. (aller, 화자 여성 단수)", accepted:"allée", explain:"être 조동사: 과거분사가 주어와 성수 일치. 여성 단수 → +e: allée." },
        { id:"w6q2", type:"mc", category:"grammar", prompt:"Elle est ___. (partir 일치)", options:["parti","partie","partis","parties"], accepted:"partie", explain:"elle(여성 단수) → partie. parti + e." },
        { id:"w6q3", type:"fill", category:"grammar", prompt:"Nous sommes ___. (arriver, 남성 복수)", accepted:"arrivés", explain:"남성(혼성) 복수 → +s: arrivés. 여성 복수면 arrivées." },
        { id:"w6q4", type:"mc", category:"grammar", prompt:"복합과거에서 être를 쓰는 동사는?", options:["manger","aller","parler","finir"], accepted:"aller", explain:"이동/상태변화 동사(aller, venir, partir, arriver, naître...)는 être 사용." },
        { id:"w6q5", type:"fill", category:"grammar", prompt:"Ils sont ___. (venir 남성 복수)", accepted:"venus", explain:"venir 과거분사 venu, 남성 복수 → venus." },
        { id:"w6q6", type:"fill", category:"grammar", prompt:"대명동사 복합과거: Je me suis ___. (se lever, 화자 여성)", accepted:"levée", explain:"대명동사는 être 조동사 + 일치. 여성 단수 → levée." },
        { id:"w6q7", type:"mc", category:"vocab", prompt:"'잠자다'에 해당하는 동사는?", options:["dormir","courir","lire","écrire"], accepted:"dormir", explain:"dormir = 자다. courir(달리다), lire(읽다), écrire(쓰다)." },
        { id:"w6q8", type:"mc", category:"reading", prompt:"« Marie est née à Séoul. Elle est partie au Canada en 2026. » — Marie의 출생지는?", options:["캐나다","서울","파리","도쿄"], accepted:"서울", explain:"est née = 태어났다(naître, être 조동사). à Séoul = 서울에서." },
        { id:"w6q9", type:"fill", category:"grammar", prompt:"Elles sont ___. (rentrer, 여성 복수)", accepted:"rentrées", explain:"여성 복수 → +es: rentrées. rentrer는 être 조동사 동사." },
        { id:"w6q10", type:"mc", category:"grammar", prompt:"Tu es ___. (naître, 화자 남성)", options:["né","née","nés","nées"], accepted:"né", explain:"남성 단수 → 과거분사 그대로: né. 여성이면 née." },
        { id:"w6q11", type:"fill", category:"grammar", prompt:"Il est ___. (mourir 과거분사)", accepted:"mort", explain:"mourir → mort. être 조동사. 'Il est mort' = 그는 죽었다." },
        { id:"w6q12", type:"mc", category:"grammar", prompt:"être 조동사를 쓰는 동사가 아닌 것은?", options:["rester","tomber","avoir","sortir"], accepted:"avoir", explain:"avoir는 avoir 조동사 사용. rester, tomber, sortir는 être 조동사." },
        { id:"w6q13", type:"fill", category:"grammar", prompt:"Nous sommes ___ à Paris. (rester, 여성 복수)", accepted:"restées", explain:"rester, être 조동사. 여성 복수 → +ées: restées." },
        { id:"w6q14", type:"fill", category:"grammar", prompt:"대명동사: Elle s'est ___. (se marier)", accepted:"mariée", explain:"se marier → être 조동사 + 일치. 여성 단수: mariée." },
        { id:"w6q15", type:"mc", category:"grammar", prompt:"복합과거 être 동사 일치: Ils sont ___. (partir)", options:["parti","partie","partis","parties"], accepted:"partis", explain:"ils(남성 복수) → +s: partis. elles면 parties." }
      ]
    },
    /* ===== 7주차 ===== */
    {
      id: "w7",
      title: "7주차",
      focus: "빈도·일과 · 기초 전치사 · 집·동네 어휘",
      questions: [
        { id:"w7q1", type:"fill", category:"grammar", prompt:"Je vais ___ France. (여성 국가 전치사)", accepted:"en", explain:"여성/모음 시작 국가 앞: en. en France, en Corée, en Italie." },
        { id:"w7q2", type:"fill", category:"grammar", prompt:"Il habite ___ Canada. (남성 국가 전치사+관사)", accepted:"au", explain:"남성 국가: au(= à + le). au Canada, au Japon, au Mexique." },
        { id:"w7q3", type:"mc", category:"grammar", prompt:"축약: à + le = ?", options:["au","aux","du","des"], accepted:"au", explain:"à + le = au. à + les = aux." },
        { id:"w7q4", type:"mc", category:"grammar", prompt:"축약: de + les = ?", options:["du","des","aux","au"], accepted:"des", explain:"de + les = des. de + le = du." },
        { id:"w7q5", type:"mc", category:"grammar", prompt:"빈도부사 위치: 단순시제에서 동사 ___.", options:["앞에","뒤에","문장 끝에만","주어 앞에만"], accepted:"뒤에", explain:"souvent, toujours 등은 활용된 동사 바로 뒤. 'Je mange souvent...'." },
        { id:"w7q6", type:"fill", category:"grammar", prompt:"Je viens ___ Corée. (여성 국가 출신 전치사)", accepted:"de", explain:"venir de + 여성 국가는 de. 'Je viens de Corée'." },
        { id:"w7q7", type:"mc", category:"vocab", prompt:"'부엌'에 해당하는 것은?", options:["la cuisine","la chambre","le salon","la salle de bain"], accepted:"la cuisine", explain:"la cuisine = 부엌. la chambre(침실), le salon(거실), la salle de bain(욕실)." },
        { id:"w7q8", type:"mc", category:"reading", prompt:"« Le matin, je prends souvent le métro pour aller au travail. » — 출근 수단은?", options:["버스","지하철","자전거","도보"], accepted:"지하철", explain:"le métro = 지하철. souvent = 자주, pour aller au travail = 출근하기 위해." },
        { id:"w7q9", type:"fill", category:"grammar", prompt:"Il habite ___ Tokyo. (도시 전치사)", accepted:"à", explain:"도시 앞에는 항상 à. à Tokyo, à Paris, à Séoul." },
        { id:"w7q10", type:"mc", category:"grammar", prompt:"de + le = ?", options:["de le","du","des","de l'"], accepted:"du", explain:"de + le = du. 'le café du matin' = 아침 커피." },
        { id:"w7q11", type:"fill", category:"vocab", prompt:"'은행'을 뜻하는 프랑스어는?", accepted:"banque", explain:"la banque = 은행. la poste(우체국), la pharmacie(약국)." },
        { id:"w7q12", type:"mc", category:"vocab", prompt:"'슈퍼마켓'에 해당하는 것은?", options:["le supermarché","la boulangerie","la librairie","le marché"], accepted:"le supermarché", explain:"le supermarché = 슈퍼마켓. la boulangerie(빵집), la librairie(서점)." },
        { id:"w7q13", type:"fill", category:"grammar", prompt:"빈도부사: Je ___ mange au restaurant. (항상)", accepted:"toujours", explain:"toujours = 항상. souvent(자주), parfois(때때로), jamais(절대로)." },
        { id:"w7q14", type:"mc", category:"grammar", prompt:"'~의 앞에'를 뜻하는 전치사는?", options:["devant","derrière","à côté de","entre"], accepted:"devant", explain:"devant = 앞에. derrière(뒤에), à côté de(옆에), entre(사이에)." },
        { id:"w7q15", type:"fill", category:"grammar", prompt:"Elle vient ___ Japon. (남성 국가 출신)", accepted:"du", explain:"venir de + 남성 국가: du(= de + le). 'Elle vient du Japon'." }
      ]
    },
    /* ===== 8주차 ===== */
    {
      id: "w8",
      title: "8주차",
      focus: "종합 복습 · A2 점검",
      questions: [
        { id:"w8q1", type:"fill", category:"grammar", prompt:"현재: Nous ___ à Edmonton. (habiter)", accepted:"habitons", explain:"-er 규칙, nous → habitons." },
        { id:"w8q2", type:"fill", category:"grammar", prompt:"복합과거: Hier, elle ___ allée au marché. (être)", accepted:"est", explain:"aller는 être 조동사. elle est allée(여성 일치)." },
        { id:"w8q3", type:"mc", category:"grammar", prompt:"근접미래: Ce soir, je ___ regarder un film.", options:["vais","suis","ai","vont"], accepted:"vais", explain:"근접미래 je vais + 원형." },
        { id:"w8q4", type:"fill", category:"grammar", prompt:"전치사: Je travaille ___ un restaurant. (장소 내부)", accepted:"dans", explain:"건물 내부 '안에서': dans. 'dans un restaurant'." },
        { id:"w8q5", type:"mc", category:"grammar", prompt:"부정: Elle ne mange ___ de poisson. (전혀 안 먹음)", options:["jamais","pas","rien","plus"], accepted:"jamais", explain:"ne...jamais = 결코/전혀 ~않다." },
        { id:"w8q6", type:"fill", category:"vocab", prompt:"'내일'을 뜻하는 프랑스어는?", accepted:"demain", explain:"demain = 내일. hier(어제), aujourd'hui(오늘)." },
        { id:"w8q7", type:"mc", category:"vocab", prompt:"직업 '웨이터'(남성)에 해당하는 것은?", options:["le serveur","le vendeur","le chef","le client"], accepted:"le serveur", explain:"le serveur / la serveuse = 웨이터/웨이트리스." },
        { id:"w8q8", type:"mc", category:"reading", prompt:"« Je m'appelle Emily. Je suis serveuse dans un restaurant japonais. Le week-end, je dessine. » — 주말에 하는 일은?", options:["요리","그림 그리기","운동","공부"], accepted:"그림 그리기", explain:"je dessine = 그림을 그린다(dessiner). le week-end = 주말에." },
        { id:"w8q9", type:"fill", category:"grammar", prompt:"복합과거 복습: Vous ___ déjà vu ce film ? (avoir)", accepted:"avez", explain:"avoir vous 형태: vous avez. 'Vous avez déjà vu...' = 이 영화 본 적 있어요?" },
        { id:"w8q10", type:"mc", category:"grammar", prompt:"형용사 일치: une femme ___ (grand)", options:["grand","grands","grande","grandes"], accepted:"grande", explain:"여성 단수: +e. grand → grande." },
        { id:"w8q11", type:"fill", category:"grammar", prompt:"근접미래: Ils ___ étudier ce soir.", accepted:"vont", explain:"aller 3인칭 복수: ils vont. 'ils vont étudier' = 공부할 것이다." },
        { id:"w8q12", type:"mc", category:"grammar", prompt:"전치사: Je suis ___ train de manger.", options:["au","en","dans","à"], accepted:"en", explain:"être en train de + 원형 = 지금 ~하는 중. en train de." },
        { id:"w8q13", type:"fill", category:"grammar", prompt:"부정: Je n'ai ___ d'argent. (아무것도 없음)", accepted:"pas", explain:"ne...pas = 기본 부정. 'Je n'ai pas d'argent' = 돈이 없다. 부정관사 → de." },
        { id:"w8q14", type:"mc", category:"reading", prompt:"« Paul a 30 ans. Il est né à Lyon et il travaille comme ingénieur à Paris. » — Paul의 직업은?", options:["교사","엔지니어","의사","요리사"], accepted:"엔지니어", explain:"ingénieur = 엔지니어. comme = ~로서, travailler = 일하다." },
        { id:"w8q15", type:"fill", category:"grammar", prompt:"시간: Il est ___ et demie. (9시 30분, 숫자 프랑스어로)", accepted:"neuf heures", explain:"9시 30분 = Il est neuf heures et demie. neuf = 9." }
      ]
    }
  ]
};
