<template>
  <div class="home">
    <!-- 背景网格装饰 -->
    <div class="grid-bg" aria-hidden="true"></div>

    <!-- 门头 -->
    <header class="hero">
      <p class="hero-eyebrow">WORKER DAILY SUPPLY · 打工人补给站</p>
      <h1 class="hero-title">打工人补给站<span class="cursor">_</span></h1>
      <p class="hero-verse">好天气 · 好心情 · 好好吃饭 · 元气满满每一天</p>
      <div class="hero-tags">
        <span class="chip">元气满满</span>
        <span class="chip green">积极搬砖</span>
        <span class="chip pink">好运连连</span>
      </div>
    </header>

    <!-- 天气 + 打卡 -->
    <section class="dash-top">
      <!-- 今日天气 -->
      <div class="panel weather-panel">
        <div class="panel-head">
          <span class="panel-title">今日天气</span>
          <router-link class="panel-link" to="/weather">切换城市 →</router-link>
        </div>
        <div class="weather-main">
          <div class="weather-temp">
            <span class="temp-num">{{ weather.real }}</span>
            <span class="temp-deg">°C</span>
          </div>
          <div class="weather-info">
            <div class="weather-city">{{ weather.cityName }}</div>
            <div class="weather-state">
              <span class="weather-icon">{{ weatherIcon }}</span>
              <span class="weather-text">{{ weather.weather }}</span>
            </div>
            <div class="weather-range">最低 {{ weather.lowest }}° / 最高 {{ weather.highest }}°</div>
          </div>
        </div>
        <ul class="weather-meta">
          <li><em>湿度</em><b>{{ weather.humidity }}</b></li>
          <li><em>风向</em><b>{{ weather.wind }}</b></li>
          <li><em>风力</em><b>{{ weather.windsc }}</b></li>
          <li><em>空气</em><b>{{ weather.quality }}</b></li>
          <li><em>日出</em><b>{{ weather.sunrise }}</b></li>
          <li><em>日落</em><b>{{ weather.sunset }}</b></li>
        </ul>
      </div>

      <!-- 打卡面板 -->
      <div class="panel check-panel">
        <div class="panel-head">
          <span class="panel-title">打工打卡</span>
          <span class="panel-code">// DAILY CHECK-IN</span>
        </div>
        <p class="check-label">连续出勤</p>
        <p class="check-streak"><b>{{ checkIn.streak }}</b><span>天</span></p>
        <p class="check-sub">累计打卡 {{ checkIn.total }} 天 · 本地已存</p>
        <button class="neon-btn" :class="{ done: checkIn.checkedToday }" @click="handleCheckIn">
          {{ checkIn.checkedToday ? '今日已打卡' : '打卡续命' }}
        </button>
        <router-link class="fav-entry" to="/memo">
          今日待办 <span>{{ todayMemoCount }} 项 →</span>
        </router-link>
        <router-link class="fav-entry" to="/favorites">
          我的收藏夹 <span>{{ favoriteCount }} 条 →</span>
        </router-link>
      </div>
    </section>

    <!-- 语录 + 热榜 -->
    <section class="dash-bottom">
      <!-- 今日语录 -->
      <div class="panel quote-panel">
        <div class="panel-head">
          <span class="panel-title">打工人语录</span>
          <router-link class="panel-link" to="/workerquote">换一句 →</router-link>
        </div>
        <div class="quote-mark">“</div>
        <p class="quote-text">{{ todayQuote.content || '正在领取今日份精神食粮…' }}</p>
        <p class="quote-foot">// 今日份续命鸡汤</p>
      </div>

      <!-- 每日热搜 -->
      <div class="panel hot-panel">
        <div class="panel-head">
          <span class="panel-title">每日热搜</span>
          <router-link class="panel-link" to="/networkhot">查看全部 →</router-link>
        </div>
        <ul class="hot-list">
          <li v-for="(item, index) in hotList" :key="item.title">
            <span class="hot-rank" :class="{ top: index < 3 }">{{ index + 1 }}</span>
            <a class="hot-title" :href="searchUrl(item.title)" target="_blank" rel="noopener noreferrer" :title="item.title">{{ item.title }}</a>
          </li>
        </ul>
        <p v-show="!hotList.length" class="hot-empty">热榜加载中…</p>
      </div>
    </section>

    <!-- 未来五日 -->
    <section class="forecast">
      <div class="sec-head">
        <h2 class="sec-title">未来五日</h2>
        <span class="sec-sub">// 5-DAY FORECAST</span>
      </div>
      <div class="fc-row">
        <div class="fc-slip" v-for="item in forecast" :key="item.day">
          <span class="fc-day">{{ item.day }}</span>
          <span class="fc-icon">{{ item.icon }}</span>
          <span class="fc-text">{{ item.text }}</span>
          <span class="fc-range">{{ item.low }}° / {{ item.high }}°</span>
        </div>
      </div>
    </section>

    <!-- 品牌赞助位 -->
    <SponsorBar label="品牌赞助" brand="续命咖啡" slogan="今日语录由续命咖啡冠名 · 打工人的每一口回血" />

    <!-- 快速入口 -->
    <div class="quick-links">
      <router-link to="/weather">天气查询</router-link>
      <router-link to="/workerquote">打工人语录</router-link>
      <router-link to="/networkhot">每日热搜</router-link>
      <router-link to="/food">美食补给</router-link>
      <router-link to="/memo">日程备忘</router-link>
      <router-link to="/favorites">我的收藏</router-link>
    </div>
  </div>
