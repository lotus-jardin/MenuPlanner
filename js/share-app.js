// 「このアプリを人に教える」：アプリのURLをコピーしたり、LINEなどで送ったりする。
// 開いている場所（テスト用のURLやホーム画面版など）によらず、いつも公開中のURLを渡す。
const APP_PUBLIC_URL = "https://lotus-jardin.github.io/MenuPlanner/";
const appUrlInput = document.getElementById("app-url-input");
const copyAppUrlBtn = document.getElementById("copy-app-url-btn");
const shareAppBtn = document.getElementById("share-app-btn");
const shareAppStatus = document.getElementById("share-app-status");

appUrlInput.value = APP_PUBLIC_URL;

function showShareAppStatus(text, isError) {
  shareAppStatus.textContent = text;
  shareAppStatus.classList.toggle("is-error", Boolean(isError));
}

copyAppUrlBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(APP_PUBLIC_URL);
    showShareAppStatus("URLをコピーしました。LINEやメールに貼り付けて送れます。");
  } catch {
    appUrlInput.focus();
    appUrlInput.select();
    showShareAppStatus("自動コピーできませんでした。URLが選択されているので、そのままコピーしてください。", true);
  }
});

// スマホの「共有」メニュー（LINE・メッセージ・メールなど）が使える端末でだけボタンを出す
if (navigator.share) {
  shareAppBtn.hidden = false;
  shareAppBtn.addEventListener("click", async () => {
    try {
      await navigator.share({
        title: "献立アプリ",
        text: "晩ごはんの献立づくりに使っているアプリです。AIツール（ChatGPTなど）と一緒に使います。",
        url: APP_PUBLIC_URL,
      });
      showShareAppStatus("");
    } catch (error) {
      // 共有メニューを閉じただけ（AbortError）のときは何も出さない
      if (error && error.name !== "AbortError") {
        showShareAppStatus("送れませんでした。「URLをコピー」を使ってください。", true);
      }
    }
  });
}
