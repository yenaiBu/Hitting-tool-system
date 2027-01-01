<template>
  <div class="worker">
    <div class="grid-bg" aria-hidden="true"></div>

    <!-- 门头 -->
    <header class="hero">
      <p class="hero-eyebrow">WORK QUOTE · DAILY CHICKEN SOUP</p>
      <h1 class="hero-title">打工人语录<span class="cursor">_</span></h1>
      <p class="hero-verse">上班如上分 · 语录来续命</p>
    </header>

    <!-- 领取按钮 -->
    <section class="action-bar">
      <button class="neon-btn" @click="fetchQuote">领取今日语录</button>
      <span class="action-hint">// 点击刷新，随机掉落一句</span>
    </section>

    <!-- 语录展示 -->
    <section class="quote-card" v-show="quote.content">
      <div class="quote-tag">TODAY'S QUOTE</div>
      <div class="quote-mark">“</div>
      <div class="quote-content">{{ quote.content }}</div>
      <p class="quote-foot">// 今日份精神食粮 · 与君共勉</p>
      <div class="quote-actions">
        <button class="act-btn" :class="{ active: favorited }" @click="toggleFav">
          {{ favorited ? '已收藏' : '收藏语录' }}
        </button>
        <button class="act-btn" @click="makePoster">生成分享海报</button>
      </div>
    </section>

    <!-- 空态提示 -->
    <section class="empty-card" v-show="!quote.content">
      <p class="empty-line">轻按「领取今日语录」</p>
      <p class="empty-sub">打工人自有打工人之语</p>
    </section>

    <!-- 品牌赞助位 -->
    <SponsorBar label="品牌冠名" brand="续命咖啡" slogan="今日打工人语录由续命咖啡冠名 · 第二杯半价" />

    <!-- 入口 -->
    <div class="quick-links">
      <router-link to="/">今日补给</router-link>
      <router-link to="/networkhot">每日热搜</router-link>
      <router-link to="/favorites">我的收藏</router-link>
    </div>
  </div>
</template>

<script>
import SponsorBar from '../components/SponsorBar.vue'
import { isFavorite, toggleFavorite } from '../utils/local'
import { downloadPoster } from '../utils/poster'

export default {
  name: 'WorkerQuoteView',
  components: { SponsorBar },
  data() {
    return {
      quote: {
        content: ''
      },
      favorited: false
    }
  },
  methods: {
    fetchQuote() {
      this.$axios.get('/weather/workerquote').then(resp => {
        if (resp.data.msg === 'success') {
          this.quote = resp.data.result
          this.favorited = isFavorite('quote', this.quote.content)
        } else {
          this.$message.warning('暂未领到语录，请再试')
        }
      })
    },
    toggleFav() {
      if (!this.quote.content) return
      this.favorited = toggleFavorite({
        type: 'quote',
        title: '打工人语录',
        content: this.quote.content
      })
      this.$message.success(this.favorited ? '已收藏到本地' : '已取消收藏')
    },
    makePoster() {
      if (!this.quote.content) return
      downloadPoster({
        tag: '打工人语录',
        content: this.quote.content,
        brand: '打 工 人 补 给 站',
        slogan: '打工人的每日精神补给站'
      })
      this.$message.success('分享海报已生成')
    }
  }
}
</script>

<style scoped>
.worker {
  position: relative;
  overflow: hidden;
  min-height: calc(100vh - 64px);
  padding: 54px 20px 90px;
  box-sizing: border-box;
  color: var(--text);
  background:
    radial-gradient(900px 420px at 50% -10%, rgba(125, 255, 178, .12), transparent 60%),
    radial-gradient(760px 460px at 100% 90%, rgba(34, 233, 255, .2), transparent 62%),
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
  color: var(--green);
}
.hero-title {
  margin: 0;
  font-size: clamp(38px, 6.4vw, 64px);
  font-weight: 800;
  letter-spacing: .1em;
  color: #f2fbff;
  text-shadow: 0 0 28px rgba(125, 255, 178, .28);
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
  margin-bottom: 32px;
}
.neon-btn {
  padding: 13px 44px;
  background: linear-gradient(90deg, rgba(125, 255, 178, .16), rgba(34, 233, 255, .16));
  border: 1px solid var(--green);
  border-radius: 5px;
  color: #f2fbff;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: .18em;
  cursor: pointer;
  transition: background .25s ease, box-shadow .25s ease, transform .2s ease;
}
.neon-btn:hover {
  background: linear-gradient(90deg, rgba(125, 255, 178, .28), rgba(34, 233, 255, .24));
  box-shadow: 0 0 24px rgba(125, 255, 178, .3);
  transform: translateY(-1px);
}
.action-hint {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .06em;
  color: var(--muted);
}
.quote-card {
  position: relative;
  z-index: 2;
  max-width: 820px;
  margin: 0 auto;
  padding: 52px 48px 40px;
  box-sizing: border-box;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  box-shadow: 0 24px 54px rgba(0, 0, 0, .5), 0 0 34px rgba(125, 255, 178, .06);
  backdrop-filter: blur(8px);
  animation: fadeIn .5s ease;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.quote-tag {
  position: absolute;
  top: -12px;
  left: 28px;
  padding: 4px 14px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .16em;
  color: #05070f;
  background: linear-gradient(135deg, var(--green), var(--cyan));
  border-radius: 3px;
  box-shadow: 0 0 18px rgba(125, 255, 178, .35);
}
.quote-mark {
  font-family: Georgia, serif;
  font-size: 78px;
  line-height: .7;
  color: rgba(125, 255, 178, .34);
  margin-bottom: 14px;
}
.quote-content {
  font-size: clamp(22px, 3.2vw, 32px);
  line-height: 1.9;
  font-weight: 600;
  letter-spacing: .06em;
  color: #f2fbff;
  text-align: center;
  padding: 18px 0 26px;
  white-space: pre-wrap;
}
.quote-foot {
  margin: 0;
  padding-top: 18px;
  border-top: 1px dashed rgba(34, 233, 255, .22);
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .1em;
  color: var(--green);
}
.quote-actions {
  display: flex;
  justify-content: center;
  gap: 14px;
  margin-top: 24px;
}
.act-btn {
  padding: 9px 24px;
  background: rgba(34, 233, 255, .06);
  border: 1px solid rgba(34, 233, 255, .4);
  color: var(--cyan);
  font-size: 13px;
  letter-spacing: .14em;
  border-radius: 4px;
  cursor: pointer;
  transition: background .25s ease, color .25s ease, border-color .25s ease, box-shadow .25s ease;
}
.act-btn:hover {
  background: rgba(34, 233, 255, .14);
  box-shadow: 0 0 16px rgba(34, 233, 255, .2);
}
.act-btn.active {
  background: var(--pink);
  border-color: var(--pink);
  color: #fff;
  box-shadow: 0 0 18px rgba(255, 63, 164, .35);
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
  .worker { padding: 38px 14px 70px; }
  .quote-card { padding: 44px 22px 32px; }
  .quote-content { font-size: 21px; }
  .hero-verse { letter-spacing: .08em; }
}
</style>
