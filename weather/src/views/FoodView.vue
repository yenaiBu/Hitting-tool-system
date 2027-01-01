<template>
  <div class="food">
    <div class="grid-bg" aria-hidden="true"></div>

    <!-- 门头 -->
    <header class="hero">
      <p class="hero-eyebrow">COMFORT FOOD · 打工人的一口回血</p>
      <h1 class="hero-title">美食补给<span class="cursor">_</span></h1>
      <p class="hero-verse">班可以不上 · 饭不能不吃 · 先吃饱再生气</p>
    </header>

    <!-- 搜索与分类 -->
    <section class="filter-panel">
      <div class="search-row">
        <input
          class="search-input"
          v-model.trim="keyword"
          type="text"
          placeholder="搜索想吃的：面、烧烤、奶茶…"
        />
        <span class="fav-count">已收藏 <b>{{ favoriteCount }}</b> 道美食</span>
      </div>
      <div class="cate-row">
        <button
          v-for="cate in categories"
          :key="cate"
          class="cate-btn"
          :class="{ active: activeCate === cate }"
          @click="activeCate = cate"
        >{{ cate }}</button>
      </div>
    </section>

    <!-- 美食列表 -->
    <section class="food-grid" v-show="filteredList.length">
      <article class="food-card" v-for="item in filteredList" :key="item.id">
        <div class="food-head">
          <span class="food-mark">{{ item.mark }}</span>
          <span class="food-cate">{{ item.cate }}</span>
        </div>
        <h3 class="food-name">{{ item.name }}</h3>
        <p class="food-desc">{{ item.desc }}</p>
        <div class="food-tags">
          <span v-for="tag in item.tags" :key="tag" class="food-tag">{{ tag }}</span>
        </div>
        <div class="food-foot">
          <span class="food-price">{{ item.price }}</span>
          <button class="fav-btn" :class="{ active: isFav(item) }" @click="toggleFav(item)">
            {{ isFav(item) ? '已收藏' : '收藏美食' }}
          </button>
        </div>
      </article>
    </section>

    <!-- 空态 -->
    <section class="empty-card" v-show="!filteredList.length">
      <p class="empty-line">没有找到对应的美食</p>
      <p class="empty-sub">换个关键词或分类试试</p>
    </section>

    <!-- 品牌合作位 -->
    <SponsorBar label="品牌合作" brand="深夜食堂" slogan="加班再晚，也有一口热饭 · 美食品牌合作席位开放中" />

    <!-- 入口 -->
    <div class="quick-links">
      <router-link to="/">今日补给</router-link>
      <router-link to="/workerquote">打工人语录</router-link>
      <router-link to="/networkhot">每日热搜</router-link>
      <router-link to="/memo">日程备忘</router-link>
      <router-link to="/favorites">我的收藏</router-link>
    </div>
  </div>
</template>

<script>
import SponsorBar from '../components/SponsorBar.vue'
import { isFavorite, toggleFavorite } from '../utils/local'

const FOODS = [
  { id: 'noodle', mark: '面', name: '番茄鸡蛋面', cate: '主食', desc: '热汤下肚，加班的委屈先咽一半。', tags: ['热乎', '快手下饭'], price: '约 18 元' },
  { id: 'braised', mark: '饭', name: '黄焖鸡米饭', cate: '主食', desc: '汤汁拌饭的灵魂，打工人的稳定续航。', tags: ['管饱', '外卖之王'], price: '约 25 元' },
  { id: 'malatang', mark: '烫', name: '麻辣烫', cate: '主食', desc: '想吃什么自己夹，情绪和食材一起下锅。', tags: ['自由', '重口'], price: '约 28 元' },
  { id: 'dumpling', mark: '饺', name: '韭菜猪肉水饺', cate: '主食', desc: '一盘热气腾腾，像被生活稍微安慰了一下。', tags: ['家常', '顶饱'], price: '约 22 元' },
  { id: 'bbq', mark: '烤', name: '深夜烧烤', cate: '夜宵', desc: '没有一顿烧烤解决不了的怨气，如果有就两顿。', tags: ['解压', '配啤酒'], price: '约 60 元' },
  { id: 'crayfish', mark: '虾', name: '麻辣小龙虾', cate: '夜宵', desc: '剥虾的时候，可以暂时忘记明天的周报。', tags: ['社交', '过瘾'], price: '约 98 元' },
  { id: 'skewer', mark: '串', name: '关东煮', cate: '小吃', desc: '便利店暖柜里的小确幸，深夜下班专用。', tags: ['热汤', '随手买'], price: '约 15 元' },
  { id: 'pancake', mark: '饼', name: '煎饼果子', cate: '小吃', desc: '早高峰路边摊的尊严，加蛋加肠才有力气。', tags: ['早餐', '便携'], price: '约 10 元' },
  { id: 'milk-tea', mark: '茶', name: '珍珠奶茶', cate: '饮品', desc: '糖分是打工人的临时止痛药。', tags: ['续命', '三分糖'], price: '约 16 元' },
  { id: 'coffee', mark: '咖', name: '冰美式', cate: '饮品', desc: '苦，但比上班好一点。', tags: ['提神', '消肿'], price: '约 15 元' },
  { id: 'cake', mark: '甜', name: '提拉米苏', cate: '甜品', desc: '生活已经够苦了，总得给自己一点甜。', tags: ['治愈', '下午茶'], price: '约 28 元' },
  { id: 'eggtart', mark: '挞', name: '葡式蛋挞', cate: '甜品', desc: '酥皮掉渣的一瞬间，烦恼暂时下线。', tags: ['酥脆', '解压'], price: '约 12 元' }
]

