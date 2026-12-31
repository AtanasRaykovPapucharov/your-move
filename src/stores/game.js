import { defineStore, acceptHMRUpdate } from 'pinia'
import { chapters, getNode, chapterById } from 'src/content'
import { achievements } from 'src/content/achievements'
import { reportEnding, hubChapter, hubStatus, hubComplete } from '../hub.js'

const KEY = 'gtq-save-v1'
const clamp = v => Math.max(0, Math.min(100, Math.round(v)))

function freshState () {
  return {
    started: false,
    name: '',
    gameTitle: '',
    chapter: 'ch1',
    node: 'start',
    stats: { knowledge: 0, energy: 70, social: 15, love: 0, band: 0, project: 0 },
    flags: {},
    visited: {},
    completed: [],
    quiz: {},
    tasks: {},
    labs: {},
    history: [],
    achievements: [],
    endings: [],
    resume: null,
    toasts: [],
    updatedAt: null
  }
}

function load () {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return freshState()
    return { ...freshState(), ...JSON.parse(raw), toasts: [] }
  } catch { return freshState() }
}

export const STAT_META = {
  knowledge: { icon: 'school', color: 'primary' },
  project: { icon: 'sports_esports', color: 'secondary' },
  social: { icon: 'groups', color: 'info' },
  love: { icon: 'favorite', color: 'pink-5' },
  band: { icon: 'music_note', color: 'deep-purple-4' },
  energy: { icon: 'bolt', color: 'amber-8' }
}

