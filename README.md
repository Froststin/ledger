# 記帳

手機記帳網站：https://froststin.github.io/ledger/

- 從 LINE 開啟，或加到 iPhone 桌面，看到的是同一本帳
- 帳本存在「記帳專用 Google 帳號」的雲端硬碟，每人一個資料夾
- `config.js` 留空時是預覽模式：使用範例資料，只存在這個瀏覽器

## 結構

| 位置 | 內容 |
|---|---|
| `index.html` | 整個網站（介面與帳務計算） |
| `config.js` | LIFF ID 與後端網址（不是機密） |
| `manifest.webmanifest`、`icon-*.png` | 加到 iPhone 桌面用 |
| `gas/` | Google Apps Script 後端：`Main.gs` 進入點與登入、`Store.gs` 雲端硬碟存取、`Config.gs` 設定 |
| `gas/test/` | 後端測試：`node gas/test/run.cjs` |

雲端硬碟裡的樣子：

```
記帳資料/
└─ {LINE 名稱}_{隨機碼}/
   ├─ ledger.json   網站讀寫的正本
   └─ 帳本          試算表（帳目、帳戶、預計收支），每次儲存後更新；可下載成 Excel，改了不會回寫
```

## 第一次設定

### 1. 建立記帳專用的 Google 帳號

另外申請一個 Gmail。之後的 Apps Script 都用這個帳號登入操作，帳本就會存在這個帳號。

### 2. 建立後端（用記帳專用帳號）

1. 到 https://script.google.com 新增專案，命名「記帳」
2. 專案設定：勾選「在編輯器中顯示 appsscript.json」，時區選台北
3. 把 `gas/` 裡的 `appsscript.json`、`Config.gs`、`Main.gs`、`Store.gs` 逐一建立並貼上內容（`test/` 不用）
4. 部署 → 新增部署 → 類型「網頁應用程式」：執行身分「我」、存取權「所有人」→ 授權
5. 複製網頁應用程式網址（結尾 `/exec`）

### 3. 新增 LIFF（LINE Developers）

在旅程手帖用的同一個 LINE Login Channel（`2011768794`）→ LIFF → Add：

- LIFF app name：記帳
- Size：Full
- Endpoint URL：`https://froststin.github.io/ledger/`
- Scope：勾選 `openid`、`profile`

建立後複製 LIFF ID。和旅程手帖同一個 Channel，userId 才會相同。

### 4. 填入設定

把 LIFF ID 和 `/exec` 網址填進 `config.js`，commit、push 後約 1 分鐘生效。

### 5. 開始使用

1. 在 LINE 開啟 `https://liff.line.me/<LIFF ID>`。**第一位登入的人會自動成為使用者**
2. iPhone 桌面：用 Safari 開 https://froststin.github.io/ledger/ →「分享」→「加入主畫面」→ 從桌面開啟，用 LINE 登入一次
3. 要讓其他人使用：對方登入後畫面會顯示一組代號，把它加到 Apps Script「專案設定 → 指令碼屬性」的 `ALLOWED_USERS`（逗號分隔）

## 更新後端

改了 `gas/` 之後：`node gas/test/run.cjs` 全部通過 → 把檔案貼回 Apps Script → 部署 → 管理部署 → 編輯 → 版本選「新版本」→ 部署。
**不要另建新部署**，網址會改變。

## 指令碼屬性

| 名稱 | 說明 |
|---|---|
| `ALLOWED_USERS` | 可使用的 LINE userId，逗號分隔；留空時第一位登入者自動加入 |
| `ROOT_FOLDER_ID` | 「記帳資料」資料夾，自動建立 |
| `SESSION_SECRET` | 登入憑證簽章金鑰，自動產生；刪除會讓所有裝置重新登入 |
| `u_…` | 每位使用者的資料夾與檔案位置，自動維護，不要手動改 |

## 限制（第一版）

- 尚未做 LINE 到期推播與每日排程；預計收支在開啟網頁時自動入帳
- 整本帳（含收據照片）一起存，照片多時儲存會變慢，上限約 20MB
- 沒有離線功能，沒網路時無法記帳
