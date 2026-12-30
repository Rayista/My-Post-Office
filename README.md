<a id="top" name="top"></a>

<div align="center">
  <h1>我的邮电局 · My Post Office</h1>
  <p><strong>网点检索、收藏与邮戳记录的纯静态网页</strong><br>A static site for browsing post offices, tracking visits and recording postmarks.</p>
  <p>
    <a href="#zh-cn">简体中文</a> ·
    <a href="#zh-tw">繁體中文</a> ·
    <a href="#ja">日本語</a> ·
    <a href="#en">English</a>
  </p>
</div>

---

<a id="zh-cn" name="zh-cn"></a>

## 简体中文

**我的邮电局** 是一个纯静态的网点信息与邮戳记录页面，直接由 HTML、CSS、JavaScript 写成，无第三方依赖、无需构建，也不需要服务器。页面数据来自 `data/` 目录下的三个数据文件，由维护者手动更新；个人收藏、日戳与设置保存在浏览器本地。

### 功能

- **网点浏览**：全部网点、我的收藏、手动网点、累计新增、累计撤销、累计信息变更、每日记录共 7 个视图。
- **搜索与筛选**：可按名称、地址、电话、邮编、日戳信息等口径搜索；支持省—市—区县三级联动、营业状态、金融业务、日戳类型筛选；收藏可按地区与来源（手动新增/普通网点）筛选；排序均可切换正序/倒序。
- **网点详情**：查看地址、电话、邮编、营业日、营业状态、一周营业时间与累计变更记录。
- **个人记录**：收藏分为即将前往/已前往，可记录前往日期与备注；可填写机构主体、添加多枚普通日戳/文化戳（支持邮戳材质）；可手动新增已不存在的历史网点，并标记为正常营业或已撤销。
- **邮戳编辑**：编辑框直接显示在对应日戳下方；普通日戳/文化戳均支持钢戳、回墨戳、储墨戳、其他（可自填）或留空；切换类型时保留已填内容（上环↔地点、下环↔内容）。
- **手动网点**：新增与编辑统一在一个表单（名称、省市区、营业状态、地址/电话/邮编、机构主体）；详情页只保留一个「编辑网点信息」入口与删除按钮。
- **基本信息修改**：正常同步网点的机构主体、地址、电话、邮编、营业日可在「基本信息」中修改；修改仅保存在本机，不参与累计信息变更判断。
- **统计与图表**：8 项首页指标（含已盖邮戳总数、已跑邮局总数、已跑邮局占比）；网点总数趋势、每日新增与撤销、累计新增与撤销、跑戳趋势、前往邮局趋势；省份分布可分别查看全部网点、已跑网点、累计新增、累计撤销，默认显示 Top 10 并可展开全部/收起；跑戳趋势按邮戳日期统计，无日期时回退到前往日期。
- **设置**：简体中文、繁體中文、日本語、English（默认跟随浏览器语言并记住选择）；6 套主题色；首页数据栏、图表、省份分布均可独立开关；支持个人数据备份恢复、增量合并导入与三重确认删除（每层等待 10 秒）。
- **响应式界面**：Material Design 2 风格，适配桌面与手机。
- **PWA**：可添加到桌面或主屏幕，离线也能打开最近一次加载的数据。

### 页面与数据文件

| 文件 | 说明 |
| --- | --- |
| `index.html` | 单文件页面，包含全部样式与交互逻辑 |
| `manifest.json` | PWA 应用名称、主题色与图标声明 |
| `sw.js` | Service Worker：离线缓存页面与静态资源 |
| `icons/` | 应用图标：192 / 512 / maskable / apple-touch-icon |
| `data/data.json` | 数据概况、时间线、累计新增/撤销记录与信息变更汇总；页面启动时读取 |
| `data/sites.json` | 全部网点数据；打开「全部网点」或导出时加载 |
| `data/changes.json` | 累计信息变更明细；查看变更记录时加载 |

三个数据文件统一放在 `data/` 目录，文件名保持不变。

### 更新数据

1. 准备好最新的 `data.json`、`sites.json`、`changes.json`。
2. 覆盖 `data/` 下的同名文件，`index.html`、`manifest.json`、`sw.js` 与 `icons/` 不需要修改。
3. 提交并推送这三个文件，或直接上传覆盖同名文件。
4. 上传或推送后刷新页面；如浏览器有缓存，可强制刷新。

### 项目结构

```text
.
├─ README.md
├─ index.html          # 单文件页面（原生 HTML / CSS / JS）
├─ manifest.json       # PWA 应用清单
├─ sw.js               # Service Worker 离线缓存
├─ icons/              # 应用图标（192 / 512 / maskable / apple-touch-icon）
└─ data/
   ├─ data.json        # 概况、时间线与汇总数据
   ├─ sites.json       # 全部网点数据
   └─ changes.json     # 累计信息变更明细
```

### 数据与备份

- 页面没有账号和服务器，收藏、手动网点、机构主体、日戳、备注、设置等个人数据只保存在当前浏览器的本地存储中。
- 清除浏览器数据或更换设备前，请在「设置 → 数据导入与导出」中点击「导出个人数据」备份；「导入个人数据」采用增量合并，不会覆盖已有备注、日期、手动网点资料、机构主体与日戳，并会应用备份中的语言、主题色与显示开关。
- 如需清空本机个人资料，可在「设置 → 危险操作 → 删除个人资料」操作：需连续通过 3 层警告弹窗，每层确认按钮强制等待 10 秒；删除后保留公开网点数据与语言、主题等设置，操作前建议先导出备份。
- 「导出全部网点」可导出全部网点数据。
- 设置、收藏与日戳仅与当前浏览器绑定，不会随页面自动同步到其他设备。

### 导入个人数据格式

在「设置 → 数据导入与导出 → 导入个人数据」中选择 UTF-8 编码的 JSON 文件。导入采用增量合并：不会清空已有数据，也不会覆盖已有备注、日期、手动网点资料、机构主体与日戳；同一份文件重复导入不会重复添加日戳。个人数据只保存在当前浏览器本地存储中，不上传服务器。

#### 顶层结构

```json
{
  "settings": { "lang": "zh-CN", "theme": "green" },
  "favorites": [],
  "manual_sites": [],
  "site_meta": {}
}
```

| 字段 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `favorites` | Array | 至少一项数据 | 收藏记录：已前往或即将前往。 |
| `manual_sites` | Array | 否 | 手动网点：公开目录匹配不到、已撤销、临时邮局等自定义网点。 |
| `site_meta` | Object | 否 | 以网点 key 为键，保存机构主体、本地基本信息修改与日戳。 |
| `settings` | Object | 否 | 页面设置；提供时会应用并替换当前语言、主题色与显示开关。增量补充记录时建议不写。 |
| `meta` | Object | 否 | 说明信息（如 `app`、`export_type`、`exported_at`），导入时忽略。 |

`favorites`、`manual_sites`、`site_meta`、`settings` 至少有一项非空，否则会提示「文件中没有可导入的记录」。顶层也兼容数组，但数组只会被当作 `favorites`，推荐始终使用对象。

#### 网点 key 规则

| 类型 | key 格式 | 示例 |
| --- | --- | --- |
| 普通网点 | <code>省&#124;市&#124;区县&#124;网点名称</code> | <code>江苏省&#124;镇江市&#124;京口区&#124;学府路邮政支局</code> |
| 手动网点 | <code>manual:&lt;id&gt;</code> | <code>manual:m_demo</code> |

- 普通网点 key 必须与 `data/sites.json` 的规范全称完全一致（含「省 / 市 / 区 / 县」等后缀）。
- 手动网点 `manual_sites[].id` 自定义且在文件内唯一；其收藏 key 固定为 `manual:` 加 `id`。
- `favorites[].key` 与 `site_meta` 的键使用同一套 key；`site_meta` 的 key 应能在 `favorites` 或 `manual_sites` 中找到对应网点。
- 不确定如何匹配公开目录时，请改用自建的手动网点，不要猜测或拼造普通网点 key。

#### `favorites[]` 字段

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `key` | String | 网点 key（普通 key 或 `manual:<id>`）。 |
| `category` | String | `visited` 已前往 / `planned` 即将前往；其他值按 `planned` 处理。 |
| `visited_date` | String | 已前往日期 `YYYY-MM-DD`；即将前往应为 `""`，已前往但无日期也可留空。 |
| `note` | String | 收藏备注；已有备注不会被覆盖，新备注按分号分段去重合并。 |
| `site` | Object | 网点展示快照，至少包含 `province`、`cities`、`county`、`sitename`；普通网点建议同时带地址、电话、邮编等。 |
| `created_at` / `updated_at` | String | 可选，ISO 时间。 |

`site` 快照可用字段：`province`、`cities`、`county`、`sitename`、`sitenameSuffix`、`address`、`phone`、`zipcode`、`flagjr`、`business_days`、`suspension_status`、`ztstop`、`hfstart`、`weekly`（周一到周日 7 项数组）。`site` 只是本机展示快照，不会修改公开目录 `data/sites.json`，也不会参与「累计新增/累计撤销/累计信息变更」判断。

同一网点的多次到访应合并成一条 favorite：`visited_date` 按用户规则取最早或最新，备注合并去重，多枚日戳全部放进同一个 `site_meta[key].stamps`。手动网点的收藏可以只写 `key`、`category`、`visited_date`，页面会读取 `manual_sites` 中的实时资料；但导出时带上 `site` 更完整。

#### `manual_sites[]` 字段

| 字段 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `id` | String | 是 | 手动网点唯一 ID；收藏 key 使用 `manual:<id>`。 |
| `province` | String | 是 | 省份 / 直辖市。 |
| `cities` / `county` | String | 否 | 城市、区县。 |
| `sitename` | String | 是 | 网点名称；为空会被跳过。 |
| `address` / `phone` / `zipcode` | String | 否 | 地址、电话、邮编。 |
| `status` | String | 否 | `active` 正常营业（默认）/ `revoked` 已撤销。 |
| `created_at` / `updated_at` | String | 否 | ISO 时间。 |

已有同 `id` 的手动网点在导入时会保留原有资料、营业状态与创建时间，仅用非空导入值补全空字段；如需修改已有手动网点，请在页面中编辑。

#### `site_meta` 字段

