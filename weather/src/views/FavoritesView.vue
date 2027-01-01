<template>
  <div class="fav">
    <div class="grid-bg" aria-hidden="true"></div>

    <!-- 门头 -->
    <header class="hero">
      <p class="hero-eyebrow">MY COLLECTION · 精神食粮库存</p>
      <h1 class="hero-title">我的收藏<span class="cursor">_</span></h1>
      <p class="hero-verse">私藏语录与美食 · 按功能分块 · 本地保存不上传</p>
    </header>

    <!-- 收藏分块：按功能分类 -->
    <div class="fav-blocks">
      <section class="fav-card" v-for="group in groups" :key="group.type">
        <div class="fav-type-tag">{{ group.title }} · {{ group.items.length }} 条</div>
        <div class="block-head">
          <span class="block-title">// {{ group.title }}</span>
          <router-link class="block-link" :to="group.link">{{ group.hint }} →</router-link>
        </div>
        <template v-if="group.items.length">
          <ul class="fav-list">
            <li class="fav-item" v-for="item in group.items" :key="item.type + item.content">
              <div class="fav-head">
                <span class="fav-tag">// {{ typeName(item.type) }}</span>
                <span class="fav-time">{{ formatTime(item.ts) }}</span>
              </div>
              <p class="fav-content">{{ displayContent(item) }}</p>
              <p class="fav-author" v-show="item.author">—— {{ item.author }}<span v-show="item.title">《{{ item.title }}》</span></p>
              <div class="fav-actions">
                <button class="act-btn" @click="makePoster(item)">生成海报</button>
                <button class="act-btn danger" @click="remove(item)">取消收藏</button>
              </div>
            </li>
          </ul>
        </template>
        <p class="block-empty" v-else>{{ group.empty }}</p>
      </section>
    </div>

    <!-- 品牌合作位 -->
    <SponsorBar label="品牌合作" brand="续命咖啡" slogan="打工人的每一口回血 · 品牌合作席位开放中" />

    <!-- 入口 -->
    <div class="quick-links">
      <router-link to="/">今日补给</router-link>
      <router-link to="/workerquote">打工人语录</router-link>
      <router-link to="/food">美食补给</router-link>
      <router-link to="/networkhot">每日热搜</router-link>
    </div>
  </div>
</template>

<script>
import SponsorBar from '../components/SponsorBar.vue'
import { getFavorites, toggleFavorite } from '../utils/local'
import { downloadPoster } from '../utils/poster'

export default {
  name: 'FavoritesView',
  components: { SponsorBar },
  data() {
    return {
      list: []
    }
  },
  computed: {
    groups() {
      const base = [
        {
          type: 'quote',
          title: '打工人语录',
          hint: '去领一句',
          link: '/workerquote',
          empty: '还没有收藏语录，去「打工人语录」领一句吧',
          items: []
        },
        {
          type: 'food',
          title: '美食收藏',
          hint: '去逛美食',
          link: '/food',
          empty: '还没有收藏美食，去「美食补给」挑一道吧',
          items: []
        }
      ]
      const map = { quote: base[0], food: base[1] }
      this.list.forEach(item => {
        if (item.type === 'poetry') return
        const target = map[item.type] || base[0]
        target.items.push(item)
      })
      return base
    }
  },
  created() {
    this.list = getFavorites()
  },
  methods: {
    typeName(type) {
      if (type === 'food') return '美食收藏'
      if (type === 'poetry') return '拈花诗句'
      return '打工人语录'
    },
    displayContent(item) {
      if (item.type === 'food') {
        const name = (item.content || '').split('|')[0] || item.title
        return `${name}：${item.desc || ''}${item.price ? '（' + item.price + '）' : ''}`
      }
      return item.content
    },
    formatTime(ts) {
      if (!ts) return ''
      const d = new Date(ts)
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
    },
    remove(item) {
      toggleFavorite(item)
      this.list = getFavorites()
      this.$message.success('已取消收藏')
    },
    makePoster(item) {
      downloadPoster({
        tag: this.typeName(item.type),
        title: item.title,
        author: item.author,
        content: this.displayContent(item),
        brand: '打 工 人 补 给 站',
        slogan: '打工人的每日精神补给站'
      })
      this.$message.success('分享海报已生成')
    }
  }
}
</script>

<style scoped>
.fav {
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
  margin-bottom: 36px;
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
.fav-blocks {
  position: relative;
  z-index: 2;
  max-width: 840px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 34px;
}
.fav-card {
  position: relative;
  z-index: 2;
  max-width: 840px;
  margin: 0 auto;
  padding: 46px 40px 22px;
  box-sizing: border-box;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  box-shadow: 0 24px 54px rgba(0, 0, 0, .5);
  backdrop-filter: blur(8px);
}
.fav-type-tag {
  position: absolute;
  top: -12px;
  left: 28px;
  padding: 4px 14px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .14em;
  color: #05070f;
  background: linear-gradient(135deg, var(--yellow), var(--green));
  border-radius: 3px;
  box-shadow: 0 0 16px rgba(255, 230, 109, .3);
}
.block-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
  padding-bottom: 12px;
  border-bottom: 1px dashed rgba(34, 233, 255, .2);
}
.block-title {
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .12em;
  color: var(--cyan);
}
.block-link {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .06em;
  color: var(--yellow);
  text-decoration: none;
  transition: color .2s ease;
}
.block-link:hover { color: var(--cyan); }
.block-empty {
  margin: 0;
  padding: 34px 0 24px;
  font-size: 13px;
  letter-spacing: .08em;
  color: var(--muted);
  text-align: center;
}
.fav-list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.fav-item {
  padding: 22px 4px;
  text-align: left;
  border-bottom: 1px dashed rgba(34, 233, 255, .16);
}
.fav-item:last-child { border-bottom: none; }
.fav-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
}
.fav-tag {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .08em;
  color: var(--cyan);
}
.fav-time {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--muted);
}
.fav-content {
  margin: 0;
  font-size: 18px;
  line-height: 1.9;
  font-weight: 600;
  letter-spacing: .04em;
  color: #f2fbff;
}
.fav-author {
  margin: 8px 0 0;
  font-size: 12px;
  letter-spacing: .12em;
  color: var(--green);
}
.fav-actions {
  display: flex;
  gap: 12px;
  margin-top: 14px;
}
.act-btn {
  padding: 7px 18px;
  background: rgba(34, 233, 255, .06);
  border: 1px solid rgba(34, 233, 255, .4);
  color: var(--cyan);
  font-size: 12px;
  letter-spacing: .12em;
  border-radius: 4px;
  cursor: pointer;
  transition: background .25s ease, box-shadow .25s ease;
}
.act-btn:hover {
  background: rgba(34, 233, 255, .14);
  box-shadow: 0 0 14px rgba(34, 233, 255, .2);
}
.act-btn.danger {
  color: var(--pink);
  border-color: rgba(255, 63, 164, .45);
  background: rgba(255, 63, 164, .06);
}
.act-btn.danger:hover {
  background: rgba(255, 63, 164, .14);
  box-shadow: 0 0 14px rgba(255, 63, 164, .2);
}
.empty-card {
  position: relative;
  z-index: 2;
  max-width: 820px;
  margin: 0 auto;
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
  .fav { padding: 38px 14px 70px; }
  .fav-card { padding: 40px 18px 14px; }
  .fav-content { font-size: 16px; }
  .hero-verse { letter-spacing: .08em; }
}
</style>
