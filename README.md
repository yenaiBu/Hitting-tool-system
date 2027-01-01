# 打工人补给站 · GitHub 使用说明

> 本文档结合当前工作区代码编写，适用于「前端 `weather` + 后端 `weatherManager`」两个目录的项目：如何上传到 GitHub、如何把仓库克隆到新电脑并运行、日常提交协作规范以及常见问题。
>
> 说明：当前两个目录都还没有 `.git` 仓库，需要从「首次上传」开始。

---

## 一、项目速览

| 部分 | 技术栈 | 关键配置 |
|---|---|---|
| 前端 `weather` | Vue 2.6.14 + Vue Router 3.5.1 + Element UI 2.15.14 + Axios 1.20.0 + Vue CLI 5 | `vue.config.js`：启动端口 **80**，`/api` 代理到 `http://localhost:8081`；Axios `baseURL '/api'`（`src/main.js`） |
| 后端 `weatherManager` | Spring Boot 2.4.3 + MyBatis 2.3.1 + MySQL + Lombok，Java 17，Maven | 端口 `8081`（可用环境变量 `SERVER_PORT` 覆盖）；启动类 `cn.wolfcode.WeatherApp` |
| 数据库 | MySQL，库名 `weather`，表 `city` | 字段：`id`、`city_name`、`city_id`、`parent_id`（`ProvinceCityMapper.xml`） |
| 第三方数据 | 天行数据（天气 / 打工人语录 / 全网热搜） | 由后端 `WeatherController` 统一调用，前端不直连 |

### 功能页面与路由（`src/router/index.js`）

| 路由 | 页面文件 | 功能 | 数据来源 |
|---|---|---|---|
| `/` | `views/HomeView.vue` | 今日补给：今日天气、打工打卡、今日语录、每日热搜、未来五日 | 后端接口 + 本地缓存 |
| `/weather` | `views/WeatherView.vue` | 天气查询：省 → 市 → 查天气 | `/provincecity/*`、`/weather/selectweather` |
| `/workerquote` | `views/WorkerQuoteView.vue` | 打工人语录：领取、收藏、生成分享海报 | `/weather/workerquote` + 本地存储 |
| `/networkhot` | `views/NetworkHotView.vue` | 每日热搜：查看、点击跳转百度搜索 | `/weather/networkhot` |
| `/food` | `views/FoodView.vue` | 美食补给：搜索、收藏 | 前端本地数据 |
| `/memo` | `views/MemoView.vue` | 日程备忘：新增/完成/删除/优先级 | `localStorage` |
| `/favorites` | `views/FavoritesView.vue` | 我的收藏：语录/美食分块、取消收藏、海报 | `localStorage` + `utils/poster.js` |

> `/about`、`/mytest` 路由存在，但顶部导航（`App.vue`）未展示，属于测试页面。

---

## 二、目录结构

推荐以一个仓库（`KouDingLang_Subject`）同时管理前后端，目录结构如下：

```text
KouDingLang_Subject/
├── weather/                              # 前端 Vue 2 项目
│   ├── src/
│   │   ├── main.js                       # 引入 ElementUI、Axios，baseURL = '/api'
│   │   ├── App.vue                       # 顶部导航 + 全局赛博朋克样式
│   │   ├── router/index.js               # history 模式路由表 + 导航错误静默处理
│   │   ├── views/                        # Home / Weather / WorkerQuote / NetworkHot / Food / Memo / Favorites
│   │   ├── components/SponsorBar.vue     # 品牌赞助条
│   │   └── utils/
│   │       ├── local.js                  # 打卡、收藏、日程的 localStorage 封装
│   │       └── poster.js                 # 分享海报生成与下载
│   ├── public/index.html
│   ├── vue.config.js                     # 端口 80，/api → localhost:8081 代理
│   ├── package.json
│   └── .gitignore                        # 已忽略 node_modules、dist、.idea、.vscode 等
└── weatherManager/                       # 后端 Spring Boot 项目
    ├── src/main/java/cn/wolfcode/
    │   ├── WeatherApp.java               # 启动类，@MapperScan("cn.wolfcode.mapper")
    │   ├── config/CorsConfig.java        # CORS 允许 http://localhost:80
    │   ├── controller/WeatherController.java      # 天气 / 语录 / 热搜 三个三方接口
    │   ├── controller/ProvinceCityController.java # 省市查询接口
    │   ├── service/impl/ProvinceCityServiceImpl.java
    │   ├── mapper/ProvinceCityMapper.java
    │   └── domain/ProvinceCity.java
    ├── src/main/resources/
    │   ├── application.properties        # 端口、数据源
    │   └── cn/wolfcode/mapper/ProvinceCityMapper.xml
    ├── pom.xml
    └── .gitignore                        # 已忽略 target/、.idea 等
```