export default {
  name: 'FoodView',
  components: { SponsorBar },
  data() {
    return {
      keyword: '',
      activeCate: '全部',
      categories: ['全部', '主食', '小吃', '饮品', '甜品', '夜宵'],
      foods: FOODS,
      favoriteTick: 0
    }
  },
  computed: {
    filteredList() {
      const kw = this.keyword.toLowerCase()
      return this.foods.filter(item => {
        const matchCate = this.activeCate === '全部' || item.cate === this.activeCate
        const matchKw = !kw || item.name.toLowerCase().includes(kw) ||
          item.desc.toLowerCase().includes(kw) ||
          item.tags.join(' ').toLowerCase().includes(kw)
        return matchCate && matchKw
      })
    },
    favoriteCount() {
      // 依赖 favoriteTick 以在收藏变化时刷新计数
      return this.favoriteTick >= 0
        ? this.foods.filter(item => isFavorite('food', this.foodKey(item))).length
        : 0
    }
  },
  methods: {
    foodKey(item) {
      return item.name + '|' + item.desc
    },
    isFav(item) {
      return isFavorite('food', this.foodKey(item))
    },
    toggleFav(item) {
      const fav = toggleFavorite({
        type: 'food',
        title: item.name,
        content: this.foodKey(item),
        desc: item.desc,
        mark: item.mark,
        cate: item.cate,
        price: item.price
      })
      this.favoriteTick++
      this.$message.success(fav ? '已收藏这道美食' : '已取消收藏')
    }
  }
}
</script>