`site_meta` 是一个对象，键为网点 key，值为该网点的个人档案：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `org_body` | String | 机构主体，显示在网点详情「基本信息」中。 |
| `overrides` | Object | 本地基本信息修改，允许字段：`address`、`phone`、`zipcode`、`business_days`，值必须为字符串。只影响本地展示/搜索，不参与累计信息变更判断，也不会进入「导出全部网点」。 |
| `stamps` | Array | 日戳记录数组，字段见下文。 |
| `updated_at` | String | 可选，ISO 时间。 |

`org_body` 与 `overrides` 已有内容不会被后续导入覆盖，只补充缺失字段。日戳合并规则见下文。

#### `stamps[]` 日戳字段

通用字段：

| 字段 | 类型 | 必需 | 说明 |
| --- | --- | --- | --- |
| `id` | String | 建议必填 | 同一网点内唯一的日戳 ID。建议转换时生成稳定唯一值（如 `s_0001` 或行号哈希）。不填会按「网点 key + 戳内容 + 同内容序号」生成稳定 ID，重复导入不会重复添加。 |
| `type` | String | 是 | `regular` 普通日戳（默认）/ `cultural` 文化戳；其他值按 `regular` 处理。 |
| `time` | String | 建议必填 | 邮戳日期，不是导入日期；推荐 `YYYY-MM-DD`，也支持 `YYYY.MM.DD`、`YYYY/MM/DD`、`YYYY年M月D日`、`YYYYMMDD` 及 ISO 日期前缀。 |
| `material` | String | 否 | 邮戳材质，普通日戳与文化戳均适用：`steel` 钢戳（字段缺失时默认）、`reink` 回墨戳、`preinked` 储墨戳、`other` 其他、`""` 明确留空。 |
| `material_other` | String | 否 | 仅当 `material: "other"` 时使用，自定义材质名称；不填显示「其他」。 |
| `created_at` / `updated_at` | String | 否 | 记录创建/更新时间，仅作记录，不用于跑戳趋势统计。 |

普通日戳（`type: "regular"`）：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `kind` | String | 日戳类别：`business` 营业日戳（默认）、`delivery` 投递日戳、`temporary` 临戳、`other` 其他；非法值按 `business` 处理。 |
| `kind_other` | String | 仅 `kind: "other"` 时使用，自定义类别名称。 |
| `top` | String | 邮戳上环。 |
| `bottom` | String | 邮戳下环。`（临）`、`(临)`、`(临1)` 等括号和戳号属于日戳内容，请原样保留在 `bottom` 中。 |
| `place` / `content` / `color` / `color_other` | String | 普通日戳不使用，留空 `""`。 |

文化戳（`type: "cultural"`）：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `color` | String | 颜色：`black` 黑色（默认）、`red` 红色、`colorful` 彩色、`other` 其他；非法值按 `black` 处理。 |
| `color_other` | String | 仅 `color: "other"` 时使用，自定义颜色名称。 |
| `place` | String | 邮戳地点。 |
| `content` | String | 邮戳内容（主题、戳文、戳号等）。 |
| `top` / `bottom` / `kind` / `kind_other` | String | 文化戳不使用，留空 `""`。 |

说明：
- 页面编辑普通日戳时，`top` / `bottom` 分别对应文化戳的 `place` / `content`，切换类型会保留已填内容；保存后仍按最终类型存放在各自字段中。
- 跑戳趋势优先按每枚戳的 `time` 计入；`time` 为空或无法识别日期时，回退到对应收藏的 `visited_date`（仅 `category: "visited"`）；两者都没有才不计入趋势，但仍计入「已盖邮戳总数」。不要用导入日期填写 `time`。
- 同一网点同一天盖多枚戳应保留为多个对象（各自唯一 `id`）；同一网点不同日期盖的戳也分别作为多个对象。
- 同一份导入文件重复导入是幂等的：相同 `id` 且内容相同跳过；相同 `id` 但内容不同时保留旧戳并追加派生 `id` 的新戳；无 `id` 的戳按内容生成稳定 id。

#### `settings` 字段

| 字段 | 允许值 |
| --- | --- |
| `lang` | `zh-CN`、`zh-TW`、`en`、`ja` |
| `theme` | `green`、`blue`、`red`、`orange`、`purple`、`teal` |
| `visible_kpis` | `total`、`added`、`revoked`、`changes`、`snapshots`、`stamps`、`visited`、`visitRatio` |
| `visible_charts` | `total`、`daily`、`cum`、`stamps`、`visits` |
| `visible_provinces` | `all`、`visited`、`added`、`revoked` |

提供 `settings` 时会应用并替换当前语言、主题色与显示开关；增量补充记录时建议不包含 `settings`。用户也可在「设置 → 危险操作 → 删除个人资料」清空本机个人资料（收藏、手动网点、机构主体、本地修改与日戳），该操作需连续通过 3 层警告弹窗、每层确认按钮强制等待 10 秒，且会保留语言、主题等设置；删除不可恢复，操作前请先导出备份。

#### 合并规则与常见报错

- `manual_sites`：按 `id` 合并，不存在则新增，已存在则保留原资料/状态并补全空字段。
- `favorites`：按 `key` 合并；`visited` 不会降级为 `planned`；已有非空 `visited_date` 保留，空值才补全；`note` 分段去重合并；`site` 快照已有非空字段优先保留，仅补空字段。
- `site_meta`：`org_body` 已有非空值保留；`overrides` 逐字段合并，已有字段保留；`stamps` 合并并按 `id` 去重，已有日戳及其手动修改不会被覆盖。
- `settings`：提供则应用并替换。
- 常见报错：「文件格式不正确」（不是合法 JSON 对象/数组）、「这是全部网点数据」（含 `sites` 的全量导出不能当个人数据导入）、「这不是个人数据文件」、「文件中没有可导入的记录」。收藏 `key` 非 `manual:` 开头且不足 4 段、手动网点 `sitename` 为空会被静默跳过。

#### 给其他用户和 AI Agent 的转换要求

1. 读取原始 Excel / CSV，确认工作表、列含义、空白行、日期格式和备注拆戳规则；有歧义先向用户确认。
2. 规范省市区：读取 `data/sites.json`（`fields` + `dicts` 解码）；普通网点 key 使用其中的规范全称。存续=否、目录匹配不到、主题邮局/临时邮局等用 `manual_sites` 建手动网点，不要硬套错误网点。
3. 同一网点多行合并为一条 favorite；`visited_date` 按用户口径统一（如取最早），备注合并去重，所有戳放进同一 `site_meta[key].stamps`。
4. 每枚戳一个对象并给稳定 `id`；`time` 填邮戳日期，缺失就留空而不是填导入日期；`material` 可按默认 `steel`，明确无材质/未记录时留 `""`；普通日戳保留 `（临）` 等括号与戳号在 `bottom`，文化戳按彩色/黑/红设置 `color`。
5. 机构主体写 `site_meta[key].org_body`；如用户在表中记录了未前往（planned），`visited_date` 写 `""`，备注里提到的未来可盖文化戳也可以作为 `stamps` 预先记录。
6. 输出 UTF-8（无 BOM）JSON，文件名任意（如 `我的邮电局_导入数据.json`）；先做 JSON 解析校验，再在页面「导入个人数据」导入；导入前建议先「导出个人数据」备份。
7. 导入反馈显示新增/更新数量；重复导入同一文件不应新增重复记录或日戳。

<details>
<summary>完整示例 JSON</summary>

```json
{
  "favorites": [
    {
      "key": "江苏省|镇江市|京口区|学府路邮政支局",
      "category": "visited",
      "visited_date": "2026-01-01",
      "note": "已盖营业日戳",
      "site": {
        "province": "江苏省",
        "cities": "镇江市",
        "county": "京口区",
        "sitename": "学府路邮政支局",
        "address": "学府路 1 号",
        "phone": "",
        "zipcode": "212000"
      }
    },
    {
      "key": "manual:m_demo",
      "category": "planned",
      "visited_date": "",
      "note": "下次去盖临戳",
      "site": {
        "province": "江苏省",
        "cities": "镇江市",
        "county": "京口区",
        "sitename": "某主题邮局"
      }
    }
  ],
  "manual_sites": [
    {
      "id": "m_demo",
      "province": "江苏省",
      "cities": "镇江市",
      "county": "京口区",
      "sitename": "某主题邮局",
      "address": "某路 1 号",
      "phone": "",
      "zipcode": "",
      "status": "active"
    }
  ],
  "site_meta": {
    "江苏省|镇江市|京口区|学府路邮政支局": {
      "org_body": "中国邮政集团有限公司镇江市分公司",
      "overrides": {
        "phone": "0511-00000000"
      },
      "stamps": [
        {
          "id": "s_0001",
          "type": "regular",
          "kind": "business",
          "top": "江苏镇江",
          "bottom": "学府路1",
          "time": "2026-01-01",
          "material": "steel"
        },
        {
          "id": "s_0002",
          "type": "cultural",
          "color": "black",
          "place": "江苏镇江",
          "content": "某主题邮局",
          "time": "2026-01-01",
          "material": "reink"
        }
      ]
    },
    "manual:m_demo": {
      "stamps": [
        {
          "id": "m_s0001",
          "type": "regular",
          "kind": "temporary",
          "top": "江苏镇江",
          "bottom": "某主题邮局(临)",
          "time": "2026-01-02",
          "material": ""
        }
      ]
    }
  }
}
```

</details>

### 免责声明

- **AI 生成合成内容标识**：本项目全部代码、页面文案、文档及相关内容均由 AI 生成，属于 AI 生成合成内容。根据《互联网信息服务深度合成管理规定》、《生成式人工智能服务管理暂行办法》、《人工智能生成合成内容标识办法》及国家标准 GB/T 44879 的相关要求，特此对 AI 生成合成内容作出标识；转载、传播或再发布时请保留本标识，不得恶意删除、篡改、隐匿或伪造。
- 本项目为个人学习与记录工具，非官方项目，与任何邮政企业无关；网点信息来自公开目录，仅供参考。
- 项目中涉及的名称与商标归各自权利人所有。
- 信息可能存在延迟、误差或程序缺陷，请以实际官方信息为准，并自行评估使用风险。

<p align="right"><a href="#top">返回顶部</a></p>

---

<a id="zh-tw" name="zh-tw"></a>

## 繁體中文

