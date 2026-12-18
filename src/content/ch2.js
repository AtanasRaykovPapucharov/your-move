import { matrix, key, ex, warn } from './helpers'

const pdBg = matrix({ rowName: 'Ти', colName: 'Кало', rows: ['Мълчиш', 'Обвиняваш'], cols: ['Мълчи', 'Обвинява'], cells: [[[-1, -1], [-10, 0]], [[0, -10], [-5, -5]]], hl: [[1, 1]] })
const pdEn = matrix({ rowName: 'You', colName: 'Kalo', rows: ['Silent', 'Blame'], cols: ['Silent', 'Blame'], cells: [[[-1, -1], [-10, 0]], [[0, -10], [-5, -5]]], hl: [[1, 1]] })

export default {
  id: 'ch2',
  num: 2,
  color: '#e53935',
  icon: 'gavel',
  scene: 'matrix',
  ink: 'prisoners',
  title: { bg: 'Дилемата на затворника', en: 'The Prisoner’s Dilemma' },
  topic: { bg: 'Доминантни стратегии', en: 'Dominant strategies' },
  topics: {
    bg: ['Дилемата на затворника', 'Доминантни и доминирани стратегии', 'Парето оптималност', 'Свободният ездач'],
    en: ['The prisoner’s dilemma', 'Dominant and dominated strategies', 'Pareto optimality', 'The free rider']
  },
  nodes: {
    start: {
      type: 'story',
      scene: 'dorm',
      place: { bg: 'Блок 8 · Петък, 02:47', en: 'Block 8 · Friday, 02:47' },
      text: {
        bg: [
          `Още един купон на Боби. Този път стигате до коридора на шестия етаж, където има пожарогасител, който — по думите на Кало — „просто стои там и предизвиква“.`,
          `@kalo|Обзалагам се, че не можеш да угасиш свещта от другия край на коридора.`,
          `Можеш. Само дето пожарогасителят не спира. Десет секунди по-късно коридорът изглежда като Витоша през януари, а вие двамата бягате, смеейки се като идиоти.`,
          `На сутринта под вратата ви има две бележки. Еднакви. „Явете се при домакина. Поотделно. 10:00.“`
        ],
        en: [
          `Another of Bobi’s parties. This time you end up in the sixth-floor corridor, where there is a fire extinguisher that — according to Kalo — “is just standing there, provoking us”.`,
          `@kalo|Bet you can’t put out that candle from the other end of the corridor.`,
          `You can. The trouble is, the extinguisher doesn’t stop. Ten seconds later the corridor looks like Vitosha mountain in January, and the two of you are running away, laughing like idiots.`,
          `In the morning there are two notes under your doors. Identical. “Report to the building manager. Separately. 10:00.”`
        ]
      },
      next: 'stefka'
    },

    stefka: {
      type: 'story',
      scene: 'prisoners',
      place: { bg: 'Кабинетът на домакина', en: 'The building manager’s office' },
      text: {
        bg: [
          `Леля Стефка е домакин на блок 8 от времето, когато компютрите са били с размер на гардероб. Тя е виждала всичко. Кало е в съседната стая. Не можете да говорите.`,
          `@stefka|Слушай сега, моето момче. Знам, че сте били двамата. Ама не знам кой е почнал. Предлагам ти сделка.`,
          `@stefka|Ако ми кажеш, че е бил той, а той мълчи — ти си чист, а той чисти мазето цял месец и пращам писмо в деканата. Ако мълчите и двамата — по едно предупреждение и толкоз. Ако се наклепате един друг — и двамата по две седмици в мазето. Същото предложение направих и на другарчето ти.`,
          `Тя се усмихва. Имаш чувството, че е чела фон Нойман.`
        ],
        en: [
          `Auntie Stefka has managed Block 8 since computers were the size of wardrobes. She has seen everything. Kalo is in the next room. You can’t talk.`,
          `@stefka|Listen here, my boy. I know it was the two of you. But I don’t know who started it. I’m offering you a deal.`,
          `@stefka|If you tell me it was him, and he keeps quiet — you’re clean, and he scrubs the basement for a month and I write to the dean. If you both keep quiet — one warning each, that’s it. If you rat each other out — two weeks in the basement for both. I made your little friend the same offer.`,
          `She smiles. You get the feeling she has read von Neumann.`
        ]
      },
      next: 'lesson1'
    },

    lesson1: {
      type: 'theory',
      scene: 'matrix',
      title: { bg: 'Урок 3. Дилемата на затворника', en: 'Lesson 3. The prisoner’s dilemma' },
      body: {
        bg: `
<p>През 1950 г. Мерил Флъд и Мелвин Дрешър от корпорация RAND провеждат експеримент, а Албърт Тъкър му дава историята с двамата затворници. Оттогава това е най-изучаваната игра в света. Ето вашата версия (числата са „седмици неприятности“ със знак минус):</p>
${pdBg}
${key('Разсъждението на рационалния играч', `<p>„Ако Кало мълчи: ако мълча, получавам −1; ако го обвиня — 0. По-добре да обвиня.<br>Ако Кало ме обвинява: ако мълча — −10; ако обвиня — −5. Пак по-добре да обвиня.“</p><p>Каквото и да направи другият, <b>обвинението е по-добро</b>. Казваме, че „Обвинявам“ е <b>строго доминантна стратегия</b>.</p>`)}
<p>Кало разсъждава по същия начин. Резултатът: <b>и двамата обвиняват</b> и получават (−5, −5). А можеха да получат (−1, −1), ако бяха мълчали!</p>
${warn('Парадоксът', '<p>Индивидуалната рационалност води до колективно лош резултат. Изходът (−1, −1) е по-добър и за двамата — казваме, че (−5, −5) <b>не е Парето оптимален</b>.</p>')}`,
        en: `
<p>In 1950 Merrill Flood and Melvin Dresher at the RAND Corporation ran an experiment, and Albert Tucker gave it the story about two prisoners. It has been the world’s most studied game ever since. Here is your version (numbers are “weeks of trouble” with a minus sign):</p>
${pdEn}
${key('How a rational player reasons', `<p>“If Kalo stays silent: if I stay silent I get −1; if I blame him — 0. Better to blame.<br>If Kalo blames me: silent gives −10; blaming gives −5. Still better to blame.”</p><p>Whatever the other does, <b>blaming is better</b>. We say “Blame” is a <b>strictly dominant strategy</b>.</p>`)}
<p>Kalo reasons the same way. The result: <b>both blame</b> and get (−5, −5). They could have had (−1, −1) by staying silent!</p>
${warn('The paradox', '<p>Individual rationality leads to a collectively bad outcome. (−1, −1) is better for both — we say (−5, −5) is <b>not Pareto optimal</b>.</p>')}`
      },
      next: 'decide'
    },

    decide: {
      type: 'story',
      scene: 'prisoners',
      text: {
        bg: [
          `Леля Стефка чака. Часовникът на стената тиктака. Мислиш си за Кало в съседната стая — за автомата за кафе, за вафлите в библиотеката, за това колко силно се смееше снощи.`,
          `Теорията казва едно. А ти?`
        ],
        en: [
          `Auntie Stefka waits. The clock on the wall ticks. You think of Kalo in the next room — the coffee machine, the wafers at the library, how hard he laughed last night.`,
          `Theory says one thing. What do you say?`
        ]
      },
      choices: [
        { text: { bg: 'Мълчиш. „Не знам за какво говорите, лельо Стефке.“', en: 'Stay silent. “I don’t know what you mean, Auntie Stefka.”' }, to: 'verdict', set: { pdChoice: 'silent' } },
        { text: { bg: 'Обвиняваш. „Кало го държеше. Аз само гледах.“', en: 'Blame him. “Kalo was holding it. I was just watching.”' }, to: 'verdict', set: { pdChoice: 'blame' } }
      ]
    },

    verdict: {
      type: 'branch',
      cases: [
        { if: s => s.flags.pdChoice === 'silent' && s.stats.social >= 25, to: 'bothSilent' },
        { if: s => s.flags.pdChoice === 'silent', to: 'kaloBlames' },
        { if: s => s.flags.pdChoice === 'blame' && s.stats.social >= 25, to: 'youBlame' }
      ],
      else: 'bothBlame'
    },

    bothSilent: {
      type: 'story',
      scene: 'prisoners',
      achieve: 'loyal',
      text: {
        bg: [
          `Леля Стефка въздъхва, пише нещо в една тетрадка и ви пуска. По едно предупреждение. Навън Кало те чака с две кафета от автомата.`,
          `@kalo|Не казах нищо. Знаех, че и ти няма да кажеш. Не питай откъде — просто знаех.`,
          `Това „просто знаех“ ще стане важно. Нешев има име за него, но ще го чуеш по-късно в семестъра.`
        ],
        en: [
          `Auntie Stefka sighs, writes something in a notebook and lets you go. One warning each. Outside, Kalo is waiting with two coffees from the machine.`,
          `@kalo|I said nothing. I knew you wouldn’t either. Don’t ask how — I just knew.`,
          `That “I just knew” will matter. Neshev has a name for it, but you’ll hear it later in the semester.`
        ]
      },
      next: 'lesson2',
      onEnter: { social: 12 }
    },

    kaloBlames: {
      type: 'story',
      scene: 'prisoners',
      text: {
        bg: [
          `@stefka|Другарчето ти каза, че ти си държал пожарогасителя. Мазето те чака. Ето ти ключа и кофата.`,
          `Кало не те поглежда в очите в стола. Цяла седмица ядеш баница сам. Накрая той сяда срещу теб.`,
          `@kalo|Съжалявам. Не те познавах достатъчно. Помислих, че ти ще ме натопиш, и… теорията казва да обвиняваш. Глупаво е, знам.`,
          `Не е глупаво. Точно това е проблемът.`
        ],
        en: [
          `@stefka|Your little friend said you were holding the extinguisher. The basement awaits. Here’s the key and the bucket.`,
          `Kalo won’t meet your eyes in the canteen. You eat banitsa alone for a week. Finally he sits down opposite you.`,
          `@kalo|I’m sorry. I didn’t know you well enough. I thought you’d rat me out and… the theory says blame. It was stupid, I know.`,
          `It isn’t stupid. That’s exactly the problem.`
        ]
      },
      next: 'lesson2',
      onEnter: { energy: -12, social: -4 }
    },

    youBlame: {
      type: 'story',
      scene: 'prisoners',
      text: {
        bg: [
          `Излизаш чист. Кало — не. Той е мълчал. Цял месец го виждаш да носи кофи към мазето, а когато минаваш покрай него, той просто кима.`,
          `Не ти се сърди. По-лошо — разочарован е. Победи в играта, но нещо се счупи.`,
          `@viki|Научи ли нещо? Аз научих — да не седя до теб на изпит.`
        ],
        en: [
          `You walk out clean. Kalo doesn’t. He kept quiet. For a month you see him carrying buckets to the basement, and when you walk past he just nods.`,
          `He’s not angry. Worse — he’s disappointed. You won the game, but something broke.`,
          `@viki|Learn anything? I did — never to sit next to you in an exam.`
        ]
      },
      next: 'lesson2',
      onEnter: { social: -15, energy: 4 },
      set: { betrayedKalo: true }
    },

    bothBlame: {
      type: 'story',
      scene: 'prisoners',
      text: {
        bg: [
          `@stefka|Хубаво. И двамата казахте, че е другият. Значи и двамата сте виновни. По две седмици в мазето — заедно.`,
          `Мазето на блок 8 е влажно, тъмно и пълно с велосипеди от 90-те. Двамата с Кало търкате пода в мълчание, докато той не се изсмива.`,
          `@kalo|Ние сме живото доказателство на Тъкър. Двама рационални идиоти.`
        ],
        en: [
          `@stefka|Lovely. You both said it was the other one. So you’re both guilty. Two weeks in the basement each — together.`,
          `Block 8’s basement is damp, dark and full of bicycles from the 90s. You and Kalo scrub the floor in silence until he bursts out laughing.`,
          `@kalo|We’re living proof of Tucker. Two rational idiots.`
        ]
      },
      next: 'lesson2',
      onEnter: { energy: -8, social: 2 }
    },

    lesson2: {
      type: 'theory',
      scene: 'matrix',
      achieve: 'prisoner',
      title: { bg: 'Урок 4. Доминиране и свободният ездач', en: 'Lesson 4. Dominance and the free rider' },
      body: {
        bg: `
${key('Определения', `<p>Стратегия A <b>строго доминира</b> стратегия B, ако A дава строго по-висока печалба от B <i>при всеки</i> възможен избор на другите играчи.</p><p>Рационален играч никога не играе строго доминирана стратегия. Ако има строго доминантна — играе нея.</p>`)}
<p><b>Итеративно премахване на доминирани стратегии:</b> задраскваш доминираните редове и колони, после проверяваш отново в по-малката матрица. Понякога остава само една клетка — решението на играта.</p>
${ex('Къде се крие дилемата в живота', `<ul class="pretty">
<li><b>Груповият проект.</b> Всеки предпочита другите да работят. Резултатът: всички чакат и никой не пише. Това е проблемът на <b>свободния ездач</b>.</li>
<li><b>Ценова война.</b> Две дюнерджийници до Ректората свалят цените, докато и двете не губят.</li>
<li><b>Допинг в спорта, надпревара във въоръжаването, прекомерен риболов.</b></li>
<li><b>Климатът.</b> Всяка държава печели, ако другите намалят емисиите, а тя — не.</li></ul>`)}
<p>Как хората излизат от дилемата? Договори, репутация, наказания и — най-важното — <b>повторение</b>. Ако знаеш, че утре пак ще играеш с Кало, сметката се променя. Това е тема на по-късна глава.</p>`,
        en: `
${key('Definitions', `<p>Strategy A <b>strictly dominates</b> strategy B if A gives a strictly higher payoff than B <i>for every</i> possible choice of the other players.</p><p>A rational player never plays a strictly dominated strategy. If there is a strictly dominant one — she plays it.</p>`)}
<p><b>Iterated elimination of dominated strategies:</b> cross out dominated rows and columns, then check again in the smaller matrix. Sometimes only one cell remains — the solution of the game.</p>
${ex('Where the dilemma hides in real life', `<ul class="pretty">
<li><b>The group project.</b> Everyone prefers others to do the work. Result: everyone waits and nobody writes. This is the <b>free-rider</b> problem.</li>
<li><b>Price wars.</b> Two kebab stands next to the university cut prices until both lose money.</li>
<li><b>Doping in sport, arms races, overfishing.</b></li>
<li><b>Climate.</b> Every country gains if others cut emissions while it doesn’t.</li></ul>`)}
<p>How do people escape the dilemma? Contracts, reputation, punishment and — most importantly — <b>repetition</b>. If you know you’ll play Kalo again tomorrow, the maths changes. That’s the subject of a later chapter.</p>`
      },
      next: 'lab'
    },

    lab: {
      type: 'lab',
      lab: 'nash',
      preset: 'pd',
      title: { bg: 'Лаборатория: промени числата', en: 'Lab: change the numbers' },
      intro: {
        bg: 'Това е дилемата на затворника. Пробвай да промениш числата така, че мълчанието да стане равновесие. Какво трябва да се случи с изкушението да предадеш?',
        en: 'This is the prisoner’s dilemma. Try changing the numbers so that silence becomes an equilibrium. What must happen to the temptation to defect?'
      },
      next: 'quiz'
    },

    quiz: {
      type: 'quiz',
      key: 'ch2',
      title: { bg: 'Тест: Дилемата', en: 'Quiz: The dilemma' },
      questions: [
        {
          q: { bg: 'В дилемата на затворника „Обвинявам“ е…', en: 'In the prisoner’s dilemma, “Blame” is…' },
          o: { bg: ['строго доминантна стратегия', 'строго доминирана стратегия', 'смесена стратегия', 'кооперативна стратегия'], en: ['a strictly dominant strategy', 'a strictly dominated strategy', 'a mixed strategy', 'a cooperative strategy'] },
          a: 0,
          e: { bg: 'Тя е по-добра при всеки избор на другия играч.', en: 'It is better whatever the other player does.' }
        },
        {
          q: { bg: 'Защо изходът (Обвинявам, Обвинявам) не е Парето оптимален?', en: 'Why is (Blame, Blame) not Pareto optimal?' },
          o: { bg: ['Защото някой губи повече', 'Защото (Мълча, Мълча) е по-добро и за двамата', 'Защото не е равновесие', 'Защото играта е с нулева сума'], en: ['Because someone loses more', 'Because (Silent, Silent) is better for both', 'Because it is not an equilibrium', 'Because the game is zero-sum'] },
          a: 1,
          e: { bg: 'Изход е Парето оптимален, ако не можеш да подобриш някого, без да влошиш друг. Тук можем да подобрим и двамата.', en: 'An outcome is Pareto optimal if you can’t make someone better off without making someone worse off. Here we can improve both.' }
        },
        {
          q: { bg: 'Кое е пример за проблема на „свободния ездач“?', en: 'Which is an example of the free-rider problem?' },
          o: { bg: ['Шахматна партия', 'Член на екип, който не работи, но получава същата оценка', 'Търг на картина', 'Камък-ножица-хартия'], en: ['A chess game', 'A team member who doesn’t work but gets the same grade', 'A painting auction', 'Rock-paper-scissors'] },
          a: 1,
          e: { bg: 'Той се възползва от общото благо (оценката), без да плаща цената (труда).', en: 'They enjoy the shared good (the grade) without paying the cost (the work).' }
        },
        {
          q: { bg: 'Рационален играч никога не играе…', en: 'A rational player never plays…' },
          o: { bg: ['доминантна стратегия', 'строго доминирана стратегия', 'първия ред', 'стратегия с отрицателна печалба'], en: ['a dominant strategy', 'a strictly dominated strategy', 'the first row', 'a strategy with negative payoff'] },
          a: 1,
          e: { bg: 'Винаги има нещо строго по-добро, каквото и да правят другите.', en: 'There is always something strictly better, whatever the others do.' }
        }
      ],
      next: 'viki'
    },

    viki: {
      type: 'story',
      scene: 'campus',
      text: {
        bg: [
          `@viki|Значи, ако правим проект заедно, ще е дилема на затворника, само че всяка седмица. Предлагам правило: който не си свърши частта — черпи пица целия екип.`,
          `@kalo|Наказание. Променя матрицата. Харесва ми.`,
          `Вики изважда тетрадката си. На първата страница вече пише с главни букви: „ЕКИПЪТ“. Под него — три пикселни човечета.`
        ],
        en: [
          `@viki|So if we do a project together, it’s a prisoner’s dilemma, only every week. I propose a rule: whoever doesn’t do their part buys pizza for the whole team.`,
          `@kalo|A punishment. It changes the matrix. I like it.`,
          `Viki takes out her notebook. The first page already says in capitals: “THE TEAM”. Below it — three pixel people.`
        ]
      },
      choices: [
        { text: { bg: '„Влизам. И подписвам с кръв.“', en: '“I’m in. And I’ll sign in blood.”' }, to: 'task', effects: { social: 6, project: 5 }, set: { team: true } },
        { text: { bg: '„Влизам, ако не съм единственият, който пише код.“', en: '“I’m in, as long as I’m not the only one writing code.”' }, to: 'task', effects: { social: 2, project: 4, knowledge: 2 }, set: { team: true } }
      ]
    },

    task: {
      type: 'task',
      key: 'ch2-dominance',
      title: { bg: 'Задача: Дюнерите пред Ректората', en: 'Problem: The kebab stands' },
      prompt: {
        bg: `<p>Две дюнерджийници — „Султан“ и „Паша“ — избират цена: <b>висока</b> или <b>ниска</b>. Печалбите (в стотици лева на ден):</p>
${matrix({ rowName: 'Султан', colName: 'Паша', rows: ['Висока', 'Ниска'], cols: ['Висока', 'Ниска'], cells: [[[6, 6], [2, 8]], [[8, 2], [4, 4]]] })}
<p>Какъв е изходът, ако и двете фирми играят доминантните си стратегии?</p>`,
        en: `<p>Two kebab stands — “Sultan” and “Pasha” — each choose a price: <b>high</b> or <b>low</b>. Profits (hundreds of leva per day):</p>
${matrix({ rowName: 'Sultan', colName: 'Pasha', rows: ['High', 'Low'], cols: ['High', 'Low'], cells: [[[6, 6], [2, 8]], [[8, 2], [4, 4]]] })}
<p>What is the outcome if both stands play their dominant strategies?</p>`
      },
      options: {
        bg: ['(Висока, Висока) → 6, 6', '(Ниска, Ниска) → 4, 4', '(Висока, Ниска) → 2, 8', 'Няма доминантни стратегии'],
        en: ['(High, High) → 6, 6', '(Low, Low) → 4, 4', '(High, Low) → 2, 8', 'There are no dominant strategies']
      },
      answer: { option: 1 },
      hint: { bg: 'Сравни 8 с 6 и 4 с 2 за „Султан“.', en: 'For Sultan, compare 8 with 6 and 4 with 2.' },
      solution: {
        bg: 'За „Султан“: ако „Паша“ е с висока цена, ниската дава 8 > 6; ако „Паша“ е с ниска — 4 > 2. Ниската цена доминира. Същото важи за „Паша“. Изход: (4, 4) — по-лошо и за двете от (6, 6). Класическа дилема на затворника!',
        en: 'For Sultan: if Pasha prices high, low gives 8 > 6; if Pasha prices low, 4 > 2. Low dominates. The same holds for Pasha. Outcome: (4, 4) — worse for both than (6, 6). A classic prisoner’s dilemma!'
      },
      next: 'end'
    },

    end: {
      type: 'end',
      scene: 'prisoners',
      summary: {
        bg: ['Строго доминантната стратегия е най-добра при всеки ход на другия.', 'В дилемата на затворника индивидуалната рационалност води до лош общ резултат.', 'Дилемата е навсякъде: групови проекти, цени, климат.'],
        en: ['A strictly dominant strategy is best whatever the other does.', 'In the prisoner’s dilemma individual rationality leads to a bad collective outcome.', 'The dilemma is everywhere: group projects, prices, climate.']
      },
      teaser: { bg: 'Следва: голямата новина на Нешев, рок група в мазето и една точка на Шелинг.', en: 'Next: Neshev’s big news, a rock band in a basement and a Schelling point.' },
      next: 'ch3:start'
    }
  }
}