工作区里还有 `gen_ppt.js`、`.screenshots/`、`dist/`、`node_modules/`、`target/` 等本地产物：其中 `node_modules`、`dist`、`target`、`.idea` 已在 `.gitignore` 中；`gen_ppt.js`、`.screenshots/` 属于演示辅助文件，不是运行必需，建议不提交（或补进 `.gitignore`）。

---

## 三、首次上传到 GitHub

### 3.1 前置准备

1. 安装 Git（`git --version` 能输出版本号），首次使用配置身份：

   ```powershell
   git config --global user.name "你的GitHub用户名"
   git config --global user.email "你的GitHub邮箱"
   ```

2. 在 GitHub 网页右上角 **New repository** 新建空仓库，例如 `worker-supply-station`：
   - **不要**勾选 Add a README / Add .gitignore / Choose a license（避免首次推送冲突）；
   - 可见性按需选择 Public（公开）或 Private（私有）。

### 3.2 公开前必须处理的两处敏感信息

| 位置 | 现状 | 建议 |
|---|---|---|
| `weatherManager/.../WeatherController.java` 三个接口 | 天行数据的 API Key 直接写在 `queryParam("key", "...")` 中 | 公开仓库前改为读取环境变量或配置文件（如 `tianapi.key`）；若 Key 已公开推送过，建议去天行数据后台重置 Key |
| `weatherManager/src/main/resources/application.properties` | 数据库账号密码为本地开发值 `root/root` | 不要提交生产密码；本地保持或改为环境变量占位（`${DB_USER:root}`、`${DB_PASSWORD:root}`） |

> `.gitignore` 已经排除了 `node_modules`、`dist`、`target`、`.idea`、`.vscode`，正常提交不会带上去。

### 3.3 初始化并推送（推荐：前后端放同一个仓库）

在 `d:\Buyenai_Tools\KouDingLang_Subject` 目录（注意是 `weather` 和 `weatherManager` 的**上一级**）打开 PowerShell 或 Git Bash：

```powershell
cd d:\Buyenai_Tools\KouDingLang_Subject

git init
git status                    # 确认没有 node_modules / dist / target / .idea
git add .
git commit -m "chore: 初始化打工人补给站项目（前端 weather + 后端 weatherManager）"
git branch -M main
git remote add origin https://github.com/<你的用户名>/worker-supply-station.git
git push -u origin main
```

推送成功后刷新 GitHub 仓库页面即可看到 `weather/` 与 `weatherManager/` 两个目录。

> 如果想把前后端拆成两个仓库：分别进入 `weather`、`weatherManager` 执行 `git init` → `add` → `commit` → `remote add` → `push`，两个目录各自对应一个 GitHub 仓库即可。

### 3.4 之后每次修改怎么提交

```powershell
# 1. 先同步远端
git pull --rebase origin main

# 2. 新建功能分支开发（可选，推荐）
git checkout -b feature/food-comment

# 3. 查看并提交改动
git status
git add <改动的文件>
git commit -m "feat: 新增美食补给搜索功能"
git push -u origin feature/food-comment
```

然后在 GitHub 网页上点 **Compare & pull request** 发起 PR，确认无误后 Merge，再删除已合并分支。

提交信息建议前缀（Conventional Commits）：

| 前缀 | 含义 | 示例 |
|---|---|---|
| `feat` | 新功能 | `feat: 新增分享海报生成` |
| `fix` | 修复缺陷 | `fix: 天气查询 city_id 编码导致返回 code:250` |
| `docs` | 文档 | `docs: 更新 GitHub 使用说明` |
| `style` | 仅样式/格式 | `style: 调整首页霓虹配色` |
| `refactor` | 重构 | `refactor: 抽取本地存储工具函数` |
| `chore` | 构建/依赖/杂项 | `chore: 升级 axios 版本` |

