<template>
  <div class="memo">
    <div class="grid-bg" aria-hidden="true"></div>

    <!-- 门头 -->
    <header class="hero">
      <p class="hero-eyebrow">DAILY PLANNER · 打工不迷路</p>
      <h1 class="hero-title">日程备忘<span class="cursor">_</span></h1>
      <p class="hero-verse">好记性不如烂笔头 · 今日待办一目了然</p>
    </header>

    <!-- 新增备忘 -->
    <section class="add-panel">
      <div class="panel-head">
        <span class="panel-title">新增日程</span>
        <span class="panel-code">// 数据仅保存在本地浏览器</span>
      </div>
      <form class="memo-form" @submit.prevent="submitMemo">
        <input
          class="field field-title"
          v-model.trim="form.title"
          type="text"
          maxlength="80"
          placeholder="要做什么？例如：15:00 前提交周报"
        />
        <input class="field" v-model="form.date" type="date" />
        <input class="field" v-model="form.time" type="time" />
        <select class="field" v-model="form.priority">
          <option value="normal">普通</option>
          <option value="important">重要</option>
          <option value="urgent">紧急</option>
        </select>
        <button class="neon-btn" type="submit">添加备忘</button>
      </form>
    </section>

    <!-- 统计与筛选 -->
    <section class="memo-toolbar">
      <div class="stats">
        <span>全部 <b>{{ list.length }}</b></span>
        <span>今日 <b>{{ todayCount }}</b></span>
        <span>未完成 <b>{{ pendingCount }}</b></span>
        <span>已完成 <b>{{ doneCount }}</b></span>
      </div>
      <div class="filters">
        <button class="filter-btn" :class="{ active: filter === 'all' }" @click="filter = 'all'">全部</button>
        <button class="filter-btn" :class="{ active: filter === 'today' }" @click="filter = 'today'">今日</button>
        <button class="filter-btn" :class="{ active: filter === 'pending' }" @click="filter = 'pending'">未完成</button>
        <button class="filter-btn" :class="{ active: filter === 'done' }" @click="filter = 'done'">已完成</button>
      </div>
    </section>

    <!-- 列表 -->
    <section class="memo-card" v-show="filteredList.length">
      <ul class="memo-list">
        <li class="memo-item" v-for="item in filteredList" :key="item.id" :class="{ done: item.done }">
          <button class="check" :class="{ checked: item.done }" @click="toggleItem(item.id)">
            {{ item.done ? '✓' : '' }}
          </button>
          <div class="memo-body">
            <p class="memo-title">{{ item.title }}</p>
            <div class="memo-meta">
              <span class="meta-date">{{ item.date }}</span>
              <span class="meta-time" v-show="item.time">{{ item.time }}</span>
              <span class="meta-tag" :class="item.priority">{{ priorityName(item.priority) }}</span>
              <span class="meta-overdue" v-show="isOverdue(item)">已逾期</span>
            </div>
          </div>
          <button class="del-btn" @click="removeItem(item.id)">删除</button>
        </li>
      </ul>
    </section>

    <!-- 空态 -->
    <section class="empty-card" v-show="!filteredList.length">
      <p class="empty-line">{{ list.length ? '当前筛选下暂无日程' : '还没有日程安排' }}</p>
      <p class="empty-sub">在上方写下你的下一件待办吧</p>
    </section>

    <!-- 品牌合作位 -->
    <SponsorBar label="品牌合作" brand="续命咖啡" slogan="今日待办由续命咖啡冠名 · 提神醒脑，效率翻倍" />

    <!-- 入口 -->
    <div class="quick-links">
      <router-link to="/">今日补给</router-link>
      <router-link to="/workerquote">打工人语录</router-link>
      <router-link to="/networkhot">每日热搜</router-link>
      <router-link to="/favorites">我的收藏</router-link>
    </div>
  </div>
</template>

<script>
import SponsorBar from '../components/SponsorBar.vue'
import {
  getMemos,
  getTodayStr,
  addMemo,
  toggleMemo,
  removeMemo
} from '../utils/local'