<style scoped>
.food {
  position: relative;
  overflow: hidden;
  min-height: calc(100vh - 64px);
  padding: 54px 20px 90px;
  box-sizing: border-box;
  color: var(--text);
  background:
    radial-gradient(900px 420px at 50% -10%, rgba(255, 63, 164, .22), transparent 60%),
    radial-gradient(760px 460px at 100% 90%, rgba(34, 233, 255, .1), transparent 62%),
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
  color: var(--yellow);
}
.hero-title {
  margin: 0;
  font-size: clamp(38px, 6.4vw, 64px);
  font-weight: 800;
  letter-spacing: .1em;
  color: #f2f0f0;
  text-shadow: 0 0 28px rgba(255, 230, 109, .25);
}
.cursor {
  color: var(--cyan);
  animation: blink 1.1s steps(2, start) infinite;
}
@keyframes blink { to { opacity: 0; } }
.hero-verse {
  margin: 18px 0 0;
  font-size: 15px;
  letter-spacing: .16em;
  color: var(--muted);
}
.filter-panel {
  position: relative;
  z-index: 2;
  max-width: 1040px;
  margin: 0 auto 24px;
  padding: 20px 24px;
  box-sizing: border-box;
  text-align: left;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  box-shadow: 0 20px 46px rgba(0, 0, 0, .45);
  backdrop-filter: blur(8px);
}
.search-row {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.search-input {
  flex: 1;
  min-width: 220px;
  padding: 10px 14px;
  box-sizing: border-box;
  background: rgba(5, 5, 7, .7);
  border: 1px solid rgba(34, 233, 255, .25);
  border-radius: 5px;
  color: #ede6e7;
  font-size: 13px;
  font-family: inherit;
  outline: none;
  transition: border-color .2s ease, box-shadow .2s ease;
}
.search-input:focus {
  border-color: var(--cyan);
  box-shadow: 0 0 14px rgba(34, 233, 255, .16);
}
.search-input::placeholder { color: #6e6064; }
.fav-count {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
  white-space: nowrap;
}
.fav-count b { color: var(--yellow); font-size: 14px; }
.cate-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}
.cate-btn {
  padding: 6px 14px;
  background: rgba(16, 14, 16, .78);
  border: 1px solid rgba(34, 233, 255, .22);
  border-radius: 4px;
  color: var(--muted);
  font-size: 12px;
  letter-spacing: .08em;
  cursor: pointer;
  transition: color .2s ease, border-color .2s ease, background .2s ease;
}
.cate-btn:hover { color: #efe4e6; border-color: var(--line-strong); }
.cate-btn.active {
  color: #120b0c;
  font-weight: 700;
  background: linear-gradient(135deg, var(--cyan), var(--yellow));
  border-color: transparent;
}
.food-grid {
  position: relative;
  z-index: 2;
  max-width: 1040px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.food-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 22px 22px 18px;
  box-sizing: border-box;
  text-align: left;
  background: var(--panel);
  border: 1px solid var(--line);
  border-radius: 10px;
  box-shadow: 0 18px 40px rgba(0, 0, 0, .42);
  backdrop-filter: blur(8px);
  transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease;
}
.food-card:hover {
  transform: translateY(-4px);
  border-color: var(--line-strong);
  box-shadow: 0 22px 48px rgba(0, 0, 0, .5), 0 0 24px rgba(34, 233, 255, .08);
}
.food-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}
.food-mark {
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  font-weight: 700;
  color: #f2e8d8;
  background: linear-gradient(135deg, rgba(255, 230, 109, .28), rgba(255, 63, 164, .35));
  border: 1px solid rgba(255, 230, 109, .45);
  border-radius: 8px;
  box-shadow: inset 0 0 12px rgba(255, 230, 109, .12);
}
.food-cate {
  padding: 3px 10px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .1em;
  color: var(--muted);
  border: 1px solid rgba(122, 109, 113, .35);
  border-radius: 3px;
}
.food-name {
  margin: 0 0 8px;
  font-size: 18px;
  font-weight: 700;
  letter-spacing: .06em;
  color: #f2f0f0;
}
.food-desc {
  flex: 1;
  margin: 0 0 14px;
  font-size: 13px;
  line-height: 1.8;
  color: #a8989c;
}
.food-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
.food-tag {
  padding: 2px 8px;
  font-size: 11px;
  color: var(--yellow);
  background: rgba(255, 230, 109, .08);
  border: 1px solid rgba(255, 230, 109, .28);
  border-radius: 3px;
}
.food-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-top: 14px;
  border-top: 1px dashed rgba(34, 233, 255, .16);
}
.food-price {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--cyan);
}
.fav-btn {
  padding: 7px 16px;
  background: rgba(34, 233, 255, .06);
  border: 1px solid rgba(34, 233, 255, .38);
  border-radius: 4px;
  color: var(--cyan);
  font-size: 12px;
  letter-spacing: .08em;
  cursor: pointer;
  transition: background .2s ease, box-shadow .2s ease;
}
.fav-btn:hover {
  background: rgba(34, 233, 255, .14);
  box-shadow: 0 0 14px rgba(34, 233, 255, .18);
}
.fav-btn.active {
  color: #120b0c;
  font-weight: 700;
  background: linear-gradient(135deg, var(--cyan), var(--yellow));
  border-color: transparent;
}
.empty-card {
  position: relative;
  z-index: 2;
  max-width: 840px;
  margin: 0 auto;
  padding: 64px 30px;
  box-sizing: border-box;
  text-align: center;
  background: var(--panel);
  border: 1px dashed rgba(34, 233, 255, .28);
  border-radius: 10px;
}
.empty-line {
  margin: 0;
  font-size: 18px;
  letter-spacing: .14em;
  color: #eae2e3;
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
  color: #cdc5c7;
  text-decoration: none;
  background: rgba(16, 14, 16, .8);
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
@media (max-width: 900px) {
  .food-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 600px) {
  .food { padding: 38px 14px 70px; }
  .food-grid { grid-template-columns: 1fr; }
  .filter-panel { padding: 16px; }
  .hero-verse { letter-spacing: .06em; }
}
</style>
