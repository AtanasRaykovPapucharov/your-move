import { matrix, key, ex, formula } from './helpers'

export default {
  id: 'ch4',
  num: 4,
  color: '#8e24aa',
  icon: 'casino',
  scene: 'rps',
  ink: 'band',
  title: { bg: 'Камък, ножица, хартия', en: 'Rock, Paper, Scissors' },
  topic: { bg: 'Смесени стратегии', en: 'Mixed strategies' },
  topics: {
    bg: ['Игри без равновесие в чисти стратегии', 'Смесени стратегии', 'Очаквана печалба', 'Принцип на безразличието', 'Дузпи'],
    en: ['Games with no pure equilibrium', 'Mixed strategies', 'Expected payoff', 'The indifference principle', 'Penalty kicks']
  },
  nodes: {
    start: {
      type: 'story',
      scene: 'band',
      place: { bg: 'Клуб „Мазето“ · Петък, 21:00', en: '“The Cellar” club · Friday, 21:00' },
      text: {
        bg: [
          `Клуб „Мазето“ е точно това, което звучи — мазе с бар, сцена колкото маса за пинг-понг и собственик, бай Жоро, който е виждал всички софийски групи от 1991 насам.`,
          `Усилвателят тежи колкото малко пиано. Вики и Кало (дошли да подкрепят) спорят кой да го свали по стълбите.`,
          `@kalo|Камък-ножица-хартия. Губещият носи.`,
          `@viki|Кало, ти винаги играеш камък. ВИНАГИ.`,
          `@kalo|Това е стратегия. Последователност. Характер.`,
          `Вики се обръща към теб: „Ти играй вместо мен.“`
        ],
        en: [
          `“The Cellar” is exactly what it sounds like — a basement with a bar, a stage the size of a ping-pong table, and an owner, Uncle Zhoro, who has seen every Sofia band since 1991.`,
          `The amp weighs as much as a small piano. Viki and Kalo (here for support) argue about who has to carry it down the stairs.`,
          `@kalo|Rock-paper-scissors. Loser carries.`,
          `@viki|Kalo, you always play rock. ALWAYS.`,
          `@kalo|That’s a strategy. Consistency. Character.`,
          `Viki turns to you: “You play for me.”`
        ]
      },
      choices: [
        { text: { bg: 'Хартия. Очевидно.', en: 'Paper. Obviously.' }, to: 'rpsWin', effects: { social: 3 } },
        { text: { bg: 'Камък. Може би ще мисли, че ще играеш хартия.', en: 'Rock. Maybe he’ll expect you to play paper.' }, to: 'rpsTie' },
        { text: { bg: 'Ножица. Никой не очаква ножица.', en: 'Scissors. Nobody expects scissors.' }, to: 'rpsLose', effects: { energy: -6 } }
      ]
    },
    rpsWin: {
      type: 'story', scene: 'rps',
      text: {
        bg: [`Кало, разбира се, играе камък. Хартията го покрива. Той носи усилвателя, мърморейки нещо за „предсказуемост“ и „експлоатация“. Вики ти дава пет.`, `@viki|Видя ли? Ако си предсказуем, губиш. Запомни го.`],
        en: [`Kalo, of course, plays rock. Paper covers it. He carries the amp, muttering about “predictability” and “exploitation”. Viki high-fives you.`, `@viki|See? If you’re predictable, you lose. Remember that.`]
      },
      next: 'lesson1'
    },
    rpsTie: {
      type: 'story', scene: 'rps',
      text: {
        bg: [`Камък срещу камък. Отново. Камък срещу камък. Кало се хили. На третия път играеш хартия и печелиш — но вече се е събрала публика.`, `@kalo|Опита се да мислиш на две нива. Аз мисля на нула. Невъзможно е да ме надхитриш.`],
        en: [`Rock against rock. Again. Rock against rock. Kalo grins. The third time you play paper and win — but a crowd has already gathered.`, `@kalo|You tried thinking two levels deep. I think zero levels deep. You can’t outsmart me.`]
      },
      next: 'lesson1'
    },
    rpsLose: {
      type: 'story', scene: 'rps',
      text: {
        bg: [`Кало играе камък. Камъкът чупи ножицата. Носиш усилвателя по 23 стъпала, а Вики снима за историята.`, `@viki|Казах ти! ВИНАГИ камък!`],
        en: [`Kalo plays rock. Rock smashes scissors. You carry the amp down 23 steps while Viki films it for her story.`, `@viki|I told you! ALWAYS rock!`]
      },
      next: 'lesson1'
    },

    lesson1: {
      type: 'theory',
      scene: 'rps',
      achieve: 'random',
      title: { bg: 'Урок 7. Когато няма чисто равновесие', en: 'Lesson 7. When there is no pure equilibrium' },
      body: {
        bg: `
<p>Нарисувай матрицата на камък-ножица-хартия (победа = 1, загуба = −1, равен = 0) и потърси равновесие с метода на подчертаването. Няма да намериш. Каквото и да избереш, другият има отговор, който те бие.</p>
${ex('Ези или тура (Matching Pennies)', `<p>Двама играчи показват монета. Ако съвпаднат — печели Играч 1. Ако не — Играч 2.</p>
${matrix({ rowName: '1', colName: '2', rows: ['Ези', 'Тура'], cols: ['Ези', 'Тура'], cells: [[[1, -1], [-1, 1]], [[-1, 1], [1, -1]]] })}
<p>Няма клетка, от която никой не иска да избяга. Изходът: <b>бъди непредсказуем</b>.</p>`)}
${key('Смесена стратегия', '<p>Вероятностно разпределение върху чистите стратегии. Например „Ези с вероятност 1/2, Тура с вероятност 1/2“. Чистите стратегии са частен случай (вероятност 1).</p>')}
<p><b>Очаквана печалба</b> — средната печалба, претеглена с вероятностите. Ако противникът играе Ези с вероятност <i>q</i>, то за Играч 1:</p>
${formula('E[Ези] = q·(1) + (1−q)·(−1) = 2q − 1<br>E[Тура] = q·(−1) + (1−q)·(1) = 1 − 2q')}
${key('Принцип на безразличието', '<p>В смесено равновесие всеки играч смесва така, че <b>другият да е безразличен</b> между стратегиите, които използва. Иначе другият би играл само по-добрата — и би те експлоатирал, както ти експлоатира камъка на Кало.</p><p>Тук: 2q − 1 = 1 − 2q ⇒ <b>q = 1/2</b>. Равновесието е и двамата да хвърлят честна монета.</p>')}
<p><b>Теорема на Наш:</b> всяка крайна игра има поне едно равновесие, ако позволим смесени стратегии.</p>`,
        en: `
<p>Draw the rock-paper-scissors matrix (win = 1, loss = −1, draw = 0) and look for an equilibrium with the underline method. You won’t find one. Whatever you choose, the other has a reply that beats you.</p>
${ex('Matching pennies', `<p>Two players show a coin. If they match — Player 1 wins. If not — Player 2 wins.</p>
${matrix({ rowName: '1', colName: '2', rows: ['Heads', 'Tails'], cols: ['Heads', 'Tails'], cells: [[[1, -1], [-1, 1]], [[-1, 1], [1, -1]]] })}
<p>There’s no cell nobody wants to leave. The way out: <b>be unpredictable</b>.</p>`)}
${key('Mixed strategy', '<p>A probability distribution over pure strategies. For example “Heads with probability 1/2, Tails with probability 1/2”. Pure strategies are a special case (probability 1).</p>')}
<p><b>Expected payoff</b> — the average payoff weighted by probabilities. If the opponent plays Heads with probability <i>q</i>, then for Player 1:</p>
${formula('E[Heads] = q·(1) + (1−q)·(−1) = 2q − 1<br>E[Tails] = q·(−1) + (1−q)·(1) = 1 − 2q')}
${key('The indifference principle', '<p>In a mixed equilibrium each player mixes so that <b>the other is indifferent</b> between the strategies they use. Otherwise the other would play only the better one — and exploit you, just as you exploited Kalo’s rock.</p><p>Here: 2q − 1 = 1 − 2q ⇒ <b>q = 1/2</b>. The equilibrium is for both to flip a fair coin.</p>')}
<p><b>Nash’s theorem:</b> every finite game has at least one equilibrium once mixed strategies are allowed.</p>`
      },
      next: 'gig'
    },

    gig: {
      type: 'branch',
      cases: [{ if: s => s.flags.inBand, to: 'gigOnStage' }],
      else: 'gigAudience'
    },
    gigOnStage: {
      type: 'story',
      scene: 'band',
      text: {
        bg: [
          `„Нулева сума“ излиза на сцената в 22:14. Публиката: четиридесет души, от които дванадесет са от ФМИ, а трима — Боби. Първите акорди са криви. После нещо щраква.`,
          `Мира пее така, сякаш мазето е стадион. На припева на третата песен тя се обръща към теб и вие свирите един срещу друг, все едно сте репетирали това от години.`,
          `След концерта, на стълбите отвън, тя пали цигара, размисля и я прибира обратно.`,
          `@mira|Как мислиш — хората рационални ли са?`
        ],
        en: [
          `“Zero Sum” takes the stage at 22:14. Audience: forty people, twelve of them from the faculty, three of them Bobi. The first chords are wobbly. Then something clicks.`,
          `Mira sings as if the basement were a stadium. On the chorus of the third song she turns to you, and you play facing each other as if you’d rehearsed it for years.`,
          `After the gig, on the steps outside, she takes out a cigarette, reconsiders and puts it back.`,
          `@mira|What do you think — are people rational?`
        ]
      },
      onEnter: { band: 12, love: 8, energy: -8 },
      next: 'mira'
    },
    gigAudience: {
      type: 'story',
      scene: 'band',
      text: {
        bg: [
          `Стоиш на втория ред. „Нулева сума“ звучи сурово и шумно и много по-добре, отколкото очакваше. Мира пее със затворени очи, а когато ги отваря, гледа точно към теб. Или ти се струва.`,
          `След концерта я намираш на стълбите отвън.`,
          `@mira|Дойде. Не бях сигурна, че ще дойдеш. Как мислиш — хората рационални ли са?`
        ],
        en: [
          `You’re in the second row. “Zero Sum” sounds raw and loud and much better than you expected. Mira sings with her eyes closed, and when she opens them she looks straight at you. Or so it seems.`,
          `After the gig you find her on the steps outside.`,
          `@mira|You came. I wasn’t sure you would. What do you think — are people rational?`
        ]
      },
      onEnter: { love: 5, social: 3 },
      next: 'mira'
    },

    mira: {
      type: 'story',
      scene: 'night',
      text: {
        bg: [`Нощта мирише на липи и на изгорели предпазители. Мира чака отговор, сякаш от него зависи нещо.`],
        en: [`The night smells of linden trees and blown fuses. Mira is waiting for your answer as if something depends on it.`]
      },
      choices: [
        { text: { bg: '„Рационални са, но никой не знае какви са им печалбите. Включително те самите.“', en: '“They’re rational — but nobody knows their payoffs. Including themselves.”' }, to: 'mira2', effects: { love: 10, knowledge: 2 } },
        { text: { bg: '„Не. Иначе никой нямаше да има рок група.“', en: '“No. Otherwise nobody would ever start a rock band.”' }, to: 'mira2', effects: { love: 8, band: 3 } },
        { text: { bg: '„Нешев казва, че всичко е игра. Значи и това.“', en: '“Neshev says everything is a game. So this is too.”' }, to: 'mira2', effects: { love: 3, knowledge: 3 } }
      ]
    },
    mira2: {
      type: 'story',
      scene: 'night',
      text: {
        bg: [
          `Тя се смее. Не се подиграва — смее се, както се смееш, когато някой те е изненадал.`,
          `@mira|Знаеш ли защо групата се казва „Нулева сума“? Защото всеки път, когато някой от нас печели — нов приятел, ново гадже, стипендия в чужбина — групата губи член. Искам веднъж да не е така.`,
          `Изпращаш я до блок 61. Не я целуваш. Но на вратата тя казва „до вторник“ така, че цялата седмица мислиш само за вторник.`
        ],
        en: [
          `She laughs. Not mocking — the way you laugh when someone surprises you.`,
          `@mira|Do you know why the band is called “Zero Sum”? Because every time one of us wins something — a new friend, a new partner, a scholarship abroad — the band loses a member. I want it to be different for once.`,
          `You walk her to Block 61. You don’t kiss her. But at the door she says “see you Tuesday” in a way that makes you think about nothing but Tuesday all week.`
        ]
      },
      next: 'lesson2'
    },

    lesson2: {
      type: 'theory',
      scene: 'penalty',
      title: { bg: 'Урок 8. Дузпи и истински данни', en: 'Lesson 8. Penalties and real data' },
      body: {
        bg: `
<p>Смесените стратегии не са само математически трик. Дузпата във футбола е почти чиста игра „Ези или тура“: изпълнителят избира ляво или дясно, вратарят се хвърля в ляво или дясно — практически едновременно.</p>
${ex('Дузпата', `<p>Вероятности за гол (ляво/дясно от гледна точка на вратаря, за простота):</p>
${matrix({ rowName: 'Изпълнител', colName: 'Вратар', rows: ['Рита ляво', 'Рита дясно'], cols: ['Скача ляво', 'Скача дясно'], cells: [[['0.58', '−'], ['0.95', '−']], [['0.93', '−'], ['0.70', '−']]] })}
<p>Вратарят избира вероятност <i>q</i> да скочи наляво, така че изпълнителят да е безразличен:</p>
${formula('0.58q + 0.95(1−q) = 0.93q + 0.70(1−q) ⇒ q ≈ 0.42')}
<p>Икономистът Игнасио Паласиос-Уерта анализира над 1400 професионални дузпи и установява, че играчите смесват почти точно както предсказва теорията.</p>`)}
${key('Изненадващата част', '<p>Твоята равновесна смес се определя от <b>печалбите на другия</b>, не от твоите. Вратарят смесва така, че да направи изпълнителя безразличен. Затова, ако изпълнителят стане по-добър в едната посока, вратарят — не изпълнителят! — променя честотите си.</p>')}`,
        en: `
<p>Mixed strategies aren’t just a mathematical trick. A football penalty is almost a pure game of matching pennies: the kicker picks left or right, the keeper dives left or right — practically simultaneously.</p>
${ex('The penalty', `<p>Scoring probabilities (left/right from the keeper’s view, for simplicity):</p>
${matrix({ rowName: 'Kicker', colName: 'Keeper', rows: ['Kick left', 'Kick right'], cols: ['Dive left', 'Dive right'], cells: [[['0.58', '−'], ['0.95', '−']], [['0.93', '−'], ['0.70', '−']]] })}
<p>The keeper picks probability <i>q</i> of diving left so the kicker is indifferent:</p>
${formula('0.58q + 0.95(1−q) = 0.93q + 0.70(1−q) ⇒ q ≈ 0.42')}
<p>Economist Ignacio Palacios-Huerta analysed over 1,400 professional penalties and found that players mix almost exactly as theory predicts.</p>`)}
${key('The surprising part', '<p>Your equilibrium mix is determined by <b>the other player’s payoffs</b>, not your own. The keeper mixes to make the kicker indifferent. So if the kicker gets better at one side, it’s the keeper — not the kicker! — who changes frequencies.</p>')}`
      },
      next: 'lab'
    },

    lab: {
      type: 'lab',
      lab: 'mixed',
      preset: 'penalty',
      title: { bg: 'Лаборатория: Смесено равновесие', en: 'Lab: Mixed equilibrium' },
      intro: {
        bg: 'Движи плъзгача за вероятността на противника и виж кога двете линии се пресичат — там е безразличието. Промени числата и наблюдавай кой чия смес мести.',
        en: 'Move the opponent’s probability slider and see where the two lines cross — that’s indifference. Change the numbers and watch whose mix moves.'
      },
      next: 'quiz'
    },

    quiz: {
      type: 'quiz',
      key: 'ch4',
      title: { bg: 'Тест: Смесени стратегии', en: 'Quiz: Mixed strategies' },
      questions: [
        {
          q: { bg: 'Колко равновесия в чисти стратегии има „Ези или тура“?', en: 'How many pure-strategy equilibria does Matching pennies have?' },
          o: { bg: ['0', '1', '2', '4'], en: ['0', '1', '2', '4'] },
          a: 0,
          e: { bg: 'Във всяка клетка един от играчите иска да смени.', en: 'In every cell one of the players wants to switch.' }
        },
        {
          q: { bg: 'Равновесието в камък-ножица-хартия е…', en: 'The equilibrium of rock-paper-scissors is…' },
          o: { bg: ['винаги камък', '1/3, 1/3, 1/3', '1/2 камък, 1/2 хартия', 'няма равновесие'], en: ['always rock', '1/3, 1/3, 1/3', '1/2 rock, 1/2 paper', 'there is no equilibrium'] },
          a: 1,
          e: { bg: 'Симетрията и принципът на безразличието дават равни вероятности.', en: 'Symmetry and the indifference principle give equal probabilities.' }
        },
        {
          q: { bg: 'Принципът на безразличието казва, че в смесено равновесие…', en: 'The indifference principle says that in a mixed equilibrium…' },
          o: { bg: ['всички печелят нула', 'другият играч е безразличен между стратегиите, които използва', 'вероятностите са равни', 'играчите не се интересуват от изхода'], en: ['everyone gets zero', 'the other player is indifferent between the strategies they use', 'the probabilities are equal', 'players don’t care about the outcome'] },
          a: 1,
          e: { bg: 'Иначе другият би играл само по-добрата стратегия.', en: 'Otherwise the other would play only the better strategy.' }
        },
        {
          q: { bg: 'Ако противникът играе Ези с вероятност 0.3, каква е очакваната ти печалба от Ези (победа +1 при съвпадение, −1 иначе)?', en: 'If the opponent plays Heads with probability 0.3, what is your expected payoff from Heads (+1 on match, −1 otherwise)?' },
          o: { bg: ['0.3', '−0.4', '0.4', '−0.3'], en: ['0.3', '−0.4', '0.4', '−0.3'] },
          a: 1,
          e: { bg: '0.3·1 + 0.7·(−1) = −0.4. Значи срещу него трябва да играеш Тура.', en: '0.3·1 + 0.7·(−1) = −0.4. So against them you should play Tails.' }
        }
      ],
      next: 'task'
    },

    task: {
      type: 'task',
      key: 'ch4-penalty',
      title: { bg: 'Задача: Финалът на междуфакултетния турнир', en: 'Problem: The inter-faculty final' },
      prompt: {
        bg: `<p>Кало пази на вратата за отбора на ФМИ. Изпълнителят от Юридическия вкарва със следните вероятности:</p>
${matrix({ rowName: 'Изпълнител', colName: 'Кало', rows: ['Ляво', 'Дясно'], cols: ['Скача ляво', 'Скача дясно'], cells: [[['0.6', '−'], ['0.9', '−']], [['0.9', '−'], ['0.4', '−']]] })}
<p>С каква вероятност <b>q</b> трябва Кало да скача наляво в равновесие? (Въведи десетично число или дроб.)</p>`,
        en: `<p>Kalo is in goal for the faculty team. The Law School kicker scores with these probabilities:</p>
${matrix({ rowName: 'Kicker', colName: 'Kalo', rows: ['Left', 'Right'], cols: ['Dive left', 'Dive right'], cells: [[['0.6', '−'], ['0.9', '−']], [['0.9', '−'], ['0.4', '−']]] })}
<p>With what probability <b>q</b> should Kalo dive left in equilibrium? (Enter a decimal or a fraction.)</p>`
      },
      answer: { num: 0.625, tol: 0.01 },
      hint: { bg: 'Направи изпълнителя безразличен: 0.6q + 0.9(1−q) = 0.9q + 0.4(1−q).', en: 'Make the kicker indifferent: 0.6q + 0.9(1−q) = 0.9q + 0.4(1−q).' },
      solution: {
        bg: '0.9 − 0.3q = 0.4 + 0.5q ⇒ 0.5 = 0.8q ⇒ q = 5/8 = 0.625. Кало скача наляво в 62.5% от случаите — по-често натам, където изпълнителят е по-силен (ляво дава 0.9 при грешно скачане).',
        en: '0.9 − 0.3q = 0.4 + 0.5q ⇒ 0.5 = 0.8q ⇒ q = 5/8 = 0.625. Kalo dives left 62.5% of the time — more often toward the side where the kicker is more dangerous.'
      },
      next: 'end'
    },

    end: {
      type: 'end',
      scene: 'rps',
      summary: {
        bg: ['Някои игри нямат равновесие в чисти стратегии — тогава смесваме.', 'В смесено равновесие правиш противника безразличен.', 'Всяка крайна игра има равновесие в смесени стратегии (Наш).'],
        en: ['Some games have no pure equilibrium — then we mix.', 'In a mixed equilibrium you make your opponent indifferent.', 'Every finite game has a mixed-strategy equilibrium (Nash).']
      },
      teaser: { bg: 'Следва: бай Жоро предлага сделка, а ти планираш най-важната покана в семестъра.', en: 'Next: Uncle Zhoro offers a deal, and you plan the most important invitation of the semester.' },
      next: 'ch5:start'
    }
  }
}
