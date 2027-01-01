<template>
  <div class="hot">
    <div class="grid-bg" aria-hidden="true"></div>

    <!-- 门头 -->
    <header class="hero">
      <p class="hero-eyebrow">DAILY HOT LIST · 摸鱼指南</p>
      <h1 class="hero-title">每日热搜<span class="cursor">_</span></h1>
      <p class="hero-verse">上班摸鱼必备 · 天下大事一屏掌握</p>
    </header>

    <!-- 刷新按钮 -->
    <section class="action-bar">
      <button class="neon-btn" @click="fetchHot" :disabled="loading">
        {{ loading ? '加载中…' : '刷新热榜' }}
      </button>
      <span class="action-hint">// 实时数据源 · 每次刷新获取最新榜单</span>
    </section>

    <!-- 品牌推广位 -->
    <SponsorBar label="推广" brand="续命咖啡" slogan="刷热榜，喝咖啡 · 品牌合作席位开放中" />

    <!-- 热搜列表 -->
    <section class="hot-card" v-show="list.length">
      <div class="hot-tag">TRENDING NOW</div>
      <div class="hot-head">
        <span class="col-rank">排名</span>
        <span class="col-title">热搜话题</span>
        <span class="col-num">热度</span>
      </div>
      <ul class="hot-list">
        <li class="hot-item" v-for="(item, index) in list" :key="item.title">
          <span class="hot-rank" :class="{ top: index < 3 }">{{ index + 1 }}</span>
          <a class="hot-title" :href="searchUrl(item.title)" target="_blank" rel="noopener noreferrer" :title="item.title">{{ item.title }}</a>
          <span class="hot-num">{{ formatHot(item.hotnum) }}</span>
        </li>
      </ul>
    </section>

    <!-- 空态提示 -->
    <section class="empty-card" v-show="!loading && !list.length">
      <p class="empty-line">轻按「刷新热榜」</p>
      <p class="empty-sub">静观天下风云</p>
    </section>

    <!-- 入口 -->
    <div class="quick-links">
      <router-link to="/">今日补给</router-link>
      <router-link to="/workerquote">打工人语录</router-link>
      <router-link to="/favorites">我的收藏</router-link>
    </div>
  </div>
</template>

<script>
import SponsorBar from '../components/SponsorBar.vue'

export default {
  name: 'NetworkHotView',
  components: { SponsorBar },
  data() {
    return {
      loading: false,
      list: []
    }
  },
  created() {
    this.fetchHot()
  },
  methods: {
    fetchHot() {
      this.loading = true
      this.$axios.get('/weather/networkhot').then(resp => {
        if (resp.data.msg === 'success' && resp.data.result) {
          this.list = resp.data.result.list || []
        } else {
          this.$message.warning('暂未获取到热榜，请再试')
        }
      }).finally(() => {
        this.loading = false
      })
    },
    // 三方热搜接口不返回原文链接，按标题跳转百度搜索
    searchUrl(title) {
      return 'https://www.baidu.com/s?wd=' + encodeURIComponent(title || '')
    },
    formatHot(num) {
      if (num == null) return ''
      if (num >= 10000) return (num / 10000).toFixed(1) + '万'
      return String(num)
    }
  }
}
</script>

<style scoped>
.hot {
  position: relative;
  overflow: hidden;
  min-height: calc(100vh - 64px);
  padding: 54px 20px 90px;
  box-sizing: border-box;
  color: var(--text);
  background:
    radial-gradient(900px 420px at 50% -10%, rgba(255, 63, 164, .24), transparent 60%),
    radial-gradient(760px 460px at 100% 90%, rgba(34, 233, 255, .1), transparent 62%),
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
  margin-bottom: 32px;
}
.hero-eyebrow {
  margin: 0 0 16px;
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .28em;
  color: var(--pink);
}
.hero-title {
  margin: 0;
  font-size: clamp(38px, 6.4vw, 64px);
  font-weight: 800;
  letter-spacing: .1em;
  color: #f2fbff;
  text-shadow: 0 0 28px rgba(255, 63, 164, .25);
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
.action-bar {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  margin-bottom: 6px;
}
.neon-btn {
  padding: 12px 44px;
  background: linear-gradient(90deg, rgba(255, 63, 164, .18), rgba(34, 233, 255, .16));
  border: 1px solid var(--pink);
  border-radius: 5px;
  color: #f2fbff;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: .18em;
  cursor: pointer;
  transition: background .25s ease, box-shadow .25s ease, transform .2s ease;
}
.neon-btn:hover {
  background: linear-gradient(90deg, rgba(255, 63, 164, .3), rgba(34, 233, 255, .22));
  box-shadow: 0 0 24px rgba(255, 63, 164, .3);
  transform: translateY(-1px);
}
.neon-btn:disabled { opacity: .6; cursor: wait; transform: none; }
.action-hint {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .06em;
  color: var(--muted);
}
.hot-card {
  position: relative;
  z-index: 2;
  max-width: 880px;
  margin: 34px auto 0;
  padding: 46px 40px 26px;
  box-sizing: border-box;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  box-shadow: 0 24px 54px rgba(0, 0, 0, .5);
  backdrop-filter: blur(8px);
  animation: fadeIn .5s ease;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.hot-tag {
  position: absolute;
  top: -12px;
  left: 28px;
  padding: 4px 14px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .16em;
  color: #fff;
  background: var(--pink);
  border-radius: 3px;
  box-shadow: 0 0 18px rgba(255, 63, 164, .4);
}
.hot-head {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(34, 233, 255, .25);
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .12em;
  color: var(--muted);
}
.col-rank { flex: 0 0 28px; text-align: center; }
.col-title { flex: 1; text-align: left; }
.col-num { flex: 0 0 74px; text-align: right; }
.hot-list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.hot-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 4px;
  text-align: left;
  border-bottom: 1px dashed rgba(34, 233, 255, .14);
  transition: background .2s ease;
}
.hot-item:hover { background: rgba(34, 233, 255, .04); }
.hot-item:last-child { border-bottom: none; }
.hot-rank {
  flex: 0 0 auto;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--mono);
  font-size: 13px;
  color: var(--muted);
  border: 1px solid rgba(127, 151, 168, .35);
  border-radius: 4px;
}
.hot-rank.top {
  color: #05070f;
  font-weight: 700;
  background: linear-gradient(135deg, var(--cyan), var(--green));
  border-color: transparent;
  box-shadow: 0 0 14px rgba(34, 233, 255, .3);
}
.hot-title {
  flex: 1;
  min-width: 0;
  font-size: 16px;
  letter-spacing: .04em;
  color: #e7f7ff;
  line-height: 1.6;
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color .2s ease;
}
.hot-item:hover .hot-title { color: var(--cyan); }
.hot-num {
  flex: 0 0 auto;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--yellow);
}
.empty-card {
  position: relative;
  z-index: 2;
  max-width: 820px;
  margin: 34px auto 0;
  padding: 72px 30px;
  box-sizing: border-box;
  text-align: center;
  background: var(--panel);
  border: 1px dashed rgba(34, 233, 255, .28);
  border-radius: 10px;
}
.empty-line {
  margin: 0;
  font-size: 19px;
  letter-spacing: .16em;
  color: #eafcff;
}
.empty-sub {
  margin: 12px 0 0;
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .08em;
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
@media (max-width: 620px) {
  .hot { padding: 38px 14px 70px; }
  .hot-card { padding: 40px 18px 18px; }
  .hot-title { font-size: 14px; }
  .hot-num { font-size: 11px; }
  .hero-verse { letter-spacing: .08em; }
}
</style>
