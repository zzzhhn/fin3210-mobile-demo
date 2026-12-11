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
  navigateTo: ({url}) => location.assign(address(url, true)),
  redirectTo: ({url}) => location.replace(address(url, false)),
  reLaunch: ({url}) => location.replace(address(url, false)),
  navigateBack({success} = {}) {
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

// Keep the header and actions still while a new panel takes their place.
function enterPanel(panel, direction) {
  if (!panel?.animate || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
  panel.getAnimations().find(animation => animation.id === 'panel')?.cancel()
  panel.animate([
    {opacity: .55, transform: 'translateX(' + direction * 14 + 'px)'},
    {opacity: 1, transform: 'none'}
  ], {id: 'panel', duration: 215, easing: 'cubic-bezier(.2,.75,.25,1)'})
}

// Animate only the incoming reading column. Native history owns navigation.
function enterPage(restored = false) {
  const panel = select('.screen')
  if (!panel?.animate || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
  const activation = window.navigation?.activation
  const type = performance.getEntriesByType('navigation')[0]?.type
  const traversal = restored || type === 'back_forward' || activation?.navigationType === 'traverse'
  if (!traversal && (!hasParent || type === 'reload')) return
  const goingBack = traversal && (activation?.from?.index == null ||
    activation.from.index > activation.entry.index)
  panel.animate([
    {opacity: .84, transform: 'translateX(' + (goingBack ? -8 : 8) + 'px)'},
    {opacity: 1, transform: 'none'}
  ], {duration: 165, easing: 'cubic-bezier(.2,.7,.3,1)'})
}

function setupTabs(tabs) {
  const buttons = [...tabs.querySelectorAll('.tab')]
  let previous
  function align() {
    const active = tabs.querySelector('.active')
    if (!active) return
    const rect = active.getBoundingClientRect()
    const center = rect.left - tabs.getBoundingClientRect().left + rect.width / 2
    tabs.style.setProperty('--center', center + 'px')
    for (const button of buttons) button.setAttribute('aria-pressed', button === active)
    if (previous && previous !== active) {
      enterPanel(select('.choices,.feed,.screen > .state'), active === buttons[0] ? -1 : 1)
    }
    previous = active
  }
  // Counts, font metrics and viewport changes can all shift the active label.
  const resize = new ResizeObserver(align)
  for (const button of buttons) resize.observe(button)
  new MutationObserver(align).observe(tabs, {subtree: true, attributes: true, attributeFilter: ['class']})
  align()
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
  if (isBrief) {
    history.scrollRestoration = 'manual'
    window.addEventListener('pagehide', () => {
      history.replaceState({tab: app.data.tab, expanded: app.data.showAllMarketNews, y: scrollY}, '')
    })
    // Restore even when the saved tab was empty, so its add action remains reachable.
    if (history.state?.tab) app.setData({tab: history.state.tab})
  }
  methods.onLoad?.call(app, Object.fromEntries(params))
  methods.onShow?.call(app)
  if (isBrief && history.state?.y) {
    const y = history.state.y
    app.refresh().then(() => requestAnimationFrame(() => {
      scrollTo(0, y)
      enterPage()
    }))
  } else enterPage()
  window.addEventListener('pagehide', () => methods.onHide?.call(app))
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return
    if (isBrief && useService) return location.reload()
    methods.onShow?.call(app)
    enterPage(true)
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
    if (control.matches('.selected-line')) control.click()
    else activate(control)
  })
  function activate(control) {
    for (const type of ['mousedown', 'mouseup']) {
      control.dispatchEvent(new MouseEvent(type, {bubbles: true}))
    }
  }
  // WeChat tap is synthesized from pointer events. Bridge keyboard activation too.
  document.addEventListener('click', event => {
    const button = event.target.closest('page button')
    if (event.detail === 0 && button && !button.disabled) {
      activate(button)
    }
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
