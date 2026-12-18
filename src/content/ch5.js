import { key, ex, warn } from './helpers'

const treeSvg = (labels) => `
<div class="tree-svg"><svg viewBox="0 0 360 210" role="img" aria-label="game tree">
  <g class="edges">
    <line x1="180" y1="30" x2="90" y2="100" class="best"/><line x1="180" y1="30" x2="270" y2="100"/>
    <line x1="90" y1="100" x2="45" y2="175" class="best"/><line x1="90" y1="100" x2="135" y2="175"/>
    <line x1="270" y1="100" x2="225" y2="175" class="best"/><line x1="270" y1="100" x2="315" y2="175"/>
  </g>
  <g class="nodes">
    <circle cx="180" cy="30" r="14" class="p1"/><text x="180" y="35">1</text>
    <circle cx="90" cy="100" r="14" class="p2"/><text x="90" y="105">2</text>
    <circle cx="270" cy="100" r="14" class="p2"/><text x="270" y="105">2</text>
  </g>
  <g class="lbl">
    <text x="122" y="58">${labels[0]}</text><text x="238" y="58">${labels[1]}</text>
    <text x="52" y="140">${labels[2]}</text><text x="128" y="140">${labels[3]}</text>
    <text x="232" y="140">${labels[4]}</text><text x="306" y="140">${labels[5]}</text>
  </g>
  <g class="pay">
    <text x="45" y="198">${labels[6]}</text><text x="135" y="198">${labels[7]}</text>
    <text x="225" y="198">${labels[8]}</text><text x="315" y="198">${labels[9]}</text>
  </g>
</svg></div>`

