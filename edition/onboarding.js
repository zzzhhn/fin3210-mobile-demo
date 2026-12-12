'use strict'

const previewBasePath = new URL('.', document.baseURI).pathname

const simulationKey = 'fin3210.simulation'
const temporaryKey = 'fin3210.temporary'
const tipKey = 'fin3210.readingTip'
const revisionKeys = ['v1', 'v2'].map(version => 'fin3210.morningBrief.preferences.' + version)
let simulation = null
let temporary = null

class PreferenceStorageError extends Error {
  constructor(message, options) {
    super(message, options)
    this.name = 'PreferenceStorageError'
  }
}

function withStorage(name, action) {
  try {
    return action(window[name])
  } catch (cause) {
    throw new PreferenceStorageError('浏览器暂时无法读取或保存自选。', {cause})
  }
}

function preferencePrefix() {
  if (temporary !== null) return 'temporary.'
  return simulation ? 'trial.' : ''
}

function withPreferences(key, action) {
  const prefix = preferencePrefix()
  return withStorage(prefix ? 'sessionStorage' : 'localStorage', storage => action(storage, prefix + key))
}

function readPreferences(key) {
  const raw = withPreferences(key, (storage, name) => storage.getItem(name))
  if (raw === null) return null
  let revisions
  try {
    revisions = JSON.parse(raw)
  } catch {
    // A present but unreadable value must not be treated as a new visitor.
  }
  if (Array.isArray(revisions) && revisions.every(validRevision)) return revisions
  throw new PreferenceStorageError('保存的自选无法读取。')
}

function validRevision(revision) {
  if (!revision || typeof revision !== 'object') return false
  const {stockIds, sectorIds, effectiveDate} = revision
  const ids = list => Array.isArray(list) && list.every(id => typeof id === 'string' && id.length > 0)
  if (!ids(stockIds) || !ids(sectorIds) || typeof effectiveDate !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(effectiveDate)) return false
  const date = new Date(effectiveDate + 'T00:00:00Z')
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === effectiveDate
}

function writePreferences(key, value) {
  const serialized = JSON.stringify(value)
  withPreferences(key, (storage, name) => storage.setItem(name, serialized))
}

function withReadingTip(action) {
  try {
    return withPreferences(tipKey, action)
  } catch {
    // A reading hint must never interrupt selection or navigation.
  }
}

function clearSessionPreferences(storage, prefix) {
  for (const key of [...revisionKeys, tipKey, 'fin3210.openEdition']) storage.removeItem(prefix + key)
}

function temporaryReturnPath() {
  const query = temporary?.slice(temporary.indexOf('|') + 1)
  return previewBasePath + (/^[?#]/.test(query) ? query : '')
}

function startTemporary() {
  const entry = temporary === null ? location.search + location.hash : temporaryReturnPath().slice(previewBasePath.length)
  withStorage('sessionStorage', storage => {
    clearSessionPreferences(storage, 'temporary.')
    storage.setItem(temporaryKey, Date.now() + '|' + entry)
  })
  location.replace(previewBasePath + '?page=picker')
}

function setupReplay() {
  try {
    const markers = withStorage('sessionStorage', storage => [
      storage.getItem(simulationKey), storage.getItem(temporaryKey)
    ])
    simulation = markers[0]
    temporary = markers[1]
  } catch {
    // Local preferences can still be read if session storage is unavailable.
  }
  const menu = select('#replay')
  const mode = select('#mode')
  mode.hidden = false
  const exit = menu.querySelector('[value="exit"]')
  if (temporary !== null) {
    mode.textContent = '临时自选'
    exit.textContent = '退出临时自选'
    exit.hidden = false
    menu.querySelector('[value="restart"]').hidden = true
  } else if (simulation) {
    mode.textContent = '模拟中'
    exit.hidden = false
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
    try {
      const destination = temporary === null ? previewBasePath : temporaryReturnPath()
      withStorage('sessionStorage', storage => {
        if (temporary !== null) {
          clearSessionPreferences(storage, 'temporary.')
          storage.removeItem(temporaryKey)
        } else {
          clearSessionPreferences(storage, 'trial.')
          if (menu.returnValue === 'restart') storage.setItem(simulationKey, String(Date.now()))
          else storage.removeItem(simulationKey)
        }
      })
      location.replace(destination)
    } catch (error) {
      wx.showToast({title: error.message})
    }
  }
  window.addEventListener('pageshow', event => {
    if (!event.persisted) return
    try {
      const changed = withStorage('sessionStorage', storage =>
        storage.getItem(simulationKey) !== simulation || storage.getItem(temporaryKey) !== temporary)
      if (changed) {
        event.stopImmediatePropagation()
        location.replace(previewBasePath)
      }
    } catch (error) {
      if (preferencePrefix()) showPreferenceRecovery(error)
    }
  })
}

function showReadingTip() {
  if (!withReadingTip((storage, key) => storage.getItem(key))) {
    select('.reading-tip')?.remove()
    return
  }
  if (select('.reading-tip')) return
  const focus = select('.brief-focus')
  if (!focus) return
  const instruction = focus.querySelector('.focus-link') ? '点带下划线的文字，看详情和来源。'
    : select('.feed-row[role="button"]') ? '点股票或板块，查看详情。'
    : select('.market-news-link[role="button"]') ? '点新闻标题，查看消息来源。' : ''
  if (!instruction) return
  const tip = document.createElement('div')
  tip.className = 'reading-tip'
  const dismiss = document.createElement('button')
  dismiss.textContent = '知道了'
  const markRead = () => withReadingTip((storage, key) => storage.removeItem(key))
  dismiss.onclick = () => {
    markRead()
    tip.remove()
  }
  tip.append(instruction, dismiss)
  focus.append(tip)
  document.addEventListener('click', event => {
    if (event.target.closest('.focus-link,.market-news-link,.feed-row')) markRead()
  }, true)
}
