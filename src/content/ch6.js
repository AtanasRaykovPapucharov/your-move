import { matrix, key, ex, formula, warn } from './helpers'

export default {
  id: 'ch6',
  num: 6,
  color: '#1e88e5',
  icon: 'published_with_changes',
  scene: 'repeated',
  ink: 'night',
  title: { bg: 'Повторената игра', en: 'The Repeated Game' },
  topic: { bg: 'Повторени игри и сътрудничество', en: 'Repeated games and cooperation' },
  topics: {
    bg: ['Сянката на бъдещето', 'Стратегията „Око за око“', 'Турнирите на Акселрод', 'Мрачен спусък и дисконтиране', 'Народната теорема'],
    en: ['The shadow of the future', 'Tit for Tat', 'Axelrod’s tournaments', 'Grim trigger and discounting', 'The folk theorem']
  },
  nodes: {
    start: {
      type: 'story',
      scene: 'party',
      place: { bg: 'Декември — януари', en: 'December — January' },
      text: {
        bg: [
          `Декември в Студентски град е един дълъг купон с кратки прекъсвания за сън. Коледното парти на ФМИ. Рожденият ден на Боби (два пъти — „единият е по стар стил“). Концерт всеки петък. Нова година на покрива на блок 8 с фойерверки, които леля Стефка ще помни до пенсия.`,
          `Някъде между втория и третия рожден ден на Боби поглеждаш репозиторито на играта. Последен комит: преди 23 дни. Съобщение: „fix later“.`
        ],
        en: [
          `December in Studentski Grad is one long party with brief breaks for sleep. The faculty Christmas party. Bobi’s birthday (twice — “one’s the Orthodox calendar”). A gig every Friday. New Year’s on the roof of Block 8 with fireworks Auntie Stefka will remember until retirement.`,
          `Somewhere between Bobi’s second and third birthday you glance at the game’s repository. Last commit: 23 days ago. Message: “fix later”.`
        ]
      },
      choices: [
        { text: { bg: 'Още един купон. Сесията е чак след две седмици.', en: 'One more party. Exams are two whole weeks away.' }, to: 'fight', effects: { social: 4, energy: -12, project: -4 }, set: { extraParty: true } },
        { text: { bg: 'Пишеш на Кало и Вики: „Утре в 10, на автомата.“', en: 'Text Kalo and Viki: “Tomorrow, 10am, the coffee machine.”' }, to: 'fight', effects: { project: 4 } }
      ]
    },

    fight: {
      type: 'story',
      scene: 'campus',
      place: { bg: 'При автомата за кафе', en: 'By the coffee machine' },
      text: {
        bg: [
          `Вики идва с лаптоп, пълен с готови спрайтове — двеста и четиринайсет кадъра анимация, рисувани по нощите. Кало идва с извинение и без код. Ти идваш с… добро намерение.`,
          `@viki|Знаете ли какво е това? Това е дилемата на затворника. Само че всяка седмица. Аз сътруднича. Вие предавате. Седмица след седмица.`,
          `@kalo|Имах контролно по алгебра, концерт, рождения ден на Боби…`,
          `@viki|Трите рождени дни на Боби! И знаете ли какво казва Нешев? В повторената игра, ако другият предава, правилният ход е да спреш да сътрудничиш. Така че — спирам.`,
          `Тя затваря лаптопа. Тишината при автомата е по-тежка от онази в кабинета на леля Стефка.`
        ],
        en: [
          `Viki arrives with a laptop full of finished sprites — two hundred and fourteen frames of animation, drawn at night. Kalo arrives with an apology and no code. You arrive with… good intentions.`,
          `@viki|You know what this is? It’s the prisoner’s dilemma. Only every week. I cooperate. You defect. Week after week.`,
          `@kalo|I had an algebra test, a gig, Bobi’s birthday…`,
          `@viki|Bobi’s THREE birthdays! And you know what Neshev says? In a repeated game, if the other defects, the right move is to stop cooperating. So — I’m stopping.`,
          `She closes the laptop. The silence at the coffee machine is heavier than the one in Auntie Stefka’s office.`
        ]
      },
      choices: [
        { text: { bg: '„Права си. Аз съм виновен. Кажи ми какво да направя.“', en: '“You’re right. It’s my fault. Tell me what to do.”' }, to: 'lesson1', effects: { social: 8 }, set: { apologized: true } },
        { text: { bg: '„Нешев казва и друго — „око за око“ прощава. Дай ни още един рунд.“', en: '“Neshev also says Tit for Tat forgives. Give us one more round.”' }, to: 'lesson1', effects: { social: 5, knowledge: 3 }, set: { apologized: true } },
        { text: { bg: '„Не съм само аз. Кало изобщо не е писал код.“', en: '“It’s not just me. Kalo hasn’t written any code at all.”' }, to: 'lesson1', effects: { social: -8 } }
      ]
    },

    lesson1: {
      type: 'theory',
      scene: 'repeated',
      title: { bg: 'Урок 11. Сянката на бъдещето', en: 'Lesson 11. The shadow of the future' },
      body: {
        bg: `
<p>В еднократната дилема на затворника предателството е доминантно. Но Вики, Кало и ти не играете веднъж — играете всеки ден. Това променя всичко.</p>
${key('Повторена игра', '<p>Една и съща „етапна“ игра се играе много пъти. Стратегията вече е <b>план</b>: какво ще направя във всеки рунд в зависимост от историята досега.</p>')}
${ex('Две прочути стратегии', `<ul class="pretty">
<li><b>Око за око (Tit for Tat):</b> първия рунд сътрудничи; после прави това, което другият е направил в предишния рунд.</li>
<li><b>Мрачен спусък (Grim trigger):</b> сътрудничи, докато другият сътрудничи. При първото предателство — предавай завинаги.</li></ul>`)}
<p>Ако играта има <b>известен край</b> (например точно 10 рунда), обратната индукция разплита сътрудничеството: в последния рунд всеки предава, значи и в предпоследния, и т.н. Но ако краят е <b>несигурен</b> — винаги има шанс за „утре“ — сътрудничеството може да е равновесие.</p>
${key('Дисконтов фактор δ', '<p>Колко ти тежи бъдещето: печалба 1 утре струва δ днес (0 ≤ δ < 1). Може да се тълкува и като вероятност играта да продължи.</p>')}
<p>Нека печалбите са: взаимно сътрудничество R = 3, изкушение T = 5, взаимно предателство P = 1. При мрачен спусък сътрудничеството е устойчиво, ако:</p>
${formula('R / (1−δ) ≥ T + δ·P / (1−δ) &nbsp;⇔&nbsp; δ ≥ (T − R) / (T − P)')}
<p>Когато бъдещето тежи достатъчно, краткото изкушение да предадеш не си струва вечното наказание.</p>
${key('Народната теорема', '<p>При достатъчно търпеливи играчи <b>почти всеки</b> разумен изход може да се поддържа като равновесие в безкрайно повторена игра. Сътрудничеството не е наивност — то е рационално, когато има бъдеще.</p>')}`,
        en: `
<p>In the one-shot prisoner’s dilemma defection is dominant. But Viki, Kalo and you don’t play once — you play every day. That changes everything.</p>
${key('Repeated game', '<p>The same “stage” game is played many times. A strategy is now a <b>plan</b>: what I’ll do each round depending on the history so far.</p>')}
${ex('Two famous strategies', `<ul class="pretty">
<li><b>Tit for Tat:</b> cooperate in the first round; then do whatever the other did in the previous round.</li>
<li><b>Grim trigger:</b> cooperate as long as the other cooperates. After the first betrayal — defect forever.</li></ul>`)}
<p>If the game has a <b>known end</b> (say exactly 10 rounds), backward induction unravels cooperation: in the last round everyone defects, so in the second-to-last too, and so on. But if the end is <b>uncertain</b> — there’s always a chance of “tomorrow” — cooperation can be an equilibrium.</p>
${key('Discount factor δ', '<p>How much the future weighs: a payoff of 1 tomorrow is worth δ today (0 ≤ δ < 1). It can also be read as the probability the game continues.</p>')}
<p>Let the payoffs be: mutual cooperation R = 3, temptation T = 5, mutual defection P = 1. Under grim trigger, cooperation is sustainable if:</p>
${formula('R / (1−δ) ≥ T + δ·P / (1−δ) &nbsp;⇔&nbsp; δ ≥ (T − R) / (T − P)')}
<p>When the future matters enough, the brief temptation to defect isn’t worth eternal punishment.</p>
${key('The folk theorem', '<p>With patient enough players, <b>almost any</b> reasonable outcome can be sustained as an equilibrium of an infinitely repeated game. Cooperation isn’t naïve — it is rational when there is a future.</p>')}`
      },
      next: 'axelrod'
    },

    axelrod: {
      type: 'theory',
      scene: 'repeated',
      title: { bg: 'Урок 12. Турнирите на Акселрод', en: 'Lesson 12. Axelrod’s tournaments' },
      body: {
        bg: `
<p>През 1980 г. политологът Робърт Акселрод кани учени от цял свят да изпратят компютърни програми, които да играят повторена дилема на затворника една срещу друга. Пристигат 14 програми, някои — стотици редове сложна логика.</p>
<p>Печели най-кратката: <b>Око за око</b> на Анатол Рапопорт — четири реда код. Във втория турнир, с 62 участници, които <i>знаят</i> кой е спечелил, тя печели отново.</p>
${key('Четирите качества на успешната стратегия (Акселрод)', `<ol>
<li><b>Добра</b> — никога не предава първа.</li>
<li><b>Отвръщаща</b> — наказва предателството веднага.</li>
<li><b>Прощаваща</b> — връща се към сътрудничество, щом другият се върне.</li>
<li><b>Ясна</b> — другите лесно разбират правилата ѝ.</li></ol>`)}
${warn('Шумът', '<p>В реалния живот има грешки — съобщение не стига, някой просто е болен. При шум „Око за око“ може да изпадне в безкрайна верига от взаимни наказания. Тогава по-добри са по-прощаващи варианти: „Великодушно око за око“ или „Павлов“ (печелиш — повтаряш; губиш — сменяш).</p>')}
<p>Пробвай в лабораторията: пусни турнира, после добави шум.</p>`,
        en: `
<p>In 1980 political scientist Robert Axelrod invited researchers from around the world to submit computer programs to play the repeated prisoner’s dilemma against each other. Fourteen programs arrived, some with hundreds of lines of clever logic.</p>
<p>The shortest won: Anatol Rapoport’s <b>Tit for Tat</b> — four lines of code. In a second tournament, with 62 entrants who <i>knew</i> who had won, it won again.</p>
${key('Four qualities of a successful strategy (Axelrod)', `<ol>
<li><b>Nice</b> — never defects first.</li>
<li><b>Retaliating</b> — punishes defection immediately.</li>
<li><b>Forgiving</b> — returns to cooperation once the other does.</li>
<li><b>Clear</b> — others easily understand its rules.</li></ol>`)}
${warn('Noise', '<p>Real life has mistakes — a message doesn’t arrive, someone is simply ill. With noise, Tit for Tat can fall into an endless chain of mutual punishment. Then more forgiving variants do better: “Generous Tit for Tat” or “Pavlov” (win — stay; lose — shift).</p>')}
<p>Try it in the lab: run the tournament, then add noise.</p>`
      },
      next: 'lab'
    },

    lab: {
      type: 'lab',
      lab: 'tournament',
      title: { bg: 'Лаборатория: Турнир', en: 'Lab: Tournament' },
      intro: {
        bg: 'Всяка стратегия играе срещу всяка друга. Кой печели без шум? А с 5% шум?',
        en: 'Every strategy plays every other. Who wins without noise? And with 5% noise?'
      },
      next: 'exam'
    },

    exam: {
      type: 'branch',
      cases: [{ if: s => s.stats.knowledge >= 35, to: 'examPass' }],
      else: 'examStruggle'
    },
    examPass: {
      type: 'story',
      scene: 'lecture',
      place: { bg: 'Изпитът · 20 януари', en: 'The exam · 20 January' },
      text: {
        bg: [`Изпитът по теория на игрите е в зала 200. Нешев раздава листовете лично и казва: „Преписването е игра. Аз съм играч с много повече опит.“ Пишеш три часа. Седмица по-късно на таблото пише: <b>Отличен 6</b>. Вики пищи. Кало има Много добър 5 и твърди, че е „стратегически решение“.`],
        en: [`The game theory exam is in room 200. Neshev hands out the papers himself and says: “Cheating is a game. I am a much more experienced player.” You write for three hours. A week later the board says: <b>Excellent 6</b>. Viki screams. Kalo has a Very Good 5 and claims it was “a strategic decision”.`]
      },
      onEnter: { knowledge: 6, energy: -6 },
      next: 'roof'
    },
    examStruggle: {
      type: 'story',
      scene: 'lecture',
      place: { bg: 'Изпитът · 20 януари', en: 'The exam · 20 January' },
      text: {
        bg: [`Изпитът е труден. Задачата за смесените стратегии ти се струва написана на санскрит. Изкарваш Среден 3 — минаваш, но едва. Нешев те спира на излизане: „Вие можете повече, колега. Видях ви на първата лекция. Къде отидохте?“ Знаеш къде. На осмия етаж.`],
        en: [`The exam is hard. The mixed-strategy problem looks like it’s written in Sanskrit. You get a Satisfactory 3 — a pass, but only just. Neshev stops you on the way out: “You can do more than this, colleague. I saw you at the first lecture. Where did you go?” You know where. To the eighth floor.`]
      },
      onEnter: { knowledge: 4, energy: -10 },
      next: 'roof'
    },

    roof: {
      type: 'story',
      scene: 'night',
      place: { bg: 'Покривът на блок 8 · 03:00', en: 'The roof of Block 8 · 3 a.m.' },
      achieve: 'turning',
      text: {
        bg: [
          `Последната нощ на сесията. Долу Боби прави „купон за край на сесията“, който звучи точно като купоните за началото ѝ. Горе на покрива сте четирима: ти, Кало, Вики и Мира с термос чай. Под вас София свети като дъска на голяма игра.`,
          `@mira|Знаете ли кое е смешното? Цял семестър правихме едно и също — избирахме заека. Купон, сигурен и лесен. Всяка вечер. И нито веднъж — елена.`,
          `@kalo|Изложението е след пет месеца. Имаме спрайтове, една салфетка и „fix later“.`,
          `@viki|И три рождени дни на Боби.`,
          `Всички се смеят. После никой не се смее. Това е моментът, в който разбирате едно и също нещо едновременно — като в игра на координация, в която фокалната точка най-сетне е очевидна: <b>стига купони. Време е да работим.</b>`,
          `@viki|Тогава ни трябват правила. Като в повторена игра. Какво предлагаш?`
        ],
        en: [
          `The last night of exams. Downstairs Bobi is throwing an “end of exams party” that sounds exactly like the “start of exams” ones. Up on the roof there are four of you: you, Kalo, Viki and Mira with a thermos of tea. Below you, Sofia glows like the board of a giant game.`,
          `@mira|You know what’s funny? All semester we did the same thing — we picked the hare. A party, safe and easy. Every night. And not once — the stag.`,
          `@kalo|The expo is in five months. We have sprites, a napkin and “fix later”.`,
          `@viki|And three of Bobi’s birthdays.`,
          `Everyone laughs. Then nobody laughs. It’s the moment you all understand the same thing at once — like a coordination game where the focal point is finally obvious: <b>enough parties. It’s time to work.</b>`,
          `@viki|Then we need rules. Like in a repeated game. What do you propose?`
        ]
      },
      choices: [
        { text: { bg: '„Око за око, но прощаващо. Работим всеки ден. Ако някой изпусне — помагаме му веднъж. Ако пак — пица за всички.“', en: '“Tit for Tat, but forgiving. We work every day. If someone slips — we help once. If again — pizza for everyone.”' }, to: 'pact', effects: { project: 15, social: 10 }, set: { pact: 'tft' } },
        { text: { bg: '„Мрачен спусък. Който не си свърши частта — е вън от екипа.“', en: '“Grim trigger. Whoever doesn’t do their part — is out of the team.”' }, to: 'pact', effects: { project: 15, social: -4 }, set: { pact: 'grim' } },
        { text: { bg: '„Даваме си цели, които всички виждат — табло със задачите, демо всеки петък.“', en: '“Goals everyone can see — a task board, a demo every Friday.”' }, to: 'pact', effects: { project: 18, knowledge: 3, social: 6 }, set: { pact: 'board' } }
      ]
    },

    pact: {
      type: 'story',
      scene: 'night',
      text: {
        bg: [
          `Вики изважда тетрадката с „ЕКИПЪТ“ на първата страница и пише правилата под трите пикселни човечета. Мира се подписва като свидетел. Кало добавя с дребни букви: „Изключение: рожденият ден на Боби (само единият).“`,
          `@mira|Аз също имам правило. „Нулева сума“ свири само в петък. Останалото време ти е на тях.`,
          `Слънцето изгрява над Витоша. Долу купонът на Боби най-после утихва. Горе — нещо започва.`
        ],
        en: [
          `Viki takes out the notebook with “THE TEAM” on its first page and writes the rules under the three pixel people. Mira signs as a witness. Kalo adds in small print: “Exception: Bobi’s birthday (only one of them).”`,
          `@mira|I have a rule too. “Zero Sum” plays only on Fridays. The rest of your time is theirs.`,
          `The sun rises over Vitosha. Downstairs, Bobi’s party finally goes quiet. Up here — something begins.`
        ]
      },
      onEnter: { energy: 10 },
      next: 'quiz'
    },

    quiz: {
      type: 'quiz',
      key: 'ch6',
      title: { bg: 'Тест: Повторени игри', en: 'Quiz: Repeated games' },
      questions: [
        {
          q: { bg: 'Коя стратегия спечели турнирите на Акселрод?', en: 'Which strategy won Axelrod’s tournaments?' },
          o: { bg: ['Винаги предавай', 'Око за око', 'Случайна', 'Винаги сътрудничи'], en: ['Always defect', 'Tit for Tat', 'Random', 'Always cooperate'] },
          a: 1,
          e: { bg: 'Простата стратегия на Рапопорт — добра, отвръщаща, прощаваща и ясна.', en: 'Rapoport’s simple strategy — nice, retaliating, forgiving and clear.' }
        },
        {
          q: { bg: 'Ако дилемата на затворника се играе точно 10 пъти и всички го знаят, обратната индукция предсказва…', en: 'If the prisoner’s dilemma is played exactly 10 times and everyone knows it, backward induction predicts…' },
          o: { bg: ['сътрудничество до 9-ия рунд', 'предателство във всеки рунд', 'сътрудничество винаги', 'случайно поведение'], en: ['cooperation until round 9', 'defection in every round', 'cooperation always', 'random behaviour'] },
          a: 1,
          e: { bg: 'Последният рунд е еднократна игра → предателство; това се разплита назад до първия рунд.', en: 'The last round is a one-shot game → defect; this unravels back to the first round.' }
        },
        {
          q: { bg: 'По-голям дисконтов фактор δ означава, че играчите…', en: 'A larger discount factor δ means players…' },
          o: { bg: ['ценят бъдещето повече', 'ценят бъдещето по-малко', 'са по-склонни да предават', 'играят по-малко рундове'], en: ['value the future more', 'value the future less', 'are more likely to defect', 'play fewer rounds'] },
          a: 0,
          e: { bg: 'Колкото по-голямо е δ, толкова по-дълга е „сянката на бъдещето“.', en: 'The larger δ, the longer the “shadow of the future”.' }
        },
        {
          q: { bg: 'Какво качество НЕ е сред тези, които Акселрод откроява?', en: 'Which quality is NOT among those Axelrod highlighted?' },
          o: { bg: ['Добра', 'Прощаваща', 'Непредсказуема', 'Ясна'], en: ['Nice', 'Forgiving', 'Unpredictable', 'Clear'] },
          a: 2,
          e: { bg: 'В повторените игри е важно другите да разбират стратегията ти — за разлика от камък-ножица-хартия.', en: 'In repeated games it matters that others understand your strategy — unlike rock-paper-scissors.' }
        }
      ],
      next: 'task'
    },

    task: {
      type: 'task',
      key: 'ch6-grim',
      title: { bg: 'Задача: Колко търпелив трябва да си?', en: 'Problem: How patient must you be?' },
      prompt: {
        bg: `<p>Дилемата на затворника с печалби T = 5 (изкушение), R = 3 (сътрудничество), P = 1 (взаимно предателство), S = 0 се повтаря безкрайно. И двамата играят „мрачен спусък“.</p>
${matrix({ rowName: 'Ти', colName: 'Кало', rows: ['Сътрудничиш', 'Предаваш'], cols: ['Сътрудничи', 'Предава'], cells: [[[3, 3], [0, 5]], [[5, 0], [1, 1]]] })}
<p>Какъв е <b>минималният</b> дисконтов фактор δ, при който сътрудничеството е равновесие?</p>`,
        en: `<p>The prisoner’s dilemma with payoffs T = 5 (temptation), R = 3 (cooperation), P = 1 (mutual defection), S = 0 is repeated forever. Both play grim trigger.</p>
${matrix({ rowName: 'You', colName: 'Kalo', rows: ['Cooperate', 'Defect'], cols: ['Cooperate', 'Defect'], cells: [[[3, 3], [0, 5]], [[5, 0], [1, 1]]] })}
<p>What is the <b>minimum</b> discount factor δ for which cooperation is an equilibrium?</p>`
      },
      answer: { num: 0.5, tol: 0.01 },
      hint: { bg: 'δ ≥ (T − R) / (T − P).', en: 'δ ≥ (T − R) / (T − P).' },
      solution: {
        bg: 'Сътрудничеството носи 3/(1−δ). Предателството носи 5 днес и после 1 завинаги: 5 + δ·1/(1−δ). Неравенството 3/(1−δ) ≥ 5 + δ/(1−δ) дава 3 ≥ 5(1−δ) + δ ⇒ 4δ ≥ 2 ⇒ δ ≥ 0.5.',
        en: 'Cooperation yields 3/(1−δ). Defecting yields 5 today and then 1 forever: 5 + δ·1/(1−δ). The inequality 3/(1−δ) ≥ 5 + δ/(1−δ) gives 3 ≥ 5(1−δ) + δ ⇒ 4δ ≥ 2 ⇒ δ ≥ 0.5.'
      },
      next: 'end'
    },

    end: {
      type: 'end',
      scene: 'repeated',
      summary: {
        bg: ['Повторението позволява сътрудничество, когато бъдещето тежи достатъчно.', 'Око за око: добра, отвръщаща, прощаваща, ясна.', 'Сътрудничеството е рационално, когато има „утре“.'],
        en: ['Repetition enables cooperation when the future weighs enough.', 'Tit for Tat: nice, retaliating, forgiving, clear.', 'Cooperation is rational when there is a “tomorrow”.']
      },
      teaser: { bg: 'Следва: пет месеца работа, име на играта и един петък, в който трябва да избереш.', en: 'Next: five months of work, a name for the game and a Friday where you must choose.' },
      next: 'ch7:start'
    }
  }
}