---

## 四、从 GitHub 克隆并本地运行

### 4.1 环境要求

| 软件 | 版本建议 | 用途 |
|---|---|---|
| Git | 任意较新版本 | 拉取代码 |
| Node.js / npm | Node 18 LTS 及以上（当前工作区用 Node 22 可正常运行） | 前端依赖与启动 |
| JDK | **17**（`pom.xml` 中 `maven.compiler.source/target = 17`） | 后端 |
| Maven | 3.6+（IDEA 自带亦可） | 后端构建 |
| MySQL | 5.7 / 8.x | 数据存储 |

### 4.2 克隆仓库

```powershell
git clone https://github.com/<你的用户名>/worker-supply-station.git
cd worker-supply-station
```

### 4.3 初始化数据库

后端使用库名 `weather`，只映射了一张 `city` 表（`ProvinceCityMapper.xml`）：

```sql
CREATE DATABASE IF NOT EXISTS weather DEFAULT CHARSET utf8mb4;
USE weather;

CREATE TABLE IF NOT EXISTS city (
  id         BIGINT       NOT NULL AUTO_INCREMENT COMMENT '虚拟主键 id',
  city_name  VARCHAR(50)  NOT NULL COMMENT '省份/城市名称',
  city_id    VARCHAR(20)  NOT NULL COMMENT '城市编码（供天行天气接口使用）',
  parent_id  BIGINT       NOT NULL DEFAULT 0 COMMENT '父级 id：省份为 0，城市为所属省份 id',
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

数据约定（对应 `ProvinceCityMapper.xml` 三条 SQL）：

- 省份：`parent_id = 0`（`getProvinceList`）；
- 城市：`parent_id = 该省记录的 id`（`getCityList`）；
- `city_id` 必须与天行天气接口要求的**真实行政区划编码**一致，否则查询天气会返回 `code:250`（数据为空），页面提示「未查询到该城市天气」。

> 项目里没有附带数据库初始化脚本，表数据需要自行导入（如从本机 Navicat/MySQL 导出 `city` 表后在目标机导入）。

### 4.4 启动后端 `weatherManager`

1. 修改 `weatherManager/src/main/resources/application.properties` 为你的数据库连接：

   ```properties
   server.port=${SERVER_PORT:8081}
   spring.datasource.url=jdbc:mysql://localhost:3306/weather
   spring.datasource.username=root
   spring.datasource.password=你的数据库密码
   ```

2. 启动方式任选其一：
   - IDEA：打开 `weatherManager` 目录（识别为 Maven 项目），运行 `cn.wolfcode.WeatherApp`；
   - 命令行：

     ```powershell
     cd weatherManager
     mvn spring-boot:run
     ```

3. 验证后端是否正常：

   ```powershell
   # 期望返回 {"state":"OK","result":[...]}（result 为 parent_id=0 的省份列表）
   curl "http://localhost:8081/provincecity/listprovinces"
   ```

   如果返回 500，优先检查 MySQL 是否启动、`weather.city` 表是否有数据。

### 4.5 启动前端 `weather`

```powershell
cd weather
npm install          # 首次安装依赖（如网络慢可配置 npm 镜像）
npm run serve        # 开发服务器，端口读取 vue.config.js
```

- 默认端口 **80**，浏览器访问 <http://localhost>；
- 路由为 **history 模式**（`src/router/index.js`），Vue CLI 开发服务器默认已开启 history 回退，刷新 `/weather` 等子路由不会 404；
- 若 Windows 下 80 端口被占用或无权限：把 `vue.config.js` 的 `devServer.port` 改成 `8080`，并同步把后端 `CorsConfig` 的 `allowedOrigins("http://localhost:80")` 改为 `http://localhost:8080`（`/api` 代理目标 `8081` 不需要改）；
- 接口转发链路：`axios.get('/weather/workerquote')` → `http://localhost/api/weather/workerquote` → devServer 代理（`pathRewrite` 去掉 `/api`）→ `http://localhost:8081/weather/workerquote`。

生产构建：

```powershell
npm run build        # 产物输出到 dist/（已在 .gitignore 中）
```