**我的郵電局** 是一個純靜態的據點資訊與郵戳紀錄頁面，直接以 HTML、CSS、JavaScript 撰寫，無第三方依賴、無需建置，也不需要伺服器。頁面資料來自 `data/` 目錄下的三個資料檔案，由維護者手動更新；個人收藏、郵戳與設定儲存在瀏覽器本機。

### 功能

- **據點瀏覽**：全部郵局、我的收藏、手動郵局、累計新增、累計撤銷、累計資訊變更、每日紀錄共 7 個檢視。
- **搜尋與篩選**：可依名稱、地址、電話、郵遞區號、郵戳資訊等條件搜尋；支援省—市—區縣三級連動、營業狀態、金融業務、郵戳類型篩選；收藏可依地區與來源（手動新增/一般郵局）篩選；排序皆可切換正序/倒序。
- **據點詳情**：查看地址、電話、郵遞區號、營業日、營業狀態、一週營業時間與累計變更紀錄。
- **個人紀錄**：收藏分為即將前往/已前往，可記錄前往日期與備註；可填寫機構主體、新增多枚普通日戳/文化戳（支援郵戳材質）；可手動新增已不存在的歷史據點，並標記為正常營業或已撤銷。
- **郵戳編輯**：編輯框直接顯示在對應日戳下方；普通日戳/文化戳均支援鋼戳、回墨戳、儲墨戳、其他（可自填）或留空；切換類型時保留已填內容（上環↔地點、下環↔內容）。
- **手動據點**：新增與編輯統一同一個表單（名稱、省市區、營業狀態、地址/電話/郵遞區號、機構主體）；詳情頁只保留一個「編輯據點資訊」入口與刪除按鈕。
- **基本資訊修改**：正常同步據點的機構主體、地址、電話、郵遞區號、營業日可在「基本資訊」中修改；修改僅儲存在本機，不參與累計資訊變更判斷。
- **統計與圖表**：8 項首頁指標（含已蓋郵戳總數、已跑郵局總數、已跑郵局佔比）；郵局總數趨勢、每日新增與撤銷、累計新增與撤銷、跑戳趨勢、前往郵局趨勢；省份分布可分開查看全部郵局、已跑郵局、累計新增、累計撤銷，預設顯示 Top 10 並可展開全部/收起；跑戳趨勢依郵戳日期統計，無日期時回退至前往日期。
- **設定**：简体中文、繁體中文、日本語、English（預設跟隨瀏覽器語言並記住選擇）；6 套主題色；首頁資料欄、圖表、省份分布皆可獨立開關；支援個人資料備份還原、增量合併匯入與三重確認刪除（每層等待 10 秒）。
- **響應式介面**：Material Design 2 風格，適配桌面與手機。
- **PWA**：可加入桌面或主畫面，離線也能開啟最近一次載入的資料。

### 頁面與資料檔案

| 檔案 | 說明 |
| --- | --- |
| `index.html` | 單一檔案頁面，包含全部樣式與互動邏輯 |
| `manifest.json` | PWA 應用名稱、主題色與圖示宣告 |
| `sw.js` | Service Worker：離線快取頁面與靜態資源 |
| `icons/` | 應用圖示：192 / 512 / maskable / apple-touch-icon |
| `data/data.json` | 資料概況、時間線、累計新增/撤銷紀錄與資訊變更彙總；頁面啟動時讀取 |
| `data/sites.json` | 全部郵局資料；開啟「全部郵局」或匯出時載入 |
| `data/changes.json` | 累計資訊變更明細；查看變更紀錄時載入 |

三個資料檔案統一放在 `data/` 目錄，檔名保持不變。

### 更新資料

1. 準備好最新的 `data.json`、`sites.json`、`changes.json`。
2. 覆蓋 `data/` 下的同名檔案，`index.html`、`manifest.json`、`sw.js` 與 `icons/` 不需要修改。
3. 提交並推送這三個檔案，或直接上傳覆蓋同名檔案。
4. 上傳或推送後重新整理頁面；若瀏覽器有快取，可強制重新整理。

### 專案結構

```text
.
├─ README.md
├─ index.html          # 單一檔案頁面（原生 HTML / CSS / JS）
├─ manifest.json       # PWA 應用清單
├─ sw.js               # Service Worker 離線快取
├─ icons/              # 應用圖示（192 / 512 / maskable / apple-touch-icon）
└─ data/
   ├─ data.json        # 概況、時間線與彙總資料
   ├─ sites.json       # 全部郵局資料
   └─ changes.json     # 累計資訊變更明細
```

### 資料與備份

- 頁面沒有帳號和伺服器，收藏、手動郵局、機構主體、郵戳、備註、設定等個人資料只儲存在目前瀏覽器的本機儲存空間中。
- 清除瀏覽器資料或更換裝置前，請在「設定 → 資料匯入與匯出」中點選「匯出個人資料」備份；「匯入個人資料」採用增量合併，不會覆蓋已有備註、日期、手動郵局資料、機構主體與日戳，並會套用備份中的語言、主題色與顯示開關。
- 如需清空本機個人資料，可在「設定 → 危險操作 → 刪除個人資料」操作：需連續通過 3 層警告彈窗，每層確認按鈕強制等待 10 秒；刪除後保留公開郵局資料與語言、主題等設定，操作前建議先匯出備份。
- 「匯出全部郵局」可匯出全部郵局資料。
- 設定、收藏與郵戳僅與目前瀏覽器綁定，不會隨頁面自動同步到其他裝置。

### 匯入個人資料格式

在「設定 → 資料匯入與匯出 → 匯入個人資料」中選擇 UTF-8 編碼的 JSON 檔案。匯入採用增量合併：不會清空既有資料，也不會覆蓋既有備註、日期、手動郵局資料、機構主體與日戳；同一份檔案重複匯入不會重複新增日戳。個人資料只儲存在目前瀏覽器的本機儲存空間，不會上傳伺服器。

#### 頂層結構

```json
{
  "settings": { "lang": "zh-CN", "theme": "green" },
  "favorites": [],
  "manual_sites": [],
  "site_meta": {}
}
```

| 欄位 | 型別 | 必需 | 說明 |
| --- | --- | --- | --- |
| `favorites` | Array | 至少一筆資料 | 收藏紀錄：已前往或即將前往。 |
| `manual_sites` | Array | 否 | 手動郵局：公開目錄比對不到、已撤銷、臨時郵局等自訂據點。 |
| `site_meta` | Object | 否 | 以據點 key 為鍵，保存機構主體、本機基本資訊修改與日戳。 |
| `settings` | Object | 否 | 頁面設定；提供時會套用並取代目前語言、主題色與顯示開關。增量補充紀錄時建議不要寫。 |
| `meta` | Object | 否 | 說明資訊（如 `app`、`export_type`、`exported_at`），匯入時忽略。 |

`favorites`、`manual_sites`、`site_meta`、`settings` 至少有一項非空，否則會提示「檔案中沒有可匯入的紀錄」。頂層也相容陣列，但陣列只會被當作 `favorites`，建議一律使用物件。

#### 據點 key 規則

| 類型 | key 格式 | 範例 |
| --- | --- | --- |
| 一般郵局 | <code>省&#124;市&#124;區縣&#124;郵局名稱</code> | <code>江苏省&#124;镇江市&#124;京口区&#124;学府路邮政支局</code> |
| 手動郵局 | <code>manual:&lt;id&gt;</code> | <code>manual:m_demo</code> |

- 一般郵局 key 必須與 `data/sites.json` 的規範全稱完全一致（含「省 / 市 / 區 / 縣」等後綴）。
- 手動郵局 `manual_sites[].id` 自訂且在檔案內唯一；其收藏 key 固定為 `manual:` 加 `id`。
- `favorites[].key` 與 `site_meta` 的鍵使用同一套 key；`site_meta` 的 key 應能在 `favorites` 或 `manual_sites` 找到對應據點。
- 不確定如何比對公開目錄時，請改用自建的手動郵局，不要猜測或拼造一般郵局 key。

#### `favorites[]` 欄位

| 欄位 | 型別 | 說明 |
| --- | --- | --- |
| `key` | String | 據點 key（一般 key 或 `manual:<id>`）。 |
| `category` | String | `visited` 已前往 / `planned` 即將前往；其他值按 `planned` 處理。 |
| `visited_date` | String | 已前往日期 `YYYY-MM-DD`；即將前往應為 `""`，已前往但無日期也可留空。 |
| `note` | String | 收藏備註；既有備註不會被覆蓋，新備註依分號分段去重合併。 |
| `site` | Object | 據點展示快照，至少包含 `province`、`cities`、`county`、`sitename`；一般郵局建議同時帶地址、電話、郵遞區號等。 |
| `created_at` / `updated_at` | String | 選填，ISO 時間。 |

`site` 快照可用欄位：`province`、`cities`、`county`、`sitename`、`sitenameSuffix`、`address`、`phone`、`zipcode`、`flagjr`、`business_days`、`suspension_status`、`ztstop`、`hfstart`、`weekly`（週一到週日 7 項陣列）。`site` 只是本機展示快照，不會修改公開目錄 `data/sites.json`，也不參與「累計新增/累計撤銷/累計資訊變更」判斷。

同一據點多次到訪應合併為一筆 favorite：`visited_date` 依使用者規則取最早或最新，備註合併去重，多枚日戳全部放進同一個 `site_meta[key].stamps`。手動郵局的收藏可以只寫 `key`、`category`、`visited_date`，頁面會讀取 `manual_sites` 的即時資料；但匯出時帶上 `site` 更完整。

#### `manual_sites[]` 欄位

| 欄位 | 型別 | 必需 | 說明 |
| --- | --- | --- | --- |
| `id` | String | 是 | 手動郵局唯一 ID；收藏 key 使用 `manual:<id>`。 |
| `province` | String | 是 | 省份 / 直轄市。 |
| `cities` / `county` | String | 否 | 城市、區縣。 |
| `sitename` | String | 是 | 據點名稱；為空會被略過。 |
| `address` / `phone` / `zipcode` | String | 否 | 地址、電話、郵遞區號。 |
| `status` | String | 否 | `active` 正常營業（預設）/ `revoked` 已撤銷。 |
| `created_at` / `updated_at` | String | 否 | ISO 時間。 |

已有同 `id` 的手動郵局在匯入時會保留原有資料、營業狀態與建立時間，僅用非空匯入值補齊空欄位；如需修改既有手動郵局，請在頁面中編輯。

