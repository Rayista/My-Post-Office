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
- **搜索与筛选**：可按名称、地址、电话、邮编、日戳信息等口径搜索；支持省—市—区县三级联动、营业状态、金融业务、日戳类型筛选与排序。
- **网点详情**：查看地址、电话、邮编、营业日、营业状态、一周营业时间与累计变更记录。
- **个人记录**：收藏分为即将前往/已前往，可记录前往日期与备注；可填写机构主体、添加多枚普通日戳/文化戳；可手动新增已不存在的历史网点。
- **统计与图表**：8 项首页指标（含已盖邮戳总数、已跑邮局总数、已跑邮局占比）；网点总数趋势、每日新增与撤销、累计新增与撤销、跑戳趋势、前往邮局趋势；省份分布可分别查看全部网点、已跑网点、累计新增、累计撤销。
- **设置**：简体中文、繁體中文、日本語、English（默认跟随浏览器语言并记住选择）；6 套主题色；首页数据栏、图表、省份分布均可独立开关；支持个人数据备份与恢复。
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
- 清除浏览器数据或更换设备前，请在「设置 → 数据导入与导出」中点击「导出个人数据」备份；「导入个人数据」会合并恢复个人数据，并应用备份中的语言、主题色与显示开关。
- 「导出全部网点」可导出全部网点数据。
- 设置、收藏与日戳仅与当前浏览器绑定，不会随页面自动同步到其他设备。

### 说明

- 本项目为个人学习与记录工具，非官方项目，与任何邮政企业无关；网点信息来自公开目录，仅供参考。
- 项目中涉及的名称与商标归各自权利人所有。
- 信息可能存在延迟或误差，请以实际官方信息为准。

<p align="right"><a href="#top">返回顶部</a></p>

---

<a id="zh-tw" name="zh-tw"></a>

## 繁體中文

**我的郵電局** 是一個純靜態的據點資訊與郵戳紀錄頁面，直接以 HTML、CSS、JavaScript 撰寫，無第三方依賴、無需建置，也不需要伺服器。頁面資料來自 `data/` 目錄下的三個資料檔案，由維護者手動更新；個人收藏、郵戳與設定儲存在瀏覽器本機。

### 功能

- **據點瀏覽**：全部郵局、我的收藏、手動郵局、累計新增、累計撤銷、累計資訊變更、每日紀錄共 7 個檢視。
- **搜尋與篩選**：可依名稱、地址、電話、郵遞區號、郵戳資訊等條件搜尋；支援省—市—區縣三級連動、營業狀態、金融業務、郵戳類型篩選與排序。
- **據點詳情**：查看地址、電話、郵遞區號、營業日、營業狀態、一週營業時間與累計變更紀錄。
- **個人紀錄**：收藏分為即將前往/已前往，可記錄前往日期與備註；可填寫機構主體、新增多枚普通日戳/文化戳；可手動新增已不存在的歷史據點。
- **統計與圖表**：8 項首頁指標（含已蓋郵戳總數、已跑郵局總數、已跑郵局佔比）；郵局總數趨勢、每日新增與撤銷、累計新增與撤銷、跑戳趨勢、前往郵局趨勢；省份分布可分開查看全部郵局、已跑郵局、累計新增、累計撤銷。
- **設定**：简体中文、繁體中文、日本語、English（預設跟隨瀏覽器語言並記住選擇）；6 套主題色；首頁資料欄、圖表、省份分布皆可獨立開關；支援個人資料備份與還原。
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
- 清除瀏覽器資料或更換裝置前，請在「設定 → 資料匯入與匯出」中點選「匯出個人資料」備份；「匯入個人資料」會合併還原個人資料，並套用備份中的語言、主題色與顯示開關。
- 「匯出全部郵局」可匯出全部郵局資料。
- 設定、收藏與郵戳僅與目前瀏覽器綁定，不會隨頁面自動同步到其他裝置。

### 說明

- 本專案為個人學習與紀錄工具，非官方專案，與任何郵政企業無關；郵局資訊來自公開目錄，僅供參考。
- 專案中涉及的名稱與商標歸各自權利人所有。
- 資訊可能存在延遲或誤差，請以實際官方資訊為準。

<p align="right"><a href="#top">回到頂端</a></p>

---

<a id="ja" name="ja"></a>

## 日本語

**私の郵便局（My Post Office）** は、HTML・CSS・JavaScript だけで作られた静的な拠点情報・スタンプ記録ページです。外部ライブラリやビルドは不要で、サーバーも使いません。ページのデータは `data/` ディレクトリにある 3 つのデータファイルから読み込み、管理者が手動で更新します。お気に入り、スタンプ、設定などの個人データはブラウザのローカルストレージに保存されます。

