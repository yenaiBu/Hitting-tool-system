<template>
  <div id="app">
    <nav>
      <!-- 品牌 -->
      <span class="nav-brand"><i>&lt;/&gt;</i>打工人生存指南</span>
      <div class="nav-links">
        <!-- router-link 就是前端路由   to="/" 里面就是需要去的路径。 路径对应的页面在路由中配置 -->
        <router-link to="/">今日补给</router-link>
        <router-link to="/weather">天气</router-link>
        <router-link to="/workerquote">打工人语录</router-link>
        <router-link to="/networkhot">每日热搜</router-link>
        <router-link to="/food">美食补给</router-link>
        <router-link to="/memo">日程备忘</router-link>
        <router-link to="/favorites">我的收藏</router-link>
      </div>
    </nav>
    <router-view/>
  </div>
</template>

<style>
/* ============ 全局基底 · 赛博打工人终端风 ============ */
:root {
  --bg: #05070f;
  --panel: rgba(12, 18, 32, .86);
  --panel-solid: #0c1220;
  --line: rgba(34, 233, 255, .22);
  --line-strong: rgba(34, 233, 255, .55);
  --cyan: #22e9ff;
  --green: #7dffb2;
  --yellow: #ffe66d;
  --pink: #ff3fa4;
  --text: #d8ecf5;
  --muted: #93adbd;
  --mono: "Cascadia Code", "JetBrains Mono", Consolas, Menlo, monospace;
}

html, body {
  margin: 0;
  padding: 0;
  background: #05070f;
}

#app {
  font-family: "PingFang SC", "Microsoft YaHei", "Segoe UI", Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: var(--text);
  min-height: 100vh;
  background:
    radial-gradient(1100px 520px at 50% -12%, rgba(34, 233, 255, .16), transparent 62%),
    radial-gradient(760px 420px at 100% 100%, rgba(255, 63, 164, .1), transparent 60%),
    radial-gradient(640px 360px at 0% 80%, rgba(125, 255, 178, .09), transparent 60%),
    #05070f;
}

/* ============ 导航 · 霓虹终端栏 ============ */
nav {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 0 30px;
  height: 64px;
  box-sizing: border-box;
  background: rgba(6, 10, 20, .88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(34, 233, 255, .24);
  box-shadow: 0 6px 30px rgba(0, 0, 0, .4);
}
nav::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(34, 233, 255, .7), rgba(125, 255, 178, .35), rgba(255, 63, 164, .65), transparent);
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: .16em;
  color: #eafcff;
  white-space: nowrap;
  text-shadow: 0 0 14px rgba(34, 233, 255, .35);
}
.nav-brand i {
  font-style: normal;
  font-family: var(--mono);
  width: 34px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(34, 233, 255, .16), rgba(125, 255, 178, .1));
  color: var(--cyan);
  border: 1px solid rgba(34, 233, 255, .5);
  border-radius: 6px;
  font-size: 12px;
  letter-spacing: 0;
  box-shadow: 0 0 16px rgba(34, 233, 255, .18), inset 0 0 10px rgba(34, 233, 255, .1);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-wrap: wrap;
  justify-content: flex-end;
}
nav a {
  position: relative;
  display: inline-block;
  padding: 8px 14px;
  font-size: 13px;
  letter-spacing: .12em;
  text-decoration: none;
  color: #9db4c4;
  border: 1px solid transparent;
  border-radius: 4px;
  transition: color .25s ease, border-color .25s ease, background .25s ease, box-shadow .25s ease;
}
nav a:hover {
  color: #eafcff;
  background: rgba(34, 233, 255, .08);
  border-color: rgba(34, 233, 255, .28);
}
nav a.router-link-exact-active {
  color: var(--cyan);
  background: rgba(34, 233, 255, .1);
  border-color: rgba(34, 233, 255, .5);
  box-shadow: 0 0 18px rgba(34, 233, 255, .18), inset 0 0 10px rgba(34, 233, 255, .08);
}

@media (max-width: 860px) {
  nav {
    height: auto;
    padding: 10px 14px;
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }
  .nav-brand { font-size: 14px; }
  .nav-links { justify-content: flex-start; width: 100%; }
  nav a { padding: 6px 10px; font-size: 12px; letter-spacing: .06em; }
}
</style>