#### `site_meta` 欄位

`site_meta` 是一個物件，鍵為據點 key，值為該據點的個人檔案：

| 欄位 | 型別 | 說明 |
| --- | --- | --- |
| `org_body` | String | 機構主體，顯示在據點詳情「基本資訊」中。 |
| `overrides` | Object | 本機基本資訊修改，允許欄位：`address`、`phone`、`zipcode`、`business_days`，值必須為字串。只影響本機展示/搜尋，不參與累計資訊變更判斷，也不會進入「匯出全部郵局」。 |
| `stamps` | Array | 日戳紀錄陣列，欄位見下文。 |
| `updated_at` | String | 選填，ISO 時間。 |

`org_body` 與 `overrides` 已有內容不會被後續匯入覆蓋，只補充缺失欄位。日戳合併規則見下文。

#### `stamps[]` 日戳欄位

通用欄位：

| 欄位 | 型別 | 必需 | 說明 |
| --- | --- | --- | --- |
| `id` | String | 建議必填 | 同一據點內唯一的日戳 ID。建議轉換時產生穩定唯一值（如 `s_0001` 或行號雜湊）。不填會依「據點 key + 戳內容 + 同內容序號」產生穩定 ID，重複匯入不會重複新增。 |
| `type` | String | 是 | `regular` 普通日戳（預設）/ `cultural` 文化戳；其他值按 `regular` 處理。 |
| `time` | String | 建議必填 | 郵戳日期，不是匯入日期；推薦 `YYYY-MM-DD`，也支援 `YYYY.MM.DD`、`YYYY/MM/DD`、`YYYY年M月D日`、`YYYYMMDD` 及 ISO 日期前綴。 |
| `material` | String | 否 | 郵戳材質，普通日戳與文化戳均適用：`steel` 鋼戳（欄位缺失時預設）、`reink` 回墨戳、`preinked` 儲墨戳、`other` 其他、`""` 明確留空。 |
| `material_other` | String | 否 | 僅當 `material: "other"` 時使用，自訂材質名稱；不填顯示「其他」。 |
| `created_at` / `updated_at` | String | 否 | 紀錄建立/更新時間，僅作紀錄，不用於跑戳趨勢統計。 |

普通日戳（`type: "regular"`）：

| 欄位 | 型別 | 說明 |
| --- | --- | --- |
| `kind` | String | 日戳類別：`business` 營業日戳（預設）、`delivery` 投遞日戳、`temporary` 臨戳、`other` 其他；非法值按 `business` 處理。 |
| `kind_other` | String | 僅 `kind: "other"` 時使用，自訂類別名稱。 |
| `top` | String | 郵戳上環。 |
| `bottom` | String | 郵戳下環。`（臨）`、`(臨)`、`(臨1)` 等括號和戳號屬於日戳內容，請原樣保留在 `bottom` 中。 |
| `place` / `content` / `color` / `color_other` | String | 普通日戳不使用，留空 `""`。 |

文化戳（`type: "cultural"`）：

| 欄位 | 型別 | 說明 |
| --- | --- | --- |
| `color` | String | 顏色：`black` 黑色（預設）、`red` 紅色、`colorful` 彩色、`other` 其他；非法值按 `black` 處理。 |
| `color_other` | String | 僅 `color: "other"` 時使用，自訂顏色名稱。 |
| `place` | String | 郵戳地點。 |
| `content` | String | 郵戳內容（主題、戳文、戳號等）。 |
| `top` / `bottom` / `kind` / `kind_other` | String | 文化戳不使用，留空 `""`。 |

說明：
- 頁面編輯普通日戳時，`top` / `bottom` 分別對應文化戳的 `place` / `content`，切換類型會保留已填內容；儲存後仍依最終類型存放在各自欄位中。
- 跑戳趨勢優先依每枚戳的 `time` 計入；`time` 為空或無法辨識日期時，回退到對應收藏的 `visited_date`（僅 `category: "visited"`）；兩者都沒有才不計入趨勢，但仍計入「已蓋郵戳總數」。不要用匯入日期填寫 `time`。
- 同一據點同一天蓋多枚戳應保留為多個物件（各自唯一 `id`）；同一據點不同日期蓋的戳也分別作為多個物件。
- 同一份匯入檔案重複匯入是冪等的：相同 `id` 且內容相同略過；相同 `id` 但內容不同時保留舊戳並追加衍生 `id` 的新戳；無 `id` 的戳依內容產生穩定 id。

#### `settings` 欄位

| 欄位 | 允許值 |
| --- | --- |
| `lang` | `zh-CN`、`zh-TW`、`en`、`ja` |
| `theme` | `green`、`blue`、`red`、`orange`、`purple`、`teal` |
| `visible_kpis` | `total`、`added`、`revoked`、`changes`、`snapshots`、`stamps`、`visited`、`visitRatio` |
| `visible_charts` | `total`、`daily`、`cum`、`stamps`、`visits` |
| `visible_provinces` | `all`、`visited`、`added`、`revoked` |

提供 `settings` 時會套用並取代目前語言、主題色與顯示開關；增量補充紀錄時建議不要包含 `settings`。使用者也可在「設定 → 危險操作 → 刪除個人資料」清空本機個人資料（收藏、手動郵局、機構主體、本機修改與日戳），此操作需連續通過 3 層警告彈窗、每層確認按鈕強制等待 10 秒，且會保留語言、主題等設定；刪除不可復原，操作前請先匯出備份。

#### 合併規則與常見錯誤

- `manual_sites`：依 `id` 合併，不存在則新增，已存在則保留原資料/狀態並補齊空欄位。
- `favorites`：依 `key` 合併；`visited` 不會降級為 `planned`；已有非空 `visited_date` 保留，空值才補齊；`note` 分段去重合併；`site` 快照已有非空欄位優先保留，僅補空欄位。
- `site_meta`：`org_body` 已有非空值保留；`overrides` 逐欄位合併，已有欄位保留；`stamps` 合併並依 `id` 去重，既有日戳及其手動修改不會被覆蓋。
- `settings`：提供則套用並取代。
- 常見錯誤：「檔案格式不正確」（不是合法 JSON 物件/陣列）、「這是全部郵局資料」（含 `sites` 的全量匯出不能當個人資料匯入）、「這不是個人資料檔案」、「檔案中沒有可匯入的紀錄」。收藏 `key` 非 `manual:` 開頭且不足 4 段、手動郵局 `sitename` 為空會被靜默略過。

#### 給其他使用者和 AI Agent 的轉換要求

1. 讀取原始 Excel / CSV，確認工作表、欄位含義、空白列、日期格式和備註拆戳規則；有歧義先向使用者確認。
2. 規範省市區：讀取 `data/sites.json`（`fields` + `dicts` 解碼）；一般郵局 key 使用其中的規範全稱。存續=否、目錄比對不到、主題郵局/臨時郵局等用 `manual_sites` 建手動郵局，不要硬套錯誤據點。
3. 同一據點多列合併為一筆 favorite；`visited_date` 依使用者口徑統一（如取最早），備註合併去重，所有戳放進同一個 `site_meta[key].stamps`。
4. 每枚戳一個物件並給穩定 `id`；`time` 填郵戳日期，缺失就留空而不是填匯入日期；`material` 可按預設 `steel`，明確無材質/未記錄時留 `""`；普通日戳保留 `（臨）` 等括號與戳號在 `bottom`，文化戳依彩色/黑/紅設定 `color`。
5. 機構主體寫 `site_meta[key].org_body`；如使用者在表中記錄了未前往（planned），`visited_date` 寫 `""`，備註中提到的未來可蓋文化戳也可以作為 `stamps` 預先記錄。
6. 輸出 UTF-8（無 BOM）JSON，檔名任意（如 `我的邮电局_导入数据.json`）；先做 JSON 解析校驗，再在頁面「匯入個人資料」匯入；匯入前建議先「匯出個人資料」備份。
7. 匯入回饋顯示新增/更新數量；重複匯入同一檔案不應新增重複紀錄或日戳。

<details>
<summary>完整範例 JSON</summary>

```json
{
  "favorites": [
    {
      "key": "江苏省|镇江市|京口区|学府路邮政支局",
      "category": "visited",
      "visited_date": "2026-01-01",
      "note": "已盖营业日戳",
      "site": {
        "province": "江苏省",
        "cities": "镇江市",
        "county": "京口区",
        "sitename": "学府路邮政支局",
        "address": "学府路 1 号",
        "phone": "",
        "zipcode": "212000"
      }
    },
    {
      "key": "manual:m_demo",
      "category": "planned",
      "visited_date": "",
      "note": "下次去盖临戳",
      "site": {
        "province": "江苏省",
        "cities": "镇江市",
        "county": "京口区",
        "sitename": "某主题邮局"
      }
    }
  ],
  "manual_sites": [
    {
      "id": "m_demo",
      "province": "江苏省",
      "cities": "镇江市",
      "county": "京口区",
      "sitename": "某主题邮局",
      "address": "某路 1 号",
      "phone": "",
      "zipcode": "",
      "status": "active"
    }
  ],
  "site_meta": {
    "江苏省|镇江市|京口区|学府路邮政支局": {
      "org_body": "中国邮政集团有限公司镇江市分公司",
      "overrides": { "phone": "0511-00000000" },
      "stamps": [
        { "id": "s_0001", "type": "regular", "kind": "business", "top": "江苏镇江", "bottom": "学府路1", "time": "2026-01-01", "material": "steel" },
        { "id": "s_0002", "type": "cultural", "color": "black", "place": "江苏镇江", "content": "某主题邮局", "time": "2026-01-01", "material": "reink" }
      ]
    },
    "manual:m_demo": {
      "stamps": [
        { "id": "m_s0001", "type": "regular", "kind": "temporary", "top": "江苏镇江", "bottom": "某主题邮局(临)", "time": "2026-01-02", "material": "" }
      ]
    }
  }
}
```

</details>

### 免責聲明

- **AI 生成合成內容標識**：本專案全部程式碼、頁面文案、文件及相關內容均由 AI 生成，屬於 AI 生成合成內容。依據《互联网信息服务深度合成管理规定》、《生成式人工智能服务管理暂行办法》、《人工智能生成合成内容标识办法》及國家標準 GB/T 44879 的相關要求，特此對 AI 生成合成內容作出標識；轉載、傳播或再發布時請保留本標識，不得惡意刪除、篡改、隱匿或偽造。
- 本專案為個人學習與紀錄工具，非官方專案，與任何郵政企業無關；郵局資訊來自公開目錄，僅供參考。
- 專案中涉及的名稱與商標歸各自權利人所有。
- 資訊可能存在延遲、誤差或程式缺陷，請以實際官方資訊為準，並自行評估使用風險。