export default {
  name: 'MemoView',
  components: { SponsorBar },
  data() {
    return {
      filter: 'all',
      form: {
        title: '',
        date: getTodayStr(),
        time: '',
        priority: 'normal'
      },
      list: []
    }
  },
  computed: {
    todayCount() {
      const today = getTodayStr()
      return this.list.filter(m => m.date === today).length
    },
    pendingCount() {
      return this.list.filter(m => !m.done).length
    },
    doneCount() {
      return this.list.filter(m => m.done).length
    },
    filteredList() {
      const today = getTodayStr()
      if (this.filter === 'today') return this.list.filter(m => m.date === today)
      if (this.filter === 'pending') return this.list.filter(m => !m.done)
      if (this.filter === 'done') return this.list.filter(m => m.done)
      return this.list
    }
  },
  created() {
    this.list = getMemos()
  },
  methods: {
    submitMemo() {
      if (!this.form.title) {
        this.$message.warning('请先填写日程内容')
        return
      }
      this.list = addMemo({ ...this.form })
      this.form.title = ''
      this.form.time = ''
      this.form.priority = 'normal'
      this.form.date = getTodayStr()
      this.$message.success('日程已添加')
    },
    toggleItem(id) {
      this.list = toggleMemo(id)
    },
    removeItem(id) {
      this.list = removeMemo(id)
      this.$message.success('已删除该日程')
    },
    priorityName(p) {
      return { normal: '普通', important: '重要', urgent: '紧急' }[p] || '普通'
    },
    isOverdue(item) {
      if (item.done) return false
      const today = getTodayStr()
      if (item.date && item.date < today) return true
      if (item.date === today && item.time) {
        const now = new Date()
        const hm = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
        return item.time < hm
      }
      return false
    }
  }
}
</script>