</template>

<script>
import SponsorBar from '../components/SponsorBar.vue'
import { getCheckInInfo, checkInToday, getFavoriteCount, getMemos, getTodayStr } from '../utils/local'

export default {
  name: 'HomeView',
  components: { SponsorBar },
  data() {
    return {
      // 主页展示用示例预报数据
      forecast: [
        { day: '今天 THU', icon: '☀', text: '晴', low: '-8', high: '2' },
        { day: '周五 FRI', icon: '⛅', text: '多云', low: '-6', high: '3' },
        { day: '周六 SAT', icon: '❄', text: '小雪', low: '-11', high: '-2' },
        { day: '周日 SUN', icon: '☀', text: '晴', low: '-9', high: '1' },
        { day: '周一 MON', icon: '☁', text: '阴', low: '-7', high: '2' }
      ],
      // 今日天时（默认示例值，查询后由真实数据覆盖）
      weather: {
        cityName: '沈阳市',
        weather: '晴',
        real: '-3',
        lowest: '-8',
        highest: '2',
        humidity: '41%',
        wind: '北风',
        windsc: '3级',
        quality: '良',
        sunrise: '06:12',
        sunset: '17:48'
      },
      checkIn: {
        streak: 0,
        total: 0,
        checkedToday: false
      },
      favoriteCount: 0,
      todayMemoCount: 0,
      todayQuote: { content: '' },
      hotList: []
    }
  },
  computed: {
    weatherIcon() {
      const map = {
        '晴': '☀', '多云': '⛅', '阴': '☁', '小雨': '☂', '中雨': '☂', '大雨': '☂',
        '雷阵雨': '⚡', '小雪': '❄', '中雪': '❄', '大雪': '❄', '雾': '≡', '霾': '≡'
      }
      return map[this.weather.weather] || '◌'
    }
  },
  created() {
    this.loadRealWeather()
    this.refreshCheckIn()
    this.favoriteCount = getFavoriteCount()
    const today = getTodayStr()
    this.todayMemoCount = getMemos().filter(m => m.date === today && !m.done).length
    this.loadToday()
  },
  methods: {
    refreshCheckIn() {
      this.checkIn = getCheckInInfo()
    },
    handleCheckIn() {
      if (this.checkIn.checkedToday) {
        this.$message.info('今日已完成打卡，明天继续搬砖')
        return
      }
      this.checkIn = checkInToday()
      this.$message.success(`打卡成功，已连续出勤 ${this.checkIn.streak} 天`)
    },
    // 三方热搜接口不返回原文链接，按标题跳转百度搜索
    searchUrl(title) {
      return 'https://www.baidu.com/s?wd=' + encodeURIComponent(title || '')
    },
    // 今日精选：聚合打工人语录与热搜接口
    loadToday() {
      this.$axios.get('/weather/workerquote').then(resp => {
        if (resp.data.msg === 'success' && resp.data.result) this.todayQuote = resp.data.result
      })
      this.$axios.get('/weather/networkhot').then(resp => {
        if (resp.data.msg === 'success' && resp.data.result) {
          this.hotList = (resp.data.result.list || []).slice(0, 5)
        }
      })
    },
    // 读取缓存的查询结果，并实时拉取该城市最新天气
    loadRealWeather() {
      let cached = null
      try { cached = JSON.parse(localStorage.getItem('zen_weather')) } catch (e) { cached = null }
      if (!cached || !cached.cityId) return
      // 先呈现上次查询结果
      if (cached.info) this.weather = this.normalize(cached.info, cached.cityName)
      // 再实时请求最新数据
      this.$axios.get('/weather/selectweather', { params: { cityId: cached.cityId } }).then(resp => {
        if (resp.data.msg === 'success') {
          this.weather = this.normalize(resp.data.result, cached.cityName)
          cached.info = resp.data.result
          localStorage.setItem('zen_weather', JSON.stringify(cached))
        }
      })
    },
    // 规范化三方接口返回的字段
    normalize(result, fallbackCity) {
      const num = v => String(v == null || v === '' ? '--' : v).replace(/[℃°C\s]/g, '')
      return {
        cityName: result.city || fallbackCity || this.weather.cityName,
        weather: result.weather || '--',
        real: num(result.real),
        lowest: num(result.lowest),
        highest: num(result.highest),
        humidity: result.humidity || '--',
        wind: result.wind || '--',
        windsc: result.windsc || '--',
        quality: result.quality || '--',
        sunrise: result.sunrise || '--',
        sunset: result.sunset || '--'
      }
    }
  }
}
</script>