<p align="right"><a href="#top">回到頂端</a></p>

---

<a id="ja" name="ja"></a>

## 日本語

**私の郵便局（My Post Office）** は、HTML・CSS・JavaScript だけで作られた静的な拠点情報・スタンプ記録ページです。外部ライブラリやビルドは不要で、サーバーも使いません。ページのデータは `data/` ディレクトリにある 3 つのデータファイルから読み込み、管理者が手動で更新します。お気に入り、スタンプ、設定などの個人データはブラウザのローカルストレージに保存されます。

### 主な機能

- **拠点の閲覧**：すべての郵便局、お気に入り、手動登録、累計新設、累計廃止、累計情報変更、日次記録の 7 ビュー。
- **検索と絞り込み**：名称、住所、電話、郵便番号、スタンプ情報などで検索。省・市・区の連動絞り込み、営業状態、金融業務、スタンプ種別での絞り込みに対応。お気に入りは地域と登録元（手動登録/通常の郵便局）で絞り込み可能。並び替えは昇順/降順を切り替えられます。
- **拠点詳細**：住所、電話、郵便番号、営業日、営業状態、週間営業時間、累計変更履歴を表示。
- **個人記録**：お気に入りを「訪問予定 / 訪問済み」に分け、訪問日とメモを記録可能。運営主体の入力、複数の普通スタンプ/文化スタンプの登録（材質に対応）、既に存在しない郵便局の手動追加（営業中/廃止の状態付き）もできます。
- **スタンプ編集**：編集欄は該当するスタンプの直下に表示されます。普通スタンプ・文化スタンプともに材質（スチール印、回転印、浸透印、その他（自由入力）、または空欄）を選べ、種類を切り替えても入力内容を保持します（上環↔場所、下環↔内容）。
- **手動登録**：追加と編集を 1 つのフォームに統合（名称、都道府県・市・区、営業状態、住所・電話・郵便番号、運営主体）。詳細画面の編集入口は「拠点情報を編集」1 つと削除ボタンのみです。
- **基本情報の編集**：通常同期される拠点でも、運営主体・住所・電話・郵便番号・営業日を「基本情報」から編集できます。変更はこの端末にのみ保存され、累計変更履歴の判定には含まれません。
- **統計とグラフ**：ホームの指標 8 項目（押印したスタンプ総数、訪問済み郵便局数、訪問済み割合を含む）、郵便局数の推移、日次の新設・廃止、累計新設・廃止、スタンプ押印の推移、訪問の推移。省別分布はすべての郵便局 / 訪問済み / 累計新設 / 累計廃止を個別に表示でき、既定は Top 10 で「すべて表示 / 折りたたむ」が可能。押印推移はスタンプの日付で集計し、日付が空の場合は訪問日を使用します。
- **設定**：简体中文、繁體中文、日本語、English（既定はブラウザ言語に従い、選択を記憶）；テーマカラー 6 種；ホームの統計・グラフ・省別分布を個別に表示切替可能；個人データのバックアップ・復元、増分マージインポート、3 段階確認による削除（各段階 10 秒待機）に対応。
- **レスポンシブ**：Material Design 2 スタイルで、PC とスマートフォンに対応。
- **PWA**：デスクトップやホーム画面に追加可能。オフラインでも直近に読み込んだデータを表示できます。

### ページとデータファイル

| ファイル | 説明 |
| --- | --- |
| `index.html` | 単一ファイルのページ。スタイルと動作をすべて含む |
| `manifest.json` | PWA のアプリ名、テーマカラー、アイコン定義 |
| `sw.js` | Service Worker：ページと静的アセットのオフラインキャッシュ |
| `icons/` | アプリアイコン：192 / 512 / maskable / apple-touch-icon |
| `data/data.json` | 概要、タイムライン、累計新設/廃止、変更集計。ページ起動時に読み込む |
| `data/sites.json` | すべての郵便局データ。「すべての郵便局」を開くときやエクスポート時に読み込む |
| `data/changes.json` | 累計情報変更の明細。変更履歴を表示するときに読み込む |

3 つのデータファイルは `data/` ディレクトリに置いてください。ファイル名は変えないでください。

### データの更新

1. 最新の `data.json`、`sites.json`、`changes.json` を用意します。
2. `data/` にある同名ファイルを上書きします。`index.html`、`manifest.json`、`sw.js`、`icons/` の変更は不要です。
3. 3 つのファイルをコミットしてプッシュするか、同名ファイルを直接アップロードして上書きします。
4. アップロードまたはプッシュ後、ページを再読み込みします。キャッシュが残る場合はスーパーリロードしてください。

### プロジェクト構成

```text
.
├─ README.md
├─ index.html          # 単一ファイルのページ（素の HTML / CSS / JS）
├─ manifest.json       # PWA マニフェスト
├─ sw.js               # Service Worker によるオフラインキャッシュ
├─ icons/              # アプリアイコン（192 / 512 / maskable / apple-touch-icon）
└─ data/
   ├─ data.json        # 概要、タイムライン、集計データ
   ├─ sites.json       # すべての郵便局データ
   └─ changes.json     # 累計情報変更の明細
```

### データとバックアップ

- ページにはアカウントもサーバーもありません。お気に入り、手動登録、運営主体、スタンプ、メモ、設定などの個人データは、現在のブラウザのローカルストレージにのみ保存されます。
- ブラウザのデータを消去する前や機種変更の前には、「設定 → データのインポートとエクスポート」から「個人データをエクスポート」でバックアップしてください。「個人データをインポート」は増分マージ方式で、既存のメモ、訪問日、手動登録の郵便局、運営主体、郵便局印を上書きせず、バックアップ内の言語、テーマカラー、表示切替を適用します。
- この端末の個人データを消去するには「設定 → 危険な操作 → 個人データを削除」を使用します。3 段階の警告ダイアログを順に確認し、各段階の確認ボタンは 10 秒間待つまで押せません。公開郵便局データと言語・テーマなどの設定は残ります。実行前にバックアップを取ってください。
- 「全郵便局をエクスポート」で、すべての郵便局データを書き出せます。
- 設定、お気に入り、スタンプは現在のブラウザにのみ紐づき、ページ経由で他の端末に自動同期されることはありません。

### 個人データのインポート形式

「設定 → データのインポートとエクスポート → 個人データをインポート」で UTF-8 の JSON ファイルを選択します。インポートは増分マージ方式で、既存データを消去せず、既存のメモ、訪問日、手動登録の郵便局、運営主体、郵便局印も上書きしません。同じファイルを再インポートしてもスタンプが重複追加されることはありません。個人データはこのブラウザのローカルストレージにのみ保存され、サーバーには送信されません。

#### トップレベル構造

```json
{
  "settings": { "lang": "zh-CN", "theme": "green" },
  "favorites": [],
  "manual_sites": [],
  "site_meta": {}
}
```

| フィールド | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `favorites` | Array | データが 1 件以上必要 | お気に入り（訪問済み / 訪問予定）。 |
| `manual_sites` | Array | 任意 | 手動登録の郵便局（公開ディレクトリに一致しない拠点、廃止済み、臨時郵便局など）。 |
| `site_meta` | Object | 任意 | 拠点 key をキーに、運営主体、ローカル基本情報の編集、スタンプを保存。 |
| `settings` | Object | 任意 | ページ設定。指定すると現在の言語・テーマカラー・表示切替を置き換えて適用。増分データには含めないことを推奨。 |
| `meta` | Object | 任意 | 説明用（`app`、`export_type`、`exported_at` など）。インポート時は無視。 |

`favorites`、`manual_sites`、`site_meta`、`settings` のいずれか 1 つ以上が空でない必要があります。空の場合は「ファイルにインポートできるレコードがありません」と表示されます。トップレベル配列も受け付けますが、`favorites` としてのみ扱われるためオブジェクト形式を推奨します。

#### 拠点 key のルール

| 種別 | key の形式 | 例 |
| --- | --- | --- |
| 通常の郵便局 | <code>省&#124;市&#124;区&#124;郵便局名</code> | <code>江苏省&#124;镇江市&#124;京口区&#124;学府路邮政支局</code> |
| 手動登録 | <code>manual:&lt;id&gt;</code> | <code>manual:m_demo</code> |

- 通常の郵便局 key は `data/sites.json` の正式名称（「省 / 市 / 区 / 県」などの接尾辞を含む）と完全に一致させてください。
- 手動登録の `manual_sites[].id` は自由に設定できますが、ファイル内で一意にしてください。お気に入り key は `manual:` に `id` を付けた形式です。
- `favorites[].key` と `site_meta` のキーは同じ key 体系を使います。`site_meta` の key は `favorites` または `manual_sites` に対応する拠点が必要です。
- 公開ディレクトリとの照合に自信がない場合は、通常拠点の key を推測せず手動登録の郵便局にしてください。

#### `favorites[]` のフィールド

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `key` | String | 拠点 key（通常 key または `manual:<id>`）。 |
| `category` | String | `visited` 訪問済み / `planned` 訪問予定。それ以外は `planned` 扱い。 |
| `visited_date` | String | 訪問日 `YYYY-MM-DD`。訪問予定は `""`、訪問済みでも日付不明なら空で可。 |
| `note` | String | お気に入りメモ。既存メモは上書きされず、新しいメモはセミコロン区切りで重複排除して結合。 |
| `site` | Object | 拠点スナップショット。少なくとも `province`、`cities`、`county`、`sitename` を含め、通常拠点は住所・電話・郵便番号も推奨。 |
| `created_at` / `updated_at` | String | 任意、ISO 時間。 |

`site` に使えるフィールド：`province`、`cities`、`county`、`sitename`、`sitenameSuffix`、`address`、`phone`、`zipcode`、`flagjr`、`business_days`、`suspension_status`、`ztstop`、`hfstart`、`weekly`（月〜日 7 要素の配列）。`site` は表示用スナップショットであり、公開ディレクトリ `data/sites.json` を変更せず、「累計新設 / 累計廃止 / 累計情報変更」の判定にも使いません。

