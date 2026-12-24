/* ============================================================
 * 設定
 * 這支後端部署在「記帳專用」的 Google 帳號，資料存在那個帳號的雲端硬碟。
 * 指令碼屬性（專案設定 → 指令碼屬性）：
 *   ALLOWED_USERS   可使用的 LINE userId（逗號分隔）。留空時，第一位登入的人會自動成為唯一使用者
 *   ROOT_FOLDER_ID  「記帳資料」資料夾，第一次使用時自動建立
 *   SESSION_SECRET  登入憑證的簽章金鑰，自動產生；刪掉會讓所有裝置重新登入
 *   u_<代號>        每位使用者的資料夾與檔案位置，自動維護，不要手動改
 * ============================================================ */

// LINE Login Channel ID（和旅程手帖同一個 Channel，userId 才會一樣）
const LOGIN_CHANNEL_ID = '2011768794';
const TZ = 'Asia/Taipei';
const ROOT_FOLDER_NAME = '記帳資料';
const SESSION_DAYS = 30;
const SESSION_RENEW_DAYS = 7;
const MAX_DATA_CHARS = 20 * 1024 * 1024; // 一本帳（含圖片）最大約 20MB

function prop_(key) {
  return PropertiesService.getScriptProperties().getProperty(key) || '';
}

function setProp_(key, value) {
  PropertiesService.getScriptProperties().setProperty(key, value);
}

function nowStr_() {
  return Utilities.formatDate(new Date(), TZ, 'yyyy-MM-dd HH:mm:ss');
}
