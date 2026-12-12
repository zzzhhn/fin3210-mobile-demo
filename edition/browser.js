'use strict'

const select = selector => document.querySelector(selector)
const serviceConfig = {mode: useService ? 'http' : 'demo', httpBase: ''}
const cache = new Map()
function load(id) {
  if (!cache.has(id)) {
    const module = {exports: {}}
    cache.set(id, module)
    factories[id](module)
  }
  return cache.get(id).exports
}

const params = new URLSearchParams(location.search)
const route = 'pages/' + params.get('page') + '/index'
const page = Object.hasOwn(titles, route) ? route : 'pages/brief/index'
const back = document.querySelector('#back')
const toast = document.querySelector('#toast')
const hasParent = params.has('from') && document.referrer.startsWith(location.origin + previewBasePath)
const getCurrentPages = () => hasParent ? [null, page] : [page]
function address(url, push) {
  const target = new URL(url, location.origin)
  const id = target.pathname.slice(1)
  if (!Object.hasOwn(titles, id)) throw Error('Unknown page')
  target.searchParams.set('page', id.split('/')[1])
  if (push) target.searchParams.set('from', page.split('/')[1])
  return previewBasePath + target.search
}

let toastTimer
function usePreferenceStorage(action) {
  try {
    return action()
  } catch (error) {
    if (!useService && error instanceof PreferenceStorageError) showPreferenceRecovery(error)
    throw error
  }
}

const wx = {
  hideKeyboard: () => document.activeElement?.blur(),
  stopPullDownRefresh() {},
  pageScrollTo({selector}) {
    const section = select(selector)
    section?.focus({preventScroll: true})
    section?.scrollIntoView({block: 'start'})
  },
  getStorageSync: key => usePreferenceStorage(() => readPreferences(key)),
  setStorageSync: (key, value) => usePreferenceStorage(() => writePreferences(key, value)),
  async request({url, data, success, fail}) {
    try {
      const response = await fetch(url, {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data), signal: AbortSignal.timeout(20000)
      })
      success({data: await response.json()})
    } catch {
      fail({errMsg: '暂时无法连接早报服务'})
    }
  },
  navigateTo({url}) {
    rememberPosition?.()
    location.assign(address(url, true))
  },
  redirectTo: ({url}) => location.replace(address(url, false)),
  reLaunch: ({url}) => location.replace(address(url, false)),
  navigateBack({success} = {}) {
    if (success && hasParent && page === 'pages/picker/index') {
      try { sessionStorage.setItem(savedKey, String(Date.now())) } catch { /* Feedback is optional. */ }
      history.back()
      return
    }
    if (hasParent) history.back()
    else location.replace(previewBasePath)
    success?.()
  },
  setNavigationBarTitle({title}) {
    document.title = document.querySelector('#title').textContent = title
  },
  showToast({title}) {
    clearTimeout(toastTimer)
    toast.textContent = title
    toast.hidden = false
    toastTimer = setTimeout(() => { toast.hidden = true }, 1800)
  },
  openExternalSource(value) {
    try {
      const url = new URL(value)
      if (url.protocol === 'https:' || url.protocol === 'http:') {
        window.open(url.href, '_blank', 'noopener,noreferrer')
      }
    } catch { /* No external navigation without a valid source URL. */ }
  },
  async setClipboardData({data, success}) {
    try {
      await navigator.clipboard.writeText(data)
      success?.()
    } catch {
      window.prompt('原文链接', data)
    }
  }
}

function showPreferenceRecovery(error) {
  const recovery = select('#preference-recovery')
  if (!recovery.hidden) return

  const heading = select('#recovery-title')
  const continueButton = select('#temporary-continue')
  heading.textContent = error.message
  if (temporary !== null) continueButton.textContent = '重新开始临时自选'
  continueButton.onclick = () => {
    try {
      startTemporary()
    } catch {
      select('#recovery-feedback').textContent = '无法保存临时自选。请允许浏览器使用站点存储后重试。'
    }
  }
  select('#recovery-retry').onclick = () => location.reload()
  select('#page-content').hidden = true
  if (!preferencePrefix()) select('#mode').hidden = true
  back.style.visibility = 'hidden'
  recovery.hidden = false
  heading.focus()
}

