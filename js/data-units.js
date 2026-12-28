/* Sound English · محتوى الصوتيات: الأساسيات، الأصوات المركبة، الحركات الطويلة، الإملاء، عائلات الكلمات */
(function () {
  var C = window.CURRICULUM;

  function add(unitId, unitTitle, unitSub, icon, order, list) {
    var ids = [];
    list.forEach(function (ls) {
      ls.id = ls.id || (unitId + '-' + ids.length);
      C.lessons[ls.id] = ls;
      ids.push(ls.id);
    });
    C.units.push({ id: unitId, title: unitTitle, sub: unitSub, icon: icon, order: order, lessons: ids });
  }

  function ex(a, b, c) { return { en: a, ar: b, mean: c }; }

  /* ============ 1) أساسيات النطق ============ */
  add('basics', 'أساسيات النطق', 'قبل ما نبدأ: إيه الصوت؟ وإيه الفرق بين الحرف والحركة', 'bulb', 1, [
    {
      id: 'b1', title: 'الحرف والصوت', sub: 'اسم الحرف مش هو صوته', level: 'مبتدئ', minutes: 4,
      blocks: [
        { ar: 'كل حرف إنجليزي له حاجتين: اسم، وصوت. الاسم بنقوله وإحنا بنعدّ الحروف، والصوت هو اللي بنسمعه في الكلمة.' },
        { ar: 'خد حرف B: اسمه «بي»، لكن صوته في الكلمة «ب» بس. لما تقول ball مش بتنطق «بي»، بتنطق «ب».' },
        { en: 'ball', say: 'ball', label: 'اسمع الكلمة' },
        { ar: 'عشان كده قسم الصوتيات (Phonics) بيعلّمك الأصوات، مش أسماء الحروف. لما تعرف الصوت، تقدر تقرا أي كلمة جديدة لوحدك.' }
      ],
      examples: [ex('B', 'بي', 'اسمه «بي» · صوته «ب»'), ex('S', 'إس', 'اسمه «إس» · صوته «س»'), ex('M', 'إم', 'اسمه «إم» · صوته «م»')],
      quiz: [{ q: 'حرف T اسمه «تي». إيه صوته في الكلمة؟', opts: ['ت', 'تي', 'ك'], a: 0, say: 'top' }]
    },
    {
      id: 'b2', title: 'الحروف الكبيرة والصغيرة', sub: 'Capital / small letters', level: 'مبتدئ', minutes: 3,
      blocks: [
        { ar: 'كل حرف له شكلين: كبير (Capital) وصغير (small). الكبير بيبدأ الجملة والأسماء، والصغير باقي الكلمة.' },
        { ar: 'كلمة cat كلها صغيرة. لكن Cairo أول حرف كبير C والباقي صغير.' },
        { ar: 'في القراءة هتشوف الشكلين مع بعض، فخد بالك إن A و a نفس الحرف بالظبط.' }
      ],
      examples: [ex('A a', 'إيه', 'نفس الحرف بشكلين'), ex('B b', 'بي', 'نفس الحرف بشكلين'), ex('Cairo', 'كايرو', 'أول حرف كبير')],
      quiz: [{ q: 'إيه الشكل الصغير لحرف D؟', opts: ['d', 'b', 'p'], a: 0 }]
    },
    {
      id: 'b3', title: 'الحروف المتحركة والساكنة', sub: 'Vowels / Consonants', level: 'مبتدئ', minutes: 4,
      blocks: [
        { ar: 'الحروف المتحركة خمسة: a, e, i, o, u. وأحيانًا حرف y بيشتغل زيهم.' },
        { ar: 'الباقي كله حروف ساكنة. الحرف المتحرك هو روح الكلمة، وكل مقطع في الكلمة لازم يكون فيه حركة.' },
        { ar: 'مثال: كلمة cat فيها حركة واحدة (a) فبالتالي مقطع واحد. كلمة pencil فيها حركتين (e و i) فمقطعين.' }
      ],
      examples: [ex('a e i o u', 'إيه إي آي أو يو', 'الحروف المتحركة'), ex('b c d f', 'بي سي دي إف', 'حروف ساكنة'), ex('cat', 'كات', 'حركة واحدة')],
      quiz: [{ q: 'أنهي حرف من دول حرف متحرك (vowel)؟', opts: ['e', 'b', 't'], a: 0 }]
    }
  ]);

  /* ============ 3) الأصوات المركبة ============ */
  add('digraphs', 'الأصوات المركبة', 'حرفين مع بعض بيعملوا صوت واحد جديد', 'link', 3, [
    {
      id: 'd1', title: 'sh = ش', sub: 'حرفين، صوت واحد', level: 'مبتدئ', minutes: 3,
      blocks: [
        { ar: 'لما s و h يجوا ورا بعض، مابننطقش «س» و«هـ»، بننطق صوت واحد: «ش».' },
        { en: 'ship', say: 'ship', label: 'اسمع ship' },
        { ar: 'زي ship = شيب (سفينة)، shop = شوب (محل)، fish = فيش (سمكة).' }
      ],
      examples: [ex('ship', 'شيب', 'سفينة'), ex('shop', 'شوب', 'محل'), ex('fish', 'فيش', 'سمكة')],
      quiz: [{ q: 'أنهي كلمة فيها صوت «ش»؟', opts: ['ship', 'sun', 'top'], a: 0, say: 'ship' }]
    },
    {
      id: 'd2', title: 'ch = تش', sub: 'chair, cheese, lunch', level: 'مبتدئ', minutes: 3,
      blocks: [
        { ar: 'حرفين c و h مع بعض بيعملوا صوت «تش».' },
        { en: 'chair', say: 'chair', label: 'اسمع chair' },
        { ar: 'زي chair = تشير (كرسي)، cheese = تشيز (جبنة)، lunch = لانتش (غدا).' }
      ],
      examples: [ex('chair', 'تشير', 'كرسي'), ex('cheese', 'تشيز', 'جبنة'), ex('lunch', 'لانتش', 'غدا')],
      quiz: [{ q: 'كلمة cheese فيها صوت إيه في الأول؟', opts: ['تش', 'ك', 'ش'], a: 0, say: 'cheese' }]
    },
    {
      id: 'd3', title: 'th = ث و ذ', sub: 'صوتين مختلفين بنفس الحرفين', level: 'متوسط', minutes: 5,
      blocks: [
        { ar: 'الحرفين th ليهم صوتين. الصوت الأول «ث» زي think، وده صوت خفيف من غير صوت في الزور.' },
        { en: 'think', say: 'think', label: 'اسمع think' },
        { ar: 'الصوت التاني «ذ» زي this، وده فيه صوت من الزور. جرّب تحط إيدك على رقبتك وهتلاقيها بتتهز.' },
        { en: 'this', say: 'this', label: 'اسمع this' },
        { ar: 'أمثلة على «ذ»: this = ذيس (ده)، mother = ماذر (أم)، brother = براذر (أخ).' }
      ],
      examples: [ex('think', 'ثينك', 'يفكر'), ex('this', 'ذيس', 'ده'), ex('mother', 'ماذر', 'أم')],
      quiz: [{ q: 'كلمة think فيها th بصوت إيه؟', opts: ['ث', 'ذ', 'ت'], a: 0, say: 'think' }]
    },
    {
      id: 'd4', title: 'ph و wh', sub: 'phone / when', level: 'مبتدئ', minutes: 3,
      blocks: [
        { ar: 'الحرفين p و h بيعملوا صوت «ف»: phone = فون (تليفون)، photo = فوتو (صورة).' },
        { en: 'phone', say: 'phone', label: 'اسمع phone' },
        { ar: 'والحرفين w و h بيعملوا صوت «و»: when = وين (امتى)، white = وايت (أبيض).' },
        { en: 'when', say: 'when', label: 'اسمع when' }
      ],
      examples: [ex('phone', 'فون', 'تليفون'), ex('photo', 'فوتو', 'صورة'), ex('white', 'وايت', 'أبيض')],
      quiz: [{ q: 'كلمة phone فيها ph بصوت إيه؟', opts: ['ف', 'پ', 'ب'], a: 0, say: 'phone' }]
    },
    {
      id: 'd5', title: 'ck و ng', sub: 'duck / sing', level: 'مبتدئ', minutes: 3,
      blocks: [
        { ar: 'الحرفين c و k في آخر الكلمة بيعملوا صوت «ك»: duck = داك (بطة)، clock = كلوك (ساعة).' },
        { en: 'duck', say: 'duck', label: 'اسمع duck' },
        { ar: 'والحرفين n و g بيعملوا صوت «نج» من غير ما تنطق ج واضحة: sing = سينج (يغني)، long = لونج (طويل).' },
        { en: 'sing', say: 'sing', label: 'اسمع sing' }
      ],
      examples: [ex('duck', 'داك', 'بطة'), ex('clock', 'كلوك', 'ساعة'), ex('sing', 'سينج', 'يغني')],
      quiz: [{ q: 'كلمة sing فيها ng بصوت إيه؟', opts: ['نج', 'ن', 'ج'], a: 0, say: 'sing' }]
    },
    {
      id: 'd6', title: 'qu = كو', sub: 'queen, quick, question', level: 'مبتدئ', minutes: 3,
      blocks: [
        { ar: 'حرف q تقريبًا مش بييجي لوحده، بييجي مع u ويعملوا صوت «كو».' },
        { en: 'queen', say: 'queen', label: 'اسمع queen' },
        { ar: 'زي queen = كوين (ملكة)، quick = كويك (سريع)، question = كويستشن (سؤال).' }
      ],
      examples: [ex('queen', 'كوين', 'ملكة'), ex('quick', 'كويك', 'سريع'), ex('question', 'كويستشن', 'سؤال')],
      quiz: [{ q: 'كلمة queen تبدأ بصوت إيه؟', opts: ['كو', 'ك', 'كيو'], a: 0, say: 'queen' }]
    },
    {
      id: 'd7', title: 'أصوات في أول الكلمة', sub: 'bl, br, cl, tr, pl, gr...', level: 'متوسط', minutes: 5,
      blocks: [
        { ar: 'ساعات حرفين ساكنين بيجوا في أول الكلمة وبتسمع صوتينهم ورا بعض بسرعة، من غير حركة بينهم.' },
        { en: 'blue', say: 'blue', label: 'اسمع blue' },
        { ar: 'زي blue = بلو (أزرق)، bread = بريد (عيش)، clock = كلوك (ساعة)، tree = تري (شجرة).' },
        { ar: 'وكمان play = بلاي (يلعب)، green = جرين (أخضر)، small = سمول (صغير)، spoon = سبون (معلقة).' }
      ],
      examples: [ex('blue', 'بلو', 'أزرق'), ex('bread', 'بريد', 'عيش'), ex('tree', 'تري', 'شجرة'), ex('green', 'جرين', 'أخضر')],
      quiz: [{ q: 'كلمة tree تبدأ بصوتين إيه؟', opts: ['ت + ر', 'ت + ي', 'تر + ي'], a: 0, say: 'tree' }]
    },
    {
      id: 'd8', title: 'أصوات في آخر الكلمة', sub: 'st, nd, mp, nk, lt, sk', level: 'متوسط', minutes: 4,
      blocks: [
        { ar: 'نفس الحكاية في آخر الكلمة: صوتين ساكنين ورا بعض.' },
        { en: 'desk', say: 'desk', label: 'اسمع desk' },
        { ar: 'زي fast = فاست (سريع)، hand = هاند (إيد)، jump = جامب (ينط)، thank = ثانك (يشكر)، belt = بيلت (حزام)، desk = ديسك (مكتب).' }
      ],
      examples: [ex('fast', 'فاست', 'سريع'), ex('hand', 'هاند', 'إيد'), ex('jump', 'جامب', 'ينط'), ex('desk', 'ديسك', 'مكتب')],
      quiz: [{ q: 'كلمة hand تنتهي بصوتين إيه؟', opts: ['ن + د', 'ه + ا', 'ن + ت'], a: 0, say: 'hand' }]
    }
  ]);

  /* ============ 4) الحركات الطويلة ============ */
  add('long', 'الحركات الطويلة', 'e الساكنة وحركات بتتنطق باسمها', 'long', 4, [
    {
      id: 'v1', title: 'السحر الإلكتروني e (a_e)', sub: 'cap = cape', level: 'متوسط', minutes: 4,
      blocks: [
        { ar: 'لما تحط e ساكنة في آخر الكلمة، الحركة اللي قبلها بتنطق اسمها: a تنطق «إيه».' },
        { en: 'cape', say: 'cape', label: 'اسمع cape' },
        { ar: 'قارن: cap = كاب (طاقية) بحركة قصيرة، وcape = كيب (عباية) بحركة طويلة. الـe نفسها مش بتتنطق.' },
        { ar: 'أمثلة: cake = كيك (تورتة)، name = نيم (اسم)، gate = جيت (بوابة)، made = ميد (معمول).' }
      ],
      examples: [ex('cap', 'كاب', 'طاقية'), ex('cape', 'كيب', 'عباية'), ex('cake', 'كيك', 'تورتة'), ex('name', 'نيم', 'اسم')],
      quiz: [{ q: 'كلمة cake فيها a بصوت إيه؟', opts: ['إيه طويلة', 'آ قصيرة', 'إ قصيرة'], a: 0, say: 'cake' }]
    },
    {
      id: 'v2', title: 'i_e و e_e', sub: 'kit = kite', level: 'متوسط', minutes: 4,
      blocks: [
        { ar: 'نفس القاعدة مع i: بتحط e ساكنة في الآخر فتنطق i «آي».' },
        { en: 'kite', say: 'kite', label: 'اسمع kite' },
        { ar: 'قارن: kit = كيت (طقم) وkite = كايت (طيّارة ورق). وأمثلة: time = تايم (وقت)، bike = بايك (عجلة)، five = فايف (خمسة).' },
        { ar: 'وحرف e كذلك: these = ذيز (دول)، بس الكلمات دي قليلة.' }
      ],
      examples: [ex('kit', 'كيت', 'طقم'), ex('kite', 'كايت', 'طيّارة ورق'), ex('time', 'تايم', 'وقت'), ex('five', 'فايف', 'خمسة')],
      quiz: [{ q: 'كلمة time فيها i بصوت إيه؟', opts: ['آي', 'إ قصيرة', 'إيه'], a: 0, say: 'time' }]
    },
    {
      id: 'v3', title: 'o_e و u_e', sub: 'hop = hope / cub = cube', level: 'متوسط', minutes: 4,
      blocks: [
        { ar: 'مع o: hop = هوپ (ينط) وhope = هوپ (أمل) · التانية o بتتنطق «أو» طويلة.' },
        { en: 'hope', say: 'hope', label: 'اسمع hope' },
        { ar: 'أمثلة: home = هوم (بيت)، nose = نوز (مناخير)، note = نوت (ملاحظة).' },
        { ar: 'ومع u: cube = كيوب (مكعب)، tube = تيوب (أنبوبة).' }
      ],
      examples: [ex('hop', 'هوپ', 'ينط'), ex('hope', 'هوپ', 'أمل'), ex('home', 'هوم', 'بيت'), ex('cube', 'كيوب', 'مكعب')],
      quiz: [{ q: 'كلمة home فيها o بصوت إيه؟', opts: ['أو طويلة', 'أو قصيرة', 'أ'], a: 0, say: 'home' }]
    },
    {
      id: 'v4', title: 'ee و ea = إي طويلة', sub: 'see, tree, eat, tea', level: 'مبتدئ', minutes: 3,
      blocks: [
        { ar: 'حرفين e مع بعض بيعملوا «إي» طويلة: see = سي (يشوف)، tree = تري (شجرة)، green = جرين (أخضر).' },
        { en: 'tree', say: 'tree', label: 'اسمع tree' },
        { ar: 'وea بتعمل نفس الصوت غالبًا: eat = إيت (ياكل)، tea = تي (شاي)، read = ريد (يقرا).' }
      ],
      examples: [ex('see', 'سي', 'يشوف'), ex('tree', 'تري', 'شجرة'), ex('eat', 'إيت', 'ياكل'), ex('tea', 'تي', 'شاي')],
      quiz: [{ q: 'كلمة tea فيها ea بصوت إيه؟', opts: ['إي', 'إ', 'إيه'], a: 0, say: 'tea' }]
    },
    {
      id: 'v5', title: 'ai و ay = إيه', sub: 'rain, day, play', level: 'مبتدئ', minutes: 3,
      blocks: [
        { ar: 'ai في وسط الكلمة وay في آخرها، والاتنين بيعملوا صوت «إيه»: rain = رين (مطر)، day = داي (يوم).' },
        { en: 'rain', say: 'rain', label: 'اسمع rain' },
        { ar: 'أمثلة: train = ترين (قطر)، play = بلاي (يلعب)، today = توداي (النهاردة).' }
      ],
      examples: [ex('rain', 'رين', 'مطر'), ex('train', 'ترين', 'قطر'), ex('day', 'داي', 'يوم'), ex('play', 'بلاي', 'يلعب')],
      quiz: [{ q: 'كلمة play فيها ay بصوت إيه؟', opts: ['إيه', 'آي', 'إي'], a: 0, say: 'play' }]
    },
    {
      id: 'v6', title: 'oa و ow = أو', sub: 'boat, coat, snow', level: 'مبتدئ', minutes: 3,
      blocks: [
        { ar: 'oa في وسط الكلمة وow في آخرها بيعملوا «أو»: boat = بوت (مركب)، snow = سنو (تلج).' },
        { en: 'boat', say: 'boat', label: 'اسمع boat' },
        { ar: 'أمثلة: coat = كوت (بالطو)، window = ويندو (شباك)، yellow = يلو (أصفر).' }
      ],
      examples: [ex('boat', 'بوت', 'مركب'), ex('coat', 'كوت', 'بالطو'), ex('snow', 'سنو', 'تلج'), ex('window', 'ويندو', 'شباك')],
      quiz: [{ q: 'كلمة snow فيها ow بصوت إيه؟', opts: ['أو', 'آو', 'أو قصيرة'], a: 0, say: 'snow' }]
    },
    {
      id: 'v7', title: 'oo و igh', sub: 'moon / book / night', level: 'متوسط', minutes: 4,
      blocks: [
        { ar: 'oo ليها صوتين: طويلة زي moon = مون (قمر) وfood = فود (أكل)، وقصيرة زي book = بوك (كتاب) وgood = جود (كويس).' },
        { en: 'moon', say: 'moon', label: 'اسمع moon' },
        { en: 'book', say: 'book', label: 'اسمع book' },
        { ar: 'وigh بتنطق «آي» والـgh صامتة: night = نايت (ليل)، light = لايت (نور)، right = رايت (صح).' }
      ],
      examples: [ex('moon', 'مون', 'قمر'), ex('book', 'بوك', 'كتاب'), ex('night', 'نايت', 'ليل'), ex('light', 'لايت', 'نور')],
      quiz: [{ q: 'كلمة night فيها igh بصوت إيه؟', opts: ['آي', 'إي', 'إج'], a: 0, say: 'night' }]
    },
    {
      id: 'v8', title: 'ar / or / er-ir-ur', sub: 'car, fork, bird', level: 'متوسط', minutes: 4,
      blocks: [
        { ar: 'ar بتعمل «آر»: car = كار (عربية)، star = ستار (نجمة)، park = بارك (حديقة).' },
        { en: 'car', say: 'car', label: 'اسمع car' },
        { ar: 'or بتعمل «أور»: fork = فورك (شوكة)، horse = هورس (حصان)، short = شورت (قصير).' },
        { ar: 'وer وir وur بيعملوا نفس الصوت «إير»: her = هير (بتاعها)، bird = بيرد (عصفور)، turn = تيرن (يلف).' }
      ],
      examples: [ex('car', 'كار', 'عربية'), ex('fork', 'فورك', 'شوكة'), ex('bird', 'بيرد', 'عصفور'), ex('turn', 'تيرن', 'يلف')],
      quiz: [{ q: 'كلمة bird فيها ir بصوت إيه؟', opts: ['إير', 'آر', 'أور'], a: 0, say: 'bird' }]
    }
  ]);

  /* ============ 5) قواعد إملائية ============ */
  add('spelling', 'قواعد إملائية', 'قواعد بتخليك تكتب صح وتقرا أسرع', 'pen', 5, [
    {
      id: 's1', title: 'c و g الصغيرة', sub: 'soft c و soft g', level: 'متوسط', minutes: 4,
      blocks: [
        { ar: 'حرف c بينطق «س» لو جاله e أو i أو y: city = سيتي (مدينة)، face = فيس (وش)، bicycle.' },
        { en: 'city', say: 'city', label: 'اسمع city' },
        { ar: 'وبينطق «ك» في باقي الحالات: cat = كات، cup = كاب، cold = كولد.' },
        { ar: 'نفس الحكاية مع g: بينطق «ج» قبل e وi وy: giraffe = جيراف (زرافة)، gym = جيم (جيم)، وبينطق «ج مصرية» في باقي الحالات: go = جو، game = جيم (لعبة).' }
      ],
      examples: [ex('city', 'سيتي', 'مدينة'), ex('cat', 'كات', 'قطة'), ex('giraffe', 'جيراف', 'زرافة'), ex('go', 'جو', 'يذهب')],
      quiz: [{ q: 'حرف C في كلمة city بينطق إيه؟', opts: ['س', 'ك', 'تش'], a: 0, say: 'city' }]
    },
    {
      id: 's2', title: 'الحروف الصامتة', sub: 'knife, write, lamb, hour', level: 'متوسط', minutes: 4,
      blocks: [
        { ar: 'في كلمات كتير فيه حرف مكتوب ومش بننطقه خالص.' },
        { ar: 'kn: k صامتة · knife = نايف (سكينة)، knee = ني (ركبة). وwr: w صامتة · write = رايت (يكتب)، wrong = رونج (غلط).' },
        { en: 'knife', say: 'knife', label: 'اسمع knife' },
        { ar: 'b بعد m صامتة: lamb = لام (خروف)، comb = كوم (مشط). وh في hour = آور (ساعة) صامتة. وl في talk = توك (يتكلم) وwalk = ووك (يمشي) صامتة.' }
      ],
      examples: [ex('knife', 'نايف', 'سكينة'), ex('write', 'رايت', 'يكتب'), ex('lamb', 'لام', 'خروف'), ex('hour', 'آور', 'ساعة')],
      quiz: [{ q: 'في كلمة knife أنهي حرف صامت؟', opts: ['k', 'n', 'f'], a: 0, say: 'knife' }]
    },
    {
      id: 's3', title: 'مضاعفة الحرف', sub: 'run = running', level: 'متوسط', minutes: 4,
      blocks: [
        { ar: 'لو الكلمة قصيرة (حرف ساكن + حركة + حرف ساكن) وعايز تضيف -ing أو -ed، بتضاعف الحرف الأخير.' },
        { ar: 'run = running، stop = stopped، big = bigger، hot = hotter.' },
        { en: 'running', say: 'running', label: 'اسمع running' },
        { ar: 'لكن لو الحركة طويلة (فيها e ساكنة) مابتضاعفش: hope = hoping، وده اللي بيفرّق بين hopping (بينط) وhoping (بيتمنى).' }
      ],
      examples: [ex('run = running', 'ران · رانينج', 'بيجري'), ex('stop = stopped', 'ستوپ · ستوپت', 'وقف'), ex('hope = hoping', 'هوپ · هوپينج', 'بيتمنى')],
      quiz: [{ q: 'إيه الشكل الصح: run + ing؟', opts: ['running', 'runing', 'runnin'], a: 0 }]
    },
    {
      id: 's4', title: 'الجمع (Plurals)', sub: 'cats, boxes, babies', level: 'متوسط', minutes: 5,
      blocks: [
        { ar: 'أسهل قاعدة: ضيف s · cat = cats، book = books.' },
        { ar: 'لو الكلمة بتخلص بـ s أو x أو ch أو sh، ضيف es: box = boxes، bus = buses، watch = watches.' },
        { ar: 'ولو بتخلص بحرف ساكن + y، حوّل الـy لـies: baby = babies، city = cities.' },
        { ar: 'وفيه شواذ لازم تحفظها: child = children، man = men، woman = women، mouse = mice، foot = feet.' }
      ],
      examples: [ex('cats', 'كاتس', 'قطط'), ex('boxes', 'بوكسيز', 'علب'), ex('babies', 'بيبيز', 'أطفال'), ex('children', 'تشيلدرن', 'أطفال (شاذ)')],
      quiz: [{ q: 'إيه جمع كلمة box؟', opts: ['boxes', 'boxs', 'boxies'], a: 0 }]
    },
    {
      id: 's5', title: 'y كحركة', sub: 'happy, my, gym', level: 'متوسط', minutes: 3,
      blocks: [
        { ar: 'حرف y بيلعب دورين. لو في أول الكلمة بيبقى ساكن بصوت «ي»: yes = ييس، yellow = يلو.' },
        { en: 'happy', say: 'happy', label: 'اسمع happy' },
        { ar: 'ولو في آخر الكلمة بيبقى حركة: في happy = هابي بينطق «إي»، وفي my = ماي بينطق «آي».' },
        { ar: 'وفي وسط الكلمة ساعات بينطق «إ» قصيرة زي gym = جيم.' }
      ],
      examples: [ex('happy', 'هابي', 'مبسوط'), ex('my', 'ماي', 'بتاعي'), ex('gym', 'جيم', 'جيم'), ex('yes', 'ييس', 'أيوة')],
      quiz: [{ q: 'كلمة my فيها y بصوت إيه؟', opts: ['آي', 'إي', 'ي'], a: 0, say: 'my' }]
    },
    {
      id: 's6', title: 'المقاطع والتهجئة', sub: 'ازاي تجمع الأصوات وتقرا كلمة', level: 'متوسط', minutes: 5,
      blocks: [
        { ar: 'التهجئة معناها تجمع أصوات الحروف بالترتيب: c-a-t = كات. جرب تقول كل صوت لوحده وبعدين وصلهم بسرعة.' },
        { en: 'cat', say: 'cat', label: 'اسمع cat' },
        { ar: 'كل حركة في الكلمة = مقطع. pen-cil مقطعين، ta-ble مقطعين، com-pu-ter تلاتة.' },
        { ar: 'لو لقيت كلمة طويلة، قسّمها مقاطع واقرا كل مقطع لوحده، وبعدين وصلهم. دي أسرع طريقة للكلمات الجديدة.' }
      ],
      examples: [ex('c-a-t', 'كات', 'قطة'), ex('pen-cil', 'بين-سيل', 'قلم'), ex('com-pu-ter', 'كوم-بيو-تر', 'كمبيوتر')],
      quiz: [{ q: 'كلمة pencil فيها كام مقطع؟', opts: ['2', '1', '3'], a: 0 }]
    }
  ]);

  /* ============ 6) عائلات الكلمات ============ */
  add('families', 'عائلات الكلمات', 'كلمات بتقفّل على نفس الصوت · أسرع طريقة للقراءة', 'grid', 6, [
    {
      id: 'w1', title: 'عيلة -at و -an', sub: 'cat, bat, hat / man, can, fan', level: 'مبتدئ', minutes: 3,
      blocks: [
        { ar: 'لما تعرف نهاية الكلمة، تقدر تقرا عشرات الكلمات: -at زي cat.' },
        { en: 'cat', say: 'cat', label: 'اسمع cat' },
        { ar: 'غيّر الحرف الأول بس: bat = بات (مضرب)، hat = هات (قبعة)، mat = مات (سجادة)، rat = رات (فار).' },
        { ar: 'ونفس الحكاية مع -an: man = مان (راجل)، can = كان (يقدر)، fan = فان (مروحة)، pan = بان (طاسة).' }
      ],
      examples: [ex('cat', 'كات', 'قطة'), ex('hat', 'هات', 'قبعة'), ex('man', 'مان', 'راجل'), ex('fan', 'فان', 'مروحة')],
      quiz: [{ q: 'أنهي كلمة من عيلة -at؟', opts: ['hat', 'hop', 'hand'], a: 0, say: 'hat' }]
    },
    {
      id: 'w2', title: 'عيلة -ig و -op', sub: 'big, pig / hop, top', level: 'مبتدئ', minutes: 3,
      blocks: [
        { ar: '-ig: big = بيج (كبير)، dig = ديج (يحفر)، pig = بيج (خنزير)، wig = ويج (باروكة).' },
        { en: 'pig', say: 'pig', label: 'اسمع pig' },
        { ar: '-op: hop = هوپ (ينط)، mop = موپ (ممسحة)، top = توپ (فوق)، stop = ستوپ (يقف).' }
      ],
      examples: [ex('big', 'بيج', 'كبير'), ex('pig', 'بيج', 'خنزير'), ex('hop', 'هوپ', 'ينط'), ex('stop', 'ستوپ', 'يقف')],
      quiz: [{ q: 'أنهي كلمة من عيلة -op؟', opts: ['stop', 'star', 'sit'], a: 0, say: 'stop' }]
    },
    {
      id: 'w3', title: 'كلمات شائعة', sub: 'sight words بتتكرر كل يوم', level: 'مبتدئ', minutes: 4,
      blocks: [
        { ar: 'فيه كلمات بتتكرر في كل جملة تقريبًا، حفظها بيخلي قراءتك أسرع بكتير.' },
        { ar: 'the = ذا (الـ)، and = آند (و)، you = يو (انت)، is = إيز (يكون)، are = آر (تكون)، to = تو (لـ)، of = أوف (من)، in = إن (في)، it = إت (هو/هي لغير العاقل).' },
        { en: 'the', say: 'the', label: 'اسمع the' },
        { ar: 'جرّب تقرا الجملة دي: the cat is in the box = القطة في العلبة.' }
      ],
      examples: [ex('the', 'ذا', 'الـ'), ex('and', 'آند', 'و'), ex('you', 'يو', 'انت'), ex('in', 'إن', 'في')],
      quiz: [{ q: 'كلمة the معناها إيه؟', opts: ['الـ', 'في', 'و'], a: 0, say: 'the' }]
    }
  ]);

  C.units.sort(function (a, b) { return (a.order || 2) - (b.order || 2); });
})();