### 主な機能

- **拠点の閲覧**：すべての郵便局、お気に入り、手動登録、累計新設、累計廃止、累計情報変更、日次記録の 7 ビュー。
- **検索と絞り込み**：名称、住所、電話、郵便番号、スタンプ情報などで検索。省・市・区の連動絞り込み、営業状態、金融業務、スタンプ種別での絞り込みと並び替えに対応。
- **拠点詳細**：住所、電話、郵便番号、営業日、営業状態、週間営業時間、累計変更履歴を表示。
- **個人記録**：お気に入りを「訪問予定 / 訪問済み」に分け、訪問日とメモを記録可能。運営主体の入力、複数の普通スタンプ/文化スタンプの登録、既に存在しない郵便局の手動追加もできます。
- **統計とグラフ**：ホームの指標 8 項目（押印したスタンプ総数、訪問済み郵便局数、訪問済み割合を含む）、郵便局数の推移、日次の新設・廃止、累計新設・廃止、スタンプ押印の推移、訪問の推移。省別分布はすべての郵便局 / 訪問済み / 累計新設 / 累計廃止を個別に表示できます。
- **設定**：简体中文、繁體中文、日本語、English（既定はブラウザ言語に従い、選択を記憶）；テーマカラー 6 種；ホームの統計・グラフ・省別分布を個別に表示切替可能；個人データのバックアップと復元に対応。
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
- ブラウザのデータを消去する前や機種変更の前には、「設定 → データのインポートとエクスポート」から「個人データをエクスポート」でバックアップしてください。「個人データをインポート」は個人データを統合して復元し、バックアップ内の言語、テーマカラー、表示切替も適用します。
- 「全郵便局をエクスポート」で、すべての郵便局データを書き出せます。
- 設定、お気に入り、スタンプは現在のブラウザにのみ紐づき、ページ経由で他の端末に自動同期されることはありません。

### 注意事項

- 本プロジェクトは個人の学習・記録用ツールであり、公式プロジェクトではありません。いかなる郵政事業者とも関係がありません。郵便局情報は公開ディレクトリに基づく参考情報です。
- プロジェクト内で言及されている名称や商標は、それぞれの権利者に帰属します。
- 情報には遅延や誤りが含まれる場合があります。実際の公式情報をご確認ください。

<p align="right"><a href="#top">トップへ戻る</a></p>

---

<a id="en" name="en"></a>

## English

**My Post Office** is a static website for browsing post office information, tracking visits, and recording postmarks. It is written in plain HTML, CSS, and JavaScript with no third-party dependencies, no build step, and no server. Page data comes from three files in the `data/` directory, updated manually by the repository owner; personal favorites, postmarks, and settings are stored locally in the browser.

### Features

- **Directory views**: seven views — All offices, Favorites, Manual offices, Total added, Total removed, Total changes, and Daily log.
- **Search and filters**: search by name, address, phone, postal code, postmark info, and more; cascade filters for province/city/district; filters for status, financial services, and postmark type; sorting.
- **Office details**: address, phone, postal code, business days, status, weekly hours, and cumulative change history.
- **Personal records**: favorites split into Planned and Visited with visit dates and notes; organization field; multiple regular or cultural postmarks per office; manually add historical offices that no longer exist.
- **Stats and charts**: eight dashboard metrics, including postmarks collected, offices visited, and visit coverage; office count trend, daily additions/removals, cumulative additions/removals, postmark trend, and visit trend; province distribution split into all offices, visited, total added, and total removed.
- **Settings**: Simplified Chinese, Traditional Chinese, Japanese, English (defaults to browser language and remembers the choice); six theme colors; independent toggles for dashboard stats, charts, and province panels; personal data backup and restore.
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
- Before clearing browser data or switching devices, open **Settings → Import & Export** and click **Export personal data**. **Import personal data** merges and restores personal data and applies the language, theme, and visibility settings from the backup.
- **Export all offices** exports all office data.
- Settings, favorites, and postmarks are tied to the current browser and are not synced to other devices automatically.

### Notes

- This is a personal learning and record-keeping project, not an official project, and it is not affiliated with any postal company. Office information comes from a public directory and is for reference only.
- Names and trademarks mentioned in the project belong to their respective owners.
- Information may be delayed or inaccurate; refer to official sources for the latest details.

<p align="right"><a href="#top">Back to top</a></p>