同じ拠点への複数回の訪問は 1 件の favorite にまとめ、`visited_date` はユーザーの指定（最古または最新など）に統一し、メモを重複排除して結合し、複数のスタンプは同じ `site_meta[key].stamps` に入れます。手動登録拠点のお気に入りは `key`、`category`、`visited_date` だけでも動作し、拠点情報は `manual_sites` から読み込みますが、エクスポート時は `site` も含める方が完全です。

#### `manual_sites[]` のフィールド

| フィールド | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `id` | String | はい | 手動登録拠点の一意 ID。お気に入り key は `manual:<id>`。 |
| `province` | String | はい | 省 / 直轄市。 |
| `cities` / `county` | String | 任意 | 市、区・県。 |
| `sitename` | String | はい | 拠点名。空の場合はスキップ。 |
| `address` / `phone` / `zipcode` | String | 任意 | 住所、電話、郵便番号。 |
| `status` | String | 任意 | `active` 営業中（既定）/ `revoked` 廃止。 |
| `created_at` / `updated_at` | String | 任意 | ISO 時間。 |

同じ `id` の手動登録拠点が既にある場合、インポートでは既存の情報・営業状態・作成日時を保持し、空欄だけを非空のインポート値で補います。既存の手動登録拠点を変更したい場合はページ上で編集してください。

#### `site_meta` のフィールド

`site_meta` は拠点 key をキーとするオブジェクトで、値はその拠点の個人情報です：

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `org_body` | String | 運営主体。拠点詳細の「基本情報」に表示。 |
| `overrides` | Object | ローカル基本情報の上書き。使用可能なフィールドは `address`、`phone`、`zipcode`、`business_days`（文字列）。ローカルの表示・検索にのみ影響し、累計情報変更の判定には使われず、「全郵便局をエクスポート」にも含まれません。 |
| `stamps` | Array | スタンプ配列。詳細は下記。 |
| `updated_at` | String | 任意、ISO 時間。 |

`org_body` と `overrides` の既存の非空値は後続のインポートで上書きされず、足りない項目だけを補います。スタンプのマージ規則は下記の通りです。

#### `stamps[]` のフィールド

共通フィールド：

| フィールド | 型 | 必須 | 説明 |
| --- | --- | --- | --- |
| `id` | String | 強く推奨 | 同一拠点内で一意のスタンプ ID。変換時は `s_0001` や行番号ハッシュなどの安定した一意値が推奨。省略時は「拠点 key + スタンプ内容 + 同内容の順番」から安定 ID を生成し、再インポートしても重複しません。 |
| `type` | String | はい | `regular` 普通スタンプ（既定）/ `cultural` 文化スタンプ。それ以外は `regular` 扱い。 |
| `time` | String | 強く推奨 | 押印日（インポート日ではない）。`YYYY-MM-DD` を推奨。`YYYY.MM.DD`、`YYYY/MM/DD`、`YYYY年M月D日`、`YYYYMMDD`、ISO 日付の先頭部分にも対応。 |
| `material` | String | 任意 | スタンプの材質。普通スタンプ・文化スタンプ共通：`steel` スチール印（省略時既定）、`reink` 回転印、`preinked` 浸透印、`other` その他、`""` 明示的に空欄。 |
| `material_other` | String | 任意 | `material: "other"` のときのみ使用するカスタム材質名。未入力なら「その他」と表示。 |
| `created_at` / `updated_at` | String | 任意 | レコードの作成/更新日時。記録用で、押印推移の集計には使いません。 |

普通スタンプ（`type: "regular"`）：

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `kind` | String | 種別：`business` 営業スタンプ（既定）、`delivery` 配達スタンプ、`temporary` 臨時スタンプ、`other` その他。不正値は `business`。 |
| `kind_other` | String | `kind: "other"` のときのみ使うカスタム種別名。 |
| `top` | String | 上環。 |
| `bottom` | String | 下環。`（臨）`、`(臨)`、`(臨1)` などの括弧と番号は下環の内容なのでそのまま残してください。 |
| `place` / `content` / `color` / `color_other` | String | 普通スタンプでは使わないため `""` にします。 |

文化スタンプ（`type: "cultural"`）：

| フィールド | 型 | 説明 |
| --- | --- | --- |
| `color` | String | 色：`black` 黒（既定）、`red` 赤、`colorful` カラー、`other` その他。不正値は `black`。 |
| `color_other` | String | `color: "other"` のときのみ使うカスタム色名。 |
| `place` | String | 押印場所。 |
| `content` | String | スタンプ内容（テーマ、文言、番号など）。 |
| `top` / `bottom` / `kind` / `kind_other` | String | 文化スタンプでは使わないため `""` にします。 |

補足：
- ページで普通スタンプを編集するとき、`top` / `bottom` は文化スタンプの `place` / `content` に対応し、種類を切り替えても入力内容を保持します。保存時は最終的な種類のフィールドにのみ保存されます。
- 押印推移は各スタンプの `time` を優先して集計します。`time` が空または日付として解釈できない場合は、対応するお気に入りの `visited_date`（`category: "visited"` のみ）へフォールバックします。どちらも無い場合は推移に含まれませんが、「押印したスタンプ総数」には数えます。`time` にインポート日を入れないでください。
- 同じ拠点で同じ日に複数押印した場合は、それぞれ別オブジェクト（一意 `id`）として残します。別の日の押印も別オブジェクトです。
- 同じファイルの再インポートは冪等です。同じ `id` で内容も同じならスキップ、同じ `id` で内容が違う場合は旧スタンプを残して派生 `id` の新スタンプを追加します。`id` が無い場合は内容から安定 id を生成します。

#### `settings` のフィールド

| フィールド | 指定可能な値 |
| --- | --- |
| `lang` | `zh-CN`、`zh-TW`、`en`、`ja` |
| `theme` | `green`、`blue`、`red`、`orange`、`purple`、`teal` |
| `visible_kpis` | `total`、`added`、`revoked`、`changes`、`snapshots`、`stamps`、`visited`、`visitRatio` |
| `visible_charts` | `total`、`daily`、`cum`、`stamps`、`visits` |
| `visible_provinces` | `all`、`visited`、`added`、`revoked` |

`settings` を指定すると現在の言語・テーマカラー・表示切替を置き換えて適用します。増分データには `settings` を含めないことを推奨します。また「設定 → 危険な操作 → 個人データを削除」でローカルの個人データ（お気に入り、手動登録、運営主体、ローカル編集、スタンプ）を消去できます。この操作は 3 段階の警告ダイアログを順に確認し、各段階の確認ボタンは 10 秒待つまで押せません。言語・テーマなどの設定は残ります。削除は取り消せないため、事前にエクスポートでバックアップしてください。

#### マージ規則とよくあるエラー

- `manual_sites`：`id` でマージ。無ければ追加、あれば既存情報・状態を保持して空欄だけ補完。
- `favorites`：`key` でマージ。`visited` は `planned` に降格されず、既存の非空 `visited_date` は保持され空のときだけ補完。`note` は区切りごとに重複排除して結合。`site` スナップショットは既存の非空値を優先し空欄だけ補完。
- `site_meta`：`org_body` の既存非空値は保持。`overrides` は項目ごとにマージし既存項目を保持。`stamps` はマージして `id` で重複排除し、既存スタンプとその手動編集は上書きしません。
- `settings`：指定時は適用して置き換え。
- よくあるエラー：「ファイル形式が正しくありません」（JSON オブジェクト/配列でない）、「これは全郵便局データです」（`sites` を含む全件エクスポートは個人データとしてインポート不可）、「これは個人データファイルではありません」、「ファイルにインポートできるレコードがありません」。お気に入り `key` が `manual:` で始まらず 4 区切り未満、または手動登録の `sitename` が空の場合は無視されます。

#### 他のユーザーと AI Agent 向けの変換手順

1. 元の Excel / CSV を読み込み、シート、列の意味、空行、日付形式、メモのスタンプ分割ルールを確認する。曖昧な点は先にユーザーへ確認する。
2. 省・市・区を正規化する。`data/sites.json`（`fields` + `dicts` をデコード）を読み、通常拠点の key は正式名称を使う。存続=否、ディレクトリに一致しない、テーマ郵便局・臨時郵便局などは `manual_sites` で手動登録にし、誤った拠点に無理に割り当てない。
3. 同じ拠点の複数行は 1 件の favorite にまとめる。`visited_date` はユーザーの方針（例：最古）に統一し、メモは重複排除して結合し、全スタンプを同じ `site_meta[key].stamps` に入れる。
4. スタンプは 1 枚 1 オブジェクトにして安定した `id` を付ける。`time` は押印日、無ければ空のまま（インポート日を入れない）。`material` は既定で `steel`、材質未記録・該当なしは `""`。普通スタンプは `（臨）` などの括弧と番号を `bottom` に残し、文化スタンプは色に応じて `color` を設定する。
5. 運営主体は `site_meta[key].org_body` に書く。未訪問（planned）なら `visited_date: ""`。メモにある将来押印予定の文化スタンプを `stamps` に先に入れてもよい。
6. UTF-8（BOM なし）の JSON として出力し（ファイル名は任意、例：`我的邮电局_导入数据.json`）、JSON パースを検証してからページの「個人データをインポート」で読み込む。インポート前に「個人データをエクスポート」でバックアップする。
7. インポート結果には追加/更新件数が表示されます。同じファイルの再インポートで重複レコードや重複スタンプが増えないことを確認してください。

<details>
<summary>完全な JSON サンプル</summary>