Nginx 部署参考（history 模式 + `/api` 反代）：

```nginx
server {
    listen 80;
    root /usr/share/nginx/html/dist;

    location / {
        try_files $uri $uri/ /index.html;   # 解决 history 模式刷新 404
    }
    location /api/ {
        proxy_pass http://127.0.0.1:8081/;  # 末尾 / 会去掉 /api 前缀
    }
}
```

### 4.6 启动顺序清单

1. 启动 MySQL，确认 `weather.city` 有省市数据；
2. 启动后端（`8081`），访问 `/provincecity/listprovinces` 验证；
3. 启动前端（`80` 或改后的 `8080`），浏览器打开首页；
4. 进入「天气」页：选择省份 → 城市 → 查询，成功后自动跳回首页并缓存天气（`localStorage` 键 `zen_weather`）。

---

## 五、接口与本地存储对照

### 5.1 后端接口（`weatherManager`）

| 方法 | 路径 | 参数 | 说明 |
|---|---|---|---|
| GET | `/provincecity/listprovinces` | 无 | 所有省份（`parent_id=0`），返回 `{state:"OK", result:[...]}` |
| GET | `/provincecity/listcitybyprovinceid` | `provinceId` | 某省下的城市列表，返回同上结构 |
| GET | `/provincecity/listprovincesCitys` | 无 | 全部城市记录（List） |
| GET | `/weather/selectweather` | `cityId` | 调用天行天气接口，返回三方原始数据（成功时 `msg="success"`，`result` 为天气对象） |
| GET | `/weather/workerquote` | 无 | 调用天行「打工人语录」接口，返回三方原始数据 |
| GET | `/weather/networkhot` | 无 | 调用天行「全网热搜」接口，返回三方原始数据 |

前端统一通过 `/api` 前缀访问（`src/main.js` 中 `axios.defaults.baseURL = '/api'`），由 `vue.config.js` 代理到 8081 并去掉 `/api`。

> 提示：`WeatherController` 直接返回 `Map`，即天行原始 JSON；前端按 `resp.data.result`、`resp.data.msg` 等字段取值。更换或升级天行接口字段时，前端对应页面（`WeatherView` / `WorkerQuoteView` / `NetworkHotView` / `HomeView`）需同步检查。

### 5.2 浏览器本地存储（无需登录，换浏览器/清缓存会丢失）

| localStorage 键 | 写入位置 | 内容 |
|---|---|---|
| `zen_checkin` | `utils/local.js` | 打卡记录：`lastDate`、`streak`（连续天数）、`total`（累计次数） |
| `zen_favorites` | `utils/local.js` | 收藏列表：`type`、`content` 等（语录/美食共用） |
| `zen_memos` | `utils/local.js` | 日程备忘列表（标题、日期、时间、优先级、完成状态） |
| `zen_weather` | `WeatherView.vue` / `HomeView.vue` | 最近一次查询的城市与天气缓存 |

---

## 六、GitHub 常用功能建议

### 6.1 分支与 PR 约定

- `main`：保持可运行，建议在仓库 **Settings → Branches** 中开启 Protect branch（禁止直接 push，需 PR 合并）；
- 功能分支命名：`feature/xxx`、`fix/xxx`、`docs/xxx`；
- 每个 PR 描述写清楚：改了什么、涉及页面/接口、如何验证（如"启动前后端，进入 /food 搜索…"）；
- 小步提交、单一职责，避免一次提交几十个文件混在一起。

### 6.2 Issues 与里程碑

- 需求/缺陷用 Issues 记录，标签建议：`bug`、`enhancement`、`docs`、`question`；
- 毕业设计/课程项目可将「天气查询」「打工人语录」「热搜」「美食补给」「日程备忘」「我的收藏」拆成独立 Issue，提交时写 `Closes #编号` 自动关联关闭。

### 6.3 版本标签与 Release

```powershell
git tag -a v1.0.0 -m "首个可运行版本：天气查询 + 语录 + 热搜 + 美食 + 日程 + 收藏"
git push origin v1.0.0
```

推送后在 GitHub 仓库 **Releases** 页面基于该 tag 创建 Release，附上启动说明与截图。

### 6.4 GitHub Actions 自动构建（可选）