<style scoped>
/* ============ 打工人终端基底 ============ */
.home {
  position: relative;
  overflow: hidden;
  min-height: calc(100vh - 64px);
  padding: 54px 20px 90px;
  box-sizing: border-box;
  color: var(--text);
  background:
    radial-gradient(900px 420px at 20% -10%, rgba(34, 233, 255, .24), transparent 60%),
    radial-gradient(760px 460px at 90% 20%, rgba(255, 63, 164, .1), transparent 62%),
    linear-gradient(180deg, rgba(5, 7, 15, 0), rgba(5, 7, 15, .3));
}
.grid-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image:
    linear-gradient(rgba(34, 233, 255, .03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(34, 233, 255, .03) 1px, transparent 1px);
  background-size: 42px 42px;
  mask-image: linear-gradient(180deg, rgba(0,0,0,.85), transparent 78%);
  -webkit-mask-image: linear-gradient(180deg, rgba(0,0,0,.85), transparent 78%);
}

/* ---------- 门头 ---------- */
.hero {
  position: relative;
  z-index: 2;
  margin-bottom: 42px;
}
.hero-eyebrow {
  margin: 0 0 16px;
  font-family: var(--mono);
  font-size: 12px;
  letter-spacing: .28em;
  color: var(--cyan);
}
.hero-title {
  margin: 0;
  font-size: clamp(38px, 6.4vw, 64px);
  font-weight: 800;
  letter-spacing: .1em;
  color: #f2fbff;
  text-shadow: 0 0 28px rgba(34, 233, 255, .28);
}
.cursor {
  color: var(--green);
  animation: blink 1.1s steps(2, start) infinite;
}
@keyframes blink {
  to { opacity: 0; }
}
.hero-verse {
  margin: 18px 0 0;
  font-size: 15px;
  letter-spacing: .2em;
  color: var(--muted);
}
.hero-tags {
  margin-top: 20px;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
}
.chip {
  padding: 4px 12px;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .12em;
  color: var(--cyan);
  border: 1px solid rgba(34, 233, 255, .4);
  border-radius: 3px;
  background: rgba(34, 233, 255, .07);
}
.chip.green { color: var(--green); border-color: rgba(125, 255, 178, .4); background: rgba(125, 255, 178, .07); }
.chip.pink { color: var(--pink); border-color: rgba(255, 63, 164, .4); background: rgba(255, 63, 164, .07); }

