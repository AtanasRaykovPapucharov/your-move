import { matrix, key, ex, formula, warn } from './helpers'

export default {
  id: 'ch7',
  num: 7,
  color: '#fb8c00',
  icon: 'design_services',
  scene: 'balance',
  ink: 'workroom',
  title: { bg: 'Правилата на играта', en: 'The Rules of the Game' },
  topic: { bg: 'Дизайн на игри и механизми', en: 'Game & mechanism design' },
  topics: {
    bg: ['Баланс без доминантни стратегии', 'Парадоксът на подсилването', 'Дизайн на механизми', 'Търгът на Викри', 'Стимули в екипа'],
    en: ['Balance without dominant strategies', 'The buff paradox', 'Mechanism design', 'The Vickrey auction', 'Incentives in the team']
  },
  nodes: {
    start: {
      type: 'story',
      scene: 'balance',
      place: { bg: 'Февруари · Читалня 3 на ФМИ', en: 'February · Faculty reading room 3' },
      text: {
        bg: [
          `Вторият семестър започва с ново табло на стената на стаята ви в блок 8: три колони — „Предстои“, „Работи се“, „Готово“. Леля Стефка го вижда и за първи път от октомври се усмихва.`,
          `Прототипът работи. Горе-долу. Вики е нарисувала героите, Кало е написал ядрото, а ти — правилата. Остава последното: <b>името</b>.`,
          `@viki|Без име играта не съществува. Решавай. Ти си ги измислил правилата.`
        ],
        en: [
          `The second semester begins with a new board on the wall of your room in Block 8: three columns — “To do”, “Doing”, “Done”. Auntie Stefka sees it and smiles for the first time since October.`,
          `The prototype works. More or less. Viki has drawn the characters, Kalo has written the core, and you — the rules. One thing is left: <b>the name</b>.`,
          `@viki|Without a name the game doesn’t exist. You decide. You came up with the rules.`
        ]
      },
      choices: [
        { req: s => s.flags.genre === 'cards', text: { bg: '„Сесия: Картите на оцеляването“', en: '“Session: Survival Cards”' }, to: 'lesson1', set: { gameTitle: 'cards' }, effects: { project: 3 } },
        { req: s => s.flags.genre === 'coop', text: { bg: '„Двама в мазето“', en: '“Two in the Basement”' }, to: 'lesson1', set: { gameTitle: 'coop' }, effects: { project: 3 } },
        { req: s => s.flags.genre === 'rhythm' || !s.flags.genre, text: { bg: '„Нулева сума: Турне“', en: '“Zero Sum: On Tour”' }, to: 'lesson1', set: { gameTitle: 'rhythm' }, effects: { project: 3, band: 3 } },
        { text: { bg: '„Равновесие“', en: '“Equilibrium”' }, to: 'lesson1', set: { gameTitle: 'equilibrium' }, effects: { project: 3, knowledge: 1 } }
      ]
    },

    lesson1: {
      type: 'theory',
      scene: 'balance',
      title: { bg: 'Урок 13. Балансът е равновесие', en: 'Lesson 13. Balance is an equilibrium' },
      body: {
        bg: `
<p>Първите тестери на „{game}“ намират проблем за два дни: една от картите/героите/песните е просто по-добра от всички останали. Всички играят само нея. Играта умира.</p>
${key('Правило №1 на дизайнера', '<p>В добре балансирана игра <b>няма доминантна стратегия</b>. Ако има — останалите избори са украса. Играчите ще я намерят (по-бързо, отколкото мислиш), а метаиграта ще се срине до един избор.</p>')}
<p>Затова толкова много игри са построени върху цикъла <b>камък-ножица-хартия</b>: кавалерия > стрелци > пикинери > кавалерия; огън > трева > вода > огън. Всеки избор има отговор — и равновесието е смесено.</p>
${ex('Парадоксът на подсилването', `<p>Нека камъкът печели a точки срещу ножица, хартията — b точки срещу камък, ножицата — c точки срещу хартия. Тогава в равновесие:</p>
${formula('P(камък) = c / (a+b+c), &nbsp; P(хартия) = a / (a+b+c), &nbsp; P(ножица) = b / (a+b+c)')}
<p>Ако подсилиш камъка (увеличиш a), в равновесие ще се играе <b>повече хартия</b>, а не повече камък! Хартията става по-ценна, защото наказва камъка. Дизайнерите на онлайн игри наблюдават това всеки сезон.</p>`)}
<p>Пробвай в лабораторията — движи плъзгачите и гледай как се пренарежда метаиграта.</p>`,
        en: `
<p>The first testers of “{game}” find a problem within two days: one of the cards/characters/songs is simply better than all the others. Everyone plays only that. The game dies.</p>
${key('Designer’s rule #1', '<p>In a well-balanced game there is <b>no dominant strategy</b>. If there is — the other choices are decoration. Players will find it (faster than you think), and the metagame will collapse to one choice.</p>')}
<p>That’s why so many games are built on the <b>rock-paper-scissors</b> cycle: cavalry > archers > pikemen > cavalry; fire > grass > water > fire. Every choice has an answer — and the equilibrium is mixed.</p>
${ex('The buff paradox', `<p>Let rock win a points against scissors, paper win b points against rock, scissors win c points against paper. Then in equilibrium:</p>
${formula('P(rock) = c / (a+b+c), &nbsp; P(paper) = a / (a+b+c), &nbsp; P(scissors) = b / (a+b+c)')}
<p>If you buff rock (increase a), the equilibrium has <b>more paper</b>, not more rock! Paper becomes more valuable because it punishes rock. Online game designers watch this happen every season.</p>`)}
<p>Try it in the lab — move the sliders and watch the metagame rearrange itself.</p>`
      },
      next: 'lab'
    },

    lab: {
      type: 'lab',
      lab: 'balance',
      achieve: 'designer',
      title: { bg: 'Лаборатория: Балансирай играта', en: 'Lab: Balance the game' },
      intro: {
        bg: 'Три единици, един цикъл. Промени силата на всяка победа и виж равновесните честоти в 3D.',
        en: 'Three units, one cycle. Change the strength of each win and see the equilibrium frequencies in 3D.'
      },
      next: 'lesson2'
    },

    lesson2: {
      type: 'theory',
      scene: 'auction',
      title: { bg: 'Урок 14. Дизайн на механизми', en: 'Lesson 14. Mechanism design' },
      body: {
        bg: `
<p>Досега получавахме играта наготово и търсехме равновесието. <b>Дизайнът на механизми</b> (Хървич, Маскин, Майерсън — Нобел 2007) пита обратното: <i>какви правила да създам, така че егоистичните играчи сами да стигнат до желания резултат?</i> Наричат го още „обратна теория на игрите“.</p>
${ex('Търгът на Викри (второ-ценови)', `<p>Всеки участник подава запечатана оферта. Печели най-високата, но плаща <b>втората по големина</b> цена.</p>
<p>Магията: тук е <b>доминантна стратегия да предложиш точно колкото наистина цениш</b> нещото. Ако предложиш повече — рискуваш да спечелиш и да платиш над стойността. Ако предложиш по-малко — рискуваш да загубиш нещо, което би купил изгодно. Цената не зависи от твоята оферта, а само дали печелиш.</p>`)}
${key('Механизъм, който казва истината', '<p>Когато правилата правят честността доминантна, наричаме механизма <b>съвместим със стимулите</b> (incentive compatible). Идеята на Викри е в основата на търговете за реклама в интернет (там – в обобщен и не съвсем „честен“ вариант) и на дизайна на търговете за радиочестоти. А също и… на задачите в екипа ви.</p>')}
${ex('Как екипът разпределя скучните задачи', '<p>Вики предлага: всеки „наддава“ колко точки иска, за да поеме мразената задача (например поправянето на бъгове). Взима я този с <b>най-ниската</b> оферта, но получава точките от <b>втората най-ниска</b>. Никой няма стимул да лъже — и задачата отива при човека, на когото най-малко тежи.</p>')}
${warn('Внимание', '<p>Всеки механизъм има слаби места: тайни споразумения между участниците, бюджетни ограничения, хора, които не разбират правилата. Добрият дизайнер мисли и за тях.</p>')}`,
        en: `
<p>So far we were handed a game and looked for its equilibrium. <b>Mechanism design</b> (Hurwicz, Maskin, Myerson — Nobel 2007) asks the reverse: <i>what rules should I create so that self-interested players reach the desired outcome on their own?</i> It’s also called “reverse game theory”.</p>
${ex('The Vickrey (second-price) auction', `<p>Everyone submits a sealed bid. The highest bid wins, but pays the <b>second-highest</b> price.</p>
<p>The magic: here it is a <b>dominant strategy to bid exactly what you truly value</b> the item at. Bid more — you risk winning and paying above its value. Bid less — you risk losing something you’d have bought at a good price. The price doesn’t depend on your bid, only whether you win.</p>`)}
${key('A mechanism that tells the truth', '<p>When the rules make honesty dominant, we call the mechanism <b>incentive compatible</b>. Vickrey’s idea underlies online ad auctions (in a generalised form where honesty is no longer guaranteed to be optimal) and the design of radio-spectrum auctions. And… your team’s chores.</p>')}
${ex('How the team assigns the boring tasks', '<p>Viki proposes: everyone “bids” how many points they want to take the dreaded task (say, bug-fixing). The <b>lowest</b> bid takes it, but gets the points of the <b>second-lowest</b>. Nobody has a reason to lie — and the task goes to whoever minds it least.</p>')}
${warn('Caveat', '<p>Every mechanism has weak spots: collusion between bidders, budget limits, people who don’t understand the rules. A good designer thinks about those too.</p>')}`
      },
      next: 'auctionLab'
    },

    auctionLab: {
      type: 'lab',
      lab: 'auction',
      title: { bg: 'Лаборатория: Търг на Викри', en: 'Lab: Vickrey auction' },
      intro: {
        bg: 'Задай колко цениш предмета и колко ще предложиш. Симулацията пуска 2000 търга срещу случайни съперници. Кога печалбата ти е най-голяма?',
        en: 'Set how much you value the item and how much you bid. The simulation runs 2,000 auctions against random rivals. When is your profit highest?'
      },
      next: 'crunch'
    },

    crunch: {
      type: 'story',
      scene: 'band',
      place: { bg: 'Май · Две седмици преди журито', en: 'May · Two weeks before the jury' },
      text: {
        bg: [
          `Катедрата обявява: журито на Нешев ще гледа демата на всички отбори в петък, 23 май, в 18:00. Изборът кой отива на „Ниво“ е тогава.`,
          `Същия петък, в 20:00, „Нулева сума“ е подгряваща група на истински концерт — в голяма зала, с осветление и звукорежисьор. Мира го чака от три години.`,
          `Демото още има бъг, който срива играта на третото ниво. Кало казва, че му трябват две нощи. Вики казва, че музиката в играта още е временна.`,
          `@mira|Знам какво мислиш. Не ме питай какво искам аз. Кажи ми какво ще направиш ти.`
        ],
        en: [
          `The department announces: Neshev’s jury will review every team’s demo on Friday, 23 May, at 18:00. That’s when they choose who goes to “Level”.`,
          `The same Friday, at 20:00, “Zero Sum” is the opening act at a real concert — a big hall, lights, a sound engineer. Mira has waited three years for this.`,
          `The demo still has a bug that crashes the game on level three. Kalo says he needs two nights. Viki says the in-game music is still placeholder.`,
          `@mira|I know what you’re thinking. Don’t ask me what I want. Tell me what you’re going to do.`
        ]
      },
      choices: [
        { text: { bg: 'Отказваш концерта. Демото е еленът.', en: 'Skip the concert. The demo is the stag.' }, to: 'crunchDemo', effects: { project: 16, band: -10, love: -6 } },
        { text: { bg: 'Правиш и двете: кодиш две нощи без сън, представяш в 18:00 и тичаш към залата.', en: 'Do both: code two sleepless nights, present at 18:00 and run to the hall.' }, to: 'crunchBoth', effects: { project: 10, band: 8, energy: -25 } },
        { req: s => s.stats.love >= 20, text: { bg: 'Предлагаш на Мира сделка: песента „Равновесие“ става музиката на играта, а групата свири на щанда — ако спечелите.', en: 'Offer Mira a deal: the song “Equilibrium” becomes the game’s music, and the band plays at the booth — if you win.' }, to: 'crunchDeal', effects: { project: 14, love: 10, band: 6 } }
      ]
    },
    crunchDemo: {
      type: 'story', scene: 'balance',
      text: {
        bg: [`Мира кима. Не е сърдита — тъжна е, което е по-лошо. Свири без теб; казват, че е било страхотно. Ти в това време гледаш как Кало оправя бъга в 4:12 сутринта и крещи така, че леля Стефка чука на вратата.`],
        en: [`Mira nods. She isn’t angry — she’s sad, which is worse. She plays without you; people say it was amazing. Meanwhile you watch Kalo fix the bug at 4:12 a.m. and yell so loud Auntie Stefka knocks on the door.`]
      },
      next: 'quiz'
    },
    crunchBoth: {
      type: 'story', scene: 'band',
      text: {
        bg: [`Две нощи без сън. Демото минава почти без проблеми (третото ниво замръзва за две секунди, Нешев се прави, че не е видял). В 19:52 влизаш в залата задъхан, с китарата на гръб. Свириш като в сън — буквално. После спиш 14 часа.`],
        en: [`Two sleepless nights. The demo runs almost without problems (level three freezes for two seconds; Neshev pretends not to notice). At 19:52 you burst into the hall breathless, guitar on your back. You play as if in a dream — literally. Then you sleep for 14 hours.`]
      },
      next: 'quiz'
    },
    crunchDeal: {
      type: 'story', scene: 'band',
      text: {
        bg: [`Мира мълчи. После се усмихва — с онази усмивка от стълбите на „Мазето“. „Това е механизъм, който е съвместим със стимулите“, казва. „Нешев ще се гордее.“ Групата записва „Равновесие“ за една нощ. На демото журито чува песента и Нешев за първи път сваля очилата си.`],
        en: [`Mira is quiet. Then she smiles — that smile from the steps of “The Cellar”. “That’s an incentive-compatible mechanism,” she says. “Neshev would be proud.” The band records “Equilibrium” in one night. At the demo the jury hears the song and Neshev takes his glasses off for the first time.`]
      },
      set: { song: true },
      next: 'quiz'
    },

    quiz: {
      type: 'quiz',
      key: 'ch7',
      title: { bg: 'Тест: Дизайн', en: 'Quiz: Design' },
      questions: [
        {
          q: { bg: 'В добре балансирана състезателна игра…', en: 'In a well-balanced competitive game…' },
          o: { bg: ['има една най-добра стратегия', 'няма доминантна стратегия', 'всички стратегии са еднакви', 'печели винаги първият'], en: ['there is one best strategy', 'there is no dominant strategy', 'all strategies are identical', 'the first player always wins'] },
          a: 1,
          e: { bg: 'Иначе всички играят само нея и изборът изчезва.', en: 'Otherwise everyone plays only that and choice disappears.' }
        },
        {
          q: { bg: 'Ако подсилиш „камъка“ в обобщен камък-ножица-хартия, в равновесие ще се играе повече…', en: 'If you buff “rock” in a generalised rock-paper-scissors, the equilibrium will feature more…' },
          o: { bg: ['камък', 'хартия', 'ножица', 'нищо не се променя'], en: ['rock', 'paper', 'scissors', 'nothing changes'] },
          a: 1,
          e: { bg: 'P(хартия) = a/(a+b+c) расте с a.', en: 'P(paper) = a/(a+b+c) grows with a.' }
        },
        {
          q: { bg: 'В търг на Викри доминантната стратегия е да предложиш…', en: 'In a Vickrey auction the dominant strategy is to bid…' },
          o: { bg: ['по-малко от стойността', 'точно стойността', 'повече от стойността', 'нула'], en: ['less than your value', 'exactly your value', 'more than your value', 'zero'] },
          a: 1,
          e: { bg: 'Цената се определя от втората оферта, затова честността не ти коства нищо.', en: 'The price is set by the second bid, so honesty costs you nothing.' }
        },
        {
          q: { bg: 'Дизайнът на механизми търси…', en: 'Mechanism design looks for…' },
          o: { bg: ['равновесията на дадена игра', 'правила, при които егоистичните играчи постигат желания резултат', 'най-красивата графика', 'доминантни стратегии в шаха'], en: ['the equilibria of a given game', 'rules under which selfish players reach a desired outcome', 'the prettiest graphics', 'dominant strategies in chess'] },
          a: 1,
          e: { bg: 'Затова го наричат „обратна теория на игрите“.', en: 'That’s why it’s called “reverse game theory”.' }
        }
      ],
      next: 'task'
    },

    task: {
      type: 'task',
      key: 'ch7-balance',
      title: { bg: 'Задача: Балансирай „{game}“', en: 'Problem: Balance “{game}”' },
      prompt: {
        bg: `<p>В играта ви има три класа: <b>Рицар</b> бие <b>Стрелец</b> с 3 точки, <b>Магьосник</b> бие <b>Рицар</b> с 1 точка, <b>Стрелец</b> бие <b>Магьосник</b> с 2 точки (играта е с нулева сума).</p>
<p>С каква вероятност в равновесие се играе <b>Магьосникът</b>?</p>`,
        en: `<p>Your game has three classes: <b>Knight</b> beats <b>Archer</b> by 3 points, <b>Mage</b> beats <b>Knight</b> by 1 point, <b>Archer</b> beats <b>Mage</b> by 2 points (zero-sum).</p>
<p>With what probability is the <b>Mage</b> played in equilibrium?</p>`
      },
      answer: { num: 0.5, tol: 0.01 },
      hint: { bg: 'Рицарят е „камъкът“ (a = 3), Магьосникът — „хартията“ (b = 1), Стрелецът — „ножицата“ (c = 2). P(хартия) = a/(a+b+c).', en: 'Knight is “rock” (a = 3), Mage is “paper” (b = 1), Archer is “scissors” (c = 2). P(paper) = a/(a+b+c).' },
      solution: {
        bg: 'P(Магьосник) = a/(a+b+c) = 3/6 = 0.5. Половината време — Магьосник, макар че самият той печели най-малко (1 т.)! Защото той е отговорът на силния Рицар. P(Рицар) = 2/6, P(Стрелец) = 1/6.',
        en: 'P(Mage) = a/(a+b+c) = 3/6 = 0.5. Half the time — the Mage, even though its own win is the smallest (1 pt)! Because it answers the strong Knight. P(Knight) = 2/6, P(Archer) = 1/6.'
      },
      next: 'jury'
    },

    jury: {
      type: 'branch',
      cases: [{ if: s => s.stats.project >= 45, to: 'juryYes' }],
      else: 'juryWild'
    },
    juryYes: {
      type: 'story',
      scene: 'lecture',
      text: {
        bg: [
          `@neshev|Колеги. Видяхме единадесет проекта. Някои бяха технически по-сложни. Но само един показа, че екипът разбира какво е игра — не като код, а като система от избори. Катедрата ще бъде представена на „Ниво“ от „{game}“.`,
          `Вики плаче. Кало прегръща Нешев, което никой не е правил от 1987 г. насам. Ти стоиш и не можеш да повярваш.`
        ],
        en: [
          `@neshev|Colleagues. We saw eleven projects. Some were technically more complex. But only one showed that the team understands what a game is — not as code, but as a system of choices. The department will be represented at “Level” by “{game}”.`,
          `Viki cries. Kalo hugs Neshev, which nobody has done since 1987. You stand there unable to believe it.`
        ]
      },
      onEnter: { project: 6, social: 5 },
      next: 'end'
    },
    juryWild: {
      type: 'story',
      scene: 'lecture',
      text: {
        bg: [
          `Журито избира друг отбор — с перфектна графика и нулева идея. Вики става и пита Нешев: „Ако механизмът ви избира най-лъскавото вместо най-интересното, съвместим ли е със стимулите?“`,
          `Тишина. Нешев се усмихва. „Прави сте, колега. Ще помоля организаторите за втори, по-малък щанд. Ъгълът до тоалетните. Нивото е ниско, но е „Ниво“.“`
        ],
        en: [
          `The jury picks another team — perfect graphics, zero ideas. Viki stands up and asks Neshev: “If your mechanism picks the shiniest instead of the most interesting, is it incentive compatible?”`,
          `Silence. Neshev smiles. “You are right, colleague. I will ask the organisers for a second, smaller booth. The corner by the toilets. The level is low, but it is ‘Level’.”`
        ]
      },
      onEnter: { project: 4, social: 4 },
      set: { smallBooth: true },
      next: 'end'
    },

    end: {
      type: 'end',
      scene: 'balance',
      summary: {
        bg: ['Балансът е липса на доминантна стратегия — и обикновено смесено равновесие.', 'Подсилването на една опция променя честотата на нейния отговор.', 'Дизайнът на механизми създава правила, при които честността и сътрудничеството печелят.'],
        en: ['Balance means no dominant strategy — and usually a mixed equilibrium.', 'Buffing one option changes the frequency of its counter.', 'Mechanism design creates rules where honesty and cooperation win.']
      },
      teaser: { bg: 'Следва: изложението.', en: 'Next: the expo.' },
      next: 'ch8:start'
    }
  }
}
