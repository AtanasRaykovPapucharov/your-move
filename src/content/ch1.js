import { matrix, key, ex } from './helpers'

export default {
  id: 'ch1',
  num: 1,
  color: '#3d5afe',
  icon: 'school',
  scene: 'matrix',
  ink: 'lecture',
  title: { bg: 'Първа седмица', en: 'Freshers’ Week' },
  topic: { bg: 'Какво е игра?', en: 'What is a game?' },
  topics: {
    bg: ['Играчи, стратегии, печалби', 'Нормална форма и матрица', 'Видове игри'],
    en: ['Players, strategies, payoffs', 'Normal form and the matrix', 'Types of games']
  },
  nodes: {
    start: {
      type: 'story',
      scene: 'campus',
      place: { bg: 'ФМИ, бул. „Джеймс Баучер“ 5 · Октомври', en: 'Faculty of Maths & CS, Sofia · October' },
      text: {
        bg: [
          `Първият ден в университета мирише на кафе от автомат, нов линолеум и паника. Държиш в ръка разписание, на което пише „Теория на игрите — избираема, зала 200“, и нямаш никаква представа къде е зала 200.`,
          `Пред автомата за кафе на втория етаж едно момче с тениска „It works on my machine“ блъска с длан стъклото. Монетата му е изчезнала, а кафето — не се е появило.`,
          `@kalo|Това нещо току-що ми открадна лев и двайсет. Това е грабеж. Това е… асиметрична информация.`
        ],
        en: [
          `The first day at university smells of vending-machine coffee, fresh linoleum and panic. You’re holding a timetable that says “Game Theory — elective, room 200”, and you have no idea where room 200 is.`,
          `By the coffee machine on the second floor, a guy in an “It works on my machine” T-shirt is slapping the glass. His coin has vanished, and the coffee has not appeared.`,
          `@kalo|That thing just stole one-twenty from me. That’s robbery. That’s… asymmetric information.`
        ]
      },
      choices: [
        { text: { bg: 'Даваш му монета. „Черпя. Първи ден е.“', en: 'Hand him a coin. “On me. It’s day one.”' }, to: 'kalo', effects: { social: 8 } },
        { text: { bg: 'Помагаш му да разклатят автомата заедно.', en: 'Help him shake the machine together.' }, to: 'kalo', effects: { social: 5, energy: -3 }, set: { shookMachine: true } },
        { text: { bg: 'Нямаш време — търсиш зала 200.', en: 'No time — you need to find room 200.' }, to: 'lecture', effects: { knowledge: 2 } }
      ]
    },

    kalo: {
      type: 'story',
      scene: 'campus',
      text: {
        bg: [
          `Автоматът изкашля едно капучино и — съвсем неочаквано — още едно. Момчето те гледа като човек, който току-що е видял чудо.`,
          `@kalo|Калоян. Кало. От Варна. Правя състезателно програмиране, но тук съм заради нещо друго — „Теория на игрите“. Казват, че Нешев е легенда. Тръгваш ли натам?`,
          `Оказва се, че зала 200 е точно зад ъгъла. Оказва се също, че първият ти приятел в София е човек, който говори за автомати за кафе като за икономически системи.`
        ],
        en: [
          `The machine coughs up one cappuccino and — quite unexpectedly — another. The guy stares at you as if he has just witnessed a miracle.`,
          `@kalo|Kaloyan. Kalo. From Varna. I do competitive programming, but I’m here for something else — Game Theory. They say Neshev is a legend. You heading there?`,
          `It turns out room 200 is just around the corner. It also turns out your first friend in Sofia is someone who talks about coffee machines like economic systems.`
        ]
      },
      next: 'lecture'
    },

    lecture: {
      type: 'story',
      scene: 'lecture',
      place: { bg: 'Зала 200', en: 'Room 200' },
      achieve: 'freshman',
      text: {
        bg: [
          `Залата е пълна. Сядаш на единственото свободно място — до момиче с черна коса, вързана с молив, която рисува пикселни човечета в полето на тетрадката си.`,
          `@viki|Ако ще си просиш химикалка — нямам. Ако ще си просиш молив — той ми държи косата.`,
          `На катедрата излиза нисък мъж с пуловер на ромбове и чаша чай, на която пише „Nash happens“.`,
          `@neshev|Колеги. Добре дошли. Нека започнем с една истина, която ще ви преследва цял живот: всичко е игра. Изпитът е игра. Опашката в стола е игра. Любовта — о, любовта е особено интересна игра. Кой може да ми каже какво е игра?`
        ],
        en: [
          `The hall is full. You take the only free seat — next to a girl with black hair held up by a pencil, who is drawing pixel people in the margins of her notebook.`,
          `@viki|If you’re going to beg for a pen — I don’t have one. If you’re going to beg for a pencil — it’s holding my hair up.`,
          `A short man in an argyle sweater walks to the lectern holding a mug that says “Nash happens”.`,
          `@neshev|Colleagues. Welcome. Let us begin with a truth that will haunt you for life: everything is a game. An exam is a game. The canteen queue is a game. Love — oh, love is a particularly interesting game. Who can tell me what a game is?`
        ]
      },
      choices: [
        { text: { bg: 'Вдигаш ръка: „Ситуация, в която резултатът ми зависи и от решенията на другите?“', en: 'Raise your hand: “A situation where my outcome depends on other people’s decisions too?”' }, to: 'lecture2', effects: { knowledge: 4, social: 2 }, set: { raisedHand: true } },
        { text: { bg: 'Прошепваш на момичето: „Шахът. Монополи. Сесията.“', en: 'Whisper to the girl: “Chess. Monopoly. Exam season.”' }, to: 'lecture2', effects: { social: 5 } },
        { text: { bg: 'Мълчиш и пишеш всичко в тетрадката.', en: 'Stay quiet and write everything down.' }, to: 'lecture2', effects: { knowledge: 2 } }
      ]
    },

    lecture2: {
      type: 'story',
      scene: 'lecture',
      text: {
        bg: [
          `@neshev|Точно така. Игра е всяка ситуация, в която има поне двама <b>играчи</b>, всеки има избор — <b>стратегии</b> — и това, което получава всеки, неговата <b>печалба</b>, зависи от избора на всички. Запишете си го. Ще ви трябва на изпита. И в живота.`,
          `Момичето до теб спира да рисува. Поглежда те.`,
          `@viki|Вики. Пловдив, художествена гимназия. Записах информатика, защото искам да правя игри, а не само да ги рисувам. Ти?`
        ],
        en: [
          `@neshev|Exactly. A game is any situation with at least two <b>players</b>, each of whom has choices — <b>strategies</b> — and what each one gets, their <b>payoff</b>, depends on what everyone chooses. Write that down. You’ll need it for the exam. And for life.`,
          `The girl next to you stops drawing. She looks at you.`,
          `@viki|Viki. Plovdiv, art high school. I chose Computer Science because I want to make games, not just draw them. You?`
        ]
      },
      next: 'lesson1'
    },

    lesson1: {
      type: 'theory',
      scene: 'matrix',
      sceneData: { cells: [[[3, 3], [1, 0]], [[0, 1], [2, 2]]], hl: [[0, 0], [1, 1]] },
      title: { bg: 'Урок 1. Анатомия на една игра', en: 'Lesson 1. Anatomy of a game' },
      body: {
        bg: `
<p>Теорията на игрите изучава <b>стратегическо взаимодействие</b> — ситуации, в които най-добрият ти ход зависи от това какво ще направят другите. Основателите ѝ са Джон фон Нойман и Оскар Моргенщерн (1944), а Джон Наш ѝ дава най-известната идея — равновесието (1950).</p>
${key('Четирите елемента на всяка игра', `<ol>
<li><b>Играчи</b> — кой взима решения (хора, фирми, държави, ботове).</li>
<li><b>Стратегии</b> — какво може да избере всеки играч.</li>
<li><b>Печалби</b> (payoffs) — число, което показва колко му харесва всеки изход.</li>
<li><b>Информация</b> — какво знае всеки, когато избира.</li></ol>`)}
<p>Когато играчите избират <b>едновременно</b> (или без да знаят избора на другия), записваме играта в <b>нормална форма</b> — таблица, наречена <b>матрица на печалбите</b>. Редовете са стратегиите на Играч 1, колоните — на Играч 2. Във всяка клетка първото число е за Играч 1, второто — за Играч 2.</p>
${ex('Пример: Лекция или купон?', `<p>Ти и Кало решавате поотделно дали в четвъртък вечер да учите за домашното, или да отидете на купона на Боби. Ако учите заедно — научавате много (3 т.). Ако и двамата сте на купон — забавно, но нищо не учите (2 т.). Ако единият учи, а другият купонясва — ученето сам е скучно (1 т.), а купонът без приятел — още по-скучен (0 т.).</p>
${matrix({ rowName: 'Ти', colName: 'Кало', rows: ['Учиш', 'Купон'], cols: ['Учи', 'Купон'], cells: [[[3, 3], [1, 0]], [[0, 1], [2, 2]]] })}
<p>Числата не са пари — те са <i>предпочитания</i>. Важно е само кое е по-голямо.</p>`)}
<p>Една комбинация от стратегии — по една за всеки играч — се нарича <b>профил от стратегии</b>. Тук профилите са четири: клетките на таблицата.</p>`,
        en: `
<p>Game theory studies <b>strategic interaction</b> — situations where your best move depends on what others will do. Its founders are John von Neumann and Oskar Morgenstern (1944), and John Nash gave it its most famous idea — equilibrium (1950).</p>
${key('The four elements of every game', `<ol>
<li><b>Players</b> — who makes decisions (people, firms, countries, bots).</li>
<li><b>Strategies</b> — what each player can choose.</li>
<li><b>Payoffs</b> — a number showing how much each player likes each outcome.</li>
<li><b>Information</b> — what each player knows when choosing.</li></ol>`)}
<p>When players choose <b>simultaneously</b> (or without knowing the other’s choice), we write the game in <b>normal form</b> — a table called the <b>payoff matrix</b>. Rows are Player 1’s strategies, columns are Player 2’s. In each cell, the first number is Player 1’s payoff, the second is Player 2’s.</p>
${ex('Example: Lecture or party?', `<p>You and Kalo decide separately whether to study for the homework on Thursday night or go to Bobi’s party. Study together — you learn a lot (3 pts). Both at the party — fun, but you learn nothing (2 pts). If one studies and the other parties — studying alone is boring (1 pt), and partying without your friend is even worse (0 pts).</p>
${matrix({ rowName: 'You', colName: 'Kalo', rows: ['Study', 'Party'], cols: ['Study', 'Party'], cells: [[[3, 3], [1, 0]], [[0, 1], [2, 2]]] })}
<p>The numbers aren’t money — they are <i>preferences</i>. Only which one is bigger matters.</p>`)}
<p>A combination of strategies — one for each player — is called a <b>strategy profile</b>. Here there are four profiles: the cells of the table.</p>`
      },
      next: 'canteen'
    },

    canteen: {
      type: 'story',
      scene: 'campus',
      place: { bg: 'Столът на ФМИ', en: 'The faculty canteen' },
      text: {
        bg: [
          `След лекцията се озоваваш на една маса с Вики и Кало (ако още не се познавате — Вики ви запознава с думите „вие двамата изглеждате еднакво изгубени“). Супата е топла, баницата — легендарна.`,
          `@viki|Предлагам нещо. Нешев каза, че в края на годината има курсов проект. Аз рисувам. Кало пише код по-бързо, отколкото говори. А ти?`,
          `@kalo|Всеки екип има нужда от трети човек. Статистически.`
        ],
        en: [
          `After the lecture you end up at a table with Viki and Kalo (if you hadn’t met yet, Viki introduces you with “you two look equally lost”). The soup is warm, the banitsa — legendary.`,
          `@viki|Here’s an idea. Neshev said there’s a course project at the end of the year. I draw. Kalo writes code faster than he talks. What about you?`,
          `@kalo|Every team needs a third person. Statistically.`
        ]
      },
      choices: [
        { text: { bg: '„Аз измислям истории. Всяка игра има нужда от свят.“', en: '“I come up with stories. Every game needs a world.”' }, to: 'lesson2', effects: { social: 4, project: 3 }, set: { role: 'story' } },
        { text: { bg: '„Аз обичам системите — правила, баланс, числа.“', en: '“I love systems — rules, balance, numbers.”' }, to: 'lesson2', effects: { knowledge: 3, project: 3 }, set: { role: 'systems' } },
        { text: { bg: '„Свиря на китара. Игрите имат нужда от музика, нали?“', en: '“I play guitar. Games need music, right?”' }, to: 'lesson2', effects: { band: 8, social: 3 }, set: { role: 'music' } }
      ]
    },

    lesson2: {
      type: 'theory',
      scene: 'types',
      title: { bg: 'Урок 2. Какви игри има', en: 'Lesson 2. Kinds of games' },
      body: {
        bg: `
<p>Нешев обича класификациите. Ето основните „оси“, по които различаваме игрите:</p>
<ul class="pretty">
<li><b>Едновременни vs последователни.</b> Камък-ножица-хартия е едновременна; шахът — последователна (ходовете се редуват).</li>
<li><b>С нулева сума vs с ненулева сума.</b> При нулева сума печалбата на единия е точно загубата на другия (покер, футболен мач). При ненулева сума двамата могат заедно да спечелят или да загубят (търговия, групов проект).</li>
<li><b>Пълна vs непълна информация.</b> В шаха виждаш всичко. В покера не знаеш картите на другия.</li>
<li><b>Еднократни vs повторени.</b> Играеш ли веднъж с непознат, или всеки ден с един и същ съквартирант?</li>
<li><b>Кооперативни vs некооперативни.</b> Могат ли играчите да сключват обвързващи договори?</li>
</ul>
${key('Защо е важно?', '<p>Видът на играта подсказва кой инструмент да ползваш: матрица за едновременни игри, дърво за последователни, вероятности при непълна информация. Целият този курс е обиколка из тези инструменти.</p>')}
${ex('Бърза проверка', '<p>Футболен мач между Левски и ЦСКА е игра с <b>нулева сума</b> — ако единият печели, другият губи. А да си поделите таксито от Студентски град до центъра — с <b>ненулева</b>: и двамата пестите.</p>')}`,
        en: `
<p>Neshev loves classifications. Here are the main “axes” along which we distinguish games:</p>
<ul class="pretty">
<li><b>Simultaneous vs sequential.</b> Rock-paper-scissors is simultaneous; chess is sequential (players take turns).</li>
<li><b>Zero-sum vs non-zero-sum.</b> In zero-sum games one player’s gain is exactly the other’s loss (poker, a football match). In non-zero-sum games both can win or lose together (trade, a group project).</li>
<li><b>Perfect vs imperfect information.</b> In chess you see everything. In poker you don’t know the other player’s cards.</li>
<li><b>One-shot vs repeated.</b> Do you play once with a stranger, or every day with the same roommate?</li>
<li><b>Cooperative vs non-cooperative.</b> Can players sign binding agreements?</li>
</ul>
${key('Why does it matter?', '<p>The type of game tells you which tool to use: a matrix for simultaneous games, a tree for sequential ones, probabilities for imperfect information. This whole course is a tour of those tools.</p>')}
${ex('Quick check', '<p>A football derby is <b>zero-sum</b> — if one team wins, the other loses. Sharing a taxi from Studentski Grad to the city centre is <b>non-zero-sum</b>: you both save.</p>')}`
      },
      next: 'quiz1'
    },

    quiz1: {
      type: 'quiz',
      key: 'ch1',
      title: { bg: 'Тест: Основи', en: 'Quiz: Basics' },
      questions: [
        {
          q: { bg: 'Кое от изброените НЕ е елемент от описанието на игра?', en: 'Which of these is NOT part of describing a game?' },
          o: { bg: ['Играчи', 'Стратегии', 'Печалби', 'Цветът на дъската'], en: ['Players', 'Strategies', 'Payoffs', 'The colour of the board'] },
          a: 3,
          e: { bg: 'Играта се описва с играчи, стратегии, печалби и информация. Цветът на дъската е украса.', en: 'A game is described by players, strategies, payoffs and information. The board colour is decoration.' }
        },
        {
          q: { bg: 'В матрицата на печалбите клетката (2, 5) означава…', en: 'In a payoff matrix the cell (2, 5) means…' },
          o: { bg: ['Играч 1 получава 2, Играч 2 получава 5', 'Ред 2, колона 5', 'Общо 7 точки за отбора', 'Играч 2 получава 2'], en: ['Player 1 gets 2, Player 2 gets 5', 'Row 2, column 5', '7 points in total for the team', 'Player 2 gets 2'] },
          a: 0,
          e: { bg: 'По конвенция първото число е за играча на редовете, второто — за играча на колоните.', en: 'By convention the first number is for the row player, the second for the column player.' }
        },
        {
          q: { bg: 'Шахът е игра с…', en: 'Chess is a game of…' },
          o: { bg: ['Непълна информация', 'Пълна информация', 'Ненулева сума', 'Едновременни ходове'], en: ['Imperfect information', 'Perfect information', 'Non-zero sum', 'Simultaneous moves'] },
          a: 1,
          e: { bg: 'И двамата играчи виждат цялата дъска и всички предишни ходове.', en: 'Both players see the entire board and all previous moves.' }
        },
        {
          q: { bg: 'Групов курсов проект, в който всички получават една и съща оценка, е по-скоро игра…', en: 'A group project where everyone gets the same grade is more like a game…' },
          o: { bg: ['С нулева сума', 'С ненулева сума', 'Без играчи', 'Без стратегии'], en: ['Zero-sum', 'Non-zero-sum', 'With no players', 'With no strategies'] },
          a: 1,
          e: { bg: 'Ако проектът е добър, печелят всички; ако е лош — всички губят. Сумата не е постоянна.', en: 'If the project is good, everyone wins; if it’s bad, everyone loses. The total is not constant.' }
        }
      ],
      next: 'thursday'
    },

    thursday: {
      type: 'story',
      scene: 'dorm',
      place: { bg: 'Студентски град, блок 8 · Четвъртък', en: 'Studentski Grad, Block 8 · Thursday' },
      text: {
        bg: [
          `Съквартирантът ти Боби е от онези хора, които знаят кой прави купон във всеки блок, всяка вечер, до края на семестъра.`,
          `@bobi|Брат. Осми етаж. Тази вечер. Има DJ, има пица, има момичета от Философския. Ако не дойдеш, ще те мисля за мъртъв.`,
          `В същия момент телефонът ти светва. Кало: „Нешев даде първото домашно. В библиотеката съм. Вики идва след час.“`,
          `Матрицата от урока изведнъж вече не е абстрактна.`
        ],
        en: [
          `Your roommate Bobi is one of those people who knows who is throwing a party in which block, every night, until the end of the semester.`,
          `@bobi|Bro. Eighth floor. Tonight. There’s a DJ, there’s pizza, there are girls from the Philosophy faculty. If you don’t come, I’ll assume you’re dead.`,
          `At the same moment your phone lights up. Kalo: “Neshev posted the first homework. I’m at the library. Viki’s coming in an hour.”`,
          `The matrix from the lesson suddenly isn’t abstract any more.`
        ]
      },
      choices: [
        { text: { bg: 'Купонът на осмия. Живееш само веднъж.', en: 'The eighth-floor party. You only live once.' }, to: 'party', effects: { social: 6, energy: -10, love: 4 }, set: { party1: true } },
        { text: { bg: 'Библиотеката. Домашното няма да се реши само.', en: 'The library. The homework won’t solve itself.' }, to: 'library', effects: { knowledge: 5, social: 3, energy: -3 } },
        { text: { bg: 'Първо библиотеката, после купона. Защо не и двете?', en: 'Library first, party later. Why not both?' }, to: 'both', effects: { knowledge: 3, social: 4, energy: -15, love: 2 } }
      ]
    },

    party: {
      type: 'story',
      scene: 'party',
      text: {
        bg: [
          `Осмият етаж вибрира. Някой е залепил гирлянди на пожарния кран. В кухнята момиче със слушалки около врата и тениска на група, за която никой не е чувал, спори с DJ-я дали Pink Floyd е рок или философия.`,
          `@mira|И двете. Но ти пускаш само втората половина на „Comfortably Numb“, което е престъпление.`,
          `Тя те забелязва, защото си единственият, който се засмя. „Мира“, казва и ти подава ръка. „Математика, втори курс. И пея. Понякога.“`,
          `Прибираш се в три. Домашното стои неотворено.`
        ],
        en: [
          `The eighth floor is vibrating. Someone has taped fairy lights to the fire hydrant. In the kitchen, a girl with headphones around her neck and a T-shirt of a band nobody has heard of is arguing with the DJ about whether Pink Floyd is rock or philosophy.`,
          `@mira|Both. But you only play the second half of “Comfortably Numb”, which is a crime.`,
          `She notices you because you’re the only one who laughed. “Mira,” she says, offering her hand. “Maths, second year. And I sing. Sometimes.”`,
          `You get home at three. The homework remains unopened.`
        ]
      },
      next: 'task1'
    },

    library: {
      type: 'story',
      scene: 'library',
      text: {
        bg: [
          `Библиотеката на ФМИ е тиха като сървърно помещение в неделя. Кало е разпънал лаптоп, три тетрадки и пакет вафли „Морени“.`,
          `Вики идва след час, сяда, и с два щриха рисува на дъската матрицата от лекцията, но с пикселни човечета вместо числа. Кало се смее толкова силно, че библиотекарката ви поглежда.`,
          `@viki|Виж, ако някога направим игра, тя ще изглежда точно така. Теория — но красива.`,
          `За първи път от седмица се чувстваш на правилното място.`
        ],
        en: [
          `The faculty library is as quiet as a server room on a Sunday. Kalo has spread out a laptop, three notebooks and a pack of wafers.`,
          `Viki arrives an hour later, sits down and with two strokes draws the matrix from the lecture on the whiteboard — but with pixel people instead of numbers. Kalo laughs so hard the librarian glares at you.`,
          `@viki|Look, if we ever make a game, it’ll look exactly like this. Theory — but beautiful.`,
          `For the first time this week, you feel you’re in the right place.`
        ]
      },
      next: 'task1'
    },

    both: {
      type: 'story',
      scene: 'party',
      text: {
        bg: [
          `Решаваш домашното наполовина и се появяваш на купона в полунощ, когато пицата е свършила, а DJ-ят пуска „Comfortably Numb“ за трети път.`,
          `До хладилника момиче с тениска на непозната група те поглежда съчувствено: „Закъсня за всичко, нали?“ Казва, че се казва Мира и че пее. Понякога.`,
          `Прибираш се в три, изморен като след изпит. Стратегията „и двете“ звучеше добре на теория.`
        ],
        en: [
          `You solve half the homework and turn up at the party at midnight, when the pizza is gone and the DJ is playing “Comfortably Numb” for the third time.`,
          `By the fridge, a girl in a T-shirt of an unknown band looks at you sympathetically: “Late for everything, huh?” She says her name is Mira and that she sings. Sometimes.`,
          `You get home at three, as tired as after an exam. The “both” strategy sounded good in theory.`
        ]
      },
      next: 'task1'
    },

    task1: {
      type: 'task',
      key: 'ch1-profiles',
      title: { bg: 'Домашно №1 от проф. Нешев', en: 'Homework #1 from Prof. Neshev' },
      prompt: {
        bg: '<p>В една игра Играч 1 има <b>3</b> стратегии, а Играч 2 — <b>4</b> стратегии. Колко различни профила от стратегии (т.е. клетки в матрицата) има играта?</p>',
        en: '<p>In a game, Player 1 has <b>3</b> strategies and Player 2 has <b>4</b>. How many different strategy profiles (i.e. cells in the matrix) does the game have?</p>'
      },
      answer: { num: 12 },
      hint: { bg: 'Всеки ред се комбинира с всяка колона.', en: 'Every row combines with every column.' },
      solution: { bg: '3 × 4 = 12. Матрицата има 3 реда и 4 колони — 12 клетки, по една за всеки профил.', en: '3 × 4 = 12. The matrix has 3 rows and 4 columns — 12 cells, one per profile.' },
      next: 'end'
    },

    end: {
      type: 'end',
      scene: 'campus',
      summary: {
        bg: ['Играта има играчи, стратегии, печалби и информация.', 'Едновременните игри записваме като матрица на печалбите.', 'Игрите биват с нулева/ненулева сума, с пълна/непълна информация, еднократни/повторени.'],
        en: ['A game has players, strategies, payoffs and information.', 'Simultaneous games are written as a payoff matrix.', 'Games can be zero/non-zero sum, perfect/imperfect information, one-shot/repeated.']
      },
      teaser: { bg: 'Следва: един пожарогасител, една леля Стефка и най-известната дилема в науката.', en: 'Next: a fire extinguisher, Auntie Stefka and the most famous dilemma in science.' },
      next: 'ch2:start'
    }
  }
}