<style scoped>
.memo {
  position: relative;
  overflow: hidden;
  min-height: calc(100vh - 64px);
  padding: 54px 20px 90px;
  box-sizing: border-box;
  color: var(--text);
  background:
    radial-gradient(900px 420px at 50% -10%, rgba(34, 233, 255, .22), transparent 60%),
    radial-gradient(760px 460px at 100% 90%, rgba(255, 63, 164, .1), transparent 62%),
    linear-gradient(180deg, rgba(5, 7, 15, 0), rgba(5, 7, 15, .3));
}
.grid-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(34, 233, 255, .045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(34, 233, 255, .045) 1px, transparent 1px);
  background-size: 42px 42px;
  mask-image: linear-gradient(180deg, rgba(0,0,0,.85), transparent 78%);
  -webkit-mask-image: linear-gradient(180deg, rgba(0,0,0,.85), transparent 78%);
}
.hero {
  position: relative;
  z-index: 2;
  margin-bottom: 34px;
}
.hero-eyebrow {
  margin: 0 0 16px;
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .28em;
  color: var(--yellow);
}
.hero-title {
  margin: 0;
  font-size: clamp(38px, 6.4vw, 64px);
  font-weight: 800;
  letter-spacing: .1em;
  color: #f2fbff;
  text-shadow: 0 0 28px rgba(255, 230, 109, .22);
}
.cursor {
  color: var(--cyan);
  animation: blink 1.1s steps(2, start) infinite;
}
@keyframes blink { to { opacity: 0; } }
.hero-verse {
  margin: 18px 0 0;
  font-size: 15px;
  letter-spacing: .2em;
  color: var(--muted);
}
.add-panel,
.memo-card,
.empty-card {
  position: relative;
  z-index: 2;
  max-width: 900px;
  margin: 0 auto;
  padding: 24px 28px;
  box-sizing: border-box;
  text-align: left;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  box-shadow: 0 20px 46px rgba(0, 0, 0, .45);
  backdrop-filter: blur(8px);
}
.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 14px;
  margin-bottom: 18px;
  border-bottom: 1px dashed rgba(34, 233, 255, .2);
}
.panel-title {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: .14em;
  color: #eafcff;
}
.panel-title::before {
  content: '// ';
  font-family: var(--mono);
  color: var(--cyan);
  font-size: 12px;
}
.panel-code {
  font-family: var(--mono);
  font-size: 10px;
  color: var(--muted);
}
.memo-form {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr .8fr auto;
  gap: 10px;
}
.field {
  padding: 10px 12px;
  box-sizing: border-box;
  width: 100%;
  background: rgba(5, 7, 15, .66);
  border: 1px solid rgba(34, 233, 255, .25);
  border-radius: 5px;
  color: #eafcff;
  font-size: 13px;
  font-family: inherit;
  outline: none;
  color-scheme: dark;
  transition: border-color .2s ease, box-shadow .2s ease;
}
.field:focus {
  border-color: var(--cyan);
  box-shadow: 0 0 14px rgba(34, 233, 255, .16);
}
.field::placeholder { color: #627888; }
.neon-btn {
  padding: 10px 20px;
  background: linear-gradient(90deg, rgba(34, 233, 255, .18), rgba(125, 255, 178, .16));
  border: 1px solid var(--cyan);
  border-radius: 5px;
  color: #eafcff;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: .08em;
  cursor: pointer;
  white-space: nowrap;
  transition: background .25s ease, box-shadow .25s ease;
}
.neon-btn:hover {
  background: linear-gradient(90deg, rgba(34, 233, 255, .3), rgba(125, 255, 178, .24));
  box-shadow: 0 0 20px rgba(34, 233, 255, .24);
}
.memo-toolbar {
  position: relative;
  z-index: 2;
  max-width: 900px;
  margin: 20px auto 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
.stats {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
}
.stats b { color: var(--cyan); font-size: 14px; }
.filters { display: flex; gap: 8px; }
.filter-btn {
  padding: 6px 14px;
  background: rgba(12, 18, 32, .78);
  border: 1px solid rgba(34, 233, 255, .22);
  border-radius: 4px;
  color: var(--muted);
  font-size: 12px;
  letter-spacing: .08em;
  cursor: pointer;
  transition: color .2s ease, border-color .2s ease, background .2s ease;
}
.filter-btn:hover { color: #eafcff; border-color: var(--line-strong); }
.filter-btn.active {
  color: #05070f;
  font-weight: 700;
  background: linear-gradient(135deg, var(--cyan), var(--green));
  border-color: transparent;
}
.memo-card { margin-top: 18px; padding: 10px 24px; }
.memo-list { list-style: none; margin: 0; padding: 0; }
.memo-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px 2px;
  border-bottom: 1px dashed rgba(34, 233, 255, .14);
}
.memo-item:last-child { border-bottom: none; }
.memo-item.done .memo-title {
  color: var(--muted);
  text-decoration: line-through;
}
.check {
  flex: 0 0 auto;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid rgba(34, 233, 255, .45);
  border-radius: 4px;
  color: #05070f;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background .2s ease, box-shadow .2s ease;
}
.check:hover { box-shadow: 0 0 12px rgba(34, 233, 255, .3); }
.check.checked {
  background: linear-gradient(135deg, var(--cyan), var(--green));
  border-color: transparent;
}
.memo-body { flex: 1; min-width: 0; }
.memo-title {
  margin: 0 0 8px;
  font-size: 15px;
  letter-spacing: .04em;
  color: #f2fbff;
  word-break: break-all;
}
.memo-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-family: var(--mono);
  font-size: 11px;
  color: var(--muted);
}
.meta-tag {
  padding: 2px 8px;
  border-radius: 3px;
  font-family: inherit;
  border: 1px solid rgba(127, 151, 168, .35);
  color: var(--muted);
}
.meta-tag.important {
  color: var(--yellow);
  border-color: rgba(255, 230, 109, .45);
  background: rgba(255, 230, 109, .08);
}
.meta-tag.urgent {
  color: var(--pink);
  border-color: rgba(255, 63, 164, .5);
  background: rgba(255, 63, 164, .08);
}
.meta-overdue { color: var(--pink); }
.del-btn {
  flex: 0 0 auto;
  padding: 6px 12px;
  background: rgba(255, 63, 164, .06);
  border: 1px solid rgba(255, 63, 164, .4);
  border-radius: 4px;
  color: var(--pink);
  font-size: 12px;
  cursor: pointer;
  transition: background .2s ease;
}
.del-btn:hover { background: rgba(255, 63, 164, .16); }
.empty-card {
  margin-top: 18px;
  padding: 60px 30px;
  text-align: center;
  border-style: dashed;
}
.empty-line {
  margin: 0;
  font-size: 18px;
  letter-spacing: .14em;
  color: #eafcff;
}
.empty-sub {
  margin: 10px 0 0;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
}
.quick-links {
  position: relative;
  z-index: 2;
  margin-top: 38px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}
.quick-links a {
  padding: 10px 22px;
  font-size: 13px;
  letter-spacing: .12em;
  color: #d8ecf5;
  text-decoration: none;
  background: rgba(12, 18, 32, .8);
  border: 1px solid var(--line);
  border-radius: 4px;
  transition: color .25s ease, border-color .25s ease, box-shadow .25s ease, transform .2s ease;
}
.quick-links a:hover {
  color: var(--cyan);
  border-color: var(--line-strong);
  box-shadow: 0 0 18px rgba(34, 233, 255, .16);
  transform: translateY(-2px);
}
@media (max-width: 760px) {
  .memo-form { grid-template-columns: 1fr 1fr; }
  .field-title { grid-column: 1 / -1; }
  .neon-btn { grid-column: 1 / -1; }
  .memo { padding: 38px 14px 70px; }
  .add-panel { padding: 20px 16px; }
  .memo-card { padding: 8px 14px; }
  .hero-verse { letter-spacing: .08em; }
}
</style>