// Keep the page shell still. Back restores the previous reading position without motion.
function enterPage() {
  const type = performance.getEntriesByType('navigation')[0]?.type
  if (!hasParent || type !== 'navigate' || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
  select('.screen')?.animate?.([
    {opacity: .88, transform: 'translateY(5px)'},
    {opacity: 1, transform: 'none'}
  ], {duration: 165, easing: 'cubic-bezier(.2,.7,.3,1)'})
}

function setupTabs(tabs) {
  const buttons = [...tabs.querySelectorAll('.tab')]
  tabs.onkeydown = event => {
    const current = buttons.indexOf(event.target)
    if (current < 0) return
    const index = {ArrowLeft: (current + buttons.length - 1) % buttons.length,
      ArrowRight: (current + 1) % buttons.length, Home: 0, End: buttons.length - 1}[event.key]
    if (index == null) return
    event.preventDefault()
    buttons[index].focus()
    buttons[index].click()
  }
}

// The native page stack shares the last readable edition. Browser routes reload JS,
// so pass the same snapshot across a tab's detail/source pages.
function connectReplayPages(profile) {
  const api = load('services/api')
  const reports = load('utils/report')
  const scope = JSON.stringify([profile.stockIds, profile.sectorIds, profile.effectiveDate])
  const key = preferencePrefix() + 'fin3210.openEdition'
  if (params.has('reportId')) {
    try {
      const saved = JSON.parse(sessionStorage.getItem(key))
      if (saved && saved.scope === scope) {
        const report = reports.reportRecord(saved.edition, api.isDemo)
        if (report && report.id === params.get('reportId')) reports.rememberReport(report)
      }
    } catch { /* The page can still fetch its edition normally. */ }
  } else if (page === 'pages/brief/index') {
    let received
    const getLatestBrief = api.getLatestBrief
    api.getLatestBrief = async () => {
      received = await getLatestBrief()
      return received
    }
    const remember = reports.rememberReport
    reports.rememberReport = report => {
      const retained = report && reports.recentReport(report.id) === report
      remember(report)
      // Cache only an edition accepted for display. An empty or older reply
      // may arrive while the page still shows the previous usable response.
      if (retained || !report?.id || !report.hasContent || !received || (received.id !== report.id && received.date !== report.id)) return
      try {
        sessionStorage.setItem(key, JSON.stringify({scope, edition: received}))
      } catch { /* An unavailable tab cache must never block reading. */ }
    }
  }
}

// Mirror native half-screen dialog behaviour without creating a second source of selection state.
function setupSelectedSheet(app, methods) {
  const background = [select('header'), select('.picker'), select('.picker-footer')]
  let sheet
  const sync = () => {
    const next = select('.selected-sheet')
    if (sheet === next) return
    sheet = next
    for (const element of background) element.inert = Boolean(sheet)
    const target = sheet?.querySelector('.selected-head button') || select('.selected-trigger') || select('.picker-tabs .active')
    target?.focus({preventScroll: Boolean(sheet)})
  }
  new MutationObserver(sync).observe(select('page'), {childList: true})
  document.addEventListener('keydown', event => {
    if (!sheet) return
    if (event.key === 'Escape') {
      event.preventDefault()
      methods.closeSelected.call(app)
    }
    if (event.key !== 'Tab') return
    const controls = [...sheet.querySelectorAll('button:not(:disabled)')]
    const first = controls[0], last = controls.at(-1)
    if ((event.shiftKey && document.activeElement === first) || (!event.shiftKey && document.activeElement === last)) {
      event.preventDefault()
      if (event.shiftKey) last.focus()
      else first.focus()
    }
  })
}

function sheetMethods(methods) {
  const close = methods.closeSelected
  const remove = methods.removeSelected
  let leaving = false
  methods.closeSelected = async function () {
    if (leaving) return
    const sheet = select('.selected-sheet')
    if (sheet?.animate && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      leaving = true
      const options = {duration: 155, easing: 'cubic-bezier(.45,0,.65,1)', fill: 'forwards'}
      const mask = select('.selected-backdrop')
      mask?.animate([{opacity: getComputedStyle(mask).opacity}, {opacity: 0}], options)
      await sheet.animate([{transform: getComputedStyle(sheet).transform}, {transform: 'translateY(100%)'}], options)
        .finished.catch(() => {})
      leaving = false
    }
    close.call(this)
  }
  methods.removeSelected = function (event) {
    if (leaving) return
    const row = event.currentTarget.dataset
    const index = this.data.selectedItems.findIndex(item => item.tab === row.tab && item.id === row.id)
    remove.call(this, event)
    const remaining = select('.selected-sheet')?.querySelectorAll('.remove-selection')
    remaining?.[Math.min(index, remaining.length - 1)]?.focus({preventScroll: true})
  }
}

// A reload or a history traversal can reconstruct the whole DOM, including the collapsed news list.
// Store only a reference to the opening row, never report text or the user's watchlist.
let rememberPosition
const savedKey = 'fin3210.saved:' + previewBasePath
function readingPosition(app, isBrief) {
  history.scrollRestoration = 'manual'
  let anchor
  const rows = '.feed-row,.focus-link,.market-news-link,.source-link[role="button"],.related-stock,.manage'
  const rowKey = node => [node.classList[0], node.dataset.kind, node.dataset.id || node.dataset.sourceId].join('|')
  function capture(event) {
    anchor = event.target.closest(rows)
  }
  document.addEventListener('pointerdown', capture, true)
  document.addEventListener('focusin', capture, true)
  rememberPosition = () => {
    const state = {y: scrollY, edition: app.data.report?.id || params.get('reportId')}
    if (isBrief) Object.assign(state, {tab: app.data.tab, expanded: app.data.showAllMarketNews})
    if (anchor?.isConnected) {
      state.focusVisible = anchor.matches(':focus-visible')
      state.row = rowKey(anchor)
      state.offset = anchor.getBoundingClientRect().top
    }
    try { history.replaceState(state, '') } catch { /* Some browsers freeze state before pagehide. */ }
  }
  window.addEventListener('pagehide', rememberPosition)
  return () => {
    const state = history.state
    let saved = false
    if (isBrief) {
      try {
        const timestamp = Number(sessionStorage.getItem(savedKey))
        sessionStorage.removeItem(savedKey)
        saved = timestamp > 0 && Math.abs(Date.now() - timestamp) < 15000
      } catch { /* Keep reading when session storage is unavailable. */ }
    }
    if (saved) {
      const {hasSectors, hasStocks} = app.data
      if (hasSectors !== hasStocks) app.setData({tab: hasStocks ? 'stocks' : 'sectors'})
      scrollTo(0, 0)
      wx.showToast({title: '已保存关注'})
      return
    }
    if (!state || !state.edition || (isBrief && state.edition !== app.data.report?.id)) return
    if (isBrief && state.expanded && app.data.market?.news.length > 2) app.setData({showAllMarketNews: true})
    const control = state.row && [...document.querySelectorAll(rows)].find(node => rowKey(node) === state.row)
    const y = control ? scrollY + control.getBoundingClientRect().top - state.offset : state.y
    scrollTo(0, y || 0)
    if (control && !state.focusVisible) {
      control.dataset.touchReturn = 'true'
      control.addEventListener('blur', () => delete control.dataset.touchReturn, {once: true})
    }
    control?.focus({preventScroll: true})
  }
}

async function start() {
  if (!useService) {
    setupReplay()
    const profile = load('services/demo').getProfile()
    if (profile) connectReplayPages(profile)
    if (!profile && page !== 'pages/picker/index') return location.replace(previewBasePath + '?page=picker')
  } else {
    const response = await fetch('/api/morning-brief', {cache: 'no-store', signal: AbortSignal.timeout(8000)})
    if (!response.ok || !(await response.json()).configured) throw Error('Service unavailable')
  }
  const style = document.createElement('link')
  style.rel = 'stylesheet'
  style.href = page.split('/')[1] + '.css'
  await new Promise((resolve, reject) => {
    style.onload = resolve
    style.onerror = reject
    document.head.insertBefore(style, select('#preview-style'))
  })
  mountPage()
}

let spec
function Page(options) { spec = options }

function mountPage() {
  back.style.visibility = hasParent || /\/(detail|source)\//.test(page) ? 'visible' : 'hidden'
  back.onclick = () => wx.navigateBack()
  wx.setNavigationBarTitle({title: titles[page]})

  load(page)
  const {data, ...methods} = spec
  if (page === 'pages/source/index') {
    const loadArticle = methods.load
    methods.load = async function () {
      await loadArticle.call(this)
      const url = this.data.entry?.url
      const actions = select('.article-actions')
      if (!actions || !/^https?:\/\//i.test(url) || actions.querySelector('a')) return
      const original = document.createElement('a')
      original.href = url
      original.target = '_blank'
      original.rel = 'noopener noreferrer'
      original.textContent = '打开原文 ↗'
      actions.prepend(original)
    }
  }
  if (page === 'pages/picker/index') sheetMethods(methods)
  if (page === 'pages/picker/index' && params.get('mode') !== 'edit') {
    const returnToBrief = methods.returnToBrief
    methods.returnToBrief = function () {
      withReadingTip((storage, key) => storage.setItem(key, '1'))
      returnToBrief.call(this)
    }
  }
  if (page === 'pages/brief/index') {
    const loadBrief = methods.loadBrief
    methods.loadBrief = async function (request) {
      await loadBrief.call(this, request)
      if (this.data.report) showReadingTip()
    }
  }
  const definition = glassEasel.getDefaultComponentSpace().define()
    .template({groupList: templates, content: templates[page], fallbackListenerOnNativeNode: true})
    .data(() => data).methods(methods).registerComponent()
  const backend = new glassEasel.CurrentWindowBackendContext()
  backend.onEvent(glassEasel.Event.triggerBackendEvent)
  const app = glassEasel.Component.createWithContext('page', definition, backend)
  const mount = document.querySelector('#mount')
  glassEasel.Element.replaceDocumentElement(app, mount.parentNode, mount)
  // After typing, the HTML value attribute no longer updates the live input.
  new MutationObserver(records => {
    for (const {target} of records) {
      if (target instanceof HTMLInputElement && target.value !== target.defaultValue) {
        target.value = target.defaultValue
      }
    }
  }).observe(document.querySelector('page'), {subtree: true, attributes: true, attributeFilter: ['value']})
  const tabs = select('.tabs')
  if (tabs) setupTabs(tabs)
  if (page === 'pages/picker/index') {
    setupSelectedSheet(app, methods)
    document.addEventListener('focusout', event => {
      if (event.target.matches('.search-input')) methods.blurSearch.call(app)
    })
    document.addEventListener('click', event => {
      if (event.target.closest('.picker-shortcut')) select('.search-input')?.focus()
    })
    window.addEventListener('scroll', () => {
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 40) methods.onReachBottom.call(app)
    }, {passive: true})
  }
  const isBrief = page === 'pages/brief/index'
  const restore = isBrief || page === 'pages/detail/index' ? readingPosition(app, isBrief) : null
  if (isBrief && ['stocks', 'sectors'].includes(history.state?.tab)) {
    app.tabSelected = true
    app.setData({tab: history.state.tab})
  }
  const loading = methods.onLoad?.call(app, Object.fromEntries(params))
  const showing = methods.onShow?.call(app)
  Promise.resolve(showing || loading).then(() => restore?.())
  enterPage()
  window.addEventListener('pagehide', () => methods.onHide?.call(app))
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return
    if (isBrief && useService) return location.reload()
    Promise.resolve(methods.onShow?.call(app)).then(() => restore?.())
  })
  document.addEventListener('input', event => {
    if (event.target.tagName === 'INPUT') {
      methods.onSearch.call(app, {detail: {value: event.target.value}})
    }
  })
  document.addEventListener('keydown', event => {
    if (!['Enter', ' '].includes(event.key) || event.repeat) return
    const control = event.target.closest('page [role="button"],page [role="link"]')
    if (!control) return
    event.preventDefault()
    control.click()
  })
}

start().catch(error => {
  if (!useService && error instanceof PreferenceStorageError) return
  const retry = document.createElement('button')
  retry.className = 'state-action link-button'
  retry.textContent = '加载失败，点击重试'
  retry.onclick = () => location.reload()
  select('#mount')?.replaceChildren(retry)
})
