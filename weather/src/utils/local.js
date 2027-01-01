// 本地轻量运营能力：打卡、收藏（无需登录，数据保存在浏览器本地）

const CHECKIN_KEY = 'zen_checkin'
const FAVORITE_KEY = 'zen_favorites'
const MEMO_KEY = 'zen_memos'

function todayStr() {
  const d = new Date()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${d.getFullYear()}-${m}-${day}`
}

function readJson(key, fallback) {
  try {
    const val = JSON.parse(localStorage.getItem(key))
    return val == null ? fallback : val
  } catch (e) {
    return fallback
  }
}

function writeJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val))
  } catch (e) {
    // 本地存储不可用时静默降级
  }
}

export function getCheckInInfo() {
  const info = readJson(CHECKIN_KEY, { lastDate: '', streak: 0, total: 0 })
  const today = todayStr()
  const checkedToday = info.lastDate === today
  return { streak: info.streak, total: info.total, checkedToday }
}

// 今日打卡，连续天数自动累加/中断
export function checkInToday() {
  const today = todayStr()
  const info = readJson(CHECKIN_KEY, { lastDate: '', streak: 0, total: 0 })
  if (info.lastDate === today) {
    return { streak: info.streak, total: info.total, checkedToday: true }
  }
  const yesterday = new Date(Date.now() - 86400000)
  const y = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`
  info.streak = info.lastDate === y ? info.streak + 1 : 1
  info.total = info.total + 1
  info.lastDate = today
  writeJson(CHECKIN_KEY, info)
  return { streak: info.streak, total: info.total, checkedToday: true }
}

export function getFavorites() {
  return readJson(FAVORITE_KEY, [])
}

export function getFavoriteCount() {
  return getFavorites().length
}

export function isFavorite(type, content) {
  return getFavorites().some(item => item.type === type && item.content === content)
}

// ============ 日程备忘录（本地存储） ============
export function getTodayStr() {
  return todayStr()
}

export function getMemos() {
  const list = readJson(MEMO_KEY, [])
  return list.sort((a, b) => {
    const ka = `${a.date || '9999-99-99'} ${a.time || '23:59'}`
    const kb = `${b.date || '9999-99-99'} ${b.time || '23:59'}`
    return ka.localeCompare(kb)
  })
}

export function saveMemos(list) {
  writeJson(MEMO_KEY, list)
}

export function addMemo(memo) {
  const list = getMemos()
  list.push({
    id: Date.now() + Math.random().toString(36).slice(2, 6),
    title: memo.title,
    date: memo.date || todayStr(),
    time: memo.time || '',
    priority: memo.priority || 'normal',
    done: false,
    ts: Date.now()
  })
  writeJson(MEMO_KEY, list)
  return getMemos()
}

export function toggleMemo(id) {
  const list = getMemos()
  const target = list.find(m => m.id === id)
  if (target) {
    target.done = !target.done
    writeJson(MEMO_KEY, list)
  }
  return getMemos()
}

export function removeMemo(id) {
  const list = getMemos().filter(m => m.id !== id)
  writeJson(MEMO_KEY, list)
  return list
}

// 切换收藏状态，返回切换后是否已收藏
export function toggleFavorite(item) {
  const list = getFavorites()
  const idx = list.findIndex(f => f.type === item.type && f.content === item.content)
  if (idx >= 0) {
    list.splice(idx, 1)
    writeJson(FAVORITE_KEY, list)
    return false
  }
  list.unshift({ ...item, ts: Date.now() })
  writeJson(FAVORITE_KEY, list)
  return true
}
