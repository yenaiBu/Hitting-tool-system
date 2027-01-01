<template>
  <div class="sponsor">
    <div class="sponsor-left">
      <span class="sponsor-tag">{{ label || '品牌合作' }}</span>
      <span class="sponsor-brand">{{ brand || '续命咖啡' }}</span>
      <span class="sponsor-slogan">{{ slogan || '打工人的每一口回血 · 第二杯半价' }}</span>
    </div>
    <span class="sponsor-more">合作席位招募中 →</span>
  </div>
</template>

<script>
export default {
  name: 'SponsorBar',
  props: {
    label: { type: String, default: '品牌合作' },
    brand: { type: String, default: '' },
    slogan: { type: String, default: '' }
  }
}
</script>

<style scoped>
.sponsor {
  position: relative;
  z-index: 2;
  max-width: 1040px;
  margin: 34px auto 0;
  padding: 16px 24px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  text-align: left;
  background: linear-gradient(90deg, rgba(255, 63, 164, .09), rgba(12, 18, 32, .78) 45%);
  border: 1px dashed rgba(255, 63, 164, .32);
  border-left: 3px solid var(--pink);
  border-radius: 6px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, .35);
}
.sponsor-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  min-width: 0;
}
.sponsor-tag {
  flex: 0 0 auto;
  padding: 3px 10px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: .16em;
  color: #fff;
  background: var(--pink);
  border-radius: 3px;
  box-shadow: 0 0 14px rgba(255, 63, 164, .35);
}
.sponsor-brand {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: .1em;
  color: #f4f9ff;
}
.sponsor-slogan {
  font-size: 12px;
  letter-spacing: .08em;
  color: var(--muted);
}
.sponsor-more {
  flex: 0 0 auto;
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: .12em;
  color: var(--yellow);
}
@media (max-width: 760px) {
  .sponsor { flex-direction: column; align-items: flex-start; }
}
</style>