```json
{
  "favorites": [
    {
      "key": "江苏省|镇江市|京口区|学府路邮政支局",
      "category": "visited",
      "visited_date": "2026-01-01",
      "note": "已盖营业日戳",
      "site": {
        "province": "江苏省",
        "cities": "镇江市",
        "county": "京口区",
        "sitename": "学府路邮政支局",
        "address": "学府路 1 号",
        "phone": "",
        "zipcode": "212000"
      }
    },
    {
      "key": "manual:m_demo",
      "category": "planned",
      "visited_date": "",
      "note": "下次去盖临戳",
      "site": { "province": "江苏省", "cities": "镇江市", "county": "京口区", "sitename": "某主题邮局" }
    }
  ],
  "manual_sites": [
    {
      "id": "m_demo",
      "province": "江苏省",
      "cities": "镇江市",
      "county": "京口区",
      "sitename": "某主题邮局",
      "address": "某路 1 号",
      "phone": "",
      "zipcode": "",
      "status": "active"
    }
  ],
  "site_meta": {
    "江苏省|镇江市|京口区|学府路邮政支局": {
      "org_body": "中国邮政集团有限公司镇江市分公司",
      "overrides": { "phone": "0511-00000000" },
      "stamps": [
        { "id": "s_0001", "type": "regular", "kind": "business", "top": "江苏镇江", "bottom": "学府路1", "time": "2026-01-01", "material": "steel" },
        { "id": "s_0002", "type": "cultural", "color": "black", "place": "江苏镇江", "content": "某主题邮局", "time": "2026-01-01", "material": "reink" }
      ]
    },
    "manual:m_demo": {
      "stamps": [
        { "id": "m_s0001", "type": "regular", "kind": "temporary", "top": "江苏镇江", "bottom": "某主题邮局(临)", "time": "2026-01-02", "material": "" }
      ]
    }
  }
}
```

</details>

### 免責事項

- **AI 生成コンテンツの表示**：本プロジェクトのコード、ページ文言、ドキュメントおよび関連コンテンツはすべて AI によって生成されており、AI 生成・合成コンテンツに該当します。《互联网信息服务深度合成管理规定》（インターネット情報サービス深層合成管理規定）、《生成式人工智能服务管理暂行办法》（生成 AI サービス管理暫定弁法）、《人工智能生成合成内容标识办法》（AI 生成合成コンテンツ表示弁法）および国家標準 GB/T 44879 の関連要件に基づき、AI 生成・合成コンテンツであることをここに表示します。転載・配布・再公開する際は本表示を保持し、悪意をもって削除・改ざん・隠蔽・偽造してはなりません。
- 本プロジェクトは個人の学習・記録用ツールであり、公式プロジェクトではありません。いかなる郵政事業者とも関係がありません。郵便局情報は公開ディレクトリに基づく参考情報です。
- プロジェクト内で言及されている名称や商標は、それぞれの権利者に帰属します。
- 情報には遅延や誤り、プログラムの不具合が含まれる場合があります。実際の公式情報をご確認のうえ、ご自身で利用リスクをご判断ください。

<p align="right"><a href="#top">トップへ戻る</a></p>

---

<a id="en" name="en"></a>

## English

**My Post Office** is a static website for browsing post office information, tracking visits, and recording postmarks. It is written in plain HTML, CSS, and JavaScript with no third-party dependencies, no build step, and no server. Page data comes from three files in the `data/` directory, updated manually by the repository owner; personal favorites, postmarks, and settings are stored locally in the browser.

### Features

- **Directory views**: seven views — All offices, Favorites, Manual offices, Total added, Total removed, Total changes, and Daily log.
- **Search and filters**: search by name, address, phone, postal code, postmark info, and more; cascade filters for province/city/district; filters for status, financial services, and postmark type; favorites filterable by region and source (manual/regular); every sort supports switching between ascending and descending.
- **Office details**: address, phone, postal code, business days, status, weekly hours, and cumulative change history.
- **Personal records**: favorites split into Planned and Visited with visit dates and notes; organization field; multiple regular or cultural postmarks per office (with postmark material); manually add historical offices that no longer exist, marked as open or removed.
- **Postmark editing**: the edit form opens directly below the selected postmark; regular and cultural postmarks both support material (steel, self-inking, pre-inked, other with custom text, or blank); switching type preserves entered content (upper ring ↔ place, lower ring ↔ content).
- **Manual offices**: adding and editing share one form (name, region, status, address/phone/postal code, organization); the detail view has a single Edit office info action plus Delete.
- **Basic info edits**: for synced offices, the organization, address, phone, postal code, and business days can be edited under Basic info; edits are stored locally only and do not affect cumulative change detection.
- **Stats and charts**: eight dashboard metrics, including postmarks collected, offices visited, and visit coverage; office count trend, daily additions/removals, cumulative additions/removals, postmark trend, and visit trend; province distribution split into all offices, visited, total added, and total removed, showing Top 10 by default with expand all/collapse; the postmark trend uses postmark dates and falls back to visit dates when missing.
- **Settings**: Simplified Chinese, Traditional Chinese, Japanese, English (defaults to browser language and remembers the choice); six theme colors; independent toggles for dashboard stats, charts, and province panels; personal data backup/restore, incremental merged import, and three-step confirmed deletion (10-second wait per step).
- **Responsive UI**: Material Design 2 styling for desktop and mobile.
- **PWA**: installable to the desktop or home screen, and opens with the most recently loaded data even offline.

### Page and data files

| File | Description |
| --- | --- |
| `index.html` | Single-file page containing all styles and interaction logic |
| `manifest.json` | PWA app name, theme color, and icon declarations |
| `sw.js` | Service Worker: offline cache for the page and static assets |
| `icons/` | App icons: 192 / 512 / maskable / apple-touch-icon |
| `data/data.json` | Summary, timeline, added/removed records, and change aggregate; loaded on startup |
| `data/sites.json` | All office data; loaded when opening All offices or exporting |
| `data/changes.json` | Cumulative change details; loaded when viewing change history |

Place the three data files in the `data/` directory and keep their filenames unchanged.

### Updating data

1. Prepare the latest `data.json`, `sites.json`, and `changes.json`.
2. Overwrite the same-named files under `data/`. `index.html`, `manifest.json`, `sw.js`, and `icons/` do not need to change.
3. Commit and push the three files, or upload and overwrite them directly.
4. Reload the page after uploading or pushing. Hard-refresh if the browser has cached old data.

### Project layout

```text
.
├─ README.md
├─ index.html          # single-file page (vanilla HTML / CSS / JS)
├─ manifest.json       # PWA manifest
├─ sw.js               # Service Worker offline cache
├─ icons/              # app icons (192 / 512 / maskable / apple-touch-icon)
└─ data/
   ├─ data.json        # summary, timeline and aggregate data
   ├─ sites.json       # all office data
   └─ changes.json     # cumulative change details
```

### Data and backup

- The site has no accounts or server. Favorites, manual offices, organizations, postmarks, notes, settings, and other personal data live only in the current browser's local storage.
- Before clearing browser data or switching devices, open **Settings → Import & Export** and click **Export personal data**. **Import personal data** merges incrementally: existing notes, visit dates, manual office details, organization fields, and postmarks are not overwritten, and the language, theme, and visibility settings from the backup are applied.
- To erase local personal data, use **Settings → Danger zone → Delete personal data**. Three warning dialogs must be confirmed in sequence, and each confirm button stays disabled for 10 seconds. Public office data and settings such as language and theme are kept; export a backup first.
- **Export all offices** exports all office data.
- Settings, favorites, and postmarks are tied to the current browser and are not synced to other devices automatically.

### Importing personal data

Open **Settings → Import & Export → Import personal data** and choose a UTF-8 JSON file. Import merges incrementally: it never clears existing data and never overwrites existing notes, dates, manual office details, organization fields, or postmarks. Re-importing the same file does not add duplicate postmarks. Personal data stays only in the current browser's local storage and is never uploaded to a server.

#### Top-level structure

```json
{
  "settings": { "lang": "zh-CN", "theme": "green" },
  "favorites": [],
  "manual_sites": [],
  "site_meta": {}
}
```

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `favorites` | Array | At least one record | Favorites marked visited or planned. |
| `manual_sites` | Array | No | Manual offices: custom locations that do not match the public directory, are removed, temporary offices, etc. |
| `site_meta` | Object | No | Keyed by office key; stores organization, local basic-info edits, and postmarks. |
| `settings` | Object | No | Page settings. When present, replaces the current language, theme, and visibility toggles. Omit it in incremental data files. |
| `meta` | Object | No | Descriptive metadata (`app`, `export_type`, `exported_at`, etc.); ignored on import. |

At least one of `favorites`, `manual_sites`, `site_meta`, or `settings` must be non-empty; otherwise the page reports "No importable records in file". A top-level array is accepted for compatibility but is treated only as `favorites`; use an object.

#### Office key rules

| Type | Key format | Example |
| --- | --- | --- |
| Regular office | <code>province&#124;city&#124;district&#124;office name</code> | <code>江苏省&#124;镇江市&#124;京口区&#124;学府路邮政支局</code> |
| Manual office | <code>manual:&lt;id&gt;</code> | <code>manual:m_demo</code> |

- A regular office key must exactly match the canonical full name in `data/sites.json` (including suffixes such as 省 / 市 / 区 / 县).
- A manual office's `manual_sites[].id` is arbitrary but must be unique within the file; its favorite key is `manual:` followed by the `id`.
- `favorites[].key` and the keys of `site_meta` use the same key system. Each `site_meta` key should correspond to an office present in `favorites` or `manual_sites`.
- If you cannot confidently match a public-directory office, create a manual office instead of guessing or fabricating a regular key.

#### `favorites[]` fields

| Field | Type | Description |
| --- | --- | --- |
| `key` | String | Office key (regular key or `manual:<id>`). |
| `category` | String | `visited` or `planned`; other values are treated as `planned`. |
| `visited_date` | String | Visit date `YYYY-MM-DD`; use `""` for planned entries, and it may also be empty for visited entries without a known date. |
| `note` | String | Favorite note. Existing notes are never overwritten; new notes are merged by semicolon-separated segments with duplicates removed. |
| `site` | Object | Display snapshot containing at least `province`, `cities`, `county`, `sitename`; for regular offices, also include address, phone, postal code, etc. when available. |
| `created_at` / `updated_at` | String | Optional ISO timestamps. |

Supported `site` snapshot fields: `province`, `cities`, `county`, `sitename`, `sitenameSuffix`, `address`, `phone`, `zipcode`, `flagjr`, `business_days`, `suspension_status`, `ztstop`, `hfstart`, `weekly` (array of 7 items, Monday to Sunday). `site` is only a local display snapshot; it does not modify the public directory `data/sites.json` and is not used for Added / Removed / Changes detection.

Multiple visits to the same office should be merged into one favorite: unify `visited_date` according to the user's rule (earliest or latest), merge and deduplicate notes, and place all postmarks under the same `site_meta[key].stamps`. A favorite for a manual office may include only `key`, `category`, and `visited_date`; the page reads live details from `manual_sites`, but including `site` makes exports more complete.

