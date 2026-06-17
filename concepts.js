/*
 * concepts.js — 주차별 개념 정리 참고 자료.
 * app.js에서 week.id로 조회해 접이식 카드로 렌더링.
 */

window.QUIZ_CONCEPTS = {
  w1: [
    { title: "être 현재형", body: "je suis · tu es · il/elle est\nnous sommes · vous êtes · ils/elles sont" },
    { title: "avoir 현재형", body: "j'ai · tu as · il/elle a\nnous avons · vous avez · ils/elles ont" },
    { title: "관사", body: "정관사: le(남) / la(여) / l'(모음) / les(복)\n부정관사: un(남) / une(여) / des(복)" },
    { title: "-er 동사 어미", body: "-e / -es / -e / -ons / -ez / -ent\n예) parler → je parle, tu parles, il parle\nnous parlons, vous parlez, ils parlent" }
  ],
  w2: [
    { title: "aller / faire", body: "aller: vais/vas/va/allons/allez/vont\nfaire: fais/fais/fait/faisons/faites/font" },
    { title: "venir / prendre", body: "venir: viens/viens/vient/venons/venez/viennent\nprendre: prends/prends/prend/prenons/prenez/prennent" },
    { title: "vouloir · pouvoir · devoir", body: "vouloir: veux/veux/veut/voulons/voulez/veulent\npouvoir: peux/peux/peut/pouvons/pouvez/peuvent\ndevoir: dois/dois/doit/devons/devez/doivent" },
    { title: "부정 표현", body: "ne...pas  (안 함)\nne...plus  (더 이상 안)\nne...jamais  (결코 안)\nne...rien  (아무것도 안)\nne...personne  (아무도 안)" },
    { title: "의문사", body: "Où = 어디   Quand = 언제\nComment = 어떻게   Pourquoi = 왜\nCombien = 얼마나/몇   Qui = 누가\nQuest-ce que / Est-ce que(yes/no 의문)" }
  ],
  w3: [
    { title: "대명동사 어순", body: "je me lève · tu te lèves · il se lève\nnous nous levons · vous vous levez\nils se lèvent\n부정: Je ne me lève pas tôt." },
    { title: "형용사 성수 일치", body: "기본: +e (grand→grande)\n-eux→-euse (heureux→heureuse)\n-er→-ère (léger→légère)\n-f→-ve (actif→active)\nblanc→blanche · doux→douce" },
    { title: "BANGS 형용사 (명사 앞)", body: "B: beau(belle) · bon(bonne)\nA: autre\nN: nouveau(nouvelle)\nG: grand · gros\nS: seul · small(petit) · sale\n+ vieux(vieille) · jeune · long" },
    { title: "숫자 61–100", body: "70 = soixante-dix\n71 = soixante et onze\n80 = quatre-vingts\n81 = quatre-vingt-un\n90 = quatre-vingt-dix\n100 = cent" },
    { title: "시간 표현", body: "X heures et quart = X시 15분\nX heures et demie = X시 30분\nX heures moins le quart = X시 45분\nmidi = 정오 · minuit = 자정" }
  ],
  w4: [
    { title: "근접미래", body: "aller 현재형 + 동사원형\nje vais manger\nnous allons partir\n부정: Je ne vais pas sortir.\n(ne + aller + pas + 원형)" },
    { title: "부분관사 (partitif)", body: "du  (de+le, 남성)\nde la  (여성)\nde l'  (모음·무음h 앞)\ndes  (복수)\n⚠ 부정문 뒤: pas de / pas d'" },
    { title: "être en train de", body: "지금 ~하는 중\nJe suis en train de manger.\nIl est en train de travailler.\n= 현재 진행 강조 표현" },
    { title: "-ir 규칙 동사 어미", body: "je -is · tu -is · il -it\nnous -issons · vous -issez · ils -issent\n예) finir → je finis, nous finissons" }
  ],
  w5: [
    { title: "복합과거(avoir) 구조", body: "avoir 현재형 + 과거분사\nj'ai mangé · tu as fini · il a pris\nnous avons vu · vous avez fait · ils ont bu\n⚠ devoir/aller/venir/partir → être 조동사!" },
    { title: "규칙 과거분사", body: "-er 동사 → -é  (parler → parlé)\n-ir 동사 → -i  (finir → fini)\n-re 동사 → -u  (vendre → vendu)" },
    { title: "주요 불규칙 과거분사", body: "faire → fait   prendre → pris\nvoir → vu      boire → bu\nécrire → écrit  mettre → mis\nêtre → été     avoir → eu\nvouloir → voulu  pouvoir → pu\nsavoir → su    recevoir → reçu\nperdre → perdu  tenir → tenu" },
    { title: "복합과거 시간 표현", body: "hier / hier soir / ce matin\nil y a + 시간 (~전)\nla semaine dernière / l'année dernière\ndéjà(이미) ↔ pas encore(아직 안)" }
  ],
  w6: [
    { title: "être 조동사 동사 목록", body: "이동 쌍:\naller ↔ venir\npartir ↔ arriver\nsortir ↔ rentrer\nmonter ↔ descendre\n\n기타: rester · tomber · passer · retourner\ntomber · naître · mourir · devenir\n\n+ 모든 대명동사 (se lever, se coucher...)" },
    { title: "과거분사 성수 일치", body: "남성 단수: parti\n여성 단수: partie  (+e)\n남성 복수: partis  (+s)\n여성 복수: parties  (+es)\n혼성 복수 → 남성 복수 형태" },
    { title: "descendre / monter 주의", body: "자동사(목적어 없음) → être\nIl est descendu. (내려갔다)\nIl est monté. (올라갔다)\n\n타동사(목적어 있음) → avoir\nIl a descendu les valises. (짐을 내렸다)" }
  ],
  w7: [
    { title: "국가·도시 전치사", body: "여성 국가: en  (en France, en Corée)\n남성 국가: au  (au Japon, au Canada)\n복수 국가: aux  (aux États-Unis)\n도시: à  (à Paris, à Séoul)\n출신: de/du/d'  (Je viens de Corée/du Japon)" },
    { title: "관사 축약", body: "à + le = au\nà + les = aux\nde + le = du\nde + les = des\n(à la · à l' · de la · de l' 은 축약 없음)" },
    { title: "빈도부사 위치", body: "단순시제: 동사 바로 뒤\nJe mange souvent au restaurant.\n\n복합과거: 조동사와 과거분사 사이\nJ'ai souvent mangé dehors.\n\ntoujours(항상) · souvent(자주)\nparfois(때때로) · rarement(드물게) · jamais(절대안)" },
    { title: "장소 전치사", body: "dans(안에) · sur(위에) · sous(아래에)\ndevant(앞에) · derrière(뒤에)\nà côté de(옆에) · entre(사이에)\nprès de(가까이) · loin de(멀리)\nchez + 사람 (~의 집·가게에)" }
  ],
  w8: [
    { title: "A2 핵심 체크리스트", body: "□ 현재시제 (규칙·불규칙 동사)\n□ 복합과거 avoir vs être\n□ 근접미래 aller + 원형\n□ 부정 ne...pas / jamais / plus / rien\n□ 전치사 en/au/à/dans/chez\n□ 부분관사 du/de la/de l'/des\n□ 형용사 성수 일치" },
    { title: "자주 틀리는 포인트", body: "aller · partir · venir → être 조동사\n부정 뒤: du/de la → de (pas de pain)\n여성 주어 → 과거분사 +e (elle est allée)\n모음 앞 축약: l'hôtel · j'ai · s'appelle\n도치 의문: Parlez-vous... ?\n시간: il y a 2 ans = 2년 전" }
  ],
  w9: [
    { title: "반과거 어미", body: "je -ais · tu -ais · il/elle -ait\nnous -ions · vous -iez · ils/elles -aient\n\n어간: nous 현재형 어간 그대로\nparlons → je parlais\nfinissons → je finissais\n⚠ être만 예외: j'étais (어간 ét-)" },
    { title: "être · avoir 반과거", body: "être: j'étais/tu étais/il était\nnous étions/vous étiez/ils étaient\n\navoir: j'avais/tu avais/il avait\nnous avions/vous aviez/ils avaient" },
    { title: "반과거 vs 복합과거", body: "반과거 (imparfait) ─ 상태·배경\n· 과거의 상태·감정·묘사\n· 반복·습관 (toujours/souvent/d'habitude)\n· 진행 중이던 동작\n\n복합과거 (passé composé) ─ 사건\n· 완료된 단일 사건\n· 시작·끝이 명확\n· 배경을 끊는 사건 (soudain/tout à coup)" }
  ],
  w10: [
    { title: "단순미래 어미", body: "je -rai · tu -ras · il/elle -ra\nnous -rons · vous -rez · ils/elles -ront\n\n규칙: -er/-ir 원형 + 어미\n-re 동사: e 빼고 어미 추가\nvendre → je vendrai" },
    { title: "주요 불규칙 미래 어간", body: "être → ser-  (je serai)\navoir → aur-  (j'aurai)\naller → ir-   (j'irai)\nfaire → fer-  (je ferai)\nvenir → viendr-  (je viendrai)\nvoir → verr-  (je verrai)\nvouloir → voudr-  (je voudrai)\npouvoir → pourr-  (je pourrai)\nsavoir → saur-  (je saurai)" },
    { title: "조건법 현재", body: "= 단순미래 어간 + 반과거 어미\nje -rais · tu -rais · il -rait\nnous -rions · vous -riez · ils -raient\n\n정중한 요청: Je voudrais un café.\n비현실 가정: Si j'avais de l'argent,\nje voyagerais." }
  ],
  w11: [
    { title: "관계대명사", body: "qui = 주어\n  L'homme qui parle est mon prof.\nque = 직접목적어\n  Le film que j'ai vu était super.\noù = 장소·시간\n  la ville où j'habite\ndont = de+관계\n  le livre dont j'ai besoin (avoir besoin de)" },
    { title: "직접목적격 대명사", body: "me(나를) · te(너를)\nle(그/그것을) · la(그녀/그것을)\nnous(우리를) · vous(여러분을) · les(그들을)\n\n위치: 동사 바로 앞\nJe le vois. / Je ne la vois pas.\n\n복합과거 앞치기 → 과거분사 일치!\nLes filles que j'ai vues." },
    { title: "간접목적격 대명사", body: "me(나에게) · te(너에게)\nlui(그/그녀에게) · nous · vous\nleur(그들에게)\n\nJe lui parle.(그에게 말한다)\nJe leur écris.(그들에게 쓴다)\n위치: 동사 앞" },
    { title: "y 와 en", body: "y = à/dans + 장소·사물\nJe vais à Paris → J'y vais.\n\nen = de + 명사 (부분·수량)\nJe veux du café → J'en veux.\nJ'ai trois chats → J'en ai trois." }
  ],
  w12: [
    { title: "비교급", body: "우등: plus + adj/adv + que\n  Il est plus grand que moi.\n열등: moins + adj/adv + que\n동등: aussi + adj/adv + que\n  (동사·명사 비교: autant que)\n\n예외: bon → meilleur(e)\n       bien → mieux" },
    { title: "최상급", body: "le/la/les + plus + adj + de\n  C'est le plus beau film de l'année.\n  la plus grande ville du pays\n\nexceptions:\nbon → le meilleur / la meilleure\nbien → le mieux\nmauvais → le pire / le plus mauvais" },
    { title: "접속법 현재 주요 표현", body: "il faut que + 접속법\nvouloir que / préférer que\nêtre content(e) que / avoir peur que\nbien que (비록~이지만) + 접속법\navant que / pour que\n\nêtre 접속법: sois/sois/soit/soyons/soyez/soient\navoir 접속법: aie/aies/ait/ayons/ayez/aient\n\n규칙 -er 접속법: que je parle/tu parles/il parle\nnous parlions/vous parliez/ils parlent" }
  ]
};