在仓库根目录新增 `.github/workflows/ci.yml`，可在每次 push/PR 时验证前后端能构建：

```yaml
name: CI

on:
  push:
    branches: [ main ]
  pull_request:

jobs:
  frontend:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: weather
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 18
      - run: npm install
      - run: npm run build

  backend:
    runs-on: ubuntu-latest
    defaults:
      run:
        working-directory: weatherManager
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 17
      - run: mvn -B -DskipTests package
```

> 后端测试类依赖本地 MySQL，CI 中没有数据库，因此示例里用 `-DskipTests`；如需要跑测试，应在 workflow 中加 MySQL service 并导入 `city` 数据。

### 6.5 GitHub Pages 说明

本项目是「静态前端 + Java 后端 + MySQL」架构，GitHub Pages 只能托管 `dist/` 静态文件，`/api` 没有后端可代理，页面能打开但接口功能不可用。因此 Pages 只适合放纯静态演示页；正式演示请部署到自有服务器（Nginx + Spring Boot + MySQL）或使用内网穿透/临时公网地址。

---

## 七、常见问题排查

| 现象 | 原因 | 解决 |
|---|---|---|
| 80 端口启动失败 / 被占用 | `vue.config.js` 默认 80 | 改 `devServer.port` 为 8080 等，并同步修改 `CorsConfig` 的 `allowedOrigins` |
| 刷新 `/weather` 等页面 404 | 生产环境未配置 history 回退 | Nginx 加 `try_files $uri $uri/ /index.html;`（开发环境 Vue CLI 默认已支持） |
| 前端请求 500 / Network Error | 后端未启动或数据库连不上 | 先访问 `http://localhost:8081/provincecity/listprovinces`，检查 MySQL、库名 `weather`、表 `city` |
| 选好省市后查询天气提示「未查询到该城市天气」 | 后端返回非 `success`，常见为 `code:250` | 检查 `city.city_id` 是否为天行要求的真实行政区划编码（不是自增 `id`） |
| 首页有缓存天气、换电脑后没有 | 天气结果存在浏览器 `localStorage` 的 `zen_weather` | 重新到「天气」页查一次，或检查浏览器本地存储 |
| 接口返回 key 相关错误或额度不足 | `WeatherController` 中天行 Key 失效/超额 | 换成自己的天行 Key（建议改为环境变量读取） |
| `git push` 被拒绝（rejected） | 远端有本地没有的提交 | 先 `git pull --rebase origin main` 再 push |
| 误提交了 `node_modules` / `dist` / `target` | 未按 `.gitignore` 排除 | `git rm -r --cached node_modules dist target` 后重新提交（工作区文件保留） |
| PowerShell 里 `git` 中文乱码或 CRLF 警告 | 编码/行尾设置 | `git config --global core.quotepath false`、`git config --global core.autocrlf true` |
| 单文件超过 100MB 推不上去 | GitHub 限制 | 不要提交大文件/视频/依赖包，用 Release 附件或网盘；确认 `.gitignore` 生效 |
| 已把真实 API Key / 数据库密码推上公开仓库 | 敏感信息泄露 | 立即到对应平台重置/修改密码，再改代码为环境变量；必要时用 `git filter-repo` 清理历史 |

---

## 八、一分钟上手清单

```powershell
# 1) 上传（首次，目录：KouDingLang_Subject）
git init
git add .
git commit -m "chore: 初始化打工人补给站项目"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main

# 2) 克隆运行（新电脑）
git clone https://github.com/<你的用户名>/<仓库名>.git
# 后端：建库 weather + city 表 → 改 application.properties → 运行 WeatherApp（8081）
# 前端：cd weather → npm install → npm run serve → 打开 http://localhost

# 3) 日常提交
git pull --rebase origin main
git checkout -b feature/xxx
git add <文件>
git commit -m "feat: 说明本次改动"
git push -u origin feature/xxx   # 然后在 GitHub 发起 PR 合并
```

> 安全提醒：公开仓库前把 `WeatherController.java` 中硬编码的天行 Key 与 `application.properties` 中的真实数据库密码移除/改为环境变量，`.gitignore` 不要被随意改动删除 `node_modules`、`dist`、`target` 规则。