#### `manual_sites[]` fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | String | Yes | Unique manual office ID; favorite key uses `manual:<id>`. |
| `province` | String | Yes | Province / municipality. |
| `cities` / `county` | String | No | City and district/county. |
| `sitename` | String | Yes | Office name; empty names are skipped. |
| `address` / `phone` / `zipcode` | String | No | Address, phone, postal code. |
| `status` | String | No | `active` (default) or `revoked`. |
| `created_at` / `updated_at` | String | No | ISO timestamps. |

When a manual office with the same `id` already exists, import preserves its existing details, status, and creation time and only fills empty fields with non-empty incoming values. Edit existing manual offices in the page UI.

#### `site_meta` fields

`site_meta` is an object keyed by office key, whose values are per-office personal records:

| Field | Type | Description |
| --- | --- | --- |
| `org_body` | String | Organization name, shown under Basic info in the office details. |
| `overrides` | Object | Local basic-info edits. Allowed fields: `address`, `phone`, `zipcode`, `business_days`; values must be strings. Affects local display/search only, does not affect cumulative change detection, and is excluded from Export all offices. |
| `stamps` | Array | Postmark records; see below. |
| `updated_at` | String | Optional ISO timestamp. |

Existing non-empty `org_body` and `overrides` values are never overwritten by later imports; only missing fields are filled. Postmark merging rules are below.

#### `stamps[]` fields

Common fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | String | Strongly recommended | Unique postmark ID within the office. Generate a stable unique value when converting (e.g. `s_0001` or a row hash). When omitted, a stable ID is generated from office key + stamp content + occurrence index, so re-importing does not duplicate it. |
| `type` | String | Yes | `regular` (default) or `cultural`; other values are treated as `regular`. |
| `time` | String | Strongly recommended | Postmark date, not the import date. Prefer `YYYY-MM-DD`; also accepts `YYYY.MM.DD`, `YYYY/MM/DD`, `YYYY年M月D日`, `YYYYMMDD`, and ISO date prefixes. |
| `material` | String | No | Postmark material, applies to both regular and cultural stamps: `steel` (default when omitted), `reink`, `preinked`, `other`, or `""` for explicitly blank. |
| `material_other` | String | No | Used only when `material: "other"` for a custom material name; blank displays "Other". |
| `created_at` / `updated_at` | String | No | Record timestamps for reference only; not used by the postmark trend. |

Regular postmarks (`type: "regular"`):

| Field | Type | Description |
| --- | --- | --- |
| `kind` | String | `business` (default), `delivery`, `temporary`, or `other`; invalid values become `business`. |
| `kind_other` | String | Custom kind name, used only when `kind: "other"`. |
| `top` | String | Upper ring. |
| `bottom` | String | Lower ring. Brackets and numbers such as `（临）`, `(临)`, `(临1)` are part of the postmark content and must be preserved in `bottom`. |
| `place` / `content` / `color` / `color_other` | String | Unused for regular postmarks; leave as `""`. |

Cultural postmarks (`type: "cultural"`):

| Field | Type | Description |
| --- | --- | --- |
| `color` | String | `black` (default), `red`, `colorful`, or `other`; invalid values become `black`. |
| `color_other` | String | Custom color name, used only when `color: "other"`. |
| `place` | String | Postmark location. |
| `content` | String | Postmark content (theme, text, number, etc.). |
| `top` / `bottom` / `kind` / `kind_other` | String | Unused for cultural postmarks; leave as `""`. |

Notes:
- When editing a regular postmark in the page, `top` / `bottom` correspond to `place` / `content` on cultural postmarks; switching type preserves entered content, and saving stores it in the fields of the final type only.
- The postmark trend counts each stamp by `time` first; if `time` is empty or not a valid date, it falls back to the favorite's `visited_date` (only when `category: "visited"`). If neither exists, the stamp is excluded from the trend but still counted in "Postmarks collected". Never use the import date for `time`.
- Multiple stamps from the same office on the same day must remain separate objects with unique `id`s; stamps from different dates are also separate objects.
- Re-importing the same file is idempotent: same `id` with the same content is skipped; same `id` with different content keeps the old stamp and appends a new stamp with a derived `id`; stamps without an `id` get a stable content-based ID.

#### `settings` fields

| Field | Allowed values |
| --- | --- |
| `lang` | `zh-CN`, `zh-TW`, `en`, `ja` |
| `theme` | `green`, `blue`, `red`, `orange`, `purple`, `teal` |
| `visible_kpis` | `total`, `added`, `revoked`, `changes`, `snapshots`, `stamps`, `visited`, `visitRatio` |
| `visible_charts` | `total`, `daily`, `cum`, `stamps`, `visits` |
| `visible_provinces` | `all`, `visited`, `added`, `revoked` |

Providing `settings` applies and replaces the current language, theme, and visibility toggles; omit `settings` in incremental data files. You can also erase local personal data via **Settings → Danger zone → Delete personal data** (favorites, manual offices, organization, local edits, and postmarks). It requires confirming three warning dialogs in sequence, with each confirm button disabled for 10 seconds, and keeps settings such as language and theme. Deletion is irreversible; export a backup first.

#### Merge rules and common errors

- `manual_sites`: merged by `id`; add when missing; when present, keep existing details/status and fill only empty fields.
- `favorites`: merged by `key`; `visited` never downgrades to `planned`; an existing non-empty `visited_date` is kept and only empty values are filled; `note` is merged by semicolon segments without duplicates; existing non-empty `site` snapshot fields take priority and only empty ones are filled.
- `site_meta`: existing non-empty `org_body` is kept; `overrides` merges field by field with existing values taking priority; `stamps` are merged and deduplicated by `id`, and existing stamps and their manual edits are never overwritten.
- `settings`: applied and replaced when provided.
- Common errors: "Invalid file format" (not a valid JSON object/array), "This is all-office data" (a full export containing `sites` cannot be imported as personal data), "This is not a personal data file", and "No importable records in file". Favorites whose key is not a `manual:` key and has fewer than 4 segments, and manual offices with an empty `sitename`, are silently skipped.

#### Conversion guidance for other users and AI agents

1. Read the source Excel / CSV and confirm sheets, column meanings, blank rows, date formats, and note-to-stamp parsing rules. Ask the user when anything is ambiguous.
2. Normalize regions using `data/sites.json` (decode `fields` + `dicts`); regular office keys must use its canonical full names. Use `manual_sites` for non-existent/removed offices, unmatched directory entries, themed/temporary offices, etc. — do not force a wrong regular office.
3. Merge multiple rows for the same office into one favorite: unify `visited_date` per the user's rule (e.g. earliest), merge and deduplicate notes, and put all stamps under the same `site_meta[key].stamps`.
4. Create one object per stamp with a stable `id`; set `time` to the postmark date and leave it blank when unknown (never use the import date); set `material` to `steel` by default, or `""` when genuinely unknown/unrecorded; keep brackets and numbers such as `（临）` in `bottom`; set cultural `color` according to color notes.
5. Put the organization in `site_meta[key].org_body`; for planned entries set `visited_date: ""`; cultural stamps mentioned in notes for future visits may be pre-recorded in `stamps`.
6. Output UTF-8 (no BOM) JSON with any filename (e.g. `我的邮电局_导入数据.json`), validate that it parses, then import via Import personal data. Export a personal data backup first.
7. Import feedback reports added/updated counts; re-importing the same file should not add duplicate records or stamps.

<details>
<summary>Full JSON example</summary>

```json
{
  "favorites": [
    {
      "key": "江苏省|镇江市|京口区|学府路邮政支局",
      "category": "visited",
      "visited_date": "2026-01-01",
      "note": "已盖营业日戳",
      "site": {
        "province": "江苏省",
        "cities": "镇江市",
        "county": "京口区",
        "sitename": "学府路邮政支局",
        "address": "学府路 1 号",
        "phone": "",
        "zipcode": "212000"
      }
    },
    {
      "key": "manual:m_demo",
      "category": "planned",
      "visited_date": "",
      "note": "下次去盖临戳",
      "site": { "province": "江苏省", "cities": "镇江市", "county": "京口区", "sitename": "某主题邮局" }
    }
  ],
  "manual_sites": [
    {
      "id": "m_demo",
      "province": "江苏省",
      "cities": "镇江市",
      "county": "京口区",
      "sitename": "某主题邮局",
      "address": "某路 1 号",
      "phone": "",
      "zipcode": "",
      "status": "active"
    }
  ],
  "site_meta": {
    "江苏省|镇江市|京口区|学府路邮政支局": {
      "org_body": "中国邮政集团有限公司镇江市分公司",
      "overrides": { "phone": "0511-00000000" },
      "stamps": [
        { "id": "s_0001", "type": "regular", "kind": "business", "top": "江苏镇江", "bottom": "学府路1", "time": "2026-01-01", "material": "steel" },
        { "id": "s_0002", "type": "cultural", "color": "black", "place": "江苏镇江", "content": "某主题邮局", "time": "2026-01-01", "material": "reink" }
      ]
    },
    "manual:m_demo": {
      "stamps": [
        { "id": "m_s0001", "type": "regular", "kind": "temporary", "top": "江苏镇江", "bottom": "某主题邮局(临)", "time": "2026-01-02", "material": "" }
      ]
    }
  }
}
```

</details>

### Disclaimer

- **AI-generated content notice**: All code, page copy, documentation, and related content in this project are AI-generated and constitute AI-generated synthetic content. In accordance with the Provisions on the Administration of Deep Synthesis of Internet Information Services (《互联网信息服务深度合成管理规定》), the Interim Measures for the Administration of Generative Artificial Intelligence Services (《生成式人工智能服务管理暂行办法》), the Measures for Labeling Artificial Intelligence-Generated Synthetic Content (《人工智能生成合成内容标识办法》), and national standard GB/T 44879, this notice identifies the AI-generated synthetic content in this project. When reposting, distributing, or republishing, retain this notice and do not maliciously remove, alter, conceal, or forge it.
- This is a personal learning and record-keeping project, not an official project, and it is not affiliated with any postal company. Office information comes from a public directory and is for reference only.
- Names and trademarks mentioned in the project belong to their respective owners.
- Information may be delayed, inaccurate, or affected by software defects; refer to official sources for the latest details and assess the risks of use yourself.

<p align="right"><a href="#top">Back to top</a></p>
