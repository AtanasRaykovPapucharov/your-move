import ch1 from './ch1'
import ch2 from './ch2'
import ch3 from './ch3'
import ch4 from './ch4'
import ch5 from './ch5'
import ch6 from './ch6'
import ch7 from './ch7'
import ch8 from './ch8'

export const chapters = [ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8]

export const chapterById = id => chapters.find(c => c.id === id)
export const getNode = (chId, nodeId) => chapterById(chId)?.nodes?.[nodeId]

export const gameTitles = {
  cards: { bg: 'Сесия: Картите на оцеляването', en: 'Session: Survival Cards' },
  coop: { bg: 'Двама в мазето', en: 'Two in the Basement' },
  rhythm: { bg: 'Нулева сума: Турне', en: 'Zero Sum: On Tour' },
  equilibrium: { bg: 'Равновесие', en: 'Equilibrium' }
}

/** Pick the right language from a {bg, en} object (or return strings untouched). */
export function L (obj, lang) {
  if (obj == null) return ''
  if (typeof obj === 'string' || Array.isArray(obj)) return obj
  return obj[lang] ?? obj.bg ?? ''
}

/** Replace {name}, {game}, {booth} placeholders. */
export function fmt (str, game, lang) {
  if (typeof str !== 'string') return str
  const title = game.flags.gameTitle ? L(gameTitles[game.flags.gameTitle], lang) : (lang === 'en' ? 'Untitled' : 'Без име')
  const booth = game.flags.smallBooth
    ? (lang === 'en' ? 'in the corner by the toilets — small, but yours' : 'в ъгъла до тоалетните — малък, но ваш')
    : (lang === 'en' ? 'on the central aisle, between two big studios' : 'на централната алея, между две големи студия')
  return str
    .replaceAll('{name}', game.name || (lang === 'en' ? 'Alex' : 'Алекс'))
    .replaceAll('{game}', title)
    .replaceAll('{booth}', booth)
}

/** All theory nodes in order — used by the Notebook. */
export function allLessons () {
  const out = []
  chapters.forEach(ch => {
    Object.entries(ch.nodes).forEach(([id, n]) => {
      if (n.type === 'theory') out.push({ chapter: ch, id, node: n })
    })
  })
  return out
}

export const glossary = [
  { t: { bg: 'Игра', en: 'Game' }, d: { bg: 'Ситуация с поне двама играчи, при която печалбата на всеки зависи от изборите на всички.', en: 'A situation with at least two players where each one’s payoff depends on everyone’s choices.' } },
  { t: { bg: 'Стратегия', en: 'Strategy' }, d: { bg: 'Пълен план какво ще направи играчът във всяка ситуация.', en: 'A complete plan of what a player will do in every situation.' } },
  { t: { bg: 'Матрица на печалбите', en: 'Payoff matrix' }, d: { bg: 'Таблица с печалбите на играчите за всеки профил от стратегии.', en: 'A table of players’ payoffs for every strategy profile.' } },
  { t: { bg: 'Доминантна стратегия', en: 'Dominant strategy' }, d: { bg: 'Стратегия, която е по-добра от всички останали, каквото и да правят другите.', en: 'A strategy that beats all others whatever the other players do.' } },
  { t: { bg: 'Парето оптималност', en: 'Pareto optimality' }, d: { bg: 'Изход, при който не можеш да подобриш някого, без да влошиш друг.', en: 'An outcome where nobody can be made better off without making someone worse off.' } },
  { t: { bg: 'Най-добър отговор', en: 'Best response' }, d: { bg: 'Стратегията с най-висока печалба при дадените стратегии на другите.', en: 'The strategy with the highest payoff given the others’ strategies.' } },
  { t: { bg: 'Равновесие на Наш', en: 'Nash equilibrium' }, d: { bg: 'Профил, в който всеки играе най-добър отговор — никой не печели от едностранна промяна.', en: 'A profile where everyone plays a best response — nobody gains from a unilateral change.' } },
  { t: { bg: 'Фокална точка', en: 'Focal point' }, d: { bg: 'Изход, който изпъква естествено и помага за координация без комуникация (Шелинг).', en: 'An outcome that naturally stands out and helps coordination without communication (Schelling).' } },
  { t: { bg: 'Смесена стратегия', en: 'Mixed strategy' }, d: { bg: 'Вероятностно разпределение върху чистите стратегии.', en: 'A probability distribution over pure strategies.' } },
  { t: { bg: 'Принцип на безразличието', en: 'Indifference principle' }, d: { bg: 'В смесено равновесие всеки смесва така, че другият да е безразличен.', en: 'In a mixed equilibrium each player mixes to make the other indifferent.' } },
  { t: { bg: 'Обратна индукция', en: 'Backward induction' }, d: { bg: 'Решаване на дърво на играта от листата към корена.', en: 'Solving a game tree from the leaves to the root.' } },
  { t: { bg: 'Съвършено равновесие в подигрите', en: 'Subgame-perfect equilibrium' }, d: { bg: 'Равновесие, което е рационално във всяка подигра; изключва празните заплахи.', en: 'An equilibrium that is rational in every subgame; rules out empty threats.' } },
  { t: { bg: 'Дисконтов фактор δ', en: 'Discount factor δ' }, d: { bg: 'Колко струва днес единица печалба утре; „сянката на бъдещето“.', en: 'What a unit of payoff tomorrow is worth today; “the shadow of the future”.' } },
  { t: { bg: 'Око за око', en: 'Tit for Tat' }, d: { bg: 'Сътрудничи първо, после повтаряй предишния ход на другия.', en: 'Cooperate first, then copy the other’s previous move.' } },
  { t: { bg: 'Свободен ездач', en: 'Free rider' }, d: { bg: 'Който ползва общо благо, без да допринася.', en: 'Someone who enjoys a shared good without contributing.' } },
  { t: { bg: 'Дизайн на механизми', en: 'Mechanism design' }, d: { bg: 'Създаване на правила, при които егоистичните играчи постигат желан резултат.', en: 'Designing rules so selfish players reach a desired outcome.' } },
  { t: { bg: 'Търг на Викри', en: 'Vickrey auction' }, d: { bg: 'Запечатан търг, при който печели най-високата оферта, но плаща втората. Честността е доминантна.', en: 'A sealed auction where the top bid wins but pays the second-highest. Honesty is dominant.' } },
  { t: { bg: 'Очаквана стойност', en: 'Expected value' }, d: { bg: 'Средна печалба, претеглена с вероятностите на изходите.', en: 'Average payoff weighted by the probabilities of outcomes.' } }
]
