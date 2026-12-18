import { key, ex } from './helpers'

const epilogue = [
  {
    if: s => s.stats.love >= 35 && s.flags.dated,
    bg: '<b>Мира.</b> На последната вечер на изложението „Нулева сума“ свири „Равновесие“ пред щанда. На втория припев Мира те дърпа на сцената. После, в тишината след аплодисментите, те целува. „Това“, казва тя, „е първата игра с ненулева сума, която групата печели.“',
    en: '<b>Mira.</b> On the expo’s last evening “Zero Sum” plays “Equilibrium” in front of the booth. On the second chorus Mira pulls you on stage. Afterwards, in the hush after the applause, she kisses you. “That,” she says, “is the first non-zero-sum game the band has ever won.”',
    achieve: 'heart'
  },
  {
    if: s => s.stats.love >= 15 && !(s.stats.love >= 35 && s.flags.dated),
    bg: '<b>Мира.</b> Тя идва на щанда в последния ден, играе три рунда и печели и трите. „Ще ме научиш ли на смесени стратегии това лято?“ Знаеш, че това не е въпрос за смесени стратегии.',
    en: '<b>Mira.</b> She comes to the booth on the last day, plays three rounds and wins all three. “Will you teach me mixed strategies this summer?” You know it isn’t a question about mixed strategies.'
  },
  {
    if: s => s.stats.love < 15,
    bg: '<b>Мира.</b> Виждаш я в тълпата веднъж — маха ти отдалеч. Някои игри просто не се изиграват. Но лятото е дълго.',
    en: '<b>Mira.</b> You spot her in the crowd once — she waves from afar. Some games just don’t get played. But summer is long.'
  },
  {
    if: s => s.flags.betrayedKalo,
    bg: '<b>Кало.</b> На изложението той ти подава кафе и казва: „Знаеш ли, че ти простих още след първата седмица? Око за око, но прощаващо.“',
    en: '<b>Kalo.</b> At the expo he hands you a coffee and says: “You know I forgave you after the first week? Tit for Tat, but forgiving.”'
  },
  {
    if: s => !s.flags.betrayedKalo,
    bg: '<b>Кало.</b> Решава задача от състезанието по програмиране на телефона си между двама посетители и я праща на Нешев с надпис „от щанда“.',
    en: '<b>Kalo.</b> Solves a competitive-programming problem on his phone between two visitors and sends it to Neshev captioned “from the booth”.'
  },
  {
    if: () => true,
    bg: '<b>Вики.</b> Тетрадката с „ЕКИПЪТ“ е пълна. Тя купува нова и пише на първата страница: „ЕКИПЪТ. Сезон 2.“',
    en: '<b>Viki.</b> The notebook marked “THE TEAM” is full. She buys a new one and writes on the first page: “THE TEAM. Season 2.”'
  },
  {
    if: s => s.stats.band >= 30,
    bg: '<b>„Нулева сума“.</b> Бай Жоро ви предлага лятно турне по Черноморието. Шейсет на четирийсет. Бирата — безплатна.',
    en: '<b>“Zero Sum”.</b> Uncle Zhoro offers you a summer tour of the Black Sea coast. Sixty-forty. Free beer.'
  },
  {
    if: () => true,
    bg: '<b>Нешев.</b> Минава последен, играе „{game}“ четиридесет минути без да проговори и накрая казва само: „Равновесието е намерено. Сега го нарушете — следващата година.“',
    en: '<b>Neshev.</b> Comes by last, plays “{game}” for forty minutes without a word and finally says only: “Equilibrium found. Now break it — next year.”'
  }
]