/* ---------- 通用面板 ---------- */
.panel {
  position: relative;
  z-index: 2;
  padding: 26px 28px;
  box-sizing: border-box;
  text-align: left;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 8px;
  box-shadow: 0 18px 40px rgba(0, 0, 0, .42), inset 0 1px 0 rgba(255, 255, 255, .03);
  backdrop-filter: blur(8px);
  transition: border-color .3s ease, box-shadow .3s ease, transform .3s ease;
}
.panel:hover {
  border-color: var(--line-strong);
  box-shadow: 0 20px 46px rgba(0, 0, 0, .5), 0 0 26px rgba(34, 233, 255, .08);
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
.panel-link {
  font-size: 12px;
  font-family: var(--mono);
  letter-spacing: .06em;
  color: var(--cyan);
  text-decoration: none;
  transition: color .2s ease;
}
.panel-link:hover { color: var(--green); }
.panel-code {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .1em;
  color: rgba(127, 151, 168, .8);
}

/* ---------- 顶部布局 ---------- */
.dash-top {
  position: relative;
  z-index: 2;
  max-width: 1040px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.7fr 1fr;
  gap: 20px;
}

/* 天气面板 */
.weather-main {
  display: flex;
  align-items: center;
  gap: 28px;
  margin-bottom: 22px;
}
.weather-temp {
  display: flex;
  align-items: flex-start;
  color: var(--cyan);
  text-shadow: 0 0 26px rgba(34, 233, 255, .35);
}
.temp-num {
  font-size: clamp(64px, 9vw, 92px);
  font-weight: 800;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.temp-deg {
  margin-top: 6px;
  font-size: 22px;
  color: var(--green);
}
.weather-city {
  font-size: 18px;
  font-weight: 600;
  letter-spacing: .14em;
  color: #f2fbff;
}
.weather-state {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 8px 0 6px;
}
.weather-icon {
  font-size: 28px;
  line-height: 1;
  color: var(--yellow);
}
.weather-text {
  font-size: 16px;
  letter-spacing: .12em;
  color: var(--green);
}
.weather-range {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
}
.weather-meta {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.weather-meta li {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  background: rgba(34, 233, 255, .05);
  border: 1px solid rgba(34, 233, 255, .12);
  border-radius: 4px;
}
.weather-meta em {
  font-style: normal;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .12em;
  color: var(--muted);
}
.weather-meta b {
  font-size: 15px;
  font-weight: 600;
  color: #e7f7ff;
  font-variant-numeric: tabular-nums;
}

/* 打卡面板 */
.check-panel {
  display: flex;
  flex-direction: column;
}
.check-label {
  margin: 0;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .14em;
  color: var(--muted);
}
.check-streak {
  margin: 6px 0 4px;
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: #f2fbff;
}
.check-streak b {
  font-size: 58px;
  line-height: 1;
  color: var(--green);
  text-shadow: 0 0 22px rgba(125, 255, 178, .4);
  font-variant-numeric: tabular-nums;
}
.check-streak span {
  font-size: 14px;
  color: var(--muted);
  letter-spacing: .1em;
}
.check-sub {
  margin: 0 0 20px;
  font-family: var(--mono);
  font-size: 11px;
  color: var(--muted);
}
.neon-btn {
  width: 100%;
  padding: 12px 18px;
  background: linear-gradient(90deg, rgba(34, 233, 255, .16), rgba(125, 255, 178, .14));
  border: 1px solid var(--cyan);
  border-radius: 5px;
  color: #eafcff;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: .2em;
  cursor: pointer;
  transition: background .25s ease, box-shadow .25s ease, transform .2s ease;
}
.neon-btn:hover {
  background: linear-gradient(90deg, rgba(34, 233, 255, .28), rgba(125, 255, 178, .22));
  box-shadow: 0 0 22px rgba(34, 233, 255, .3);
  transform: translateY(-1px);
}
.neon-btn.done {
  border-color: rgba(125, 255, 178, .5);
  color: var(--green);
  background: rgba(125, 255, 178, .08);
  cursor: default;
  box-shadow: none;
  transform: none;
}
.fav-entry {
  margin-top: 14px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 9px 12px;
  font-size: 12px;
  letter-spacing: .1em;
  color: var(--muted);
  text-decoration: none;
  border: 1px dashed rgba(34, 233, 255, .22);
  border-radius: 4px;
  transition: color .2s ease, border-color .2s ease;
}
.fav-entry span {
  font-family: var(--mono);
  color: var(--yellow);
}
.fav-entry:hover {
  color: #eafcff;
  border-color: rgba(34, 233, 255, .5);
}

/* ---------- 语录 + 热榜 ---------- */
.dash-bottom {
  position: relative;
  z-index: 2;
  max-width: 1040px;
  margin: 20px auto 0;
  display: grid;
  grid-template-columns: 1.15fr 1fr;
  gap: 20px;
}
.quote-panel {
  overflow: hidden;
}
.quote-mark {
  font-family: Georgia, serif;
  font-size: 76px;
  line-height: .7;
  color: rgba(34, 233, 255, .32);
  margin-bottom: 8px;
}
.quote-text {
  margin: 0;
  font-size: clamp(20px, 2.6vw, 27px);
  line-height: 1.85;
  font-weight: 600;
  letter-spacing: .06em;
  color: #f2fbff;
  white-space: pre-wrap;
}
.quote-foot {
  margin: 20px 0 0;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .1em;
  color: var(--green);
}
.hot-list {
  list-style: none;
  margin: 0;
  padding: 0;
}
.hot-list li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px dashed rgba(34, 233, 255, .12);
}
.hot-list li:last-child { border-bottom: none; }
.hot-rank {
  flex: 0 0 auto;
  width: 22px;
  height: 22px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--mono);
  font-size: 11px;
  color: var(--muted);
  border: 1px solid rgba(127, 151, 168, .35);
  border-radius: 3px;
}
.hot-rank.top {
  color: #05070f;
  background: linear-gradient(135deg, var(--cyan), var(--green));
  border-color: transparent;
  box-shadow: 0 0 12px rgba(34, 233, 255, .3);
}
.hot-title {
  font-size: 14px;
  color: #d8ecf5;
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  transition: color .2s ease;
}
.hot-list li:hover .hot-title { color: var(--cyan); }
.hot-empty {
  margin: 0;
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
}

/* ---------- 未来五日 ---------- */
.forecast {
  position: relative;
  z-index: 2;
  max-width: 1040px;
  margin: 40px auto 0;
}
.sec-head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 18px;
}
.sec-title {
  margin: 0;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: .16em;
  color: #eafcff;
}
.sec-title::before {
  content: '// ';
  font-family: var(--mono);
  color: var(--cyan);
  font-size: 13px;
}
.sec-sub {
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .12em;
  color: var(--muted);
}
.fc-row {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 12px;
}
.fc-slip {
  position: relative;
  padding: 18px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 6px;
  transition: border-color .25s ease, transform .25s ease, box-shadow .25s ease;
}
.fc-slip:hover {
  border-color: var(--line-strong);
  transform: translateY(-4px);
  box-shadow: 0 12px 26px rgba(0, 0, 0, .45);
}
.fc-day {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--muted);
  letter-spacing: .06em;
}
.fc-icon { font-size: 24px; color: var(--yellow); }
.fc-text { font-size: 14px; color: #eafcff; letter-spacing: .08em; }
.fc-range {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--cyan);
}

/* ---------- 快速入口 ---------- */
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
  padding: 11px 24px;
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

/* ---------- 响应式 ---------- */
@media (max-width: 860px) {
  .dash-top,
  .dash-bottom {
    grid-template-columns: 1fr;
  }
  .weather-main { gap: 18px; }
  .weather-meta { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .fc-row { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .fc-slip:last-child { grid-column: 1 / -1; }
}
@media (max-width: 520px) {
  .home { padding: 38px 14px 70px; }
  .panel { padding: 20px 18px; }
  .hero-verse { letter-spacing: .08em; }
}
</style>