export default {
  id: 'ch5',
  num: 5,
  color: '#f4511e',
  icon: 'account_tree',
  scene: 'tree',
  ink: 'band',
  title: { bg: 'Дървото на решенията', en: 'The Decision Tree' },
  topic: { bg: 'Последователни игри', en: 'Sequential games' },
  topics: {
    bg: ['Разширена форма (дърво)', 'Обратна индукция', 'Достоверни и празни заплахи', 'Играта „Ултиматум“', 'Предимство на първия ход'],
    en: ['Extensive form (tree)', 'Backward induction', 'Credible and empty threats', 'The ultimatum game', 'First-mover advantage']
  },
  nodes: {
    start: {
      type: 'story',
      scene: 'band',
      place: { bg: 'Клуб „Мазето“ · Декември', en: '“The Cellar” · December' },
      text: {
        bg: [
          `След третия концерт бай Жоро вика групата на бара. Пред него има тефтер, калкулатор от 1997 и чаша, за чието съдържание е по-добре да не питаш.`,
          `@zhoro|Момчета, момичета. Харесвате ми се. Предлагам ви всеки петък. Билетите носят около 800 лева на вечер. Аз давам 100 на групата, 700 остават за заведението. Ток, охрана, бира. Или — нищо. Има и други групи.`,
          `Мира те поглежда. Групата очаква някой да каже нещо умно.`
        ],
        en: [
          `After the third gig Uncle Zhoro calls the band to the bar. In front of him: a notebook, a 1997 calculator and a glass whose contents are best not asked about.`,
          `@zhoro|Boys, girls. I like you. I’m offering you every Friday. Tickets bring in about 800 leva a night. I give 100 to the band, 700 stays with the club. Power, security, beer. Or — nothing. There are other bands.`,
          `Mira looks at you. The band expects someone to say something clever.`
        ]
      },
      next: 'lesson1'
    },

    lesson1: {
      type: 'theory',
      scene: 'tree',
      title: { bg: 'Урок 9. Дървета и обратна индукция', en: 'Lesson 9. Trees and backward induction' },
      body: {
        bg: `
<p>Досега играчите избираха едновременно. Но в преговорите, шаха и любовта ходовете се редуват — и всеки вижда какво е направил другият. Такива игри рисуваме като <b>дърво</b> (разширена форма): възлите са решения, клоните — ходове, листата — печалби.</p>
${ex('Ултиматумът на бай Жоро', `${treeSvg(['100 за групата', '400 за групата', 'Приемаш', 'Отказваш', 'Приемаш', 'Отказваш', '(700, 100)', '(0, 0)', '(400, 400)', '(0, 0)'])}
<p>Първата цифра е за бай Жоро, втората — за групата. (За простота той избира между две оферти.)</p>`)}
${key('Обратна индукция', '<p>Решаваш дървото <b>отзад напред</b>. Започваш от последните решения: какво би направил всеки играч там? Заместваш възела с резултата. Повтаряш, докато стигнеш корена.</p>')}
<p>Последният ход е на групата. Ако приеме 100 — получава 100. Ако откаже — 0. Рационалната група приема всяка положителна оферта. Бай Жоро знае това, затова предлага минимума. Предсказание: (700, 100).</p>
${warn('Но хората не са такива', '<p>В хиляди експерименти по света (Гют, 1982 и следващите) хората <b>отказват</b> оферти под около 20–30% от сумата — предпочитат 0 пред „унижение“. И предлагащите го знаят: средната оферта е 40–50%. Справедливостта е част от печалбата.</p>')}
<p>Решението, получено с обратна индукция, се нарича <b>съвършено равновесие в подигрите</b> (Зелтен, Нобел 1994): равновесие на Наш, което е рационално и във всяка част на дървото.</p>`,
        en: `
<p>So far players chose simultaneously. But in negotiations, chess and love, players take turns — and each sees what the other did. We draw such games as a <b>tree</b> (extensive form): nodes are decisions, branches are moves, leaves are payoffs.</p>
${ex('Uncle Zhoro’s ultimatum', `${treeSvg(['100 to band', '400 to band', 'Accept', 'Reject', 'Accept', 'Reject', '(700, 100)', '(0, 0)', '(400, 400)', '(0, 0)'])}
<p>The first number is Zhoro’s, the second the band’s. (For simplicity he chooses between two offers.)</p>`)}
${key('Backward induction', '<p>You solve the tree <b>from the end</b>. Start with the last decisions: what would each player do there? Replace the node with its result. Repeat until you reach the root.</p>')}
<p>The last move is the band’s. Accept 100 — get 100. Reject — 0. A rational band accepts any positive offer. Zhoro knows it, so he offers the minimum. Prediction: (700, 100).</p>
${warn('But people aren’t like that', '<p>In thousands of experiments worldwide (Güth, 1982 and after) people <b>reject</b> offers below roughly 20–30% of the pie — preferring 0 to “humiliation”. And proposers know it: the average offer is 40–50%. Fairness is part of the payoff.</p>')}
<p>The solution found by backward induction is called a <b>subgame-perfect equilibrium</b> (Selten, Nobel 1994): a Nash equilibrium that is rational in every part of the tree.</p>`
      },
      next: 'negotiate'
    },

    negotiate: {
      type: 'story',
      scene: 'band',
      text: {
        bg: [`Бай Жоро чака. Барабанистът на групата, Ники, вече кима — сто лева са сто лева. Мира стиска ръба на бара.`],
        en: [`Uncle Zhoro waits. The band’s drummer, Niki, is already nodding — a hundred leva is a hundred leva. Mira grips the edge of the bar.`]
      },
      choices: [
        { text: { bg: '„Приемаме. Сто лева са повече от нула.“', en: '“We accept. A hundred is more than zero.”' }, to: 'accept', effects: { band: 4 } },
        { text: { bg: '„Отказваме. Или 350, или си търсете друга група.“', en: '“We refuse. 350 or find another band.”' }, to: 'refuse', effects: { band: 6, love: 4 } },
        { text: { bg: '„Бай Жоро, ние пълним залата. Проверете касата за последните три петъка. Делим наполовина.“', en: '“Uncle Zhoro, we fill the room. Check the till for the last three Fridays. We split it half and half.”' }, to: 'counter', effects: { band: 8, love: 6, knowledge: 2 } }
      ]
    },
    accept: {
      type: 'story', scene: 'band',
      text: {
        bg: [`Бай Жоро се усмихва като човек, който е решил дървото преди теб. Свирите всеки петък за сто лева. Мира не казва нищо, но на излизане въздъхва: „Значи сме евтини.“`],
        en: [`Uncle Zhoro smiles like a man who solved the tree before you did. You play every Friday for a hundred leva. Mira says nothing, but on the way out she sighs: “So we’re cheap.”`]
      },
      onEnter: { love: -3 },
      next: 'threat'
    },
    refuse: {
      type: 'story', scene: 'band',
      text: {
        bg: [`Бай Жоро те гледа дълго. „Празна заплаха“, казва накрая. „Няма къде да отидете.“ Но в четвъртък ви звъни: групата, която е наел вместо вас, не дошла. Съгласява се на 300. Мира те прегръща пред всички.`],
        en: [`Uncle Zhoro looks at you for a long time. “Empty threat,” he says finally. “You’ve nowhere to go.” But on Thursday he calls: the band he booked instead didn’t show up. He agrees to 300. Mira hugs you in front of everyone.`]
      },
      next: 'threat'
    },
    counter: {
      type: 'story', scene: 'band',
      text: {
        bg: [`Бай Жоро вдига вежда, отваря тефтера и прелиства. Мълчи цяла минута. „Петдесет на петдесет не. Шейсет на четирийсет — и бирата за групата е безплатна.“ Ръкувате се. Мира те гледа така, сякаш току-що си изсвирил соло.`],
        en: [`Uncle Zhoro raises an eyebrow, opens the notebook and flips through. Silent for a whole minute. “Not fifty-fifty. Sixty-forty — and the band drinks free.” You shake hands. Mira looks at you as if you’d just played a solo.`]
      },
      next: 'threat'
    },

    threat: {
      type: 'theory',
      scene: 'tree',
      title: { bg: 'Урок 10. Достоверни заплахи и първият ход', en: 'Lesson 10. Credible threats and the first move' },
      body: {
        bg: `
${key('Празна заплаха', '<p>Заплаха, която не би изпълнил, когато дойде моментът. „Ако не ми дадеш колата, ще се самоубия от скука“ — празна. Обратната индукция ги изчиства: гледаш какво ще е рационално <i>тогава</i>, а не какво се казва <i>сега</i>.</p>')}
${ex('Как правиш заплахата достоверна', `<ul class="pretty">
<li><b>Изгаряш мостовете.</b> Кортес потапя корабите си (1519) — войниците няма как да отстъпят.</li>
<li><b>Репутация.</b> Ако бай Жоро знае, че веднъж си отказал, следващия път ще ти повярва.</li>
<li><b>Външна опция.</b> Покана от друг клуб прави отказа реален.</li>
<li><b>Публично обещание.</b> Ако си казал на всички, отстъплението ти коства лице.</li></ul>`)}
${key('Предимство на първия ход', '<p>В много игри (Битката на половете, ултиматум, пазарна конкуренция по Щакелберг) този, който ходи пръв, „заключва“ изгодното за себе си равновесие. Но не винаги: в камък-ножица-хартия да ходиш пръв е катастрофа. Информацията за хода ти е ценна за другия.</p>')}`,
        en: `
${key('Empty threat', '<p>A threat you wouldn’t carry out when the moment comes. “Give me the car or I’ll die of boredom” — empty. Backward induction filters them out: look at what will be rational <i>then</i>, not at what is said <i>now</i>.</p>')}
${ex('Making a threat credible', `<ul class="pretty">
<li><b>Burn the bridges.</b> Cortés scuttles his ships (1519) — the soldiers cannot retreat.</li>
<li><b>Reputation.</b> If Zhoro knows you refused once, he’ll believe you next time.</li>
<li><b>Outside option.</b> An offer from another club makes refusing real.</li>
<li><b>Public commitment.</b> If you told everyone, backing down costs face.</li></ul>`)}
${key('First-mover advantage', '<p>In many games (Battle of the sexes, the ultimatum, Stackelberg competition) whoever moves first “locks in” the equilibrium they prefer. But not always: moving first in rock-paper-scissors is a disaster. Information about your move is valuable to the other player.</p>')}`
      },
      next: 'lab'
    },

    lab: {
      type: 'lab',
      lab: 'tree',
      title: { bg: 'Лаборатория: Реши дървото', en: 'Lab: Solve the tree' },
      intro: {
        bg: 'Промени печалбите в листата и натисни „Реши“. Ще видиш как обратната индукция се изкачва от листата към корена.',
        en: 'Change the payoffs in the leaves and press “Solve”. Watch backward induction climb from the leaves to the root.'
      },
      next: 'date'
    },

    date: {
      type: 'story',
      scene: 'night',
      place: { bg: 'Студентски град · Вторник', en: 'Studentski Grad · Tuesday' },
      achieve: 'backward',
      text: {
        bg: [
          `Решаваш да поканиш Мира на среща. Истинска. Като човек, който току-що е учил обратна индукция, мислиш отзад напред: какво би я накарало да каже „да“? И какво би я накарало да каже „да“ <i>на теб</i>, а не на поканата?`,
          `Вики, на която се оплакваш в стола, въздъхва: „Просто я покани. Не всичко е дърво.“ Кало добавя: „Всичко е дърво.“`
        ],
        en: [
          `You decide to ask Mira out. A real date. As someone who has just studied backward induction, you think from the end: what would make her say “yes”? And what would make her say “yes” <i>to you</i>, not just to the invitation?`,
          `Viki, whom you complain to in the canteen, sighs: “Just ask her. Not everything is a tree.” Kalo adds: “Everything is a tree.”`
        ]
      },
      choices: [
        { text: { bg: 'Поход до Черни връх в събота сутрин.', en: 'A hike up Cherni Vrah on Saturday morning.' }, to: 'dateHike', effects: { love: 12, energy: -8 } },
        { text: { bg: 'Нощна прожекция в Дома на киното.', en: 'A late screening at the film house.' }, to: 'dateCinema', effects: { love: 8 } },
        { text: { bg: 'Да напишете песен заедно в репетиционната.', en: 'Write a song together in the rehearsal room.' }, to: 'dateSong', effects: { love: 10, band: 8 } }
      ]
    },
    dateHike: {
      type: 'story', scene: 'night',
      text: {
        bg: [`На Черни връх духа като в морозилник, а чаят от термоса е по-ценен от злато. Мира те хваща за ръката „за да не паднеш“. Не падаш. Не пуска ръката ти.`],
        en: [`On Cherni Vrah the wind is like a freezer and tea from the thermos is worth more than gold. Mira takes your hand “so you don’t fall”. You don’t fall. She doesn’t let go.`]
      },
      set: { dated: true },
      next: 'quiz'
    },
    dateCinema: {
      type: 'story', scene: 'night',
      text: {
        bg: [`Филмът е френски, черно-бял и абсолютно неразбираем. Мира заспива на рамото ти на четиридесетата минута. Не помръдваш до финалните надписи.`],
        en: [`The film is French, black-and-white and utterly incomprehensible. Mira falls asleep on your shoulder at minute forty. You don’t move until the credits.`]
      },
      set: { dated: true },
      next: 'quiz'
    },
    dateSong: {
      type: 'story', scene: 'band',
      text: {
        bg: [`До два през нощта имате куплет, припев и заглавие: „Равновесие“. Мира пише текста на гърба на твоите записки по теория на игрите. „Ще я изпеем на изложението“, казва. Още не знаеш колко е права.`],
        en: [`By two in the morning you have a verse, a chorus and a title: “Equilibrium”. Mira writes the lyrics on the back of your game-theory notes. “We’ll play it at the expo,” she says. You don’t yet know how right she is.`]
      },
      set: { dated: true, song: true },
      next: 'quiz'
    },

    quiz: {
      type: 'quiz',
      key: 'ch5',
      title: { bg: 'Тест: Последователни игри', en: 'Quiz: Sequential games' },
      questions: [
        {
          q: { bg: 'Обратната индукция решава дървото…', en: 'Backward induction solves the tree…' },
          o: { bg: ['от корена към листата', 'от листата към корена', 'на случаен принцип', 'само за игри с нулева сума'], en: ['from root to leaves', 'from leaves to root', 'at random', 'only for zero-sum games'] },
          a: 1,
          e: { bg: 'Започваш от последните решения и се връщаш назад.', en: 'You start with the last decisions and work back.' }
        },
        {
          q: { bg: 'Според теорията (с чисто егоистични играчи) в играта „Ултиматум“ отговарящият…', en: 'According to theory (with purely selfish players), in the ultimatum game the responder…' },
          o: { bg: ['приема всяка положителна оферта', 'отказва всичко под 50%', 'винаги отказва', 'предлага контраоферта'], en: ['accepts any positive offer', 'rejects anything below 50%', 'always rejects', 'makes a counter-offer'] },
          a: 0,
          e: { bg: 'Нещо е повече от нищо. В реалните експерименти обаче хората отказват несправедливи оферти.', en: 'Something beats nothing. In real experiments, though, people reject unfair offers.' }
        },
        {
          q: { bg: 'Празна заплаха е заплаха, която…', en: 'An empty threat is one that…' },
          o: { bg: ['е изречена тихо', 'не би била рационално изпълнена, когато дойде моментът', 'е написана', 'засяга трети лица'], en: ['is said quietly', 'would not be rational to carry out when the time comes', 'is in writing', 'involves third parties'] },
          a: 1,
          e: { bg: 'Съвършеното равновесие в подигрите изключва празните заплахи.', en: 'Subgame perfection rules out empty threats.' }
        },
        {
          q: { bg: 'В коя игра да ходиш първи е НЕизгодно?', en: 'In which game is moving first a DISadvantage?' },
          o: { bg: ['Битката на половете', 'Ултиматум', 'Камък-ножица-хартия', 'Ловът на елени'], en: ['Battle of the sexes', 'Ultimatum', 'Rock-paper-scissors', 'Stag hunt'] },
          a: 2,
          e: { bg: 'Ако другият знае хода ти, просто избира този, който го бие.', en: 'If the other knows your move, they simply pick the one that beats it.' }
        }
      ],
      next: 'task'
    },

    task: {
      type: 'task',
      key: 'ch5-tree',
      title: { bg: 'Задача: Обратна индукция', en: 'Problem: Backward induction' },
      prompt: {
        bg: `<p>Играч 1 избира <b>Л</b> или <b>Д</b>. После Играч 2 (виждайки хода) избира:</p>
<ul class="pretty"><li>след Л: <b>а</b> → (3, 1) или <b>б</b> → (0, 0)</li><li>след Д: <b>в</b> → (2, 2) или <b>г</b> → (1, 3)</li></ul>
<p>Каква е печалбата на <b>Играч 1</b> в съвършеното равновесие в подигрите?</p>`,
        en: `<p>Player 1 chooses <b>L</b> or <b>R</b>. Then Player 2 (seeing the move) chooses:</p>
<ul class="pretty"><li>after L: <b>a</b> → (3, 1) or <b>b</b> → (0, 0)</li><li>after R: <b>c</b> → (2, 2) or <b>d</b> → (1, 3)</li></ul>
<p>What is <b>Player 1’s</b> payoff in the subgame-perfect equilibrium?</p>`
      },
      answer: { num: 3 },
      hint: { bg: 'Започни отдолу: какво избира Играч 2 след Л? А след Д?', en: 'Start at the bottom: what does Player 2 choose after L? After R?' },
      solution: {
        bg: 'След Л Играч 2 избира а (1 > 0) → (3, 1). След Д избира г (3 > 2) → (1, 3). Играч 1 сравнява 3 и 1 и избира Л. Изход: (3, 1). Отговор: 3. Забележи: (2, 2) изглежда „по-справедливо“, но Играч 2 не може достоверно да обещае, че ще избере в.',
        en: 'After L, Player 2 picks a (1 > 0) → (3, 1). After R, picks d (3 > 2) → (1, 3). Player 1 compares 3 and 1 and chooses L. Outcome: (3, 1). Answer: 3. Note: (2, 2) looks “fairer”, but Player 2 cannot credibly promise to pick c.'
      },
      next: 'end'
    },

    end: {
      type: 'end',
      scene: 'tree',
      summary: {
        bg: ['Последователните игри рисуваме като дърво.', 'Обратната индукция дава съвършено равновесие в подигрите.', 'Празните заплахи не работят; достоверността се изгражда.'],
        en: ['Sequential games are drawn as trees.', 'Backward induction gives a subgame-perfect equilibrium.', 'Empty threats don’t work; credibility is built.']
      },
      teaser: { bg: 'Следва: зимата, сесията и нощта, в която всичко се променя.', en: 'Next: winter, exam season and the night everything changes.' },
      next: 'ch6:start'
    }
  }
}
