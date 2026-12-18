import { matrix, key, ex } from './helpers'

export default {
  id: 'ch3',
  num: 3,
  color: '#00897b',
  icon: 'hub',
  scene: 'nash',
  ink: 'lecture',
  title: { bg: 'Равновесие', en: 'Equilibrium' },
  topic: { bg: 'Равновесие на Наш', en: 'Nash equilibrium' },
  topics: {
    bg: ['Най-добър отговор', 'Равновесие на Наш', 'Игри на координация', 'Фокални точки (Шелинг)', 'Битката на половете, Ловът на елени'],
    en: ['Best response', 'Nash equilibrium', 'Coordination games', 'Focal points (Schelling)', 'Battle of the sexes, Stag hunt']
  },
  nodes: {
    start: {
      type: 'story',
      scene: 'lecture',
      place: { bg: 'Зала 200 · Ноември', en: 'Room 200 · November' },
      text: {
        bg: [
          `Нешев влиза с необичайно широка усмивка и поставя на катедрата не чай, а флаер.`,
          `@neshev|Колеги, новина. През юни в София ще се проведе изложението за игри „Ниво“. Организаторите дават щанд на най-добрия студентски проект. Нашата катедра ще избере кой да ни представи. Курсовият ви проект може да бъде игра. Подчертавам — <i>може</i>.`,
          `Вики те сръгва толкова силно, че химикалката ти рисува черта през половин страница. Кало вече е отворил нов репозиторий в GitHub. Името му е „TODO-rename“.`
        ],
        en: [
          `Neshev walks in with an unusually wide smile and puts not tea but a flyer on the lectern.`,
          `@neshev|Colleagues, news. In June, Sofia will host the “Level” games expo. The organisers are giving a booth to the best student project. Our department will choose who represents us. Your course project may be a game. I stress — <i>may</i>.`,
          `Viki elbows you so hard that your pen draws a line across half a page. Kalo has already created a new GitHub repository. It is called “TODO-rename”.`
        ]
      },
      next: 'blackout'
    },

    blackout: {
      type: 'story',
      scene: 'campus',
      place: { bg: 'Студентски град · Събота', en: 'Studentski Grad · Saturday' },
      text: {
        bg: [
          `Уговаряте първата работна среща за събота следобед. Проблемът: в петък вечер в Студентски град спира токът, телефоните на тримата умират, а никой не е казал <i>къде</i> точно ще се видите.`,
          `Имате три варианта в главата: библиотеката на ФМИ, кафенето „При Мечо“ до блок 61, или… онзи автомат за кафе на втория етаж, където всичко започна.`,
          `Няма как да се чуете. Трябва да познаеш къде ще отидат другите двама.`
        ],
        en: [
          `You agree to meet on Saturday afternoon for the first work session. The problem: on Friday night the power goes out in Studentski Grad, all three phones die, and nobody said <i>where</i> exactly you’d meet.`,
          `Three options are in your head: the faculty library, the “Mecho’s” café by Block 61, or… that coffee machine on the second floor where it all began.`,
          `There’s no way to talk. You have to guess where the other two will go.`
        ]
      },
      choices: [
        { text: { bg: 'Библиотеката — логичното място за работа.', en: 'The library — the logical place to work.' }, to: 'meetLib', set: { meet: 'lib' } },
        { text: { bg: '„При Мечо“ — там има кафе и контакти.', en: '“Mecho’s” — coffee and power sockets.' }, to: 'meetCafe', set: { meet: 'cafe' } },
        { text: { bg: 'Автоматът за кафе. Там се запознахме.', en: 'The coffee machine. That’s where we met.' }, to: 'meetMachine', set: { meet: 'machine' } }
      ]
    },

    meetLib: {
      type: 'story',
      scene: 'library',
      text: {
        bg: [`Чакаш в библиотеката час и половина. Никой. Накрая Вики влиза задъхана: „Бяхме на автомата! Кало каза, че ти със сигурност ще се сетиш.“ Губите следобеда, но поне се смеете.`],
        en: [`You wait at the library for an hour and a half. No one. Finally Viki rushes in, out of breath: “We were at the coffee machine! Kalo said you’d definitely think of it.” You lose the afternoon, but at least you laugh about it.`]
      },
      onEnter: { energy: -5, project: 2 },
      next: 'lesson1'
    },
    meetCafe: {
      type: 'story',
      scene: 'campus',
      text: {
        bg: [`„При Мечо“ е пълно, но не и с твоите хора. След два чая и една баница тръгваш към ФМИ и ги намираш до автомата за кафе. „Къде беше?!“ Половин следобед — изгубен.`],
        en: [`“Mecho’s” is full — but not of your people. After two teas and a banitsa you head to the faculty and find them by the coffee machine. “Where were you?!” Half the afternoon — lost.`]
      },
      onEnter: { energy: -5, project: 2 },
      next: 'lesson1'
    },
    meetMachine: {
      type: 'story',
      scene: 'campus',
      achieve: 'focal',
      text: {
        bg: [
          `Стигаш до втория етаж. Кало вече е там. Две минути по-късно идва и Вики с три кафета.`,
          `@viki|Знаех си. Няма по-очевидно място.`,
          `@kalo|Това е точка на Шелинг. Нешев ще се разплаче от гордост.`,
          `Работите четири часа и излизате с първата идея за игра, нарисувана на салфетка.`
        ],
        en: [
          `You reach the second floor. Kalo is already there. Two minutes later Viki arrives with three coffees.`,
          `@viki|I knew it. There’s no more obvious place.`,
          `@kalo|That’s a Schelling point. Neshev will cry with pride.`,
          `You work for four hours and leave with the first game idea sketched on a napkin.`
        ]
      },
      onEnter: { project: 8, social: 5 },
      next: 'lesson1'
    },

    lesson1: {
      type: 'theory',
      scene: 'nash',
      title: { bg: 'Урок 5. Равновесие на Наш', en: 'Lesson 5. Nash equilibrium' },
      body: {
        bg: `
<p>Повечето игри нямат доминантни стратегии. Къде ще се срещнете зависи изцяло от това къде мислиш, че ще отидат другите. Трябва ни по-общо понятие.</p>
${key('Най-добър отговор', '<p>Стратегията ти е <b>най-добър отговор</b> на стратегиите на другите, ако ти носи най-висока печалба, при положение че те играят точно така.</p>')}
${key('Равновесие на Наш (1950)', '<p>Профил от стратегии, в който <b>всеки играч играе най-добър отговор на останалите</b>. С други думи — никой не може да спечели, ако единствено той промени стратегията си.</p>')}
<p><b>Метод на подчертаването.</b> За всяка колона подчертай най-голямото първо число (най-добрия отговор на Играч 1). За всеки ред подчертай най-голямото второ число (най-добрия отговор на Играч 2). Клетките с две подчертавания са равновесията.</p>
${ex('Срещата без телефони', `${matrix({ rowName: 'Ти', colName: 'Приятелите', rows: ['Библиотека', 'Кафене', 'Автомат'], cols: ['Библиотека', 'Кафене', 'Автомат'], cells: [[[2, 2], [0, 0], [0, 0]], [[0, 0], [2, 2], [0, 0]], [[0, 0], [0, 0], [3, 3]]], hl: [[0, 0], [1, 1], [2, 2]] })}
<p>Тук има <b>три равновесия</b> — всяко място, на което отидете всички. Теорията не казва кое ще стане. Томас Шелинг (Нобел 2005) забелязва, че хората често се координират около <b>фокална точка</b> — изход, който изпъква по някаква причина: традиция, симетрия, общ спомен. За вас — автоматът.</p>`)}
<p>Джон Наш доказва, че всяка игра с краен брой играчи и стратегии има поне едно равновесие (ако позволим смесени стратегии — за тях в следващата глава). Получава Нобелова награда за икономика през 1994 г.</p>`,
        en: `
<p>Most games have no dominant strategies. Where you’ll meet depends entirely on where you think the others will go. We need a more general idea.</p>
${key('Best response', '<p>Your strategy is a <b>best response</b> to the others’ strategies if it gives you the highest payoff, given that they play exactly that.</p>')}
${key('Nash equilibrium (1950)', '<p>A strategy profile in which <b>every player plays a best response to the others</b>. In other words — nobody gains by being the only one to change strategy.</p>')}
<p><b>The underline method.</b> For each column underline the largest first number (Player 1’s best response). For each row underline the largest second number (Player 2’s best response). Cells with two underlines are the equilibria.</p>
${ex('Meeting without phones', `${matrix({ rowName: 'You', colName: 'Friends', rows: ['Library', 'Café', 'Machine'], cols: ['Library', 'Café', 'Machine'], cells: [[[2, 2], [0, 0], [0, 0]], [[0, 0], [2, 2], [0, 0]], [[0, 0], [0, 0], [3, 3]]], hl: [[0, 0], [1, 1], [2, 2]] })}
<p>There are <b>three equilibria</b> here — any place where all of you go. Theory doesn’t say which will happen. Thomas Schelling (Nobel 2005) noticed that people often coordinate on a <b>focal point</b> — an outcome that stands out for some reason: tradition, symmetry, a shared memory. For you — the coffee machine.</p>`)}
<p>John Nash proved that every game with finitely many players and strategies has at least one equilibrium (if we allow mixed strategies — those come in the next chapter). He won the Nobel Prize in Economics in 1994.</p>`
      },
      next: 'band'
    },

    band: {
      type: 'story',
      scene: 'band',
      place: { bg: 'Мазето на блок 61', en: 'The basement of Block 61' },
      text: {
        bg: [
          `Във вторник вечер Мира те спира пред стола. Тениската е друга, но групата пак е непозната.`,
          `@mira|Ти си този, който се смя на шегата ми за Pink Floyd. Имам група — „Нулева сума“. Китаристът ни замина с Еразъм в Лисабон. Чух, че свириш.`,
          `Не знаеш откъде е чула. Подозираш Вики.`,
          `@mira|Репетираме в мазето на 61-ви, вторник и четвъртък. В петък имаме първи концерт. Идваш ли?`
        ],
        en: [
          `On Tuesday evening Mira stops you outside the canteen. A different T-shirt, but still an unknown band.`,
          `@mira|You’re the one who laughed at my Pink Floyd joke. I have a band — “Zero Sum”. Our guitarist left for Lisbon on Erasmus. I heard you play.`,
          `You don’t know where she heard that. You suspect Viki.`,
          `@mira|We rehearse in the basement of Block 61, Tuesdays and Thursdays. Our first gig is on Friday. Are you in?`
        ]
      },
      choices: [
        { text: { bg: '„Влизам. Кога е репетицията?“', en: '“I’m in. When’s rehearsal?”' }, to: 'lesson2', effects: { band: 15, love: 8, energy: -5 }, set: { inBand: true } },
        { text: { bg: '„Не мога да поема още нещо. Но ще дойда да ви слушам.“', en: '“I can’t take on anything else. But I’ll come and listen.”' }, to: 'lesson2', effects: { love: 5, project: 4 } },
        { text: { bg: '„Имам проект за изложението. Съжалявам.“', en: '“I have a project for the expo. Sorry.”' }, to: 'lesson2', effects: { project: 8, love: -2 } }
      ]
    },

    lesson2: {
      type: 'theory',
      scene: 'matrix',
      sceneData: { cells: [[[4, 4], [0, 2]], [[2, 0], [2, 2]]], hl: [[0, 0], [1, 1]] },
      title: { bg: 'Урок 6. Битката на половете и Ловът на елени', en: 'Lesson 6. Battle of the sexes and the Stag hunt' },
      body: {
        bg: `
<p>Две класически игри на координация, които ще срещаш постоянно.</p>
${ex('Битката на половете', `<p>Ти и Мира искате да прекарате петъка заедно. Тя предпочита концерта, ти — хакатона. Но най-лошото е да сте поотделно.</p>
${matrix({ rowName: 'Ти', colName: 'Мира', rows: ['Хакатон', 'Концерт'], cols: ['Хакатон', 'Концерт'], cells: [[[3, 2], [0, 0]], [[0, 0], [2, 3]]], hl: [[0, 0], [1, 1]] })}
<p>Две равновесия: и двамата на хакатона или и двамата на концерта. Всеки предпочита „своето“ равновесие — играта съчетава <b>координация и конфликт</b>. Който пръв обяви плана си (и е убедителен), обикновено печели.</p>`)}
${ex('Ловът на елени (Русо)', `<p>Двама ловци могат заедно да хванат елен (много месо) или всеки поотделно — заек (малко, но сигурно). Еленът се хваща само ако и двамата участват.</p>
${matrix({ rowName: 'Вики', colName: 'Ти', rows: ['Елен', 'Заек'], cols: ['Елен', 'Заек'], cells: [[[4, 4], [0, 2]], [[2, 0], [2, 2]]], hl: [[0, 0], [1, 1]] })}
<p>(Елен, Елен) е по-добро за всички, но е <b>рисковано</b> — ако другият се откаже, оставаш с нищо. (Заек, Заек) е сигурно. Това е играта на всеки екип: <b>голямата игра за изложението е еленът</b>. Малките странични неща — купони, лесни задачи — са зайците.</p>`)}
${key('Поука', '<p>Когато има няколко равновесия, решаващи са <b>доверието, комуникацията и очакванията</b>. Теорията на игрите обяснява защо добрият лидер, ясният план и общите ритуали имат значение.</p>')}`,
        en: `
<p>Two classic coordination games you’ll meet constantly.</p>
${ex('Battle of the sexes', `<p>You and Mira want to spend Friday together. She prefers the gig, you prefer the hackathon. But the worst is being apart.</p>
${matrix({ rowName: 'You', colName: 'Mira', rows: ['Hackathon', 'Gig'], cols: ['Hackathon', 'Gig'], cells: [[[3, 2], [0, 0]], [[0, 0], [2, 3]]], hl: [[0, 0], [1, 1]] })}
<p>Two equilibria: both at the hackathon or both at the gig. Each prefers “their own” equilibrium — the game mixes <b>coordination and conflict</b>. Whoever announces their plan first (convincingly) usually wins.</p>`)}
${ex('The stag hunt (Rousseau)', `<p>Two hunters can catch a stag together (lots of meat) or each catch a hare alone (little, but certain). The stag is caught only if both take part.</p>
${matrix({ rowName: 'Viki', colName: 'You', rows: ['Stag', 'Hare'], cols: ['Stag', 'Hare'], cells: [[[4, 4], [0, 2]], [[2, 0], [2, 2]]], hl: [[0, 0], [1, 1]] })}
<p>(Stag, Stag) is better for everyone, but <b>risky</b> — if the other gives up, you’re left with nothing. (Hare, Hare) is safe. This is the game of every team: <b>the big game for the expo is the stag</b>. The little distractions — parties, easy tasks — are the hares.</p>`)}
${key('Takeaway', '<p>When there are several equilibria, <b>trust, communication and expectations</b> decide. Game theory explains why a good leader, a clear plan and shared rituals matter.</p>')}`
      },
      next: 'lab'
    },

    lab: {
      type: 'lab',
      lab: 'nash',
      preset: 'stag',
      title: { bg: 'Лаборатория: Ловът на елени', en: 'Lab: The stag hunt' },
      intro: {
        bg: 'Двете светещи клетки са равновесията. Какво става, ако заекът стане по-ценен от 4? Пробвай.',
        en: 'The two glowing cells are the equilibria. What happens if the hare becomes worth more than 4? Try it.'
      },
      next: 'quiz'
    },

    quiz: {
      type: 'quiz',
      key: 'ch3',
      title: { bg: 'Тест: Равновесие', en: 'Quiz: Equilibrium' },
      questions: [
        {
          q: { bg: 'Профилът от стратегии е равновесие на Наш, ако…', en: 'A strategy profile is a Nash equilibrium if…' },
          o: { bg: ['дава най-голяма обща сума', 'никой не печели, ако сам промени стратегията си', 'всички играчи получават еднакво', 'е единственият изход на играта'], en: ['it gives the largest total', 'no one gains by changing strategy alone', 'all players get the same', 'it is the only outcome of the game'] },
          a: 1,
          e: { bg: 'Определението е за едностранни отклонения: всеки играе най-добър отговор.', en: 'The definition is about unilateral deviations: everyone plays a best response.' }
        },
        {
          q: { bg: 'Колко равновесия в чисти стратегии има Битката на половете?', en: 'How many pure-strategy equilibria does the Battle of the sexes have?' },
          o: { bg: ['0', '1', '2', '4'], en: ['0', '1', '2', '4'] },
          a: 2,
          e: { bg: '(Хакатон, Хакатон) и (Концерт, Концерт).', en: '(Hackathon, Hackathon) and (Gig, Gig).' }
        },
        {
          q: { bg: 'Фокалната точка (Шелинг) помага на играчите да…', en: 'A focal point (Schelling) helps players to…' },
          o: { bg: ['предадат другия', 'се координират без комуникация', 'намерят доминантна стратегия', 'избегнат равновесие'], en: ['betray the other', 'coordinate without communication', 'find a dominant strategy', 'avoid equilibrium'] },
          a: 1,
          e: { bg: 'Изход, който изпъква по естествен начин, става общото очакване.', en: 'An outcome that naturally stands out becomes the shared expectation.' }
        },
        {
          q: { bg: 'В Лова на елени (Елен, Елен)…', en: 'In the Stag hunt (Stag, Stag) is…' },
          o: { bg: ['не е равновесие', 'е равновесие, по-добро и за двамата, но рисковано', 'е строго доминантно', 'е най-лошият изход'], en: ['not an equilibrium', 'an equilibrium, better for both but risky', 'strictly dominant', 'the worst outcome'] },
          a: 1,
          e: { bg: 'То е Парето-по-добро, но изисква доверие, че другият няма да гони заека.', en: 'It is Pareto-better, but requires trust that the other won’t chase the hare.' }
        },
        {
          q: { bg: 'Всяко равновесие с доминантни стратегии е и равновесие на Наш.', en: 'Every dominant-strategy equilibrium is also a Nash equilibrium.' },
          o: { bg: ['Вярно', 'Невярно'], en: ['True', 'False'] },
          a: 0,
          e: { bg: 'Доминантната стратегия е най-добър отговор на всичко — значи и на стратегиите на другите.', en: 'A dominant strategy is a best response to everything — including the others’ strategies.' }
        }
      ],
      next: 'task'
    },

    task: {
      type: 'task',
      key: 'ch3-nash',
      title: { bg: 'Задача: Намери равновесието', en: 'Problem: Find the equilibrium' },
      prompt: {
        bg: `<p>Използвай метода на подчертаването. Коя клетка е равновесие на Наш?</p>
${matrix({ rowName: 'А', colName: 'Б', rows: ['Горе', 'Среда', 'Долу'], cols: ['Ляво', 'Център', 'Дясно'], cells: [[[4, 3], [5, 1], [6, 2]], [[2, 1], [8, 4], [3, 6]], [[3, 0], [9, 6], [2, 8]]] })}`,
        en: `<p>Use the underline method. Which cell is a Nash equilibrium?</p>
${matrix({ rowName: 'A', colName: 'B', rows: ['Top', 'Middle', 'Bottom'], cols: ['Left', 'Centre', 'Right'], cells: [[[4, 3], [5, 1], [6, 2]], [[2, 1], [8, 4], [3, 6]], [[3, 0], [9, 6], [2, 8]]] })}`
      },
      options: {
        bg: ['(Горе, Ляво)', '(Среда, Център)', '(Долу, Център)', '(Долу, Дясно)'],
        en: ['(Top, Left)', '(Middle, Centre)', '(Bottom, Centre)', '(Bottom, Right)']
      },
      answer: { option: 0 },
      hint: { bg: 'Най-добрите отговори на А: Ляво→Горе, Център→Долу, Дясно→Горе. Сега провери Б.', en: 'A’s best responses: Left→Top, Centre→Bottom, Right→Top. Now check B.' },
      solution: {
        bg: 'Най-добри отговори на Б: Горе→Ляво (3), Среда→Дясно (6), Долу→Дясно (8). Пресечната точка с тези на А е само (Горе, Ляво) с печалби (4, 3). Забележи: (Долу, Център) дава 9 и 6, но Б би избягал в Дясно за 8.',
        en: 'B’s best responses: Top→Left (3), Middle→Right (6), Bottom→Right (8). The only overlap with A’s is (Top, Left) with payoffs (4, 3). Note: (Bottom, Centre) gives 9 and 6, but B would switch to Right for 8.'
      },
      next: 'genre'
    },

    genre: {
      type: 'story',
      scene: 'campus',
      text: {
        bg: [
          `В петък вечер тримата седите на стъпалата пред Ректората. Ако си в групата, концертът е след два часа и пръстите ти треперят. Вики разгръща тетрадката.`,
          `@viki|Време е да решим каква игра правим. Гласуваме.`,
          `@kalo|Всяко гласуване е игра. Но добре.`
        ],
        en: [
          `On Friday evening the three of you sit on the steps of the university rectorate. If you’re in the band, the gig is in two hours and your fingers are shaking. Viki opens her notebook.`,
          `@viki|Time to decide what game we’re making. We vote.`,
          `@kalo|Every vote is a game. But fine.`
        ]
      },
      choices: [
        { text: { bg: 'Стратегическа игра с карти за студентския живот.', en: 'A strategic card game about student life.' }, to: 'end', effects: { project: 5 }, set: { genre: 'cards' } },
        { text: { bg: 'Кооперативна пъзел-игра, в която двама играчи трябва да си вярват.', en: 'A co-op puzzle game where two players must trust each other.' }, to: 'end', effects: { project: 5, social: 3 }, set: { genre: 'coop' } },
        { text: { bg: 'Ритъм-игра за рок група, която се бори за сцената.', en: 'A rhythm game about a rock band fighting for the stage.' }, to: 'end', effects: { project: 5, band: 5 }, set: { genre: 'rhythm' } }
      ]
    },

    end: {
      type: 'end',
      scene: 'nash',
      summary: {
        bg: ['Равновесие на Наш: всеки играе най-добър отговор на другите.', 'Една игра може да има няколко равновесия — тогава решават очакванията и фокалните точки.', 'Ловът на елени: голямата обща цел е по-добра, но изисква доверие.'],
        en: ['Nash equilibrium: everyone plays a best response to the others.', 'A game can have several equilibria — then expectations and focal points decide.', 'Stag hunt: the big shared goal is better, but needs trust.']
      },
      teaser: { bg: 'Следва: първият концерт, камък-ножица-хартия и защо понякога трябва да хвърлиш зар.', en: 'Next: the first gig, rock-paper-scissors and why sometimes you should roll a die.' },
      next: 'ch4:start'
    }
  }
}