export const useGameStore = defineStore('game', {
  state: () => load(),

  getters: {
    currentChapter: s => chapterById(s.chapter),
    currentNode: s => getNode(s.chapter, s.node),
    chapterIndex: s => chapters.findIndex(c => c.id === s.chapter),
    isUnlocked: s => id => {
      const i = chapters.findIndex(c => c.id === id)
      if (i <= 0) return true
      return s.completed.includes(chapters[i - 1].id) || s.chapter === id || s.completed.includes(id)
    },
    chapterProgress: s => id => {
      if (s.completed.includes(id)) return 1
      const ch = chapterById(id)
      if (!ch) return 0
      const keys = Object.keys(ch.nodes)
      const seen = keys.filter(k => s.visited[`${id}:${k}`]).length
      return Math.min(0.99, seen / Math.max(1, keys.length - 1))
    },
    quizTotals: s => {
      let score = 0, total = 0
      Object.values(s.quiz).forEach(q => { score += q.score; total += q.total })
      return { score, total, pct: total ? Math.round(100 * score / total) : 0 }
    },
    tasksSolved: s => Object.values(s.tasks).filter(v => v === 'solved').length,
    /** 0–100: тестове 50%, задачи 25%, проект 25% (за сертификата и хъба) */
    finalScore: s => {
      let sc = 0, tot = 0
      Object.values(s.quiz).forEach(q => { sc += q.score; tot += q.total })
      const quizPct = tot ? sc / tot : 0
      const tasks = Object.values(s.tasks).filter(v => v === 'solved').length / 7
      return Math.round(100 * (0.5 * quizPct + 0.25 * Math.min(1, tasks) + 0.25 * s.stats.project / 100))
    },
    overall: s => {
      const done = s.completed.length
      return Math.round(100 * done / chapters.length)
    }
  },

  actions: {
    persist () {
      this.updatedAt = Date.now()
      const { toasts, ...rest } = this.$state
      localStorage.setItem(KEY, JSON.stringify(rest))
    },

    newGame (name) {
      // endings found and achievements earned are a collection that survives a new playthrough
      const keep = { endings: [...this.endings], achievements: [...this.achievements] }
      Object.assign(this, freshState(), keep)
      this.started = true
      this.name = (name || '').trim() || 'Алекс'
      this.markVisited()
      hubChapter(this.chapter)
      this.reportStatus()
      this.persist()
    },

    resetAll () {
      Object.assign(this, freshState())
      localStorage.removeItem(KEY)
    },

    snapshot () {
      this.history.push(JSON.parse(JSON.stringify({
        chapter: this.chapter, node: this.node, stats: this.stats, flags: this.flags
      })))
      if (this.history.length > 40) this.history.shift()
    },

    back () {
      const h = this.history.pop()
      if (!h) return false
      Object.assign(this, { chapter: h.chapter, node: h.node, stats: h.stats, flags: h.flags })
      this.persist()
      return true
    },

    applyEffects (effects = {}) {
      const changes = []
      Object.entries(effects).forEach(([k, d]) => {
        if (!(k in this.stats) || !d) return
        const before = this.stats[k]
        this.stats[k] = clamp(before + d)
        if (this.stats[k] !== before) changes.push({ stat: k, delta: this.stats[k] - before })
      })
      if (changes.length) this.toasts.push({ id: Math.random(), changes })
    },

    markVisited () {
      const k = `${this.chapter}:${this.node}`
      const first = !this.visited[k]
      this.visited[k] = true
      const node = this.currentNode
      if (!node) return
      if (first) {
        if (node.onEnter) this.applyEffects(node.onEnter)
        if (node.set) Object.assign(this.flags, node.set)
      }
      if (node.achieve) this.unlock(node.achieve)
      if (node.type === 'ending') {
        if (!this.completed.includes(this.chapter)) this.completed.push(this.chapter)
        if (node.tier && !this.endings.includes(node.tier)) this.endings.push(node.tier)
        if (first) hubComplete(this.finalScore)
        ;(node.epilogue || []).forEach(e => { if (e.achieve && e.if(this)) this.unlock(e.achieve) })
      }
    },

    unlock (id) {
      if (!this.achievements.includes(id) && achievements[id]) {
        this.achievements.push(id)
        reportEnding(id) // Game Book Hub: трофей в профила
        this.toasts.push({ id: Math.random(), achievement: id })
      }
    },

    resolve (target) {
      let [ch, nd] = target.includes(':') ? target.split(':') : [this.chapter, target]
      let node = getNode(ch, nd)
      let guard = 0
      while (node && node.type === 'branch' && guard++ < 10) {
        const hit = node.cases.find(c => c.if(this))
        const t = hit ? hit.to : node.else
        ;[ch, nd] = t.includes(':') ? t.split(':') : [ch, t]
        node = getNode(ch, nd)
      }
      return { ch, nd }
    },

    goto (target, { effects, set } = {}) {
      if (!target) return
      this.snapshot()
      if (effects) this.applyEffects(effects)
      if (set) Object.assign(this.flags, typeof set === 'function' ? set(this) : set)
      let { ch, nd } = this.resolve(target)
      const changed = ch !== this.chapter
      if (changed && !this.completed.includes(this.chapter)) {
        this.completed.push(this.chapter)
      }
      // replay of an earlier chapter caught up with the saved position → return there
      if (changed && this.resume && chapters.findIndex(c => c.id === ch) >= chapters.findIndex(c => c.id === this.resume.chapter)) {
        ;({ chapter: ch, node: nd } = this.resume)
        this.resume = null
      }
      this.chapter = ch
      this.node = nd
      this.markVisited()
      if (changed) hubChapter(ch)
      this.reportStatus()
      this.persist()
    },

    /** „Докъде си стигнал“ в профила в хъба */
    reportStatus () {
      const c = chapterById(this.chapter)
      if (!c) return
      const pct = Math.round(100 * (this.completed.length + (this.completed.includes(this.chapter) ? 0 : this.chapterProgress(this.chapter))) / chapters.length)
      hubStatus(`Глава ${c.num}: ${c.title.bg}`, `Chapter ${c.num}: ${c.title.en}`, Math.min(100, pct))
    },

    /** Back to where you were before replaying an earlier chapter */
    resumeReplay () {
      if (!this.resume) return
      this.snapshot()
      this.chapter = this.resume.chapter
      this.node = this.resume.node
      this.resume = null
      this.reportStatus()
      this.persist()
    },

    choose (choice) {
      this.goto(choice.to, { effects: choice.effects, set: choice.set })
    },

    jumpToChapter (id) {
      if (!this.isUnlocked(id)) return
      if (this.resume && id === this.resume.chapter) return this.resumeReplay()
      this.snapshot()
      const from = chapters.findIndex(c => c.id === this.chapter), to = chapters.findIndex(c => c.id === id)
      // replaying an earlier chapter: remember the furthest point so the reader can come back
      if (to < from && !this.resume) this.resume = { chapter: this.chapter, node: this.node }
      if (this.resume && to >= chapters.findIndex(c => c.id === this.resume.chapter)) this.resume = null
      this.chapter = id
      this.node = 'start'
      this.markVisited()
      hubChapter(id)
      this.reportStatus()
      this.persist()
    },

    recordQuiz (key, score, total) {
      const prev = this.quiz[key]
      if (!prev) {
        this.applyEffects({ knowledge: Math.round(12 * score / total) })
      }
      if (!prev || score > prev.score) this.quiz[key] = { score, total }
      if (score === total) this.unlock('perfect')
      this.persist()
    },

    recordTask (key, result) {
      const prev = this.tasks[key]
      if (prev === 'solved') return
      this.tasks[key] = result
      if (result === 'solved') this.applyEffects({ knowledge: 6, project: 2 })
      if (this.tasksSolved >= 5) this.unlock('solver')
      this.persist()
    },

    recordLab (key) {
      if (!this.labs[key]) {
        this.labs[key] = true
        this.applyEffects({ knowledge: 2 })
        if (Object.keys(this.labs).length >= 4) this.unlock('scientist')
        this.persist()
      }
    },

    setGameTitle (t) { this.gameTitle = t; this.persist() }
  }
})

if (import.meta.hot) import.meta.hot.accept(acceptHMRUpdate(useGameStore, import.meta.hot))
