export default {
  app: { title: 'Your Move', subtitle: 'A gamebook & course in Game Theory', tagline: 'First year. Three friends. One game that has to make it to the expo.' },
  nav: { home: 'Home', map: 'Course', play: 'Read', notebook: 'Notebook', lab: 'Lab', profile: 'Profile', menu: 'Menu' },
  theme: { dark: 'Dark theme', light: 'Light theme', toggle: 'Toggle theme' },
  lang: { toggle: 'Language', bg: 'Български', en: 'English' },
  stats: { knowledge: 'Knowledge', project: 'Project', social: 'Friends', love: 'Heart', band: 'Rock', energy: 'Energy' },
  home: {
    continue: 'Continue', newGame: 'New game', start: 'Start the story',
    namePrompt: 'What is the hero called?', namePlaceholder: 'Alex', nameHint: 'First-year Computer Science student, Sofia University',
    confirmNew: 'Starting a new game will erase your current progress. Continue?',
    lastSaved: 'Last saved', chapter: 'Chapter',
    f1t: 'A real story', f1d: 'Love, parties, a rock band and exam season — your choices drive the plot.',
    f2t: 'A real course', f2d: 'Theory, examples, quizzes and problems — from payoff matrices to mechanism design.',
    f3t: '3D lab', f3d: 'Rotate, tinker, simulate. Equilibria glow.',
    f4t: 'Your game', f4d: 'At the end — the expo. Whether you make it is up to you.',
    curriculum: 'What you will learn'
  },
  map: { readTime: '~{n} min', questions: '{n} question | {n} questions', tasks: '{n} problem | {n} problems', title: 'Course map', locked: 'Locked', done: 'Completed', inProgress: 'In progress', play: 'Read', replay: 'Replay', topics: 'Topics' },
  play: {
    next: 'Next', back: 'Back', continue: 'Continue', chapterDone: 'Chapter complete!', nextChapter: 'Next chapter',
    toMap: 'To the course', theory: 'Theory', quiz: 'Quiz', task: 'Problem', lab: 'Lab', story: 'Story',
    example: 'Example', keyIdea: 'Key idea', drag: 'Drag to rotate', notStarted: 'You have not started the story yet.',
    restart: 'Start over', ending: 'The End', score: 'Score', certificate: 'Certificate',
    replaying: 'You are replaying chapter {n}. Your progress is saved.', resume: 'Back to chapter {n}',
    endingsFound: 'Endings found: {n} of 3', downloadCert: 'Download certificate (PNG)'
  },
  quiz: {
    check: 'Check', next: 'Next question', finish: 'Done', correct: 'Correct!', wrong: 'Not quite.',
    result: 'You got {score} of {total} right', retry: 'Try again', question: 'Question {n} of {total}'
  },
  task: {
    answer: 'Your answer', check: 'Check', hint: 'Hint', solution: 'Solution', solved: 'Solved! +Knowledge',
    wrong: 'Not yet. Try again or open the hint.', showSolution: 'Show solution'
  },
  lab: {
    title: 'Lab', nash: 'Nash equilibria', mixed: 'Mixed strategies', tree: 'Game tree',
    tournament: 'Axelrod tournament', balance: 'Game balance', auction: 'Vickrey auction',
    rowPlayer: 'Player 1 (rows)', colPlayer: 'Player 2 (columns)', equilibria: 'Equilibria', none: 'No pure-strategy equilibrium',
    dominant: 'Dominant strategy', presets: 'Presets', reset: 'Reset', run: 'Run tournament', rounds: 'Rounds',
    noise: 'Noise (mistakes)', strategies: 'Strategies', points: 'points', step: 'Step', solve: 'Solve', expected: 'Expected payoff',
    probability: 'Probability', bestResponse: 'Best response', equilibriumMix: 'Equilibrium mix',
    open: 'Open in the lab', tryIt: 'Try it yourself', random: 'Random game'
  },
  notebook: { title: 'Notebook', empty: 'Lessons you complete will appear here.', glossary: 'Glossary', lessons: 'Lessons', search: 'Search a term', practice: 'Practice', practiceEmpty: 'Practice unlocks after your first quiz.',
    practiceHint: 'Mixed questions from the chapters you have reached ({n} in the bank). No points — training only.', newSet: 'New set', flashcards: 'Flashcards' },
  profile: {
    title: 'Profile', achievements: 'Achievements', quizzes: 'Quizzes', tasks: 'Problems solved', progress: 'Progress',
    settings: 'Settings', textSize: 'Text size', small: 'Small', medium: 'Medium', large: 'Large',
    motion: '3D animations', reset: 'Erase progress', resetConfirm: 'Are you sure? All progress will be erased.',
    game: 'Your game', endings: 'Endings', noGame: 'No title yet', export: 'Export save', import: 'Import save'
  },
  common: { yes: 'Yes', no: 'No', cancel: 'Cancel', ok: 'OK', close: 'Close', of: 'of' }
}
