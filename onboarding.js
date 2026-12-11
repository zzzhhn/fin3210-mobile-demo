'use strict'

const previewBasePath = new URL('.', document.baseURI).pathname

// Simulations are isolated to the current tab, including edits made after onboarding.
const simulationKey = 'fin3210.simulation'
const simulation = sessionStorage.getItem(simulationKey)
const preferences = simulation ? sessionStorage : localStorage
const storageKey = key => simulation ? 'trial.' + key : key
const tipKey = 'fin3210.readingTip'

function setupReplay() {
  const menu = select('#replay')
  const mode = select('#mode')
  mode.hidden = false
  if (simulation) {
    mode.textContent = '模拟中'
    menu.querySelector('[value="exit"]').hidden = false
  }
  mode.onclick = () => {
    menu.returnValue = ''
    menu.showModal()
  }
  menu.onclick = event => {
    if (event.target === menu) menu.close('cancel')
  }
  menu.onclose = () => {
    if (!['restart', 'exit'].includes(menu.returnValue)) return
    for (const version of ['v1', 'v2']) {
      sessionStorage.removeItem('trial.fin3210.morningBrief.preferences.' + version)
    }
    sessionStorage.removeItem('trial.' + tipKey)
    if (menu.returnValue === 'restart') sessionStorage.setItem(simulationKey, String(Date.now()))
    else sessionStorage.removeItem(simulationKey)
    location.replace(previewBasePath)
  }
  window.addEventListener('pageshow', event => {
    if (event.persisted && sessionStorage.getItem(simulationKey) !== simulation) location.replace(previewBasePath)
  })
}

function showReadingTip() {
  const key = storageKey(tipKey)
  if (!preferences.getItem(key) || select('.reading-tip')) return
  const focus = select('.brief-focus')
  if (!focus) return
  const tip = document.createElement('div')
  tip.className = 'reading-tip'
  const dismiss = document.createElement('button')
  dismiss.textContent = '知道了'
  function finish() {
    preferences.removeItem(key)
    tip.remove()
  }
  dismiss.onclick = finish
  const hasLink = focus.querySelector('.focus-link')
  tip.append(hasLink ? '点蓝色关键词看详情和消息来源。' : '点下方的股票或板块，查看详情。', dismiss)
  focus.append(tip)
  document.addEventListener('click', event => {
    if (event.target.closest('.focus-link,.market-news-link,.feed-row')) finish()
  }, true)
}