export default {
  id: 'ch8',
  num: 8,
  color: '#d81b60',
  icon: 'storefront',
  scene: 'ev',
  ink: 'expo',
  title: { bg: 'Изложението', en: 'The Expo' },
  topic: { bg: 'Финал и голям изпит', en: 'Finale and final exam' },
  topics: {
    bg: ['Решения при несигурност', 'Очаквана стойност и риск', 'Големият изпит', 'Твоят край'],
    en: ['Decisions under uncertainty', 'Expected value and risk', 'The final exam', 'Your ending']
  },
  nodes: {
    start: {
      type: 'story',
      scene: 'expo',
      place: { bg: 'Изложение „Ниво“, София · Юни', en: '“Level” expo, Sofia · June' },
      achieve: 'expo',
      text: {
        bg: [
          `Залата е огромна и шумна, пълна с екрани, косплей и миризма на пуканки. Щандът ви е {booth}. Над него виси банер, който Вики рисува три нощи: „{game}“, с трите пикселни човечета от тетрадката.`,
          `В първия час никой не спира. Във втория — един. В третия има опашка. Дете на десет години играе петнадесет минути, а после дърпа баща си: „Тате, тате, този път ще ти докажа, че не бива винаги да играеш камък!“`,
          `Кало те гледа. „Чу ли? Научихме дете на смесени стратегии.“`
        ],
        en: [
          `The hall is huge and loud, full of screens, cosplay and the smell of popcorn. Your booth is {booth}. Above it hangs a banner Viki painted over three nights: “{game}”, with the three pixel people from the notebook.`,
          `In the first hour nobody stops. In the second — one person. By the third there’s a queue. A ten-year-old plays for fifteen minutes, then drags over his dad: “Dad, Dad, this time I’ll prove you shouldn’t always play rock!”`,
          `Kalo looks at you. “Did you hear that? We taught a kid mixed strategies.”`
        ]
      },
      next: 'publisher'
    },

    publisher: {
      type: 'story',
      scene: 'expo',
      text: {
        bg: [
          `На втория ден при щанда идва жена с визитка на софийското студио „Балкан Пиксел“.`,
          `@rep|Деси. Играхме я в офиса снощи — до два часа. Имам две предложения. Първо: 5000 лева сега и правата са наши. Второ: развиваме я заедно, вие оставате автори и получавате 20% от приходите. Може да е нищо. Може да е много. Имате време до утре.`,
          `Вечерта тримата сядате на стъпалата пред залата. Вики пресмята. Кало пресмята по-бързо. Ти се сещаш за урока, който не сте имали — но знаеш как ще звучи.`
        ],
        en: [
          `On the second day a woman with a business card from the Sofia studio “Balkan Pixel” comes to the booth.`,
          `@rep|Desi. We played it at the office last night — until two a.m. I have two offers. One: 5,000 leva now and the rights are ours. Two: we develop it together, you stay the authors and get 20% of revenue. Could be nothing. Could be a lot. You have until tomorrow.`,
          `That evening the three of you sit on the steps outside the hall. Viki calculates. Kalo calculates faster. You recall a lesson you never had — but you know how it would go.`
        ]
      },
      next: 'lesson'
    },

    lesson: {
      type: 'theory',
      scene: 'ev',
      title: { bg: 'Урок 15. Решения при несигурност', en: 'Lesson 15. Decisions under uncertainty' },
      body: {
        bg: `
<p>Изборът на Деси не е игра срещу съперник, а срещу „природата“ — несигурното бъдеще. Инструментът е познат от смесените стратегии: <b>очаквана стойност</b>.</p>
${ex('Сметката на Кало', `<p>Да кажем, че играта ще донесе общ приход:</p>
<ul class="pretty"><li>0 лв с вероятност 0.5 (провал)</li><li>20 000 лв с вероятност 0.4 (скромен успех)</li><li>150 000 лв с вероятност 0.1 (хит)</li></ul>
<p>Очакван приход: 0·0.5 + 20 000·0.4 + 150 000·0.1 = 23 000 лв. Вашите 20%: <b>4 600 лв</b> — малко под сигурните 5 000.</p>`)}
${key('Риск и предпочитания', '<p>Очакваната стойност не е всичко. Повечето хора са <b>несклонни към риск</b>: сигурни 5000 им харесват повече от лотария със същата средна стойност. Но има и неща извън числата: авторство, контрол, репутация, бъдещи игри. Добрият модел ги включва в печалбите.</p>')}
<p>И още нещо: Деси също играе. Фактът, че предлага 5000 веднага, е <b>сигнал</b> — тя вероятно смята, че играта струва повече. Информацията, скрита в хода на другия, също е част от теорията на игрите.</p>`,
        en: `
<p>Desi’s choice is not a game against an opponent but against “nature” — the uncertain future. The tool is familiar from mixed strategies: <b>expected value</b>.</p>
${ex('Kalo’s calculation', `<p>Suppose the game will bring total revenue of:</p>
<ul class="pretty"><li>0 leva with probability 0.5 (flop)</li><li>20,000 leva with probability 0.4 (modest success)</li><li>150,000 leva with probability 0.1 (hit)</li></ul>
<p>Expected revenue: 0·0.5 + 20,000·0.4 + 150,000·0.1 = 23,000 leva. Your 20%: <b>4,600 leva</b> — a little below the certain 5,000.</p>`)}
${key('Risk and preferences', '<p>Expected value isn’t everything. Most people are <b>risk-averse</b>: a certain 5,000 appeals more than a lottery with the same average. But there are things beyond numbers: authorship, control, reputation, future games. A good model puts them into the payoffs.</p>')}
<p>And one more thing: Desi is playing too. The fact she offers 5,000 straight away is a <b>signal</b> — she probably thinks the game is worth more. Information hidden in the other player’s move is also part of game theory.</p>`
      },
      next: 'deal'
    },

    deal: {
      type: 'story',
      scene: 'expo',
      text: {
        bg: [`Сутринта Деси се връща. Вики и Кало те гледат — решихте, че последната дума е твоя.`],
        en: [`In the morning Desi returns. Viki and Kalo look at you — you agreed the final word is yours.`]
      },
      choices: [
        { text: { bg: '„Взимаме 5000. Сигурното е сигурно — и ще направим следващата игра.“', en: '“We’ll take the 5,000. A sure thing is a sure thing — and we’ll make the next game.”' }, to: 'challenge', effects: { energy: 10, social: 3 }, set: { deal: 'cash' } },
        { text: { bg: '„Процентът. Вярваме в играта — и искаме да останем нейни автори.“', en: '“The percentage. We believe in the game — and we want to stay its authors.”' }, to: 'challenge', effects: { project: 8 }, set: { deal: 'share' } },
        { text: { bg: '„Вашата оферта е сигнал. Предлагаме: 2000 сега и 25%.“', en: '“Your offer is a signal. We propose: 2,000 now and 25%.”' }, to: 'challenge', effects: { project: 6, knowledge: 4 }, set: { deal: 'mix' } }
      ]
    },

    challenge: {
      type: 'story',
      scene: 'expo',
      text: {
        bg: [
          `Следобед на щанда се появява Нешев. С чаша „Nash happens“ и купчина листове.`,
          `@neshev|Организаторите ме помолиха да проведа „Предизвикателството на теорията на игрите“ на главната сцена. Публиката гласува за наградата на изложението след него. Отборът, който го решава, ще бъде вашият. Пред триста души. Без подсказки. Готови ли сте, колега?`
        ],
        en: [
          `In the afternoon Neshev appears at the booth. With his “Nash happens” mug and a stack of papers.`,
          `@neshev|The organisers asked me to run the “Game Theory Challenge” on the main stage. The audience votes for the expo award right after. The team solving it will be yours. In front of three hundred people. No hints. Ready, colleague?`
        ]
      },
      next: 'final'
    },

    final: {
      type: 'quiz',
      key: 'final',
      final: true,
      title: { bg: 'Предизвикателството на теорията на игрите', en: 'The Game Theory Challenge' },
      questions: [
        {
          q: { bg: 'Две фирми и двете имат строго доминантна стратегия „ниска цена“, но (висока, висока) е по-добро за двете. Каква игра е това?', en: 'Two firms both have a strictly dominant strategy “low price”, but (high, high) is better for both. What game is this?' },
          o: { bg: ['Лов на елени', 'Дилема на затворника', 'Битка на половете', 'Ези или тура'], en: ['Stag hunt', 'Prisoner’s dilemma', 'Battle of the sexes', 'Matching pennies'] },
          a: 1,
          e: { bg: 'Доминантна стратегия + по-лош общ резултат = дилема на затворника.', en: 'Dominant strategy + worse collective result = prisoner’s dilemma.' }
        },
        {
          q: { bg: 'Коя игра има две равновесия в чисти стратегии, едното от които е по-добро, но по-рисковано?', en: 'Which game has two pure equilibria, one better but riskier?' },
          o: { bg: ['Лов на елени', 'Дилема на затворника', 'Камък-ножица-хартия', 'Ултиматум'], en: ['Stag hunt', 'Prisoner’s dilemma', 'Rock-paper-scissors', 'Ultimatum'] },
          a: 0,
          e: { bg: '(Елен, Елен) е по-добро, (Заек, Заек) е по-безопасно.', en: '(Stag, Stag) is better, (Hare, Hare) is safer.' }
        },
        {
          q: { bg: 'В смесено равновесие вероятностите на Играч 1 се определят така, че…', en: 'In a mixed equilibrium Player 1’s probabilities are set so that…' },
          o: { bg: ['Играч 1 да е безразличен', 'Играч 2 да е безразличен', 'сумата да е нула', 'Играч 1 да печели максимално'], en: ['Player 1 is indifferent', 'Player 2 is indifferent', 'the sum is zero', 'Player 1 wins the most'] },
          a: 1,
          e: { bg: 'Твоята смес прави другия безразличен — принципът на безразличието.', en: 'Your mix makes the other indifferent — the indifference principle.' }
        },
        {
          q: { bg: 'Обратната индукция елиминира…', en: 'Backward induction eliminates…' },
          o: { bg: ['смесените стратегии', 'празните заплахи', 'всички равновесия', 'първия ход'], en: ['mixed strategies', 'empty threats', 'all equilibria', 'the first move'] },
          a: 1,
          e: { bg: 'Тя изисква рационалност във всяка подигра.', en: 'It requires rationality in every subgame.' }
        },
        {
          q: { bg: 'Сътрудничеството в безкрайно повторената дилема е възможно, когато…', en: 'Cooperation in the infinitely repeated dilemma is possible when…' },
          o: { bg: ['δ е достатъчно голямо', 'δ = 0', 'играта има известен край', 'играчите не помнят историята'], en: ['δ is large enough', 'δ = 0', 'the game has a known end', 'players don’t remember the history'] },
          a: 0,
          e: { bg: 'Бъдещето трябва да тежи достатъчно.', en: 'The future must weigh enough.' }
        },
        {
          q: { bg: 'В търг на Викри печелившият плаща…', en: 'In a Vickrey auction the winner pays…' },
          o: { bg: ['своята оферта', 'втората най-висока оферта', 'средната оферта', 'нищо'], en: ['their own bid', 'the second-highest bid', 'the average bid', 'nothing'] },
          a: 1,
          e: { bg: 'Затова честното наддаване е доминантно.', en: 'That’s why bidding truthfully is dominant.' }
        },
        {
          q: { bg: 'Лотария дава 0 с вероятност 0.5 и 100 с вероятност 0.5. Несклонен към риска човек ще предпочете пред нея…', en: 'A lottery gives 0 with probability 0.5 and 100 with probability 0.5. A risk-averse person will prefer over it…' },
          o: { bg: ['сигурни 50', 'лотария 0 или 200 с равни шансове', 'сигурни 10', 'нищо'], en: ['a certain 50', 'a lottery of 0 or 200 with equal odds', 'a certain 10', 'nothing'] },
          a: 0,
          e: { bg: 'Същата очаквана стойност, нулев риск.', en: 'Same expected value, zero risk.' }
        }
      ],
      next: 'award'
    },

    award: {
      type: 'branch',
      cases: [
        { if: s => s.stats.project >= 70 && (s.quiz.final?.score || 0) >= 5 && s.stats.knowledge >= 55, to: 'endingGold' },
        { if: s => s.stats.project >= 45 || (s.quiz.final?.score || 0) >= 5, to: 'endingSilver' }
      ],
      else: 'endingBronze'
    },

    endingGold: {
      type: 'ending',
      scene: 'trophy',
      tier: 'gold',
      achieve: 'champion',
      title: { bg: 'Наградата на публиката', en: 'The Audience Award' },
      text: {
        bg: [
          `Отговаряте на всеки въпрос на Нешев. На последния публиката вече скандира. Когато обявяват победителя в гласуването, водещата дори не довършва изречението — залата вече ръкопляска.`,
          `<b>„{game}“</b> печели Наградата на публиката на „Ниво“. Трима първокурсници от Студентски град, които преди девет месеца не можеха да намерят зала 200.`,
          `Нешев се качва на сцената, взима микрофона и казва: „Всичко е игра, колеги. Но някои игри си струва да бъдат спечелени заедно.“`
        ],
        en: [
          `You answer every one of Neshev’s questions. By the last, the audience is chanting. When the vote winner is announced, the host doesn’t even finish the sentence — the hall is already applauding.`,
          `<b>“{game}”</b> wins the Audience Award at “Level”. Three freshers from Studentski Grad who, nine months ago, couldn’t find room 200.`,
          `Neshev climbs on stage, takes the microphone and says: “Everything is a game, colleagues. But some games are worth winning together.”`
        ]
      },
      epilogue
    },
    endingSilver: {
      type: 'ending',
      scene: 'expo',
      tier: 'silver',
      title: { bg: 'Опашката до щанда', en: 'The queue at the booth' },
      text: {
        bg: [
          `Наградата отива при студио с три години опит и бюджет. Но вашата опашка е най-дългата в залата до последния час на изложението.`,
          `Трима журналисти пишат за „{game}“. Един блогър я нарича „най-умната инди игра на годината, направена от хора, които още нямат диплома“.`,
          `Нешев ви намира, докато събирате щанда. „Наградите са фокални точки“, казва. „Но не са равновесие. Равновесието е, че следващата година ще сте тук пак.“`
        ],
        en: [
          `The award goes to a studio with three years of experience and a budget. But your queue is the longest in the hall until the expo’s final hour.`,
          `Three journalists write about “{game}”. A blogger calls it “the smartest indie game of the year, made by people who don’t even have a degree yet”.`,
          `Neshev finds you as you pack up the booth. “Awards are focal points,” he says. “But they’re not an equilibrium. The equilibrium is that you’ll be here again next year.”`
        ]
      },
      epilogue
    },
    endingBronze: {
      type: 'ending',
      scene: 'expo',
      tier: 'bronze',
      title: { bg: 'Ниво 1', en: 'Level 1' },
      text: {
        bg: [
          `Демото забива на второто ниво точно когато Нешев е на сцената. Публиката е учтива. Наградата отива другаде.`,
          `Вечерта, на стъпалата пред залата, никой не говори дълго. После Вики изважда тетрадката: „Списък с бъгове. И списък с неща, които научихме.“ Вторият е по-дълъг.`,
          `Кало казва: „Това беше рунд едно. Играта е повторена. Бъдещето тежи.“ И за първи път разбираш напълно какво значи δ.`
        ],
        en: [
          `The demo crashes on level two exactly while Neshev is on stage. The audience is polite. The award goes elsewhere.`,
          `That evening, on the steps outside the hall, nobody speaks for a long time. Then Viki takes out the notebook: “A list of bugs. And a list of things we learned.” The second one is longer.`,
          `Kalo says: “That was round one. The game is repeated. The future matters.” And for the first time you fully understand what δ means.`
        ]
      },
      epilogue
    }
  }
}
